"""Manual/Zeroconf duplicate identity tests (no Home Assistant import)."""
from __future__ import annotations
import importlib.util, pathlib, sys, unittest
from types import SimpleNamespace
_P = pathlib.Path(__file__).resolve().parent.parent / "custom_components" / "snapmaker_u1_sergey08" / "identity.py"
_spec = importlib.util.spec_from_file_location("u1_identity", _P)
identity = importlib.util.module_from_spec(_spec); sys.modules[_spec.name]=identity; _spec.loader.exec_module(identity)

def entry(uid, host, port=80, eid="e1"):
    return SimpleNamespace(unique_id=uid, entry_id=eid, data={"host":host,"port":port})

class TestIdentity(unittest.TestCase):
    def test_manual_then_zeroconf_same_host_is_duplicate(self):
        existing=[entry("192.168.1.25:80","192.168.1.25")]
        self.assertIsNotNone(identity.find_duplicate_entry(existing,"192.168.1.25",80))
    def test_zeroconf_then_manual_same_host_is_duplicate(self):
        existing=[entry("zeroconf:abc","Printer.local.")]
        self.assertIsNotNone(identity.find_duplicate_entry(existing,"printer.local",80))
    def test_different_port_or_host_allowed(self):
        existing=[entry("zeroconf:abc","192.168.1.25")]
        self.assertIsNone(identity.find_duplicate_entry(existing,"192.168.1.25",7125))
        self.assertIsNone(identity.find_duplicate_entry(existing,"192.168.1.26",80))
    def test_reconfigure_excludes_itself(self):
        existing=[entry("zeroconf:abc","192.168.1.25",eid="self")]
        self.assertIsNone(identity.find_duplicate_entry(existing,"192.168.1.25",80,exclude_entry_id="self"))

if __name__=="__main__": unittest.main()
