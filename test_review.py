import tempfile
import time
import unittest
from pathlib import Path
from unittest.mock import patch

import main
import state


class TestStudyReviewWorkflow(unittest.TestCase):
    def setUp(self) -> None:
        self._tmp = tempfile.TemporaryDirectory()
        root = Path(self._tmp.name)
        self._patches = [
            patch.object(state, "APP_DIR", root),
            patch.object(state, "STATE_FILE", root / "state.json"),
            patch.object(main, "APP_DIR", root),
        ]
        for p in self._patches:
            p.start()

    def tearDown(self) -> None:
        for p in reversed(self._patches):
            p.stop()
        self._tmp.cleanup()

    def test_park_resolve_restore_and_restart_persistence(self) -> None:
        api = main.StudyGuardAPI()
        self.assertFalse(api.park_note("   ", "Physics")["ok"])
        long_text = "  Check   <script>alert(1)</script>  " + ("x" * 300)
        res = api.park_note(long_text, "Physics")
        self.assertTrue(res["ok"])
        nid = res["item"]["id"]
        self.assertEqual(len(res["item"]["text"]), 250)
        self.assertIn("<script>alert(1)</script>", res["item"]["text"])
        self.assertFalse(res["item"]["resolved"])

        self.assertTrue(api.toggle_park_note(nid, True)["resolved"])
        self.assertFalse(api.toggle_park_note(nid, False)["resolved"])
        self.assertTrue(api.toggle_park_note(nid, True)["resolved"])

        restarted = main.StudyGuardAPI()
        ui = restarted.get_ui_state()
        self.assertEqual(len(ui["parked_notes"]), 1)
        self.assertEqual(ui["parked_notes"][0]["subject"], "Physics")
        self.assertTrue(ui["parked_notes"][0]["resolved"])

        self.assertTrue(restarted.delete_park_note(nid)["ok"])
        self.assertEqual(main.StudyGuardAPI().get_ui_state()["parked_notes"], [])

    def test_reflection_next_step_and_independence(self) -> None:
        api = main.StudyGuardAPI()
        self.assertTrue(api.start_timer(25, {"subject": "Chemistry", "mode": "Deep"})["ok"])
        api.state["timer"]["start"] = time.time() - 120
        self.assertTrue(api.park_note("Look up enthalpy table", "Chemistry")["ok"])
        self.assertTrue(api.trigger_test_ring()["ok"])
        self.assertTrue(api.get_ui_state()["alarm_ringing"])

        stop = api.stop_timer()
        self.assertTrue(stop["ok"])
        self.assertFalse(api.get_ui_state()["alarm_ringing"])
        hist = api.get_ui_state()["history"]
        self.assertEqual(len(hist), 1)
        start_ts = hist[0]["start"]

        saved = api.save_reflection(start_ts, "Hess law cycles", "Solve Q4 to Q6", "Revise energetics", "Chemistry")
        self.assertTrue(saved["ok"])

        restarted = main.StudyGuardAPI()
        ui = restarted.get_ui_state()
        self.assertEqual(ui["next_step"], "Solve Q4 to Q6")
        self.assertEqual(ui["next_step_subject"], "Chemistry")
        self.assertEqual(ui["reflections"][str(start_ts)]["learned"], "Hess law cycles")
        self.assertEqual(ui["reflections"][str(start_ts)]["aim"], "Revise energetics")

        restarted.set_next_step("", "General")
        self.assertEqual(main.StudyGuardAPI().get_ui_state()["next_step"], "")
        self.assertTrue(main.StudyGuardAPI().start_timer(15, {"subject": "General", "mode": "Light"})["ok"])
        self.assertTrue(main.StudyGuardAPI().stop_timer()["ok"])

    def test_duplicate_park_and_legacy_migration(self) -> None:
        api = main.StudyGuardAPI()
        first = api.park_note("Check formula sheet", "Physics")
        second = api.park_note("Check formula sheet", "Physics")
        self.assertTrue(first["ok"] and second["ok"])
        self.assertTrue(second.get("deduped"))
        self.assertEqual(len(api.get_ui_state()["parked_notes"]), 1)

        # Resolve first, then re-parking same text is allowed.
        api.toggle_park_note(first["item"]["id"], True)
        third = api.park_note("Check formula sheet", "Physics")
        self.assertFalse(third.get("deduped", False))
        self.assertEqual(len(api.get_ui_state()["parked_notes"]), 2)

        # Legacy migration into a fresh state (with malformed 'at', string note, legacy dict reflection)
        fresh_api = main.StudyGuardAPI()
        fresh_api.state["parked_notes"] = []
        fresh_api.state["reflections"] = {}
        mig = fresh_api.import_review_data(
            [{"text": "Old thought", "at": "not-a-number", "subject": "Unknown"}, "Plain legacy string"],
            {"1700000000": "Legacy reflection text", "bad": "ignored", "1700000100": {"learned": "L", "next_step": "N", "subject": "Chemistry"}},
        )
        self.assertTrue(mig["migrated"])
        ui = main.StudyGuardAPI().get_ui_state()
        self.assertEqual(len(ui["parked_notes"]), 2)
        self.assertEqual(ui["parked_notes"][0]["subject"], "General")
        self.assertEqual(ui["reflections"]["1700000000"]["learned"], "Legacy reflection text")
        self.assertEqual(ui["reflections"]["1700000100"]["next_step"], "N")

        # Existing non-empty state is not overwritten by legacy migration.
        no_overwrite = fresh_api.import_review_data([{"text": "Should not replace"}], {"1700000999": "Ignore"})
        self.assertFalse(no_overwrite["migrated"])
