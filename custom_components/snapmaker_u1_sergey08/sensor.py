"""Sensor platform for the Snapmaker U1."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorEntityDescription,
    SensorStateClass,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import (
    PERCENTAGE,
    UnitOfLength,
    UnitOfTemperature,
    UnitOfTime,
)
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import CONF_ENERGY_ENTITY, CONF_POWER_ENTITY, DOMAIN
from .coordinator import SnapmakerU1Coordinator
from .entity import SnapmakerU1Entity


@dataclass(frozen=True, kw_only=True)
class U1SensorDescription(SensorEntityDescription):
    """Sensor description with a value extractor over parsed data."""

    value_fn: Callable[[dict[str, Any]], Any]


def _extruder(index: int, field: str) -> Callable[[dict[str, Any]], Any]:
    return lambda data: (data.get("extruders") or [{}] * 4)[index].get(field)


def _fan(key: str) -> Callable[[dict[str, Any]], Any]:
    return lambda data: (data.get("fans") or {}).get(key)


def _eta(data: dict[str, Any]) -> datetime | None:
    eta = data.get("eta")
    return datetime.fromtimestamp(eta, tz=timezone.utc) if eta else None


SENSORS: tuple[U1SensorDescription, ...] = (
    U1SensorDescription(
        key="state", icon="mdi:printer-3d",
        device_class=SensorDeviceClass.ENUM,
        options=["standby", "printing", "paused", "complete",
                 "cancelled", "error"],
        value_fn=lambda d: d.get("state"),
    ),
    U1SensorDescription(
        key="current_file", icon="mdi:file-outline",
        value_fn=lambda d: d.get("current_file"),
    ),
    U1SensorDescription(
        key="progress", icon="mdi:progress-clock",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.get("progress"),
    ),
    U1SensorDescription(
        key="current_layer", icon="mdi:layers-outline",
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.get("current_layer"),
    ),
    U1SensorDescription(
        key="total_layer", icon="mdi:layers",
        value_fn=lambda d: d.get("total_layer"),
    ),
    U1SensorDescription(
        key="elapsed", icon="mdi:timer-outline",
        device_class=SensorDeviceClass.DURATION,
        native_unit_of_measurement=UnitOfTime.SECONDS,
        value_fn=lambda d: d.get("elapsed"),
    ),
    U1SensorDescription(
        key="remaining", icon="mdi:timer-sand",
        device_class=SensorDeviceClass.DURATION,
        native_unit_of_measurement=UnitOfTime.SECONDS,
        value_fn=lambda d: d.get("remaining"),
    ),
    U1SensorDescription(
        key="eta", icon="mdi:clock-check-outline",
        device_class=SensorDeviceClass.TIMESTAMP,
        value_fn=_eta,
    ),
    U1SensorDescription(
        key="message", icon="mdi:message-text-outline",
        value_fn=lambda d: d.get("message"),
    ),
    U1SensorDescription(
        key="pause_reason", icon="mdi:pause-octagon-outline",
        device_class=SensorDeviceClass.ENUM,
        options=["spaghetti", "foreign_object", "residue", "dirty_nozzle",
                 "filament_runout", "filament_tangle", "filament_wrapped",
                 "check_plate", "other"],
        value_fn=lambda d: d.get("pause_reason"),
    ),
    U1SensorDescription(
        key="active_extruder", icon="mdi:printer-3d-nozzle",
        value_fn=lambda d: d.get("active_extruder"),
    ),
    U1SensorDescription(
        key="bed_temperature", icon="mdi:radiator",
        device_class=SensorDeviceClass.TEMPERATURE,
        native_unit_of_measurement=UnitOfTemperature.CELSIUS,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.get("bed_temperature"),
    ),
    U1SensorDescription(
        key="bed_target", icon="mdi:radiator",
        device_class=SensorDeviceClass.TEMPERATURE,
        native_unit_of_measurement=UnitOfTemperature.CELSIUS,
        value_fn=lambda d: d.get("bed_target"),
    ),
    U1SensorDescription(
        key="cavity_temperature", icon="mdi:thermometer",
        device_class=SensorDeviceClass.TEMPERATURE,
        native_unit_of_measurement=UnitOfTemperature.CELSIUS,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.get("cavity_temperature"),
    ),
    U1SensorDescription(
        key="fan_speed", icon="mdi:fan",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=_fan("fan"),
    ),
    U1SensorDescription(
        key="cavity_fan_speed", icon="mdi:fan",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=_fan("cavity_fan"),
    ),
    U1SensorDescription(
        key="exhaust_fan_speed", icon="mdi:fan-chevron-up",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=_fan("exhaust_fan"),
    ),
    U1SensorDescription(
        key="circulation_fan_speed", icon="mdi:fan-auto",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=_fan("circulation_fan"),
    ),
    U1SensorDescription(
        key="speed_factor", icon="mdi:speedometer",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.get("speed_factor"),
    ),
    U1SensorDescription(
        key="flow_factor", icon="mdi:water-percent",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.get("flow_factor"),
    ),
    U1SensorDescription(
        key="filament_used", icon="mdi:printer-3d-nozzle-outline",
        native_unit_of_measurement=UnitOfLength.MILLIMETERS,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.get("filament_used"),
    ),
    U1SensorDescription(
        key="total_jobs", icon="mdi:counter",
        state_class=SensorStateClass.TOTAL_INCREASING,
        value_fn=lambda d: d.get("total_jobs"),
    ),
    U1SensorDescription(
        key="total_print_time", icon="mdi:clock-outline",
        device_class=SensorDeviceClass.DURATION,
        native_unit_of_measurement=UnitOfTime.HOURS,
        state_class=SensorStateClass.TOTAL_INCREASING,
        value_fn=lambda d: d.get("total_print_time_hours"),
    ),
    U1SensorDescription(
        key="total_time", icon="mdi:history",
        device_class=SensorDeviceClass.DURATION,
        native_unit_of_measurement=UnitOfTime.HOURS,
        state_class=SensorStateClass.TOTAL_INCREASING,
        value_fn=lambda d: d.get("total_time_hours"),
    ),
    U1SensorDescription(
        key="total_filament", icon="mdi:tape-measure",
        native_unit_of_measurement=UnitOfLength.METERS,
        state_class=SensorStateClass.TOTAL_INCREASING,
        value_fn=lambda d: d.get("total_filament_m"),
    ),
    U1SensorDescription(
        key="firmware", icon="mdi:chip",
        value_fn=lambda d: d.get("firmware"),
    ),
    U1SensorDescription(
        key="moonraker_version", icon="mdi:moon-waning-crescent",
        value_fn=lambda d: d.get("moonraker_version"),
    ),
    U1SensorDescription(key="queue_state", icon="mdi:playlist-play", value_fn=lambda d: d.get("queue_state")),
    U1SensorDescription(key="queue_count", icon="mdi:playlist-check", state_class=SensorStateClass.MEASUREMENT, value_fn=lambda d: d.get("queue_count")),
    U1SensorDescription(key="queue_next_file", icon="mdi:file-clock-outline", value_fn=lambda d: d.get("queue_next_file")),
    U1SensorDescription(key="longest_job", icon="mdi:timer-outline", device_class=SensorDeviceClass.DURATION, native_unit_of_measurement=UnitOfTime.HOURS, value_fn=lambda d: d.get("longest_job_hours")),
    U1SensorDescription(key="longest_print", icon="mdi:timer-check-outline", device_class=SensorDeviceClass.DURATION, native_unit_of_measurement=UnitOfTime.HOURS, value_fn=lambda d: d.get("longest_print_hours")),
    U1SensorDescription(key="maintenance_remaining", icon="mdi:wrench-clock", device_class=SensorDeviceClass.DURATION, native_unit_of_measurement=UnitOfTime.HOURS, value_fn=lambda d: d.get("maintenance_remaining_hours")),
    U1SensorDescription(key="webcam_count", icon="mdi:cctv", value_fn=lambda d: d.get("webcam_count")),
    U1SensorDescription(key="spoolman_spool_id", icon="mdi:circle-double", value_fn=lambda d: d.get("spoolman_spool_id")),
    U1SensorDescription(key="spoolman_pending", icon="mdi:cloud-upload-outline", value_fn=lambda d: d.get("spoolman_pending")),
    U1SensorDescription(key="announcement_count", icon="mdi:bullhorn-outline", value_fn=lambda d: d.get("announcement_count")),
) + tuple(
    U1SensorDescription(
        key=f"extruder{index + 1}_{field}",
        icon="mdi:printer-3d-nozzle-heat",
        device_class=SensorDeviceClass.TEMPERATURE,
        native_unit_of_measurement=UnitOfTemperature.CELSIUS,
        state_class=(
            SensorStateClass.MEASUREMENT if field == "temperature" else None
        ),
        value_fn=_extruder(index, field),
    )
    for index in range(4)
    for field in ("temperature", "target")
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    coordinator: SnapmakerU1Coordinator = hass.data[DOMAIN][entry.entry_id]
    entities: list[SensorEntity] = [
        SnapmakerU1Sensor(coordinator, entry, description)
        for description in SENSORS
    ]
    power_entity = entry.options.get(CONF_POWER_ENTITY)
    if power_entity:
        entities.append(
            SnapmakerU1PowerSensor(coordinator, entry, power_entity)
        )
    energy_entity = entry.options.get(CONF_ENERGY_ENTITY)
    if energy_entity:
        entities.append(SnapmakerU1EnergySensor(coordinator, entry, energy_entity))
        entities.append(SnapmakerU1JobEnergySensor(coordinator, entry, energy_entity))
    async_add_entities(entities)


class SnapmakerU1Sensor(SnapmakerU1Entity, SensorEntity):
    """One parsed-data sensor."""

    entity_description: U1SensorDescription

    def __init__(
        self,
        coordinator: SnapmakerU1Coordinator,
        entry: ConfigEntry,
        description: U1SensorDescription,
    ) -> None:
        super().__init__(coordinator, entry, description.key)
        self.entity_description = description

    @property
    def native_value(self) -> Any:
        return self.entity_description.value_fn(self._data)

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        if self.entity_description.key == "pause_reason":
            return {"reason_text": self._data.get("pause_reason_text")}
        if self.entity_description.key == "state":
            return {
                "reason": self._data.get("pause_reason"),
                "reason_text": self._data.get("pause_reason_text"),
            }
        return None


class SnapmakerU1PowerSensor(SnapmakerU1Entity, SensorEntity):
    """Mirror of the optional user-selected power sensor (smart plug)."""

    _attr_icon = "mdi:flash"
    _attr_device_class = SensorDeviceClass.POWER
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(
        self,
        coordinator: SnapmakerU1Coordinator,
        entry: ConfigEntry,
        source_entity_id: str,
    ) -> None:
        super().__init__(coordinator, entry, "power")
        self._source = source_entity_id

    @property
    def available(self) -> bool:
        state = self.hass.states.get(self._source)
        return state is not None and state.state not in (
            "unavailable", "unknown",
        )

    @property
    def native_value(self) -> float | None:
        state = self.hass.states.get(self._source)
        try:
            return float(state.state) if state else None
        except (TypeError, ValueError):
            return None

    @property
    def native_unit_of_measurement(self) -> str | None:
        state = self.hass.states.get(self._source)
        return state.attributes.get("unit_of_measurement") if state else None


class SnapmakerU1EnergySensor(SnapmakerU1Entity, SensorEntity):
    """Mirror of optional cumulative energy sensor."""
    _attr_icon = "mdi:lightning-bolt"
    _attr_device_class = SensorDeviceClass.ENERGY
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    def __init__(self, coordinator, entry, source):
        super().__init__(coordinator, entry, "energy"); self._source = source
    @property
    def native_value(self):
        state = self.hass.states.get(self._source)
        try: return float(state.state) if state else None
        except (TypeError, ValueError): return None
    @property
    def native_unit_of_measurement(self):
        state = self.hass.states.get(self._source)
        return state.attributes.get("unit_of_measurement") if state else None


class SnapmakerU1JobEnergySensor(SnapmakerU1EnergySensor):
    """Energy used since current print started (in-memory baseline)."""
    _attr_state_class = SensorStateClass.MEASUREMENT
    def __init__(self, coordinator, entry, source):
        SnapmakerU1Entity.__init__(self, coordinator, entry, "job_energy")
        self._source = source; self._baseline = None; self._file = None
    @property
    def native_value(self):
        total = super().native_value
        if total is None: return None
        state, file = self._data.get("state"), self._data.get("current_file")
        if state == "printing" and (self._baseline is None or file != self._file):
            self._baseline, self._file = total, file
        if self._baseline is None: return None
        return round(max(0.0, total - self._baseline), 4)
