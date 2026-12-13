import io
import json
import struct
import sys
import tempfile
import time
import unittest
from pathlib import Path
from unittest.mock import patch

from alarm import ensure_alarm_wav
from app_blocker import _is_noise_app, _pick_game_exe, get_installed_apps, get_running_process_names
from native_host import _read_message, _send_message
from state import is_timer_effectively_active
from syllabus_ai import _TextExtractor, extract_topics


class TestStudyGuard(unittest.TestCase):
    def test_timer_active(self) -> None:
        self.assertFalse(is_timer_effectively_active({"timer": {"active": False, "end_timestamp": time.time() + 60}}))
        self.assertFalse(is_timer_effectively_active({"timer": {"active": True, "end_timestamp": time.time() - 10}}))
        self.assertTrue(is_timer_effectively_active({"timer": {"active": True, "end_timestamp": time.time() + 120}}))

    def test_html_and_topic_extraction(self) -> None:
        html = "<html><body><h1>Physics</h1><ul><li>Kinematics and Motion</li><li>Laws of Motion</li></ul><script>var x=1;</script></body></html>"
        parser = _TextExtractor()
        parser.feed(html)
        text = parser.get_text()
        self.assertNotIn("var x=1", text)
        topics = extract_topics(text)
        self.assertIn("Kinematics and Motion", topics)
        self.assertIn("Laws of Motion", topics)

    def test_running_processes(self) -> None:
        procs = get_running_process_names()
        self.assertIsInstance(procs, list)
        self.assertTrue(all(p.lower().endswith(".exe") for p in procs))

    def test_installed_apps_with_icons(self) -> None:
        apps = get_installed_apps()
        self.assertIsInstance(apps, list)
        self.assertGreater(len(apps), 0)
        self.assertIn("name", apps[0])
        self.assertIn("exe", apps[0])
        self.assertIn("icon", apps[0])

    def test_noise_filtering_and_game_exe_pick(self) -> None:
        self.assertTrue(_is_noise_app("Disk Cleanup", "cleanmgr.exe", r"C:\Windows\System32\cleanmgr.exe"))
        self.assertTrue(_is_noise_app("Steamworks Common", "vc_redist.x64.exe", r"C:\Games\vc_redist.x64.exe"))
        self.assertFalse(_is_noise_app("Aimlabs", "AimLab_tb.exe", r"C:\Games\Aimlabs\AimLab_tb.exe"))
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            (root / "UnityCrashHandler64.exe").write_bytes(b"0" * 500)
            (root / "MyGame.exe").write_bytes(b"0" * 100)
            picked = _pick_game_exe(root, "MyGame")
            self.assertEqual(picked.name if picked else "", "MyGame.exe")

    def test_alarm_wav_generation(self) -> None:
        wav = ensure_alarm_wav()
        self.assertTrue(wav.exists())
        self.assertGreater(wav.stat().st_size, 1000)

    def test_native_messaging_framing(self) -> None:
        buf = io.BytesIO()
        fake_stdout = type("FakeStd", (), {"buffer": buf})()
        with patch.object(sys, "stdout", fake_stdout):
            _send_message({"type": "get_state", "ok": True})
        buf.seek(0)
        fake_stdin = type("FakeStd", (), {"buffer": buf})()
        with patch.object(sys, "stdin", fake_stdin):
            decoded = _read_message()
        self.assertEqual(decoded, {"type": "get_state", "ok": True})


if __name__ == "__main__":
    unittest.main()
