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
from .const import DOMAIN, QUERY_OBJECTS
from .parsing import parse_status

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
        except MoonrakerError as err:
            raise UpdateFailed(str(err)) from err
        return parse_status(
            status,
            self._server_info,
            self._printer_info,
            self._totals,
            now=time.time(),
        )
