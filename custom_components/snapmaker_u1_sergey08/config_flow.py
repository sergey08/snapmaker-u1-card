"""Config flow: plain-language wizard, zeroconf, reconfigure, options.

Decision on non-U1 Moonraker instances: the first submit fails with a
clear "not_u1" error and re-shows the form with a "continue anyway"
checkbox, so a generic Klipper printer can still be added deliberately
but never by accident.
"""

from __future__ import annotations

import logging
from typing import Any

import voluptuous as vol

from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.const import CONF_HOST, CONF_NAME, CONF_PORT
from homeassistant.core import callback
from homeassistant.helpers import selector
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.service_info.zeroconf import ZeroconfServiceInfo

from .api import (
    MoonrakerAuthError,
    MoonrakerClient,
    MoonrakerConnectionError,
    MoonrakerError,
)
from .const import (
    CONF_API_KEY,
    CONF_CONFIRM_NON_U1,
    CONF_ENERGY_ENTITY,
    CONF_MAINTENANCE_BASELINE,
    CONF_MAINTENANCE_HOURS,
    CONF_NOTIFY_SERVICE,
    CONF_NOTIFICATIONS,
    CONF_POWER_ENTITY,
    CONF_SPOOLMAN,
    DEFAULT_NAME,
    DEFAULT_PORT,
    DOMAIN,
)
from .identity import find_duplicate_entry
from .parsing import looks_like_u1

_LOGGER = logging.getLogger(__name__)


async def _async_validate(
    hass: Any, host: str, port: int, api_key: str | None
) -> tuple[str | None, bool]:
    """Return (error_key, is_u1) after a real Moonraker round-trip."""
    client = MoonrakerClient(async_get_clientsession(hass), host, port, api_key)
    try:
        server_info = await client.async_server_info()
        printer_info = await client.async_printer_info()
        try:
            objects = await client.async_objects_list()
        except MoonrakerError:
            objects = []
    except MoonrakerAuthError:
        return "invalid_auth", False
    except MoonrakerConnectionError:
        return "cannot_connect", False
    except MoonrakerError:
        return "cannot_connect", False
    return None, looks_like_u1(server_info, printer_info, objects)


def _connection_schema(defaults: dict[str, Any], show_confirm: bool) -> vol.Schema:
    fields: dict[Any, Any] = {
        vol.Required(CONF_HOST, default=defaults.get(CONF_HOST, "")): str,
        vol.Required(CONF_PORT, default=defaults.get(CONF_PORT, DEFAULT_PORT)): (
            vol.All(vol.Coerce(int), vol.Range(min=1, max=65535))
        ),
        vol.Optional(CONF_API_KEY, default=defaults.get(CONF_API_KEY, "")): (
            selector.TextSelector(
                selector.TextSelectorConfig(type=selector.TextSelectorType.PASSWORD)
            )
        ),
        vol.Required(CONF_NAME, default=defaults.get(CONF_NAME, DEFAULT_NAME)): str,
    }
    if show_confirm:
        fields[vol.Optional(CONF_CONFIRM_NON_U1, default=False)] = bool
    return vol.Schema(fields)


def _options_schema(defaults: dict[str, Any]) -> vol.Schema:
    power_default = defaults.get(CONF_POWER_ENTITY)
    power_field = (
        vol.Optional(CONF_POWER_ENTITY, default=power_default)
        if power_default
        else vol.Optional(CONF_POWER_ENTITY)
    )
    energy_default = defaults.get(CONF_ENERGY_ENTITY)
    energy_field = (
        vol.Optional(CONF_ENERGY_ENTITY, default=energy_default)
        if energy_default else vol.Optional(CONF_ENERGY_ENTITY)
    )
    return vol.Schema(
        {
            power_field: selector.EntitySelector(
                selector.EntitySelectorConfig(
                    domain="sensor", device_class="power"
                )
            ),
            energy_field: selector.EntitySelector(
                selector.EntitySelectorConfig(
                    domain="sensor", device_class="energy"
                )
            ),
            vol.Optional(
                CONF_NOTIFY_SERVICE,
                default=defaults.get(CONF_NOTIFY_SERVICE, ""),
            ): str,
            vol.Optional(
                CONF_MAINTENANCE_HOURS,
                default=defaults.get(CONF_MAINTENANCE_HOURS, 500),
            ): vol.All(vol.Coerce(float), vol.Range(min=1, max=10000)),
            vol.Optional(
                CONF_NOTIFICATIONS,
                default=defaults.get(CONF_NOTIFICATIONS, True),
            ): bool,
            vol.Optional(
                CONF_SPOOLMAN, default=defaults.get(CONF_SPOOLMAN, False)
            ): bool,
            vol.Optional(
                CONF_TIMELAPSE_DEFAULT,
                default=defaults.get(CONF_TIMELAPSE_DEFAULT, True),
            ): bool,
        }
    )


def _clean_options(user_input: dict[str, Any]) -> dict[str, Any]:
    options = {
        CONF_NOTIFICATIONS: bool(user_input.get(CONF_NOTIFICATIONS, True)),
        CONF_SPOOLMAN: bool(user_input.get(CONF_SPOOLMAN, False)),
        CONF_TIMELAPSE_DEFAULT: bool(user_input.get(CONF_TIMELAPSE_DEFAULT, True)),
        CONF_MAINTENANCE_HOURS: float(user_input.get(CONF_MAINTENANCE_HOURS, 500)),
    }
    for key in (CONF_POWER_ENTITY, CONF_ENERGY_ENTITY, CONF_NOTIFY_SERVICE):
        if user_input.get(key):
            options[key] = str(user_input[key]).strip()
    return options


