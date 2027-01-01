"""Pure helpers: Moonraker payload parsing and proxy allowlist.

This module intentionally has no Home Assistant imports so it can be
unit-tested with plain Python (see tests_integration/).
"""

from __future__ import annotations

import re
from dataclasses import dataclass
from typing import Any

# ---------------------------------------------------------------------------
# Proxy allowlist
# ---------------------------------------------------------------------------

# Exact (method, path) pairs the card is allowed to reach through the
# authenticated proxy. Anything else is a 404. Paths are relative to the
# Moonraker root, without a leading slash.
_EXACT_ROUTES: dict[tuple[str, str], bool] = {
    # (method, path) -> admin_only
    ("GET", "screen/snapshot"): False,
    ("GET", "webcam/snapshot.jpg"): False,
    ("GET", "server/files/camera/monitor.jpg"): False,
    ("POST", "screen/touch"): True,
    ("GET", "server/history/list"): False,
    ("DELETE", "server/history/job"): True,
    ("GET", "server/files/list"): False,
    ("GET", "server/files/metadata"): False,
    ("GET", "printer/objects/query"): False,
    ("GET", "server/gcode_store"): False,
    ("GET", "printer/gcode/help"): False,
    ("GET", "server/job_queue/status"): False,
    ("GET", "server/webcams/list"): False,
    ("GET", "server/spoolman/status"): False,
    ("GET", "server/spoolman/spool_id"): False,
    ("GET", "server/announcements/list"): False,
    ("GET", "machine/timelapse/settings"): False,
    ("POST", "machine/timelapse/settings"): True,
    ("POST", "printer/print/start"): True,
    ("POST", "printer/gcode/script"): True,
}

# Prefix routes with a free-form file path tail (gcodes / timelapses).
_PREFIX_ROUTES: dict[tuple[str, str], bool] = {
    ("GET", "server/files/gcodes/"): False,
    ("GET", "server/files/timelapse/"): False,
    ("DELETE", "server/files/timelapse/"): True,
}


@dataclass(frozen=True)
class ProxyRoute:
    """An allowed proxy route."""

    method: str
    path: str  # upstream Moonraker path, no leading slash
    admin_only: bool


def _safe_tail(tail: str) -> bool:
    """A file path tail must be non-empty and contain no traversal."""
    if not tail or tail.startswith("/") or "\\" in tail:
        return False
    segments = tail.split("/")
    return all(seg not in ("", ".", "..") for seg in segments)


def match_proxy_route(method: str, path: str) -> ProxyRoute | None:
    """Return the allowed route for method+path, or None (caller 404s)."""
    method = method.upper()
    path = path.strip("/")
    if not path or "\\" in path or ".." in path.split("/"):
        return None
    admin = _EXACT_ROUTES.get((method, path))
    if admin is not None:
        return ProxyRoute(method, path, admin)
    for (route_method, prefix), prefix_admin in _PREFIX_ROUTES.items():
        if method == route_method and path.startswith(prefix):
            if _safe_tail(path[len(prefix):]):
                return ProxyRoute(method, path, prefix_admin)
            return None
    return None


_EXCLUDE_RE = re.compile(r"^EXCLUDE_OBJECT\s+NAME=([A-Za-z0-9_.\-]+)$")


def validate_history_delete_query(query_string: str) -> bool:
    """One exact history job only: one bounded uid, never all=true."""
    from urllib.parse import parse_qs

    query = parse_qs(query_string or "", keep_blank_values=True)
    if set(query) != {"uid"} or len(query["uid"]) != 1:
        return False
    uid = query["uid"][0].strip()
    return bool(uid) and len(uid) <= 128 and not any(
        char in uid for char in "\r\n\x00/\\"
    )


def validate_timelapse_delete_path(path: str) -> bool:
    """Only one timelapse video or its cover image may be deleted."""
    prefix = "server/files/timelapse/"
    if not path.startswith(prefix):
        return False
    tail = path[len(prefix):]
    return _safe_tail(tail) and tail.lower().endswith(
        (".mp4", ".webm", ".mov", ".m4v", ".jpg", ".jpeg", ".png")
    )


def validate_timelapse_settings(payload: Any) -> bool:
    """Only the persistent enabled flag may be changed from the card."""
    return (
        isinstance(payload, dict)
        and set(payload) == {"enabled"}
        and isinstance(payload["enabled"], bool)
    )


def validate_exclude_script(script: Any) -> bool:
    """Only a single EXCLUDE_OBJECT NAME=<token> command may pass.

    Rejects semicolons, newlines, extra parameters and quoting tricks:
    the whole script must match the one allowed shape.
    """
    if not isinstance(script, str):
        return False
    return _EXCLUDE_RE.match(script.strip()) is not None


