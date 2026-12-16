"""Offline tests for the print-history logic (no HA required)."""

import sys
from pathlib import Path

sys.path.insert(
    0, str(Path(__file__).resolve().parents[1] / "custom_components" / "snapmaker_u1_history")
)

from history_logic import classify_finish, normalize_record, summarize, upsert_record  # noqa: E402


def test_classify_finish_requires_real_complete_state():
    assert classify_finish("printing", "complete", 100) == "completed"
    assert classify_finish("printing", "complete", 42) == "error"
    assert classify_finish("printing", "cancelled", 42) == "cancelled"
    assert classify_finish("paused", "error", 42) == "error"
    assert classify_finish("standby", "complete", 100) is None
    assert classify_finish("printing", "paused", 42) is None
    assert classify_finish("printing", "unavailable", 42) is None


def test_normalize_legacy_and_card_payloads():
    legacy = normalize_record(
        {
            "printer_id": "u1",
            "print_id": "abc",
            "name": "part.gcode",
            "status": "failed",
            "duration_seconds": 600,
            "electricity_cost": 0.1,
            "material_cost": 0.2,
        },
        now=1_700_000_000,
    )
    assert legacy["job_id"] == "abc"
    assert legacy["status"] == "error"
    assert legacy["duration_s"] == 600
    assert legacy["total_cost"] == 0.30000000000000004 or legacy["total_cost"] == 0.3
    card = normalize_record(
        {"job_id": "1:part", "name": "part", "finished_at": 1_700_000_000_000,
         "thumbnail": "https://example.invalid/x.png"},
        now=1_700_000_000,
    )
    assert card["finished_at"] == 1_700_000_000
    assert card["thumbnail"] is None  # temporary URLs are never persisted
    thumb = normalize_record(
        {"job_id": "2", "thumbnail": "data:image/png;base64,AAAA"}, now=1_700_000_000
    )
    assert thumb["thumbnail"].startswith("data:image/png")


def test_upsert_is_idempotent_and_capped():
    records = []
    for i in range(5):
        records = upsert_record(
            records, normalize_record({"job_id": str(i), "finished_at": 100 + i}), limit=3
        )
    assert [r["job_id"] for r in records] == ["4", "3", "2"]
    records = upsert_record(
        records, normalize_record({"job_id": "4", "finished_at": 200, "name": "new"}), limit=3
    )
    assert len(records) == 3 and records[0]["name"] == "new"


def test_summarize_periods():
    now = 1_700_000_000
    records = [
        normalize_record({"job_id": "a", "finished_at": now - 86400, "duration_s": 3600,
                          "filament_g": 50, "total_cost": 1.5}),
        normalize_record({"job_id": "b", "finished_at": now - 20 * 86400,
                          "duration_s": 7200, "filament_g": 100, "total_cost": 3}),
    ]
    week = summarize(records, 7, now)
    assert week["count"] == 1 and week["filament_g"] == 50
    month = summarize(records, 30, now)
    assert month["count"] == 2 and month["hours"] == 3 and month["total_cost"] == 4.5
