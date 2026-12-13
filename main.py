import rules
import sessions
import math
import ctypes
import faulthandler
import json
import mimetypes
import os
import subprocess
import sys
import threading
import time
import traceback
import uuid
from datetime import datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Dict, List

from alarm import AlarmManager
from app_blocker import get_running_process_names, SYSTEM_CRITICAL, GAME_GROUPS, enforce_app_block, get_installed_apps
from native_host import BRIDGE_PORT, register_firefox_native_host, run_native_host
from state import APP_DIR, ensure_app_dir, is_timer_effectively_active, load_state, save_state


ensure_app_dir()
_LOG_FILE = open(APP_DIR / "app.log", "a", encoding="utf-8", buffering=1)
try:
    faulthandler.enable(_LOG_FILE)
except Exception:
    pass


def _log_exc(prefix: str, exc_type, exc_value, exc_tb) -> None:
    msg = "".join(traceback.format_exception(exc_type, exc_value, exc_tb))
    _LOG_FILE.write(f"[{datetime.now().isoformat()}] {prefix}:\n{msg}\n")
    _LOG_FILE.flush()


sys.excepthook = lambda t, v, tb: _log_exc("UNHANDLED", t, v, tb)
threading.excepthook = lambda args: _log_exc("THREAD", args.exc_type, args.exc_value, args.exc_traceback)


def _resource_path(rel: str) -> Path:
    base = Path(getattr(sys, "_MEIPASS", Path(__file__).resolve().parent))
    return base / rel


