"""Pure-Python tests for the integration backend (no Home Assistant).

Run: python3 -m unittest discover -s tests_integration -v
"""

from __future__ import annotations

import importlib.util
import pathlib
import sys
import unittest

_PARSING = (
    pathlib.Path(__file__).resolve().parent.parent
    / "custom_components"
    / "snapmaker_u1_sergey08"
    / "parsing.py"
)
_spec = importlib.util.spec_from_file_location("u1_parsing", _PARSING)
parsing = importlib.util.module_from_spec(_spec)
sys.modules[_spec.name] = parsing
_spec.loader.exec_module(parsing)


class TestProxyAllowlist(unittest.TestCase):
    def test_allowed_routes(self) -> None:
        allowed = [
            ("GET", "screen/snapshot", False),
            ("GET", "webcam/snapshot.jpg", False),
            ("GET", "server/files/camera/monitor.jpg", False),
            ("POST", "screen/touch", True),
            ("GET", "server/history/list", False),
            ("DELETE", "server/history/job", True),
            ("GET", "server/files/list", False),
            ("GET", "server/files/metadata", False),
            ("GET", "server/files/gcodes/sub/model.gcode", False),
            ("GET", "server/files/timelapse/print.mp4", False),
            ("GET", "printer/objects/query", False),
            ("GET", "server/gcode_store", False),
            ("GET", "printer/gcode/help", False),
            ("POST", "printer/print/start", True),
            ("POST", "printer/gcode/script", True),
            ("DELETE", "server/files/timelapse/print.mp4", True),
            ("DELETE", "server/files/timelapse/print_cover.jpg", True),
            ("GET", "machine/timelapse/settings", False),
            ("POST", "machine/timelapse/settings", True),
        ]
        for method, path, admin in allowed:
            route = parsing.match_proxy_route(method, path)
            self.assertIsNotNone(route, (method, path))
            self.assertEqual(route.admin_only, admin, (method, path))

    def test_rejected_routes(self) -> None:
        rejected = [
            ("GET", "printer/print/pause"),
            ("POST", "printer/print/pause"),
            ("POST", "printer/print/cancel"),
            ("GET", "server/files/gcodes/"),
            ("GET", "server/files/gcodes/../config/printer.cfg"),
            ("GET", "server/files/gcodes//etc/passwd"),
            ("GET", "server/files/config/printer.cfg"),
            ("DELETE", "server/files/gcodes/model.gcode"),
            ("POST", "screen/snapshot"),
            ("GET", "screen/touch"),
            ("GET", ""),
            ("GET", "machine/shutdown"),
            ("POST", "server/files/upload"),
            ("DELETE", "server/files/timelapse/../gcodes/model.gcode"),
            ("POST", "machine/timelapse/render"),
        ]
        for method, path in rejected:
            self.assertIsNone(
                parsing.match_proxy_route(method, path), (method, path)
            )


class TestExcludeValidation(unittest.TestCase):
    def test_valid(self) -> None:
        self.assertTrue(
            parsing.validate_exclude_script(
                "EXCLUDE_OBJECT NAME=LAMPARA_ID_0_COPY_0"
            )
        )

    def test_invalid(self) -> None:
        for script in (
            "EXCLUDE_OBJECT NAME=X; M112",
            "EXCLUDE_OBJECT NAME=X\nM112",
            "M112",
            "EXCLUDE_OBJECT",
            "EXCLUDE_OBJECT NAME=",
            "EXCLUDE_OBJECT NAME='X Y'",
            "EXCLUDE_OBJECT NAME=X RESET=1",
            "",
            None,
            42,
        ):
            self.assertFalse(parsing.validate_exclude_script(script), script)


class TestTouchValidation(unittest.TestCase):
    def test_valid_and_invalid(self) -> None:
        self.assertTrue(parsing.validate_touch({"a": 1, "x": 100, "y": 200}))
        # Exact card payload: a=down|move|up (beta.6 rejected these
        # with 400 and the card disarmed on the first click).
        for action in ("down", "move", "up"):
            self.assertTrue(
                parsing.validate_touch({"a": action, "x": 240.0, "y": 160.0})
            )
        for payload in (
            {"a": 1, "x": -1, "y": 0},
            {"a": "1", "x": 0, "y": 0},
            {"a": "tap", "x": 0, "y": 0},
            {"x": 0, "y": 0},
            {"a": True, "x": 0, "y": 0},
            "nope",
            None,
        ):
            self.assertFalse(parsing.validate_touch(payload), payload)


