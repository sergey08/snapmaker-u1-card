"""Switch platform: cavity LED (led cavity_led)."""

from __future__ import annotations

from typing import Any

from homeassistant.components.switch import SwitchEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .api import MoonrakerError
from .const import DOMAIN
from .coordinator import SnapmakerU1Coordinator
from .entity import SnapmakerU1Entity


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    coordinator: SnapmakerU1Coordinator = hass.data[DOMAIN][entry.entry_id]
    # Only create the light switch when the firmware exposes the LED.
    # If the printer was off at setup we cannot know, so create it and
    # let it report unknown until the first successful poll.
    if not coordinator.available_objects or (
        "led cavity_led" in coordinator.available_objects
    ):
        async_add_entities([SnapmakerU1CavityLight(coordinator, entry)])


class SnapmakerU1CavityLight(SnapmakerU1Entity, SwitchEntity):
    """Chamber light. Real U1 color_data is [R, G, B, W]; white drives it."""

    _attr_icon = "mdi:lightbulb-outline"

    def __init__(
        self, coordinator: SnapmakerU1Coordinator, entry: ConfigEntry
    ) -> None:
        super().__init__(coordinator, entry, "cavity_light")

    @property
    def is_on(self) -> bool | None:
        return self._data.get("led_on")

    async def _async_set(self, white: int) -> None:
        try:
            await self.coordinator.client.async_gcode(
                f"SET_LED LED=cavity_led WHITE={white}"
            )
        except MoonrakerError as err:
            raise HomeAssistantError(str(err)) from err
        await self.coordinator.async_request_refresh()

    async def async_turn_on(self, **kwargs: Any) -> None:
        await self._async_set(1)

    async def async_turn_off(self, **kwargs: Any) -> None:
        await self._async_set(0)