def validate_console_script(script: Any) -> bool:
    """One admin console command: single line, bounded, no chaining."""
    if not isinstance(script, str):
        return False
    text = script.strip()
    return bool(text) and len(text) <= 500 and not any(
        char in text for char in "\r\n\x00;"
    )


def parse_range_header(value: Any) -> tuple[int, int | None] | None:
    """Parse one HTTP byte range; suffix/multi ranges are refused."""
    if not isinstance(value, str):
        return None
    match = re.fullmatch(r"bytes=(\d+)-(\d*)", value.strip())
    if not match:
        return None
    start = int(match.group(1))
    end = int(match.group(2)) if match.group(2) else None
    if end is not None and end < start:
        return None
    return start, end


def validate_touch(payload: Any) -> bool:
    """Validate a screen/touch payload.

    The card (and the printer endpoint) use a=down|move|up with
    numeric x/y. Numeric a from earlier clients stays accepted.
    """
    if not isinstance(payload, dict):
        return False
    a, x, y = payload.get("a"), payload.get("x"), payload.get("y")
    if isinstance(a, str):
        if a not in ("down", "move", "up"):
            return False
    elif isinstance(a, bool) or not isinstance(a, (int, float)) or not 0 <= a <= 10:
        return False
    for value in (x, y):
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            return False
    return 0 <= x <= 100000 and 0 <= y <= 100000


# ---------------------------------------------------------------------------
# U1 detection (config flow)
# ---------------------------------------------------------------------------

def looks_like_u1(
    server_info: dict[str, Any] | None,
    printer_info: dict[str, Any] | None,
    objects: list[str] | None = None,
) -> bool:
    """Heuristic: is this Moonraker instance a Snapmaker U1?

    Real U1 evidence (firmware 2.1.2-paxx12-25): server components
    include "snapmakercloud" and "spoollink", hostname is "lava",
    klipper_path is /home/lava/klipper and Klipper exposes the
    print_task_config / filament_detect objects.
    """
    components = set((server_info or {}).get("components") or [])
    if "snapmakercloud" in components:
        return True
    info = printer_info or {}
    if info.get("hostname") == "lava" and "lava" in str(
        info.get("klipper_path", "")
    ):
        return True
    objs = set(objects or [])
    return "print_task_config" in objs and "filament_detect" in objs


# ---------------------------------------------------------------------------
# Status parsing
# ---------------------------------------------------------------------------

def _num(value: Any) -> float | None:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return None
    return float(value)


def _get(status: dict[str, Any], obj: str, key: str) -> Any:
    section = status.get(obj)
    if isinstance(section, dict):
        return section.get(key)
    return None


EXTRUDERS = ["extruder", "extruder1", "extruder2", "extruder3"]
FANS = {
    "fan": "fan",
    "cavity_fan": "fan_generic cavity_fan",
    "exhaust_fan": "fan_generic exhaust_fan",
    "circulation_fan": "fan_generic circulation_fan",
}


# Pause reasons (beta.28). Mechanism learned from Ironoxx (MIT):
# while paused, the firmware names the reason in print_stats.message
# or, for AI/runout/tangle pauses, only in print_stats.exception
# ({id, index, code, level, message}); exception_manager reports it
# once and empties again. Codes: 532 camera defect detection
# (1 foreign object, 2 spaghetti, 3 residue, 4 dirty nozzle,
# 5 filament wrapped around the head), 523 toolhead (0 runout,
# 38 tangled). 522/0 is the firmware placeholder for no exception.
_PAUSE_EXCEPTION_CODES = {
    (532, 1): "foreign_object",
    (532, 2): "spaghetti",
    (532, 3): "residue",
    (532, 4): "dirty_nozzle",
    (532, 5): "filament_wrapped",
    (523, 0): "filament_runout",
    (523, 38): "filament_tangle",
}
_PAUSE_TEXT_PATTERNS = (
    (("dirty bed", "clean_bed", "clean bed", "foreign"), "foreign_object"),
    (("spaghetti", "noodle"), "spaghetti"),
    (("dirty nozzle",), "dirty_nozzle"),
    (("wraphead", "wrapped"), "filament_wrapped"),
    (("residue",), "residue"),
    (("runout", "run out"), "filament_runout"),
    (("tangle", "entangle"), "filament_tangle"),
    (("plate",), "check_plate"),
)


