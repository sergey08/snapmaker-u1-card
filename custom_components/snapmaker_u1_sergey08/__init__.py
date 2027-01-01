"""Snapmaker U1 Card (sergey08) integration.

Sets up a Moonraker polling coordinator, the entity platforms, the
authenticated card proxy view and the Lovelace card resource. The card
JavaScript itself lives in the repository root and is copied into
www/ by the release packaging step (coordinator-owned); until then
www/ holds only .gitkeep and the static path simply 404s.
"""

from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.components import frontend
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST, CONF_NAME, CONF_PORT
import voluptuous as vol
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .api import MoonrakerClient
from .const import CONF_API_KEY, DOMAIN, PLATFORMS, STATIC_URL_PATH, VERSION
from .coordinator import SnapmakerU1Coordinator
from .naming import migrated_default_name
from .views import SnapmakerU1ProxyView

_LOGGER = logging.getLogger(__name__)

_SERVICES_REGISTERED = f"{DOMAIN}_services_registered"
_VIEWS_REGISTERED = f"{DOMAIN}_views_registered"
_STATIC_REGISTERED = f"{DOMAIN}_static_registered"


async def _async_register_frontend(hass: HomeAssistant) -> None:
    """Register the proxy view and card resource once per HA run.

    Home Assistant cannot unregister views or static paths, so these
    survive entry unload; the view 404s for unknown entry ids.
    """
    if not hass.data.get(_VIEWS_REGISTERED):
        hass.http.register_view(SnapmakerU1ProxyView())
        hass.data[_VIEWS_REGISTERED] = True
    if not hass.data.get(_STATIC_REGISTERED):
        www_dir = Path(__file__).parent / "www"
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(
                    STATIC_URL_PATH,
                    str(www_dir / "snapmaker-u1-card.js"),
                    cache_headers=False,
                )
            ]
        )
        frontend.add_extra_js_url(hass, f"{STATIC_URL_PATH}?v={VERSION}")
        hass.data[_STATIC_REGISTERED] = True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up one printer from a config entry."""
    # Beta.1/beta.2 used the generic printer name for the entry and device,
    # which is easily confused with Moonraker/Ironoxx entries. Rename only
    # that untouched default; custom names, entity IDs and unique IDs stay.
    migrated_name = migrated_default_name(entry.data, entry.title)
    if migrated_name:
        hass.config_entries.async_update_entry(
            entry,
            data={**entry.data, CONF_NAME: migrated_name},
            title=migrated_name,
        )
    await _async_register_frontend(hass)

    client = MoonrakerClient(
        async_get_clientsession(hass),
        entry.data[CONF_HOST],
        entry.data.get(CONF_PORT, 80),
        entry.data.get(CONF_API_KEY),
    )
    _async_register_services(hass)
    coordinator = SnapmakerU1Coordinator(hass, entry, client)
    await coordinator.async_load_spool_assignments()
    # Do not fail setup when the printer is off: entities come up
    # unavailable (except the connection sensor) and recover on poll.
    await coordinator.async_refresh()

    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = coordinator
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def _async_options_updated(hass: HomeAssistant, entry: ConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload one printer; view/static path stay registered (see above)."""
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        hass.data.get(DOMAIN, {}).pop(entry.entry_id, None)
    return unloaded


def _async_register_services(hass: HomeAssistant) -> None:
    """Register set_spool/clear_spool once (beta.28 scan assignment)."""
    if hass.data.get(_SERVICES_REGISTERED):
        return
    hass.data[_SERVICES_REGISTERED] = True

    def _coordinator(call: ServiceCall):
        entries = hass.data.get(DOMAIN) or {}
        entry_id = call.data.get("entry_id")
        if entry_id:
            coordinator = entries.get(entry_id)
            if coordinator is None:
                raise HomeAssistantError(f"Unknown {DOMAIN} entry_id")
            return coordinator
        if len(entries) == 1:
            return next(iter(entries.values()))
        raise HomeAssistantError(
            "entry_id is required with several Snapmaker U1 entries"
        )

    async def _set_spool(call: ServiceCall) -> None:
        await _coordinator(call).async_set_spool(
            call.data["slot"], call.data["spool_id"]
        )

    async def _clear_spool(call: ServiceCall) -> None:
        await _coordinator(call).async_set_spool(call.data["slot"], None)

    hass.services.async_register(
        DOMAIN, "set_spool", _set_spool,
        schema=vol.Schema({
            vol.Required("slot"): vol.All(vol.Coerce(int), vol.Range(min=1, max=4)),
            vol.Required("spool_id"): vol.All(vol.Coerce(int), vol.Range(min=1)),
            vol.Optional("entry_id"): cv.string,
        }),
    )
    hass.services.async_register(
        DOMAIN, "clear_spool", _clear_spool,
        schema=vol.Schema({
            vol.Required("slot"): vol.All(vol.Coerce(int), vol.Range(min=1, max=4)),
            vol.Optional("entry_id"): cv.string,
        }),
    )
