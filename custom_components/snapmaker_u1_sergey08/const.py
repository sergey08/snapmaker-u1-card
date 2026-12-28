"""Constants for the Snapmaker U1 Card (sergey08) integration."""

from __future__ import annotations

from .naming import DEFAULT_NAME

DOMAIN = "snapmaker_u1_sergey08"
VERSION = "0.4.0-beta.20"

CONF_API_KEY = "api_key"
CONF_CONFIRM_NON_U1 = "confirm_non_u1"
CONF_NOTIFICATIONS = "notifications"
CONF_POWER_ENTITY = "power_entity"
CONF_SPOOLMAN = "spoolman"
CONF_ENERGY_ENTITY = "energy_entity"
CONF_NOTIFY_SERVICE = "notify_service"
CONF_MAINTENANCE_HOURS = "maintenance_hours"
CONF_MAINTENANCE_BASELINE = "maintenance_baseline_hours"
CONF_TIMELAPSE_DEFAULT = "timelapse_default"

DEFAULT_PORT = 80

PLATFORMS = ["sensor", "binary_sensor", "button", "switch", "number", "camera", "event"]

# The card JavaScript is copied into www/ by the release packaging step
# (the coordinator owns snapmaker-u1-card.js in the repository root).
# Until then www/ only contains .gitkeep; the static path is registered
# anyway so the packaged build works without code changes.
STATIC_URL_PATH = "/snapmaker_u1_sergey08/snapmaker-u1-card.js"

# Candidate Klipper objects queried every poll cycle. The coordinator
# intersects this with printer/objects/list, so objects a given firmware
# does not expose are simply skipped. Verified against a real U1 on
# firmware 2.1.2-paxx12-25 (Moonraker 2.1.2, hostname "lava").
QUERY_OBJECTS = [
    "print_stats",
    "display_status",
    "virtual_sdcard",
    "toolhead",
    "extruder",
    "extruder1",
    "extruder2",
    "extruder3",
    "heater_bed",
    "fan",
    "fan_generic cavity_fan",
    "fan_generic exhaust_fan",
    "fan_generic circulation_fan",
    "fan_generic e1_fan",
    "fan_generic e2_fan",
    "fan_generic e3_fan",
    "gcode_move",
    "exclude_object",
    "idle_timeout",
    "temperature_sensor cavity",
    "led cavity_led",
    "filament_detect",
    "print_task_config",
    "filament_motion_sensor e0_filament",
    "filament_motion_sensor e1_filament",
    "filament_motion_sensor e2_filament",
    "filament_motion_sensor e3_filament",
    "pause_resume",
    "heaters",
    "purifier",
    "timelapse",
    "webhooks",
]

EXTRUDER_OBJECTS = ["extruder", "extruder1", "extruder2", "extruder3"]
FAN_OBJECTS = {
    "fan": "fan",
    "cavity_fan": "fan_generic cavity_fan",
    "exhaust_fan": "fan_generic exhaust_fan",
    "circulation_fan": "fan_generic circulation_fan",
}
