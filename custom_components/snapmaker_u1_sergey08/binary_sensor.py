"""Binary sensor platform for the Snapmaker U1."""

from __future__ import annotations

from typing import Any

from homeassistant.components.binary_sensor import (
    BinarySensorDeviceClass,
    BinarySensorEntity,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .coordinator import SnapmakerU1Coordinator
from .entity import SnapmakerU1Entity


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    coordinator: SnapmakerU1Coordinator = hass.data[DOMAIN][entry.entry_id]
    entities: list[BinarySensorEntity] = [
        SnapmakerU1ConnectionSensor(coordinator, entry),
        SnapmakerU1StateSensor(coordinator, entry, "printing", "mdi:printer-3d"),
        SnapmakerU1StateSensor(coordinator, entry, "paused", "mdi:pause-circle"),
    ]
    entities.extend(
        SnapmakerU1FilamentSensor(coordinator, entry, index)
        for index in range(4)
    )
    entities.extend([
        SnapmakerU1DataSensor(coordinator, entry, "maintenance_due", "mdi:wrench"),
        SnapmakerU1DataSensor(coordinator, entry, "spoolman_connected", "mdi:cloud-check-outline"),
    ])
    async_add_entities(entities)


class SnapmakerU1ConnectionSensor(SnapmakerU1Entity, BinarySensorEntity):
    """Moonraker reachability; stays available while the printer is off.

    The card finds its proxy endpoint through the ``proxy_base``
    attribute of this entity.
    """

    _attr_device_class = BinarySensorDeviceClass.CONNECTIVITY
    _attr_icon = "mdi:lan-connect"

    def __init__(
        self, coordinator: SnapmakerU1Coordinator, entry: ConfigEntry
    ) -> None:
        super().__init__(coordinator, entry, "connection")

    @property
    def available(self) -> bool:
        return True

    @property
    def is_on(self) -> bool:
        return self.coordinator.last_update_success

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        data = self._data
        return {
            "proxy_base": f"/api/{DOMAIN}/{self._entry.entry_id}/",
            f"{DOMAIN}_entry_id": self._entry.entry_id,
            "spoolman_assignments": data.get("spoolman_assignments") or {},
            "pause_reason": data.get("pause_reason"),
            "pause_reason_text": data.get("pause_reason_text"),
        }


class SnapmakerU1StateSensor(SnapmakerU1Entity, BinarySensorEntity):
    """Printing / paused flag from print_stats.state."""

    _attr_device_class = BinarySensorDeviceClass.RUNNING

    def __init__(
        self,
        coordinator: SnapmakerU1Coordinator,
        entry: ConfigEntry,
        key: str,
        icon: str,
    ) -> None:
        super().__init__(coordinator, entry, key)
        self._attr_icon = icon

    @property
    def is_on(self) -> bool | None:
        value = self._data.get(self._key)
        return bool(value) if value is not None else None


class SnapmakerU1FilamentSensor(SnapmakerU1Entity, BinarySensorEntity):
    """Filament presence for spools 1-4.

    Source: print_task_config.filament_exist (the U1's own flag),
    falling back to filament_motion_sensor e<N>_filament.
    """

    _attr_device_class = BinarySensorDeviceClass.PRESENCE
    _attr_icon = "mdi:circle-double"

    def __init__(
        self,
        coordinator: SnapmakerU1Coordinator,
        entry: ConfigEntry,
        index: int,
    ) -> None:
        super().__init__(coordinator, entry, f"filament_{index + 1}")
        self._index = index

    @property
    def is_on(self) -> bool | None:
        present = self._data.get("filament_present") or []
        if self._index < len(present):
            return present[self._index]
        return None


class SnapmakerU1DataSensor(SnapmakerU1Entity, BinarySensorEntity):
    """Boolean parsed-data sensor; unknown when component absent."""
    def __init__(self, coordinator, entry, key, icon):
        super().__init__(coordinator, entry, key); self._attr_icon = icon
    @property
    def is_on(self):
        value = self._data.get(self._key)
        return bool(value) if value is not None else None