class TestU1Detection(unittest.TestCase):
    def test_real_u1_signals(self) -> None:
        self.assertTrue(
            parsing.looks_like_u1(
                {"components": ["snapmakercloud", "timelapse"]}, {}, []
            )
        )
        self.assertTrue(
            parsing.looks_like_u1(
                {},
                {"hostname": "lava", "klipper_path": "/home/lava/klipper"},
                [],
            )
        )
        self.assertTrue(
            parsing.looks_like_u1(
                {}, {}, ["print_task_config", "filament_detect"]
            )
        )

    def test_generic_klipper(self) -> None:
        self.assertFalse(
            parsing.looks_like_u1(
                {"components": ["history"]},
                {"hostname": "mainsailos", "klipper_path": "/home/pi/klipper"},
                ["print_stats", "extruder"],
            )
        )


# Trimmed copy of a real U1 query (Charizard print, 2026-12-28).
REAL_STATUS = {
    "print_stats": {
        "filename": "Lampara Charizard V2_PLA_3h37m.gcode",
        "total_duration": 432.18,
        "print_duration": 312.10,
        "filament_used": 278.30,
        "state": "printing",
        "message": "",
        "info": {"total_layer": 350, "current_layer": 1},
    },
    "display_status": {"progress": 0.0, "message": None},
    "virtual_sdcard": {"progress": 0.0037, "is_active": True},
    "toolhead": {"extruder": "extruder2"},
    "extruder": {"temperature": 29.0, "target": 0.0, "state": "PARKED"},
    "extruder1": {"temperature": 29.0, "target": 0.0, "state": "PARKED"},
    "extruder2": {"temperature": 220.0, "target": 220.0, "state": "ACTIVATE"},
    "extruder3": {"temperature": 31.0, "target": 0.0, "state": "PARKED"},
    "heater_bed": {"temperature": 65.0, "target": 65.0},
    "fan": {"speed": 0.5},
    "fan_generic cavity_fan": {"speed": 0.0},
    "gcode_move": {"speed_factor": 1.0, "extrude_factor": 0.95},
    "temperature_sensor cavity": {"temperature": 40.0},
    "led cavity_led": {"color_data": [[0.0, 0.0, 0.0, 1.0]]},
    "print_task_config": {"filament_exist": [True, True, True, False]},
    "filament_motion_sensor e3_filament": {"filament_detected": True},
}
SERVER_INFO = {
    "klippy_state": "ready",
    "klippy_connected": True,
    "moonraker_version": "2.1.2",
    "components": ["snapmakercloud"],
}
PRINTER_INFO = {
    "hostname": "lava",
    "software_version": "2.1.2-paxx12-25",
    "state_message": "Printer is ready",
}
TOTALS = {
    "job_totals": {
        "total_jobs": 194.0,
        "total_time": 856714.2,
        "total_print_time": 757805.9,
        "total_filament_used": 1611889.3,
    }
}


