"""Persistent print-history backend for Snapmaker U1 Card v0.2.0.

Optional companion integration: the Lovelace card keeps working without it
and only shows a "history unavailable" placeholder. Records live in HA's
native Store (``.storage/snapmaker_u1_history``); thumbnails are stored as
bounded data URLs captured at finish time, never as temporary camera-proxy
URLs. Completion is detected from the printer's real print-state entity
(never inferred from progress alone) and/or reported by the card through
the idempotent ``save_print`` service.
"""

from __future__ import annotations

import base64
import logging
import time
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Event, HomeAssistant, ServiceCall, callback
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.storage import Store
from homeassistant.helpers.typing import ConfigType

from .history_logic import classify_finish, normalize_record, upsert_record

_LOGGER = logging.getLogger(__name__)

DOMAIN = "snapmaker_u1_history"
STORAGE_VERSION = 1
STORAGE_KEY = "snapmaker_u1_history"
DEFAULT_LIMIT = 200

CONF_PRINT_STATE = "print_state_entity"
CONF_FILENAME = "filename_entity"
CONF_PROGRESS = "progress_entity"
CONF_THUMBNAIL = "thumbnail_camera"
CONF_LIMIT = "history_limit"

CONFIG_SCHEMA = vol.Schema({DOMAIN: vol.Schema({})}, extra=vol.ALLOW_EXTRA)

SAVE_SCHEMA = vol.Schema(
    {
        vol.Optional("job_id"): cv.string,
        vol.Optional("print_id"): cv.string,
        vol.Optional("printer_id", default="snapmaker_u1"): cv.string,
        vol.Optional("name", default=""): cv.string,
        vol.Optional("status", default="completed"): vol.In(
            ["completed", "cancelled", "error", "failed"]
        ),
        vol.Optional("started_at"): vol.Coerce(float),
        vol.Optional("finished_at"): vol.Coerce(float),
        vol.Optional("duration_s"): vol.All(vol.Coerce(float), vol.Range(min=0)),
        vol.Optional("duration_seconds"): vol.All(vol.Coerce(float), vol.Range(min=0)),
        vol.Optional("filament_g"): vol.All(vol.Coerce(float), vol.Range(min=0)),
        vol.Optional("energy_kwh"): vol.All(vol.Coerce(float), vol.Range(min=0)),
        vol.Optional("electricity_cost"): vol.All(vol.Coerce(float), vol.Range(min=0)),
        vol.Optional("material_cost"): vol.All(vol.Coerce(float), vol.Range(min=0)),
        vol.Optional("total_cost"): vol.All(vol.Coerce(float), vol.Range(min=0)),
        vol.Optional("thumbnail"): vol.Any(cv.string, None),
        vol.Optional("max_entries", default=DEFAULT_LIMIT): vol.All(
            vol.Coerce(int), vol.Range(min=1, max=200)
        ),
    }
)