def classify_pause_reason(
    message: Any, exception: Any, *, exception_stale: bool = False
) -> tuple[str | None, str | None]:
    """(reason code, raw firmware text) for a paused print.

    No data means (None, None): a manual pause invents no reason.
    A stale exception (seen long before the pause) is not its cause.
    """
    text = str(message or "").strip()
    if text.lower() in ("paused", "pause", "print paused"):
        text = ""
    exc = exception if isinstance(exception, dict) else {}
    exc_text = str(exc.get("message") or "").strip()
    if exc.get("id") == 522 and not exc.get("code"):
        exc, exc_text = {}, ""
    if exception_stale:
        exc, exc_text = {}, ""
    code = _PAUSE_EXCEPTION_CODES.get((exc.get("id"), exc.get("code")))
    if code:
        return code, exc_text or text or None
    for candidate in (text, exc_text):
        low = candidate.lower()
        for keys, reason in _PAUSE_TEXT_PATTERNS:
            if any(key in low for key in keys):
                return reason, candidate
    if text:
        return "other", text
    if exc_text:
        return "other", exc_text
    return None, None


def parse_status(
    status: dict[str, Any] | None,
    server_info: dict[str, Any] | None = None,
    printer_info: dict[str, Any] | None = None,
    totals: dict[str, Any] | None = None,
    *,
    now: float | None = None,
    pause_exception_stale: bool = False,
) -> dict[str, Any]:
    """Flatten a printer/objects/query status dict into entity values.

    Tolerates any missing object. ``now`` is a Unix timestamp used for
    the ETA; pass it in so tests stay deterministic.
    """
    status = status or {}
    server_info = server_info or {}
    printer_info = printer_info or {}
    job_totals = (totals or {}).get("job_totals") or {}

    state = _get(status, "print_stats", "state")
    state = str(state).lower() if state else None
    if state not in ("standby", "printing", "paused", "complete",
                     "cancelled", "error"):
        state = "standby" if state is None else state

    # display_status.progress stays 0 early in a print on the U1 while
    # virtual_sdcard already advances; prefer display once it moves.
    display_progress = _num(_get(status, "display_status", "progress"))
    sd_progress = _num(_get(status, "virtual_sdcard", "progress"))
    if display_progress:
        progress = display_progress
    else:
        progress = sd_progress
    progress_pct = round(progress * 100, 1) if progress is not None else None

    total_duration = _num(_get(status, "print_stats", "total_duration"))
    print_duration = _num(_get(status, "print_stats", "print_duration"))
    # Remaining-time estimate from elapsed/progress is meaningless in
    # the first percent (heating, tool changes), so report None there.
    remaining = None
    if (
        state in ("printing", "paused")
        and progress is not None
        and progress >= 0.02
        and print_duration
    ):
        remaining = max(0.0, print_duration / progress - print_duration)
    eta = (now + remaining) if (now is not None and remaining is not None) else None

    layer_info = _get(status, "print_stats", "info") or {}
    message = (
        _get(status, "print_stats", "message")
        or _get(status, "display_status", "message")
        or printer_info.get("state_message")
        or None
    )
    if state == "paused":
        pause_reason, pause_reason_text = classify_pause_reason(
            _get(status, "print_stats", "message"),
            _get(status, "print_stats", "exception"),
            exception_stale=pause_exception_stale,
        )
    else:
        pause_reason, pause_reason_text = None, None

    extruders = []
    for name in EXTRUDERS:
        section = status.get(name)
        if isinstance(section, dict):
            extruders.append(
                {
                    "temperature": _num(section.get("temperature")),
                    "target": _num(section.get("target")),
                    "state": section.get("state"),
                }
            )
        else:
            extruders.append({"temperature": None, "target": None, "state": None})

    fans = {}
    for key, obj in FANS.items():
        speed = _num(_get(status, obj, "speed"))
        fans[key] = round(speed * 100, 1) if speed is not None else None

    # Filament presence: print_task_config.filament_exist is the U1's
    # own per-spool flag; fall back to the motion sensors.
    filament_exist = _get(status, "print_task_config", "filament_exist")
    filament = []
    for index in range(4):
        present = None
        if isinstance(filament_exist, list) and index < len(filament_exist):
            present = bool(filament_exist[index])
        else:
            detected = _get(
                status, f"filament_motion_sensor e{index}_filament",
                "filament_detected",
            )
            if detected is not None:
                present = bool(detected)
        filament.append(present)

    led = _get(status, "led cavity_led", "color_data")
    led_on = None
    if isinstance(led, list) and led and isinstance(led[0], list):
        led_on = any((_num(channel) or 0) > 0 for channel in led[0])

    active = _get(status, "toolhead", "extruder")
    active_index = EXTRUDERS.index(active) + 1 if active in EXTRUDERS else None

    speed_factor = _num(_get(status, "gcode_move", "speed_factor"))
    flow_factor = _num(_get(status, "gcode_move", "extrude_factor"))
    timelapse_preference = _get(status, "print_task_config", "time_lapse_camera")
    timelapse_active = _get(status, "timelapse", "is_active")
    filament_used = _num(_get(status, "print_stats", "filament_used"))
    total_filament = _num(job_totals.get("total_filament_used"))

    return {
        "state": state,
        "printing": state == "printing",
        "paused": state == "paused",
        "current_file": _get(status, "print_stats", "filename") or None,
        "progress": progress_pct,
        "current_layer": layer_info.get("current_layer"),
        "total_layer": layer_info.get("total_layer"),
        "elapsed": total_duration,
        "remaining": remaining,
        "eta": eta,
        "message": message,
        "pause_reason": pause_reason,
        "pause_reason_text": pause_reason_text,
        "bed_temperature": _num(_get(status, "heater_bed", "temperature")),
        "bed_target": _num(_get(status, "heater_bed", "target")),
        "extruders": extruders,
        "cavity_temperature": _num(
            _get(status, "temperature_sensor cavity", "temperature")
        ),
        "fans": fans,
        "speed_factor": round(speed_factor * 100, 1)
        if speed_factor is not None else None,
        "flow_factor": round(flow_factor * 100, 1)
        if flow_factor is not None else None,
        "filament_used": filament_used,
        "filament_present": filament,
        "timelapse_preference": timelapse_preference if isinstance(timelapse_preference, bool) else None,
        "timelapse_active": timelapse_active if isinstance(timelapse_active, bool) else None,
        "led_on": led_on,
        "active_extruder": active_index,
        "klippy_state": server_info.get("klippy_state"),
        "klippy_connected": server_info.get("klippy_connected"),
        "moonraker_version": server_info.get("moonraker_version"),
        "firmware": printer_info.get("software_version"),
        "hostname": printer_info.get("hostname"),
        "total_jobs": _num(job_totals.get("total_jobs")),
        "total_time_hours": (
            round(_num(job_totals.get("total_time")) / 3600, 2)
            if _num(job_totals.get("total_time")) is not None else None
        ),
        "total_print_time_hours": (
            round(_num(job_totals.get("total_print_time")) / 3600, 2)
            if _num(job_totals.get("total_print_time")) is not None else None
        ),
        "total_filament_m": (
            round(total_filament / 1000, 1) if total_filament is not None else None
        ),
    }