class TestParseStatus(unittest.TestCase):
    def test_real_payload(self) -> None:
        data = parsing.parse_status(
            REAL_STATUS, SERVER_INFO, PRINTER_INFO, TOTALS, now=1000.0
        )
        self.assertEqual(data["state"], "printing")
        self.assertTrue(data["printing"])
        self.assertFalse(data["paused"])
        # display_status is 0 early on: virtual_sdcard wins.
        self.assertAlmostEqual(data["progress"], 0.4, places=1)
        # Too early for a sane remaining estimate.
        self.assertIsNone(data["remaining"])
        self.assertIsNone(data["eta"])
        self.assertEqual(data["current_layer"], 1)
        self.assertEqual(data["total_layer"], 350)
        self.assertEqual(data["bed_temperature"], 65.0)
        self.assertEqual(data["extruders"][2]["temperature"], 220.0)
        self.assertEqual(data["cavity_temperature"], 40.0)
        self.assertEqual(data["fans"]["fan"], 50.0)
        self.assertEqual(data["speed_factor"], 100.0)
        self.assertEqual(data["flow_factor"], 95.0)
        self.assertEqual(
            data["filament_present"], [True, True, True, False]
        )
        self.assertTrue(data["led_on"])
        self.assertEqual(data["active_extruder"], 3)
        self.assertEqual(data["firmware"], "2.1.2-paxx12-25")
        self.assertEqual(data["total_jobs"], 194.0)
        self.assertAlmostEqual(data["total_filament_m"], 1611.9, places=1)

    def test_remaining_and_eta(self) -> None:
        status = {
            "print_stats": {
                "state": "printing",
                "print_duration": 1800.0,
                "total_duration": 1900.0,
                "filename": "x.gcode",
                "info": {},
            },
            "display_status": {"progress": 0.5},
            "virtual_sdcard": {"progress": 0.5},
        }
        data = parsing.parse_status(status, {}, {}, {}, now=10000.0)
        self.assertEqual(data["progress"], 50.0)
        self.assertEqual(data["remaining"], 1800.0)
        self.assertEqual(data["eta"], 11800.0)

    def test_empty_and_missing_objects(self) -> None:
        data = parsing.parse_status(None, None, None, None)
        self.assertEqual(data["state"], "standby")
        self.assertIsNone(data["progress"])
        self.assertEqual(data["filament_present"], [None] * 4)
        self.assertIsNone(data["led_on"])
        self.assertEqual(len(data["extruders"]), 4)

    def test_filament_fallback_to_motion_sensor(self) -> None:
        status = {
            "filament_motion_sensor e0_filament": {"filament_detected": True},
            "filament_motion_sensor e1_filament": {"filament_detected": False},
        }
        data = parsing.parse_status(status)
        self.assertEqual(
            data["filament_present"], [True, False, None, None]
        )


if __name__ == "__main__":
    unittest.main()


class TestConsoleValidation(unittest.TestCase):
    def test_console_and_range(self) -> None:
        self.assertTrue(parsing.validate_console_script("M220 S100"))
        for script in ("M220 S100; M112", "M220 S100\nM112", "", None, "x" * 501):
            self.assertFalse(parsing.validate_console_script(script), script)
        self.assertEqual(parsing.parse_range_header("bytes=10-19"), (10, 19))
        self.assertEqual(parsing.parse_range_header("bytes=10-"), (10, None))
        for value in ("bytes=-10", "bytes=19-10", "items=0-1", None):
            self.assertIsNone(parsing.parse_range_header(value), value)

class TestBeta10Auxiliary(unittest.TestCase):
    def test_queue_camera_spoolman_maintenance(self):
        notification_event, parse_auxiliary = parsing.notification_event, parsing.parse_auxiliary
        data = parse_auxiliary(
            {"queue_state": "ready", "queued_jobs": [{"filename": "next.gcode"}]},
            {"webcams": [{"name": "case", "snapshot_url": "/webcam/snapshot.jpg"}]},
            {"spoolman_connected": True, "spool_id": 7, "pending_reports": [{}]},
            {"entries": [{}]},
            {"job_totals": {"total_print_time": 600 * 3600, "longest_job": 7200, "longest_print": 3600}},
            maintenance_hours=500, maintenance_baseline=50,
        )
        self.assertEqual(data["queue_count"], 1)
        self.assertEqual(data["queue_next_file"], "next.gcode")
        self.assertEqual(data["webcam_count"], 1)
        self.assertTrue(data["spoolman_connected"])
        self.assertTrue(data["maintenance_due"])
        self.assertEqual(notification_event("printing", "complete"), "complete")
        self.assertIsNone(notification_event(None, "printing"))

    def test_aux_routes_allowlisted(self):
        for path in ("server/job_queue/status", "server/webcams/list", "server/spoolman/status"):
            self.assertIsNotNone(parsing.match_proxy_route("GET", path))


class TestBeta12HistoryDelete(unittest.TestCase):
    def test_exact_uid_only(self) -> None:
        self.assertTrue(parsing.validate_history_delete_query("uid=000001"))
        for query in ("", "all=true", "uid=", "uid=1&uid=2", "uid=1&all=true", "uid=a/b"):
            self.assertFalse(parsing.validate_history_delete_query(query), query)


