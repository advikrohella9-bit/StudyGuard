import unittest
from unittest.mock import patch

import lite


class LaunchTests(unittest.TestCase):
    def test_switch_waits_for_idle(self):
        import main
        api = main.StudyGuardAPI()
        api.state["timer"]["active"] = True
        self.assertFalse(api.prepare_lite())
        self.assertFalse(api.stopping.is_set())
        api.state["timer"]["active"] = False
        self.assertTrue(api.prepare_lite())
        self.assertTrue(api.stopping.is_set())

    def test_timer_only_records_elapsed_time(self):
        state = {"timer": {"active": False}, "agenda": [{"id": "existing"}]}
        with patch.object(lite, "load_state", return_value=state), patch.object(lite, "save_state"):
            lite.record(100, 60, 117)
            lite.record(200, 60, 264)
        self.assertEqual([(s["seconds"], s["completed"]) for s in state["history"]],
                         [(17, False), (60, True)])
        self.assertFalse(state["timer"]["active"])
        self.assertEqual(state["agenda"], [{"id": "existing"}])

    def test_lite_skips_desktop_and_scans(self):
        import main
        with patch.object(main, "desktop") as desktop, patch.object(lite, "run") as run, \
                patch.object(main.sys, "argv", ["StudyGuard.exe", "--lite"]), \
                patch.object(main.ctypes.windll.kernel32, "GetLastError", return_value=0):
            main.main()
        desktop.assert_not_called()
        run.assert_called_once()

    def test_catalog_is_lazy_and_cached(self):
        import main
        with patch.object(main, "get_installed_apps", return_value=[]) as scan:
            api = main.StudyGuardAPI()
            api.get_ui_state()
            scan.assert_not_called()
            api.app_catalog()
            api.app_catalog()
            scan.assert_called_once()