class StudyGuardAPI:
    def __init__(self) -> None:
        self.lock = threading.Lock()
        self.state = load_state()
        self.alarm = AlarmManager(self.state.get("alarm_volume", 100))
        self.alarm_reason = ""
        self._apps_cache: List[Dict[str, str]] | None = None
        self.ready = threading.Event()
        self.stopping = threading.Event()

    def get_ui_state(self) -> Dict[str, Any]:
        self.ready.set()
        with self.lock:
            now = time.time()
            t = self.state["timer"]
            active = t.get("active",False)
            point = t.get("pause_at",now)
            rem = max(0, math.ceil(t.get("end_timestamp",0)-point)) if active else 0
            return {
                "session": t,
                "rules": self.state.get("rules",{"studyYT": True}),
                "credit": rules.credit(self.state),
                "playUntil": self.state.get("playUntil",0),
                "delayAt": t.get("delayAt",0),
                "history": self.state.get("history",[]),
                "agenda": self.state.get("agenda",[]),
                "notice": self.state.get("notice"),
                "profiles": list(self.state.get("profiles",{"Default":[]})),
                "profile": self.state.get("profile","Default"),
                "subjects": sessions.SUBJECTS,
                "timer_active": active,
                "remaining_seconds": rem,
                "duration_minutes": self.state["timer"].get("duration_minutes", 45),
                "alarm_volume": self.alarm.volume,
                "alarm_ringing": self.alarm.ringing,
                "alarm_reason": self.alarm_reason,
                "slack_events": self.state.get("slack_events", []),
                "blocked_apps": self.state.get("blocked_apps", []),
                "allowed_websites": self.state.get("allowed_websites", []),
                "allowed_youtube_channels": self.state.get("allowed_youtube_channels", []),
                "ntfy_topic": self.state.get("ntfy_topic", ""),
                "parked_notes": self.state.get("parked_notes", []),
                "reflections": self.state.get("reflections", {}),
                "next_step": self.state.get("next_step", ""),
                "next_step_subject": self.state.get("next_step_subject", "General"),
            }

    def start_timer(self, minutes: int, prefs=None):
        with self.lock:
            if self.stopping.is_set():
                return {"ok":False,"message":"Switching modes."}
            if self.state["timer"].get("active"):
                return {"ok":False,"message":"A session is already running."}
            sessions.begin(self.state,minutes,prefs or {},time.time())
            save_state(self.state)
        return {"ok":True}

    def save_rules(self, raw):
        with self.lock:
            if rules.locked(self.state):
                return False
            self.state["rules"]=rules.validate(raw)
            save_state(self.state)
            return True

    def redeem(self):
        with self.lock:
            scheduled=dict(self.state["rules"],earn=False) if "rules" in self.state else {}
            if rules.game_block({"rules":scheduled},time.time()):
                return False
            if self.state["timer"].get("active") or not self.state.get("rules",{}).get("earn") or rules.credit(self.state)<15:
                return False
            self.state["spent"]=self.state.get("spent",0)+15
            self.state["playUntil"]=max(time.time(),self.state.get("playUntil",0))+900
            save_state(self.state)
            return True

    def request_delay(self):
        with self.lock:
            t=self.state["timer"]
            if t.get("delayAt",0)+300>time.time() or not t.get("active") or rules.locked(self.state) or not self.state.get("rules",{}).get("delay"):
                return False
            t["delayAt"]=time.time()+30
            save_state(self.state)
            return True

    def extend_timer(self):
        with self.lock:
            t=self.state["timer"]
            if t.get("active") and not t.get("stopwatch"):
                t["end_timestamp"] += 300
                save_state(self.state)
        return True

    def stop_timer(self, emergency=False):
        with self.lock:
            if rules.locked(self.state) and emergency is not True:
                return {"ok":False}
            sessions.finish(self.state,time.time())
        self.silence_alarm()
        return {"ok":True}

    def edit_agenda(self, item):
        with self.lock:
            if isinstance(item,str):
                self.state["agenda"]=[x for x in self.state.get("agenda",[]) if x["id"]!=item]
            else:
                self.state.setdefault("agenda",[]).append(sessions.plan_item(item))
            save_state(self.state)
        return True

    def switch_profile(self, name):
        name=name.strip()[:32]
        if not name:
            return False
        with self.lock:
            if rules.locked(self.state): return False
            groups=self.state.setdefault("profiles",{"Default":[]})
            groups[self.state.get("profile","Default")]=list(self.state["blocked_apps"])
            self.state["blocked_apps"]=list(groups.setdefault(name,[]))
            self.state["profile"]=name
            save_state(self.state)
        return True

    def prepare_lite(self):
        with self.lock:
            if self.state["timer"].get("active") or self.alarm.ringing:
                return False
            self.stopping.set()
            return True

    def mini_state(self):
        with self.lock:
            return {"strict":bool(rules.locked(self.state)),"quiet":bool(is_timer_effectively_active(self.state) and self.state.get("rules",{}).get("quiet")),"timer":self.state["timer"],"notice":self.state.get("notice"),"alarm":self.alarm.ringing}

    def trigger_slack_off(self, reason: str, detail: str) -> None:
        with self.lock:
            if reason != "Test Alarm" and self.state["timer"].get("active"):
                t=self.state["timer"]
                t["incidents"]=t.get("incidents",0)+1
            events = self.state.get("slack_events", [])
            events.append({
                "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                "reason": reason,
                "detail": detail,
            })
            self.state["slack_events"] = events[-100:]
            save_state(self.state)
            ntfy = self.state.get("ntfy_topic", "") if reason != "Test Alarm" and not self.state.get("rules",{}).get("quiet") else ""
        self.alarm_reason = f"{reason}: {detail}" if detail else reason
        self.alarm.start_ringing(ntfy, self.alarm_reason)

    def set_alarm_volume(self, value: int) -> int:
        with self.lock:
            self.alarm.set_volume(value)
            self.state["alarm_volume"] = self.alarm.volume
            save_state(self.state)
            return self.alarm.volume

    def preview_alarm(self) -> bool:
        self.alarm.preview()
        return True

    def trigger_test_ring(self) -> Dict[str, Any]:
        self.trigger_slack_off("Test Alarm", "Manual ring verification")
        return {"ok": True}

    def silence_alarm(self) -> Dict[str, Any]:
        self.alarm.stop_ringing()
        self.alarm_reason = ""
        return {"ok": True}

    def app_catalog(self, refresh=False):
        if refresh or self._apps_cache is None:
            self.rescan_apps()
        return {"ready": self._apps_cache is not None, "apps": self._apps_cache or [],
                "games": GAME_GROUPS}

    def list_running_apps(self) -> List[Dict[str, str]]:
        return self._apps_cache if self._apps_cache is not None else []

    def rescan_apps(self) -> List[Dict[str, str]]:
        self._apps_cache = get_installed_apps()
        return self._apps_cache

    def enforce_blocked_now(self) -> List[str]:
        with self.lock:
            blocked = list(self.state.get("blocked_apps", []))
        return enforce_app_block(blocked)

    def add_blocked_app(self, exe: str) -> Dict[str, Any]:
        clean = Path(exe.strip().strip('"')).name.strip()
        if not clean or any(c in clean for c in r'<>:"/\|?*') or clean.lower() == ".exe":
            return {"ok": False, "error": "Choose a valid Windows executable."}
        if clean:
            if not clean.lower().endswith(".exe"):
                clean += ".exe"
            if clean.lower() in SYSTEM_CRITICAL:
                return {"ok": False, "error": "Windows or StudyGuard needs this process."}
            with self.lock:
                if clean.lower() not in {item.lower() for item in self.state["blocked_apps"]}:
                    self.state["blocked_apps"].append(clean)
                    save_state(self.state)
        return {"ok": True}

    def remove_blocked_app(self, exe: str) -> Dict[str, Any]:
        with self.lock:
            if rules.locked(self.state): return False
            self.state["blocked_apps"] = [a for a in self.state["blocked_apps"] if a != exe]
            save_state(self.state)
        return {"ok": True}

    def add_allowed_website(self, domain: str) -> Dict[str, Any]:
        clean = domain.strip().lower()
        if clean:
            with self.lock:
                if rules.locked(self.state): return False
                if clean not in self.state["allowed_websites"]:
                    self.state["allowed_websites"].append(clean)
                    save_state(self.state)
        return {"ok": True}

    def remove_allowed_website(self, domain: str) -> Dict[str, Any]:
        with self.lock:
            self.state["allowed_websites"] = [d for d in self.state["allowed_websites"] if d != domain]
            save_state(self.state)
        return {"ok": True}

    def add_allowed_yt(self, channel: str) -> Dict[str, Any]:
        clean = channel.strip()
        if clean:
            with self.lock:
                if rules.locked(self.state): return False
                if clean not in self.state["allowed_youtube_channels"]:
                    self.state["allowed_youtube_channels"].append(clean)
                    save_state(self.state)
        return {"ok": True}

    def remove_allowed_yt(self, channel: str) -> Dict[str, Any]:
        with self.lock:
            self.state["allowed_youtube_channels"] = [c for c in self.state["allowed_youtube_channels"] if c != channel]
            save_state(self.state)
        return {"ok": True}

    def save_keys(self, ntfy_topic: str) -> Dict[str, Any]:
        with self.lock:
            self.state["ntfy_topic"] = ntfy_topic.strip()
            save_state(self.state)
        return {"ok": True}

    def park_note(self, text: str, subject: str = "General") -> Dict[str, Any]:
        clean = " ".join(str(text or "").split())[:250]
        if not clean:
            return {"ok": False}
        subj = subject if subject in sessions.SUBJECTS else "General"
        item = {
            "id": uuid.uuid4().hex[:12],
            "at": round(time.time(), 3),
            "text": clean,
            "subject": subj,
            "resolved": False,
            "resolved_at": None,
        }
        with self.lock:
            notes = list(self.state.get("parked_notes", []))
            if notes and not notes[0].get("resolved") and notes[0].get("text") == clean and notes[0].get("subject") == subj and time.time() - float(notes[0].get("at") or 0) < 2.0:
                return {"ok": True, "item": notes[0], "deduped": True}
            notes.insert(0, item)
            self.state["parked_notes"] = notes[:200]
            save_state(self.state)
        return {"ok": True, "item": item}

    def toggle_park_note(self, note_id: str, resolved: Any = None) -> Dict[str, Any]:
        nid = str(note_id or "")
        with self.lock:
            for item in self.state.get("parked_notes", []):
                if item.get("id") == nid:
                    next_val = (not item.get("resolved")) if resolved is None else bool(resolved)
                    item["resolved"] = next_val
                    item["resolved_at"] = round(time.time(), 3) if next_val else None
                    save_state(self.state)
                    return {"ok": True, "resolved": next_val}
        return {"ok": False}

    def delete_park_note(self, note_id: str) -> Dict[str, Any]:
        nid = str(note_id or "")
        with self.lock:
            before = self.state.get("parked_notes", [])
            after = [x for x in before if x.get("id") != nid]
            if len(after) != len(before):
                self.state["parked_notes"] = after
                save_state(self.state)
                return {"ok": True}
        return {"ok": False}

    def save_reflection(self, session_start: Any, learned: str = "", next_step: str = "", aim: str = "", subject: str = "General") -> Dict[str, Any]:
        clean_learned = str(learned or "").strip()[:500]
        clean_next = " ".join(str(next_step or "").split())[:200]
        clean_aim = " ".join(str(aim or "").split())[:160]
        subj = subject if subject in sessions.SUBJECTS else "General"
        try:
            key = str(int(session_start))
        except (TypeError, ValueError):
            key = ""
        with self.lock:
            if key and (clean_learned or clean_next or clean_aim):
                refs = self.state.setdefault("reflections", {})
                refs[key] = {
                    "learned": clean_learned,
                    "next_step": clean_next,
                    "aim": clean_aim,
                    "subject": subj,
                    "at": round(time.time(), 3),
                }
            if clean_next:
                self.state["next_step"] = clean_next
                self.state["next_step_subject"] = subj
            save_state(self.state)
        return {"ok": True}

    def set_next_step(self, next_step: str = "", subject: str = "General") -> Dict[str, Any]:
        clean = " ".join(str(next_step or "").split())[:200]
        subj = subject if subject in sessions.SUBJECTS else "General"
        with self.lock:
            self.state["next_step"] = clean
            if clean:
                self.state["next_step_subject"] = subj
            save_state(self.state)
        return {"ok": True}

    def import_review_data(self, notes: Any = None, reflections: Any = None) -> Dict[str, Any]:
        changed = False
        with self.lock:
            if isinstance(notes, list) and not self.state.get("parked_notes"):
                imported = []
                for n in notes[:100]:
                    if isinstance(n, dict) and str(n.get("text", "")).strip():
                        try:
                            at = float(n.get("at") or time.time())
                        except (TypeError, ValueError):
                            at = time.time()
                        imported.append({
                            "id": uuid.uuid4().hex[:12],
                            "at": round(at, 3),
                            "text": " ".join(str(n["text"]).split())[:250],
                            "subject": n.get("subject") if n.get("subject") in sessions.SUBJECTS else "General",
                            "resolved": bool(n.get("resolved", False)),
                            "resolved_at": None,
                        })
                    elif isinstance(n, str) and n.strip():
                        imported.append({
                            "id": uuid.uuid4().hex[:12],
                            "at": round(time.time(), 3),
                            "text": " ".join(n.split())[:250],
                            "subject": "General",
                            "resolved": False,
                            "resolved_at": None,
                        })
                if imported:
                    self.state["parked_notes"] = imported
                    changed = True
            if isinstance(reflections, dict) and not self.state.get("reflections"):
                refs = self.state.setdefault("reflections", {})
                for k, v in list(reflections.items())[:200]:
                    key = str(k).strip()
                    if not key.isdigit():
                        continue
                    if isinstance(v, str) and v.strip():
                        refs[key] = {"learned": v.strip()[:500], "next_step": "", "aim": "", "subject": "General", "at": round(time.time(), 3)}
                        changed = True
                    elif isinstance(v, dict):
                        learned = str(v.get("learned", "")).strip()[:500]
                        next_step = " ".join(str(v.get("next_step", "")).split())[:200]
                        aim = " ".join(str(v.get("aim", "")).split())[:160]
                        subj = v.get("subject") if v.get("subject") in sessions.SUBJECTS else "General"
                        if learned or next_step or aim:
                            refs[key] = {"learned": learned, "next_step": next_step, "aim": aim, "subject": subj, "at": round(time.time(), 3)}
                            changed = True
            if changed:
                save_state(self.state)
        return {"ok": True, "migrated": changed}

    def register_firefox_host(self) -> Dict[str, Any]:
        ensure_app_dir()
        bat_path = APP_DIR / "studyguard_host.bat"
        if getattr(sys, "frozen", False):
            bat_path.write_text(f'@echo off\n"{sys.executable}" --native-host\n', encoding="utf-8")
        else:
            script = Path(__file__).resolve()
            bat_path.write_text(f'@echo off\n"{sys.executable}" "{script}" --native-host\n', encoding="utf-8")
        manifest = register_firefox_native_host(str(bat_path))
        return {"ok": True, "message": f"Firefox Native Host registered at {manifest}"}


