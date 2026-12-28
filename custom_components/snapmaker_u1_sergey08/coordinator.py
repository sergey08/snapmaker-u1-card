"""DataUpdateCoordinator polling the U1's Moonraker API."""

from __future__ import annotations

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
from .parsing import notification_event, parse_auxiliary, parse_status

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
        self._timelapse_applied: bool | None = None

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


    async def async_set_timelapse_default(self, enabled: bool) -> None:
        """Persist the clear default in entry options and apply it now if idle."""
        self.timelapse_default = bool(enabled)
        self._timelapse_applied = None
        options = {**self.entry.options, CONF_TIMELAPSE_DEFAULT: self.timelapse_default}
        # Updating options normally reloads the entry through the update
        # listener; that is intentional here so the choice survives HA
        # restarts and the switch/card read one source of truth.
        self.hass.config_entries.async_update_entry(self.entry, options=options)
        if self.data:
            await self._async_apply_timelapse_default(self.data)

    async def _async_apply_timelapse_default(self, data: dict[str, Any]) -> None:
        """Apply the stored default without disturbing a running print.

        Full moonraker-timelapse exposes persistent settings. The U1
        firmware ships a stub without settings support, so also set the
        Snapmaker print preference while idle. A slicer's start G-code
        can still override that preference for one job; the card says so.
        """
        if self._timelapse_applied == self.timelapse_default:
            return
        state = str(data.get("state") or "").lower()
        if state in ("printing", "paused"):
            return
        applied = False
        if data.get("timelapse_settings_supported"):
            try:
                await self.client.async_set_timelapse_enabled(self.timelapse_default)
                applied = True
            except MoonrakerError as err:
                _LOGGER.debug("Timelapse settings update failed: %s", err)
        try:
            await self.client.async_gcode(
                f"SET_TIME_LAPSE_CAMERA ENABLE={1 if self.timelapse_default else 0}"
            )
            applied = True
        except MoonrakerError as err:
            _LOGGER.debug("Timelapse print preference update failed: %s", err)
        if applied:
            self._timelapse_applied = self.timelapse_default