class TestTimelapseValidation(unittest.TestCase):
    def test_delete_path(self) -> None:
        self.assertTrue(parsing.validate_timelapse_delete_path(
            "server/files/timelapse/Dragon_20261228120000.mp4"))
        self.assertTrue(parsing.validate_timelapse_delete_path(
            "server/files/timelapse/Dragon_cover.jpg"))
        for path in (
            "server/files/timelapse/model.gcode",
            "server/files/gcodes/model.gcode",
            "server/files/timelapse/../config/printer.cfg",
            "server/files/timelapse/",
        ):
            self.assertFalse(parsing.validate_timelapse_delete_path(path), path)

    def test_settings(self) -> None:
        self.assertTrue(parsing.validate_timelapse_settings({"enabled": True}))
        self.assertTrue(parsing.validate_timelapse_settings({"enabled": False}))
        for payload in ({"enabled": "true"}, {"enabled": True, "mode": "x"}, {}, None):
            self.assertFalse(parsing.validate_timelapse_settings(payload), payload)

    def test_auxiliary_settings(self) -> None:
        data = parsing.parse_auxiliary(timelapse_settings={"enabled": False})
        self.assertTrue(data["timelapse_settings_supported"])
        self.assertFalse(data["timelapse_enabled"])
        stub = parsing.parse_auxiliary(timelapse_settings=None)
        self.assertFalse(stub["timelapse_settings_supported"])
        self.assertIsNone(stub["timelapse_enabled"])


class TestTimelapsePreferenceBeta21(unittest.TestCase):
    def test_real_u1_command_and_readback(self) -> None:
        # Firmware 2.1.2-paxx12-25 has no SET_TIME_LAPSE_CAMERA command;
        # print_task_config.time_lapse_camera is set via preferences.
        self.assertEqual(
            parsing.timelapse_preference_command(True),
            "SET_PRINT_PREFERENCES TIME_LAPSE_CAMERA=1",
        )
        self.assertEqual(
            parsing.timelapse_preference_command(False),
            "SET_PRINT_PREFERENCES TIME_LAPSE_CAMERA=0",
        )
        self.assertTrue(parsing.timelapse_needs_apply(True, False))
        self.assertFalse(parsing.timelapse_needs_apply(True, True))
        self.assertFalse(parsing.timelapse_needs_apply(True, None))
        data = parsing.parse_status({
            "print_stats": {"state": "standby", "info": {}},
            "print_task_config": {"filament_exist": [True] * 4, "time_lapse_camera": False},
            "timelapse": {"is_active": False},
        })
        self.assertFalse(data["timelapse_preference"])
        self.assertFalse(data["timelapse_active"])


class TestTimelapseJobRescueBeta23(unittest.TestCase):
    def test_slicer_overwrite_rescued_only_in_preparation(self) -> None:
        # Real case 29-12-2026: idle preference true, Orca launched
        # with TIME_LAPSE_CAMERA=0, layer 3 printing, not recording.
        self.assertIsNone(parsing.timelapse_start_action(
            True, False, False, "printing", 3))
        # Same job caught in preparation (layer 0): rescue once.
        self.assertEqual(parsing.timelapse_start_action(
            True, False, False, "printing", 0), "apply_and_start")
        # Layer not reported yet during preparation: still rescue.
        self.assertEqual(parsing.timelapse_start_action(
            True, False, False, "printing", None), "apply_and_start")
        # Already recording: never touch it.
        self.assertIsNone(parsing.timelapse_start_action(
            True, True, True, "printing", 0))
        # Default off but slicer turned it on: apply only, no start.
        self.assertEqual(parsing.timelapse_start_action(
            False, True, False, "printing", 0), "apply")
        self.assertIsNone(parsing.timelapse_start_action(
            False, False, False, "printing", 0))
        # Paused/idle never rescue; idle path handles those.
        self.assertIsNone(parsing.timelapse_start_action(
            True, False, False, "paused", 0))
        self.assertIsNone(parsing.timelapse_start_action(
            True, False, False, "standby", 0))
        self.assertEqual(
            parsing.timelapse_preference_command(True, force=True),
            "SET_PRINT_PREFERENCES TIME_LAPSE_CAMERA=1 FORCE=1",
        )
