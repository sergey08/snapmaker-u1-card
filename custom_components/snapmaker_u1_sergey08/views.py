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

from .api import MoonrakerConnectionError, MoonrakerError
from .const import DOMAIN
from .parsing import (
    match_proxy_route,
    parse_range_header,
    validate_console_script,
    validate_exclude_script,
    validate_history_delete_query,
    validate_timelapse_delete_path,
    validate_timelapse_settings,
    validate_touch,
)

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

    async def delete(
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


        if path == "layer-view":
            if request.method != "GET":
                return _json_error(405, "GET only")
            layer_raw = request.query.get("layer")
            try:
                layer = int(layer_raw) if layer_raw not in (None, "") else None
            except ValueError:
                return _json_error(400, "invalid layer")
            try:
                payload = await coordinator.async_layer_view(
                    request.query.get("filename"), layer
                )
            except ValueError:
                return _json_error(400, "invalid filename")
            except MoonrakerError as err:
                _LOGGER.debug("Layer view upstream failed: %s", err)
                return _json_error(502, "layer view unavailable")
            return web.json_response(payload)

        route = match_proxy_route(request.method, path)
        if route is None:
            return _json_error(404, "not allowed")

        if route.admin_only:
            user = request.get("hass_user")
            if user is None or not user.is_admin:
                return _json_error(403, "admin required")

        if request.method == "DELETE":
            if route.path == "server/history/job":
                if not validate_history_delete_query(request.query_string):
                    return _json_error(400, "exact history uid required")
            elif not validate_timelapse_delete_path(route.path):
                return _json_error(400, "exact timelapse file required")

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

        # Moonraker's G-code download may ignore Range and return the
        # whole 18 MB file; slice it here so the card only receives
        # the bounded layer window it asked for.
        byte_range = parse_range_header(request.headers.get("Range"))
        if (
            request.method == "GET"
            and route.path.startswith("server/files/gcodes/")
            and byte_range is not None
            and upstream.status == 200
        ):
            start, end = byte_range
            total_header = upstream.headers.get("Content-Length")
            total = int(total_header) if total_header and total_header.isdigit() else None
            if total is not None and start >= total:
                upstream.release()
                return web.Response(status=416, headers={"Content-Range": f"bytes */{total}"})
            last = min(end, total - 1) if end is not None and total is not None else end
            response = web.StreamResponse(status=206)
            response.headers["Accept-Ranges"] = "bytes"
            if total is not None and last is not None:
                response.headers["Content-Range"] = f"bytes {start}-{last}/{total}"
                response.headers["Content-Length"] = str(last - start + 1)
            if "Content-Type" in upstream.headers:
                response.headers["Content-Type"] = upstream.headers["Content-Type"]
            position = 0
            try:
                await response.prepare(request)
                async for chunk in upstream.content.iter_chunked(65536):
                    chunk_start, chunk_end = position, position + len(chunk)
                    position = chunk_end
                    if chunk_end <= start:
                        continue
                    if last is not None and chunk_start > last:
                        break
                    piece = chunk[max(0, start - chunk_start):]
                    if last is not None:
                        piece = piece[: last - max(start, chunk_start) + 1]
                    if piece:
                        await response.write(piece)
                    if last is not None and chunk_end > last:
                        break
                await response.write_eof()
            except (ConnectionResetError, ConnectionError):
                _LOGGER.debug("Proxy client disconnected mid-stream")
            finally:
                upstream.release()
            return response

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
        elif path == "machine/timelapse/settings":
            if not validate_timelapse_settings(payload):
                return _json_error(400, "only enabled boolean is allowed")
        elif path == "printer/gcode/script":
            script = None
            if isinstance(payload, dict):
                script = payload.get("script")
            if script is None:
                values = parse_qs(request.query_string).get("script")
                script = values[0] if values else None
            # JSON body = admin console (one bounded command);
            # query string stays EXCLUDE_OBJECT-only for cancel.
            if isinstance(payload, dict):
                if not validate_console_script(script):
                    return _json_error(400, "invalid console command")
            elif not validate_exclude_script(script):
                return _json_error(400, "only EXCLUDE_OBJECT is allowed")
        return None
