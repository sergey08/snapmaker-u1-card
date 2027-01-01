"""Visible-name collision tests (no Home Assistant import)."""

from __future__ import annotations

import importlib.util
import pathlib
import sys
import unittest

_NAMING = (
    pathlib.Path(__file__).resolve().parent.parent
    / "custom_components"
    / "snapmaker_u1_sergey08"
    / "naming.py"
)
_spec = importlib.util.spec_from_file_location("u1_naming", _NAMING)
naming = importlib.util.module_from_spec(_spec)
sys.modules[_spec.name] = naming
_spec.loader.exec_module(naming)


class TestUniqueVisibleName(unittest.TestCase):
    def test_default_is_distinct_from_other_integrations(self) -> None:
        self.assertEqual(naming.DEFAULT_NAME, "Snapmaker U1 Card")
        self.assertNotEqual(naming.DEFAULT_NAME, "Snapmaker U1")
        self.assertNotEqual(naming.DEFAULT_NAME, "SnapMaker U1")
        
    def test_legacy_default_migrates(self) -> None:
        self.assertEqual(
            naming.migrated_default_name(
                {"name": "Snapmaker U1"}, "Snapmaker U1"
            ),
            "Snapmaker U1 Card",
        )
        self.assertEqual(
            naming.migrated_default_name(
                {"name": "Snapmaker U1 Card (sergey08)"},
                "Snapmaker U1 Card (sergey08)",
            ),
            "Snapmaker U1 Card",
        )
        self.assertEqual(
            naming.migrated_default_name(
                {"name": "Snapmaker U1 (sergey08)"},
                "Snapmaker U1 (sergey08)",
            ),
            "Snapmaker U1 Card",
        )
        self.assertEqual(
            naming.migrated_default_name({}, ""),
            "Snapmaker U1 Card",
        )

    def test_custom_names_are_never_overwritten(self) -> None:
        self.assertIsNone(
            naming.migrated_default_name(
                {"name": "U1 despacho"}, "U1 despacho"
            )
        )
        self.assertIsNone(
            naming.migrated_default_name(
                {"name": "Snapmaker U1"}, "U1 despacho"
            )
        )
        self.assertIsNone(
            naming.migrated_default_name(
                {"name": "U1 despacho"}, "Snapmaker U1"
            )
        )


if __name__ == "__main__":
    unittest.main()
