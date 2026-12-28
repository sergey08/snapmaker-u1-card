"""Button platform: pause / resume / cancel."""

from __future__ import annotations

from collections.abc import Awaitable, Callable

from homeassistant.components.button import ButtonEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .api import MoonrakerClient, MoonrakerError
from .const import CONF_MAINTENANCE_BASELINE, DOMAIN
from .coordinator import SnapmakerU1Coordinator
from .entity import SnapmakerU1Entity

# key -> (icon, states in which the button is available, client action)
BUTTONS: dict[
    str, tuple[str, set[str], Callable[[MoonrakerClient], Awaitable[None]]]
] = {
    "pause": ("mdi:pause", {"printing"},
              lambda client: client.async_print_pause()),
    "resume": ("mdi:play", {"paused"},
               lambda client: client.async_print_resume()),
    "cancel": ("mdi:stop", {"printing", "paused"},
               lambda client: client.async_print_cancel()),
}


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    coordinator: SnapmakerU1Coordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities(
        [SnapmakerU1Button(coordinator, entry, key) for key in BUTTONS]
        + [SnapmakerU1MaintenanceReset(coordinator, entry)]
    )


class SnapmakerU1Button(SnapmakerU1Entity, ButtonEntity):
    """Print control button, available only in the matching state."""

    def __init__(
        self, coordinator: SnapmakerU1Coordinator, entry: ConfigEntry, key: str
    ) -> None:
        super().__init__(coordinator, entry, key)
        self._attr_icon = BUTTONS[key][0]

    @property
    def available(self) -> bool:
        if not self.coordinator.last_update_success:
            return False
        return self._data.get("state") in BUTTONS[self._key][1]

    async def async_press(self) -> None:
        try:
            await BUTTONS[self._key][2](self.coordinator.client)
        except MoonrakerError as err:
            raise HomeAssistantError(str(err)) from err
        await self.coordinator.async_request_refresh()


class SnapmakerU1MaintenanceReset(SnapmakerU1Entity, ButtonEntity):
    """Mark maintenance done at current total print hours."""
    _attr_icon = "mdi:wrench-check"
    def __init__(self, coordinator, entry):
        super().__init__(coordinator, entry, "maintenance_reset")
    async def async_press(self):
        baseline = self._data.get("total_print_time_hours")
        if baseline is None:
            raise HomeAssistantError("Total print time unavailable")
        options = {**self._entry.options, CONF_MAINTENANCE_BASELINE: baseline}
        self.hass.config_entries.async_update_entry(self._entry, options=options)
