import json
import os
import time
from pathlib import Path
from typing import Any, Dict

APP_DIR = Path(os.environ.get("APPDATA", Path.home())) / "StudyGuard"
STATE_FILE = APP_DIR / "state.json"

DEFAULT_STATE: Dict[str, Any] = {
    "timer": {
        "active": False,
        "end_timestamp": 0.0,
        "duration_minutes": 45,
    },
    "syllabus": {
        "url": "",
        "raw_text": "",
        "topics": [],
        "last_fetched": "",
    },
    "blocked_apps": [
        "Discord.exe",
        "steam.exe",
        "Spotify.exe",
    ],
    "allowed_websites": [
        "youtube.com",
        "wikipedia.org",
        "khanacademy.org",
        "cisce.org",
        "ncert.nic.in",
    ],
    "allowed_youtube_channels": [
        "@3blue1brown",
        "@khanacademy",
    ],
    "gemini_api_key": "",
    "ntfy_topic": "",
    "slack_events": [],
    "weak_topics": [],
    "parked_notes": [],
    "reflections": {},
    "next_step": "",
    "next_step_subject": "General",
}


def ensure_app_dir() -> Path:
    APP_DIR.mkdir(parents=True, exist_ok=True)
    return APP_DIR


def load_state() -> Dict[str, Any]:
    ensure_app_dir()
    if not STATE_FILE.exists():
        save_state(DEFAULT_STATE)
        return json.loads(json.dumps(DEFAULT_STATE))
    try:
        data = json.loads(STATE_FILE.read_text(encoding="utf-8"))
        # Merge missing top-level keys from defaults
        merged = json.loads(json.dumps(DEFAULT_STATE))
        for k, v in data.items():
            if isinstance(v, dict) and isinstance(merged.get(k), dict):
                merged[k].update(v)
            else:
                merged[k] = v
        return merged
    except (OSError, ValueError):
        backup = STATE_FILE.with_suffix(".backup.json")
        if backup.exists():
            return json.loads(backup.read_text(encoding="utf-8"))
        raise


def save_state(state: Dict[str, Any]) -> None:
    ensure_app_dir()
    tmp = STATE_FILE.with_suffix(".tmp")
    tmp.write_text(json.dumps(state, indent=2), encoding="utf-8")
    backup = STATE_FILE.with_suffix(".backup.json")
    if STATE_FILE.exists() and (not backup.exists() or time.time()-backup.stat().st_mtime > 3600):
        old = STATE_FILE.read_text(encoding="utf-8")
        try:
            json.loads(old)
        except ValueError:
            pass
        else:
            pending = backup.with_suffix(".tmp")
            pending.write_text(old, encoding="utf-8")
            pending.replace(backup)
    tmp.replace(STATE_FILE)


def is_timer_effectively_active(state: Dict[str, Any]) -> bool:
    timer = state.get("timer", {})
    if not timer.get("active") or timer.get("pause_at") or timer.get("phase") == "Break":
        return False
    return float(timer.get("end_timestamp", 0.0)) > time.time()