def parse_auxiliary(queue=None, webcams=None, spoolman=None, announcements=None, totals=None, timelapse_settings=None, *, maintenance_hours=500, maintenance_baseline=None):
    """Flatten optional Moonraker components; absent components stay None."""
    jobs = (queue or {}).get("queued_jobs") if isinstance(queue, dict) else None
    cams = (webcams or {}).get("webcams") if isinstance(webcams, dict) else None
    ann = (announcements or {}).get("entries") if isinstance(announcements, dict) else None
    job_totals = (totals or {}).get("job_totals") or {}
    print_hours = (_num(job_totals.get("total_print_time")) or 0) / 3600
    baseline = _num(maintenance_baseline)
    if baseline is None:
        baseline = print_hours
    interval = _num(maintenance_hours) or 500
    used = max(0.0, print_hours - baseline)
    return {
        "queue_state": (queue or {}).get("queue_state") if isinstance(queue, dict) else None,
        "queue_count": len(jobs) if isinstance(jobs, list) else None,
        "queue_next_file": jobs[0].get("filename") if isinstance(jobs, list) and jobs else None,
        "queue_jobs": jobs if isinstance(jobs, list) else [],
        "webcam_count": len(cams) if isinstance(cams, list) else None,
        "webcams": cams if isinstance(cams, list) else [],
        "spoolman_connected": (spoolman or {}).get("spoolman_connected") if isinstance(spoolman, dict) else None,
        "spoolman_spool_id": (spoolman or {}).get("spool_id") if isinstance(spoolman, dict) else None,
        "spoolman_pending": len((spoolman or {}).get("pending_reports") or []) if isinstance(spoolman, dict) else None,
        "announcement_count": len(ann) if isinstance(ann, list) else None,
        "timelapse_settings_supported": isinstance(timelapse_settings, dict) and isinstance(timelapse_settings.get("enabled"), bool),
        "timelapse_enabled": timelapse_settings.get("enabled") if isinstance(timelapse_settings, dict) and isinstance(timelapse_settings.get("enabled"), bool) else None,
        "longest_job_hours": round((_num(job_totals.get("longest_job")) or 0)/3600,2) if job_totals else None,
        "longest_print_hours": round((_num(job_totals.get("longest_print")) or 0)/3600,2) if job_totals else None,
        "maintenance_used_hours": round(used,2),
        "maintenance_remaining_hours": round(max(0.0, interval-used),2),
        "maintenance_due": used >= interval,
        "maintenance_baseline_hours": baseline,
    }


