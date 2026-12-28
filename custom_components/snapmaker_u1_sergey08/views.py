"""Authenticated proxy between the card and Moonraker.

Route: /api/snapmaker_u1_sergey08/{entry_id}/{path}
Only the exact allowlist in parsing.match_proxy_route is forwarded;
everything else is a 404. Write routes additionally require an admin
user. Responses stream through untouched (Range / 206 included for
timelapse playback).
"""

from __future__ import annotations

import json
import logging
from typing import Any
from urllib.parse import parse_qs

from aiohttp import web

from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant

from .api import MoonrakerConnectionError
from .const import DOMAIN
from .parsing import match_proxy_route, validate_exclude_script, validate_touch

_LOGGER = logging.getLogger(__name__)

# Request headers worth forwarding upstream.
_FORWARD_REQUEST_HEADERS = (
    "Range",
    "If-None-Match",
    "If-Modified-Since",
    "Content-Type",
)
# Response headers worth returning; hop-by-hop headers never pass.
_FORWARD_RESPONSE_HEADERS = (
    "Content-Type",
    "Content-Length",
    "Content-Range",
    "Accept-Ranges",
    "ETag",
    "Last-Modified",
    "Cache-Control",
)


def _json_error(status: int, message: str) -> web.Response:
    return web.json_response({"error": message}, status=status)


class SnapmakerU1ProxyView(HomeAssistantView):
    """Forward allowlisted card requests to the right printer."""

    url = f"/api/{DOMAIN}/{{entry_id}}/{{path:.*}}"
    name = f"api:{DOMAIN}:proxy"
    requires_auth = True

    async def get(
        self, request: web.Request, entry_id: str, path: str
    ) -> web.StreamResponse:
        return await self._handle(request, entry_id, path)

    async def post(
        self, request: web.Request, entry_id: str, path: str
    ) -> web.StreamResponse:
        return await self._handle(request, entry_id, path)

    async def _handle(
        self, request: web.Request, entry_id: str, path: str
    ) -> web.StreamResponse:
        hass: HomeAssistant = request.app["hass"]
        coordinator = hass.data.get(DOMAIN, {}).get(entry_id)
        if coordinator is None:
            return _json_error(404, "unknown entry")

        route = match_proxy_route(request.method, path)
        if route is None:
            return _json_error(404, "not allowed")

        if route.admin_only:
            user = request.get("hass_user")
            if user is None or not user.is_admin:
                return _json_error(403, "admin required")

        body: bytes | None = None
        if request.method == "POST":
            body = await request.read()
            error = self._validate_post(route.path, request, body)
            if error is not None:
                return error

        headers = {
            name: request.headers[name]
            for name in _FORWARD_REQUEST_HEADERS
            if name in request.headers
        }
        try:
            upstream = await coordinator.client.async_raw(
                request.method,
                route.path,
                query_string=request.query_string,
                headers=headers,
                body=body,
            )
        except MoonrakerConnectionError as err:
            _LOGGER.debug("Proxy upstream unreachable: %s", err)
            return _json_error(502, "printer unreachable")

        response = web.StreamResponse(status=upstream.status)
        for name in _FORWARD_RESPONSE_HEADERS:
            if name in upstream.headers:
                response.headers[name] = upstream.headers[name]
        try:
            await response.prepare(request)
            async for chunk in upstream.content.iter_chunked(65536):
                await response.write(chunk)
            await response.write_eof()
        except (ConnectionResetError, ConnectionError):
            _LOGGER.debug("Proxy client disconnected mid-stream")
        finally:
            upstream.release()
        return response

    @staticmethod
    def _validate_post(
        path: str, request: web.Request, body: bytes
    ) -> web.Response | None:
        """Extra validation for the three write routes."""
        payload: Any = None
        if body:
            try:
                payload = json.loads(body)
            except (ValueError, UnicodeDecodeError):
                payload = None

        if path == "screen/touch":
            # The card posts touch as ?a=&x=&y= with no body, exactly
            # like the printer's own /screen/touch endpoint; accept a
            # JSON body too.
            if not isinstance(payload, dict):
                query = parse_qs(request.query_string)
                payload = {}
                # a is the action word (down/move/up); x/y numeric.
                action = query.get("a")
                if action:
                    payload["a"] = action[0]
                for key in ("x", "y"):
                    values = query.get(key)
                    if values:
                        try:
                            payload[key] = float(values[0])
                        except ValueError:
                            pass
            if not validate_touch(payload):
                return _json_error(400, "invalid touch payload")
        elif path == "printer/print/start":
            if not isinstance(payload, dict) or not payload.get("filename"):
                # Moonraker also accepts ?filename=... in the query.
                if not parse_qs(request.query_string).get("filename"):
                    return _json_error(400, "filename required")
        elif path == "printer/gcode/script":
            script = None
            if isinstance(payload, dict):
                script = payload.get("script")
            if script is None:
                values = parse_qs(request.query_string).get("script")
                script = values[0] if values else None
            if not validate_exclude_script(script):
                return _json_error(400, "only EXCLUDE_OBJECT is allowed")
        return None
