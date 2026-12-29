"""Layer-view parser tests with an anonymised real-job fixture shape."""

from __future__ import annotations

import importlib.util
import pathlib
import sys
import unittest

_PATH = (
    pathlib.Path(__file__).resolve().parent.parent
    / "custom_components"
    / "snapmaker_u1_sergey08"
    / "layer_view.py"
)
_spec = importlib.util.spec_from_file_location("u1_layer_view", _PATH)
layer_view = importlib.util.module_from_spec(_spec)
sys.modules[_spec.name] = layer_view
_spec.loader.exec_module(layer_view)

GCODE = b"""; header
EXCLUDE_OBJECT_DEFINE NAME=BALL_ID_0 CENTER=123.417,144.962 POLYGON=[[90,112],[156,112],[156,178],[90,178]]
SET_PRINT_STATS_INFO TOTAL_LAYER=10 CURRENT_LAYER=0
G1 X10 Y1 E.5
;LAYER_CHANGE
;Z:0.25
SET_PRINT_STATS_INFO TOTAL_LAYER=10 CURRENT_LAYER=1
G90
M83
T3
EXCLUDE_OBJECT_START NAME=BALL_ID_0
;TYPE:Inner wall
G1 X100 Y120 F9000
G1 X150 Y120 E.07175
G1 X150 Y170 E.07175
EXCLUDE_OBJECT_END
T0
;TYPE:Outer wall
G1 X115 Y135 F9000
G1 X135 Y135 E.05
;TYPE:Prime tower
G1 X10 Y100 F9000
G1 X22 Y100 E.05
;LAYER_CHANGE
;Z:0.45
SET_PRINT_STATS_INFO TOTAL_LAYER=10 CURRENT_LAYER=2
;TYPE:Support material
G1 X100 Y120 F9000
G1 X150 Y120 E.05
"""


class TestLayerView(unittest.TestCase):
    def test_preparation_layer_zero_is_not_a_printed_layer(self) -> None:
        parsed = layer_view.parse_gcode_layers(GCODE)
        self.assertEqual(parsed["first_layer"], 1)
        self.assertEqual(parsed["total_layers"], 2)
        payload = layer_view.layer_payload(parsed, 1)
        self.assertEqual(payload["z"], 0.25)
        self.assertEqual(payload["tools"], [0, 3])
        # Prime tower is its own kind; object name is kept.
        self.assertTrue(any(seg[1] == 2 for seg in payload["segments"]))
        self.assertTrue(any(seg[3] == "BALL_ID_0" for seg in payload["segments"]))
        # Byte offsets point inside layer 1, after the layer marker.
        self.assertTrue(
            all(payload["start_offset"] <= seg[2] < payload["end_offset"]
                for seg in payload["segments"])
        )
        # Framing unions the object polygon.
        bounds = payload["view_bounds"]
        self.assertLessEqual(bounds[0], 90)
        self.assertGreaterEqual(bounds[2], 156)

    def test_support_and_second_layer(self) -> None:
        parsed = layer_view.parse_gcode_layers(GCODE)
        payload = layer_view.layer_payload(parsed, 2)
        self.assertEqual(payload["z"], 0.45)
        self.assertTrue(any(seg[1] == 1 for seg in payload["segments"]))


if __name__ == "__main__":
    unittest.main()
