"""Number platform: speed factor (M220) and flow factor (M221)."""

from __future__ import annotations

from homeassistant.components.number import NumberEntity, NumberMode
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import PERCENTAGE
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .api import MoonrakerError
from .const import DOMAIN
from .coordinator import SnapmakerU1Coordinator
from .entity import SnapmakerU1Entity

# key -> (icon, min, max, gcode command)
NUMBERS: dict[str, tuple[str, float, float, str]] = {
    "speed_factor_set": ("mdi:speedometer", 25, 200, "M220"),
    "flow_factor_set": ("mdi:water-percent", 50, 150, "M221"),
}

_DATA_KEY = {
    "speed_factor_set": "speed_factor",
    "flow_factor_set": "flow_factor",
}


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    coordinator: SnapmakerU1Coordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities(
        SnapmakerU1FactorNumber(coordinator, entry, key) for key in NUMBERS
    )


class SnapmakerU1FactorNumber(SnapmakerU1Entity, NumberEntity):
    """Percentage factor backed by gcode_move speed/extrude factor."""

    _attr_native_unit_of_measurement = PERCENTAGE
    _attr_native_step = 1
    _attr_mode = NumberMode.BOX

    def __init__(
        self, coordinator: SnapmakerU1Coordinator, entry: ConfigEntry, key: str
    ) -> None:
        super().__init__(coordinator, entry, key)
        icon, minimum, maximum, self._command = NUMBERS[key]
        self._attr_icon = icon
        self._attr_native_min_value = minimum
        self._attr_native_max_value = maximum

    @property
    def native_value(self) -> float | None:
        return self._data.get(_DATA_KEY[self._key])

    async def async_set_native_value(self, value: float) -> None:
        try:
            await self.coordinator.client.async_gcode(
                f"{self._command} S{value:.0f}"
            )
        except MoonrakerError as err:
            raise HomeAssistantError(str(err)) from err
        await self.coordinator.async_request_refresh()
