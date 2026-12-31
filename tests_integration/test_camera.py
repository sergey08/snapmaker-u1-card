import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
COMPONENT = ROOT / "custom_components" / "snapmaker_u1_sergey08"


class CameraEntityTest(unittest.TestCase):
    def test_camera_dependency_and_enabled_idle_snapshot_entity(self):
        manifest = json.loads((COMPONENT / "manifest.json").read_text())
        self.assertIn("camera", manifest["dependencies"])
        source = (COMPONENT / "camera.py").read_text()
        self.assertIn("update_before_add=True", source)
        self.assertIn("_attr_entity_registry_enabled_default = True", source)
        self.assertIn("return self.coordinator.last_update_success", source)
        self.assertIn("def is_streaming", source)
        self.assertIn("return False", source)


if __name__ == "__main__":
    unittest.main()