def _start_background_services(api: StudyGuardAPI) -> ThreadingHTTPServer:
    ui_root = _resource_path("ui").resolve()

    def _blocker_worker() -> None:
        api.ready.wait()
        warned=set()
        while not api.stopping.wait(1):
            with api.lock:
                if api.stopping.is_set():
                    return
                if sessions.tick(api.state):
                    api.silence_alarm()
                active = is_timer_effectively_active(api.state)
                light = api.state["timer"].get("mode") == "Light"
                games=rules.game_block(api.state,time.time())
                delay=api.state["timer"].get("delayAt",0)
                grace=delay and delay<=time.time()<delay+300 and not rules.locked(api.state)
                blocked=[] if grace else list(api.state.get("blocked_apps", []))
            if games:
                for exe in enforce_app_block(games):
                    api.trigger_slack_off("Gaming restriction",exe)
            if active and blocked and light:
                names={v.lower() for app in blocked for v in GAME_GROUPS.get(app.lower(),[app])}
                opened=names.intersection(x.lower() for x in get_running_process_names())
                if opened-warned:
                    with api.lock:
                        api.state["notice"]=[time.time(),"Back to focus? "+", ".join(sorted(opened-warned))]
                        save_state(api.state)
                warned=opened
            elif active and blocked:
                warned=set()
                killed = enforce_app_block(blocked)
                for exe in killed:
                    api.trigger_slack_off("Blocked app launched", exe)

    class ServerHandler(BaseHTTPRequestHandler):
        def _send_json(self, code: int, data: Any) -> None:
            body = json.dumps(data).encode("utf-8")
            self.send_response(code)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self) -> None:
            rel = self.path.split("?", 1)[0].lstrip("/") or "index.html"
            target = (ui_root / rel).resolve()
            if not target.is_relative_to(ui_root) or not target.is_file():
                self.send_response(404)
                self.end_headers()
                return
            mime, _ = mimetypes.guess_type(str(target))
            data = target.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", mime or "application/octet-stream")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def do_POST(self) -> None:
            if self.headers.get("Host") != f"127.0.0.1:{BRIDGE_PORT}":
                self.send_error(403)
                return
            if self.path in ("/browser","/incident"):
                origin=self.headers.get("Origin","")
                if not origin.startswith(("chrome-extension://","moz-extension://")) or self.headers.get("X-StudyGuard")!="1":
                    self.send_error(403)
                    return
                with api.lock:
                    state=rules.browser_state(api.state)
                if self.path=="/incident" and state["active"]:
                    host=self.headers.get("X-Site","")[:160]
                    api.trigger_slack_off("Blocked website visited",host)
                self._send_json(200,state)
                return
            if self.headers.get("Origin") not in (None, f"http://127.0.0.1:{BRIDGE_PORT}"):
                self.send_error(403)
                return
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length) if length > 0 else b"{}"
            try:
                payload = json.loads(raw.decode("utf-8"))
            except Exception:
                payload = {}

            if self.path == "/slack":
                api.trigger_slack_off(
                    str(payload.get("reason", "Firefox distraction")),
                    str(payload.get("detail", "")),
                )
                self._send_json(200, {"ok": True})
                return

            if self.path.startswith("/api/"):
                method_name = self.path[5:]
                fn = getattr(api, method_name, None)
                if fn is None or method_name.startswith("_"):
                    self._send_json(404, {"error": "Unknown API method"})
                    return
                args = payload.get("args", [])
                try:
                    result = fn(*args)
                    self._send_json(200, {"result": result})
                except Exception as exc:
                    self._send_json(500, {"error": str(exc)})
                return

            self.send_response(404)
            self.end_headers()

        def log_message(self, format, *args) -> None:
            pass

    server = ThreadingHTTPServer(("127.0.0.1", BRIDGE_PORT), ServerHandler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    threading.Thread(target=_blocker_worker, daemon=True).start()
    return server


def launch_mode():
    if "--lite" in sys.argv or "--desktop" in sys.argv:
        return "lite" if "--lite" in sys.argv else "desktop"
    pref = APP_DIR / "launch-mode.txt"
    if pref.is_file() and not ctypes.windll.user32.GetAsyncKeyState(0x10) & 0x8000:
        mode = pref.read_text(encoding="utf8").strip()
        if mode in ("desktop", "lite"):
            return mode
    result = ctypes.windll.user32.MessageBoxW(None,
        "Start in Lite mode?\n\nYes   -   Simple timer and history. No blocking or schedules.\n"
        "No    -   Full desktop app with app blocking and wallpapers.\n\n"
        "Hold Shift while launching to change this choice later.",
        "StudyGuard | Choose startup mode", 0x43)
    if result == 2:
        return None
    mode = "lite" if result == 6 else "desktop"
    pref.write_text(mode, encoding="utf8")
    return mode


def desktop():
    api = StudyGuardAPI()
    server = _start_background_services(api)
    try:
        host = _resource_path("host_bin/StudyGuardHost.exe")
        proc = subprocess.Popen([str(host), f"http://127.0.0.1:{BRIDGE_PORT}/index.html", sys.executable])
        code = proc.wait()
        if code == 42:
            return "lite"
        if code and not api.ready.is_set():
            raise OSError(f"Desktop host exited with code {code}")
    finally:
        api.stopping.set()
        api.ready.set()
        server.shutdown()
        server.server_close()
        api.alarm.stop_ringing()


def main() -> None:
    if "--native-host" in sys.argv:
        run_native_host()
        return

    mutex = ctypes.windll.kernel32.CreateMutexW(None, False, "Global\\StudyGuard_SingleInstance_Mutex")
    if ctypes.windll.kernel32.GetLastError() == 183:
        ctypes.windll.user32.PostMessageW(0xffff, ctypes.windll.user32.RegisterWindowMessageW("StudyGuard.Restore"),0,0)
        return
    _ = mutex

    mode = launch_mode()
    while mode in ("desktop", "lite"):
        if mode == "lite":
            import lite
            mode = lite.run()
        else:
            try:
                mode = desktop()
            except OSError as exc:
                _log_exc("STARTUP", *sys.exc_info())
                if ctypes.windll.user32.MessageBoxW(None,
                        f"Desktop startup failed. {exc}\n\nOpen the Lite timer instead?",
                        "StudyGuard", 0x34) != 6:
                    return
                mode = "lite"
        if mode in ("desktop", "lite"):
            (APP_DIR / "launch-mode.txt").write_text(mode, encoding="utf8")


if __name__ == "__main__":
    main()
