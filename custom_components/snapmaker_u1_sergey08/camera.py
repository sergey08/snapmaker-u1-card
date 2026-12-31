"""Camera platform from Moonraker webcam list / U1 snapshot fallback."""
from __future__ import annotations
from homeassistant.components.camera import Camera
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from .api import MoonrakerError
from .const import DOMAIN
from .coordinator import SnapmakerU1Coordinator
from .entity import SnapmakerU1Entity

async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    coordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities([SnapmakerU1Camera(coordinator, entry)], update_before_add=True)

class SnapmakerU1Camera(SnapmakerU1Entity, Camera):
    _attr_icon = "mdi:cctv"
    # Snapshot camera: the U1 webcam is WebRTC in Moonraker, not an
    # MJPEG/RTSP stream Home Assistant can proxy. Advertising no
    # STREAM feature makes picture-entity use async_camera_image.
    _attr_supported_features = 0
    _attr_entity_registry_enabled_default = True
    def __init__(self, coordinator, entry):
        SnapmakerU1Entity.__init__(self, coordinator, entry, "camera")
        Camera.__init__(self)
    def _webcam(self):
        cams = [c for c in (self._data.get("webcams") or []) if c.get("enabled", True)]
        # Moonraker lists the chamber ("case") and the GUI screen.
        # The camera entity is the chamber, never the touch screen.
        for cam in cams:
            if str(cam.get("name", "")).lower() == "case":
                return cam
        for cam in cams:
            if str(cam.get("name", "")).lower() != "gui":
                return cam
        return cams[0] if cams else {}
    @property
    def available(self):
        return self.coordinator.last_update_success
    @property
    def is_streaming(self):
        return False
    @property
    def extra_state_attributes(self):
        return {"mode": "snapshot", "live_stream": False}
    async def async_camera_image(self, width=None, height=None):
        cam = self._webcam()
        path = cam.get("snapshot_url") or "/webcam/snapshot.jpg"
        try:
            return await self.coordinator.client.async_snapshot(path)
        except MoonrakerError:
            return await self.coordinator.client.async_snapshot("/server/files/camera/monitor.jpg")
    async def stream_source(self):
        url = self._webcam().get("stream_url") or ""
        if url.startswith("rtsp://"):
            return url.replace("<ip>", str(self._entry.data.get(CONF_HOST)))
        return None