class SnapmakerU1ConfigFlow(ConfigFlow, domain=DOMAIN):
    """Wizard: connection -> optional extras (skippable)."""

    VERSION = 1

    def __init__(self) -> None:
        self._connection: dict[str, Any] = {}
        self._discovery: dict[str, Any] = {}

    async def _async_check_connection(
        self, user_input: dict[str, Any]
    ) -> tuple[dict[str, str], dict[str, Any] | None]:
        """Validate input; return (errors, cleaned_data_or_None)."""
        host = str(user_input[CONF_HOST]).strip()
        port = int(user_input[CONF_PORT])
        api_key = (user_input.get(CONF_API_KEY) or "").strip() or None
        error, is_u1 = await _async_validate(self.hass, host, port, api_key)
        if error:
            return {"base": error}, None
        if not is_u1 and not user_input.get(CONF_CONFIRM_NON_U1):
            return {"base": "not_u1"}, None
        data = {
            CONF_HOST: host,
            CONF_PORT: port,
            CONF_NAME: str(user_input.get(CONF_NAME) or DEFAULT_NAME).strip(),
        }
        if api_key:
            data[CONF_API_KEY] = api_key
        return {}, data

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        defaults = dict(self._discovery)
        show_confirm = False
        if user_input is not None:
            errors, data = await self._async_check_connection(user_input)
            if data is not None:
                await self.async_set_unique_id(
                    f"{data[CONF_HOST].lower()}:{data[CONF_PORT]}"
                )
                self._abort_if_unique_id_configured()
                if find_duplicate_entry(
                    self._async_current_entries(), data[CONF_HOST], data[CONF_PORT]
                ):
                    return self.async_abort(reason="already_configured")
                self._connection = data
                return await self.async_step_extras()
            defaults = user_input
            show_confirm = errors.get("base") == "not_u1"
        return self.async_show_form(
            step_id="user",
            data_schema=_connection_schema(defaults, show_confirm),
            errors=errors,
        )

    async def async_step_extras(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Optional extras; submitting the defaults skips everything."""
        if user_input is not None:
            options = _clean_options(user_input)
            return self.async_create_entry(
                title=self._connection[CONF_NAME],
                data=self._connection,
                options=options,
            )
        return self.async_show_form(
            step_id="extras", data_schema=_options_schema({})
        )

    async def async_step_zeroconf(
        self, discovery_info: ZeroconfServiceInfo
    ) -> ConfigFlowResult:
        host = discovery_info.host
        port = discovery_info.port or DEFAULT_PORT
        properties = discovery_info.properties or {}
        uuid = properties.get("uuid") or properties.get(b"uuid")
        if isinstance(uuid, bytes):
            uuid = uuid.decode(errors="ignore")
        unique_id = f"zeroconf:{uuid}" if uuid else f"{host.lower()}:{port}"
        await self.async_set_unique_id(unique_id)
        self._abort_if_unique_id_configured(
            updates={CONF_HOST: host, CONF_PORT: port}
        )
        if find_duplicate_entry(self._async_current_entries(), host, port):
            return self.async_abort(reason="already_configured")
        self._discovery = {CONF_HOST: host, CONF_PORT: port}
        name = str(discovery_info.name or "")
        if "U1" in name.upper():
            self._discovery[CONF_NAME] = DEFAULT_NAME
        self.context["title_placeholders"] = {"host": host}
        return await self.async_step_zeroconf_confirm()

    async def async_step_zeroconf_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        if user_input is not None:
            return await self.async_step_user()
        return self.async_show_form(
            step_id="zeroconf_confirm",
            description_placeholders={
                "host": self._discovery.get(CONF_HOST, ""),
                "port": str(self._discovery.get(CONF_PORT, DEFAULT_PORT)),
            },
        )

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        entry = self._get_reconfigure_entry()
        errors: dict[str, str] = {}
        defaults = dict(entry.data)
        show_confirm = False
        if user_input is not None:
            errors, data = await self._async_check_connection(user_input)
            if data is not None:
                if find_duplicate_entry(
                    self._async_current_entries(),
                    data[CONF_HOST],
                    data[CONF_PORT],
                    exclude_entry_id=entry.entry_id,
                ):
                    return self.async_abort(reason="already_configured")
                await self.async_set_unique_id(entry.unique_id)
                self._abort_if_unique_id_mismatch()
                return self.async_update_reload_and_abort(
                    entry, data_updates=data
                )
            defaults = user_input
            show_confirm = errors.get("base") == "not_u1"
        return self.async_show_form(
            step_id="reconfigure",
            data_schema=_connection_schema(defaults, show_confirm),
            errors=errors,
        )

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return SnapmakerU1OptionsFlow()


class SnapmakerU1OptionsFlow(OptionsFlow):
    """Change the optional extras after setup."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        if user_input is not None:
            options = _clean_options(user_input)
            return self.async_create_entry(title="", data=options)
        return self.async_show_form(
            step_id="init",
            data_schema=_options_schema(dict(self.config_entry.options)),
        )
