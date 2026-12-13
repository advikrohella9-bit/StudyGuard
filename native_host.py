import json
import os
import struct
import sys
import urllib.request
import winreg
from datetime import datetime
from pathlib import Path
from typing import Any, Dict

from state import APP_DIR, ensure_app_dir, is_timer_effectively_active, load_state, save_state

BRIDGE_PORT = 47821
HOST_NAME = "studyguard"
EXTENSION_ID = "studyguard@local"


def _read_message() -> Dict[str, Any] | None:
    raw_len = sys.stdin.buffer.read(4)
    if not raw_len or len(raw_len) < 4:
        return None
    msg_len = struct.unpack("<I", raw_len)[0]
    if msg_len == 0 or msg_len > 10_000_000:
        return None
    data = sys.stdin.buffer.read(msg_len)
    if not data:
        return None
    return json.loads(data.decode("utf-8"))


def _send_message(payload: Dict[str, Any]) -> None:
    encoded = json.dumps(payload).encode("utf-8")
    sys.stdout.buffer.write(struct.pack("<I", len(encoded)))
    sys.stdout.buffer.write(encoded)
    sys.stdout.buffer.flush()


def _notify_running_app(reason: str, detail: str) -> bool:
    try:
        body = json.dumps({"reason": reason, "detail": detail}).encode("utf-8")
        req = urllib.request.Request(
            f"http://127.0.0.1:{BRIDGE_PORT}/slack",
            data=body,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=2) as resp:
            return resp.status == 200
    except Exception:
        return False


def run_native_host() -> None:
    while True:
        msg = _read_message()
        if msg is None:
            break
        msg_type = msg.get("type", "")
        state = load_state()

        if msg_type == "get_state":
            _send_message({
                "type": "state",
                "active": is_timer_effectively_active(state) and state["timer"].get("mode","Deep") in ("Deep","Exam"),
                "end_timestamp": state.get("timer", {}).get("end_timestamp", 0.0),
                "allowed_websites": [] if state["timer"].get("mode") == "Exam" else state.get("allowed_websites", []),
                "allowed_youtube_channels": state.get("allowed_youtube_channels", []),
            })
        elif msg_type == "slack_off":
            reason = str(msg.get("reason", "Blocked website/channel"))
            detail = str(msg.get("detail", ""))
            notified = _notify_running_app(reason, detail)
            if not notified:
                events = state.get("slack_events", [])
                events.append({
                    "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                    "reason": reason,
                    "detail": detail,
                })
                state["slack_events"] = events[-100:]
                save_state(state)
            _send_message({"type": "ack", "notified_app": notified})
        else:
            _send_message({"type": "error", "message": f"Unknown type: {msg_type}"})


def register_firefox_native_host(target_exe_or_bat: str) -> Path:
    ensure_app_dir()
    manifest_path = APP_DIR / f"{HOST_NAME}.json"
    manifest = {
        "name": HOST_NAME,
        "description": "StudyGuard Native Messaging Host for Firefox",
        "path": str(Path(target_exe_or_bat).resolve()),
        "type": "stdio",
        "allowed_extensions": [EXTENSION_ID],
    }
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")

    reg_path = rf"Software\Mozilla\NativeMessagingHosts\{HOST_NAME}"
    with winreg.CreateKey(winreg.HKEY_CURRENT_USER, reg_path) as key:
        winreg.SetValueEx(key, "", 0, winreg.REG_SZ, str(manifest_path))
    return manifest_path
