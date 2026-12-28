"""Shared entity base: one device per printer, stable unique ids."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST, CONF_NAME, CONF_PORT
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN
from .coordinator import SnapmakerU1Coordinator


class SnapmakerU1Entity(CoordinatorEntity[SnapmakerU1Coordinator]):
    """Base entity tied to one config entry's coordinator."""

    _attr_has_entity_name = True

    def __init__(
        self, coordinator: SnapmakerU1Coordinator, entry: ConfigEntry, key: str
    ) -> None:
        super().__init__(coordinator)
        self._entry = entry
        self._key = key
        self._attr_translation_key = key
        stable = entry.unique_id or entry.entry_id
        self._attr_unique_id = f"{stable}_{key}"

    @property
    def device_info(self) -> DeviceInfo:
        data = self.coordinator.data or {}
        host = self._entry.data.get(CONF_HOST)
        port = self._entry.data.get(CONF_PORT, 80)
        return DeviceInfo(
            identifiers={(DOMAIN, self._entry.entry_id)},
            name=self._entry.data.get(CONF_NAME) or self._entry.title,
            manufacturer="Snapmaker",
            model="U1",
            sw_version=data.get("firmware"),
            configuration_url=f"http://{host}:{port}",
        )

    @property
    def _data(self) -> dict:
        return self.coordinator.data or {}
