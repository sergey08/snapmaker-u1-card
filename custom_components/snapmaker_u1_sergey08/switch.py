"""Switch platform: cavity LED and persistent timelapse default."""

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
        async_add_entities([
            SnapmakerU1CavityLight(coordinator, entry),
            SnapmakerU1TimelapseDefault(coordinator, entry),
        ])
    else:
        async_add_entities([SnapmakerU1TimelapseDefault(coordinator, entry)])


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


class SnapmakerU1TimelapseDefault(SnapmakerU1Entity, SwitchEntity):
    """Record a timelapse by default; stored in config-entry options."""

    _attr_icon = "mdi:movie-open-play-outline"

    def __init__(self, coordinator, entry):
        super().__init__(coordinator, entry, "timelapse_default")

    @property
    def is_on(self) -> bool:
        return bool(self.coordinator.timelapse_default)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            "proxy_base": f"/api/snapmaker_u1_sergey08/{self._entry.entry_id}/",
            "snapmaker_u1_timelapse_default": True,
            "moonraker_settings_supported": self._data.get(
                "timelapse_settings_supported"
            ),
            "printer_timelapse_preference": self._data.get(
                "timelapse_preference"
            ),
            "moonraker_timelapse_enabled": self._data.get("timelapse_enabled"),
            "timelapse_active": self._data.get("timelapse_active"),
            "timelapse_conflict": bool(self._data.get("timelapse_conflict")),
            "timelapse_job_rescue": self._data.get("timelapse_job_rescue"),
        }

    async def async_turn_on(self, **kwargs: Any) -> None:
        await self.coordinator.async_set_timelapse_default(True)

    async def async_turn_off(self, **kwargs: Any) -> None:
        await self.coordinator.async_set_timelapse_default(False)
