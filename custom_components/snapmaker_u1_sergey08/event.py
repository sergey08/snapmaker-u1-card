"""Print transition event entity."""
from __future__ import annotations
from homeassistant.components.event import EventDeviceClass, EventEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from .const import DOMAIN
from .entity import SnapmakerU1Entity
from .parsing import notification_event

async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    async_add_entities([SnapmakerU1PrintEvent(hass.data[DOMAIN][entry.entry_id], entry)])

class SnapmakerU1PrintEvent(SnapmakerU1Entity, EventEntity):
    _attr_device_class = EventDeviceClass.BUTTON
    _attr_event_types = ["started", "paused", "complete", "cancelled", "error"]
    def __init__(self, coordinator, entry):
        super().__init__(coordinator, entry, "print_event"); self._last = None
    @callback
    def _handle_coordinator_update(self):
        current = self._data.get("state")
        event = notification_event(self._last, current)
        self._last = current
        if event:
            self._trigger_event(event, {"file": self._data.get("current_file"), "progress": self._data.get("progress"), "reason": self._data.get("pause_reason"), "reason_text": self._data.get("pause_reason_text")})
        super()._handle_coordinator_update()
