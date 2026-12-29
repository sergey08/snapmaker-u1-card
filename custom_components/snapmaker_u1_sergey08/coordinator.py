"""DataUpdateCoordinator polling the U1's Moonraker API."""

from __future__ import annotations

import asyncio
import logging
import time
from datetime import timedelta
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import (
    DataUpdateCoordinator,
    UpdateFailed,
)

from .api import MoonrakerClient, MoonrakerError
from .const import CONF_MAINTENANCE_BASELINE, CONF_MAINTENANCE_HOURS, CONF_NOTIFICATIONS, CONF_NOTIFY_SERVICE, CONF_SPOOLMAN, CONF_TIMELAPSE_DEFAULT, DOMAIN, QUERY_OBJECTS
from .layer_view import layer_payload, parse_gcode_layers
from .parsing import notification_event, parse_auxiliary, parse_status, timelapse_needs_apply, timelapse_preference_command

_LOGGER = logging.getLogger(__name__)

# server/info, printer/info and history totals change slowly.
_SLOW_EVERY = 12  # cycles (~60 s at the 5 s poll interval)
_OBJECTS_EVERY = 60  # re-check the object list every ~5 min


class SnapmakerU1Coordinator(DataUpdateCoordinator[dict[str, Any]]):
    """Poll Moonraker; tolerate missing objects and a powered-off printer."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        client: MoonrakerClient,
    ) -> None:
        super().__init__(
            hass,
            _LOGGER,
            name=f"{DOMAIN}_{entry.entry_id}",
            update_interval=timedelta(seconds=5),
            config_entry=entry,
        )
        self.entry = entry
        self.client = client
        self._cycle = 0
        self._available_objects: list[str] | None = None
        self._server_info: dict[str, Any] = {}
        self._printer_info: dict[str, Any] = {}
        self._totals: dict[str, Any] = {}
        self._aux: dict[str, Any] = {}
        self._last_state: str | None = None
        self.timelapse_default = bool(entry.options.get(CONF_TIMELAPSE_DEFAULT, True))
        self._timelapse_last_attempt = 0.0
        self._timelapse_settings_stub = False
        self._timelapse_unknown_attempted = False
        self._layer_cache: dict[str, dict[str, Any]] = {}
        self._layer_locks: dict[str, asyncio.Lock] = {}

    @property
    def available_objects(self) -> list[str]:
        return self._available_objects or []

    async def _async_refresh_objects(self) -> None:
        objects = await self.client.async_objects_list()
        wanted = [obj for obj in QUERY_OBJECTS if obj in objects]
        # Keep any extra heater/fan/sensor the firmware may add later.
        self._available_objects = wanted

    async def _async_update_data(self) -> dict[str, Any]:
        self._cycle += 1
        try:
            if (
                self._available_objects is None
                or self._cycle % _OBJECTS_EVERY == 0
            ):
                await self._async_refresh_objects()
            try:
                status = await self.client.async_objects_query(
                    self._available_objects or []
                )
            except MoonrakerError:
                # Object set may have changed (firmware update): refresh
                # the list once and retry before giving up this cycle.
                await self._async_refresh_objects()
                status = await self.client.async_objects_query(
                    self._available_objects or []
                )
            if self._cycle == 1 or self._cycle % _SLOW_EVERY == 0:
                self._server_info = await self.client.async_server_info()
                self._printer_info = await self.client.async_printer_info()
                try:
                    self._totals = await self.client.async_history_totals()
                except MoonrakerError as err:
                    _LOGGER.debug("History totals unavailable: %s", err)
                self._aux = await self._async_auxiliary()
        except MoonrakerError as err:
            raise UpdateFailed(str(err)) from err
        data = parse_status(
            status,
            self._server_info,
            self._printer_info,
            self._totals,
            now=time.time(),
        )
        data.update(self._aux)
        data["timelapse_default"] = self.timelapse_default
        await self._async_apply_timelapse_default(data)
        await self._async_notify_transition(data)
        return data

    async def _async_auxiliary(self) -> dict[str, Any]:
        async def optional(coro):
            try:
                return await coro
            except MoonrakerError:
                return None
        queue = await optional(self.client.async_queue_status())
        webcams = await optional(self.client.async_webcams())
        announcements = await optional(self.client.async_announcements())
        timelapse_settings = await optional(self.client.async_timelapse_settings())
        spoolman = None
        if self.entry.options.get(CONF_SPOOLMAN):
            spoolman = await optional(self.client.async_spoolman_status())
        return parse_auxiliary(
            queue, webcams, spoolman, announcements, self._totals,
            timelapse_settings,
            maintenance_hours=self.entry.options.get(CONF_MAINTENANCE_HOURS, 500),
            maintenance_baseline=self.entry.options.get(CONF_MAINTENANCE_BASELINE),
        )

    async def _async_notify_transition(self, data: dict[str, Any]) -> None:
        current = data.get("state")
        event = notification_event(self._last_state, current)
        self._last_state = current
        if not event:
            return
        self.hass.bus.async_fire(f"{DOMAIN}_print_event", {
            "entry_id": self.entry.entry_id, "event": event,
            "file": data.get("current_file"), "progress": data.get("progress"),
        })
        if not self.entry.options.get(CONF_NOTIFICATIONS, True):
            return
        title = self.entry.title
        message = f"{event}: {data.get('current_file') or title}"
        await self.hass.services.async_call(
            "persistent_notification", "create",
            {"title": title, "message": message,
             "notification_id": f"{DOMAIN}_{self.entry.entry_id}_{event}"},
            blocking=False,
        )
        service = str(self.entry.options.get(CONF_NOTIFY_SERVICE) or "").strip()
        if "." in service:
            domain, name = service.split(".", 1)
            if self.hass.services.has_service(domain, name):
                await self.hass.services.async_call(
                    domain, name, {"title": title, "message": message}, blocking=False
                )



    async def async_layer_view(
        self, filename: str | None, layer: int | None
    ) -> dict[str, Any]:
        """Parsed layer view for one file, cached per file revision.

        The whole G-code is downloaded and parsed once in the executor;
        the card then asks for one layer at a time and compares segment
        byte offsets with virtual_sdcard.file_position live.
        """
        name = str(filename or (self.data or {}).get("current_file") or "").strip()
        if not name or name.startswith("/") or ".." in name.split("/"):
            raise ValueError("invalid filename")
        metadata = await self.client.async_file_metadata(name)
        key = "|".join(
            str(metadata.get(field) or "")
            for field in ("filename", "size", "modified")
        ) or name
        if key not in self._layer_cache:
            lock = self._layer_locks.setdefault(key, asyncio.Lock())
            async with lock:
                if key not in self._layer_cache:
                    raw = await self.client.async_download_gcode(name)
                    parsed = await self.hass.async_add_executor_job(
                        parse_gcode_layers, raw
                    )
                    self._layer_cache[key] = parsed
                    while len(self._layer_cache) > 3:
                        oldest = next(iter(self._layer_cache))
                        self._layer_cache.pop(oldest, None)
                        self._layer_locks.pop(oldest, None)
        payload = layer_payload(self._layer_cache[key], layer)
        payload.update(
            {
                "filename": name,
                "file_size": metadata.get("size"),
                "file_colors": metadata.get("filament_colour") or metadata.get("filament_color") or [],
                "filament_types": metadata.get("filament_type") or [],
            }
        )
        return payload

    async def async_set_timelapse_default(self, enabled: bool) -> None:
        """Persist the clear default in entry options and apply it now if idle."""
        self.timelapse_default = bool(enabled)
        self._timelapse_last_attempt = 0.0
        self._timelapse_settings_stub = False
        self._timelapse_unknown_attempted = False
        self._layer_cache: dict[str, dict[str, Any]] = {}
        self._layer_locks: dict[str, asyncio.Lock] = {}
        options = {**self.entry.options, CONF_TIMELAPSE_DEFAULT: self.timelapse_default}
        # Updating options normally reloads the entry through the update
        # listener; that is intentional here so the choice survives HA
        # restarts and the switch/card read one source of truth.
        self.hass.config_entries.async_update_entry(self.entry, options=options)
        if self.data:
            await self._async_apply_timelapse_default(self.data)

    async def _async_apply_timelapse_default(self, data: dict[str, Any]) -> None:
        """Apply the stored default and verify it by reading it back.

        The U1 preference is ``print_task_config.time_lapse_camera`` and
        only changes while idle through ``SET_PRINT_PREFERENCES``. The
        paxx12 Moonraker timelapse component is a stub: its settings
        endpoint answers ``enabled: false`` without settings support, so
        a POST that does not change the read-back is remembered as a
        stub instead of being retried forever. A slicer job still needs
        ``TIMELAPSE_START``/``TIMELAPSE_TAKE_FRAME`` in its G-code.
        """
        state = str(data.get("state") or "").lower()
        if state in ("printing", "paused"):
            return
        preference_mismatch = timelapse_needs_apply(
            self.timelapse_default, data.get("timelapse_preference")
        )
        # Unknown preference (generic Klipper): apply once per attempt
        # window so the choice still reaches the printer.
        preference_unknown = data.get("timelapse_preference") is None and not self._timelapse_unknown_attempted
        settings_mismatch = (
            not self._timelapse_settings_stub
            and data.get("timelapse_settings_supported")
            and data.get("timelapse_enabled") is not self.timelapse_default
        )
        if not (preference_mismatch or preference_unknown or settings_mismatch):
            return
        now = time.monotonic()
        if now - self._timelapse_last_attempt < 60:
            return
        self._timelapse_last_attempt = now
        if settings_mismatch:
            try:
                await self.client.async_set_timelapse_enabled(self.timelapse_default)
                readback = await self.client.async_timelapse_settings()
                enabled = readback.get("enabled") if isinstance(readback, dict) else None
                data["timelapse_enabled"] = enabled if isinstance(enabled, bool) else None
                if enabled is not self.timelapse_default:
                    # Stub endpoint (paxx12): do not spam it; the U1
                    # print preference below is the real switch.
                    self._timelapse_settings_stub = True
                    data["timelapse_settings_supported"] = False
            except MoonrakerError as err:
                _LOGGER.debug("Timelapse settings update failed: %s", err)
        if preference_mismatch or preference_unknown:
            self._timelapse_unknown_attempted = True
            try:
                await self.client.async_gcode(
                    timelapse_preference_command(self.timelapse_default)
                )
            except MoonrakerError as err:
                _LOGGER.debug("Timelapse print preference update failed: %s", err)