def notification_event(previous, current):
    """Return a stable event name for meaningful print transitions."""
    if not previous or previous == current:
        return None
    if current == "paused" and previous == "printing":
        return "paused"
    if previous in ("printing", "paused") and current in ("complete", "cancelled", "error"):
        return current
    if current == "printing" and previous in ("standby", "complete", "cancelled", "error"):
        return "started"
    return None


def timelapse_preference_command(enabled: bool, force: bool = False) -> str:
    """Snapmaker U1 print-preference command (firmware 2.1.2).

    ``SET_TIME_LAPSE_CAMERA ENABLE=…`` is not a command on the U1; the
    preference lives in ``print_task_config.time_lapse_camera`` and is
    set through ``SET_PRINT_PREFERENCES`` while the printer is idle.
    paxx12 firmware also accepts ``FORCE=1`` to skip the printing-state
    guard; stock firmware may reject the unknown parameter, so callers
    try the plain command first and only fall back to FORCE.
    """
    command = f"SET_PRINT_PREFERENCES TIME_LAPSE_CAMERA={1 if enabled else 0}"
    return command + " FORCE=1" if force else command


def timelapse_needs_apply(desired: bool, actual: bool | None) -> bool:
    """True when the printer preference is known to differ from desired."""
    return isinstance(actual, bool) and actual is not bool(desired)


def timelapse_start_action(
    desired: bool,
    preference: bool | None,
    active: bool | None,
    state: str | None,
    layer: Any,
) -> str | None:
    """One-shot rescue when the slicer overwrites the idle preference.

    Snapmaker Orca sends its own print options at launch
    (``SET_PRINT_PREFERENCES ... TIME_LAPSE_CAMERA=0`` plus
    ``SDCARD_PRINT_FILE_WITH_PARAMETERS TIME_LAPSE_CAMERA=0``), so a
    preference applied while idle is lost before ``TIMELAPSE_START``
    runs and Moonraker answers that timelapse cannot start because it
    is not enabled. The only safe counter-move is during preparation
    (printing, layer 0, nothing extruded yet): re-apply the chosen
    preference once and, when recording is wanted but not active,
    start the timelapse once. Once layer 1 is printing the job is
    left alone; the next job gets the rescue instead.
    """
    if str(state or "").lower() != "printing":
        return None
    if layer is None:
        layer_number = 0  # still preparing: layer not reported yet
    else:
        try:
            layer_number = int(layer)
        except (TypeError, ValueError):
            return None
    if layer_number != 0:
        return None
    if desired:
        if active is True:
            return None
        return "apply_and_start"
    if preference is True and active is not True:
        return "apply"
    return None


# ---------------------------------------------------------------------------
# Spoolman slot assignments (beta.28)
# ---------------------------------------------------------------------------

def normalize_spool_assignments(value: Any) -> dict[str, int]:
    """Keep only slot "1".."4" -> positive Spoolman id pairs."""
    result: dict[str, int] = {}
    if isinstance(value, dict):
        for slot in ("1", "2", "3", "4"):
            raw = value.get(slot, value.get(int(slot)))
            if isinstance(raw, bool):
                continue
            try:
                spool_id = int(raw)
            except (TypeError, ValueError):
                continue
            if spool_id > 0:
                result[slot] = spool_id
    return result


def apply_spool_assignment(
    assignments: dict[str, int], slot: int, spool_id: int | None
) -> dict[str, int]:
    """Assign/clear one slot; a spool lives in at most one slot."""
    if slot not in (1, 2, 3, 4):
        raise ValueError("slot must be 1-4")
    result = normalize_spool_assignments(assignments)
    if spool_id is None:
        result.pop(str(slot), None)
        return result
    if isinstance(spool_id, bool) or int(spool_id) <= 0:
        raise ValueError("spool_id must be positive")
    spool_id = int(spool_id)
    for other, assigned in list(result.items()):
        if assigned == spool_id and other != str(slot):
            del result[other]
    result[str(slot)] = spool_id
    return result
