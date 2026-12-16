"""Config flow for Snapmaker U1 Print History."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant import config_entries
from homeassistant.helpers import selector

from . import CONF_FILENAME, CONF_LIMIT, CONF_PRINT_STATE, CONF_PROGRESS, CONF_THUMBNAIL, DOMAIN


class SnapmakerU1HistoryConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Single-instance setup; entity fields are optional but recommended."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")
        if user_input is not None:
            return self.async_create_entry(title="Snapmaker U1 Print History", data=user_input)
        schema = vol.Schema(
            {
                vol.Optional(CONF_PRINT_STATE): selector.EntitySelector(
                    selector.EntitySelectorConfig(domain="sensor")
                ),
                vol.Optional(CONF_FILENAME): selector.EntitySelector(
                    selector.EntitySelectorConfig(domain="sensor")
                ),
                vol.Optional(CONF_PROGRESS): selector.EntitySelector(
                    selector.EntitySelectorConfig(domain="sensor")
                ),
                vol.Optional(CONF_THUMBNAIL): selector.EntitySelector(
                    selector.EntitySelectorConfig(domain="camera")
                ),
                vol.Optional(CONF_LIMIT, default=200): selector.NumberSelector(
                    selector.NumberSelectorConfig(min=1, max=200, mode="box")
                ),
            }
        )
        return self.async_show_form(step_id="user", data_schema=schema)
