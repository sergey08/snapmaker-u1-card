"""Async Moonraker HTTP client for the Snapmaker U1."""

from __future__ import annotations

import asyncio
from typing import Any
from urllib.parse import quote

import aiohttp


class MoonrakerError(Exception):
    """Base error for Moonraker communication."""


class MoonrakerConnectionError(MoonrakerError):
    """The printer could not be reached at all."""


class MoonrakerAuthError(MoonrakerError):
    """Moonraker rejected the API key (401/403)."""


class MoonrakerResponseError(MoonrakerError):
    """Moonraker answered with an HTTP error status."""

    def __init__(self, status: int, message: str = "") -> None:
        super().__init__(f"Moonraker HTTP {status}: {message}".strip())
        self.status = status
        self.message = message


class MoonrakerClient:
    """Minimal Moonraker client on top of Home Assistant's aiohttp session."""

    def __init__(
        self,
        session: aiohttp.ClientSession,
        host: str,
        port: int,
        api_key: str | None = None,
    ) -> None:
        self._session = session
        self.host = host
        self.port = port
        self._api_key = api_key or None
        self.base_url = f"http://{host}:{port}"

    @property
    def _headers(self) -> dict[str, str]:
        if self._api_key:
            return {"X-Api-Key": self._api_key}
        return {}

    async def _request_json(
        self,
        method: str,
        path: str,
        *,
        params: dict[str, Any] | None = None,
        json_body: dict[str, Any] | None = None,
        timeout: float = 15,
    ) -> Any:
        url = f"{self.base_url}/{path.lstrip('/')}"
        try:
            async with asyncio.timeout(timeout):
                async with self._session.request(
                    method,
                    url,
                    params=params,
                    json=json_body,
                    headers=self._headers,
                ) as response:
                    if response.status in (401, 403):
                        raise MoonrakerAuthError(
                            f"Moonraker rejected the API key ({response.status})"
                        )
                    if response.status >= 400:
                        text = await response.text()
                        raise MoonrakerResponseError(response.status, text[:500])
                    payload = await response.json(content_type=None)
        except (aiohttp.ClientError, TimeoutError) as err:
            raise MoonrakerConnectionError(str(err)) from err
        if isinstance(payload, dict) and "result" in payload:
            return payload["result"]
        return payload

    # -- read endpoints -------------------------------------------------
    async def async_server_info(self) -> dict[str, Any]:
        return await self._request_json("GET", "server/info")

    async def async_printer_info(self) -> dict[str, Any]:
        return await self._request_json("GET", "printer/info")

    async def async_objects_list(self) -> list[str]:
        result = await self._request_json("GET", "printer/objects/list")
        return list(result.get("objects") or [])

    async def async_objects_query(self, objects: list[str]) -> dict[str, Any]:
        # Moonraker wants one bare query key per object: ?print_stats&fan
        query = "&".join(quote(obj, safe="") for obj in objects)
        result = await self._request_json(
            "GET", f"printer/objects/query?{query}"
        )
        return result.get("status") or {}


    async def async_file_metadata(self, filename: str) -> dict[str, Any]:
        return await self._request_json(
            "GET", "server/files/metadata", params={"filename": filename}
        )

    async def async_download_gcode(self, filename: str, max_bytes: int = 100663296) -> bytes:
        """Download one G-code file with a hard size cap (layer view)."""
        path = "server/files/gcodes/" + "/".join(
            quote(part, safe="") for part in filename.split("/")
        )
        url = f"{self.base_url}/{path}"
        try:
            async with self._session.get(
                url, headers=self._headers, timeout=aiohttp.ClientTimeout(total=120, connect=15)
            ) as response:
                if response.status >= 400:
                    raise MoonrakerResponseError(response.status, await response.text())
                chunks: list[bytes] = []
                total = 0
                async for chunk in response.content.iter_chunked(262144):
                    total += len(chunk)
                    if total > max_bytes:
                        raise MoonrakerResponseError(413, "G-code too large for layer view")
                    chunks.append(chunk)
                return b"".join(chunks)
        except (aiohttp.ClientError, TimeoutError) as err:
            raise MoonrakerConnectionError(str(err)) from err

    async def async_history_totals(self) -> dict[str, Any]:
        return await self._request_json("GET", "server/history/totals")

    async def async_queue_status(self) -> dict[str, Any]:
        return await self._request_json("GET", "server/job_queue/status")

    async def async_webcams(self) -> dict[str, Any]:
        return await self._request_json("GET", "server/webcams/list")

    async def async_spoolman_status(self) -> dict[str, Any]:
        return await self._request_json("GET", "server/spoolman/status")

    async def async_announcements(self) -> dict[str, Any]:
        return await self._request_json("GET", "server/announcements/list")

    async def async_timelapse_settings(self) -> dict[str, Any]:
        return await self._request_json("GET", "machine/timelapse/settings")

    async def async_set_timelapse_enabled(self, enabled: bool) -> dict[str, Any]:
        return await self._request_json(
            "POST", "machine/timelapse/settings", json_body={"enabled": enabled}
        )

    async def async_snapshot(self, path: str) -> bytes:
        url = path if path.startswith(("http://", "https://")) else f"{self.base_url}/{path.lstrip('/')}"
        try:
            async with asyncio.timeout(10):
                async with self._session.get(url, headers=self._headers) as response:
                    if response.status >= 400:
                        raise MoonrakerResponseError(response.status, await response.text())
                    return await response.read()
        except (aiohttp.ClientError, TimeoutError) as err:
            raise MoonrakerConnectionError(str(err)) from err

    # -- write endpoints (entity actions only; the card goes via proxy) --
    async def async_print_pause(self) -> None:
        await self._request_json("POST", "printer/print/pause")

    async def async_print_resume(self) -> None:
        await self._request_json("POST", "printer/print/resume")

    async def async_print_cancel(self) -> None:
        await self._request_json("POST", "printer/print/cancel")

    async def async_gcode(self, script: str, timeout: float = 15) -> None:
        await self._request_json(
            "POST", "printer/gcode/script", json_body={"script": script},
            timeout=timeout,
        )

    # -- raw passthrough for the authenticated proxy view ----------------
    async def async_raw(
        self,
        method: str,
        path: str,
        *,
        query_string: str = "",
        headers: dict[str, str] | None = None,
        body: bytes | None = None,
    ) -> aiohttp.ClientResponse:
        """Open an upstream request and return the live response.

        The caller owns the response and must release it. No overall
        timeout: timelapse downloads may stream for a while.
        """
        url = f"{self.base_url}/{path.lstrip('/')}"
        if query_string:
            url = f"{url}?{query_string}"
        merged = {**self._headers, **(headers or {})}
        try:
            return await self._session.request(
                method,
                url,
                headers=merged,
                data=body,
                timeout=aiohttp.ClientTimeout(total=None, connect=15),
            )
        except (aiohttp.ClientError, TimeoutError) as err:
            raise MoonrakerConnectionError(str(err)) from err
