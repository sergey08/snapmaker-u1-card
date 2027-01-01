"""Beta.28: pause reason classification and spool assignments."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent
                       / "custom_components" / "snapmaker_u1_sergey08"))
from parsing import (  # noqa: E402
    apply_spool_assignment,
    classify_pause_reason,
    normalize_spool_assignments,
    parse_status,
)


class PauseReasonTest(unittest.TestCase):
    def test_exception_codes(self):
        cases = [
            ({"id": 532, "code": 1, "message": "detected dirty bed"}, "foreign_object"),
            ({"id": 532, "code": 2, "message": "detected spaghetti"}, "spaghetti"),
            ({"id": 532, "code": 5, "message": "detected wraphead"}, "filament_wrapped"),
            ({"id": 523, "code": 0, "message": "e0_filament runout"}, "filament_runout"),
            ({"id": 523, "code": 38, "message": "detect filament tangled!"}, "filament_tangle"),
        ]
        for exc, expected in cases:
            reason, text = classify_pause_reason("", exc)
            self.assertEqual(reason, expected)
            self.assertEqual(text, exc["message"])

    def test_message_text_and_manual_pause(self):
        self.assertEqual(classify_pause_reason("detected noodle", None)[0], "spaghetti")
        self.assertEqual(classify_pause_reason("Paused", None), (None, None))
        self.assertEqual(classify_pause_reason("", {"id": 522, "code": 0, "message": ""}),
                         (None, None))

    def test_stale_exception_ignored(self):
        reason, _ = classify_pause_reason(
            "", {"id": 532, "code": 2, "message": "spaghetti"},
            exception_stale=True)
        self.assertIsNone(reason)

    def test_parse_status_only_when_paused(self):
        status = {"print_stats": {
            "state": "paused", "message": "",
            "exception": {"id": 532, "code": 2, "message": "spaghetti"}}}
        data = parse_status(status)
        self.assertEqual(data["pause_reason"], "spaghetti")
        status["print_stats"]["state"] = "printing"
        self.assertIsNone(parse_status(status)["pause_reason"])


class SpoolAssignmentTest(unittest.TestCase):
    def test_normalize_and_apply(self):
        self.assertEqual(normalize_spool_assignments({"1": 5, "9": 3, "2": -1}),
                         {"1": 5})
        self.assertEqual(apply_spool_assignment({"1": 5}, 2, 5), {"2": 5})
        self.assertEqual(apply_spool_assignment({"1": 5}, 1, None), {})
        with self.assertRaises(ValueError):
            apply_spool_assignment({}, 5, 1)


if __name__ == "__main__":
    unittest.main()