class HistoryStore:
    """In-memory records mirrored to HA Store."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.records: list[dict[str, Any]] = []

    async def async_load(self) -> None:
        payload = await self._store.async_load() or {}
        records = payload.get("records")
        if isinstance(records, list):
            self.records = [normalize_record(r) for r in records if isinstance(r, dict)]
        else:
            # Migrate the prototype's per-printer shape.
            prints = payload.get("prints") or {}
            migrated: list[dict[str, Any]] = []
            for printer_id, items in prints.items():
                for item in items or []:
                    migrated.append(normalize_record({**item, "printer_id": printer_id}))
            self.records = migrated

    async def async_save_record(self, record: dict[str, Any], limit: int = DEFAULT_LIMIT) -> None:
        self.records = upsert_record(self.records, record, limit)
        await self._store.async_save({"records": self.records})


async def _async_thumbnail(hass: HomeAssistant, camera_entity: str | None) -> str | None:
    """Capture a bounded persistent thumbnail from a HA camera entity."""
    if not camera_entity:
        return None
    try:
        from homeassistant.components.camera import async_get_image

        image = await async_get_image(hass, camera_entity)
    except Exception:  # noqa: BLE001 - thumbnail is best-effort
        _LOGGER.debug("Could not capture history thumbnail", exc_info=True)
        return None
    encoded = base64.b64encode(image.content).decode()
    data_url = f"data:{image.content_type};base64,{encoded}"
    return data_url if len(data_url) <= 400_000 else None


async def _async_setup_common(hass: HomeAssistant, options: dict[str, Any]) -> HistoryStore:
    data = hass.data.setdefault(DOMAIN, {})
    if "store" in data:
        return data["store"]
    store = HistoryStore(hass)
    await store.async_load()
    data["store"] = store
    data["options"] = options
    limit = int(options.get(CONF_LIMIT) or DEFAULT_LIMIT)

    async def save_print(call: ServiceCall) -> None:
        record = normalize_record(dict(call.data))
        if not record.get("thumbnail"):
            record["thumbnail"] = await _async_thumbnail(
                hass, options.get(CONF_THUMBNAIL)
            )
        await store.async_save_record(record, int(call.data.get("max_entries") or limit))

    hass.services.async_register(DOMAIN, "save_print", save_print, schema=SAVE_SCHEMA)

    @websocket_api.websocket_command(
        {
            vol.Required("type"): "snapmaker_u1_history/list",
            vol.Optional("limit", default=50): vol.All(
                vol.Coerce(int), vol.Range(min=1, max=200)
            ),
        }
    )
    @callback
    def ws_list(
        hass_: HomeAssistant,
        connection: websocket_api.ActiveConnection,
        msg: dict[str, Any],
    ) -> None:
        connection.send_result(msg["id"], {"records": store.records[: msg["limit"]]})

    websocket_api.async_register_command(hass, ws_list)
    return store


def _track_print_state(hass: HomeAssistant, options: dict[str, Any], store: HistoryStore) -> Any:
    """Detect real finish transitions from the configured print-state entity."""
    entity_id = options.get(CONF_PRINT_STATE)
    if not entity_id:
        return None
    session: dict[str, Any] = {}

    @callback
    def _changed(event: Event) -> None:
        old = event.data.get("old_state")
        new = event.data.get("new_state")
        if new is None:
            return
        previous = str(old.state if old else "").lower()
        current = str(new.state).lower()
        if current == "printing" and previous != "printing":
            session.clear()
            session["started_at"] = time.time()
            filename_entity = options.get(CONF_FILENAME)
            state = hass.states.get(filename_entity) if filename_entity else None
            session["name"] = (
                str(state.state).rsplit("/", 1)[-1]
                if state and state.state not in ("unknown", "unavailable")
                else ""
            )
        progress_entity = options.get(CONF_PROGRESS)
        progress_state = hass.states.get(progress_entity) if progress_entity else None
        try:
            progress = float(progress_state.state) if progress_state else None
        except (TypeError, ValueError):
            progress = None
        status = classify_finish(previous, current, progress)
        if status is None:
            return
        finished_at = time.time()
        started_at = float(session.get("started_at") or finished_at)
        filename_entity = options.get(CONF_FILENAME)
        state = hass.states.get(filename_entity) if filename_entity else None
        name = session.get("name") or (
            str(state.state).rsplit("/", 1)[-1]
            if state and state.state not in ("unknown", "unavailable")
            else ""
        )

        async def _save() -> None:
            record = normalize_record(
                {
                    "job_id": f"{int(started_at)}:{name}",
                    "name": name,
                    "status": status,
                    "started_at": started_at,
                    "finished_at": finished_at,
                    "duration_s": max(0, finished_at - started_at),
                }
            )
            record["thumbnail"] = await _async_thumbnail(
                hass, options.get(CONF_THUMBNAIL)
            )
            await store.async_save_record(
                record, int(options.get(CONF_LIMIT) or DEFAULT_LIMIT)
            )

        hass.async_create_task(_save())
        session.clear()

    return async_track_state_change_event(hass, [entity_id], _changed)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """YAML setup (legacy prototype compatibility)."""
    if DOMAIN in config:
        await _async_setup_common(hass, {})
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    options = {**entry.data, **entry.options}
    store = await _async_setup_common(hass, options)
    hass.data[DOMAIN]["options"] = options
    unsub = _track_print_state(hass, options, store)
    if unsub:
        entry.async_on_unload(unsub)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    return True
