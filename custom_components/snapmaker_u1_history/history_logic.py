"""Pure print-history logic, testable without Home Assistant."""

from __future__ import annotations

import time
from typing import Any

MAX_THUMBNAIL_CHARS = 400_000
STATUSES = ("completed", "cancelled", "error")


def _number(value: Any, default: float = 0.0) -> float:
    try:
        number = float(value)
    except (TypeError, ValueError):
        return default
    return number if number >= 0 else default


def _timestamp(value: Any, default: float) -> float:
    number = _number(value, 0)
    if number > 10_000_000_000:  # milliseconds
        number /= 1000
    return number or default


def classify_finish(previous: str, current: str, progress: float | None) -> str | None:
    """Return a record status for a print-state transition, or None.

    Completion requires the printer's real ``complete`` state; progress alone
    never proves success. A ``complete`` state with clearly low progress is
    treated as interrupted/error rather than a successful print.
    """
    previous = str(previous or "").lower()
    current = str(current or "").lower()
    if previous not in ("printing", "paused", "pausing", "resuming"):
        return None
    if current == "complete":
        if progress is not None and progress < 90:
            return "error"
        return "completed"
    if current == "cancelled":
        return "cancelled"
    if current == "error":
        return "error"
    return None


def normalize_record(data: dict[str, Any], now: float | None = None) -> dict[str, Any]:
    """Normalize card and legacy prototype payloads into one record shape."""
    now = time.time() if now is None else now
    status = str(data.get("status") or "completed").lower()
    if status == "failed":
        status = "error"
    if status not in STATUSES:
        status = "completed"
    finished_at = _timestamp(
        data.get("finished_at") or data.get("completed_at") or data.get("saved_at"), now
    )
    duration = _number(data.get("duration_s", data.get("duration_seconds")))
    started_at = _timestamp(data.get("started_at"), max(0, finished_at - duration))
    electricity = _number(data.get("electricity_cost"))
    material = _number(data.get("material_cost"))
    thumbnail = data.get("thumbnail")
    if not (
        isinstance(thumbnail, str)
        and thumbnail.startswith("data:image/")
        and len(thumbnail) <= MAX_THUMBNAIL_CHARS
    ):
        thumbnail = None
    job_id = str(data.get("job_id") or data.get("print_id") or "").strip()
    if not job_id:
        job_id = f"{int(finished_at)}:{data.get('name') or 'print'}"
    return {
        "job_id": job_id,
        "printer_id": str(data.get("printer_id") or "snapmaker_u1"),
        "name": str(data.get("name") or ""),
        "status": status,
        "started_at": started_at,
        "finished_at": finished_at,
        "duration_s": duration,
        "filament_g": _number(data.get("filament_g")),
        "energy_kwh": _number(data.get("energy_kwh")),
        "electricity_cost": electricity,
        "material_cost": material,
        "total_cost": _number(data.get("total_cost"), electricity + material)
        or electricity + material,
        "thumbnail": thumbnail,
    }


def upsert_record(
    records: list[dict[str, Any]], record: dict[str, Any], limit: int = 200
) -> list[dict[str, Any]]:
    """Insert idempotently by job_id, newest first, capped at limit."""
    limit = max(1, min(200, int(limit)))
    kept = [item for item in records if item.get("job_id") != record["job_id"]]
    kept.insert(0, record)
    kept.sort(key=lambda item: _number(item.get("finished_at")), reverse=True)
    return kept[:limit]


def summarize(records: list[dict[str, Any]], days: int, now: float | None = None) -> dict[str, Any]:
    now = time.time() if now is None else now
    cutoff = now - days * 86400
    rows = [r for r in records if _number(r.get("finished_at")) >= cutoff]
    total = lambda key: sum(_number(r.get(key)) for r in rows)  # noqa: E731
    return {
        "count": len(rows),
        "hours": total("duration_s") / 3600,
        "filament_g": total("filament_g"),
        "energy_kwh": total("energy_kwh"),
        "electricity_cost": total("electricity_cost"),
        "material_cost": total("material_cost"),
        "total_cost": total("total_cost"),
    }
