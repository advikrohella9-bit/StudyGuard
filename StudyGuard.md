# StudyGuard

**Windows desktop and Lite editions · 13 December 2026**

[Open StudyGuard](../StudyGuard.exe) · [Desktop and Lite](#desktop-and-lite) · [Blocking](#blocking) · [Planning](#planning) · [Data](#data-and-privacy) · [Build](#building-and-testing) · [Source](#source-snapshot) · [Stilltime](../Stilltime/Stilltime.md)

StudyGuard combines a focus timer, app restrictions and revision planning. Both editions share one executable and session history. Stilltime is a separate Rust application with its own data.

## Desktop and Lite

| | Desktop | Lite |
|---|---|---|
| Interface | Seven sections, glass controls and optional animated backgrounds | Compact native Tk timer |
| Session controls | Countdown, stopwatch, rounds, breaks, reading time and extensions | Enter 1–480 minutes, start or end |
| During focus | Configurable app and browser restrictions | No blocker, schedules or browser bridge |
| Closing the window | Keeps running in the system tray | Prompts before ending a running timer |
| Runtime | Bundled Python backend, x64 .NET 10 Windows Desktop runtime and WebView2 | Bundled Python and Tk |

**First launch.** Choose Yes for Lite or No for Desktop. Cancel leaves the app closed. StudyGuard remembers the choice. Hold Shift while launching from a fully closed state to see the chooser again.

**Switch modes.** End the current session and silence any alarm. Use **Settings → Switch to Lite** or the tray menu. In Lite, select **Switch to Desktop**. The intended switch saves the new default. The packaged Desktop-to-Lite transition has not been confirmed end to end.

**Direct launch.** If a second launch just brings back the existing window, exit the running instance first. From `C:\Study` in PowerShell, use one of these commands for a one-time override.

```powershell
.\StudyGuard.exe --lite
.\StudyGuard.exe --desktop
```

Lite records elapsed seconds under General. It marks an early stop as incomplete and rings the Windows bell on completion. It does not run the full alarm mixer. A timed session can finish while the full app is minimized.

## Start a study session

1. In **Planner → Next session**, choose a subject and mode. Optionally write an intention such as “Finish Physics paper 42, questions 1–4.”
2. Choose a countdown or stopwatch. Press **Use on Focus** to apply the settings.
3. On **Focus**, choose 25, 45, 60 or 90 minutes, or enter 1–480 minutes. **Start focus** reveals the clock over the wallpaper from the click position.
4. Drag the immersive clock to move it. Click it or press Esc to expose controls. **+5 min** extends a timed phase. **Timer only** restores the immersive view.
5. **End session** records time already studied. A reflection prompt can capture what you finished. Review it under **Insights → Time machine**.

| Mode | Desktop apps | Browser with the extension installed |
|---|---|---|
| Light | Reminds you when a listed app opens | No site filtering |
| Balanced | Closes listed apps | Denied sites and optional YouTube study rules |
| Deep | Closes listed apps | Website allowlist plus denied sites and optional YouTube channel filtering |
| Exam | Closes listed apps | Blocks external HTTP and HTTPS sites. Local addresses remain accessible |

The default configuration uses Deep. Save work in listed apps before starting. Independent gaming restrictions can also apply during breaks or outside focus.

### Timing rules

- Countdown supports 1–12 rounds. Short breaks last 1–60 minutes. A long break of 1–90 minutes follows every fourth round when more rounds remain.
- The stopwatch counts up for one round, with a 24-hour ceiling. Stopping it counts as a finish.
- Exam uses one countdown. The paper field identifies the sitting. Optional reading time lasts 0–60 minutes before writing. Only writing contributes to study time.
- Idle pause offers Off, 5, 10 or 20 minutes. Input resumes the timer and session blocking. Exam disables idle pause. Breaks and idle pauses do not count as study time.
- If a phase boundary was missed by more than 90 seconds, the app ends the session instead of starting another phase.

## Blocking

**App blocker** scans Windows when opened. Search installed or running programs, refresh the list, select an executable with **Browse .exe**, or enter its filename. Sources include shortcuts, registry entries, running processes, Steam, Epic, Riot and Roblox. VALORANT and Roblox presets group related executable names.

- Create named blocklists for different activities. Switching lists changes the active selection immediately. Matching uses executable names, so another copy with the same name can match.
- **Close now** requests immediate forced closure. The app excludes a list of essential Windows and StudyGuard processes. Forced closure can discard unsaved work.
- **Activity** shows the latest 100 recorded events. **Test alarm** generates a test entry. The alarm overlay offers volume and silence controls.
- **Strict mode** restricts changes during active sessions and disables passes. Use **Emergency exit** and type `END` to stop early. This is a self-management feature.
- **App pass** requires permission in the saved rules. Request it during a non-strict session, wait 30 seconds and reopen the app. The regular app list is suspended for five minutes. Site and independent gaming restrictions still apply.
- **Gaming time** uses a separate list of executable names. Daily windows can cross midnight. Earned mode grants 15 minutes for every full hour in recorded focus history. Redeem 15 minutes outside an active session. Redeemed time runs continuously. Scheduled closures take priority. Keep Desktop running.

### Browser setup

| Browser | Local files | Setup |
|---|---|---|
| Firefox | [Extension manifest](extension/manifest.json) | Open `about:debugging`, select This Firefox, then Load Temporary Add-on and choose the manifest. Reload after a browser restart if necessary. |
| Chrome or Edge | [Chromium extension](chromium/manifest.json) | Open the extensions page, enable Developer mode, select Load unpacked and choose the `chromium` folder. |

Configure allowed sites and channels in **Settings**. Enter denied domains in **App blocker → Focus rules & gaming time**. Domains match subdomains. Denials take precedence. YouTube study mode hides recommendations, comments and Shorts, redirects home and Shorts pages, and checks channel names or handles in restricted modes. Changes to YouTube’s layout may affect matching.

The extensions use the local Desktop service at `127.0.0.1:47821`. The current extension folders are separate from the executable. Sending the executable alone does not install them. The old Firefox native messaging code remains for compatibility.

## Planning

Subjects are General, Chemistry, Physics, Pure Maths 1, Pure Maths 3, Probability & Statistics 1, Mechanics 1 and Computer Science. They organize sessions, assessments and goals. The retired Study Room is outside the current interface.

| Planner tool | How it works |
|---|---|
| Calendar | Add a future Session, Revision or Exam at local time. Exams display countdowns. Revision can repeat after 1, 3 and 7 days. Remove events in Agenda. |
| Automatic starts | Opt in per session. Desktop must be running and idle. Starts missed by 60 seconds or more, or conflicting with an active timer, are skipped. Listed apps may close. |
| Study coach | Enter confidence from 1–5 and a score from 0–100%. The coach combines those inputs and recent finishes to suggest priorities and a duration. A new history starts with a 25-minute suggestion. |
| Exam survival | Add future exams, set availability and an optional rest day, then preview seven days. Review blocks use 10–90 minutes with 10-minute gaps. Deadline, confidence, score and existing events affect placement. Confirm to add reminders and update subject targets. |
| Workspaces | Associate up to 12 PDF files, folders or HTTPS pages per subject. Open them together, optionally reopen at session start, or forget their paths. |
| Distraction parking | Save a thought during focus. Review it at a break or open the parked list and mark it done. |
| Focus rooms | Share an `SG-` invitation containing a future start and duration. Each participant joins before the start, chooses local settings and keeps Desktop running. |
| Private challenges | Share an `SGW-` code containing the challenge start, target and progress snapshot. Exchange new codes to update comparisons. There is no live roster, chat or automatic synchronization. |

## Insights

- **Today** shows recorded time, a streak and seven daily bars. The optional rest day can preserve the streak. The 84-day activity grid opens individual days.
- **Ghost mode** compares recorded time against yesterday at the same time. **Daily budget** adds remaining minutes across subject targets.
- **Time machine** groups sessions by date, including reflections and interruption counts. **Monthly Wrapped** summarizes study time, finishes, interruptions and subjects for the chosen month.
- **Patterns** includes longest finish, busiest starting hour, completion ratio, completed exam papers and frequent blocked apps. Focus score is completed sessions divided by sessions plus interruptions, displayed as a percentage.
- **Coach reminders** flag 90 minutes without a five-minute break. Missed-session suggestions use scheduled sessions without a matching subject start within 30 minutes.
- **Focus garden** awards one XP per whole study minute plus ten per finish. Badges cover first finish, an hour-long finish, an exam paper and a three-day streak. The rolling weekly goal is 300 minutes.
- Recent history lists up to 20 entries. Earlier versions that saved only distraction events cannot reconstruct unrecorded study time.

## Soundscapes and appearance

**Soundscapes** has six local synthesized tracks — Rain, Embers, Brown noise, Shore, Breeze and Chimes. Use independent levels, master volume, play, pause and reset. Tracks initialize on demand. Local audio can loop and fade at session end. Spotify links and playback controls use a separate desktop player. Check the blocklist before using it. The five removed recordings are excluded.

**Appearance** includes Lake Como, animated Sunset and local MP4, WebM, GIF, WebP, JPG, JPEG or PNG files. Media uses proportional cover sizing. Edges can crop. Choose a playlist to rotate local files between sessions.

- Living environments include Forest, Kyoto, Rainy cafe, Orbit, Bedroom, OLED and unlockable Alpine dusk. Finishes add trees and books. The forest season changes every five recorded hours.
- One hour unlocks Aurora, two unlock Book typography, three unlock crystal glass and five unlock Alpine dusk.
- Adjust dimming, progressive focus dimming, adaptive colours, day/night lighting, water ripples, clock size, position, glow and garden companion. Clock styles include Modern, Digital, Serif and Light. Atmosphere includes Fireflies, Rain, Snow, Clouds and Off.
- Wallpaper mode fills the display behind other windows. Esc returns to controls. It does not permanently replace the Windows wallpaper.
- Low power mode disables costly effects and pauses video. If no preference is saved, the interface selects it when the browser reports at most four logical processors or at most 4 GB of device memory.

## Windows controls

| Control | Action |
|---|---|
| Ctrl + K | Search commands and jump between sections |
| Ctrl + N | Park a thought |
| Ctrl + Alt + K / N | Optional system-wide commands and thought capture |
| Esc | Leave the immersive clock or wallpaper view |
| Double-click tray icon | Restore the desktop window |
| Right-click tray icon | Show or pin mini timer, move widget, switch modes, end session or exit |

Settings also offers Windows sign-in launch, monitor switching, a shortcut to Windows notification settings, alarm preview and volume, and optional phone alerts. Quiet mode suppresses StudyGuard tray and phone alerts during focus. The alarm has its own volume. Optional website notification suppression applies to supported Chromium profiles.

## Data and privacy

| Location | Contents |
|---|---|
| `%APPDATA%\StudyGuard\state.json` | Timer, history, agenda, profiles, blocked apps, rules, gaming credit usage, browser lists, distraction events and alert preferences |
| `state.backup.json` in the same folder | Periodic previous state used as a recovery fallback |
| `launch-mode.txt` and `workspaces.json` | Preferred edition and subject resource paths |
| `webview_cache` | Desktop browser profile. Local storage holds goals, reflections, assessments, notes and appearance. IndexedDB stores custom wallpapers and playlists. |
| `app.log`, `webview_cache\startup.log` and alarm WAV files | Diagnostics and generated alarm audio |

Export and import in Settings covers selected preferences, timer options, sound levels and targets. It excludes history, media, restrictions, private resource paths and Windows startup settings. Close the app fully before copying its data directory. Keep that directory private. Enabling ntfy phone alerts sends distraction details to the configured topic through ntfy.sh. Opening websites and Spotify uses external services.

## Building and testing

The editable project lives in `C:\Study\StudyGuard`. The only release target is `C:\Study\StudyGuard.exe`. Exit Desktop from the tray or close Lite before rebuilding. If Windows locks the file, wait for exit. Do not create a second release or executable backup.

The existing environment uses Python 3.14, PyInstaller, Tk, pywebview’s WebView2 assemblies, the .NET 10 SDK and the x64 WebView2 loader. The C# project references files under `.venv\Lib\site-packages\webview\lib`. Run the following in the project directory with the existing development environment. Stop if a step fails.

```powershell
rtk proxy .\.venv\Scripts\python.exe -m unittest discover
rtk proxy dotnet publish webview_host/StudyGuardHost.csproj -c Release -o host_bin
rtk proxy .\.venv\Scripts\python.exe -m PyInstaller --noconfirm --distpath C:\Study StudyGuard.spec
```

| Area | Source |
|---|---|
| Launch, loopback service, modes | [main.py](main.py), [lite.py](lite.py), [packaging](StudyGuard.spec) |
| Timer, rules, data | [sessions.py](sessions.py), [rules.py](rules.py), [state.py](state.py) |
| Windows apps, browser bridge, alarms | [app_blocker.py](app_blocker.py), [native_host.py](native_host.py), [alarm.py](alarm.py) |
| Window, WebView2, tray, workspaces | [Program.cs](webview_host/Program.cs), [Desktop.cs](webview_host/Desktop.cs), [project](webview_host/StudyGuardHost.csproj) |
| Interface and timer | [index.html](ui/index.html), [app.js](ui/app.js), [catalog.js](ui/catalog.js), [styles.css](ui/styles.css) |
| Planning and analytics | [studio.js](ui/studio.js), [plus.js](ui/plus.js), [studio.css](ui/studio.css), [plus.css](ui/plus.css) |
| Rendering and audio | [wallpaper.js](ui/wallpaper.js), [world.js](ui/world.js), [lens.js](ui/lens.js), [ambience.js](ui/ambience.js) |

The prior 14-test run covered launch paths, session and blocker rules, state and utilities. It did not establish compatibility with every Windows PC. A reported launch-time Windows blue screen has no confirmed cause. Lite removes several startup dependencies but is not a verified fix.

**Retired files.** `syllabus_ai.py` remains because a test imports it. The unbundled `ui/courses.js`, `explore.js`, `lessons.js`, `reader.css`, `reader.js` and `study.js` belong to the former Study Room. They are excluded from the active UI snapshot.

## Source snapshot

This appendix contains 39 text files from the project on 13 December 2026. Expand any filename to read its source. Paths are relative to this guide. The live files remain authoritative after later edits.

The packaged binary wallpaper [ui/como.png](ui/como.png) remains a separate file. Its SHA-256 digest is `055070b6c5488f8080fb07d17112df3fa5ffb9f6f190915a05d2b66e5aa161ca`. The appendix includes the SVG wallpaper, both extensions, tests and the legacy helper required by the tests. It excludes local credentials, user data, generated host binaries, virtual environments and third-party runtime files.

<details>
<summary>main.py</summary>

`````python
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

`````

</details>

<details>
<summary>lite.py</summary>

`````python
"""A standalone timer without a browser, server, scanner or blocker."""
import math
import time

from state import load_state, save_state


def record(start, duration, now):
    seconds = max(0, min(duration, int(now - start)))
    if seconds:
        state = load_state()
        state.setdefault("history", []).append(dict(
            start=int(start), seconds=seconds, subject="General", mode="Lite",
            completed=seconds == duration, incidents=0, paper=""))
        save_state(state)


def run():
    import tkinter as tk
    from tkinter import messagebox

    window = tk.Tk()
    window.title("StudyGuard Lite")
    window.resizable(False, False)
    bg, fg, accent = "#142035", "#f4f7ff", "#acedd4"
    window.configure(bg=bg, padx=32, pady=24)
    minutes = tk.StringVar(value="45")
    clock = tk.StringVar(value="45:00")
    status = tk.StringVar(value="Focus timer")
    start = None
    next_mode = None
    duration = 0

    def finish():
        nonlocal start
        if start is None:
            return
        now = time.time()
        done = now >= start + duration
        try:
            record(start, duration, now)
        except (OSError, ValueError):
            messagebox.showwarning("StudyGuard Lite", "Could not save session history.")
        start = None
        status.set("Session complete" if done else "Session stopped")
        action.configure(text="Start focus")
        entry.configure(state="normal")
        if done:
            clock.set("00:00")
            window.bell()

    def update():
        if start is not None:
            left = math.ceil(start + duration - time.time())
            if left <= 0:
                finish()
            else:
                clock.set(f"{left//60:02}:{left%60:02}")
        window.after(1000, update)

    def toggle():
        nonlocal start, duration
        if start is not None:
            finish()
            return
        value = minutes.get().strip()
        if not value.isdecimal() or len(value)>3 or not 1<=int(value)<=480:
            status.set("Enter 1 to 480 minutes")
            return
        duration = int(value)*60
        start = time.time()
        clock.set(f"{int(value):02}:00")
        entry.configure(state="disabled")
        action.configure(text="End session")
        status.set("Focusing")

    def close():
        if start is not None:
            if not messagebox.askyesno("StudyGuard Lite", "End the session and close?"):
                return
            finish()
        window.destroy()

    tk.Label(window, textvariable=status, bg=bg, fg=accent, font=("Segoe UI", 13)).pack()
    tk.Label(window, textvariable=clock, bg=bg, fg=fg, font=("Segoe UI", 54, "bold")).pack()
    row = tk.Frame(window, bg=bg)
    row.pack(pady=10)
    entry = tk.Entry(row, width=5, justify="center", textvariable=minutes, font=("Segoe UI", 13))
    entry.pack(side="left")
    tk.Label(row, text=" minutes", bg=bg, fg=fg, font=("Segoe UI", 11)).pack(side="left")
    action = tk.Button(window, text="Start focus", command=toggle, bg=accent, fg=bg,
                       relief="flat", width=22, pady=8, font=("Segoe UI", 12, "bold"))
    action.pack(pady=10)
    def switch():
        nonlocal next_mode
        if start is not None:
            messagebox.showinfo("StudyGuard Lite", "End your session before switching.")
            return
        next_mode = "desktop"
        window.destroy()

    tk.Label(window, text="Lite mode saves study time. Blocking and schedules are off.", bg=bg, fg="#c0ccde",
             font=("Segoe UI", 9)).pack(pady=6)
    tk.Button(window, text="Switch to Desktop", command=switch, bg=bg, fg=accent,
              relief="flat", font=("Segoe UI", 10)).pack()
    window.protocol("WM_DELETE_WINDOW", close)
    entry.bind("<Return>", lambda event: toggle())
    update()
    window.mainloop()
    return next_mode

`````

</details>

<details>
<summary>sessions.py</summary>

`````python
"""Local focus sessions. All calls run under the application's state lock."""
import ctypes
import time
import uuid
from state import save_state

SUBJECTS = ["General", "Chemistry", "Physics", "Pure Maths 1", "Pure Maths 3",
            "Probability & Statistics 1", "Mechanics 1", "Computer Science"]


def bounded(value, low, high):
    return min(high, max(low, int(value)))


def options(raw):
    mode = raw.get("mode", "Deep")
    subject = raw.get("subject", "General")
    if mode not in ("Light", "Balanced", "Deep", "Exam") or subject not in SUBJECTS:
        raise ValueError("Invalid session type")
    return dict(subject=subject, mode=mode, rounds=bounded(raw.get("rounds", 1), 1, 12),
                rest=bounded(raw.get("rest", 5), 1, 60), long=bounded(raw.get("long", 15), 1, 90),
                reading=bounded(raw.get("reading", 0), 0, 60), idle=bounded(raw.get("idle", 0), 0, 60),
                stopwatch=bool(raw.get("stopwatch")) and mode != "Exam",
                paper=str(raw.get("paper", ""))[:70])


def begin(state, minutes, prefs, now):
    plan = options(prefs)
    if plan["mode"] == "Exam" or plan["stopwatch"]:
        plan["rounds"] = 1
    if plan["mode"] == "Exam":
        plan["idle"] = 0
    reading = plan["mode"] == "Exam" and plan["reading"]
    duration = bounded(minutes, 1, 480)
    length = (reading or (1440 if plan["stopwatch"] else duration)) * 60
    state["timer"] = dict(plan, active=True, duration_minutes=duration,
                          start=now, end_timestamp=now+length, phase="Reading" if reading else "Focus",
                          round=1, incidents=0, paused=0)


def record(state, now, complete):
    t = state["timer"]
    if t.get("phase") != "Focus":
        return
    elapsed = int(min(now,t["end_timestamp"]) - t["start"] - t["paused"])
    if elapsed < 1:
        return
    state.setdefault("history", []).append(dict(start=int(t["start"]), seconds=elapsed,
        subject=t["subject"], mode=t["mode"], completed=complete, incidents=t["incidents"],
        paper=t["paper"] if t["mode"] == "Exam" else ""))


def finish(state, now):
    t = state["timer"]
    if t.get("active"):
        record(state, t.get("pause_at", now), bool(t.get("stopwatch")))
    t.update(active=False, end_timestamp=0, phase="Idle")
    t.pop("pause_at", None)
    save_state(state)


def advance(state, now):
    t = state["timer"]
    if not t.get("active") or t.get("pause_at") or now < t["end_timestamp"]:
        return False
    phase = t.get("phase")
    record(state, now, True)
    if phase is None or now-t["end_timestamp"] > 90 or (phase == "Focus" and t["round"] >= t["rounds"]):
        t.update(active=False, phase="Idle", end_timestamp=0)
        state["notice"] = [now, "Focus session complete"]
    else:
        if phase == "Focus":
            minutes = t["long"] if t["round"] % 4 == 0 else t["rest"]
            phase = "Break"
        else:
            if phase == "Break":
                t["round"] += 1
            minutes = t["duration_minutes"]
            phase = "Focus"
        t.update(phase=phase, start=now, end_timestamp=now+minutes*60, paused=0, incidents=0)
        state["notice"] = [now, phase+" started"]
    save_state(state)
    return True


def idle_seconds():
    info = (ctypes.c_uint32 * 2)(8, 0)
    if not ctypes.windll.user32.GetLastInputInfo(ctypes.byref(info)):
        return 0
    return ((ctypes.windll.kernel32.GetTickCount()-info[1]) & 0xffffffff)/1000


def tick(state):
    now = time.time()
    t = state["timer"]
    changed = advance(state, now)
    if t.get("active") and t.get("idle") and t.get("phase") == "Focus":
        idle = idle_seconds() >= 60*t["idle"]
        if idle != bool(t.get("pause_at")):
            if idle:
                t["pause_at"] = now
            else:
                gap = now-t.pop("pause_at")
                t["paused"] += gap
                t["end_timestamp"] += gap
            save_state(state)
    for item in state.get("agenda", []):
        if item.get("fired") or item["at"] > now:
            continue
        item["fired"] = True
        note = item["subject"]+" · "+item["title"]
        if item["kind"] == "Session" and item["auto"]:
            if now-item["at"] < 60 and not state["timer"].get("active"):
                begin(state, item["minutes"], item["prefs"], now)
                note += " started"
            else:
                note += " skipped"
        state["notice"] = [now, note]
        save_state(state)
    return changed


def plan_item(data):
    kind = data["kind"]
    if kind not in ("Session", "Exam", "Revision"):
        raise ValueError("Unknown plan")
    prefs = options(data["prefs"])
    return dict(id=uuid.uuid4().hex, at=int(data["at"]), kind=kind,
                title=str(data["title"]).strip()[:70] or kind, subject=prefs["subject"],
                minutes=bounded(data["minutes"],1,480), auto=data.get("auto") is True, prefs=prefs)


`````

</details>

<details>
<summary>rules.py</summary>

`````python
"""Opt-in focus restrictions. Gaming credit buys wall-clock time outside focus."""
import re
import time
from state import is_timer_effectively_active

def validate(raw):
    flags = {k: raw.get(k) is True for k in ('quiet','webQuiet','strict','delay','scheduled','earn','studyYT')}
    for k, default in [('fromTime','09:00'), ('untilTime','17:00')]:
        value = raw.get(k, default)
        if not re.fullmatch(r'(?:[01]\d|2[0-3]):[0-5]\d', value):
            raise ValueError('Invalid hours')
        flags[k] = value
    if flags['scheduled'] and flags['fromTime']==flags['untilTime']:
        raise ValueError('Choose different start and end times')
    flags['games'] = sorted(set(x.lower() for x in raw.get('games',[]) if re.fullmatch(r'[^<>:"/\\|?*\x00-\x1f]+\.exe', x, re.I)))
    flags['deny'] = sorted(set(x.lower() for x in raw.get('deny',[]) if re.fullmatch(r'[A-Za-z0-9.-]+', x)))
    if (flags['earn'] or flags['scheduled']) and not flags['games']:
        raise ValueError('Select games before enabling restrictions')
    return flags

def credit(state):
    return max(0, sum(h['seconds'] for h in state.get('history',[]))//3600*15-state.get('spent',0))

def locked(state):
    return state['timer'].get('active') and state.get('rules',{}).get('strict')

def game_block(state, now):
    r=state.get('rules',{})
    a,b=r.get('fromTime',''),r.get('untilTime','')
    stamp=time.strftime('%H:%M',time.localtime(now))
    scheduled=r.get('scheduled') and (a<=stamp<b if a<b else stamp>=a or stamp<b)
    if scheduled or r.get('earn') and state.get('playUntil',0)<=now:
        return r['games']
    return []

def browser_state(s):
    r=s.get('rules',{})
    mode=s['timer'].get('mode','Deep')
    active=is_timer_effectively_active(s) and mode!='Light'
    return dict(active=active, quiet=bool(is_timer_effectively_active(s) and r.get('webQuiet')), restricted=mode in ('Deep','Exam'), studyYT=r.get('studyYT',True),
        deny=r.get('deny',[]), allowed_websites=[] if mode=='Exam' else s['allowed_websites'],
        allowed_youtube_channels=s['allowed_youtube_channels'], end_timestamp=s['timer']['end_timestamp'])


`````

</details>

<details>
<summary>state.py</summary>

`````python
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

`````

</details>

<details>
<summary>alarm.py</summary>

`````python
import math
import struct
import threading
import urllib.request
import wave
import winsound
from pathlib import Path

from state import APP_DIR, ensure_app_dir

ALARM_WAV = APP_DIR / "alarm.wav"


def ensure_alarm_wav(volume: int = 100) -> Path:
    path = ALARM_WAV if volume == 100 else APP_DIR / f"alarm-{volume}.wav"
    ensure_app_dir()
    if path.exists() and path.stat().st_size > 1000:
        return path
    sample_rate = 22050
    duration_sec = 1.2
    n_samples = int(sample_rate * duration_sec)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        frames = bytearray()
        for i in range(n_samples):
            t = i / sample_rate
            # Alternating urgent siren (880 Hz / 1174 Hz)
            freq = 1174.0 if (int(t * 5) % 2 == 0) else 880.0
            val = int(28000 * (volume / 100) ** 2 * math.sin(2.0 * math.pi * freq * t))
            frames.extend(struct.pack("<h", val))
        wf.writeframes(bytes(frames))
    return path


def send_phone_ring(ntfy_topic: str, reason: str) -> None:
    topic = ntfy_topic.strip().strip("/")
    if not topic:
        return

    def _post() -> None:
        try:
            url = f"https://ntfy.sh/{topic}"
            req = urllib.request.Request(
                url,
                data=f"StudyGuard Alert: {reason}. Get back to studying!".encode("utf-8"),
                headers={
                    "Title": "StudyGuard: Slacking Off!",
                    "Priority": "urgent",
                    "Tags": "rotating_light,books",
                },
                method="POST",
            )
            urllib.request.urlopen(req, timeout=8)
        except Exception:
            pass

    threading.Thread(target=_post, daemon=True).start()


class AlarmManager:
    def __init__(self, volume: int = 100) -> None:
        self.ringing = False
        self.volume = max(0, min(100, int(volume)))
        self._lock = threading.Lock()

    def _play(self, loop: bool) -> None:
        if not self.volume:
            winsound.PlaySound(None, 0)
            return
        flags = winsound.SND_FILENAME | winsound.SND_ASYNC
        if loop:
            flags |= winsound.SND_LOOP
        winsound.PlaySound(str(ensure_alarm_wav(self.volume)), flags)

    def set_volume(self, value: int) -> None:
        with self._lock:
            self.volume = max(0, min(100, int(value)))
            if self.ringing or not self.volume:
                self._play(self.ringing)

    def preview(self) -> None:
        with self._lock:
            if not self.ringing:
                self._play(False)

    def start_ringing(self, ntfy_topic: str = "", reason: str = "Distraction detected") -> None:
        with self._lock:
            if not self.ringing:
                self.ringing = True
                try:
                    self._play(True)
                except (OSError, RuntimeError):
                    pass
        if ntfy_topic.strip():
            send_phone_ring(ntfy_topic, reason)

    def stop_ringing(self) -> None:
        with self._lock:
            self.ringing = False
            winsound.PlaySound(None, 0)

`````

</details>

<details>
<summary>app_blocker.py</summary>

`````python
import csv
import io
import json
import os
import re
import subprocess
import winreg
from pathlib import Path
from typing import Dict, List, Set

CREATE_NO_WINDOW = 0x08000000

SYSTEM_CRITICAL: Set[str] = {
    "system",
    "system idle process",
    "registry",
    "smss.exe",
    "csrss.exe",
    "wininit.exe",
    "services.exe",
    "lsass.exe",
    "svchost.exe",
    "winlogon.exe",
    "explorer.exe",
    "dwm.exe",
    "fontdrvhost.exe",
    "sihost.exe",
    "taskhostw.exe",
    "ctfmon.exe",
    "conhost.exe",
    "taskmgr.exe",
    "studyguard.exe", "studyguardhost.exe",
    "searchhost.exe",
    "startmenuexperiencehost.exe",
    "shellexperiencehost.exe",
    "textinputhost.exe",
    "applicationframehost.exe",
    "runtimebroker.exe",
    "dllhost.exe",
    "backgroundtaskhost.exe",
    "systemsettings.exe",
    "widgets.exe",
    "widgetservice.exe",
    "msedgewebview2.exe",
    "smartscreen.exe",
    "securityhealthsystray.exe",
    "audiodg.exe",
    "spoolsv.exe",
    "wmiprvse.exe",
    "lockapp.exe",
}

_NOISE_EXE_SUBSTRINGS = (
    "unins",
    "uninstall",
    "setup",
    "updater",
    "repair",
    "crashhandler",
    "crashreporter",
    "vc_redist",
    "vcredist",
    "dxsetup",
    "prereq",
    "studyguard",

    "git-bash",
    "git-cmd",
    "git-gui",
    "easyanticheat",
    "battleye",
    "webview",
    "redist",
    "windowsdesktop-runtime",
    "oalinst",
    "officeclicktorun",
)

_NOISE_NAME_SUBSTRINGS = (
    "uninstall",
    "setup",
    "updater",
    "readme",
    "manual",
    "documentation",
    "release notes",
    "command prompt",
    "powershell",
    "developer command",
    "native tools",
    "redistributable",
    "windows kits",
    "diagnostic",
    "troubleshoot",
    "administrative tools",
    "steamworks common",
    "desktop runtime",
    "openal",
    "visual studio installer",
)

_NOISE_SHORTCUT_DIRS = (
    "\\administrative tools\\",
    "\\windows powershell\\",
    "\\accessibility\\",
    "\\system tools\\",
    "\\windows kits\\",
)

_SHORTCUTS_AND_RUNNING_PS = r"""
$sh = New-Object -ComObject WScript.Shell
$dirs = @(
  "$env:ProgramData\Microsoft\Windows\Start Menu\Programs",
  "$env:APPDATA\Microsoft\Windows\Start Menu\Programs",
  "$env:USERPROFILE\Desktop"
)
$out = [System.Collections.Generic.List[object]]::new()
foreach ($d in $dirs) {
  try {
    if (-not (Test-Path $d -ErrorAction Stop)) { continue }
    Get-ChildItem $d -Recurse -Filter *.lnk -ErrorAction SilentlyContinue | ForEach-Object {
      try {
        $sc = $sh.CreateShortcut($_.FullName)
        if ($sc.TargetPath) {
          $out.Add([pscustomobject]@{
            name = $_.BaseName
            path = $sc.TargetPath
            lnk = $_.FullName
            running = $false
          })
        }
      } catch {}
    }
  } catch {}
}
Get-Process | Where-Object { $_.MainWindowTitle -and $_.Path } | ForEach-Object {
  $title = $_.MainWindowTitle.Trim()
  $name = if ($title.Length -gt 0 -and $title.Length -le 40) { $title } else { $_.ProcessName }
  $out.Add([pscustomobject]@{
    name = $name
    path = $_.Path
    lnk = ""
    running = $true
  })
}
@($out) | ConvertTo-Json -Compress
"""

_EXTRACT_ICONS_PS = r"""
Add-Type -AssemblyName System.Drawing
$paths = @($input)
$res = @{}
foreach ($p in $paths) {
  if (-not $p -or -not (Test-Path $p -ErrorAction SilentlyContinue)) { continue }
  try {
    $ico = [System.Drawing.Icon]::ExtractAssociatedIcon($p)
    if ($ico) {
      $ms = New-Object System.IO.MemoryStream
      $ico.ToBitmap().Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
      $res[$p] = "data:image/png;base64," + [Convert]::ToBase64String($ms.ToArray())
      $ms.Dispose(); $ico.Dispose()
    }
  } catch {}
}
$res | ConvertTo-Json -Compress
"""


def _is_noise_app(name: str, exe: str, path: str = "", lnk: str = "") -> bool:
    low_exe = exe.lower()
    low_name = name.lower()
    low_path = path.lower()
    low_lnk = lnk.lower()
    if not low_exe.endswith(".exe") or low_exe in SYSTEM_CRITICAL:
        return True
    if "\\windows\\" in low_path:
        return True
    if any(d in low_lnk for d in _NOISE_SHORTCUT_DIRS):
        return True
    if any(s in low_exe for s in _NOISE_EXE_SUBSTRINGS):
        return True
    if any(s in low_name for s in _NOISE_NAME_SUBSTRINGS):
        return True
    return False


def _run_ps(script: str, stdin_text: str = "", timeout: int = 15) -> str:
    return subprocess.check_output(
        ["powershell", "-NoProfile", "-Command", script],
        input=stdin_text or None,
        creationflags=CREATE_NO_WINDOW,
        text=True,
        errors="replace",
        timeout=timeout,
    ).strip()


def _pick_game_exe(game_dir: Path, game_name: str) -> Path | None:
    if not game_dir.is_dir():
        return None
    candidates: List[Path] = []
    for root, dirs, files in os.walk(game_dir):
        depth = len(Path(root).relative_to(game_dir).parts)
        if depth > 2:
            dirs[:] = []
            continue
        for f in files:
            if not f.lower().endswith(".exe"):
                continue
            p = Path(root) / f
            if not _is_noise_app(game_name, f, str(p)):
                candidates.append(p)
    if not candidates:
        return None
    norm_name = re.sub(r"[^a-z0-9]", "", game_name.lower())
    def _score(p: Path) -> tuple:
        stem = re.sub(r"[^a-z0-9]", "", p.stem.lower())
        in_root = 1 if p.parent == game_dir else 0
        name_match = 1 if (norm_name and (norm_name in stem or stem in norm_name)) else 0
        not_launcher = 0 if "launcher" in stem else 1
        try:
            size = p.stat().st_size
        except OSError:
            size = 0
        return (name_match, in_root, not_launcher, size)
    return max(candidates, key=_score)


def _scan_steam_games() -> List[Dict[str, str]]:
    steam_dir: Path | None = None
    for hive, subkey, val in (
        (winreg.HKEY_CURRENT_USER, r"Software\Valve\Steam", "SteamPath"),
        (winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\WOW6432Node\Valve\Steam", "InstallPath"),
    ):
        try:
            with winreg.OpenKey(hive, subkey) as k:
                raw, _ = winreg.QueryValueEx(k, val)
                if raw and Path(raw).is_dir():
                    steam_dir = Path(raw)
                    break
        except OSError:
            pass
    if not steam_dir:
        return []

    libs: List[Path] = [steam_dir]
    vdf = steam_dir / "steamapps" / "libraryfolders.vdf"
    if vdf.is_file():
        try:
            text = vdf.read_text(encoding="utf-8", errors="replace")
            for m in re.finditer(r'"path"\s+"([^"]+)"', text):
                p = Path(m.group(1).replace("\\\\", "\\"))
                if p.is_dir() and p not in libs:
                    libs.append(p)
        except OSError:
            pass

    games: List[Dict[str, str]] = []
    for lib in libs:
        steamapps = lib / "steamapps"
        for acf in steamapps.glob("appmanifest_*.acf"):
            try:
                content = acf.read_text(encoding="utf-8", errors="replace")
            except OSError:
                continue
            name_m = re.search(r'"name"\s+"([^"]+)"', content)
            dir_m = re.search(r'"installdir"\s+"([^"]+)"', content)
            if not name_m or not dir_m:
                continue
            name, installdir = name_m.group(1).strip(), dir_m.group(1).strip()
            if _is_noise_app(name, "game.exe"):
                continue
            exe_path = _pick_game_exe(steamapps / "common" / installdir, name)
            if exe_path:
                games.append({"name": name, "exe": exe_path.name, "path": str(exe_path)})
    return games


def _scan_epic_games() -> List[Dict[str, str]]:
    manifests = Path(os.environ.get("ProgramData", r"C:\ProgramData")) / "Epic" / "EpicGamesLauncher" / "Data" / "Manifests"
    if not manifests.is_dir():
        return []
    games: List[Dict[str, str]] = []
    for item in manifests.glob("*.item"):
        try:
            data = json.loads(item.read_text(encoding="utf-8", errors="replace"))
            name = str(data.get("DisplayName", "")).strip()
            loc = str(data.get("InstallLocation", "")).strip()
            launch = str(data.get("LaunchExecutable", "")).strip()
            if not (name and loc and launch):
                continue
            exe_path = Path(loc) / launch
            if exe_path.is_file() and not _is_noise_app(name, exe_path.name, str(exe_path)):
                games.append({"name": name, "exe": exe_path.name, "path": str(exe_path)})
        except Exception:
            continue
    return games


def _scan_registry_apps() -> List[Dict[str, str]]:
    roots = (
        (winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall"),
        (winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall"),
        (winreg.HKEY_CURRENT_USER, r"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall"),
    )
    apps: List[Dict[str, str]] = []
    for hive, subkey in roots:
        try:
            with winreg.OpenKey(hive, subkey) as root_key:
                count = winreg.QueryInfoKey(root_key)[0]
                for i in range(count):
                    try:
                        sub_name = winreg.EnumKey(root_key, i)
                        with winreg.OpenKey(root_key, sub_name) as k:
                            try:
                                sys_comp, _ = winreg.QueryValueEx(k, "SystemComponent")
                                if sys_comp == 1:
                                    continue
                            except OSError:
                                pass
                            try:
                                winreg.QueryValueEx(k, "ParentKeyName")
                                continue
                            except OSError:
                                pass
                            name, _ = winreg.QueryValueEx(k, "DisplayName")
                            name = str(name).strip()
                            if not name:
                                continue
                            icon_raw = ""
                            try:
                                icon_raw, _ = winreg.QueryValueEx(k, "DisplayIcon")
                            except OSError:
                                pass
                            exe_str = os.path.expandvars(re.sub(r',\s*-?\d+$', '', str(icon_raw).strip()).strip('"'))
                            if not exe_str.lower().endswith(".exe") or not os.path.isfile(exe_str):
                                continue
                            exe_name = os.path.basename(exe_str)
                            if not _is_noise_app(name, exe_name, exe_str):
                                apps.append({"name": name, "exe": exe_name, "path": exe_str})
                    except OSError:
                        continue
        except OSError:
            continue
    return apps


def _scan_shortcuts_and_running() -> List[Dict]:
    try:
        out = _run_ps(_SHORTCUTS_AND_RUNNING_PS, timeout=12)
        if not out:
            return []
        data = json.loads(out)
        return [data] if isinstance(data, dict) else list(data)
    except Exception:
        return []


def _extract_icons(paths: List[str]) -> Dict[str, str]:
    if not paths:
        return {}
    try:
        out = _run_ps(_EXTRACT_ICONS_PS, stdin_text="\n".join(paths), timeout=15)
        if not out:
            return {}
        data = json.loads(out)
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def get_installed_apps() -> List[Dict[str, str]]:
    """Return installed games, user apps, and running GUI apps on Windows as [{name, exe, icon, running}]."""
    running_exes = {n.lower() for n in get_running_process_names()}
    by_exe: Dict[str, Dict] = {}

    def _add(name: str, path: str, running: bool = False, lnk: str = "", overwrite: bool = False) -> None:
        if not path or not path.lower().endswith(".exe"):
            return
        exe = os.path.basename(path)
        if _is_noise_app(name, exe, path, lnk):
            return
        key = exe.lower()
        is_running = running or (key in running_exes)
        if key not in by_exe or overwrite:
            by_exe[key] = {"name": name.strip() or exe, "exe": exe, "path": path, "running": is_running}
        elif is_running:
            by_exe[key]["running"] = True

    for item in _scan_shortcuts_and_running():
        if isinstance(item, dict):
            _add(
                str(item.get("name", "")),
                str(item.get("path", "")),
                running=bool(item.get("running", False)),
                lnk=str(item.get("lnk", "")),
            )
    for item in _scan_steam_games():
        _add(item["name"], item["path"], overwrite=True)
    for item in _scan_epic_games():
        _add(item["name"], item["path"], overwrite=True)
    for path in (Path(os.environ.get("LOCALAPPDATA","."))/"Roblox"/"Versions").glob("*/RobloxPlayerBeta.exe"):
        _add("Roblox", str(path), overwrite=True)
    for drive in "CDEFGHIJKLMNOPQRSTUVWXYZ":
        root=Path(drive+":/Riot Games")
        for name,rel in [("VALORANT","VALORANT/live/VALORANT.exe"),("League of Legends","League of Legends/LeagueClient.exe"),("Riot Client","Riot Client/RiotClientServices.exe")]:
            if (root/rel).is_file():
                _add(name,str(root/rel),overwrite=True)
    for item in _scan_registry_apps():
        _add(item["name"], item["path"])

    for exe in running_exes:
        if exe not in by_exe and not _is_noise_app(exe, exe, exe):
            _add(exe[:-4], exe, True)

    apps = sorted(by_exe.values(), key=lambda a: (not a["running"], a["name"].lower()))
    icons = _extract_icons([a["path"] for a in apps if os.path.isabs(a["path"])])
    return [
        {
            "name": a["name"],
            "exe": a["exe"],
            "icon": icons.get(a["path"], ""),
            "running": a["running"],
        }
        for a in apps
    ]


def get_running_process_names() -> List[str]:
    try:
        out = subprocess.check_output(
            ["tasklist", "/FO", "CSV", "/NH"],
            creationflags=CREATE_NO_WINDOW,
            stderr=subprocess.DEVNULL,
            text=True,
            errors="replace",
        )
    except Exception:
        return []
    names: Set[str] = set()
    reader = csv.reader(io.StringIO(out))
    for row in reader:
        if not row or (len(row) > 3 and row[3] == "0"):
            continue
        exe = row[0].strip()
        if exe and exe.lower() not in SYSTEM_CRITICAL and exe.lower().endswith(".exe"):
            names.add(exe)
    return sorted(names, key=str.lower)


GAME_GROUPS = {
    "valorant.exe": ("VALORANT.exe", "VALORANT-Win64-Shipping.exe"),
    "robloxplayerbeta.exe": ("RobloxPlayerBeta.exe", "RobloxPlayerLauncher.exe",
                             "RobloxPlayerBeta-Win64-Shipping.exe", "RobloxPlayer.exe"),
}


def enforce_app_block(blocked_apps: List[str]) -> List[str]:
    if not blocked_apps:
        return []
    blocked_map = {
        app.strip().lower(): app.strip()
        for app in blocked_apps
        if app.strip() and app.strip().lower() not in SYSTEM_CRITICAL
    }
    for key, names in GAME_GROUPS.items():
        if key in blocked_map:
            blocked_map.update((name.lower(), name) for name in names)
    if not blocked_map:
        return []

    running = {name.lower(): name for name in get_running_process_names()}
    killed: List[str] = []
    my_pid = str(os.getpid())

    for lower_name, display_name in blocked_map.items():
        if lower_name in running:
            try:
                res = subprocess.run(
                    ["taskkill", "/F", "/IM", running[lower_name], "/FI", f"PID ne {my_pid}", "/FI", "SESSION ne 0"],
                    creationflags=CREATE_NO_WINDOW,
                    capture_output=True,
                    text=True,
                )
                if res.returncode == 0:
                    killed.append(running[lower_name])
            except Exception:
                pass
    return killed

`````

</details>

<details>
<summary>native_host.py</summary>

`````python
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

`````

</details>

<details>
<summary>StudyGuard.spec</summary>

`````python
# -*- mode: python ; coding: utf-8 -*-


a = Analysis(
    ['main.py'],
    pathex=[],
    binaries=[],
    datas=[('ui/' + name, 'ui') for name in ('index.html','styles.css','studio.css','plus.js','world.js','plus.css','app.js','catalog.js','studio.js','ambience.js','wallpaper.js','lens.js','como.png','dusk.svg')] + [('host_bin', 'host_bin')],
    hiddenimports=[],
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=[],
    noarchive=False,
    optimize=0,
)
pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    a.binaries,
    a.datas,
    [],
    name='StudyGuard',
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=True,
    upx_exclude=[],
    runtime_tmpdir=None,
    console=False,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
)

`````

</details>

<details>
<summary>webview_host/StudyGuardHost.csproj</summary>

`````xml
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>WinExe</OutputType>
    <TargetFramework>net10.0-windows</TargetFramework>
    <UseWindowsForms>true</UseWindowsForms>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
    <AssemblyName>StudyGuardHost</AssemblyName>
  </PropertyGroup>
  <ItemGroup>
    <Reference Include="Microsoft.Web.WebView2.Core">
      <HintPath>..\.venv\Lib\site-packages\webview\lib\Microsoft.Web.WebView2.Core.dll</HintPath>
    </Reference>
    <Reference Include="Microsoft.Web.WebView2.WinForms">
      <HintPath>..\.venv\Lib\site-packages\webview\lib\Microsoft.Web.WebView2.WinForms.dll</HintPath>
    </Reference>
    <None Include="..\.venv\Lib\site-packages\webview\lib\runtimes\win-x64\native\WebView2Loader.dll">
      <CopyToOutputDirectory>PreserveNewest</CopyToOutputDirectory>
      <Link>WebView2Loader.dll</Link>
    </None>
  </ItemGroup>
</Project>

`````

</details>

<details>
<summary>webview_host/Program.cs</summary>

`````csharp
using System;
using System.Drawing;
using System.IO;
using System.Net.Http;
using System.Text.Json;
using System.Runtime.InteropServices;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace StudyGuardHost;

partial class MainWindow : Form
{
    [DllImport("user32.dll", CharSet=CharSet.Unicode)]
    static extern uint RegisterWindowMessage(string name);
    readonly uint restore = RegisterWindowMessage("StudyGuard.Restore");
    protected override void WndProc(ref Message m)
    {
        if (m.Msg == restore) { Show(); WindowState=FormWindowState.Normal; Activate(); }
        if(m.Msg==0x312)Shortcut?.Invoke(m.WParam.ToInt32());
        base.WndProc(ref m);
    }
}

class MiniWindow : Form
{
    protected override bool ShowWithoutActivation => true;
}

static class Program
{
    [STAThread]
    static void Main(string[] args)
    {
        ApplicationConfiguration.Initialize();
        var url = args.Length > 0 ? args[0] : "http://127.0.0.1:47822/index.html";
        var cacheDir = Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),
            "StudyGuard",
            "webview_cache"
        );
        Directory.CreateDirectory(cacheDir);

        var form = new MainWindow
        {
            Text = "StudyGuard",
            Width = 1120,
            Height = 760,
            MinimumSize = new Size(900, 640),
            BackColor = Color.FromArgb(20, 23, 28),
            StartPosition = FormStartPosition.CenterScreen,
        };

        var webView = new WebView2
        {
            Dock = DockStyle.Fill,
            DefaultBackgroundColor = Color.FromArgb(20, 23, 28),
        };
        form.Controls.Add(webView);

        form.Load += async (_, _) =>
        {
            try
            {
                var env = await CoreWebView2Environment.CreateAsync(null, cacheDir);
                await webView.EnsureCoreWebView2Async(env);
                webView.CoreWebView2.Settings.AreDefaultContextMenusEnabled = false;
                webView.CoreWebView2.Settings.AreDevToolsEnabled = false;
                Desktop.Bind(form,webView,url,args.Length>1?args[1]:"");
                webView.Source = new Uri(url);
            }
            catch (Exception ex)
            {
                File.AppendAllText(Path.Combine(cacheDir,"startup.log"),ex.Message+Environment.NewLine);
                Environment.Exit(2);
            }
        };

        using var client = new HttpClient { BaseAddress = new Uri(url), Timeout = TimeSpan.FromSeconds(3) };
        using var menu = new ContextMenuStrip();
        using var tray = new NotifyIcon { Icon = SystemIcons.Application, Text = "StudyGuard", ContextMenuStrip = menu, Visible = true };
        using var mini = new MiniWindow {
            FormBorderStyle=FormBorderStyle.None, StartPosition=FormStartPosition.Manual,
            ShowInTaskbar=false, TopMost=true, BackColor=Color.FromArgb(26,29,41),
            Size=new Size(226,44), Opacity=.95
        };
        using var shape = new System.Drawing.Drawing2D.GraphicsPath();
        shape.AddArc(0,0,44,44,90,180);
        shape.AddArc(182,0,44,44,270,180);
        shape.CloseFigure();
        mini.Region=new Region(shape);
        var clock=new Label {Dock=DockStyle.Fill, TextAlign=ContentAlignment.MiddleCenter,
            ForeColor=Color.White, Font=new Font("Segoe UI",11,FontStyle.Bold), Cursor=Cursors.Hand};
        mini.Controls.Add(clock);
        bool active=false, exiting=false, busy=false, alert=false;
        double lastNotice=DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()/1000d-2;
        void Restore(){
            mini.Hide();
            form.Show();
            if(form.WindowState==FormWindowState.Minimized) form.WindowState=FormWindowState.Normal;
            form.Activate();
        }
        menu.Items.Add("Open StudyGuard",null,(_,_)=>Restore());
        form.SwitchToLite=async ()=>{
            if(exiting)return;
            try{
                using var response=await client.PostAsync("/api/prepare_lite",new StringContent("{}"));
                response.EnsureSuccessStatusCode();
                using var doc=JsonDocument.Parse(await response.Content.ReadAsStreamAsync());
                if(!doc.RootElement.GetProperty("result").GetBoolean()){
                    Restore();
                    MessageBox.Show(form,"Finish your session and silence any alarm before switching.","StudyGuard");
                    return;
                }
                exiting=true;
                Environment.ExitCode=42;
                form.Close();
            }catch(Exception ex) when(ex is HttpRequestException or TaskCanceledException or JsonException){
                MessageBox.Show("Could not switch to Lite. Please try again.");
            }
        };
        menu.Items.Add("Switch to Lite",null,(_,_)=>form.SwitchToLite());
        var toggle=new ToolStripMenuItem("Show mini timer") { Checked=true, CheckOnClick=true };
        menu.Items.Add(toggle);
        form.Shortcut=id=>{Restore();webView.CoreWebView2?.PostWebMessageAsJson(JsonSerializer.Serialize(new{shortcut=id}));};
        var pin=new ToolStripMenuItem("Pin widget on desktop") {CheckOnClick=true};
        menu.Items.Add(pin);
        var monitor=0;
        menu.Items.Add("Widget on next monitor",null,(_,_)=>{monitor++;mini.Hide();});
        bool strict=false;
        var end=menu.Items.Add("End session",null,async (_,_)=>{
            if(strict){Restore();MessageBox.Show("Use Emergency exit in StudyGuard.");return;}
            try { using var response=await client.PostAsync("/api/stop_timer",new StringContent("{}")); Restore(); }
            catch(HttpRequestException){Restore();}
            catch(TaskCanceledException){Restore();}
        });
        menu.Items.Add("Exit StudyGuard",null,async (_,_)=>{
            if(strict){Restore();MessageBox.Show("Use Emergency exit in StudyGuard.");return;}
            if(active && MessageBox.Show("End this session and exit StudyGuard?", "StudyGuard", MessageBoxButtons.YesNo)!=DialogResult.Yes)return;
            if(active){
                try {using var response=await client.PostAsync("/api/stop_timer",new StringContent("{}"));response.EnsureSuccessStatusCode();}
                catch(Exception ex) when(ex is HttpRequestException or TaskCanceledException){Restore();return;}
            }
            exiting=true;
            form.Close();
        });
        tray.DoubleClick+=(_,_)=>Restore();
        tray.BalloonTipClicked+=(_,_)=>Restore();
        clock.Click+=(_,_)=>Restore();
        form.FormClosing+=(_,e)=>{
            if(!exiting && e.CloseReason==CloseReason.UserClosing){
                e.Cancel=true;
                form.Hide();
                tray.ShowBalloonTip(2500,"StudyGuard","Running in the tray. Double-click to return or right-click to exit.",ToolTipIcon.Info);
            }
        };
        using var pulse=new System.Windows.Forms.Timer {Interval=1000};
        pulse.Tick+=async (_,_)=>{
            if(busy)return;
            busy=true;
            try {
                using var response=await client.PostAsync("/api/mini_state",new StringContent("{}"));
                response.EnsureSuccessStatusCode();
                using var doc=JsonDocument.Parse(await response.Content.ReadAsStreamAsync());
                var data=doc.RootElement.GetProperty("result");
                var t=data.GetProperty("timer");
                var previousActive=active;
                active=t.GetProperty("active").GetBoolean();
                if(previousActive!=active && (!form.Visible || form.WindowState==FormWindowState.Minimized))
                    webView.CoreWebView2?.PostWebMessageAsJson("{\"sync\":true}");
                strict=data.GetProperty("strict").GetBoolean();
                end.Enabled=active;
                var now=DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()/1000d;
                var notice=data.GetProperty("notice");
                if(notice.ValueKind==JsonValueKind.Array && notice[0].GetDouble()>lastNotice){
                    lastNotice=notice[0].GetDouble();
                    if(!data.GetProperty("quiet").GetBoolean())tray.ShowBalloonTip(3500,"StudyGuard",notice[1].GetString()??"Focus",ToolTipIcon.Info);
                }
                var ringing=data.GetProperty("alarm").GetBoolean();
                if(ringing && !alert) Restore();
                alert=ringing;
                if(active){
                    bool paused=t.TryGetProperty("pause_at",out var stamp);
                    var point=paused?stamp.GetDouble():now;
                    var secs=t.TryGetProperty("stopwatch",out var sw) && sw.GetBoolean()
                        ? Math.Floor(point-t.GetProperty("start").GetDouble()-t.GetProperty("paused").GetDouble())
                        : Math.Ceiling(t.GetProperty("end_timestamp").GetDouble()-point);
                    var span=TimeSpan.FromSeconds(Math.Max(0,secs));
                    var phase=paused?"Paused":t.TryGetProperty("phase",out var ph)?ph.GetString():"Focus";
                    tray.Text=clock.Text=$"{phase}   /   {(int)span.TotalMinutes:00}:{span.Seconds:00}";
                }else {tray.Text="StudyGuard";clock.Text="StudyGuard   /   "+DateTime.Now.ToString("HH:mm");}
                if(pin.Checked || active && toggle.Checked && (!form.Visible || form.WindowState==FormWindowState.Minimized)){
                    if(!mini.Visible){
                        var screens=Screen.AllScreens;
                        var screen=screens[(Array.IndexOf(screens,Screen.FromControl(form))+monitor)%screens.Length].WorkingArea;
                        mini.Location=new Point(screen.Left+(screen.Width-mini.Width)/2,screen.Top+12);
                        mini.Show();
                    }
                }else mini.Hide();
            }
            catch(Exception ex) when(ex is HttpRequestException or TaskCanceledException or JsonException){mini.Hide();}
            finally {busy=false;}
        };
        pulse.Start();
        Application.Run(form);
        tray.Visible=false;
    }
}

`````

</details>

<details>
<summary>webview_host/Desktop.cs</summary>

`````csharp
using System.Runtime.InteropServices;
using System.Text.Json;
using System.Diagnostics;
using Microsoft.Web.WebView2.WinForms;
using Microsoft.Win32;

namespace StudyGuardHost;
partial class MainWindow {
    [DllImport("user32.dll")] static extern bool RegisterHotKey(IntPtr window,int id,uint modifiers,uint key);
    [DllImport("user32.dll")] static extern bool UnregisterHotKey(IntPtr window,int id);
    public Action<int>? Shortcut;
    public Action? SwitchToLite;
    public void Hotkeys(bool enable){
        foreach(var id in new[]{1,2}){
            UnregisterHotKey(Handle,id);
            if(enable && !RegisterHotKey(Handle,id,0x4003,id==1?0x4Eu:0x4Bu))
                MessageBox.Show("Shortcut already used by another application.");
        }
    }
}
static class Desktop {
    [DllImport("user32.dll")] static extern bool PostMessage(IntPtr window,int message,IntPtr wParam,IntPtr lParam);
    static readonly string file=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),"StudyGuard","workspaces.json");
    static readonly string run=@"Software\Microsoft\Windows\CurrentVersion\Run";
    static void Open(string target)=>Process.Start(new ProcessStartInfo(target){UseShellExecute=true});
    public static void Bind(MainWindow form,WebView2 web,string url,string exe){
        var core=web.CoreWebView2;
        var spaces=new Dictionary<string,List<string>>();
        try{ if(File.Exists(file))spaces=JsonSerializer.Deserialize<Dictionary<string,List<string>>>(File.ReadAllText(file))??new(); }
        catch(Exception){MessageBox.Show("Cannot load saved workspace paths.");}
        core.NavigationStarting+=(_,e)=>{if(e.Uri!=url)e.Cancel=true;};
        core.NewWindowRequested+=(_,e)=>e.Handled=true;
        core.WebMessageReceived+=(_,e)=>{
            if(e.Source!=url)return;
            try{
                using var json=JsonDocument.Parse(e.WebMessageAsJson);
                var data=json.RootElement;
                var subject=data.GetProperty("subject").GetString()??"General";
                var op=data.GetProperty("op").GetString();
                var value=data.GetProperty("value").GetString()??"";
                if(!spaces.TryGetValue(subject,out var list))spaces[subject]=list=new();
                string? resource=null;
                switch(op){
                    case "lite":form.SwitchToLite?.Invoke();return;
                    case "hotkeys":form.Hotkeys(value=="true");break;
                    case "startup":
                        if(!File.Exists(exe)||Path.GetFileName(exe)!="StudyGuard.exe")throw new Exception("Use the installed StudyGuard.exe.");
                        using(var key=Registry.CurrentUser.CreateSubKey(run)){
                            if(value=="true")key.SetValue("StudyGuard","\""+exe+"\"");
                            else key.DeleteValue("StudyGuard",false);
                        }
                        break;
                    case "wall":
                        form.WindowState=FormWindowState.Normal;
                        form.FormBorderStyle=FormBorderStyle.None;
                        form.Bounds=Screen.FromControl(form).Bounds;
                        form.SendToBack();
                        break;
                    case "unwall":
                        form.FormBorderStyle=FormBorderStyle.Sizable;
                        form.Size=new Size(1120,760);
                        break;
                    case "monitor":
                        var screens=Screen.AllScreens;
                        var area=screens[(Array.IndexOf(screens,Screen.FromControl(form))+1)%screens.Length].WorkingArea;
                        form.WindowState=FormWindowState.Normal;
                        form.Location=area.Location;
                        form.WindowState=FormWindowState.Maximized;
                        break;
                    case "quiet":Open("ms-settings:notifications");break;
                    case "previous":case "next":case "play":
                        var player=Process.GetProcessesByName("Spotify").FirstOrDefault(p=>p.MainWindowHandle!=IntPtr.Zero);
                        if(player==null)throw new Exception("Open the Spotify desktop player first.");
                        int command=op=="previous"?12:op=="next"?11:14;
                        PostMessage(player.MainWindowHandle,0x319,player.MainWindowHandle,(IntPtr)(command<<16));
                        break;
                    case "spotify":
                        if(value==""||value=="https://open.spotify.com/")Open("spotify:");
                        else if(Uri.TryCreate(value,UriKind.Absolute,out var spotify)&&spotify.Scheme=="https"&&spotify.Host=="open.spotify.com")Open(spotify.AbsoluteUri);
                        else throw new Exception("Use an open.spotify.com link.");
                        break;
                    case "pdf":
                        using(var pick=new OpenFileDialog {Filter="PDF|*.pdf"}){
                            if(pick.ShowDialog(form)==DialogResult.OK&&Path.GetExtension(pick.FileName).Equals(".pdf",StringComparison.OrdinalIgnoreCase))resource=pick.FileName;
                        }
                        break;
                    case "folder":
                        using(var pick=new FolderBrowserDialog()){
                            if(pick.ShowDialog(form)==DialogResult.OK)resource=pick.SelectedPath;
                        }
                        break;
                    case "link":
                        if(!Uri.TryCreate(value,UriKind.Absolute,out var target)||target.Scheme!="https")throw new Exception("Enter an HTTPS address.");
                        if(MessageBox.Show(form,"Remember this page for "+subject+"?\n"+target.AbsoluteUri,"StudyGuard",MessageBoxButtons.YesNo)==DialogResult.Yes)resource=target.AbsoluteUri;
                        break;
                    case "clear":list.Clear();break;
                    case "open":
                        foreach(var path in list){
                            if(path.StartsWith("https://")||Directory.Exists(path)||(File.Exists(path)&&path.EndsWith(".pdf",StringComparison.OrdinalIgnoreCase)))Open(path);
                        }
                        break;
                }
                if(resource!=null&&!list.Contains(resource)&&list.Count<12)list.Add(resource);
                if(resource!=null||op=="clear")File.WriteAllText(file,JsonSerializer.Serialize(spaces));
                using var startup=Registry.CurrentUser.OpenSubKey(run);
                core.PostWebMessageAsJson(JsonSerializer.Serialize(new{subject,list,startup=startup?.GetValue("StudyGuard")!=null}));
            }catch(Exception ex){MessageBox.Show(form,ex.Message,"StudyGuard");}
        };
    }
}

`````

</details>

<details>
<summary>ui/index.html</summary>

`````html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>StudyGuard</title>
  <link rel="stylesheet" href="styles.css" />
  <link rel="stylesheet" href="studio.css">
<link rel="stylesheet" href="plus.css"></head>
<body>
  <div id="scene" aria-hidden="true"><div id="fireflies"></div></div>
  <div id="workspace">
  <nav class="dock" aria-label="StudyGuard">
    <button class="nav-pill active" data-tab="focus" aria-label="Focus" aria-current="page"><span>Focus</span></button>
    <button class="nav-pill" data-tab="apps" aria-label="App blocker"><span>App blocker</span></button>
    <button class="nav-pill" data-tab="plan" aria-label="Planner"><span>Planner</span></button>
    <button class="nav-pill" data-tab="stats" aria-label="Insights"><span>Insights</span></button>
    <button class="nav-pill" data-tab="mix" aria-label="Soundscapes"><span>Soundscapes</span></button>
    <button class="nav-pill" data-tab="look" aria-label="Appearance"><span>Appearance</span></button>
    <button class="nav-pill" data-tab="firefox" aria-label="Settings"><span>Settings</span></button>
  </nav>
  <span id="statusPill"></span>
  <main>
    <section class="view active" id="view-focus">
      <div class="hero">
        <button id="ringSub" title="Configure the next session">Focus timer</button>
        <div id="countdownText">45:00</div>
        <div class="presets">
          <button class="preset-chip" data-mins="25">25 min</button>
          <button class="preset-chip active" data-mins="45">45 min</button>
          <button class="preset-chip" data-mins="60">60 min</button>
          <button class="preset-chip" data-mins="90">90 min</button>
          <label class="custom"><input aria-label="Custom minutes" type="number" id="minutesInput" min="1" max="480" value="45"> min</label>
        </div>
        <button class="btn-primary" id="startTimerBtn">Start focus</button>
        <div class="sessionActions">
          <button id="stopTimerBtn" hidden>End session</button>
          <button id="extend" hidden>+5 min</button><button id="showClock" hidden>Timer only</button>
        </div>
        <div id="friend" hidden></div><div id="progress"></div>
      </div>
    </section>
    <!-- TAB 3: APP BLOCKER -->
    <section class="view" id="view-apps"><h1>App blocker</h1><details class="extra"><summary>Focus rules &amp; gaming time <span id="wallet"></span></summary>
<div class="pair"><div class="stack-card">
<label class="check"><input id="strict" type="checkbox">Strict mode with emergency exit</label>
<label class="check"><input id="delay" type="checkbox">Allow a 5-minute app pass after 30 seconds</label>
<button id="pass">Request app pass</button>
<label class="check"><input id="studyYT" type="checkbox">Hide YouTube feeds, Shorts and comments</label>
<label class="check"><input id="webQuiet" type="checkbox">Quiet website notifications in Chrome and Edge</label><label>Blocked sites in Balanced, Deep and Exam<input id="deny" placeholder="reddit.com, instagram.com"></label>
<small>Requires the browser extension in Settings. Deep also requires allowed sites and channels. Strict locks list removals and disables passes.</small>
</div><div class="stack-card">
<label>Games to restrict, even outside sessions<input id="games" placeholder="VALORANT.exe, RobloxPlayerBeta.exe"></label>
<button id="chooseGames">Pick game executables</button><input type="file" hidden multiple accept=".exe" id="gameFiles">
<label class="check"><input id="scheduled" type="checkbox">Close games every day between</label>
<div class="pair"><input id="fromTime" aria-label="From" type="time" value="09:00"><input id="untilTime" aria-label="Until" type="time" value="17:00"></div>
<label class="check"><input id="earn" type="checkbox">Require 60 min of study per 15 min of play</label>
<button id="redeem">Spend 15 minutes</button>
<small>Play credit runs continuously once spent. Scheduled restrictions take priority. Keep StudyGuard running.</small>
</div></div><button class="btn-primary" id="saveRules">Save restrictions</button></details>
      <div class="tech-card strip mb-16">
        <label for="profile">Blocklist</label><select id="profile"></select>
        <input type="text" placeholder="New list name" maxlength="32" id="newProfile"><button id="addProfile">Create list</button>
      </div>
      <div class="bento-split">
        <div class="tech-card stack-card">
          <div class="card-head">
            <div>
              <span class="eyebrow">App library</span>
              <h2>Choose apps</h2>
            </div>
            <button class="btn-ghost sm" id="refreshAppsBtn">Refresh</button>
          </div>
          <input type="text" id="appSearchInput" placeholder="Search apps (e.g. Discord, Steam, Chrome)..." />
          <div class="inline-add"><button id="browse">Browse .exe</button><input hidden id="picker" type="file" accept=".exe" multiple><button id="running" aria-pressed="false">Running only</button></div>
          <small id="scan"></small><div class="app-grid" id="runningAppsList"></div>
        </div>

        <div class="tech-card stack-card">
          <div class="card-head">
            <div>
              <span class="eyebrow">During focus</span>
              <h2>Blocked apps <span id="total"></span></h2>
            </div>
            <button class="btn-ghost danger sm" id="closeBlockedNowBtn">Close now</button>
          </div>
          <div class="inline-add">
            <input type="text" id="customExeInput" placeholder="Enter an .exe name or path" />
            <button class="btn-primary sm" id="addCustomExeBtn">Block</button>
          </div>
          <small>Light mode gives reminders. Other modes close these apps during focus. Save work first. Switching lists takes effect immediately.</small>
          <div class="item-list" id="blockedAppsList"></div>
        </div>
      </div>
        <div class="tech-card activity">
          <div class="card-head"><h2>Activity <span id="slackCount"></span></h2><button id="testRingBtn">Test alarm</button></div>
          <div id="slackLogList"></div>
        </div>
    </section>

    <section class="view tool" id="view-plan">
      <h1>Planner</h1><details class="extra"><summary>Study coach &amp; exam timetable <span id="nextTip"></span></summary>
<div class="pair"><div class="stack-card"><h2 id="coachSubject">Subject</h2>
<div class="pair"><label>Confidence (1-5)<input id="confidence" type="number" min="1" max="5"></label><label>Latest score (%)<input type="number" min="0" max="100" id="mark"></label></div>
<button id="assess">Save assessment</button><div id="advice"></div>
<label>Daily availability<input id="available" type="time" value="16:00"></label>
<div class="pair"><label>Until<input id="finishAt" type="time" value="19:00"></label><label>Rest day<select id="offDay"><option value="-1">None</option><option value="0">Sunday</option><option value="1">Monday</option><option value="2">Tuesday</option><option value="3">Wednesday</option><option value="4">Thursday</option><option value="5">Friday</option><option value="6">Saturday</option></select></label></div>
</div><div class="stack-card"><h2>Exam survival</h2><small>Add exams to your agenda first. Preview a week of revision based on deadlines, scores and confidence. Each block includes a 10-minute gap.</small>
<button id="generate">Preview timetable</button><div class="scrollExtra" id="previewPlan"></div><button id="commit" hidden>Add reminders and update daily targets</button></div></div></details>
<details class="extra"><summary>Subject workspace &amp; parked thoughts</summary>
<div class="pair"><div class="stack-card"><h2 id="workTitle"></h2><div id="paths"></div>
<div class="strip"><button data-native="pdf">Add PDF</button><button data-native="folder">Folder</button><button id="addLink">Website</button></div>
<div class="strip"><button data-native="open">Open all</button><button data-native="clear">Forget paths</button></div>
<label class="check"><input type="checkbox" id="restoreWork">Open these resources at session start</label>
</div><div class="stack-card"><h2>Distraction parking</h2><small>Ctrl + N saves a thought without interrupting the timer.</small><button id="thought">New thought</button><div id="thoughts"></div></div></div></details>
<details class="extra"><summary>Focus rooms &amp; private challenges</summary><div class="pair"><div class="stack-card">
<h2>Shared start</h2><small>Pick a date and duration below in Add to calendar and Next session. Share this code privately. Each person joins before the start with their own settings. No account required.</small>
<button id="makeRoom">Create invitation</button><input id="invite" placeholder="Paste room code"><button id="join">Join timed session</button>
</div><div class="stack-card"><h2>Weekly challenge</h2><label>Target minutes<input type="number" min="1" max="10080" id="challengeGoal" value="300"></label>
<button id="makeChallenge">Create or share progress</button><input id="inviteGoal" placeholder="Paste challenge code"><button id="compare">Compare progress</button><div id="versus"></div></div></div></details>
      <div class="bento-split">
        <form class="tech-card stack-card" id="preferences">
          <div class="card-head"><h2>Next session</h2><button class="btn-primary">Use on Focus</button></div>
          <label>Intention<input id="intent" maxlength="160" placeholder="What will you finish?"></label><label>Subject<select id="subject"></select></label>
          <div class="pair"><label>Mode<select id="mode"><option>Light</option><option>Balanced</option><option selected>Deep</option><option>Exam</option></select></label>
          <label>Clock<select id="clockType"><option>Countdown</option><option>Stopwatch</option></select></label></div>
          <small id="modeHint"></small>
          <div class="pair"><label id="durationLabel">Minutes<input id="duration" type="number" min="1" max="480" value="45" required></label>
          <label id="idleLabel">Idle pause<select id="idle"><option value="0">Off</option><option value="5">After 5 min</option><option value="10">After 10 min</option><option value="20">After 20 min</option></select></label></div>
          <div id="cycles" class="pair trio">
            <label>Rounds<input type="number" id="rounds" min="1" max="12" value="1" required></label>
            <label>Break (min)<input type="number" id="rest" min="1" max="60" value="5" required></label>
            <label>Every fourth<input type="number" id="long" min="1" max="90" value="15" required></label>
          </div>
          <div class="pair" id="examFields" hidden>
            <label>Paper<input id="paper" maxlength="70" placeholder="9702/42"></label>
            <label>Reading (min)<input type="number" id="reading" min="0" max="60" value="5" required></label>
          </div>
          <small id="planHint"></small>
        </form>
        <div class="stack-card">
          <form class="tech-card stack-card" id="schedule">
            <h2>Add to calendar</h2>
            <div class="pair"><label>Event<select id="kind"><option>Session</option><option>Exam</option><option>Revision</option></select></label>
            <label>Local time<input id="when" type="datetime-local" required></label></div>
            <input id="planName" maxlength="70" placeholder="Name your study block" aria-label="Event name">
            <label class="check" id="automatic"><input id="auto" type="checkbox">Start automatically, using the active blocklist</label>
            <label class="check" id="spaced" hidden><input id="repeat" type="checkbox">Also review after 1, 3 and 7 days</label>
            <small>Uses the subject and options on the left. Keep StudyGuard open or in the tray. Automatic sessions may close listed apps.</small>
            <button>Add event</button>
          </form>
          <div class="tech-card"><h2>Agenda</h2><div id="agenda"></div></div>
        </div>
      </div>
    </section>
    <section class="view tool" id="view-stats"><h1>Insights</h1><details class="extra"><summary>Ghost mode &amp; daily budget <span id="pace"></span></summary>
<div id="budget"></div><div id="ghost"></div><small id="restTip"></small></details>
<details class="extra"><summary>Time machine &amp; monthly Wrapped</summary>
<div class="pair"><div class="stack-card"><label>Explore a day<input type="date" id="past"></label><div id="byDay"></div></div><div class="stack-card"><label>StudyGuard Wrapped<input type="month" id="month"></label><div id="wrapped"></div></div></div></details>
      <div class="bento-split">
        <div class="tech-card stack-card"><div class="card-head"><h2>Today</h2><span id="streak"></span></div><div id="today"></div><div id="week"></div><small id="weekText"></small></div>
        <div class="tech-card stack-card"><div class="card-head"><h2>Focus garden</h2><span id="xp"></span></div>
        <div id="garden"></div><div id="awards"></div><small id="challenge"></small></div>
        <div class="tech-card stack-card"><h2>Daily targets</h2>
        <div class="strip"><select id="goalSubject" aria-label="Subject"></select><input id="goal" type="number" min="1" max="1440" value="60" aria-label="Daily minutes"><button id="setGoal">Set minutes</button></div><div id="distribution"></div></div>
        <div class="tech-card stack-card"><h2>Patterns</h2><div id="heat"></div><small>Last 84 days, oldest first. Hover a day for details.</small><div id="patterns"></div><div id="interruptions"></div></div>
      </div>
      <div class="tech-card activity"><h2>Recent sessions</h2><div id="history"></div></div>
    </section>
    <section class="view tool" id="view-mix"><h1>Soundscapes</h1><details class="extra"><summary>Local music &amp; Spotify</summary><div class="pair"><div class="stack-card">
<button id="localSong">Choose local audio</button><input id="songFile" type="file" hidden accept="audio/*"><audio id="song" controls loop></audio>
<label class="check"><input id="fade" type="checkbox">Fade local audio and mix at session end</label>
</div><div class="stack-card"><label>Spotify album, playlist or track<input id="spotifyLink" placeholder="https://open.spotify.com/..."></label><button id="goSpotify">Open Spotify</button><small><button data-native="previous">Previous</button><button data-native="play">Play / pause</button><button data-native="next">Next</button> Controls require Spotify desktop. Plays separately. Remove Spotify from your active blocklist before use.</small></div></div></details>
      <div class="tech-card strip mb-16"><button class="btn-primary" id="sound">Play mix</button><label for="master">Master</label><input type="range" id="master" value="25"><button id="resetMix">Reset</button></div>
      <div class="bento-split" id="tracks"></div>
    </section>
    <section class="view tool" id="view-look"><h1>Appearance</h1><details class="extra"><summary>Living wallpapers &amp; rewards <span id="growth"></span></summary>
<div class="pair"><div class="stack-card"><label>Environment<select id="world"><option value="">Use wallpaper above</option><option>Forest</option><option>Kyoto</option><option>Rainy cafe</option><option>Orbit</option><option>Bedroom</option><option>OLED</option><option>Alpine dusk</option></select></label>
<div id="miniScene"></div><small id="rewards"></small><button id="desktopMode">Wallpaper mode</button><small>Fills the display behind your windows. Escape restores controls.</small>
</div><div class="stack-card">
<label class="check"><input id="adapt" type="checkbox">Match glass colour to wallpaper</label>
<label class="check"><input id="cycle" type="checkbox">Day and night lighting</label>
<label class="check"><input id="ripple" type="checkbox">Water ripples</label>
<label class="check"><input id="rotate" type="checkbox">Rotate playlist after each session</label>
<button id="addPlaylist">Choose wallpaper playlist</button><input type="file" hidden multiple id="playlist" accept=".jpg,.jpeg,.webp,.mp4,.webm,.png,.gif"><small id="playlistSize"></small>
<label>Immersive clock size<input id="clockSize" type="range" min="30" max="105" value="100"></label><button id="centerClock">Centre timer</button><small>Drag the clock during focus. Click to return.</small>
</div></div></details>
      <div class="tech-card mb-16 wallpaper">
        <div><h2>App wallpaper</h2><small id="wallName">Animated sunset</small><small>MP4, WebM, GIF, WebP, JPG or PNG from your computer</small></div>
        <input id="mediaFile" type="file" hidden accept=".mp4,.webm,.gif,.webp,.jpg,.jpeg,.png">
        <button id="motion" aria-label="Pause animation"></button>
        <button class="btn-primary" id="chooseMedia">Choose file</button>
        <button id="resetMedia">Restore default</button>
          <div class="landscapes">
            <button data-scene="lake" aria-label="Lake Como"><span>Como</span></button>
            <button data-scene="sunset" aria-label="Sunset"><span>Sunset</span></button>
            <button data-scene="local" aria-label="My wallpaper"><span>My file</span></button>
          </div>
      </div>
      <div class="tech-card mb-16 dim"><label for="shade">Wallpaper dimming</label><input type="range" id="shade" min="0" max="80" value="10"><output id="shadeValue"></output></div>
      <div class="tech-card stack-card">
        <div class="pair"><label>Clock style<select id="font"><option>Modern</option><option>Digital</option><option>Serif</option><option>Light</option></select></label>
        <label>Atmosphere<select id="weather"><option>Fireflies</option><option>Rain</option><option>Snow</option><option>Clouds</option><option>Off</option></select></label></div>
        <div class="pair">
          <label class="check"><input type="checkbox" id="cinema">Dim during focus</label>
          <label class="check"><input type="checkbox" id="glow">Breathing timer glow</label>
          <label class="check"><input type="checkbox" id="companion">Show garden companion</label>
          <label class="check"><input type="checkbox" id="eco">Low power mode</label>
        </div>
      </div>
    </section>

    <section class="view" id="view-firefox"><h1>Settings</h1><details class="extra"><summary>Windows, shortcuts &amp; portable settings</summary><div class="pair">
<div class="stack-card"><label class="check"><input id="startup" type="checkbox">Launch at Windows sign-in</label>
<label class="check"><input id="keys" type="checkbox">Global Ctrl + Alt + K / N for commands / thoughts</label>
<label class="check"><input id="quiet" type="checkbox">Silence StudyGuard tray and phone alerts during focus</label>
<button data-native="quiet">Windows notification settings</button><small>Turn on Do not disturb there. Alarm volume stays independent.</small>
</div><div class="stack-card"><button data-native="monitor">Move to next display</button><button id="commands">Commands (Ctrl + K)</button>
<button id="exportSettings">Export preferences</button><button id="importSettings">Import preferences</button><input hidden type="file" id="prefFile" accept=".json">
<small>Includes appearance, mix, targets and timer preferences. Excludes media, history, private paths, restrictions and startup.</small>
</div></div></details>
      <div class="tech-card mb-16 stack-card"><div class="card-head"><h2>StudyGuard Lite</h2><button data-native="lite">Switch to Lite</button></div><small>Opens the lightweight timer and saves Lite as your default. Blocking and schedules are off in Lite.</small></div>
      <div class="tech-card mb-16"><h2>Background sessions</h2><p>Closing the window moves StudyGuard to the tray. Click the mini timer to return. Right-click the tray icon to end a session or quit.</p></div>
      <div class="tech-card mb-16 dim">
        <label for="alarmVolume">Alarm volume</label>
        <input type="range" id="alarmVolume" min="0" max="100" value="100" />
        <output for="alarmVolume" id="alarmVolumeValue">100%</output>
        <button id="previewAlarm">Preview</button>
      </div>
      <div class="bento-split mb-16">
        <div class="tech-card stack-card">
          <div class="card-head">
            <div>
              <span class="eyebrow">Firefox / Chrome / Edge</span>
              <h2>Allowed Websites</h2>
            </div>
          </div>
          <div class="inline-add">
            <input type="text" id="allowedWebInput" placeholder="e.g. khanacademy.org" />
            <button class="btn-primary sm" id="addWebBtn">Allow</button>
          </div>
          <div class="item-list" id="allowedWebList"></div>
        </div>

        <div class="tech-card stack-card">
          <div class="card-head">
            <div>
              <span class="eyebrow">YOUTUBE FILTER</span>
              <h2>Allowed Channels</h2>
            </div>
          </div>
          <div class="inline-add">
            <input type="text" id="allowedYtInput" placeholder="e.g. @3blue1brown or channel name" />
            <button class="btn-primary sm" id="addYtBtn">Allow</button>
          </div>
          <div class="item-list" id="allowedYtList"></div>
        </div>
      </div>

      <div class="tech-card settings-card">
        <div class="settings-grid">
          <div>
            <label>ntfy.sh Phone Ring Topic (Optional)</label>
            <input type="text" id="ntfyTopicInput" placeholder="e.g. studyguard-myphone-991" />
          </div>
        </div>
        <div class="settings-actions">
          <button class="btn-primary sm" id="saveKeysBtn">Save settings</button>
          <button class="btn-ghost sm" hidden id="registerFirefoxBtn">Register legacy Firefox host</button>
          <span class="hint-text">Firefox: about:debugging / This Firefox / Load Temporary Add-on / StudyGuard/extension/manifest.json. Chrome or Edge: Extensions / Developer mode / Load unpacked / StudyGuard/chromium.</span>
        </div>
      </div>
    </section>
  </main>
  </div>
  <dialog id="palette"><form method="dialog" class="stack-card"><h2 id="question"></h2><input id="answer" maxlength="250" autocomplete="off"><div id="suggestions"></div><div class="strip"><button value="ok" class="btn-primary" id="submitAnswer">Save</button><button value="cancel">Cancel</button></div></form></dialog>
  <div id="immersive" hidden>
    <button id="focusClock" aria-label="Return to controls without ending focus"></button>
  </div>

  <!-- ALARM OVERLAY -->
  <div class="alarm-overlay hidden" id="alarmOverlay">
    <div class="alarm-modal">
      <span class="eyebrow danger-text">Focus reminder</span>
      <h2>Get Back to Studying</h2>
      <p id="alarmReasonText">Blocked app or website opened during active focus session.</p>
      <div class="dim">
        <label for="ringVolume">Alarm volume</label>
        <input type="range" id="ringVolume" min="0" max="100" value="100" />
        <output for="ringVolume" id="ringVolumeValue">100%</output>
        
      </div>
      <button class="btn-primary danger-btn" id="silenceAlarmBtn">
        <span>Silence Alarm &amp; Resume</span>
        <span class="btn-icon">✓</span>
      </button>
    </div>
  </div>

  <div class="toast-container" id="toastContainer"></div>
  <script src="catalog.js"></script><script src="app.js"></script>
  <script src="wallpaper.js"></script>
  <script src="studio.js"></script>
  <script src="ambience.js"></script>
  <script src="plus.js"></script><script src="world.js"></script><script src="lens.js"></script>
</body>
</html>

`````

</details>

<details>
<summary>ui/styles.css</summary>

`````css
*{box-sizing:border-box}
:root{
  --ink:#172237;--muted:#eff2ff;--frost:#10192c70;
  --rim:inset 0 .5px 1px #ffffff5e,inset .5px 0 2px #fff4,inset -.5px -.5px 2px #c2e4ff3b,inset 0 -3px 8px #e4f1ff30,0 12px 28px #06132638,0 2px 5px #11172c2e;
  --glass:linear-gradient(148deg,#fff3 0%,#ffffff06 36%,#d6e6ff0a 64%,#ebf7ff27);
  --blur:blur(5px) saturate(145%);
  font:15px/1.44 "Segoe UI",sans-serif;color:var(--ink);background:#617e96
}
body{margin:0;isolation:isolate;min-height:100dvh;padding:clamp(16px,3vh,36px) clamp(20px,3vw,70px)}
[hidden],.hidden,.view:not(.active){display:none!important}
#scene,#scene img,#scene video,#scene canvas,#fireflies,#scene:after{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
#scene{position:fixed;z-index:-1;overflow:hidden;background:url(como.png) center/cover}
#scene[data-scene=sunset]{background-image:url(dusk.svg);background-size:cover; background-position:78% center}
#scene[data-scene=local]{background:#425873}
#scene:after{content:"";background:linear-gradient(90deg,#0b263846,transparent 70%),linear-gradient(0deg,#0b1b342e,transparent 60%),rgba(7,15,31,var(--shade,.1))}
#fireflies{background:radial-gradient(circle at 74% 36%,#ffe4ac45,transparent 33%);animation:glow 8s ease-in-out infinite alternate}
#fireflies i{position:absolute;width:3px;height:3px;background:#ffefcd;border-radius:50%;box-shadow:0 0 8px 2px #fff9c197;animation:fly 12s ease-in-out infinite}
.still #fireflies,.still #fireflies i{animation-play-state:paused}
button,input,select,textarea{font:inherit;color:inherit;min-width:0;border:none;border-radius:17px;padding:11px 15px;background:#ffffff21}
button,nav,#statusPill,.presets,.custom,.card-head,.inline-add,.list-row,.wallpaper,.dim,.settings-actions,.landscapes{display:flex;align-items:center;gap:10px}
button{font-size:14px;font-weight:600;cursor:pointer;justify-content:center;transition:background .2s,box-shadow .2s,transform .2s;white-space:nowrap;box-shadow:inset 0 1px 1px #ffffff96,0 2px 5px #22314c0f}
button:hover:enabled{background-color:#ffffff45;transform:translateY(-2px);box-shadow:0 6px 16px #13244221,inset 0 1px white}
button:active:enabled{transform:scale(.97)}
button:disabled{cursor:default}
:focus-visible{outline:3px solid #447de3;outline-offset:3px}
button svg{flex:none}
main{max-width:1430px;margin:auto}
.dock,.tech-card,.alarm-modal,.presets,.toast{background:var(--glass);box-shadow:var(--rim);backdrop-filter:var(--blur);border:1px solid #ffffff35}
nav button{border-radius:30px;background:none;box-shadow:none;gap:8px;padding:11px 16px}
nav button.active,.preset-chip.active,[aria-pressed=true]{background:linear-gradient(165deg,#ffffff56,#ffffff22);box-shadow:inset 0 1px 2px #fffd,inset 0 -1px 2px #fff8,0 2px 10px #11264138}
#statusPill:before{content:"";width:8px;height:8px;border-radius:50%;background:#8bfac7;box-shadow:0 0 0 4px #20825824}
#statusPill.active:before{background:#b1dbff}
.view.active{display:block}
/* Keep the glass stationary and fully composited from the first frame. */
.view.active>h1{animation:arrive .22s cubic-bezier(.2,.75,.3,1)}
@keyframes arrive{from{transform:translateY(6px)}to{transform:none}}
.hero:before{content:"";position:absolute;inset:-15% -24%;background:radial-gradient(ellipse closest-side,#10253e4f,transparent);z-index:-1;pointer-events:none}
.eyebrow{font-weight:650;letter-spacing:1.7px;text-transform:uppercase;font-size:11px;color:var(--muted)}
#ringSub{color:white;font-size:16px;letter-spacing:0;font-weight:500;text-transform:none;text-shadow:0 1px 9px #1221369c}
#countdownText{font-size:clamp(82px,15vh,165px);line-height:1.08;font-weight:500;letter-spacing:-.012em;font-variant-numeric:tabular-nums;margin:0 0 21px -.045em;text-shadow:0 3px 20px #0b1a332e}
.presets{color:white;gap:3px;border-radius:28px;padding:5px;background-color:#15274152;width:fit-content;backdrop-filter:blur(14px)}
.preset-chip,.custom{font-size:13px;font-weight:550;border-radius:22px;background:transparent;box-shadow:none;height:35px;padding:0 14px;text-shadow:0 1px 5px #05193675}
.preset-chip.active,.preset-chip:hover:enabled,.custom:focus-within{background:#ffffff38;color:white;text-shadow:0 1px 6px #0006}
.custom{gap:2px;padding:0 10px;cursor:text}
.custom:before{content:"✎";font-size:17px}
#minutesInput{border:0;box-shadow:none;width:28px;outline:none;background:transparent;text-align:center;font:inherit;padding:0;color:inherit}
#minutesInput::-webkit-inner-spin-button{display:none}
.btn-primary,#stopTimerBtn{background:linear-gradient(160deg,#293249,#0b101f 70%,#393b63);color:white;box-shadow:inset 0 1px 2px #ffffff85,inset 0 -2px 5px #8792ff45,0 5px 15px #101a3733}
.btn-primary:hover:enabled,#stopTimerBtn:hover{background:#263655;color:white}
#startTimerBtn,#stopTimerBtn{margin-top:20px;min-width:186px;font-size:16px;padding:14px 27px;border-radius:16px}
#progress{height:4px;border-radius:4px;background:white;position:absolute;bottom:11px;transition:width 1s linear;max-width:96%}
.bento-split,.settings-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.tech-card,.alarm-modal{border-radius:32px;background-color:var(--frost);padding:23px;min-width:0}
.card-head,.list-row{justify-content:space-between}
h1,h2,p{margin:0}
h1{color:white;font-size:clamp(32px,4vw,50px);font-weight:500;letter-spacing:-.055em;margin:27px 0 20px;text-shadow:0 2px 12px #0d213554}
h2{font-weight:600;font-size:21px;letter-spacing:-.7px}
h2 span{font-size:13px;font-weight:500;vertical-align:middle;margin-left:4px;background:#16273c42;border-radius:30px;padding:3px 8px}
.card-head button,.list-row button{font-size:13px;padding:8px 12px;border-radius:25px}
#slackLogList,.landscapes{background:#10193124;border-radius:22px;padding:8px 16px;height:clamp(135px,21vh,215px);box-shadow:inset 0 1px 4px #090f2022,0 1px 0 #ffffff24}
#slackLogList,.item-list,.app-grid{overflow:auto;scrollbar-width:thin;scrollbar-color:#39465d50 transparent}
.list-row{padding:10px 0;border-bottom:1px solid #ffffff26;font-weight:500;gap:10px}
.list-row:last-child{border:0}
.list-row>div,.list-row>span:first-child:not(.app-icon){min-width:0;flex:1;overflow-wrap:anywhere}
.app-icon{display:grid;place-items:center;width:32px;height:32px;object-fit:contain;border-radius:10px}
span.app-icon{background:#dce6f3;color:#2f4162}
small,.hint-text,.log-time{display:block;font-size:13px;color:var(--muted);font-weight:400}
.list-row button:disabled{background:none;box-shadow:none;color:var(--muted);font-weight:400;font-size:12px;padding:4px}
.empty-state{display:grid;align-content:center;justify-items:center;gap:3px;height:100%;min-height:94px;text-align:center;font-size:13px;color:var(--muted)}
.empty-state b{font-size:15px;color:white}
.empty-state svg{width:30px;height:30px;margin-bottom:5px;color:#fff}
.log-entry{padding:10px 0;border-bottom:1px solid #ffffff26;overflow-wrap:anywhere}
.landscapes{gap:7px;padding:12px}
.landscapes button{flex:1;height:100%;padding:6px;align-items:end;border-radius:16px;position:relative;background:#dce4f1 center/cover;color:white;box-shadow:inset 0 -40px 32px -18px #13213a99}
.landscapes [data-scene=lake]{background-image:url(como.png);background-position:76% center}
.landscapes [data-scene=sunset]{background-image:url(dusk.svg);background-position:70% center}
.landscapes [data-scene=local]{background:#ffffff12;color:white;border:1px dashed #ffffff7a;box-shadow:none}
.landscapes button[aria-pressed=true]{outline:1px solid #fff;outline-offset:1px}
.landscapes button[aria-pressed=true]:after{content:"✓";position:absolute;right:6px;top:6px;background:white;color:var(--ink);height:20px;width:20px;border-radius:50%;font-size:13px}
.landscapes [data-scene=local]:before{content:"+";font:300 28px "Segoe UI";position:absolute;top:43%;transform:translateY(-50%)}
.landscapes button span{font-size:12px;font-weight:600}
.landscapes button:hover:enabled{background-color:#ffffff28;box-shadow:inset 0 -40px 32px -18px #13213a99}
.stack-card{display:flex;flex-direction:column;gap:14px}
input,textarea,select{width:100%;box-shadow:inset 0 2px 4px #0c142930,0 1px #ffffff54}
input::placeholder{color:#eef1f6}
.item-list,.app-grid{max-height:calc(100vh - 446px);min-height:180px}
#view-firefox .item-list{max-height:26vh;min-height:75px}
.mb-16,.settings-grid{margin-bottom:16px}
.settings-grid input{margin-top:8px}
.settings-actions,.wallpaper{flex-wrap:wrap}
.wallpaper>div{flex:1;min-width:210px;overflow-wrap:anywhere}
.dim{padding:14px 23px;gap:18px;font-weight:500}
.dim input{flex:1;padding:0;accent-color:#fff;box-shadow:none;cursor:pointer}
.dim output{min-width:40px;text-align:right}
.alarm-overlay,.toast-container{position:fixed;inset:0;display:grid;place-items:center;z-index:5;background:#15203965;backdrop-filter:blur(12px)}
.alarm-modal{display:grid;gap:16px;max-width:450px}
.danger-text{color:#993a32}
.toast-container{pointer-events:none;inset:auto 0 24px;background:none;backdrop-filter:none;gap:6px}
.toast{border-radius:22px;padding:13px 22px;background-color:#ffffffe8}
@media(max-width:1000px){
  body{padding:16px 2%}.dock{gap:14px}nav button{padding:10px}
  .card-head button{padding:7px 9px}
  .tech-card{padding:17px}.landscapes{padding:9px}
}
@media(max-width:830px){
  .presets,.inline-add{flex-wrap:wrap}.dock{padding:8px 13px;min-height:48px}.dock{border-radius:26px}
  .settings-grid,.bento-split{grid-template-columns:1fr}.hero{max-width:100%}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@keyframes glow{from{opacity:.42}to{opacity:1}}
@keyframes fly{0%,100%{transform:translate(0,60px);opacity:0}35%{opacity:.95}65%{transform:translate(32px,-25px);opacity:.4}95%{transform:translate(8px,-70px);opacity:0}}

@media (pointer:fine) and (prefers-reduced-motion:no-preference){
  .tech-card,.dock,.presets{background-image:radial-gradient(260px 145px at var(--x,-300px) var(--y,-200px),#ffffff24,transparent),var(--glass)}
}
@media(max-height:650px){.hero{padding:20px 1.7%}#countdownText{font-size:80px;margin-bottom:12px}#startTimerBtn,#stopTimerBtn{margin-top:13px}}

.dock,.tech-card,.presets,.alarm-modal{
  position:relative;color:white;text-shadow:0 1px 4px #0e142f55;
  backdrop-filter:blur(var(--softness,3px)) saturate(145%) var(--lens,blur(1px));
  border:1px solid #ffffff1c;
}
.tech-card,.alarm-modal{--softness:10px}
.tech-card,.presets,.alarm-modal{
  backdrop-filter:blur(var(--softness,4px)) saturate(145%);
}
.dock:after,.tech-card:after,.presets:after,.alarm-modal:after{
  content:"";position:absolute;inset:-1px;pointer-events:none;border-radius:inherit;padding:.85px;
  background:linear-gradient(145deg,#fff 2%,#fff3 21%,#ffffff12 33%,#fff9 52%,#fff1 76%,#fffc 98%);
  mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;
}
.list-row button:enabled,.tech-card .btn-ghost{border:1px solid #ffffff19;box-shadow:inset 0 1px 2px #ffffff40,0 2px 5px #14273e16}
#slackLogList,.landscapes{background:#09162c45}
.tech-card input:not([type=range]){background:#0b142936}
.danger-text{color:#ffd1bb}
#startTimerBtn,#stopTimerBtn{background:linear-gradient(145deg,#ffffff2b,#ffffff03 63%,#ffffff25),#10182c77;backdrop-filter:blur(8px);border:1px solid #ffffff35;box-shadow:var(--rim);border-radius:36px}
#startTimerBtn:hover,#stopTimerBtn:hover{background-color:#10182ca6}
.preset-chip.active,nav button.active{border:1px solid #ffffff35}
.preset-chip,nav button{border:1px solid transparent}

.alarm-modal .dim{padding:6px 0;gap:10px}
.dim input[type=range]{min-width:90px}
#previewAlarm:disabled{opacity:.55}

.sessionActions{display:flex;align-items:baseline;gap:12px}
#showClock{border-radius:30px}
#immersive{position:fixed;inset:0;z-index:3;display:grid;place-items:center;
  background:radial-gradient(ellipse at center,#07132b58,transparent 68%)}
#focusClock,#focusClock:hover:enabled,#focusClock:active:enabled{
  padding:0;background:transparent;color:white;border:none;box-shadow:none;transform:none;
  font-size:min(19vw,29vh);font-weight:500;line-height:1.2;letter-spacing:-.055em;
  font-variant-numeric:tabular-nums;text-shadow:0 3px 30px #08102f59,0 1px 6px #09112833;
}
#focusClock:focus{outline:none}
body.timerOnly{overflow:hidden}
.timerOnly #workspace,.timerOnly .toast-container{visibility:hidden}
@property --wave-radius{syntax:"<length>";inherits:true;initial-value:0px}
@media(prefers-reduced-motion:no-preference){
  .timerOnly{animation:expandFocus .85s cubic-bezier(.36,.02,.2,1) forwards}
  .timerOnly #workspace{
    animation:holdDashboard .85s step-end;
    mask-image:radial-gradient(circle at var(--origin),transparent var(--wave-radius),black calc(var(--wave-radius) + 1px));
    mask-position:var(--mask-offset);
    mask-size:100vw 100vh;mask-repeat:no-repeat
  }
  .timerOnly #immersive{animation:revealClock .85s cubic-bezier(.36,.02,.2,1)}
  .timerOnly #immersive:after{content:"";position:absolute;inset:0;pointer-events:none;
    background:radial-gradient(circle at var(--origin),transparent calc(var(--wave-radius) - 76px),#ffffff18 calc(var(--wave-radius) - 12px),#ffffff96 var(--wave-radius),transparent calc(var(--wave-radius) + 1px));
    animation:waveLight .85s forwards}
  .timerOnly #focusClock{animation:clockIn .55s .19s cubic-bezier(.2,.7,.25,1) backwards}
}
@keyframes expandFocus{to{--wave-radius:var(--reach)}}
@keyframes holdDashboard{from{visibility:visible}to{visibility:hidden}}
@keyframes revealClock{from{clip-path:circle(0 at var(--origin))}to{clip-path:circle(var(--reach) at var(--origin))}}
@keyframes waveLight{0%,70%{opacity:1}100%{opacity:0}}
@keyframes clockIn{from{opacity:0;scale:.87}to{opacity:1;scale:1}}
nav.dock{
  position:fixed;left:clamp(14px,2vw,30px);top:50%;transform:translateY(-50%);
  z-index:2;display:flex;flex-direction:column;flex-wrap:nowrap;
  gap:9px;padding:8px;border-radius:36px;background-color:#0a15294d
}
.dock .nav-pill{position:relative;width:48px;height:48px;padding:0;border-radius:50%}
.nav-pill svg{width:23px;height:23px}
.nav-pill span{
  position:absolute;left:calc(100% + 17px);opacity:0;pointer-events:none;
  background:#10192de6;color:white;border-radius:12px;padding:7px 12px;
  transition:opacity .16s,translate .16s;translate:-5px 0;font-size:13px
}
.nav-pill:is(:hover,:focus-visible) span{opacity:1;translate:0 0}
#statusPill{display:none}
body:not(:has(#view-focus.active)) #statusPill.active{
  display:flex;position:absolute;right:4vw;top:42px;font-weight:600;color:white;
  background:#0a152970;border-radius:22px;padding:9px 16px
}
#workspace:has(#view-focus.active){position:fixed;inset:0}
#view-focus.active{
  display:grid;position:fixed;inset:0;place-items:center;
}
.hero{display:flex;align-items:center;flex-direction:column;position:relative;isolation:isolate;color:white;padding:28px 0}
.hero:before{inset:-25% -30%;background:radial-gradient(ellipse closest-side,#09152d80,transparent)}
#ringSub{font-weight:550;letter-spacing:.06em;font-size:17px}
#countdownText{font-size:min(16vw,23vh);letter-spacing:-.035em;margin:3px 0 28px;line-height:1.06}
#startTimerBtn,#stopTimerBtn{margin-top:25px;min-width:195px}
#progress{left:0}
#view-apps,#view-firefox{margin-left:90px;padding-top:1px}
h1{margin-top:6px}
.activity{margin-top:18px}
.activity #slackLogList{margin-top:14px}
.wallpaper .landscapes{flex:1 0 100%;height:110px;padding:0;background:none;box-shadow:none;gap:12px}
#motion{border-radius:50%;padding:11px}
@media(max-width:970px){
  #view-apps,#view-firefox{margin-left:80px}
  .dock .nav-pill{width:42px;height:42px}
  #view-apps .card-head{flex-wrap:wrap}
}
@media(max-width:650px){
  #workspace:has(#view-focus.active){position:fixed;inset:0}
#view-focus.active{left:74px}
  .hero{width:100%}
  .presets{max-width:95%;justify-content:center}
  #countdownText{font-size:15vw}
  .sessionActions,.dim{flex-wrap:wrap;justify-content:center}
}

`````

</details>

<details>
<summary>ui/studio.css</summary>

`````css
.tool{margin-left:90px;padding-top:1px}
.tool .bento-split{align-items:start}
.tool .stack-card{display:flex;flex-direction:column;gap:17px;min-width:0}
.strip,.pair,.check{display:flex;align-items:center;gap:12px}
.pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.trio{grid-template-columns:repeat(3,minmax(0,1fr))}
.strip :is(select,input){flex:1}
.tool label{font-size:13px;font-weight:600}
.tool label :is(input,select):not([type=checkbox]),#profile{display:block;margin-top:7px;background-color:#10193362;min-width:0;font-size:14px}
input[type=checkbox]{width:17px;height:17px;accent-color:#e0f9d4;box-shadow:none}
input[type=range]{cursor:pointer;accent-color:white;padding:0;box-shadow:none}
option{background:#233043;color:white}
.tool .tech-card{--softness:14px;background-color:#12193085}
.tool .list-row{font-size:14px;overflow-wrap:anywhere}
.tool .list-row b{font-weight:600;white-space:nowrap}
.tool h2{font-size:22px}
#ringSub{padding:7px 14px;background:transparent;box-shadow:none}
#ringSub:enabled:after{content:"⌄";font-size:15px}
#ringSub:hover:enabled{background:#ffffff20}
#focusClock{position:relative}
#focusClock:after{content:attr(data-phase);font:500 18px "Segoe UI";position:absolute;top:100%;left:0;right:0;letter-spacing:1px}
#countdownText,#focusClock{font-family:var(--clock);font-weight:var(--weight)}
body[data-font=Digital] #focusClock{font-size:min(17vw,28vh)}
#extend{border-radius:26px}
#today{font-size:clamp(46px,6vw,82px);letter-spacing:-.065em;line-height:1}
#week{display:flex;align-items:flex-end;justify-content:space-between}
#week div{width:12%;text-align:center;font-size:12px}
#week i{display:block;border-radius:10px 10px 4px 4px;background:linear-gradient(#ffefd4,#ffaf80b3);margin-bottom:6px;animation:grow .7s;transform-origin:bottom}
#heat{display:grid;grid-template-rows:repeat(7,1fr);grid-auto-flow:column;gap:4px}
#heat span{display:block;background:#c8ffd7;border-radius:5px;aspect-ratio:1}
#heat span:hover{outline:1px solid white}
#garden{border-radius:22px;background:radial-gradient(ellipse at 50% 95%,#ffc59255,transparent 80%)}
#garden svg{animation:grow .7s;transform-origin:bottom}
#distribution progress{width:100%;height:7px;accent-color:#ffc8a4}
#goal{max-width:84px}
#master{max-width:440px}
.track>svg{width:31px;height:31px;color:#ffe5c9;margin-bottom:15px}
.track .strip{margin-top:24px}
.track output{width:40px;text-align:right;font-variant-numeric:tabular-nums}
.playing .track>svg{animation:breathe 4s ease-in-out infinite}
#friend{position:absolute;bottom:100%;animation:float 4s ease-in-out infinite}
.glowing #countdownText,.glowing #focusClock{animation:breathe 5s ease-in-out infinite}
#scene:after{transition:background-color 1.5s}
.cinema.working #scene:after{background-color:rgba(4,10,22,calc(var(--shade) + .24))}
body[data-weather=Off] #fireflies{display:none}
body[data-weather=Rain] #fireflies i{width:1px;height:45px;background:linear-gradient(transparent,#eefaff99);animation:fall 1.2s linear infinite;box-shadow:none;top:-50px!important}
body[data-weather=Snow] #fireflies i{background:#fff;animation:fall 10s linear infinite;top:-10px!important}
body[data-weather=Clouds] #fireflies i{width:35vw;height:12vh;filter:blur(38px);background:#fffbf828;animation:cloud 24s ease-in-out infinite alternate;box-shadow:none}
body[data-weather=Clouds] #fireflies i:nth-child(n+8){display:none}
body #scene.still #fireflies i{animation-play-state:paused}
.eco *{animation:none!important;transition:none!important;backdrop-filter:none!important}
.eco .tech-card,.eco .dock,.eco .presets{background:#172237db}
.eco #fireflies{display:none}
@keyframes cloud{to{translate:-36vw -4vh}}
@keyframes fall{from{transform:translateY(-10vh)}to{transform:translate(-8vw,120vh)}}
@keyframes grow{from{transform:scaleY(.04)}}
@keyframes breathe{50%{filter:drop-shadow(0 0 20px #ffe9bb99)}}
@keyframes float{50%{transform:translateY(-7px) rotate(-4deg)}}
@media(max-width:1020px){.tool .bento-split{grid-template-columns:1fr}.tool{margin-left:80px}.strip{flex-wrap:wrap}.tool .strip input{min-width:80px}}
@media(max-height:650px){nav.dock{gap:4px;padding:5px}.dock .nav-pill{width:41px;height:41px}#friend{bottom:93%}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

body[data-weather=Fireflies] #fireflies i{animation-duration:var(--speed)}
body[data-weather=Rain] #fireflies i{animation-duration:calc(var(--speed) / 14)}
body[data-weather=Snow] #fireflies i{animation-duration:var(--speed)}

`````

</details>

<details>
<summary>ui/plus.js</summary>

`````javascript
const flags=['strict','webQuiet','studyYT','scheduled','earn','delay','quiet'];
const desktop=window.chrome?.webview;
const enabled=id=>$(id).checked;
const nowSec=()=>Date.now()/1000;
const subject=()=>$('subject').value;
function native(op,value='',name=subject()){
 if(!desktop)return toast('Available in the Windows app.');
 desktop.postMessage({op,value:String(value),subject:name});
}
const savedControls=['adapt','cycle','ripple','rotate','fade','keys','available','finishAt','offDay','clockSize','spotifyLink','challengeGoal'];
for(const id of savedControls){
 const el=$(id),prop=el.type==='checkbox'?'checked':'value';
 el[prop]=localPrefs('option-'+id,el[prop]);
 el.addEventListener('change',()=>storePrefs('option-'+id,el[prop]));
}
function ask(title,placeholder='',commands=[]){
 if($('palette').open)return Promise.resolve(null);
 $('question').textContent=title;
 $('answer').value='';$('answer').placeholder=placeholder;
 const suggest=()=>{
   $('suggestions').replaceChildren();
   for(const [name,fn] of commands.filter(([n])=>n.toLowerCase().includes($('answer').value.trim().toLowerCase()))){
     const btn=document.createElement('button');btn.type='button';btn.textContent=name;
     btn.onclick=()=>{$('palette').close('cancel');setTimeout(fn,0)};
     $('suggestions').append(btn);
   }
 };
 $('answer').oninput=suggest;suggest();
 $('submitAnswer').textContent=commands.length?'Open':'Save';
 $('palette').returnValue='cancel';$('palette').showModal();$('answer').focus();
 return new Promise(resolve=>$('palette').onclose=()=>{
   const ok=$('palette').returnValue==='ok';
   if(ok&&commands.length){
     const match=commands.find(([n])=>n.toLowerCase().includes($('answer').value.trim().toLowerCase()));
     if(match)setTimeout(match[1],0);
   }
   resolve(ok?$('answer').value.trim():null);
 });
}
function parked(){
 $('thoughts').replaceChildren();
 const notes=localPrefs('notes',[]);
 notes.forEach((n,i)=>{
   const item=line('thoughts',n.text,'',dateTime(n.at));
   const done=document.createElement('button');done.textContent='Done';
   done.onclick=()=>{notes.splice(i,1);storePrefs('notes',notes);parked()};item.append(done);
 });
}
async function thought(){
 const text=await ask('Park a thought','Save for the next break');
 if(text){storePrefs('notes',[{at:nowSec(),text},...localPrefs('notes',[])]);parked()}
}
function commands(){
 const tabs=[...document.querySelectorAll('.nav-pill')].map(btn=>[btn.ariaLabel,()=>{leaveClock();btn.click()}]);
 ask('Commands','Type to search',[
 ['Park a thought',thought],...tabs,['Play or pause soundscape',()=>$('sound').click()],
 ['Open subject workspace',()=>native('open')],['Move to next monitor',()=>native('monitor')],
 ...(appState.timer_active?[['Timer only',()=>$('showClock').click()],['End session',()=>$('stopTimerBtn').click()]]:[])
 ]);
}
$('thought').onclick=thought;$('commands').onclick=commands;
document.addEventListener('keydown',e=>{
 if(e.ctrlKey&&['k','n'].includes(e.key.toLowerCase())){
   e.preventDefault();(e.key.toLowerCase()==='k'?commands:thought)();
 }
},true);
desktop?.addEventListener('message',e=>{
 const d=e.data;
 if(d.sync){if(document.hidden)callApi('get_ui_state').then(renderState);return}
 if(d.shortcut)return (d.shortcut===1?thought:commands)();
 if(d.subject===subject())$('paths').textContent=d.list.join('\n')||'No resources saved.';
 $('startup').checked=d.startup;
});
for(const el of document.querySelectorAll('[data-native]'))el.onclick=()=>native(el.dataset.native);
$('keys').onchange=()=>native('hotkeys',enabled('keys'));
$('startup').onchange=()=>native('startup',enabled('startup'));
$('goSpotify').onclick=()=>native('spotify',$('spotifyLink').value.trim());
$('addLink').onclick=async()=>{const value=await ask('Remember a website','https://');if(value)native('link',value)};
$('restoreWork').onchange=()=>storePrefs('restore-'+subject(),enabled('restoreWork'));
const ratings=localPrefs('ratings',{});
function switchSubject(){
 const name=subject(),r=ratings[name]||{};
 $('coachSubject').textContent=$('workTitle').textContent=name;
 $('confidence').value=r.confidence??'';$('mark').value=r.mark??'';
 $('restoreWork').checked=localPrefs('restore-'+name,false);
 if(desktop)native('list');
}
$('subject').onchange=switchSubject;
$('assess').onclick=()=>{
 if(!$('confidence').reportValidity()||!$('mark').reportValidity())return;
 ratings[subject()]={confidence:$('confidence').valueAsNumber||null,mark:$('mark').value===''?null:Number($('mark').value)};
 storePrefs('ratings',ratings);coach(latest);toast('Assessment saved.');
};
function weakness(name){
 const r=ratings[name]||{};
 return (5-(r.confidence??3))/4+(100-(r.mark??70))/100;
}
function todaySum(s,date){
 return s.history.filter(h=>dayKey(new Date(h.start*1000))===dayKey(date)).reduce((v,h)=>v+h.seconds,0);
}
const sum=arr=>arr.reduce((v,h)=>v+h.seconds,0);
function coach(s){
 const date=new Date(),yesterday=new Date();yesterday.setDate(date.getDate()-1);
 const past=s.history.filter(h=>dayKey(new Date(h.start*1000))===dayKey(yesterday));
 const ghost=past.reduce((v,h)=>v+Math.max(0,Math.min(h.seconds,yesterday/1000-h.start)),0);
 const total=todaySum(s,date);
 const diff=total-ghost;
 $('pace').textContent=durationText(Math.abs(diff))+(diff>=0?' ahead':' behind');
 $('ghost').textContent='Today '+durationText(total)+' / yesterday at this time '+durationText(ghost);
 const left=Object.entries(goals).reduce((v,[n,m])=>v+Math.max(0,m*60-todaySum({history:s.history.filter(h=>h.subject===n)},date)),0);
 $('budget').textContent=Object.keys(goals).length?durationText(left)+' left across your daily targets.':'Set daily targets below.';
 const exams=s.agenda.filter(a=>a.kind==='Exam'&&a.at>nowSec()).sort((a,b)=>a.at-b.at);
 const names=[...new Set([...exams.map(a=>a.subject),...Object.keys(ratings),...Object.keys(goals)])];
 names.sort((a,b)=>weakness(b)-weakness(a));
 const recent=s.history.slice(-8),complete=recent.filter(h=>h.completed);
 const minutes=complete.length?Math.min(90,Math.max(15,Math.round(sum(complete)/complete.length/300)*5)):25;
 const priority=names[0]||subject();
 $('nextTip').textContent=priority+' / '+minutes+' min';
 const missed=s.agenda.filter(a=>a.fired&&a.kind==='Session'&&!s.history.some(h=>h.subject===a.subject&&Math.abs(h.start-a.at)<1800)).length;
 $('advice').textContent='Try '+minutes+' min based on recent finishes. '+(names.length?'Priority by confidence and score: '+priority+'. ':'')+(missed>=2?missed+' planned sessions had no matching start within 30 minutes. Try a different time.':'');
 let run=s.timer_active&&s.session.phase==='Focus'?Math.max(0,(s.session.pause_at||nowSec())-s.session.start-s.session.paused):0;
 let cursor=run?s.session.start:nowSec();
 for(const h of [...s.history].reverse()){if(cursor-h.start-h.seconds>=300)break;run+=h.seconds;cursor=h.start}
 $('restTip').textContent=run>=5400?'90 minutes without a five-minute break. Take a rest.':'A five-minute break resets the long-session reminder.';
 if(run>=5400&&!sessionStorage.restAlert){toast($('restTip').textContent);sessionStorage.restAlert='1'}
 if(run<5400)sessionStorage.removeItem('restAlert');
}
let draft=[];
$('generate').onclick=()=>{
 const exams=latest.agenda.filter(e=>e.kind==='Exam'&&e.at>nowSec()).sort((a,b)=>a.at-b.at);
 const names=[...new Set(exams.map(e=>e.subject))],used={};
 const length=Math.max(10,Math.min(90,Number($('duration').value)||25));
 if(!$('available').value||!$('finishAt').value||$('available').value>=$('finishAt').value)return toast('Choose a start and later finish time.');
 const time=id=>$(id).value.split(':').map(Number);
 draft=[];$('previewPlan').replaceChildren();
 for(let i=0;i<7;i++){
   const day=new Date();day.setDate(day.getDate()+i);
   if(day.getDay()===Number($('offDay').value))continue;
   const last=day.setHours(...time('finishAt'),0,0)/1000;
   for(let at=day.setHours(...time('available'),0,0)/1000;at+length*60<=last;at+=(length+10)*60){
     if(at<=nowSec()||latest.agenda.some(a=>a.at<at+length*60&&a.at+60*a.minutes>at))continue;
     const weight=name=>{
       const exam=exams.find(e=>e.subject===name&&e.at>at+length*60);
       return exam?(1+weakness(name))/Math.sqrt(1+(exam.at-at)/86400)/(1+(used[name]||0)):0;
     };
     const name=names.sort((a,b)=>weight(b)-weight(a))[0];
     if(!name||!weight(name))continue;
     used[name]=(used[name]||0)+1;
     draft.push({kind:'Revision',title:'Exam review',prefs:{subject:name,mode:'Deep'},minutes:length,at});
     line('previewPlan',name,length+' min',dateTime(at));
   }
 }
 $('commit').hidden=!draft.length;
 if(!draft.length)$('previewPlan').textContent='Add a future exam and choose an available time window.';
};
$('commit').onclick=async()=>{
 $('commit').hidden=true;
 const targets={};
 for(const item of draft){
   if(!await callApi('edit_agenda',item))return toast('Could not finish. Check your agenda.');
   const name=item.prefs.subject,day=dayKey(new Date(item.at*1000));
   targets[name]??={};targets[name][day]=(targets[name][day]||0)+item.minutes;
 }
 for(const [n,days] of Object.entries(targets))goals[n]=Math.max(...Object.values(days));
 storePrefs('subjectGoals',goals);$('goalSubject').onchange();$('previewPlan').textContent='Revision added.';
 await syncLoop();drawStats(latest);
};
function localDate(d){return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
function explore(date){
 $('past').value=localDate(date);$('past').closest('details').open=true;calendar(latest);$('past').scrollIntoView({block:'center'});
}
function calendar(s){
 const day=$('past').value,month=$('month').value;
 $('byDay').replaceChildren();$('wrapped').replaceChildren();
 const group={},notes=localPrefs('reflections',{});let count=0,seconds=0,incidents=0;
 for(const h of s.history){
   const key=localDate(new Date(h.start*1000));
   if(key===day)line('byDay',h.subject,durationText(h.seconds),[dateTime(h.start),h.incidents+' interruptions',notes[h.start]].filter(Boolean).join(' / '));
   if(key.slice(0,7)!==month)continue;
   count+=Number(h.completed);seconds+=h.seconds;incidents+=h.incidents;group[h.subject]=(group[h.subject]||0)+h.seconds;
 }
 if(!$('byDay').children.length)$('byDay').textContent='No sessions that day.';
 line('wrapped','Study time',durationText(seconds));
 line('wrapped','Finished sessions',count);
 line('wrapped','Interruptions',incidents);
 for(const [name,v] of Object.entries(group).sort((a,b)=>b[1]-a[1]))line('wrapped',name,durationText(v));
}
$('past').value=localDate(new Date());$('month').value=$('past').value.slice(0,7);
$('past').onchange=$('month').onchange=()=>calendar(latest);

$('makeRoom').onclick=()=>{
 const at=new Date($('when').value)/1000;
 if(!(at>nowSec())||!$('duration').reportValidity())return toast('Choose a future local time below.');
 $('invite').value='SG-'+at+'-'+$('duration').value;$('invite').select();
};
$('join').onclick=async()=>{
 const match=/^SG-(\d{10})-(\d{1,3})$/.exec($('invite').value.trim());
 if(!match||+match[1]<=nowSec()||+match[2]<1||+match[2]>480)return toast('Invalid or expired room.');
 if(latest.agenda.some(a=>a.at===+match[1]))return toast('Time already booked.');
 if(!confirm('Start '+match[2]+' min on '+dateTime(+match[1])+'? Your selected mode may close listed apps. Keep StudyGuard running.'))return;
 const prefs={subject:subject(),mode:$('mode').value};
 if(await callApi('edit_agenda',{at:+match[1],title:'Focus room',minutes:+match[2],kind:'Session',auto:true,prefs})){await syncLoop();toast('Joined. See your agenda.')}
};
function progressAt(start){return Math.floor(sum(latest.history.filter(h=>h.start>=start&&h.start<start+604800))/60)}
$('makeChallenge').onclick=()=>{
 if(!$('challengeGoal').reportValidity()||!$('challengeGoal').value)return;
 const start=Number(localStorage.challengeStart)>nowSec()-604800?Number(localStorage.challengeStart):Math.floor(nowSec());
 localStorage.challengeStart=start;
 $('inviteGoal').value='SGW-'+start+'-'+$('challengeGoal').value+'-'+progressAt(start);
 $('inviteGoal').select();$('versus').textContent='Share this code. Refresh for new progress. Ends '+dateTime(start+604800);
};
$('compare').onclick=()=>{
 const m=/^SGW-(\d{10})-(\d{1,5})-(\d{1,6})$/.exec($('inviteGoal').value.trim());
 if(!m||+m[1]>nowSec()||+m[1]<nowSec()-604800||+m[2]<1||+m[2]>10080)return toast('Invalid or expired challenge.');
 localStorage.challengeStart=m[1];$('challengeGoal').value=m[2];storePrefs('option-challengeGoal',m[2]);
 $('versus').textContent='You '+progressAt(+m[1])+' / Friend '+m[3]+' / Goal '+m[2]+' min. Share your progress to reply.';
};
const listInput=id=>$(id).value.split(',').map(x=>x.trim()).filter(Boolean);
$('chooseGames').onclick=()=>$('gameFiles').click();
$('gameFiles').onchange=e=>$('games').value=[...new Set([...listInput('games'),...Array.from(e.target.files,f=>f.name)])].join(', ');
$('saveRules').onclick=async()=>{
 const data=Object.fromEntries(flags.map(id=>[id,enabled(id)]));
 data.deny=listInput('deny').map(x=>x.toLowerCase().replace(/^https?:\/\//,'').split('/')[0]);
 data.games=listInput('games');
 if(data.deny.some(x=>!/^[-.a-z0-9]+$/.test(x)))return toast('Use comma-separated domains.');
 if(data.games.some(x=>!x.toLowerCase().endsWith('.exe')))return toast('Use executable filenames ending in .exe.');
 for(const id of ['fromTime','untilTime'])data[id]=$(id).value;
 if((data.scheduled||data.earn)&&!confirm('StudyGuard will force-close '+data.games.join(', ')+' during restrictions, even outside sessions. Unsaved progress may be lost. Continue?'))return;
 if(!await callApi('save_rules',data))return toast('Check game names, hours or strict mode.');
 await syncLoop();toast('Restrictions saved.');
};
$('quiet').onchange=async()=>{
 if(!await callApi('save_rules',{...latest.rules,quiet:enabled('quiet')})){$('quiet').checked=!enabled('quiet');toast('Strict session active.')}
 await syncLoop();
};
$('redeem').onclick=async()=>{
 if(await callApi('redeem'))await syncLoop();else toast('Enable earned time and finish studying before spending credit.');
};
$('pass').onclick=async()=>{if(await callApi('request_delay'))await syncLoop();else toast('Save pass permission and start a non-strict session first.')};
function passLabel(){
 const diff=Math.ceil((latest?.delayAt||0)-nowSec());
 $('pass').textContent=diff>0?'Wait '+diff+'s, then reopen app':diff>-300?'App pass '+formatHMS(300+diff).slice(3):'Request app pass';
 $('pass').disabled=diff>-300||!latest?.timer_active||!!latest.rules.strict;
}
setInterval(passLabel,1000);
const portable=['appearance','subjectGoals','sessionOptions','nextMinutes','wallpaperShade','soundLevels','motion',...savedControls.filter(k=>!['keys','spotifyLink'].includes(k)).map(k=>'option-'+k)];
$('exportSettings').onclick=()=>{
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,settings:Object.fromEntries(portable.filter(k=>localStorage.getItem(k)!=null).map(k=>[k,localStorage.getItem(k)]))})],{type:'application/json'}));
 a.download='StudyGuard-settings.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
};
$('importSettings').onclick=()=>$('prefFile').click();
$('prefFile').onchange=async e=>{
 try{
  if(latest.timer_active)return toast('Finish the session first.');
  const file=e.target.files[0];if(!file||file.size>50000)throw Error();
  const {version,settings}=JSON.parse(await file.text());
  if(version!==1||!settings||typeof settings!=='object')throw Error();
  const valid={};
  for(const k of portable)if(Object.hasOwn(settings,k)){
   const value=settings[k],obj=k==='motion'?value:JSON.parse(value);
   if(typeof value!=='string'||obj==null)throw Error();
   if(k==='soundLevels'&&(!Array.isArray(obj)||obj.some(v=>typeof v!=='number'||v<0||v>100)))throw Error();
   if(k==='sessionOptions'&&(!latest.subjects.includes(obj.subject)||!['Light','Balanced','Deep','Exam'].includes(obj.mode)))throw Error();
   if(k==='subjectGoals'&&Object.entries(obj).some(([n,v])=>!latest.subjects.includes(n)||!Number.isInteger(v)||v<1||v>1440))throw Error();
   if(['appearance','sessionOptions','subjectGoals'].includes(k)&&Object.prototype.toString.call(obj)!=='[object Object]')throw Error();
   valid[k]=value;
  }
  if(confirm('Replace saved timer, sound and appearance preferences from this file?')){
    for(const [k,v] of Object.entries(valid))localStorage.setItem(k,v);
    location.reload();
  }
 }catch{toast('Invalid preferences file.')}
};
$('intent').oninput=()=>localStorage.intention=$('intent').value;
$('intent').value=localStorage.intention||'';
async function reflect(h){
 const aim=localStorage.currentAim||'';
 const result=await ask('What did you finish?',aim||'Optional reflection');
 const notes=localPrefs('reflections',{});
 notes[h.start]=[aim,result].filter(Boolean).join(' / ');
 storePrefs('reflections',notes);calendar(latest);
}
let pendingReflection;
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&pendingReflection){reflect(pendingReflection);pendingReflection=null}
});
function updatePlus(s,old){
 if(!old){
   switchSubject();parked();
   if(enabled('keys')&&desktop)native('hotkeys',true);
   flags.forEach(id=>$(id).checked=!!s.rules[id]);
   for(const id of ['games','deny'])$(id).value=(s.rules[id]||[]).join(', ');
   for(const id of ['fromTime','untilTime'])if(s.rules[id])$(id).value=s.rules[id];
 }
 $('wallet').textContent=s.credit+' min earned'+(s.playUntil>nowSec()?' / until '+dateTime(s.playUntil):'');
 const locked=s.timer_active&&s.rules.strict;
 $('stopTimerBtn').textContent=locked?'Emergency exit':'End session';
 for(const id of ['saveRules','profile','addProfile','addWebBtn','addYtBtn'])$(id).disabled=locked;
 passLabel();
 if(s.timer_active&&!old?.timer_active){
   if(!old||localStorage.startedAt!=s.session.start){
     localStorage.startedAt=s.session.start;
     if(old){
       localStorage.currentAim=$('intent').value;$('intent').value=localStorage.intention='';
       if(desktop&&localPrefs('restore-'+s.session.subject,false))native('open','',s.session.subject);
     }
   }
 }
 if(old?.timer_active&&!s.timer_active){
   leaveClock();
   if(enabled('rotate'))nextWallpaper();
   if(enabled('fade'))fadeOut();
   if(s.history.length>old.history.length){
     if(document.hidden)pendingReflection=s.history.at(-1);else reflect(s.history.at(-1));
   }
 }
 if(!document.hidden&&s.session.phase==='Break'&&old?.session.phase!=='Break'&&localPrefs('notes',[]).length){
   leaveClock();navigate('plan');$('thoughts').closest('details').open=true;$('thoughts').scrollIntoView();
 }
 coach(s);
 if(!old||old.history.length!==s.history.length){calendar(s);growWorld(s)}
 lighting();
}


`````

</details>

<details>
<summary>ui/world.js</summary>

`````javascript
const backdrop=document.createElement('div');
backdrop.id='worldLayer';scene.append(backdrop);
let hoursEarned=0,finishes=0;
const repeatArt=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function art(type){
 const space=type==='Orbit',forest=type==='Forest'||type==='Alpine dusk',room=type==='Bedroom',kyoto=type==='Kyoto',cafe=type==='Rainy cafe';
 const season=Math.floor(hoursEarned/5)%4;
 const tint=type==='Alpine dusk'?'#29154b':forest?['#255368','#376766','#a95746','#53648b'][season]:space?'#060e28':'#292344';
 const sunset=type==='Alpine dusk'?'#dc7390':space?'#593e8d':forest?['#ffcc9e','#ffdc94','#ffad72','#aeceff'][season]:'#ff9981';
 let out='<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky'+type.replaceAll(' ','')+'" x2="0" y2="1"><stop stop-color="'+tint+'"/><stop offset=".7" stop-color="'+sunset+'"/><stop offset="1" stop-color="#192445"/></linearGradient></defs>';
 const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
 const orb=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const path=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
 out+=rect(0,0,1440,900,'url(#sky'+type.replaceAll(' ','')+')');
 out+='<g class="twinkle">'+repeatArt(space?440:88,i=>orb(i*997%1440,i*i*13%(space?900:350),.4+i%4*.42,'#fff8de'))+'</g>';
 const x=space?1030:930;
 out+=repeatArt(9,i=>orb(x,317,85+i*18,'#ffdaa30a'))+orb(x,317,space?150:85,'#ffebbf');
 if(space){
   out+='<g class="driftWorld"><ellipse cx="1030" cy="317" rx="291" ry="57" transform="rotate(-22 1030 317)" fill="none" stroke="#eec7aa" stroke-width="20"/></g>';
   out+=orb(260,1740,1130,'#8ddafe')+orb(260,1751,1130,'#17203f')+orb(268,1780,1130,'#0a1129');
 }else{
   out+='<g class="driftWorld">'+repeatArt(15,i=>rect(i*301%1400,152+i*163%313,60+i*49%330,3+i%6,'#fff1df25',6))+'</g>';
   for(let j=0;j<4;j++)out+=path('M0 900 '+repeatArt(38,i=>'L'+i*40+' '+(435+j*85+80*Math.sin(i*.31+j)+20*Math.sin(i*3.1+j)))+' V900Z',['#7a638076','#564966b5','#393856','#182c48'][j]);
   if(type==='Alpine dusk'){
     out+=path('M0 650L345 251L516 535L672 389L947 590L1144 279L1440 625V710H0Z','#554368')+path('M261 348L345 251L416 368L359 326L333 350L314 329Z M1066 402L1144 279L1242 394L1166 352L1142 381L1122 340Z','#ffd8df');
   }
   if(forest){
     out+=path('M0 741 Q750 623 1440 716V900H0Z','#61788b')+'<g class="twinkle">'+repeatArt(50,i=>rect(600+i*71%515,711+i*53%185,15+i*7%85,2,'#ffdda69c'))+'</g>';
     for(let i=0;i<Math.min(240,60+finishes*6);i++){
       let a=i*997%1450,y=715+(i%42)*6+Math.sin(i)*18;
       if(a>510&&a<1120)y=669+Math.sin(i)*8;
       const size=.4+(i%8)*.14+(a<250||a>1210?1.3:0);
       out+='<g transform="translate('+a+' '+y+') scale('+size+')">'+path('M0 -143L-20 -80H-12L-32 -46H-21L-45 0H45L21 -46H32L12 -80H20Z',i%3===0?tint:'#132e42')+'</g>';
     }
     out+=path('M0 742Q352 642 601 900H0Z M1440 687Q1130 700 1010 900H1440Z','#132e42');
     for(let i=0;i<Math.min(6,Math.floor(hoursEarned/2));i++)out+=rect(566+83*i,647,60,46,'#33253e')+path('M'+(555+83*i)+' 650l41 -35 41 35Z','#432738')+rect(586+83*i,660,14,18,'#ffd894');
   }else{
     for(let i=0;i<23;i++){
       const a=i*66,y=415+i*109%207;
       out+=rect(a,y,68,750-y,'#29283e')+repeatArt(9,j=>rect(a+10+18*(j%3),y+14+Math.floor(j/3)*24,10,14,(i+j)%3?'#f8b691':'#484158'));
     }
     if(kyoto){
       out+=path('M0 900L650 685H810L1440 900Z','#835164');
       for(const flip of [0,1]){
         out+='<g transform="'+(flip?'translate(1440 0) scale(-1 1)':'')+'">';
         for(let i=4;i>=0;i--){
           const a=128*i,y=170+i*107,w=188-i*28;
           out+=rect(a,y,w,900-y-49*i,'#281e34')+path('M'+a+' '+y+'l'+w+' 0 33 44 -'+(w+33)+' -12Z','#161a31');
           out+=repeatArt(5,j=>rect(a+j*w/5,y+67,w/6,125-i*25,'#d27858'));
           out+='<g class="twinkle">'+orb(a+w,y+86,27-i*4,'#ffae62')+orb(a+w,y+86,41-i*7,'#ffa76635')+'</g>';
         }
         out+='</g>';
       }
       out+='<path d="M0 37Q720 345 1440 60" stroke="#291a32" fill="none" stroke-width="5"/>'+repeatArt(14,i=>orb(i*108,48+Math.sin(i*.235)*155,10,'#ffcf87'));
     }else{
       out+=rect(0,0,1440,70,'#1a172c')+rect(0,0,170,900,'#262036')+rect(1230,0,210,900,'#262036')+rect(0,682,1440,218,'#302139')+rect(0,685,1440,27,'#70454c');
       for(let i=0;i<4;i++)out+=rect(160+i*353,0,18,690,'#221b30');
       if(room){
         out+=rect(95,655,650,184,'#bb776d',35)+rect(130,596,231,94,'#fff1d6',38)+rect(303,638,472,176,'#735984',29);
         for(let i=0;i<Math.min(21,finishes);i++)out+=rect(1260+i%7*19,210+Math.floor(i/7)*96,17,62+i%4*7,['#cf6d57','#ffd794','#6b9183'][i%3],2);
         if(hoursEarned>=1)out+=rect(998,515,16,180,'#492b33')+path('M954 460H1056L1094 566H917Z','#ffd684')+orb(1006,529,135,'#ffc68627');
         if(hoursEarned>=3)out+=rect(811,585,72,110,'#bb7656',12)+repeatArt(5,i=>orb(803+i*19,574-24*Math.sin(i),24,'#478372'));
       }else{
         out+=rect(265,0,6,221,'#221b30')+orb(268,230,67,'#ffd990')+orb(268,230,125,'#ffd99022')+rect(902,593,113,108,'#f6cbad',19)+'<circle cx="1023" cy="644" r="32" stroke="#f6cbad" stroke-width="15" fill="none"/>';
         out+='<g class="driftWorld">'+repeatArt(90,i=>rect(186+i*243%1021,87+i*83%520,2,8+i%13,'#c0ebff77',2))+'</g>';
       }
     }
   }
 }
 return out+'</svg>';
}
function worldChange(){
 const type=$('world').value;
 storePrefs('living',type);
 document.body.classList.toggle('oled',type==='OLED');
 backdrop.innerHTML=type&&type!=='OLED'?art(type):'';
 $('miniScene').innerHTML=backdrop.innerHTML.replaceAll('sky','sampleSky');
 $('miniScene').hidden=!backdrop.innerHTML;
 if(type&&media?.pause)media.pause();else playState();
 $('fireflies').hidden=!!media&&!type;
 matchGlass();
}
window.clearWorld=()=>{$('world').value='';worldChange()};
$('world').onchange=worldChange;
function growWorld(s){
 hoursEarned=sum(s.history)/3600;finishes=s.history.filter(h=>h.completed).length;
 $('growth').textContent=finishes+' finishes / '+Math.floor(hoursEarned)+' hours';
 $('rewards').textContent='Finishes grow your forest and fill your bookshelf. Every 5 hours changes seasons. Unlock Aurora at 1 hour, Book font at 2, crystal glass at 3 and Alpine dusk at 5.';
 if(hoursEarned>=1&&!$('weather').querySelector('[value=Aurora]'))$('weather').add(new Option('Aurora','Aurora'));
 if(hoursEarned>=2&&!$('font').querySelector('[value=Book]'))$('font').add(new Option('Book','Book'));
 if(appearance.weather==='Aurora')$('weather').value='Aurora';
 if(appearance.font==='Book')$('font').value='Book';
 $('world').lastElementChild.disabled=hoursEarned<5;
 $('world').value=localPrefs('living','');
 if($('world').selectedOptions[0]?.disabled)$('world').value='';
 if(hoursEarned>=3&&!$('crystal')){
   $('rewards').insertAdjacentHTML('afterend','<label class="check"><input type="checkbox" id="crystal">Crystal glass</label>');
   $('crystal').checked=localPrefs('crystal',false);
   $('crystal').onchange=()=>{storePrefs('crystal',enabled('crystal'));document.body.classList.toggle('crystal',enabled('crystal'))};
   $('crystal').onchange();
 }
 worldChange();
}

function matchGlass(){
 document.body.classList.toggle('adaptive',enabled('adapt'));
 if(!enabled('adapt'))return;
 const src=media||new Image();
 function sample(){
  let accent=scene.dataset.scene==='sunset'?'#ffd6ae':'#c3eaff';
  if($('world').value)accent=$('world').value==='Orbit'?'#e4cdff':'#ffcead';
  else try{
    const ctx=document.createElement('canvas').getContext('2d');
    ctx.drawImage(src,0,0,12,12);
    const pixels=ctx.getImageData(0,0,12,12).data;
    let rgb=[0,0,0],best=-1;
    for(let i=0;i<pixels.length;i+=4){
      const p=[...pixels.slice(i,i+3)],score=Math.max(...p)-Math.min(...p);
      if(score>best){best=score;rgb=p}
    }
    accent='rgb('+rgb.map(v=>Math.round(148+v*.42)).join(',')+')';
  }catch{}
  document.body.style.setProperty('--accent',accent);
 }
 if(media||$('world').value)sample();
 else{src.onload=sample;src.src=scene.dataset.scene==='sunset'?'dusk.svg':'como.png'}
}
new MutationObserver(matchGlass).observe(scene,{attributes:true,attributeFilter:['data-scene']});
function lighting(){
 const hr=new Date().getHours(),t=appState.session;
 scene.style.setProperty('--daylight',enabled('cycle')?.77+.23*Math.max(0,Math.cos((hr-13)*Math.PI/12)):1);
 const elapsed=t?.active?(t.pause_at||nowSec())-t.start-t.paused:0;
 scene.style.setProperty('--dim',.05+.34*Math.min(1,elapsed/(t?.stopwatch?3600:t?.end_timestamp-t?.start-t?.paused||1)));
}
$('cycle').onchange=lighting;$('adapt').onchange=matchGlass;
document.addEventListener('pointerdown',e=>{
 if(!enabled('ripple')||still||appearance.eco||e.target.closest('button,input,select,dialog,details'))return;
 const wave=document.createElement('i');wave.className='water';wave.style.left=e.clientX-50+'px';wave.style.top=e.clientY-50+'px';
 document.body.append(wave);setTimeout(()=>wave.remove(),900);
});
const clock=$('focusClock');
let drag,dragged=false;
function placeClock(x,y){
 const scale=$('clockSize').value/100;
 clock.style.setProperty('--cs',scale);
 for(const [axis,v,room] of [['x',x,innerWidth-clock.offsetWidth*scale],['y',y,innerHeight-clock.offsetHeight*scale-40]]){
  const max=Math.max(0,room/2);
  clock.style.setProperty('--c'+axis,Math.max(-max,Math.min(max,v))+'px');
 }
}
function restorePosition(){placeClock(...localPrefs('clockXY',[0,0]))}
new ResizeObserver(restorePosition).observe(clock);
window.addEventListener('resize',restorePosition);
$('clockSize').oninput=restorePosition;
$('centerClock').onclick=()=>{storePrefs('clockXY',[0,0]);restorePosition();toast('Timer centred.')};
clock.onpointerdown=e=>{
 const b=clock.getBoundingClientRect();dragged=false;
 drag=[e.clientX,e.clientY,b.x+b.width/2-innerWidth/2,b.y+b.height/2-innerHeight/2];clock.setPointerCapture(e.pointerId);
};
clock.onpointermove=e=>{
 if(!drag)return;
 const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.hypot(dx,dy)<4)return;
 dragged=true;placeClock(dx+drag[2],dy+drag[3]);
};
clock.onpointercancel=clock.onpointerup=()=>{
 drag=null;storePrefs('clockXY',['x','y'].map(k=>parseFloat(clock.style.getPropertyValue('--c'+k))||0));
};
clock.onclick=e=>{if(!dragged||!e.detail)leaveClock()};
$('desktopMode').onclick=()=>{
 document.body.classList.add('wallDisplay');
 if(desktop)native('wall');else document.documentElement.requestFullscreen().catch(()=>{});
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.body.classList.contains('wallDisplay')){
   document.body.classList.remove('wallDisplay');if(desktop)native('unwall');else if(document.fullscreenElement)document.exitFullscreen();
 }
});
$('addPlaylist').onclick=()=>$('playlist').click();
$('playlist').onchange=async e=>{
 const files=[...e.target.files];if(!files.length)return;
 try{
   await storage(files,'playlist');localStorage.slide=-1;
   $('playlistSize').textContent=files.length+' wallpapers';await nextWallpaper();
 }catch{toast('Could not store playlist. Check available space.')}
};
storage(undefined,'playlist').then(files=>$('playlistSize').textContent=files?.length?files.length+' wallpapers':'No playlist yet.').catch(()=>{});
async function nextWallpaper(){
 const files=await storage(undefined,'playlist');if(!files?.length)return;
 const i=(Number(localStorage.slide??-1)+1)%files.length;
 localStorage.slide=i;await showMedia(files[i],true);
}
$('localSong').onclick=()=>$('songFile').click();
$('songFile').onchange=e=>{
 const f=e.target.files[0];if(!f)return;
 URL.revokeObjectURL($('song').src);$('song').src=URL.createObjectURL(f);$('song').play().catch(()=>toast('Unsupported audio format.'));
};
function fadeOut(){
 const song=$('song'),v=song.volume,playing=!song.paused,mix=audio?.state==='running';
 if(!playing&&!mix)return;
 let step=20;
 const id=setInterval(()=>{
   const ratio=--step/20;
   if(playing)song.volume=v*ratio;
   if(mix)bus.gain.value=levels[0]/100*ratio;
   if(!step){
     clearInterval(id);
     if(playing){song.pause();song.volume=v}
     if(mix){if(audio.state==='running')$('sound').click();bus.gain.value=levels[0]/100}
   }
 },150);
}

`````

</details>

<details>
<summary>ui/plus.css</summary>

`````css
.extra,#palette{color:white;background:var(--glass),#101b30ad;box-shadow:var(--rim);backdrop-filter:blur(18px) saturate(145%);border:1px solid #ffffff38;border-radius:25px;padding:0 22px;margin:0 0 14px}
.extra summary{padding:15px 0;cursor:pointer;font-size:16px;font-weight:600}
.extra summary span{float:right;font-size:13px;color:var(--accent,#ffebcf);margin:3px}
.extra[open]{padding-bottom:20px}
.extra[open]>.pair{align-items:start;gap:28px;animation:arrive .26s}
.extra .strip{flex-wrap:wrap}
.extra label{font-size:14px}
.extra .stack-card{min-width:0}
.extra label:not(.check)>input{display:block;margin-top:6px}
.extra small{line-height:1.5}
.extra button{white-space:normal}
.extra button:disabled{opacity:.6}
.extra audio{width:100%}
.extra .check input{flex:none}
#saveRules{margin-top:16px}
#paths{white-space:pre-wrap;overflow-wrap:anywhere}
.scrollExtra,#paths,#thoughts,#byDay,#suggestions{max-height:270px;overflow:auto;scrollbar-width:thin}
#palette{padding:26px;margin:auto;width:min(460px,90vw);background-color:#131c32ed}
#palette::backdrop{background:#05122963;backdrop-filter:blur(7px)}
#suggestions button{width:100%;justify-content:start;background:none;box-shadow:none}
#suggestions button:hover{background:#ffffff25}
#heat span{cursor:pointer}
#worldLayer,#worldLayer svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#worldLayer{z-index:1}
#scene:after{z-index:3}
#fireflies{z-index:2}
#miniScene svg{border-radius:15px;width:100%;max-height:190px;display:block}
#scene{filter:brightness(var(--daylight,1));transition:filter 3s}
body.cinema.working #scene:after{background-color:rgba(5,10,26,calc(var(--shade) + var(--dim,.08)))}
.oled #scene{background:#000}
.oled #scene>*{display:none}
.oled #scene:after{content:none}
.adaptive .dock,.adaptive .presets,.adaptive .tech-card,.adaptive .extra{background-image:linear-gradient(130deg,color-mix(in srgb,var(--accent) 24%,transparent),transparent 57%),var(--glass)}
.adaptive .nav-pill.active,.adaptive .preset-chip.active{color:var(--accent)}
.adaptive input[type=range]{accent-color:var(--accent)}
#focusClock{touch-action:none;cursor:grab;translate:var(--cx,0) var(--cy,0);scale:var(--cs,1)}
#focusClock:active{cursor:grabbing}
.water{position:fixed;pointer-events:none;z-index:4;border:1px solid #fff8;border-radius:100%;width:100px;height:100px;box-shadow:inset 0 0 15px #fffa,0 0 15px #fff5;animation:water .85s ease-out forwards}
@keyframes water{from{transform:scale(.05)}to{transform:scale(2.6);opacity:0}}
@keyframes shimmer{to{opacity:.32;transform:translateY(-5px)}}
@keyframes driftWorld{to{transform:translate(45px,10px)}}
.twinkle{animation:shimmer 3s ease-in-out alternate infinite}
.driftWorld{animation:driftWorld 16s ease-in-out alternate infinite}
.still #worldLayer *{animation-play-state:paused}
body[data-weather=Aurora] #fireflies{background:linear-gradient(130deg,transparent 22%,#70ffd04a 36%,#8e9bff33 49%,transparent 62%);animation:driftWorld 4s ease-in-out alternate infinite}
body.crystal .tech-card,body.crystal .presets,body.crystal .dock{box-shadow:var(--rim),inset 0 0 22px #c9faff59}
body.wallDisplay{overflow:hidden}
.wallDisplay #workspace,.wallDisplay #immersive{visibility:hidden}
@media(max-width:980px){.extra>.pair{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.water{display:none}}

#view-mix .extra small button{display:inline-flex;margin:8px 4px 8px 0}
body[data-font=Book] #focusClock,body[data-font=Book] #countdownText{font-family:"Palatino Linotype",Georgia,serif}

`````

</details>

<details>
<summary>ui/app.js</summary>

`````javascript
let cachedRunningApps = [];
let appState = {
  timer_active: false,
  remaining_seconds: 0,
  duration_minutes: 45,
};
let lastSigs = { logs: "", blocked: "", webs: "", yts: "", apps: "" };

async function callApi(method, ...args) {
  const resp = await fetch(`/api/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ args }),
  });
  const data = await resp.json();
  return data.result;
}

function toast(msg) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

document.querySelectorAll(".nav-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-pill").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.querySelector("nav [aria-current]")?.removeAttribute("aria-current");
    btn.setAttribute("aria-current","page");
    btn.classList.add("active");
    window.scrollTo(0,0);
    if(btn.dataset.tab==="plan") $("duration").value=$("minutesInput").value;
    if(btn.dataset.tab==="apps" && !scanning && !cachedRunningApps.length) catalog();
    document.getElementById(`view-${btn.dataset.tab}`).classList.add("active");
  });
});

document.querySelectorAll(".preset-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".preset-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    document.getElementById("minutesInput").value = chip.dataset.mins;
    updateTimerVisuals();
  });
});

function formatHMS(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

function renderState(s) {
  if (appState.timer_active !== Boolean(s.timer_active)) lastSigs.blocked = "";
  appState.session=s.session;
  appState.timer_active = Boolean(s.timer_active);
  updateStudio(s);
  appState.remaining_seconds = Number(s.remaining_seconds || 0);
  appState.duration_minutes = Number(s.duration_minutes || 45);
  updateTimerVisuals();

  const alarmOverlay = document.getElementById("alarmOverlay");
  if (s.alarm_ringing) {
    alarmOverlay.classList.remove("hidden");
    document.getElementById("alarmReasonText").textContent = s.alarm_reason || "Distraction detected.";
  } else {
    alarmOverlay.classList.add("hidden");
  }

  // Only re-render DOM lists when their serialized content actually changes
  const logs = s.slack_events || [];
  const logSig = JSON.stringify(logs);
  if (logSig !== lastSigs.logs) {
    lastSigs.logs = logSig;
    $("slackCount").textContent = logs.length;
    const logList = document.getElementById("slackLogList");
    logList.innerHTML = logs.length === 0
      ? `<div class="empty-state">${svg(icons[1])}<b>No distractions yet</b>Blocked attempts will appear here.</div>`
      : [...logs].reverse().map((ev) => `
          <div class="log-entry">
            <span class="log-time">${ev.timestamp}</span>
            <span class="log-reason">${String(ev.reason).replaceAll("<","&lt;")}</span>
            <span> — ${String(ev.detail || "").replaceAll("<","&lt;")}</span>
          </div>
        `).join("");
  }

  const blocked = s.blocked_apps || [];
  const blockedSig = JSON.stringify(blocked);
  if (blockedSig !== lastSigs.blocked) {
    lastSigs.blocked = blockedSig;
    renderBlocked(blocked);
    renderRunningApps();
  }

  for(const [key,items,parent,remove] of [['webs',s.allowed_websites,'allowedWebList',removeAllowedWeb],['yts',s.allowed_youtube_channels,'allowedYtList',removeAllowedYt]]){
    const sig=JSON.stringify(items);
    if(sig===lastSigs[key])continue;
    lastSigs[key]=sig;
    $(parent).replaceChildren();
    for(const item of items){
      const row=line(parent,item,'');
      const btn=document.createElement('button');
      btn.textContent='Remove';btn.onclick=()=>remove(item);row.append(btn);
    }
  }
}

async function syncLoop() {
  if (document.hidden) return;
  try {
    const s = await callApi("get_ui_state");
    renderState(s);
  } catch (_) {}
}

function displayVolume(value) {
  for (const id of ['alarmVolume','ringVolume']) {
    $(id).value = value;
    $(id+'Value').value = value+'%';
    $(id).setAttribute('aria-valuetext', value ? value+'%' : 'Muted');
  }
  $('previewAlarm').disabled = !value;
}

let volumeSave = Promise.resolve();
for (const id of ['alarmVolume','ringVolume']) {
  const slider = $(id);
  slider.oninput = () => displayVolume(slider.valueAsNumber);
  slider.onchange = () => {
    const level = slider.valueAsNumber;
    volumeSave = volumeSave.then(async () => {
      if (await callApi('set_alarm_volume',level) !== level) throw Error();
    }).catch(() => toast('Could not save alarm volume.'));
  };
}
$('previewAlarm').onclick = async () => {
  await volumeSave;
  if (!await callApi('preview_alarm')) toast('Could not play preview.');
};

async function initApp() {
  const s = await callApi("get_ui_state");
  document.getElementById("minutesInput").value = s.duration_minutes || 45;
  initStudio(s);
  document.getElementById("ntfyTopicInput").value = s.ntfy_topic || "";
  displayVolume(s.alarm_volume ?? 100);
  renderState(s);
  // Lightweight local 1s countdown tick (zero IPC cost)
  setInterval(() => {
    if (document.hidden || !appState.timer_active) return;
    if (appState.session?.pause_at) return;
    if (appState.remaining_seconds > 1) {
      appState.remaining_seconds -= 1;
      updateTimerVisuals();
    } else {
      syncLoop();
    }
  }, 1000);

  // Low-frequency Python state sync (every 5s, skipped when minimized/hidden)
  setInterval(syncLoop, 5000);
}

document.addEventListener("visibilitychange", () => {
  updateTimerVisuals();
  if (!document.hidden) syncLoop();
});

window.blockApp = async (exe, label) => {
  const result = await callApi("add_blocked_app", exe);
  if (!result.ok) return toast(result.error);
  toast(`Added ${label || exe}`);
  syncLoop();
};

window.removeBlockedApp = async (exe) => {
  await callApi("remove_blocked_app", exe);
  syncLoop();
};

window.removeAllowedWeb = async (d) => {
  await callApi("remove_allowed_website", d);
  syncLoop();
};

window.removeAllowedYt = async (c) => {
  await callApi("remove_allowed_yt", c);
  syncLoop();
};

function clickOrigin(event) {
  if (event.detail) return [event.clientX, event.clientY];
  const box = event.currentTarget.getBoundingClientRect();
  return [box.left + box.width / 2, box.top + box.height / 2];
}

function enterClock([x, y]) {
  const root = document.body;
  if (!appState.timer_active || !$('immersive').hidden) return;
  const bounds = $('workspace').getBoundingClientRect();
  root.style.setProperty('--mask-offset', -bounds.left+'px '+(-bounds.top)+'px');
  root.style.setProperty('--origin', x+'px '+y+'px');
  root.style.setProperty('--reach', Math.hypot(Math.max(x,innerWidth-x), Math.max(y,innerHeight-y))+10+'px');
  $('workspace').inert = true;
  $('immersive').hidden = false;
  root.classList.add('timerOnly');
  if ($('alarmOverlay').classList.contains('hidden')) $('focusClock').focus({preventScroll:true});
}

function leaveClock() {
  if ($('immersive').hidden) return;
  document.body.classList.remove('timerOnly');
  $('workspace').inert = false;
  $('immersive').hidden = true;
  if ($('alarmOverlay').classList.contains('hidden')) {
    $(appState.timer_active ? 'showClock' : 'startTimerBtn').focus({preventScroll:true});
  }
}

$('focusClock').onclick = leaveClock;
$('showClock').onclick = event => enterClock(clickOrigin(event));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape'&&!$('palette').open) leaveClock();
});

$('startTimerBtn').onclick = async event => {
  const mins = $('minutesInput').valueAsNumber;
  if (!$('minutesInput').reportValidity() || !mins) return toast("Choose 1 to 480 minutes.");
  const origin = clickOrigin(event);
  $('startTimerBtn').disabled = true;
  try {
    const result = await callApi('start_timer', mins,preferences());
    if (!result?.ok) return toast(result?.message || 'Could not start focus.');
    renderState(await callApi('get_ui_state'));
    enterClock(origin);
  } catch {
    toast('Could not start focus. Check the connection.');
  } finally {
    $('startTimerBtn').disabled = false;
  }
};

document.getElementById("stopTimerBtn").addEventListener("click", async () => {
  const strict=latest.rules.strict;
  if(strict && await ask("Emergency exit","Type END to stop early")!=="END")return;
  if(!(await callApi("stop_timer",!!strict))?.ok)return toast("Unable to end session.");

  toast("Study session ended.");
  syncLoop();
});

document.getElementById("testRingBtn").addEventListener("click", async () => {
  await callApi("trigger_test_ring");
  syncLoop();
});

document.getElementById("silenceAlarmBtn").addEventListener("click", async () => {
  await callApi("silence_alarm");
  syncLoop();
});

document.getElementById("closeBlockedNowBtn").addEventListener("click", async () => {
  if (!confirm("Force-close all listed apps now? Unsaved work may be lost.")) return;
  const closed = await callApi("enforce_blocked_now");
  toast(closed && closed.length ? `Closed: ${closed.join(", ")}` : "No blocked apps currently running.");
});

document.getElementById("addWebBtn").addEventListener("click", async () => {
  const val = document.getElementById("allowedWebInput").value.trim();
  if (!val) return;
  await callApi("add_allowed_website", val);
  document.getElementById("allowedWebInput").value = "";
  syncLoop();
});

document.getElementById("addYtBtn").addEventListener("click", async () => {
  const val = document.getElementById("allowedYtInput").value.trim();
  if (!val) return;
  await callApi("add_allowed_yt", val);
  document.getElementById("allowedYtInput").value = "";
  syncLoop();
});

document.getElementById("saveKeysBtn").addEventListener("click", async () => {
  const ntfy = document.getElementById("ntfyTopicInput").value.trim();
  await callApi("save_keys", ntfy);
  toast("Phone alerts saved.");
});

document.getElementById("registerFirefoxBtn").addEventListener("click", async () => {
  const res = await callApi("register_firefox_host");
  toast(res.message);
});

window.addEventListener("DOMContentLoaded", initApp);

`````

</details>

<details>
<summary>ui/catalog.js</summary>

`````javascript
const $=id=>document.getElementById(id);
const svg=d=>'<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
const icons=['M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0M10 1h4M12 13l3-4','M12 2 3 6v6q0 6 9 10 9-4 9-10V6zM8 12l3 3 5-6','M12 2Q12 12 2 12q10 0 10 10 0-10 10-10Q12 12 12 2M19 2v5m-2.5-2.5h5','M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0'];
const glyphs={focus:icons[0],apps:icons[1],firefox:icons[3],
  plan:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M8 14h3M14 14h2M8 17h3',
  stats:'M4 20V9m5 11V4m5 16v-7m5 7V7',
  mix:'M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4',
  look:'M3 4h18v16H3zM3 16l5-5 5 5 3-3 5 5M17 8a1 1 0 1 0-2 0 1 1 0 1 0 2 0'};
document.querySelectorAll('nav button').forEach(b=>b.insertAdjacentHTML('afterbegin',svg(glyphs[b.dataset.tab])));
$('startTimerBtn').insertAdjacentHTML('afterbegin',svg('M6 4v16l14-8z').replace('fill="none"','fill="currentColor"'));
$('minutesInput').oninput=updateTimerVisuals;
function updateTimerVisuals(){
  const active=appState.timer_active, mins=Number($('minutesInput').value);
  const t=active?appState.session||{}:preferences();
  const sec=t.stopwatch?(active?Math.max(0,Math.floor((t.pause_at||Date.now()/1000)-t.start-t.paused)):0):active?appState.remaining_seconds:Math.min(480,Math.max(0,Math.floor(mins)))*60;
  const time=formatHMS(sec);
  $('countdownText').textContent=sec<3600?time.slice(3):time;
  const phase=t.pause_at?'Paused':t.phase==='Break'?'Break':t.phase==='Reading'?'Reading':t.mode==='Exam'?'Writing':t.stopwatch?'Stopwatch':'Focus';
  $('ringSub').textContent=active?phase+(t.rounds>1?' / '+t.round+' of '+t.rounds:''):(t.subject==='General'?'':t.subject+' / ')+(t.stopwatch?'Stopwatch':t.mode==='Deep'?'Focus timer':t.mode);
  $('statusPill').textContent=active?phase+' '+time:'Ready';
  $('extend').hidden=!active||t.stopwatch;
  $('ringSub').disabled=active;
  document.querySelector('.presets').hidden=!!t.stopwatch;
  $('focusClock').dataset.phase=active && (phase!=='Focus' || t.rounds>1)?$('ringSub').textContent:'';
  document.body.classList.toggle('working',active && phase!=='Break');
  $('statusPill').classList.toggle('active',active);
  $('startTimerBtn').hidden=active;
  $('stopTimerBtn').hidden=!active;
  $('showClock').hidden=!active;
  $('focusClock').textContent=$('countdownText').textContent;
  if(!active) leaveClock();
  $('minutesInput').disabled=active;
  document.querySelectorAll('.preset-chip').forEach(b=>{
    b.disabled=active;
    b.classList.toggle('active',Number(b.dataset.mins)===mins);
  });
  $('progress').style.width=active&&!t.stopwatch?Math.min(100,100*sec/(t.end_timestamp-t.start-t.paused))+'%':'0';
}
let scanning=false, games={};
const blockedNames=()=>JSON.parse(lastSigs.blocked||'[]');
function row(app,action,handler){
  const el=document.createElement('div');
  el.className='list-row';
  const icon=document.createElement(app.icon?'img':'span');
  icon.className='app-icon';
  if(app.icon) icon.src=app.icon;
  else icon.textContent=app.name[0].toUpperCase();
  const label=document.createElement('div');
  label.textContent=app.name;
  const sub=document.createElement('small');
  sub.textContent=(app.running?'Running / ':'')+app.exe;
  label.append(sub);
  const b=document.createElement('button');
  b.textContent=action;
  b.disabled=!handler;
  b.onclick=handler;
  el.append(icon,label,b);
  return el;
}
function renderBlocked(items){
  $('total').textContent=items.length;
  const list=$('blockedAppsList');
  list.replaceChildren();
  items.forEach(exe=>{
    const app=cachedRunningApps.find(a=>a.exe.toLowerCase()===exe.toLowerCase())||{name:exe.slice(0,-4),exe};
    list.append(row(app,'Remove',()=>removeBlockedApp(exe)));
  });
  if(!items.length) list.innerHTML='<div class="empty-state">Add apps to close during focus.</div>';
}
function renderRunningApps(){
  const q=$('appSearchInput').value.toLowerCase().trim();
  const running=$('running').getAttribute('aria-pressed')==='true';
  const blocked=new Set(blockedNames().flatMap(x=>games[x.toLowerCase()]||[x]).map(x=>x.toLowerCase()));
  const apps=cachedRunningApps.filter(a=>(!running||a.running)&&(a.name+' '+a.exe).toLowerCase().includes(q));
  $('runningAppsList').replaceChildren(...apps.map(a=>blocked.has(a.exe.toLowerCase())
    ?row(a,'On list',null):row(a,'+ Block',()=>blockApp(a.exe,a.name))));
  $('scan').textContent=scanning?'Scanning Windows...':apps.length?apps.length+' results including game presets':'No matches. Browse for an .exe or type its name.';
}
async function catalog(refresh=false){
  scanning=true;
  $('refreshAppsBtn').disabled=true;
  renderRunningApps();
  try {
    const data=await callApi('app_catalog',refresh);
    games=data.games;
    const presets=Object.values(games).map(([exe,...other])=>{
      const matches=data.apps.filter(a=>[exe,...other].some(n=>n.toLowerCase()===a.exe.toLowerCase()));
      return {exe,name:exe.toLowerCase()==='valorant.exe'?'VALORANT':'Roblox',running:matches.some(a=>a.running),icon:matches.find(a=>a.icon)?.icon};
    });
    cachedRunningApps=[...presets,...data.apps.filter(a=>!presets.some(p=>p.exe.toLowerCase()===a.exe.toLowerCase()))];
    scanning=!data.ready;
    renderBlocked(blockedNames());
    renderRunningApps();
    if(scanning) setTimeout(()=>catalog(),1000);
  } catch {
    scanning=false;
    $('scan').textContent='Scan failed. Refresh or choose an .exe.';
  }
  $('refreshAppsBtn').disabled=scanning;
}
$('running').onclick=()=>{
  $('running').setAttribute('aria-pressed',$('running').getAttribute('aria-pressed')!=='true');
  renderRunningApps();
};
$('browse').onclick=()=>$('picker').click();
$('picker').onchange=async()=>{
  for(const f of Array.from($('picker').files)){
    if(/\.exe$/i.test(f.name)) await blockApp(f.name);
    else toast('Choose an .exe file.');
  }
  $('picker').value='';
};
$('refreshAppsBtn').onclick=()=>catalog(true);
$('appSearchInput').oninput=renderRunningApps;
$('addCustomExeBtn').onclick=async()=>{
  const input=$('customExeInput');
  if(input.value.trim()){
    await blockApp(input.value.trim());
    input.value='';
  }
};
$('customExeInput').onkeydown=e=>{if(e.key==='Enter') $('addCustomExeBtn').click();};

`````

</details>

<details>
<summary>ui/studio.js</summary>

`````javascript
const localPrefs = (key,base)=>JSON.parse(localStorage.getItem(key)||'null')||base;
const storePrefs = (key,data)=>localStorage.setItem(key,JSON.stringify(data));
const preferences=()=>localPrefs('sessionOptions',{subject:'General',mode:'Deep',rounds:1});
const navigate=tab=>document.querySelector('[data-tab="'+tab+'"]').click();
const fields=['subject','mode','rounds','rest','long','reading','idle','paper'];
const goals=localPrefs('subjectGoals',{});
const dayKey=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
const durationText=seconds=>seconds>0 && seconds<60 ? Math.floor(seconds)+"s" : Math.floor(seconds/3600)+'h '+Math.floor(seconds%3600/60)+'m';
const dateTime=ts=>new Date(ts*1000).toLocaleString([], {month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
let lastStats='',lastPlan='',notice=Date.now()/1000-3,latest;
function line(parent,title,value,detail=''){
  const row=document.createElement('div'),text=document.createElement('div'),note=document.createElement('small'),side=document.createElement('b');
  row.className='list-row';
  text.textContent=title;
  note.textContent=detail;
  text.append(note);
  side.textContent=value;
  row.append(text,side);
  $(parent).append(row);
  return row;
}
function readPlan(){
  const prefs=Object.fromEntries(fields.map(k=>[k,$(k).value]));
  prefs.stopwatch=$('clockType').value==='Stopwatch' && prefs.mode!=='Exam';
  return prefs;
}
function modeUI(){
  const {mode,stopwatch}=readPlan(), exam=mode==='Exam';
  $('clockType').disabled=exam;
  if(exam)$('clockType').value='Countdown';
  $('cycles').hidden=exam||stopwatch;
  $('examFields').hidden=!exam;
  $('idleLabel').hidden=exam;
  $('durationLabel').hidden=stopwatch;
  $('modeHint').textContent={
    Light:'A reminder when a listed app opens. No forced closures.',
    Balanced:'Closes listed apps. Applies your blocked sites and YouTube preferences with the extension.',
    Deep:'Closes listed apps and applies your browser allowlist with the extension.',
    Exam:'Closes listed apps and blocks external websites in browser. Reading time comes before writing.'
  }[mode];
  $('planHint').textContent=stopwatch?'Count up until you stop, for up to 24 hours.':exam?'browser filtering requires the extension. Press Escape and choose End session to leave.':'Between rounds, blocking pauses. Long breaks follow every fourth round. Idle pause suspends the clock and blocking until input resumes.';
}
function initStudio(s){
  for(const id of ['subject','goalSubject']){
    $(id).replaceChildren(...s.subjects.map(n=>new Option(n,n)));
  }
  const pref=preferences();
  for(const key of fields)if(pref[key]!==undefined)$(key).value=pref[key];
  $('duration').value=$('minutesInput').value=localStorage.getItem('nextMinutes')||s.duration_minutes||45;
  $('clockType').value=pref.stopwatch?'Stopwatch':'Countdown';
  $('goalSubject').onchange();
  modeUI();
}
$('clockType').onchange=$('mode').onchange=modeUI;
$('ringSub').onclick=()=>navigate('plan');
$('extend').onclick=async()=>{await callApi('extend_timer');await syncLoop();toast('Added five minutes.');};
$('preferences').onsubmit=e=>{
  e.preventDefault();
  storePrefs('sessionOptions',readPlan());
  localStorage.setItem('nextMinutes',$('duration').value);
  $('minutesInput').value=$('duration').value;
  updateTimerVisuals();
  navigate('focus');
  toast(appState.timer_active?'Saved for your next session.':'Session ready.');
};
$('kind').onchange=()=>{
  $('automatic').hidden=$('kind').value!=='Session';
  $('spaced').hidden=$('kind').value!=='Revision';
};
$('schedule').onsubmit=async e=>{
  e.preventDefault();
  if(!$('preferences').reportValidity())return;
  const when=new Date($('when').value);
  if(when.getTime()<=Date.now())return toast('Choose a future time.');
  const kind=$('kind').value;
  for(const offset of kind==='Revision'&&$('repeat').checked?[0,1,3,7]:[0]){
    const at=new Date(when);
    at.setDate(at.getDate()+offset);
    const ok=await callApi('edit_agenda',{at:at.getTime()/1000,kind,auto:kind==='Session'&&$('auto').checked,title:$('planName').value,minutes:$('duration').value,prefs:readPlan()});
    if(!ok)return toast('Could not save this event.');
  }
  $('schedule').reset();
  $('kind').onchange();
  await syncLoop();
  toast('Added to your agenda.');
};
async function switchList(name){
  if(name.trim()&&await callApi('switch_profile',name)){
    $('newProfile').value='';
    await syncLoop();
  }
}
$('addProfile').onclick=()=>switchList($('newProfile').value);
$('profile').onchange=()=>switchList($('profile').value);
function updateStudio(s){
  const previous=latest; latest=s;
  updatePlus(s,previous);
  if(s.notice && s.notice[0]>notice){
    notice=s.notice[0]; toast(s.notice[1]);
  }
  const stamp=JSON.stringify([s.agenda,s.profile,s.profiles,dayKey(new Date())]);
  if(stamp!==lastPlan){
    lastPlan=stamp;
    $('profile').replaceChildren(...s.profiles.map(n=>new Option(n,n)));
    $('profile').value=s.profile;
    $('agenda').textContent=s.agenda.length?'':'No events scheduled.';
    for(const event of [...s.agenda].sort((a,b)=>Number(a.fired)-Number(b.fired)||a.at-b.at)){
      const days=Math.ceil((event.at*1000-Date.now())/86400000);
      const tag=event.fired?'Past':event.kind==='Exam'?days+'d':event.auto?'Auto':event.kind;
      const row=line('agenda',event.title,tag,event.subject+' · '+dateTime(event.at));
      const remove=document.createElement('button');
      remove.textContent='Remove';
      remove.onclick=async()=>{await callApi('edit_agenda',event.id);await syncLoop();};
      row.append(remove);
    }
  }
  const stats=JSON.stringify([s.history.length,s.history.at(-1),s.slack_events?.at(-1),dayKey(new Date())]);
  if(stats!==lastStats){lastStats=stats;drawStats(s);}
}
$('goalSubject').onchange=()=>$('goal').value=goals[$('goalSubject').value]||60;
$('setGoal').onclick=()=>{
  if(!$('goal').reportValidity()||!$('goal').value)return;
  goals[$('goalSubject').value]=Number($('goal').value);
  storePrefs('subjectGoals',goals);
  drawStats(latest);
};
function drawStats(s){
  const days={},hours=Array(24).fill(0),subjects={},counts=new Map();
  const now=new Date(),today=dayKey(now);
  let best=0,done=0,total=0,issues=0,papers=0;
  for(const h of s.history){
    const start=new Date(h.start*1000),day=dayKey(start);
    days[day]=(days[day]||0)+h.seconds;
    hours[start.getHours()]+=h.seconds;
    total+=h.seconds;
    if(day===today)subjects[h.subject]=(subjects[h.subject]||0)+h.seconds;
    if(h.completed){done++;best=Math.max(best,h.seconds);if(h.mode==='Exam')papers++;}
    issues+=h.incidents;
  }
  const ago=n=>new Date(now.getFullYear(),now.getMonth(),now.getDate()-n);
  let streak=0;
  const skip=days[today]?0:1;
  let offset=skip;
  while(days[dayKey(ago(offset))] || ago(offset).getDay()===Number($('offDay').value)){
    if(days[dayKey(ago(offset))])streak++;
    offset++;
  }
  $('today').textContent=durationText(days[today]||0);
  $('streak').textContent=streak+' day streak';
  for(const id of ['week','heat','history','patterns','distribution','interruptions'])$(id).replaceChildren();
  const week=Array.from({length:7},(_,i)=>days[dayKey(ago(6-i))]||0);
  const weekSum=week.reduce((a,b)=>a+b,0);
  for(let i=83;i>=0;i--){
    const date=ago(i),v=days[dayKey(date)]||0;
    const cell=document.createElement('span');
    cell.tabIndex=0;cell.role='button';cell.onclick=()=>explore(date);cell.onkeydown=e=>{if(e.key==='Enter')explore(date)};
    cell.title=date.toLocaleDateString()+' · '+durationText(v);
    cell.style.opacity=.14+Math.min(.86,v/10800);
    cell.setAttribute('aria-label',cell.title);$('heat').append(cell);
    if(i<7){
      const bar=document.createElement('div');
      bar.title=cell.title;
      const stick=document.createElement('i');
      stick.style.height=Math.max(4,78*v/Math.max(60,...week))+'px';
      bar.append(stick,date.toLocaleDateString([],{weekday:'short'}));
      $('week').append(bar);
    }
  }
  $('weekText').textContent='Last 7 days · '+durationText(weekSum);
  const xp=Math.floor(total/60)+done*10;
  $('xp').textContent=xp+' XP';
  const size=Math.min(1,.45+xp/450);
  $('garden').innerHTML='<svg viewBox="0 0 300 140" width="100%" height="135" aria-label="Your focus plant"><ellipse cx="150" cy="130" rx="58" ry="5" fill="#08172755"/><g transform="translate(150 94) scale('+size+')"><path d="M0 0 Q-8 -42 8 -82" fill="none" stroke="#cbf7cb" stroke-width="4"/><path d="M0 -27 Q-48 -21 -56 -66 Q-8 -67 0 -27" fill="#7dcaa1"/><path d="M1 -46 Q8 -89 57 -78 Q50 -38 1 -46" fill="#bbecad"/>'+(xp>=60?'<circle cy="-80" cx="8" r="12" fill="#ffca86"/>':'')+'</g><path d="M114 89H186L176 129H124Z" fill="#ebae90"/><rect x="109" y="84" width="82" height="11" rx="5" fill="#ffdbc0"/></svg>';
  $('awards').textContent=[done?'First finish':'',best>=3600?'Deep hour':'',papers?'Paper finisher':'',streak>=3?'Three-day streak':''].filter(Boolean).join('  ·  ')||'Finish your first session to earn a badge.';
  $('challenge').textContent='Weekly challenge · '+Math.min(300,Math.floor(weekSum/60))+' / 300 min. Earn 1 XP per minute and 10 per finish.';
  for(const subject of new Set([...Object.keys(goals),...Object.keys(subjects)])){
    const mins=Math.floor((subjects[subject]||0)/60),goal=goals[subject];
    line('distribution',subject,mins+(goal?' / '+goal:'')+' min');
    if(goal){
      const bar=document.createElement('progress');bar.max=goal;bar.value=mins;
      $('distribution').append(bar);
    }
  }
  if(!$('distribution').children.length)$('distribution').textContent='Set a target for your first subject.';
  line('patterns','Longest finish',durationText(best));
  line('patterns','Most time by start hour',total?hours.indexOf(Math.max(...hours))+':00':'—');
  line('patterns','Finished sessions',done+' / '+s.history.length);
  line('patterns','Focus score',s.history.length?Math.round(100*done/(s.history.length+issues))+'%':'—','Finishes divided by sessions plus interruptions');
  line('patterns','Exam papers completed',papers);
  for(const e of s.slack_events||[])if(e.reason==='Blocked app launched')counts.set(e.detail,(counts.get(e.detail)||0)+1);
  for(const [name,count] of [...counts].sort((a,b)=>b[1]-a[1]).slice(0,3))line('interruptions',name,count+' blocked');
  for(const h of s.history.slice(-20).reverse())line('history',h.subject+(h.paper?' · '+h.paper:''),durationText(h.seconds),dateTime(h.start)+' · '+h.mode+' · '+(h.completed?'Finished':'Stopped'));
  if(!s.history.length)$('history').textContent='Your study history starts with your next session.';
}

`````

</details>

<details>
<summary>ui/ambience.js</summary>

`````javascript
const appearance=localPrefs('appearance',{});
appearance.eco ??= navigator.hardwareConcurrency<=4 || navigator.deviceMemory<=4;
function applyLook(){
  const {font,weather,cinema,glow,companion,eco}=appearance;
  const root=document.body;
  root.dataset.font=font||'Modern';
  root.dataset.weather=weather||'Fireflies';
  root.style.setProperty('--clock',({Book:'Palatino Linotype,serif',Digital:'Consolas,monospace',Serif:'Georgia,serif'})[font]||'"Segoe UI",sans-serif');
  root.style.setProperty('--weight',font==='Light'?250:500);
  root.classList.toggle('cinema',!!cinema);
  root.classList.toggle('glowing',!!glow);
  root.classList.toggle('eco',!!eco);
  $('friend').hidden=!companion;
  $('motion').disabled=!!eco;
  if(eco&&media?.tagName==='VIDEO')media.pause();
  playState();
}
$('friend').innerHTML='<svg width="72" height="68" viewBox="0 0 72 68"><ellipse cx="36" cy="61" rx="27" ry="4" fill="#12182c55"/><path d="M36 27Q16 31 12 10Q30 8 36 27Q43 6 61 7Q56 28 36 27" fill="#b8efad"/><path d="M9 47Q9 22 36 22T63 47Q63 61 36 61T9 47" fill="#fff1d7"/><g fill="#39283c"><circle cx="25" cy="41" r="3"/><circle cx="47" cy="41" r="3"/></g><path d="M32 46q4 5 8 0" fill="none" stroke="#39283c" stroke-width="2"/></svg>';
for(const id of ['font','weather','cinema','glow','companion','eco']){
  const el=$(id),prop=el.type==='checkbox'?'checked':'value';
  if(id in appearance)el[prop]=appearance[id];
  el.onchange=()=>{
    appearance[id]=el[prop];
    storePrefs('appearance',appearance);
    applyLook();
  };
}
applyLook();

const tracks=[
  ['Rain','Fine drops over a steady shower','M4 12a4 4 0 0 1 2-8 6 6 0 0 1 11 2 4 4 0 0 1 2 7M8 13l-2 5m7-4-2 6m7-5-2 4'],
  ['Embers','Low rumble with soft crackles','M13 2C15 9 4 10 5 16a7 7 0 0 0 14-2l-2-5-2 3Q17 7 13 2Z'],
  ['Brown noise','Steady, bass-heavy sound','M3 12q4-15 9 0t9 0'],
  ['Shore','Slow waves washing in and out','M2 7q3-3 6 0t6 0 6 0M2 12q3-3 6 0t6 0 6 0M2 17q3-3 6 0t6 0 6 0'],
  ['Breeze','Air drifting through trees','M2 9h12a3 3 0 1 0-3-3M4 13h15a2 2 0 1 0-2-2M3 17h10a2 2 0 1 1-2 2'],
  ['Chimes','Sparse, soft bell tones','M9 17V5l11-2v13M9 5v4l11-2M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0']
];
let audio,bus;
const levels=localPrefs('soundLevels',[25,35,0,15,0,0,0]), gains=[];
if(levels.length>tracks.length+1){
  levels.length=tracks.length+1;
  storePrefs('soundLevels',levels);
}
while(levels.length<=tracks.length)levels.push(0);
function soundBuffer(i){
  const rate=24000, size=rate*(appearance.eco?8:16);
  const buffer=audio.createBuffer(1,size,rate), samples=buffer.getChannelData(0);
  let low=0,smoothed=0,burst=0,pitch=0,age=0;
  for(let j=0;j<size;j++){
    const t=j/rate,noise=Math.random()*2-1;
    low=.985*low+.015*noise;
    smoothed=.8*smoothed+.2*noise;
    burst*=.996;
    if(Math.random()<.0004)burst=Math.random();
    let v=0;
    if(i===0)v=(noise-smoothed)*.17+smoothed*.34+burst*noise*.24;
    if(i===1)v=low*1.6+burst**3*noise*.4;
    if(i===2)v=low*2.6;
    if(i===3)v=smoothed*(.31+.25*Math.sin(t*Math.PI/4));
    if(i===4)v=(low*1.3+smoothed*.12)*(.7+.3*Math.sin(t*3*Math.PI/8));
    if(i===5){
      if(j%(rate*4)===0){pitch=[392,523.25,440,329.63][j/(rate*4)];age=0;}
      age+=1/rate;
      v=Math.sin(age*pitch*2*Math.PI)*.35*Math.min(1,age*12)*Math.exp(-1.55*age);
    }
    samples[j]=v*Math.min(1,j/260,(size-j)/260);
  }
  return buffer;
}
function changeLevel(el,i){
  el.value=levels[i];
  const output=el.parentNode.querySelector('output');
  if(output)output.value=el.value+'%';
  el.oninput=()=>{
    levels[i]=Number(el.value);
    storePrefs('soundLevels',levels);
    if(output)output.value=el.value+'%';
    if(audio){
      if(i && levels[i])startTrack(i-1);
      (i?gains[i-1]:bus).gain.setTargetAtTime(levels[i]/100,audio.currentTime,.04);
    }
  };
}
tracks.forEach(([name,description,icon],i)=>{
  const tile=document.createElement('div');
  tile.className='tech-card track';
  tile.innerHTML=svg(icon)+'<h2>'+name+'</h2><small>'+description+'</small><div class="strip"><input type="range" aria-label="'+name+'"><output></output></div>';
  $('tracks').append(tile);
  changeLevel(tile.querySelector('input'),i+1);
});
changeLevel($('master'),0);
const sources=[];
function startTrack(i){
  if(sources[i])return;
  const src=audio.createBufferSource();
  src.buffer=soundBuffer(i);
  src.loop=true;
  if(i===0){
    const pan=audio.createStereoPanner(),lfo=audio.createOscillator(),depth=audio.createGain();
    lfo.frequency.value=.056;depth.gain.value=.52;
    lfo.connect(depth).connect(pan.pan);lfo.start();src.connect(pan).connect(gains[i]);
  }else src.connect(gains[i]);
  src.start();
  sources[i]=src;
}
$('sound').onclick=async()=>{
  if(!audio){
    audio=new AudioContext();
    bus=audio.createGain();
    bus.gain.value=levels[0]/100;
    bus.connect(audio.createDynamicsCompressor()).connect(audio.destination);
    tracks.forEach((_,i)=>{
      gains[i]=audio.createGain();
      gains[i].gain.value=levels[i+1]/100;
      gains[i].connect(bus);
      if(levels[i+1])startTrack(i);
    });
    await audio.resume();
  }else if(audio.state==='running')await audio.suspend();
  else await audio.resume();
  $('sound').textContent=audio.state==='running'?'Pause mix':'Play mix';
  $('view-mix').classList.toggle('playing',audio.state==='running');
};
$('resetMix').onclick=()=>{
  [$('master'),...document.querySelectorAll('#tracks input')].forEach((node,i)=>{
    node.value=[25,35,0,15,0,0,0][i]||0;
    node.oninput();
  });
};

`````

</details>

<details>
<summary>ui/wallpaper.js</summary>

`````javascript
const scene = $('scene'), motion = $('motion');
let still = localStorage.getItem('motion') === 'off' ||
  (!localStorage.getItem('motion') && matchMedia('(prefers-reduced-motion: reduce)').matches);
let media, objectURL;
for(let i=0;i<34;i++){
  const dot=document.createElement('i');
  dot.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*19+'s;animation-duration:'+(8+Math.random()*11)+'s';
  dot.style.setProperty('--delay',dot.style.animationDelay);
  dot.style.setProperty('--speed',dot.style.animationDuration);
  dot.style.animationDuration='';
  $('fireflies').append(dot);
}
function playState(){
  const pause = still || document.hidden || document.body.classList.contains('eco');
  scene.classList.toggle('still',pause);
  motion.innerHTML = svg(still?'M6 4v16l14-8z':'M8 5v14M16 5v14');
  motion.title = still?'Play wallpaper':'Pause wallpaper';
  motion.setAttribute('aria-label',motion.title);
  if(media?.tagName==='VIDEO'){
    if(pause||$('world').value) media.pause();
    else media.play().catch(e=>{if(e.name!=='AbortError')toast('Use Play to start your wallpaper.');});
  }
  if(media?.tagName==='IMG'){
    const frame = $('freeze');
    if(pause && !frame && /\.(gif|webp)$/i.test(media.srcName||'')){
      const c=document.createElement('canvas');
      c.id='freeze';
      const ratio=Math.min(1,1920/Math.max(media.naturalWidth,media.naturalHeight));
      c.width=Math.max(1,Math.round(media.naturalWidth*ratio));
      c.height=Math.max(1,Math.round(media.naturalHeight*ratio));
      c.getContext('2d').drawImage(media,0,0,c.width,c.height);
      scene.append(c);
      media.hidden=true;
    }else if(!pause){frame?.remove();media.hidden=false;}
  }
}
motion.onclick=()=>{
  still=!still;
  localStorage.setItem('motion',still?'off':'on');
  playState();
};
document.addEventListener('visibilitychange',playState);

playState();
function storage(file,key="selected"){
  return new Promise((resolve,reject)=>{
    const open=indexedDB.open('StudyGuardWallpapers',1);
    open.onupgradeneeded=()=>open.result.createObjectStore('files');
    open.onerror=()=>reject(open.error);
    open.onsuccess=()=>{
      const db=open.result;
      const tx=db.transaction('files',file===undefined?'readonly':'readwrite');
      const files=tx.objectStore('files');
      const request=file===undefined?files.get(key):file?files.put(file,key):files.delete(key);
      tx.oncomplete=()=>resolve(request.result);
      tx.onabort=()=>reject(tx.error);
      db.close();
    };
  });
}
let revision=0;
async function showMedia(file,save,preset='local'){
  const request=++revision;
  let next,url;
  if(file){
    const video=/\.(mp4|webm)$/i.test(file.name);
    if(!video && !/\.(gif|webp|jpe?g|png)$/i.test(file.name)) return toast('Choose a supported image or video.');
    next=document.createElement(video?'video':'img');
    next.srcName=file.name;
    next.loop=next.muted=next.playsInline=true;
    url=URL.createObjectURL(file);
    try{
      await new Promise((resolve,reject)=>{
        next.onloadeddata=next.onload=resolve;
        next.onerror=reject;
        next.src=url;
      });
    }catch{
      URL.revokeObjectURL(url);
      return toast('Cannot read this file. Try an H.264 MP4 or a GIF.');
    }
  }
  if(request!==revision){if(url)URL.revokeObjectURL(url);return;}
  if(save){
    window.clearWorld?.();
    try{ await storage(file); }
    catch{ if(url) URL.revokeObjectURL(url); return toast('Could not save wallpaper. Check free space.'); }
  }
  if(request!==revision){if(url)URL.revokeObjectURL(url);return;}
  media?.pause?.();
  media?.remove();
  $('freeze')?.remove();
  if(objectURL) URL.revokeObjectURL(objectURL);
  media=next;
  objectURL=url;
  $('fireflies').hidden=!!file;
  if(media) scene.append(media);
  const selected=file?'local':preset==='sunset'?'sunset':'lake';
  scene.dataset.scene=selected;
  localStorage.setItem('wallpaperScene',selected);
  document.querySelectorAll('[data-scene].sceneChoice').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scene===selected));
  $('wallName').textContent=file?.name || (selected==='lake'?'Lake Como':'Animated sunset');
  motion.hidden=!!file && /\.(jpe?g|png)$/i.test(file.name);
  playState();
}
$('chooseMedia').onclick=()=>$('mediaFile').click();
$('mediaFile').onchange=e=>{
  const file=e.target.files[0];
  if(file) showMedia(file,true);
  e.target.value='';
};
$('resetMedia').onclick=()=>showMedia(null,true,'lake');
const savedScene=localStorage.getItem('wallpaperScene')||'local';
async function selectWallpaper(value){
  if(value!=='local') return showMedia(null,false,value);
  const before=revision;
  try{
    const file=await storage();
    if(before!==revision)return;
    if(file) await showMedia(file,false);
    else await showMedia(null,false,'lake');
  }catch{
    toast('Wallpaper could not be loaded.');
  }
}
document.querySelectorAll('.landscapes button').forEach(b=>{
  b.classList.add('sceneChoice');
  b.onclick=async()=>{
    window.clearWorld?.();
    if(b.dataset.scene==='local'){
      try{
        const file=await storage();
        if(!file)return $('mediaFile').click();
        return showMedia(file,false);
      }catch{return $('mediaFile').click();}
    }
    selectWallpaper(b.dataset.scene);
  };
});
$('shade').value=localStorage.getItem('wallpaperShade')||'10';
$('shade').oninput=()=>{
  const value=$('shade').value;
  $('shadeValue').value=value+'%';
  scene.style.setProperty('--shade',value/100);
  localStorage.setItem('wallpaperShade',value);
};
$('shade').oninput();
selectWallpaper(savedScene);

if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
  for(const pane of document.querySelectorAll('.tech-card,.dock,.presets')){
    pane.onpointermove=event=>{
      if(document.body.classList.contains('eco'))return;
      const rect=pane.getBoundingClientRect();
      pane.style.setProperty('--x',event.clientX-rect.left+'px');
      pane.style.setProperty('--y',event.clientY-rect.top+'px');
    };
    pane.onpointerleave=()=>pane.style.removeProperty('--x');
  }
}

`````

</details>

<details>
<summary>ui/lens.js</summary>

`````javascript
// A rounded lens bends the backdrop at its edge. Red and green encode
// horizontal and vertical sampling offsets. The centre stays neutral.
function lensMap(width,height,radius){
  const canvas=document.createElement('canvas');
  canvas.width=width;
  canvas.height=height;
  const ctx=canvas.getContext('2d');
  const pixels=ctx.createImageData(width,height);
  const rim=Math.min(radius*.79,23);
  for(let y=0;y<height;y++){
    const dy=y+.5-Math.max(radius,Math.min(height-radius,y+.5));
    for(let x=0;x<width;x++){
      const dx=x+.5-Math.max(radius,Math.min(width-radius,x+.5));
      const d=Math.hypot(dx,dy);
      const t=Math.max(0,Math.min(1,(radius-d)/rim));
      const bend=d?Math.pow(1-t,2.2)*127/d:0;
      const i=4*(y*width+x);
      pixels.data[i]=128-dx*bend;
      pixels.data[i+1]=128-dy*bend;
      pixels.data[i+3]=255;
    }
  }
  ctx.putImageData(pixels,0,0);
  return canvas.toDataURL();
}

const ns='http://www.w3.org/2000/svg';
const filters=document.createElementNS(ns,'svg');
filters.style.cssText='position:fixed;width:0;height:0;pointer-events:none';
filters.setAttribute('aria-hidden','true');
document.body.append(filters);
const lensObserver=new ResizeObserver(entries=>{
  for(const {target:pane} of entries){
    const w=pane.offsetWidth,h=pane.offsetHeight;
    if(!w||!h||appearance.eco)continue;
    const radius=Math.min(parseFloat(getComputedStyle(pane).borderRadius),w/2,h/2);
    const size=[w,h,radius].join('-');
    if(pane.dataset.lensSize===size)continue;
    pane.dataset.lensSize=size;
    const filter=$(pane.dataset.lens);
    const strength=Math.min(radius*1.7,58);
    filter.innerHTML='<feImage href="'+lensMap(w,h,radius)+'" x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="offsets"/>'+
      '<feDisplacementMap in="SourceGraphic" in2="offsets" scale="'+strength+'" xChannelSelector="R" yChannelSelector="G"/>';
    pane.style.setProperty('--lens','url(#'+filter.id+')');
  }
});
// Only the persistent dock needs a generated displacement image.
document.querySelectorAll('.dock').forEach((pane,i)=>{
  const filter=document.createElementNS(ns,'filter');
  filter.id='lens'+i;
  filter.setAttribute('color-interpolation-filters','sRGB');
  for(const key of ['x','y','width','height'])filter.setAttribute(key,key.length===1?'0%':'100%');
  filters.append(filter);
  pane.dataset.lens=filter.id;
  lensObserver.observe(pane);
});

`````

</details>

<details>
<summary>ui/dusk.svg</summary>

`````xml
<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="410" viewBox="0 -50 1120 410" preserveAspectRatio="xMidYMid meet">
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#544169"/><stop offset=".3" stop-color="#de7d80"/><stop offset=".61" stop-color="#ffc284"/><stop offset="1" stop-color="#5c3857"/></linearGradient>
<radialGradient id="glow"><stop stop-color="#ffec9c"/><stop offset="1" stop-color="#ff9167" stop-opacity="0"/></radialGradient>
<path id="fir" d="M0 0L-3 16 -1 15 -6 25 -3 24 -9 35 -4 33 -12 44 -6 42 -15 54 -9 52 -17 62 -2 60 -2 68 2 68 2 60 16 62 9 52 15 54 6 42 12 44 4 33 9 35 3 24 6 25 1 15 3 16Z"/>
</defs><path fill="url(#sky)" d="M0 -50H1120V360H0Z"/><circle cx="785" cy="144" r="230" fill="url(#glow)"/><circle cx="785" cy="144" r="66" fill="#fff1bb"/><path fill="#ffceae" opacity=".14" d="M607 144l138 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M470 136l109 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M326 148l56 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M547 75l102 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M394 111l137 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M720 126l107 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M983 41l70 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M684 30l156 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M824 30l102 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M638 42l43 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M677 26l99 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M723 34l143 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M324 40l134 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M475 75l98 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M656 84l91 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M696 24l134 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M528 23l77 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M974 103l84 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M692 46l107 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M584 25l38 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M368 110l144 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M925 46l41 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M1088 68l43 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M770 101l96 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M670 58l89 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M674 110l83 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M588 152l36 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M925 74l133 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M885 94l105 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M483 18l125 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M507 31l134 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M786 20l93 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M427 135l58 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M1079 101l31 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M633 149l118 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M420 67l58 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M368 98l117 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M472 92l141 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M1040 40l30 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M1056 61l43 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M961 52l121 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M870 56l85 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M533 127l60 -4 -26 3 44 2Z"/><path fill="#ffceae" opacity=".14" d="M520 134l59 -4 -26 3 44 2Z"/><polygon fill="#c07178" points="0,245 0,21 4,25 8,26 12,31 16,36 20,40 24,39 28,41 32,40 36,44 40,44 44,46 48,45 52,46 56,50 60,50 64,49 68,49 72,50 76,52 80,54 84,59 88,60 92,60 96,66 100,66 104,67 108,69 112,65 116,68 120,68 124,67 128,60 132,64 136,63 140,56 144,60 148,58 152,53 156,56 160,56 164,56 168,52 172,58 176,53 180,54 184,60 188,57 192,56 196,57 200,58 204,56 208,59 212,56 216,54 220,53 224,50 228,55 232,50 236,54 240,52 244,53 248,52 252,55 256,55 260,59 264,63 268,67 272,66 276,68 280,74 284,72 288,74 292,78 296,79 300,84 304,79 308,85 312,84 316,83 320,85 324,91 328,89 332,92 336,93 340,98 344,103 348,106 352,107 356,111 360,116 364,120 368,120 372,119 376,127 380,124 384,126 388,124 392,124 396,125 400,128 404,126 408,129 412,126 416,129 420,126 424,129 428,133 432,130 436,132 440,131 444,138 448,136 452,136 456,138 460,136 464,139 468,136 472,133 476,132 480,129 484,132 488,126 492,127 496,126 500,122 504,125 508,124 512,126 516,126 520,127 524,125 528,125 532,126 536,125 540,129 544,132 548,129 552,132 556,128 560,129 564,129 568,132 572,128 576,130 580,126 584,130 588,129 592,133 596,129 600,132 604,139 608,139 612,140 616,147 620,148 624,153 628,154 632,154 636,157 640,164 644,166 648,163 652,170 656,170 660,170 664,172 668,172 672,170 676,174 680,176 684,181 688,180 692,185 696,187 700,187 704,192 708,196 712,199 716,199 720,205 724,205 728,202 732,208 736,206 740,208 744,204 748,206 752,205 756,203 760,202 764,203 768,205 772,203 776,203 780,204 784,205 788,203 792,203 796,198 800,202 804,201 808,197 812,195 816,195 820,190 824,189 828,183 832,180 836,179 840,176 844,170 848,167 852,164 856,162 860,159 864,157 868,156 872,155 876,159 880,155 884,158 888,155 892,158 896,155 900,153 904,153 908,151 912,150 916,149 920,147 924,146 928,143 932,147 936,146 940,143 944,145 948,141 952,145 956,146 960,149 964,151 968,151 972,154 976,154 980,152 984,153 988,154 992,159 996,157 1000,156 1004,157 1008,159 1012,155 1016,157 1020,153 1024,154 1028,154 1032,150 1036,155 1040,150 1044,150 1048,156 1052,152 1056,153 1060,157 1064,153 1068,155 1072,155 1076,150 1080,149 1084,152 1088,149 1092,146 1096,143 1100,139 1104,139 1108,130 1112,129 1116,126 1120,126 1124,245"/><polygon fill="#9c596c" points="0,245 0,27 4,24 8,23 12,24 16,27 20,26 24,22 28,25 32,23 36,20 40,22 44,25 48,27 52,24 56,28 60,31 64,28 68,32 72,35 76,38 80,43 84,48 88,46 92,49 96,53 100,56 104,55 108,59 112,60 116,63 120,61 124,62 128,65 132,66 136,68 140,72 144,75 148,78 152,76 156,81 160,84 164,87 168,88 172,91 176,94 180,95 184,98 188,102 192,101 196,98 200,99 204,99 208,102 212,96 216,96 220,101 224,98 228,96 232,99 236,96 240,101 244,103 248,99 252,102 256,106 260,102 264,103 268,106 272,100 276,100 280,102 284,102 288,99 292,98 296,95 300,96 304,91 308,91 312,88 316,89 320,90 324,87 328,92 332,90 336,95 340,92 344,96 348,97 352,97 356,101 360,101 364,100 368,101 372,101 376,103 380,99 384,99 388,103 392,100 396,106 400,108 404,105 408,107 412,114 416,112 420,118 424,119 428,127 432,127 436,132 440,133 444,139 448,141 452,138 456,141 460,144 464,145 468,144 472,149 476,146 480,151 484,153 488,152 492,154 496,159 500,161 504,163 508,161 512,165 516,168 520,171 524,174 528,177 532,176 536,174 540,174 544,176 548,179 552,173 556,178 560,171 564,170 568,171 572,168 576,169 580,172 584,172 588,171 592,171 596,169 600,170 604,171 608,171 612,173 616,170 620,172 624,171 628,169 632,168 636,169 640,167 644,165 648,167 652,162 656,162 660,161 664,164 668,164 672,163 676,160 680,164 684,169 688,166 692,171 696,173 700,174 704,178 708,176 712,182 716,179 720,184 724,184 728,184 732,184 736,183 740,185 744,189 748,189 752,188 756,193 760,195 764,200 768,203 772,206 776,205 780,211 784,214 788,216 792,220 796,221 800,217 804,221 808,218 812,218 816,215 820,216 824,216 828,215 832,211 836,210 840,211 844,209 848,212 852,209 856,207 860,210 864,207 868,211 872,208 876,211 880,206 884,208 888,206 892,202 896,203 900,200 904,197 908,192 912,186 916,187 920,180 924,180 928,175 932,173 936,170 940,170 944,170 948,169 952,162 956,166 960,164 964,161 968,163 972,158 976,159 980,158 984,154 988,149 992,147 996,144 1000,142 1004,138 1008,140 1012,135 1016,133 1020,132 1024,134 1028,130 1032,135 1036,136 1040,134 1044,134 1048,139 1052,137 1056,141 1060,140 1064,140 1068,140 1072,137 1076,137 1080,140 1084,137 1088,136 1092,139 1096,135 1100,136 1104,136 1108,139 1112,136 1116,138 1120,139 1124,245"/><polygon fill="#71425e" points="0,245 0,70 4,72 8,73 12,73 16,69 20,70 24,68 28,67 32,68 36,67 40,64 44,65 48,67 52,66 56,68 60,66 64,67 68,67 72,71 76,69 80,67 84,69 88,66 92,64 96,68 100,61 104,65 108,60 112,57 116,61 120,59 124,58 128,56 132,61 136,61 140,61 144,61 148,67 152,68 156,66 160,69 164,71 168,73 172,76 176,76 180,74 184,74 188,74 192,75 196,76 200,78 204,80 208,82 212,84 216,87 220,85 224,92 228,92 232,99 236,103 240,102 244,109 248,109 252,114 256,115 260,120 264,120 268,125 272,124 276,126 280,124 284,128 288,124 292,129 296,131 300,127 304,131 308,131 312,133 316,138 320,136 324,142 328,142 332,141 336,143 340,146 344,144 348,148 352,149 356,148 360,142 364,141 368,141 372,142 376,142 380,138 384,136 388,135 392,137 396,136 400,134 404,136 408,136 412,138 416,139 420,140 424,140 428,139 432,140 436,136 440,139 444,134 448,138 452,136 456,131 460,134 464,131 468,132 472,129 476,131 480,132 484,134 488,135 492,134 496,141 500,144 504,144 508,148 512,151 516,150 520,154 524,156 528,159 532,160 536,160 540,159 544,159 548,161 552,167 556,169 560,166 564,171 568,170 572,175 576,176 580,181 584,182 588,189 592,191 596,193 600,199 604,198 608,200 612,204 616,203 620,209 624,206 628,205 632,205 636,206 640,210 644,205 648,207 652,205 656,211 660,211 664,208 668,214 672,212 676,214 680,213 684,214 688,219 692,219 696,218 700,218 704,218 708,213 712,214 716,212 720,210 724,211 728,206 732,207 736,202 740,202 744,204 748,205 752,206 756,207 760,204 764,208 768,209 772,209 776,208 780,209 784,211 788,207 792,205 796,202 800,205 804,199 808,196 812,196 816,194 820,191 824,193 828,192 832,192 836,194 840,193 844,191 848,195 852,198 856,197 860,197 864,198 868,197 872,202 876,202 880,199 884,200 888,200 892,202 896,198 900,201 904,201 908,196 912,197 916,196 920,199 924,201 928,198 932,201 936,202 940,203 944,204 948,203 952,208 956,208 960,204 964,203 968,203 972,205 976,199 980,201 984,196 988,197 992,191 996,192 1000,185 1004,185 1008,182 1012,183 1016,184 1020,182 1024,179 1028,177 1032,175 1036,177 1040,177 1044,172 1048,173 1052,166 1056,164 1060,160 1064,160 1068,154 1072,154 1076,151 1080,145 1084,146 1088,138 1092,140 1096,137 1100,135 1104,133 1108,135 1112,130 1116,134 1120,132 1124,245"/><polygon fill="#442e4d" points="0,245 0,55 4,53 8,58 12,57 16,57 20,61 24,64 28,66 32,71 36,72 40,78 44,75 48,82 52,87 56,87 60,89 64,91 68,95 72,99 76,97 80,99 84,100 88,98 92,99 96,100 100,103 104,104 108,102 112,102 116,103 120,105 124,108 128,110 132,113 136,110 140,112 144,112 148,114 152,112 156,113 160,111 164,112 168,114 172,110 176,112 180,110 184,107 188,107 192,103 196,104 200,100 204,99 208,103 212,102 216,102 220,101 224,103 228,102 232,102 236,106 240,107 244,106 248,108 252,103 256,106 260,102 264,105 268,106 272,100 276,105 280,104 284,104 288,105 292,104 296,105 300,111 304,111 308,114 312,118 316,122 320,126 324,128 328,130 332,129 336,137 340,133 344,141 348,139 352,142 356,142 360,142 364,145 368,147 372,146 376,151 380,151 384,153 388,156 392,162 396,162 400,166 404,167 408,169 412,177 416,176 420,180 424,181 428,182 432,179 436,180 440,182 444,179 448,178 452,181 456,179 460,180 464,177 468,181 472,179 476,182 480,181 484,181 488,181 492,185 496,183 500,185 504,184 508,184 512,183 516,180 520,178 524,178 528,176 532,174 536,177 540,175 544,171 548,174 552,167 556,167 560,170 564,169 568,173 572,173 576,173 580,173 584,180 588,177 592,181 596,180 600,178 604,183 608,180 612,180 616,179 620,181 624,185 628,180 632,182 636,184 640,188 644,188 648,191 652,193 656,200 660,199 664,206 668,206 672,213 676,214 680,219 684,216 688,218 692,226 696,222 700,224 704,229 708,225 712,230 716,228 720,231 724,231 728,236 732,234 736,238 740,239 744,245 748,248 752,248 756,252 760,254 764,255 768,258 772,259 776,256 780,257 784,259 788,254 792,250 796,251 800,243 804,246 808,242 812,241 816,238 820,233 824,235 828,231 832,227 836,227 840,227 844,227 848,224 852,224 856,219 860,218 864,219 868,216 872,213 876,208 880,207 884,202 888,200 892,194 896,193 900,193 904,191 908,188 912,186 916,188 920,186 924,185 928,187 932,189 936,186 940,185 944,190 948,190 952,187 956,185 960,183 964,186 968,180 972,181 976,181 980,179 984,178 988,179 992,183 996,180 1000,180 1004,183 1008,183 1012,187 1016,190 1020,192 1024,190 1028,196 1032,196 1036,197 1040,195 1044,197 1048,196 1052,193 1056,193 1060,189 1064,190 1068,187 1072,189 1076,185 1080,185 1084,187 1088,184 1092,188 1096,187 1100,188 1104,184 1108,185 1112,187 1116,187 1120,184 1124,245"/><path fill="#f1a283" opacity=".55" d="M0 233H1120V360H0Z"/><path stroke="#95516a" opacity="0.45" d="M345 260.3h46"/><path stroke="#ffdf96" opacity="0.32" d="M821 234.9h21"/><path stroke="#95516a" opacity="0.59" d="M532 344.3h12"/><path stroke="#ffdf96" opacity="0.54" d="M851 284.5h50"/><path stroke="#95516a" opacity="0.70" d="M502 261.1h36"/><path stroke="#95516a" opacity="0.34" d="M930 235.1h54"/><path stroke="#ffdf96" opacity="0.42" d="M762 329.6h49"/><path stroke="#95516a" opacity="0.35" d="M408 336.1h48"/><path stroke="#ffdf96" opacity="0.60" d="M750 311.3h23"/><path stroke="#95516a" opacity="0.47" d="M341 253.8h28"/><path stroke="#95516a" opacity="0.78" d="M493 359.5h44"/><path stroke="#ffdf96" opacity="0.56" d="M745 312.5h51"/><path stroke="#95516a" opacity="0.51" d="M1072 347.3h31"/><path stroke="#95516a" opacity="0.78" d="M1019 347.9h23"/><path stroke="#ffdf96" opacity="0.22" d="M789 278.6h4"/><path stroke="#95516a" opacity="0.35" d="M636 284.2h31"/><path stroke="#95516a" opacity="0.77" d="M671 311.5h32"/><path stroke="#95516a" opacity="0.77" d="M1033 342.4h30"/><path stroke="#95516a" opacity="0.32" d="M495 317.4h16"/><path stroke="#95516a" opacity="0.39" d="M905 286.1h48"/><path stroke="#95516a" opacity="0.40" d="M674 269.1h26"/><path stroke="#95516a" opacity="0.73" d="M943 352.9h50"/><path stroke="#95516a" opacity="0.35" d="M634 359.4h44"/><path stroke="#95516a" opacity="0.46" d="M354 293.0h49"/><path stroke="#95516a" opacity="0.59" d="M678 247.8h51"/><path stroke="#95516a" opacity="0.28" d="M679 235.3h42"/><path stroke="#95516a" opacity="0.38" d="M1072 316.9h23"/><path stroke="#95516a" opacity="0.32" d="M506 273.1h10"/><path stroke="#95516a" opacity="0.25" d="M356 311.4h21"/><path stroke="#95516a" opacity="0.41" d="M1089 237.3h14"/><path stroke="#95516a" opacity="0.70" d="M396 303.5h54"/><path stroke="#95516a" opacity="0.30" d="M590 253.6h18"/><path stroke="#95516a" opacity="0.32" d="M1099 241.5h6"/><path stroke="#95516a" opacity="0.42" d="M584 235.2h41"/><path stroke="#95516a" opacity="0.18" d="M603 248.8h34"/><path stroke="#95516a" opacity="0.48" d="M891 288.9h22"/><path stroke="#95516a" opacity="0.27" d="M927 260.1h25"/><path stroke="#ffdf96" opacity="0.60" d="M813 279.2h34"/><path stroke="#95516a" opacity="0.70" d="M549 337.1h16"/><path stroke="#95516a" opacity="0.22" d="M964 354.9h12"/><path stroke="#95516a" opacity="0.57" d="M516 328.8h3"/><path stroke="#95516a" opacity="0.63" d="M1094 343.2h29"/><path stroke="#95516a" opacity="0.35" d="M867 327.8h55"/><path stroke="#95516a" opacity="0.64" d="M624 283.2h19"/><path stroke="#95516a" opacity="0.77" d="M940 295.5h42"/><path stroke="#95516a" opacity="0.71" d="M330 321.5h23"/><path stroke="#ffdf96" opacity="0.20" d="M742 291.0h41"/><path stroke="#95516a" opacity="0.70" d="M566 288.5h26"/><path stroke="#95516a" opacity="0.51" d="M623 293.2h7"/><path stroke="#95516a" opacity="0.73" d="M419 319.8h54"/><path stroke="#95516a" opacity="0.69" d="M1093 242.4h38"/><path stroke="#ffdf96" opacity="0.26" d="M754 317.7h3"/><path stroke="#95516a" opacity="0.22" d="M1002 334.8h3"/><path stroke="#95516a" opacity="0.64" d="M840 239.6h45"/><path stroke="#95516a" opacity="0.45" d="M501 292.9h42"/><path stroke="#95516a" opacity="0.46" d="M344 289.9h37"/><path stroke="#95516a" opacity="0.53" d="M941 319.8h14"/><path stroke="#ffdf96" opacity="0.30" d="M739 324.4h6"/><path stroke="#95516a" opacity="0.79" d="M979 260.7h54"/><path stroke="#95516a" opacity="0.47" d="M945 281.5h9"/><path stroke="#95516a" opacity="0.55" d="M1069 264.4h30"/><path stroke="#95516a" opacity="0.28" d="M642 234.8h13"/><path stroke="#95516a" opacity="0.19" d="M445 298.8h21"/><path stroke="#95516a" opacity="0.54" d="M352 341.4h50"/><path stroke="#95516a" opacity="0.67" d="M369 235.9h19"/><path stroke="#95516a" opacity="0.63" d="M631 312.2h27"/><path stroke="#95516a" opacity="0.56" d="M971 352.8h22"/><path stroke="#95516a" opacity="0.78" d="M966 341.4h35"/><path stroke="#95516a" opacity="0.49" d="M524 347.8h54"/><path stroke="#95516a" opacity="0.54" d="M524 264.7h21"/><path stroke="#95516a" opacity="0.22" d="M679 353.0h40"/><path stroke="#95516a" opacity="0.45" d="M1095 349.0h15"/><path stroke="#ffdf96" opacity="0.35" d="M772 236.2h18"/><path stroke="#95516a" opacity="0.72" d="M574 264.7h54"/><path stroke="#95516a" opacity="0.74" d="M885 246.1h28"/><path stroke="#95516a" opacity="0.52" d="M573 250.5h5"/><path stroke="#95516a" opacity="0.39" d="M481 300.6h32"/><path stroke="#95516a" opacity="0.42" d="M985 314.9h27"/><path stroke="#ffdf96" opacity="0.22" d="M785 258.2h32"/><path stroke="#95516a" opacity="0.45" d="M667 302.6h31"/><path stroke="#ffdf96" opacity="0.24" d="M803 233.7h25"/><path stroke="#ffdf96" opacity="0.39" d="M789 346.5h50"/><path stroke="#95516a" opacity="0.49" d="M1052 291.9h45"/><path stroke="#95516a" opacity="0.39" d="M448 288.7h10"/><path stroke="#95516a" opacity="0.66" d="M315 290.3h51"/><path stroke="#ffdf96" opacity="0.72" d="M830 314.7h29"/><path stroke="#95516a" opacity="0.47" d="M1089 350.7h12"/><path stroke="#95516a" opacity="0.59" d="M1094 235.4h8"/><path stroke="#95516a" opacity="0.62" d="M460 305.0h47"/><path stroke="#95516a" opacity="0.52" d="M437 310.2h38"/><path stroke="#95516a" opacity="0.69" d="M902 243.3h13"/><path stroke="#95516a" opacity="0.31" d="M339 306.7h54"/><path stroke="#95516a" opacity="0.76" d="M358 359.2h17"/><path stroke="#95516a" opacity="0.47" d="M991 283.9h53"/><path stroke="#95516a" opacity="0.75" d="M375 356.8h30"/><path stroke="#95516a" opacity="0.49" d="M648 304.0h17"/><path stroke="#95516a" opacity="0.61" d="M971 307.7h45"/><path stroke="#95516a" opacity="0.66" d="M467 329.5h44"/><path stroke="#95516a" opacity="0.66" d="M494 257.2h21"/><path stroke="#95516a" opacity="0.57" d="M967 309.7h6"/><path stroke="#95516a" opacity="0.18" d="M889 312.5h31"/><path stroke="#95516a" opacity="0.43" d="M369 288.7h3"/><path stroke="#95516a" opacity="0.30" d="M934 295.8h23"/><path stroke="#95516a" opacity="0.74" d="M341 239.0h28"/><path stroke="#95516a" opacity="0.55" d="M918 262.3h8"/><path stroke="#95516a" opacity="0.24" d="M955 279.9h40"/><path stroke="#ffdf96" opacity="0.32" d="M785 337.2h34"/><path stroke="#95516a" opacity="0.76" d="M624 275.3h15"/><path stroke="#95516a" opacity="0.60" d="M544 241.4h44"/><path stroke="#95516a" opacity="0.68" d="M975 338.6h36"/><path stroke="#95516a" opacity="0.74" d="M963 293.4h27"/><path stroke="#95516a" opacity="0.67" d="M850 272.7h34"/><path stroke="#95516a" opacity="0.75" d="M719 275.9h26"/><path stroke="#95516a" opacity="0.64" d="M965 354.1h15"/><path stroke="#95516a" opacity="0.75" d="M321 288.4h12"/><path stroke="#95516a" opacity="0.65" d="M1107 353.0h18"/><path stroke="#95516a" opacity="0.36" d="M526 257.6h28"/><path stroke="#95516a" opacity="0.70" d="M753 317.2h4"/><path stroke="#ffdf96" opacity="0.53" d="M809 352.4h34"/><path stroke="#95516a" opacity="0.44" d="M1001 245.4h21"/><path stroke="#95516a" opacity="0.39" d="M347 318.0h19"/><path stroke="#95516a" opacity="0.45" d="M393 252.8h21"/><path stroke="#95516a" opacity="0.73" d="M871 287.3h38"/><path stroke="#95516a" opacity="0.29" d="M680 288.1h54"/><path stroke="#95516a" opacity="0.60" d="M855 352.4h9"/><path stroke="#95516a" opacity="0.22" d="M515 295.8h43"/><path stroke="#95516a" opacity="0.76" d="M971 355.1h29"/><path stroke="#95516a" opacity="0.67" d="M635 341.4h11"/><path stroke="#95516a" opacity="0.29" d="M629 321.4h50"/><path stroke="#95516a" opacity="0.32" d="M400 240.1h5"/><path stroke="#95516a" opacity="0.34" d="M555 327.5h39"/><path stroke="#ffdf96" opacity="0.70" d="M799 344.1h46"/><path stroke="#95516a" opacity="0.79" d="M417 306.9h45"/><path stroke="#95516a" opacity="0.61" d="M518 265.1h34"/><path stroke="#95516a" opacity="0.31" d="M1103 334.9h32"/><path stroke="#95516a" opacity="0.51" d="M318 310.1h20"/><path stroke="#95516a" opacity="0.42" d="M999 320.8h18"/><path stroke="#95516a" opacity="0.40" d="M916 310.0h33"/><path stroke="#95516a" opacity="0.45" d="M876 339.5h54"/><path stroke="#95516a" opacity="0.31" d="M354 308.9h29"/><path stroke="#95516a" opacity="0.61" d="M404 273.6h34"/><path stroke="#95516a" opacity="0.74" d="M447 267.1h30"/><path stroke="#95516a" opacity="0.76" d="M307 337.9h38"/><path stroke="#95516a" opacity="0.67" d="M633 280.6h46"/><path stroke="#95516a" opacity="0.66" d="M1001 276.6h40"/><path stroke="#95516a" opacity="0.19" d="M1105 335.7h52"/><path stroke="#95516a" opacity="0.61" d="M957 259.4h35"/><path stroke="#95516a" opacity="0.21" d="M407 271.0h26"/><path stroke="#95516a" opacity="0.75" d="M306 284.0h40"/><path stroke="#ffdf96" opacity="0.46" d="M827 312.9h51"/><path stroke="#95516a" opacity="0.67" d="M1038 255.8h41"/><path stroke="#95516a" opacity="0.31" d="M570 352.7h38"/><path stroke="#95516a" opacity="0.40" d="M401 271.5h6"/><path stroke="#95516a" opacity="0.71" d="M522 238.5h6"/><path stroke="#95516a" opacity="0.25" d="M442 262.6h29"/><path stroke="#95516a" opacity="0.45" d="M865 318.3h13"/><path stroke="#95516a" opacity="0.23" d="M891 299.0h6"/><path stroke="#95516a" opacity="0.66" d="M1009 300.8h35"/><path stroke="#ffdf96" opacity="0.70" d="M814 268.8h13"/><path stroke="#95516a" opacity="0.27" d="M646 323.4h28"/><path stroke="#95516a" opacity="0.35" d="M925 303.2h38"/><path stroke="#95516a" opacity="0.29" d="M904 316.3h24"/><path stroke="#ffdf96" opacity="0.71" d="M823 276.7h27"/><path stroke="#ffdf96" opacity="0.48" d="M762 292.1h35"/><path stroke="#95516a" opacity="0.24" d="M934 297.7h21"/><path stroke="#95516a" opacity="0.22" d="M439 349.2h38"/><path stroke="#95516a" opacity="0.51" d="M709 241.8h53"/><path stroke="#95516a" opacity="0.39" d="M411 296.7h49"/><path stroke="#95516a" opacity="0.67" d="M626 337.4h49"/><path stroke="#95516a" opacity="0.23" d="M482 295.5h43"/><path stroke="#ffdf96" opacity="0.32" d="M777 282.9h22"/><path stroke="#95516a" opacity="0.46" d="M923 355.5h19"/><path stroke="#95516a" opacity="0.47" d="M509 273.8h47"/><path stroke="#95516a" opacity="0.50" d="M1080 244.1h21"/><path stroke="#95516a" opacity="0.21" d="M1034 318.9h47"/><path stroke="#95516a" opacity="0.67" d="M562 337.7h48"/><path stroke="#95516a" opacity="0.26" d="M427 339.2h30"/><path stroke="#95516a" opacity="0.25" d="M601 272.8h4"/><path stroke="#95516a" opacity="0.73" d="M303 276.5h43"/><path stroke="#95516a" opacity="0.46" d="M880 247.6h6"/><path stroke="#95516a" opacity="0.46" d="M849 316.5h39"/><path stroke="#95516a" opacity="0.52" d="M913 279.9h27"/><path stroke="#95516a" opacity="0.35" d="M715 339.1h8"/><path stroke="#95516a" opacity="0.31" d="M678 347.9h24"/><path stroke="#95516a" opacity="0.47" d="M1005 268.0h17"/><path stroke="#95516a" opacity="0.75" d="M945 257.8h5"/><path stroke="#95516a" opacity="0.64" d="M674 289.6h10"/><path stroke="#ffdf96" opacity="0.55" d="M759 267.0h8"/><path stroke="#95516a" opacity="0.71" d="M890 261.9h17"/><path stroke="#95516a" opacity="0.37" d="M757 284.2h8"/><path stroke="#95516a" opacity="0.50" d="M1078 344.0h46"/><path stroke="#95516a" opacity="0.55" d="M940 246.0h36"/><path stroke="#95516a" opacity="0.40" d="M959 238.5h22"/><path stroke="#95516a" opacity="0.70" d="M659 315.0h9"/><path stroke="#95516a" opacity="0.35" d="M547 344.0h30"/><path stroke="#95516a" opacity="0.41" d="M472 300.7h24"/><path stroke="#95516a" opacity="0.54" d="M475 261.5h51"/><path stroke="#95516a" opacity="0.32" d="M929 357.7h36"/><path stroke="#95516a" opacity="0.55" d="M669 242.9h52"/><path stroke="#95516a" opacity="0.48" d="M970 245.6h13"/><path stroke="#ffdf96" opacity="0.69" d="M838 350.3h24"/><path stroke="#95516a" opacity="0.21" d="M349 262.5h47"/><path stroke="#ffdf96" opacity="0.72" d="M790 318.0h22"/><path stroke="#95516a" opacity="0.54" d="M926 317.5h31"/><path stroke="#95516a" opacity="0.47" d="M913 266.0h42"/><path stroke="#95516a" opacity="0.53" d="M878 235.4h38"/><path stroke="#95516a" opacity="0.55" d="M630 245.2h50"/><path stroke="#95516a" opacity="0.39" d="M327 260.7h18"/><path stroke="#95516a" opacity="0.26" d="M888 272.9h6"/><path stroke="#95516a" opacity="0.42" d="M530 313.4h50"/><path stroke="#95516a" opacity="0.66" d="M1038 295.0h53"/><path stroke="#ffdf96" opacity="0.75" d="M754 325.9h44"/><path stroke="#ffdf96" opacity="0.70" d="M829 309.0h15"/><path stroke="#95516a" opacity="0.52" d="M1039 350.2h7"/><path stroke="#95516a" opacity="0.41" d="M397 297.2h17"/><path stroke="#95516a" opacity="0.24" d="M712 326.4h31"/><path stroke="#95516a" opacity="0.70" d="M1067 248.3h37"/><path stroke="#95516a" opacity="0.40" d="M877 330.1h30"/><path stroke="#ffdf96" opacity="0.67" d="M780 285.7h31"/><path stroke="#95516a" opacity="0.33" d="M631 325.2h26"/><path stroke="#ffdf96" opacity="0.21" d="M748 281.3h27"/><path stroke="#95516a" opacity="0.22" d="M450 316.2h24"/><path stroke="#95516a" opacity="0.20" d="M392 235.2h25"/><path stroke="#95516a" opacity="0.41" d="M377 269.6h34"/><path stroke="#95516a" opacity="0.65" d="M571 347.3h38"/><path stroke="#95516a" opacity="0.76" d="M424 332.1h34"/><path stroke="#95516a" opacity="0.48" d="M505 309.4h51"/><path stroke="#ffdf96" opacity="0.24" d="M706 296.7h5"/><path stroke="#95516a" opacity="0.35" d="M555 356.5h40"/><path stroke="#ffdf96" opacity="0.43" d="M844 325.3h7"/><path stroke="#95516a" opacity="0.21" d="M587 284.5h29"/><path stroke="#95516a" opacity="0.73" d="M1090 357.6h28"/><path stroke="#95516a" opacity="0.61" d="M1023 270.5h3"/><path stroke="#95516a" opacity="0.77" d="M457 288.7h3"/><path stroke="#95516a" opacity="0.29" d="M318 311.1h21"/><path stroke="#95516a" opacity="0.34" d="M754 292.8h55"/><path stroke="#95516a" opacity="0.20" d="M721 271.0h37"/><path stroke="#95516a" opacity="0.22" d="M549 242.4h42"/><path stroke="#95516a" opacity="0.62" d="M934 248.9h22"/><path stroke="#95516a" opacity="0.29" d="M1010 332.2h19"/><path stroke="#ffdf96" opacity="0.60" d="M810 335.0h35"/><path stroke="#95516a" opacity="0.62" d="M588 269.3h43"/><path stroke="#95516a" opacity="0.67" d="M389 244.9h29"/><path stroke="#95516a" opacity="0.20" d="M1015 345.0h44"/><path stroke="#95516a" opacity="0.68" d="M391 248.4h8"/><path stroke="#95516a" opacity="0.46" d="M908 234.6h52"/><path stroke="#95516a" opacity="0.60" d="M421 325.0h6"/><path stroke="#95516a" opacity="0.67" d="M983 302.5h40"/><path stroke="#95516a" opacity="0.44" d="M724 350.4h29"/><path stroke="#95516a" opacity="0.51" d="M1038 290.3h31"/><path stroke="#95516a" opacity="0.68" d="M896 332.4h10"/><path stroke="#95516a" opacity="0.35" d="M1051 301.2h33"/><path stroke="#95516a" opacity="0.25" d="M336 294.1h35"/><path stroke="#95516a" opacity="0.33" d="M308 300.2h33"/><path stroke="#95516a" opacity="0.61" d="M1029 252.7h48"/><path stroke="#95516a" opacity="0.41" d="M495 286.2h24"/><path stroke="#95516a" opacity="0.75" d="M357 333.6h38"/><path stroke="#95516a" opacity="0.70" d="M610 234.3h41"/><path stroke="#95516a" opacity="0.57" d="M892 346.3h43"/><path stroke="#95516a" opacity="0.56" d="M1034 323.1h17"/><path stroke="#95516a" opacity="0.23" d="M559 250.7h25"/><path stroke="#95516a" opacity="0.28" d="M553 246.9h4"/><path stroke="#95516a" opacity="0.43" d="M620 271.7h52"/><path stroke="#95516a" opacity="0.28" d="M970 342.0h15"/><path stroke="#95516a" opacity="0.56" d="M857 321.0h14"/><path stroke="#95516a" opacity="0.44" d="M563 295.4h22"/><path stroke="#95516a" opacity="0.65" d="M600 316.2h41"/><path stroke="#95516a" opacity="0.76" d="M565 293.1h12"/><path stroke="#95516a" opacity="0.44" d="M527 253.4h17"/><path stroke="#95516a" opacity="0.37" d="M1047 342.4h26"/><path stroke="#95516a" opacity="0.32" d="M342 293.2h3"/><path stroke="#95516a" opacity="0.34" d="M645 279.9h5"/><path stroke="#95516a" opacity="0.30" d="M310 301.7h25"/><path stroke="#95516a" opacity="0.51" d="M1018 321.4h3"/><path stroke="#95516a" opacity="0.50" d="M1052 358.1h27"/><path stroke="#95516a" opacity="0.67" d="M938 267.5h4"/><path stroke="#95516a" opacity="0.43" d="M1099 262.7h29"/><path stroke="#95516a" opacity="0.46" d="M632 341.2h42"/><path stroke="#95516a" opacity="0.61" d="M878 349.0h36"/><path stroke="#95516a" opacity="0.25" d="M1040 269.1h25"/><path stroke="#ffdf96" opacity="0.34" d="M737 310.1h42"/><path stroke="#95516a" opacity="0.72" d="M345 301.1h9"/><path stroke="#95516a" opacity="0.40" d="M308 317.9h21"/><path stroke="#95516a" opacity="0.46" d="M604 302.8h27"/><path stroke="#95516a" opacity="0.33" d="M905 357.1h19"/><path stroke="#95516a" opacity="0.76" d="M392 320.5h54"/><path stroke="#95516a" opacity="0.29" d="M605 351.1h34"/><path stroke="#ffdf96" opacity="0.49" d="M795 268.1h7"/><path stroke="#95516a" opacity="0.72" d="M500 291.4h51"/><path stroke="#ffdf96" opacity="0.59" d="M797 338.0h21"/><path stroke="#95516a" opacity="0.22" d="M919 331.4h8"/><path stroke="#95516a" opacity="0.66" d="M652 252.3h23"/><path stroke="#95516a" opacity="0.26" d="M891 337.3h23"/><path stroke="#95516a" opacity="0.74" d="M937 278.8h54"/><path stroke="#95516a" opacity="0.32" d="M892 317.3h49"/><path stroke="#95516a" opacity="0.51" d="M617 316.4h50"/><path stroke="#95516a" opacity="0.52" d="M1069 307.4h42"/><path stroke="#95516a" opacity="0.45" d="M962 314.5h24"/><path stroke="#95516a" opacity="0.72" d="M1059 328.7h21"/><path stroke="#ffdf96" opacity="0.20" d="M848 253.1h18"/><path stroke="#95516a" opacity="0.41" d="M430 255.1h19"/><path stroke="#95516a" opacity="0.75" d="M583 340.6h54"/><path stroke="#95516a" opacity="0.77" d="M432 348.0h44"/><path stroke="#95516a" opacity="0.68" d="M613 287.7h34"/><path stroke="#ffdf96" opacity="0.25" d="M748 270.0h47"/><path stroke="#95516a" opacity="0.60" d="M342 315.1h21"/><path stroke="#95516a" opacity="0.69" d="M396 333.5h49"/><path stroke="#95516a" opacity="0.22" d="M429 284.1h38"/><path stroke="#95516a" opacity="0.60" d="M624 356.2h15"/><path stroke="#95516a" opacity="0.70" d="M582 326.3h52"/><path stroke="#95516a" opacity="0.50" d="M992 321.9h18"/><path stroke="#95516a" opacity="0.47" d="M638 316.6h3"/><path stroke="#95516a" opacity="0.18" d="M1087 292.9h4"/><path stroke="#95516a" opacity="0.61" d="M577 341.0h44"/><path stroke="#95516a" opacity="0.62" d="M442 327.5h15"/><path stroke="#95516a" opacity="0.70" d="M1117 262.8h42"/><path stroke="#ffdf96" opacity="0.26" d="M799 297.0h48"/><path stroke="#95516a" opacity="0.67" d="M490 280.4h20"/><path stroke="#95516a" opacity="0.23" d="M940 286.2h25"/><path stroke="#95516a" opacity="0.22" d="M483 243.7h7"/><path stroke="#95516a" opacity="0.48" d="M1042 276.7h34"/><path stroke="#95516a" opacity="0.60" d="M923 354.2h52"/><path stroke="#95516a" opacity="0.52" d="M301 259.3h52"/><path stroke="#95516a" opacity="0.46" d="M1084 242.9h36"/><path stroke="#ffdf96" opacity="0.63" d="M840 257.7h10"/><path stroke="#95516a" opacity="0.66" d="M545 337.9h7"/><path stroke="#95516a" opacity="0.39" d="M878 324.5h18"/><path stroke="#95516a" opacity="0.61" d="M896 277.1h41"/><path stroke="#ffdf96" opacity="0.64" d="M798 237.4h48"/><path stroke="#95516a" opacity="0.56" d="M399 331.7h34"/><path stroke="#95516a" opacity="0.55" d="M600 259.3h27"/><path stroke="#95516a" opacity="0.79" d="M424 296.6h10"/><path stroke="#95516a" opacity="0.43" d="M1067 238.0h35"/><path stroke="#ffdf96" opacity="0.59" d="M746 233.7h46"/><path stroke="#95516a" opacity="0.23" d="M983 318.1h53"/><path stroke="#95516a" opacity="0.75" d="M1032 275.9h6"/><path stroke="#95516a" opacity="0.67" d="M313 352.6h34"/><path stroke="#95516a" opacity="0.53" d="M1073 274.3h21"/><path stroke="#95516a" opacity="0.38" d="M1119 251.8h25"/><path stroke="#95516a" opacity="0.31" d="M901 320.2h51"/><path stroke="#95516a" opacity="0.24" d="M467 253.3h33"/><path stroke="#95516a" opacity="0.22" d="M676 267.5h52"/><path stroke="#95516a" opacity="0.41" d="M892 327.5h23"/><path stroke="#95516a" opacity="0.21" d="M624 269.3h13"/><path stroke="#95516a" opacity="0.30" d="M993 299.9h8"/><path stroke="#95516a" opacity="0.48" d="M525 233.5h28"/><path stroke="#95516a" opacity="0.65" d="M667 248.7h55"/><path stroke="#ffdf96" opacity="0.34" d="M744 279.2h44"/><path stroke="#95516a" opacity="0.69" d="M549 254.0h15"/><path stroke="#95516a" opacity="0.22" d="M623 251.3h51"/><path stroke="#95516a" opacity="0.31" d="M368 246.4h47"/><path stroke="#95516a" opacity="0.19" d="M341 270.3h6"/><path stroke="#95516a" opacity="0.33" d="M1038 260.3h32"/><path stroke="#ffdf96" opacity="0.33" d="M769 335.4h46"/><path stroke="#95516a" opacity="0.75" d="M598 295.1h14"/><path stroke="#95516a" opacity="0.51" d="M682 330.5h45"/><path stroke="#ffdf96" opacity="0.49" d="M770 329.7h9"/><path stroke="#95516a" opacity="0.35" d="M621 307.2h17"/><path stroke="#95516a" opacity="0.35" d="M872 321.7h33"/><path stroke="#95516a" opacity="0.48" d="M508 340.9h10"/><path stroke="#95516a" opacity="0.78" d="M1045 338.1h5"/><path stroke="#95516a" opacity="0.49" d="M303 247.0h41"/><path stroke="#ffdf96" opacity="0.38" d="M814 302.4h28"/><path stroke="#95516a" opacity="0.76" d="M494 293.0h41"/><path stroke="#95516a" opacity="0.65" d="M1020 312.3h40"/><path stroke="#95516a" opacity="0.63" d="M494 255.4h36"/><path stroke="#95516a" opacity="0.58" d="M880 328.5h40"/><path stroke="#95516a" opacity="0.52" d="M699 280.5h22"/><path stroke="#95516a" opacity="0.42" d="M739 256.2h7"/><path stroke="#95516a" opacity="0.26" d="M545 302.1h4"/><path stroke="#95516a" opacity="0.46" d="M959 332.0h21"/><path stroke="#95516a" opacity="0.23" d="M308 337.3h4"/><path stroke="#95516a" opacity="0.30" d="M551 357.5h51"/><path stroke="#95516a" opacity="0.70" d="M863 348.6h22"/><path stroke="#95516a" opacity="0.54" d="M672 280.4h9"/><path stroke="#95516a" opacity="0.68" d="M1054 325.8h33"/><path stroke="#95516a" opacity="0.38" d="M712 256.9h50"/><path stroke="#95516a" opacity="0.37" d="M696 307.5h33"/><path stroke="#95516a" opacity="0.49" d="M985 316.4h5"/><path stroke="#ffdf96" opacity="0.57" d="M802 249.7h27"/><path stroke="#95516a" opacity="0.77" d="M895 325.7h9"/><path stroke="#95516a" opacity="0.53" d="M992 269.1h23"/><path stroke="#95516a" opacity="0.79" d="M630 289.7h27"/><path stroke="#95516a" opacity="0.65" d="M397 328.7h54"/><path stroke="#95516a" opacity="0.46" d="M447 301.6h38"/><path stroke="#95516a" opacity="0.46" d="M905 234.0h4"/><path stroke="#95516a" opacity="0.22" d="M694 241.8h4"/><path stroke="#95516a" opacity="0.50" d="M453 339.0h45"/><path stroke="#ffdf96" opacity="0.43" d="M768 245.2h51"/><path stroke="#95516a" opacity="0.58" d="M876 259.4h21"/><path stroke="#95516a" opacity="0.49" d="M557 297.3h11"/><path stroke="#95516a" opacity="0.61" d="M411 277.3h54"/><path stroke="#95516a" opacity="0.63" d="M893 278.0h19"/><path stroke="#95516a" opacity="0.24" d="M736 342.3h50"/><path stroke="#95516a" opacity="0.21" d="M438 324.5h17"/><path stroke="#95516a" opacity="0.48" d="M650 321.3h13"/><path stroke="#95516a" opacity="0.55" d="M386 292.9h52"/><path stroke="#95516a" opacity="0.21" d="M1024 242.3h48"/><path stroke="#ffdf96" opacity="0.55" d="M736 308.0h7"/><path stroke="#95516a" opacity="0.71" d="M481 301.8h20"/><path stroke="#95516a" opacity="0.33" d="M382 296.1h33"/><path stroke="#95516a" opacity="0.23" d="M527 316.6h40"/><path stroke="#95516a" opacity="0.78" d="M614 288.4h9"/><path stroke="#95516a" opacity="0.69" d="M680 338.7h26"/><path stroke="#95516a" opacity="0.60" d="M609 329.7h40"/><path stroke="#95516a" opacity="0.72" d="M889 339.8h7"/><path stroke="#95516a" opacity="0.64" d="M469 337.6h34"/><path stroke="#95516a" opacity="0.40" d="M745 258.3h44"/><path stroke="#95516a" opacity="0.54" d="M430 233.7h38"/><path stroke="#95516a" opacity="0.67" d="M914 260.7h44"/><path stroke="#95516a" opacity="0.37" d="M1087 339.3h15"/><path stroke="#95516a" opacity="0.23" d="M1054 281.6h54"/><path stroke="#95516a" opacity="0.36" d="M498 260.4h27"/><path stroke="#95516a" opacity="0.50" d="M874 274.1h31"/><path stroke="#95516a" opacity="0.43" d="M1094 242.4h21"/><path stroke="#95516a" opacity="0.78" d="M895 296.2h8"/><path stroke="#95516a" opacity="0.70" d="M1101 267.2h11"/><path stroke="#ffdf96" opacity="0.34" d="M793 310.3h44"/><path stroke="#95516a" opacity="0.31" d="M311 334.3h44"/><path stroke="#95516a" opacity="0.50" d="M982 305.1h25"/><path stroke="#95516a" opacity="0.69" d="M567 234.5h29"/><path stroke="#95516a" opacity="0.23" d="M708 284.5h17"/><path stroke="#95516a" opacity="0.29" d="M346 273.9h24"/><path stroke="#95516a" opacity="0.61" d="M357 313.5h43"/><path stroke="#95516a" opacity="0.20" d="M328 278.9h50"/><path stroke="#95516a" opacity="0.21" d="M1118 241.5h5"/><path stroke="#95516a" opacity="0.27" d="M1034 343.1h25"/><path stroke="#95516a" opacity="0.52" d="M383 269.0h45"/><path stroke="#95516a" opacity="0.33" d="M450 240.5h10"/><path stroke="#95516a" opacity="0.38" d="M669 249.3h24"/><path stroke="#95516a" opacity="0.63" d="M574 320.5h12"/><path stroke="#95516a" opacity="0.55" d="M469 307.9h16"/><path stroke="#95516a" opacity="0.79" d="M692 250.6h33"/><path stroke="#95516a" opacity="0.58" d="M606 241.7h11"/><path stroke="#95516a" opacity="0.35" d="M1005 296.1h33"/><path stroke="#95516a" opacity="0.66" d="M1041 327.3h42"/><path stroke="#95516a" opacity="0.39" d="M666 266.1h33"/><path stroke="#95516a" opacity="0.19" d="M1044 269.6h53"/><path stroke="#95516a" opacity="0.58" d="M1110 335.0h38"/><path stroke="#95516a" opacity="0.24" d="M988 279.5h17"/><g fill="#38263f"><path d="M873 265q-22 4 -55 7l104 3v100h-52Z"/><path d="M873 265h4V360h-4Z"/><use href="#fir" transform="translate(873 264) scale(0.01)"/><path d="M876 264h4V360h-4Z"/><use href="#fir" transform="translate(876 262) scale(0.02)"/><path d="M879 262h4V360h-4Z"/><use href="#fir" transform="translate(879 259) scale(0.03)"/><path d="M882 260h4V360h-4Z"/><use href="#fir" transform="translate(882 256) scale(0.05)"/><path d="M885 258h4V360h-4Z"/><use href="#fir" transform="translate(885 257) scale(0.01)"/><path d="M888 257h4V360h-4Z"/><use href="#fir" transform="translate(888 254) scale(0.04)"/><path d="M891 255h4V360h-4Z"/><use href="#fir" transform="translate(891 247) scale(0.12)"/><path d="M894 253h4V360h-4Z"/><use href="#fir" transform="translate(894 248) scale(0.07)"/><path d="M897 251h4V360h-4Z"/><use href="#fir" transform="translate(897 243) scale(0.11)"/><path d="M900 249h4V360h-4Z"/><use href="#fir" transform="translate(900 238) scale(0.17)"/><path d="M903 247h4V360h-4Z"/><use href="#fir" transform="translate(903 240) scale(0.09)"/><path d="M906 246h4V360h-4Z"/><use href="#fir" transform="translate(906 242) scale(0.05)"/><path d="M909 244q-22 4 -55 7l104 3v100h-52Z"/><path d="M909 244h4V360h-4Z"/><use href="#fir" transform="translate(909 235) scale(0.14)"/><path d="M912 242h4V360h-4Z"/><use href="#fir" transform="translate(912 235) scale(0.11)"/><path d="M915 240h4V360h-4Z"/><use href="#fir" transform="translate(915 226) scale(0.21)"/><path d="M918 238h4V360h-4Z"/><use href="#fir" transform="translate(918 221) scale(0.26)"/><path d="M921 237h4V360h-4Z"/><use href="#fir" transform="translate(921 225) scale(0.18)"/><path d="M924 235h4V360h-4Z"/><use href="#fir" transform="translate(924 222) scale(0.20)"/><path d="M927 234h4V360h-4Z"/><use href="#fir" transform="translate(927 219) scale(0.22)"/><path d="M930 232h4V360h-4Z"/><use href="#fir" transform="translate(930 214) scale(0.27)"/><path d="M933 231h4V360h-4Z"/><use href="#fir" transform="translate(933 217) scale(0.21)"/><path d="M936 230h4V360h-4Z"/><use href="#fir" transform="translate(936 214) scale(0.24)"/><path d="M939 228h4V360h-4Z"/><use href="#fir" transform="translate(939 221) scale(0.10)"/><path d="M942 227h4V360h-4Z"/><use href="#fir" transform="translate(942 206) scale(0.31)"/><path d="M945 226h4V360h-4Z"/><use href="#fir" transform="translate(945 208) scale(0.27)"/><path d="M948 225h4V360h-4Z"/><use href="#fir" transform="translate(948 205) scale(0.29)"/><path d="M951 224h4V360h-4Z"/><use href="#fir" transform="translate(951 193) scale(0.48)"/><path d="M954 223h4V360h-4Z"/><use href="#fir" transform="translate(954 216) scale(0.09)"/><path d="M957 223h4V360h-4Z"/><use href="#fir" transform="translate(957 189) scale(0.52)"/><path d="M960 222h4V360h-4Z"/><use href="#fir" transform="translate(960 191) scale(0.47)"/><path d="M963 221h4V360h-4Z"/><use href="#fir" transform="translate(963 197) scale(0.37)"/><path d="M966 221h4V360h-4Z"/><use href="#fir" transform="translate(966 214) scale(0.09)"/><path d="M969 220h4V360h-4Z"/><use href="#fir" transform="translate(969 199) scale(0.32)"/><path d="M972 220h4V360h-4Z"/><use href="#fir" transform="translate(972 214) scale(0.09)"/><path d="M975 219h4V360h-4Z"/><use href="#fir" transform="translate(975 184) scale(0.53)"/><path d="M978 219h4V360h-4Z"/><use href="#fir" transform="translate(978 201) scale(0.27)"/><path d="M981 218h4V360h-4Z"/><use href="#fir" transform="translate(981 198) scale(0.30)"/><path d="M984 218h4V360h-4Z"/><use href="#fir" transform="translate(984 211) scale(0.10)"/><path d="M987 217h4V360h-4Z"/><use href="#fir" transform="translate(987 202) scale(0.22)"/><path d="M990 217h4V360h-4Z"/><use href="#fir" transform="translate(990 206) scale(0.16)"/><path d="M993 216h4V360h-4Z"/><use href="#fir" transform="translate(993 201) scale(0.22)"/><path d="M996 216h4V360h-4Z"/><use href="#fir" transform="translate(996 208) scale(0.11)"/><path d="M999 215h4V360h-4Z"/><use href="#fir" transform="translate(999 205) scale(0.14)"/><path d="M1002 214h4V360h-4Z"/><use href="#fir" transform="translate(1002 186) scale(0.42)"/><path d="M1005 214h4V360h-4Z"/><use href="#fir" transform="translate(1005 199) scale(0.22)"/><path d="M1008 213h4V360h-4Z"/><use href="#fir" transform="translate(1008 205) scale(0.11)"/><path d="M1011 212h4V360h-4Z"/><use href="#fir" transform="translate(1011 177) scale(0.54)"/><path d="M1014 211h4V360h-4Z"/><use href="#fir" transform="translate(1014 203) scale(0.12)"/><path d="M1017 210h4V360h-4Z"/><use href="#fir" transform="translate(1017 194) scale(0.24)"/><path d="M1020 209h4V360h-4Z"/><use href="#fir" transform="translate(1020 183) scale(0.40)"/><path d="M1023 208h4V360h-4Z"/><use href="#fir" transform="translate(1023 182) scale(0.39)"/><path d="M1026 206h4V360h-4Z"/><use href="#fir" transform="translate(1026 182) scale(0.36)"/><path d="M1029 205h4V360h-4Z"/><use href="#fir" transform="translate(1029 191) scale(0.21)"/><path d="M1032 204h4V360h-4Z"/><use href="#fir" transform="translate(1032 191) scale(0.20)"/><path d="M1035 202h4V360h-4Z"/><use href="#fir" transform="translate(1035 173) scale(0.43)"/><path d="M1038 201h4V360h-4Z"/><use href="#fir" transform="translate(1038 173) scale(0.43)"/><path d="M1041 199h4V360h-4Z"/><use href="#fir" transform="translate(1041 188) scale(0.17)"/><path d="M1044 197h4V360h-4Z"/><use href="#fir" transform="translate(1044 164) scale(0.50)"/><path d="M1047 195h4V360h-4Z"/><use href="#fir" transform="translate(1047 181) scale(0.21)"/><path d="M1050 194h4V360h-4Z"/><use href="#fir" transform="translate(1050 170) scale(0.37)"/><path d="M1053 192h4V360h-4Z"/><use href="#fir" transform="translate(1053 184) scale(0.12)"/><path d="M1056 190h4V360h-4Z"/><use href="#fir" transform="translate(1056 173) scale(0.25)"/><path d="M1059 188h4V360h-4Z"/><use href="#fir" transform="translate(1059 159) scale(0.44)"/><path d="M1062 186h4V360h-4Z"/><use href="#fir" transform="translate(1062 169) scale(0.26)"/><path d="M1065 185h4V360h-4Z"/><use href="#fir" transform="translate(1065 177) scale(0.12)"/><path d="M1068 183h4V360h-4Z"/><use href="#fir" transform="translate(1068 163) scale(0.30)"/><path d="M1071 181h4V360h-4Z"/><use href="#fir" transform="translate(1071 163) scale(0.28)"/><path d="M1074 179h4V360h-4Z"/><use href="#fir" transform="translate(1074 161) scale(0.27)"/><path d="M1077 177h4V360h-4Z"/><use href="#fir" transform="translate(1077 167) scale(0.15)"/><path d="M1080 176h4V360h-4Z"/><use href="#fir" transform="translate(1080 148) scale(0.42)"/><path d="M1083 174h4V360h-4Z"/><use href="#fir" transform="translate(1083 141) scale(0.50)"/><path d="M1086 172h4V360h-4Z"/><use href="#fir" transform="translate(1086 156) scale(0.24)"/><path d="M1089 171h4V360h-4Z"/><use href="#fir" transform="translate(1089 136) scale(0.53)"/><path d="M1092 169h4V360h-4Z"/><use href="#fir" transform="translate(1092 152) scale(0.26)"/><path d="M1095 168h4V360h-4Z"/><use href="#fir" transform="translate(1095 147) scale(0.32)"/><path d="M1098 166h4V360h-4Z"/><use href="#fir" transform="translate(1098 157) scale(0.14)"/><path d="M1101 165h4V360h-4Z"/><use href="#fir" transform="translate(1101 140) scale(0.38)"/><path d="M1104 164h4V360h-4Z"/><use href="#fir" transform="translate(1104 132) scale(0.48)"/><path d="M1107 163h4V360h-4Z"/><use href="#fir" transform="translate(1107 144) scale(0.28)"/><path d="M1110 162h4V360h-4Z"/><use href="#fir" transform="translate(1110 131) scale(0.46)"/><path d="M1113 161h4V360h-4Z"/><use href="#fir" transform="translate(1113 142) scale(0.29)"/><path d="M1116 160h4V360h-4Z"/><use href="#fir" transform="translate(1116 132) scale(0.43)"/><path d="M1119 159h4V360h-4Z"/><use href="#fir" transform="translate(1119 137) scale(0.33)"/><path d="M0 9h4V360h-4Z"/><use href="#fir" transform="translate(0 -17) scale(0.40)"/><path d="M3 10h4V360h-4Z"/><use href="#fir" transform="translate(3 -8) scale(0.29)"/><path d="M6 12h4V360h-4Z"/><use href="#fir" transform="translate(6 4) scale(0.12)"/><path d="M9 14h4V360h-4Z"/><use href="#fir" transform="translate(9 -18) scale(0.50)"/><path d="M12 16h4V360h-4Z"/><use href="#fir" transform="translate(12 7) scale(0.13)"/><path d="M15 18h4V360h-4Z"/><use href="#fir" transform="translate(15 -1) scale(0.30)"/><path d="M18 19h4V360h-4Z"/><use href="#fir" transform="translate(18 -1) scale(0.31)"/><path d="M21 21h4V360h-4Z"/><use href="#fir" transform="translate(21 4) scale(0.26)"/><path d="M24 23h4V360h-4Z"/><use href="#fir" transform="translate(24 -8) scale(0.48)"/><path d="M27 24h4V360h-4Z"/><use href="#fir" transform="translate(27 -3) scale(0.42)"/><path d="M30 26h4V360h-4Z"/><use href="#fir" transform="translate(30 4) scale(0.33)"/><path d="M33 27h4V360h-4Z"/><use href="#fir" transform="translate(33 8) scale(0.29)"/><path d="M36 28h4V360h-4Z"/><use href="#fir" transform="translate(36 8) scale(0.30)"/><path d="M39 30h4V360h-4Z"/><use href="#fir" transform="translate(39 18) scale(0.18)"/><path d="M42 31h4V360h-4Z"/><use href="#fir" transform="translate(42 7) scale(0.36)"/><path d="M45 32h4V360h-4Z"/><use href="#fir" transform="translate(45 15) scale(0.26)"/><path d="M48 33h4V360h-4Z"/><use href="#fir" transform="translate(48 11) scale(0.33)"/><path d="M51 34h4V360h-4Z"/><use href="#fir" transform="translate(51 8) scale(0.39)"/><path d="M54 35h4V360h-4Z"/><use href="#fir" transform="translate(54 23) scale(0.18)"/><path d="M57 36h4V360h-4Z"/><use href="#fir" transform="translate(57 11) scale(0.37)"/><path d="M60 36h4V360h-4Z"/><use href="#fir" transform="translate(60 3) scale(0.51)"/><path d="M63 37h4V360h-4Z"/><use href="#fir" transform="translate(63 6) scale(0.47)"/><path d="M66 38h4V360h-4Z"/><use href="#fir" transform="translate(66 10) scale(0.42)"/><path d="M69 38h4V360h-4Z"/><use href="#fir" transform="translate(69 14) scale(0.37)"/><path d="M72 39h4V360h-4Z"/><use href="#fir" transform="translate(72 32) scale(0.11)"/><path d="M75 39h4V360h-4Z"/><use href="#fir" transform="translate(75 15) scale(0.37)"/><path d="M78 40h4V360h-4Z"/><use href="#fir" transform="translate(78 8) scale(0.48)"/><path d="M81 40h4V360h-4Z"/><use href="#fir" transform="translate(81 28) scale(0.18)"/><path d="M84 41h4V360h-4Z"/><use href="#fir" transform="translate(84 16) scale(0.38)"/><path d="M87 41h4V360h-4Z"/><use href="#fir" transform="translate(87 13) scale(0.42)"/><path d="M90 42h4V360h-4Z"/><use href="#fir" transform="translate(90 13) scale(0.44)"/><path d="M93 42h4V360h-4Z"/><use href="#fir" transform="translate(93 29) scale(0.20)"/><path d="M96 43h4V360h-4Z"/><use href="#fir" transform="translate(96 20) scale(0.34)"/><path d="M99 43h4V360h-4Z"/><use href="#fir" transform="translate(99 10) scale(0.49)"/><path d="M102 44h4V360h-4Z"/><use href="#fir" transform="translate(102 32) scale(0.17)"/><path d="M105 45h4V360h-4Z"/><use href="#fir" transform="translate(105 34) scale(0.17)"/><path d="M108 46h4V360h-4Z"/><use href="#fir" transform="translate(108 34) scale(0.18)"/><path d="M111 46h4V360h-4Z"/><use href="#fir" transform="translate(111 13) scale(0.50)"/><path d="M114 47h4V360h-4Z"/><use href="#fir" transform="translate(114 23) scale(0.36)"/><path d="M117 48h4V360h-4Z"/><use href="#fir" transform="translate(117 35) scale(0.20)"/><path d="M120 49h4V360h-4Z"/><use href="#fir" transform="translate(120 27) scale(0.33)"/><path d="M123 51h4V360h-4Z"/><use href="#fir" transform="translate(123 23) scale(0.43)"/><path d="M126 52h4V360h-4Z"/><use href="#fir" transform="translate(126 26) scale(0.39)"/><path d="M129 53h4V360h-4Z"/><use href="#fir" transform="translate(129 33) scale(0.30)"/><path d="M132 54h4V360h-4Z"/><use href="#fir" transform="translate(132 27) scale(0.40)"/><path d="M135 56h4V360h-4Z"/><use href="#fir" transform="translate(135 41) scale(0.23)"/><path d="M138 57h4V360h-4Z"/><use href="#fir" transform="translate(138 51) scale(0.09)"/><path d="M141 59h4V360h-4Z"/><use href="#fir" transform="translate(141 38) scale(0.31)"/><path d="M144 61h4V360h-4Z"/><use href="#fir" transform="translate(144 44) scale(0.26)"/><path d="M147 62h4V360h-4Z"/><use href="#fir" transform="translate(147 51) scale(0.17)"/><path d="M150 64h4V360h-4Z"/><use href="#fir" transform="translate(150 47) scale(0.26)"/><path d="M153 66h4V360h-4Z"/><use href="#fir" transform="translate(153 36) scale(0.46)"/><path d="M156 68h4V360h-4Z"/><use href="#fir" transform="translate(156 54) scale(0.20)"/><path d="M159 70h4V360h-4Z"/><use href="#fir" transform="translate(159 46) scale(0.37)"/><path d="M162 71h4V360h-4Z"/><use href="#fir" transform="translate(162 52) scale(0.29)"/><path d="M165 73h4V360h-4Z"/><use href="#fir" transform="translate(165 60) scale(0.20)"/><path d="M168 75h4V360h-4Z"/><use href="#fir" transform="translate(168 46) scale(0.43)"/><path d="M171 77h4V360h-4Z"/><use href="#fir" transform="translate(171 54) scale(0.34)"/><path d="M174 79h4V360h-4Z"/><use href="#fir" transform="translate(174 66) scale(0.19)"/><path d="M177 81h4V360h-4Z"/><use href="#fir" transform="translate(177 58) scale(0.35)"/><path d="M180 82h4V360h-4Z"/><use href="#fir" transform="translate(180 49) scale(0.50)"/><path d="M183 84h4V360h-4Z"/><use href="#fir" transform="translate(183 58) scale(0.39)"/><path d="M186 86h4V360h-4Z"/><use href="#fir" transform="translate(186 60) scale(0.39)"/><path d="M189 87h4V360h-4Z"/><use href="#fir" transform="translate(189 54) scale(0.50)"/><path d="M192 89h4V360h-4Z"/><use href="#fir" transform="translate(192 54) scale(0.53)"/><path d="M195 90h4V360h-4Z"/><use href="#fir" transform="translate(195 65) scale(0.38)"/><path d="M198 92h4V360h-4Z"/><use href="#fir" transform="translate(198 59) scale(0.50)"/><path d="M201 93h4V360h-4Z"/><use href="#fir" transform="translate(201 73) scale(0.30)"/><path d="M204 94h4V360h-4Z"/><use href="#fir" transform="translate(204 68) scale(0.40)"/><path d="M207 95h4V360h-4Z"/><use href="#fir" transform="translate(207 77) scale(0.28)"/><path d="M210 96h4V360h-4Z"/><use href="#fir" transform="translate(210 81) scale(0.23)"/><path d="M213 97h4V360h-4Z"/><use href="#fir" transform="translate(213 85) scale(0.18)"/><path d="M216 98h4V360h-4Z"/><use href="#fir" transform="translate(216 77) scale(0.32)"/><path d="M219 99h4V360h-4Z"/><use href="#fir" transform="translate(219 73) scale(0.39)"/><path d="M222 100h4V360h-4Z"/><use href="#fir" transform="translate(222 83) scale(0.25)"/><path d="M225 100h4V360h-4Z"/><use href="#fir" transform="translate(225 94) scale(0.09)"/><path d="M228 101h4V360h-4Z"/><use href="#fir" transform="translate(228 88) scale(0.19)"/><path d="M231 102h4V360h-4Z"/><use href="#fir" transform="translate(231 73) scale(0.44)"/><path d="M234 102h4V360h-4Z"/><use href="#fir" transform="translate(234 83) scale(0.28)"/><path d="M237 103h4V360h-4Z"/><use href="#fir" transform="translate(237 78) scale(0.38)"/><path d="M240 103h4V360h-4Z"/><use href="#fir" transform="translate(240 88) scale(0.23)"/><path d="M243 104h4V360h-4Z"/><use href="#fir" transform="translate(243 78) scale(0.40)"/><path d="M246 104h4V360h-4Z"/><use href="#fir" transform="translate(246 78) scale(0.39)"/><path d="M249 105h4V360h-4Z"/><use href="#fir" transform="translate(249 84) scale(0.31)"/><path d="M252 105h4V360h-4Z"/><use href="#fir" transform="translate(252 71) scale(0.51)"/><path d="M255 106h4V360h-4Z"/><use href="#fir" transform="translate(255 78) scale(0.42)"/><path d="M258 106h4V360h-4Z"/><use href="#fir" transform="translate(258 91) scale(0.22)"/><path d="M261 107h4V360h-4Z"/><use href="#fir" transform="translate(261 94) scale(0.19)"/><path d="M264 108h4V360h-4Z"/><use href="#fir" transform="translate(264 72) scale(0.54)"/><path d="M267 108h4V360h-4Z"/><use href="#fir" transform="translate(267 91) scale(0.25)"/><path d="M270 109h4V360h-4Z"/><use href="#fir" transform="translate(270 100) scale(0.13)"/><path d="M273 110h4V360h-4Z"/><use href="#fir" transform="translate(273 75) scale(0.54)"/><path d="M276 111h4V360h-4Z"/><use href="#fir" transform="translate(276 97) scale(0.20)"/><path d="M279 112h4V360h-4Z"/><use href="#fir" transform="translate(279 104) scale(0.11)"/><path d="M282 113h4V360h-4Z"/><use href="#fir" transform="translate(282 94) scale(0.28)"/><path d="M285 114h4V360h-4Z"/><use href="#fir" transform="translate(285 83) scale(0.47)"/><path d="M288 115h4V360h-4Z"/><use href="#fir" transform="translate(288 106) scale(0.14)"/><path d="M291 116h4V360h-4Z"/><use href="#fir" transform="translate(291 93) scale(0.34)"/><path d="M294 118h4V360h-4Z"/><use href="#fir" transform="translate(294 103) scale(0.22)"/><path d="M297 119h4V360h-4Z"/><use href="#fir" transform="translate(297 86) scale(0.50)"/><path d="M300 120h4V360h-4Z"/><use href="#fir" transform="translate(300 109) scale(0.16)"/><path d="M303 122h4V360h-4Z"/><use href="#fir" transform="translate(303 107) scale(0.22)"/><path d="M306 124h4V360h-4Z"/><use href="#fir" transform="translate(306 112) scale(0.18)"/><path d="M309 125h4V360h-4Z"/><use href="#fir" transform="translate(309 93) scale(0.49)"/><path d="M312 127h4V360h-4Z"/><use href="#fir" transform="translate(312 109) scale(0.26)"/><path d="M315 129h4V360h-4Z"/><use href="#fir" transform="translate(315 107) scale(0.33)"/><path d="M318 131h4V360h-4Z"/><use href="#fir" transform="translate(318 121) scale(0.15)"/><path d="M321 132h4V360h-4Z"/><use href="#fir" transform="translate(321 116) scale(0.24)"/><path d="M324 134h4V360h-4Z"/><use href="#fir" transform="translate(324 103) scale(0.47)"/><path d="M327 136h4V360h-4Z"/><use href="#fir" transform="translate(327 124) scale(0.18)"/><path d="M330 138h4V360h-4Z"/><use href="#fir" transform="translate(330 119) scale(0.29)"/><path d="M333 140h4V360h-4Z"/><use href="#fir" transform="translate(333 112) scale(0.42)"/><path d="M336 142h4V360h-4Z"/><use href="#fir" transform="translate(336 109) scale(0.49)"/><path d="M339 143h4V360h-4Z"/><use href="#fir" transform="translate(339 124) scale(0.29)"/><path d="M342 145h4V360h-4Z"/><use href="#fir" transform="translate(342 111) scale(0.52)"/><path d="M345 147h4V360h-4Z"/><use href="#fir" transform="translate(345 134) scale(0.19)"/><path d="M348 149h4V360h-4Z"/><use href="#fir" transform="translate(348 139) scale(0.14)"/><path d="M351 150h4V360h-4Z"/><use href="#fir" transform="translate(351 126) scale(0.36)"/><path d="M354 152h4V360h-4Z"/><use href="#fir" transform="translate(354 138) scale(0.21)"/><path d="M357 153h4V360h-4Z"/><use href="#fir" transform="translate(357 124) scale(0.44)"/><path d="M360 155h4V360h-4Z"/><use href="#fir" transform="translate(360 149) scale(0.08)"/><path d="M363 156h4V360h-4Z"/><use href="#fir" transform="translate(363 130) scale(0.39)"/><path d="M366 157h4V360h-4Z"/><use href="#fir" transform="translate(366 124) scale(0.50)"/><path d="M369 158h4V360h-4Z"/><use href="#fir" transform="translate(369 132) scale(0.39)"/><path d="M372 160h4V360h-4Z"/><use href="#fir" transform="translate(372 132) scale(0.42)"/><path d="M375 161h4V360h-4Z"/><use href="#fir" transform="translate(375 130) scale(0.47)"/><path d="M378 162h4V360h-4Z"/><use href="#fir" transform="translate(378 134) scale(0.43)"/><path d="M381 162h4V360h-4Z"/><use href="#fir" transform="translate(381 148) scale(0.21)"/><path d="M384 163h4V360h-4Z"/><use href="#fir" transform="translate(384 137) scale(0.39)"/><path d="M387 164h4V360h-4Z"/><use href="#fir" transform="translate(387 133) scale(0.48)"/><path d="M390 165h4V360h-4Z"/><use href="#fir" transform="translate(390 130) scale(0.53)"/><path d="M393 165h4V360h-4Z"/><use href="#fir" transform="translate(393 144) scale(0.31)"/><path d="M396 166h4V360h-4Z"/><use href="#fir" transform="translate(396 147) scale(0.28)"/><path d="M399 166h4V360h-4Z"/><use href="#fir" transform="translate(399 139) scale(0.41)"/><path d="M402 167h4V360h-4Z"/><use href="#fir" transform="translate(402 138) scale(0.44)"/><path d="M405 167h4V360h-4Z"/><use href="#fir" transform="translate(405 142) scale(0.37)"/><path d="M408 168h4V360h-4Z"/><use href="#fir" transform="translate(408 134) scale(0.51)"/><path d="M411 168h4V360h-4Z"/><use href="#fir" transform="translate(411 150) scale(0.27)"/><path d="M414 169h4V360h-4Z"/><use href="#fir" transform="translate(414 151) scale(0.26)"/><path d="M417 169h4V360h-4Z"/><use href="#fir" transform="translate(417 150) scale(0.29)"/><path d="M420 170h4V360h-4Z"/><use href="#fir" transform="translate(420 163) scale(0.10)"/><path d="M423 170h4V360h-4Z"/><use href="#fir" transform="translate(423 139) scale(0.47)"/><path d="M426 171h4V360h-4Z"/><use href="#fir" transform="translate(426 148) scale(0.35)"/><path d="M429 172h4V360h-4Z"/><use href="#fir" transform="translate(429 165) scale(0.09)"/><path d="M432 172h4V360h-4Z"/><use href="#fir" transform="translate(432 140) scale(0.48)"/><path d="M435 173h4V360h-4Z"/><use href="#fir" transform="translate(435 159) scale(0.21)"/><path d="M438 174h4V360h-4Z"/><use href="#fir" transform="translate(438 147) scale(0.41)"/><path d="M441 175h4V360h-4Z"/><use href="#fir" transform="translate(441 150) scale(0.38)"/><path d="M444 176h4V360h-4Z"/><use href="#fir" transform="translate(444 147) scale(0.44)"/><path d="M447 177h4V360h-4Z"/><use href="#fir" transform="translate(447 165) scale(0.18)"/><path d="M450 178h4V360h-4Z"/><use href="#fir" transform="translate(450 156) scale(0.33)"/><path d="M453 179h4V360h-4Z"/><use href="#fir" transform="translate(453 163) scale(0.24)"/><path d="M456 181h4V360h-4Z"/><use href="#fir" transform="translate(456 174) scale(0.10)"/><path d="M459 182h4V360h-4Z"/><use href="#fir" transform="translate(459 160) scale(0.34)"/><path d="M462 183h4V360h-4Z"/><use href="#fir" transform="translate(462 176) scale(0.10)"/><path d="M465 185h4V360h-4Z"/><use href="#fir" transform="translate(465 172) scale(0.20)"/><path d="M468 187h4V360h-4Z"/><use href="#fir" transform="translate(468 166) scale(0.32)"/><path d="M471 188h4V360h-4Z"/><use href="#fir" transform="translate(471 168) scale(0.31)"/><path d="M474 190h4V360h-4Z"/><use href="#fir" transform="translate(474 162) scale(0.43)"/><path d="M477 192h4V360h-4Z"/><use href="#fir" transform="translate(477 158) scale(0.51)"/><path d="M480 193h4V360h-4Z"/><use href="#fir" transform="translate(480 168) scale(0.38)"/><path d="M483 195h4V360h-4Z"/><use href="#fir" transform="translate(483 188) scale(0.09)"/><path d="M486 197h4V360h-4Z"/><use href="#fir" transform="translate(486 188) scale(0.12)"/><path d="M489 199h4V360h-4Z"/><use href="#fir" transform="translate(489 189) scale(0.14)"/><path d="M492 201h4V360h-4Z"/><use href="#fir" transform="translate(492 166) scale(0.53)"/><path d="M495 203h4V360h-4Z"/><use href="#fir" transform="translate(495 169) scale(0.51)"/><path d="M498 205h4V360h-4Z"/><use href="#fir" transform="translate(498 172) scale(0.50)"/><path d="M501 206h4V360h-4Z"/><use href="#fir" transform="translate(501 193) scale(0.19)"/><path d="M504 208h4V360h-4Z"/><use href="#fir" transform="translate(504 190) scale(0.27)"/><path d="M507 210h4V360h-4Z"/><use href="#fir" transform="translate(507 181) scale(0.44)"/><path d="M510 212h4V360h-4Z"/><use href="#fir" transform="translate(510 181) scale(0.47)"/><path d="M513 213h4V360h-4Z"/><use href="#fir" transform="translate(513 200) scale(0.20)"/><path d="M516 215h4V360h-4Z"/><use href="#fir" transform="translate(516 207) scale(0.12)"/><path d="M519 216h4V360h-4Z"/><use href="#fir" transform="translate(519 186) scale(0.46)"/><path d="M522 218h4V360h-4Z"/><use href="#fir" transform="translate(522 203) scale(0.22)"/><path d="M525 219h4V360h-4Z"/><use href="#fir" transform="translate(525 194) scale(0.37)"/><path d="M528 220h4V360h-4Z"/><use href="#fir" transform="translate(528 193) scale(0.40)"/><path d="M531 222h4V360h-4Z"/><use href="#fir" transform="translate(531 198) scale(0.36)"/><path d="M534 223h4V360h-4Z"/><use href="#fir" transform="translate(534 191) scale(0.48)"/><path d="M537 224h4V360h-4Z"/><use href="#fir" transform="translate(537 198) scale(0.39)"/><path d="M540 225h4V360h-4Z"/><use href="#fir" transform="translate(540 204) scale(0.31)"/><path d="M543 226h4V360h-4Z"/><use href="#fir" transform="translate(543 215) scale(0.16)"/><path d="M546 227h4V360h-4Z"/><use href="#fir" transform="translate(546 218) scale(0.14)"/><path d="M549 227h4V360h-4Z"/><use href="#fir" transform="translate(549 202) scale(0.37)"/><path d="M552 228h4V360h-4Z"/><use href="#fir" transform="translate(552 216) scale(0.17)"/><path d="M555 229h4V360h-4Z"/><use href="#fir" transform="translate(555 196) scale(0.50)"/><path d="M558 229h4V360h-4Z"/><use href="#fir" transform="translate(558 210) scale(0.29)"/><path d="M561 230h4V360h-4Z"/><use href="#fir" transform="translate(561 216) scale(0.20)"/><path d="M564 230q22 4 55 7l-104 3v100h52Z"/><path d="M564 230h4V360h-4Z"/><use href="#fir" transform="translate(564 214) scale(0.24)"/><path d="M567 231h4V360h-4Z"/><use href="#fir" transform="translate(567 207) scale(0.36)"/><path d="M570 231h4V360h-4Z"/><use href="#fir" transform="translate(570 209) scale(0.33)"/><path d="M573 232h4V360h-4Z"/><use href="#fir" transform="translate(573 224) scale(0.12)"/><path d="M576 232h4V360h-4Z"/><use href="#fir" transform="translate(576 203) scale(0.43)"/><path d="M579 233h4V360h-4Z"/><use href="#fir" transform="translate(579 220) scale(0.20)"/><path d="M582 233h4V360h-4Z"/><use href="#fir" transform="translate(582 220) scale(0.19)"/><path d="M585 234h4V360h-4Z"/><use href="#fir" transform="translate(585 210) scale(0.36)"/><path d="M588 234h4V360h-4Z"/><use href="#fir" transform="translate(588 210) scale(0.37)"/><path d="M591 235h4V360h-4Z"/><use href="#fir" transform="translate(591 221) scale(0.22)"/><path d="M594 236h4V360h-4Z"/><use href="#fir" transform="translate(594 221) scale(0.22)"/><path d="M597 236h4V360h-4Z"/><use href="#fir" transform="translate(597 224) scale(0.18)"/><path d="M600 237h4V360h-4Z"/><use href="#fir" transform="translate(600 230) scale(0.09)"/><path d="M603 238h4V360h-4Z"/><use href="#fir" transform="translate(603 223) scale(0.23)"/><path d="M606 239h4V360h-4Z"/><use href="#fir" transform="translate(606 231) scale(0.11)"/><path d="M609 240h4V360h-4Z"/><use href="#fir" transform="translate(609 236) scale(0.05)"/><path d="M612 241h4V360h-4Z"/><use href="#fir" transform="translate(612 231) scale(0.14)"/><path d="M615 242h4V360h-4Z"/><use href="#fir" transform="translate(615 236) scale(0.09)"/><path d="M618 244h4V360h-4Z"/><use href="#fir" transform="translate(618 232) scale(0.17)"/><path d="M621 245h4V360h-4Z"/><use href="#fir" transform="translate(621 241) scale(0.06)"/><path d="M624 246h4V360h-4Z"/><use href="#fir" transform="translate(624 241) scale(0.08)"/><path d="M627 248h4V360h-4Z"/><use href="#fir" transform="translate(627 240) scale(0.11)"/><path d="M630 250h4V360h-4Z"/><use href="#fir" transform="translate(630 248) scale(0.02)"/><path d="M633 251h4V360h-4Z"/><use href="#fir" transform="translate(633 249) scale(0.02)"/><path d="M636 253h4V360h-4Z"/><use href="#fir" transform="translate(636 249) scale(0.05)"/><path d="M639 255h4V360h-4Z"/><use href="#fir" transform="translate(639 253) scale(0.03)"/><path d="M642 256h4V360h-4Z"/><use href="#fir" transform="translate(642 254) scale(0.02)"/><path d="M645 258q22 4 55 7l-104 3v100h52Z"/><path d="M645 258h4V360h-4Z"/><use href="#fir" transform="translate(645 257) scale(0.00)"/></g><g fill="#211b30"><path d="M909 322q-22 4 -55 7l104 3v100h-52Z"/><path d="M909 322h4V360h-4Z"/><use href="#fir" transform="translate(909 320) scale(0.02)"/><path d="M912 321h4V360h-4Z"/><use href="#fir" transform="translate(912 318) scale(0.03)"/><path d="M915 319h4V360h-4Z"/><use href="#fir" transform="translate(915 314) scale(0.08)"/><path d="M918 317h4V360h-4Z"/><use href="#fir" transform="translate(918 314) scale(0.04)"/><path d="M921 315h4V360h-4Z"/><use href="#fir" transform="translate(921 311) scale(0.06)"/><path d="M924 314h4V360h-4Z"/><use href="#fir" transform="translate(924 312) scale(0.02)"/><path d="M927 312h4V360h-4Z"/><use href="#fir" transform="translate(927 303) scale(0.14)"/><path d="M930 311h4V360h-4Z"/><use href="#fir" transform="translate(930 300) scale(0.17)"/><path d="M933 310h4V360h-4Z"/><use href="#fir" transform="translate(933 294) scale(0.24)"/><path d="M936 308h4V360h-4Z"/><use href="#fir" transform="translate(936 292) scale(0.24)"/><path d="M939 307h4V360h-4Z"/><use href="#fir" transform="translate(939 303) scale(0.05)"/><path d="M942 306h4V360h-4Z"/><use href="#fir" transform="translate(942 289) scale(0.26)"/><path d="M945 305h4V360h-4Z"/><use href="#fir" transform="translate(945 290) scale(0.23)"/><path d="M948 304h4V360h-4Z"/><use href="#fir" transform="translate(948 279) scale(0.38)"/><path d="M951 303h4V360h-4Z"/><use href="#fir" transform="translate(951 279) scale(0.36)"/><path d="M954 302h4V360h-4Z"/><use href="#fir" transform="translate(954 271) scale(0.47)"/><path d="M957 301h4V360h-4Z"/><use href="#fir" transform="translate(957 295) scale(0.08)"/><path d="M960 301h4V360h-4Z"/><use href="#fir" transform="translate(960 266) scale(0.53)"/><path d="M963 300h4V360h-4Z"/><use href="#fir" transform="translate(963 283) scale(0.26)"/><path d="M966 299h4V360h-4Z"/><use href="#fir" transform="translate(966 274) scale(0.38)"/><path d="M969 299h4V360h-4Z"/><use href="#fir" transform="translate(969 268) scale(0.48)"/><path d="M972 298h4V360h-4Z"/><use href="#fir" transform="translate(972 254) scale(0.66)"/><path d="M975 298h4V360h-4Z"/><use href="#fir" transform="translate(975 265) scale(0.50)"/><path d="M978 297h4V360h-4Z"/><use href="#fir" transform="translate(978 246) scale(0.78)"/><path d="M981 297h4V360h-4Z"/><use href="#fir" transform="translate(981 248) scale(0.75)"/><path d="M984 296h4V360h-4Z"/><use href="#fir" transform="translate(984 290) scale(0.08)"/><path d="M987 296h4V360h-4Z"/><use href="#fir" transform="translate(987 288) scale(0.12)"/><path d="M990 295h4V360h-4Z"/><use href="#fir" transform="translate(990 266) scale(0.44)"/><path d="M993 295h4V360h-4Z"/><use href="#fir" transform="translate(993 259) scale(0.54)"/><path d="M996 294h4V360h-4Z"/><use href="#fir" transform="translate(996 257) scale(0.57)"/><path d="M999 294h4V360h-4Z"/><use href="#fir" transform="translate(999 286) scale(0.12)"/><path d="M1002 293h4V360h-4Z"/><use href="#fir" transform="translate(1002 266) scale(0.41)"/><path d="M1005 292h4V360h-4Z"/><use href="#fir" transform="translate(1005 250) scale(0.63)"/><path d="M1008 291h4V360h-4Z"/><use href="#fir" transform="translate(1008 264) scale(0.41)"/><path d="M1011 291h4V360h-4Z"/><use href="#fir" transform="translate(1011 282) scale(0.13)"/><path d="M1014 290h4V360h-4Z"/><use href="#fir" transform="translate(1014 278) scale(0.17)"/><path d="M1017 289h4V360h-4Z"/><use href="#fir" transform="translate(1017 269) scale(0.31)"/><path d="M1020 287h4V360h-4Z"/><use href="#fir" transform="translate(1020 257) scale(0.45)"/><path d="M1023 286h4V360h-4Z"/><use href="#fir" transform="translate(1023 227) scale(0.90)"/><path d="M1026 285h4V360h-4Z"/><use href="#fir" transform="translate(1026 264) scale(0.31)"/><path d="M1029 284h4V360h-4Z"/><use href="#fir" transform="translate(1029 272) scale(0.18)"/><path d="M1032 282h4V360h-4Z"/><use href="#fir" transform="translate(1032 223) scale(0.90)"/><path d="M1035 281h4V360h-4Z"/><use href="#fir" transform="translate(1035 247) scale(0.52)"/><path d="M1038 279h4V360h-4Z"/><use href="#fir" transform="translate(1038 257) scale(0.32)"/><path d="M1041 278h4V360h-4Z"/><use href="#fir" transform="translate(1041 229) scale(0.75)"/><path d="M1044 276h4V360h-4Z"/><use href="#fir" transform="translate(1044 249) scale(0.41)"/><path d="M1047 274h4V360h-4Z"/><use href="#fir" transform="translate(1047 231) scale(0.66)"/><path d="M1050 272h4V360h-4Z"/><use href="#fir" transform="translate(1050 258) scale(0.21)"/><path d="M1053 271h4V360h-4Z"/><use href="#fir" transform="translate(1053 221) scale(0.75)"/><path d="M1056 269h4V360h-4Z"/><use href="#fir" transform="translate(1056 210) scale(0.89)"/><path d="M1059 267h4V360h-4Z"/><use href="#fir" transform="translate(1059 254) scale(0.19)"/><path d="M1062 265h4V360h-4Z"/><use href="#fir" transform="translate(1062 234) scale(0.48)"/><path d="M1065 263h4V360h-4Z"/><use href="#fir" transform="translate(1065 255) scale(0.12)"/><path d="M1068 261h4V360h-4Z"/><use href="#fir" transform="translate(1068 253) scale(0.11)"/><path d="M1071 259h4V360h-4Z"/><use href="#fir" transform="translate(1071 214) scale(0.69)"/><path d="M1074 258h4V360h-4Z"/><use href="#fir" transform="translate(1074 236) scale(0.34)"/><path d="M1077 256h4V360h-4Z"/><use href="#fir" transform="translate(1077 220) scale(0.54)"/><path d="M1080 254h4V360h-4Z"/><use href="#fir" transform="translate(1080 231) scale(0.35)"/><path d="M1083 253h4V360h-4Z"/><use href="#fir" transform="translate(1083 216) scale(0.56)"/><path d="M1086 251h4V360h-4Z"/><use href="#fir" transform="translate(1086 191) scale(0.91)"/><path d="M1089 249h4V360h-4Z"/><use href="#fir" transform="translate(1089 207) scale(0.64)"/><path d="M1092 248h4V360h-4Z"/><use href="#fir" transform="translate(1092 203) scale(0.69)"/><path d="M1095 246h4V360h-4Z"/><use href="#fir" transform="translate(1095 195) scale(0.78)"/><path d="M1098 245h4V360h-4Z"/><use href="#fir" transform="translate(1098 198) scale(0.71)"/><path d="M1101 244h4V360h-4Z"/><use href="#fir" transform="translate(1101 182) scale(0.95)"/><path d="M1104 243h4V360h-4Z"/><use href="#fir" transform="translate(1104 183) scale(0.92)"/><path d="M1107 242h4V360h-4Z"/><use href="#fir" transform="translate(1107 183) scale(0.91)"/><path d="M1110 241h4V360h-4Z"/><use href="#fir" transform="translate(1110 220) scale(0.31)"/><path d="M1113 240h4V360h-4Z"/><use href="#fir" transform="translate(1113 217) scale(0.35)"/><path d="M1116 239h4V360h-4Z"/><use href="#fir" transform="translate(1116 211) scale(0.43)"/><path d="M1119 238h4V360h-4Z"/><use href="#fir" transform="translate(1119 218) scale(0.30)"/><path d="M0 105h4V360h-4Z"/><use href="#fir" transform="translate(0 47) scale(0.88)"/><path d="M3 107h4V360h-4Z"/><use href="#fir" transform="translate(3 51) scale(0.85)"/><path d="M6 108h4V360h-4Z"/><use href="#fir" transform="translate(6 92) scale(0.24)"/><path d="M9 110h4V360h-4Z"/><use href="#fir" transform="translate(9 91) scale(0.28)"/><path d="M12 112h4V360h-4Z"/><use href="#fir" transform="translate(12 77) scale(0.53)"/><path d="M15 114h4V360h-4Z"/><use href="#fir" transform="translate(15 92) scale(0.33)"/><path d="M18 116h4V360h-4Z"/><use href="#fir" transform="translate(18 64) scale(0.79)"/><path d="M21 117h4V360h-4Z"/><use href="#fir" transform="translate(21 104) scale(0.19)"/><path d="M24 119h4V360h-4Z"/><use href="#fir" transform="translate(24 106) scale(0.19)"/><path d="M27 120h4V360h-4Z"/><use href="#fir" transform="translate(27 110) scale(0.14)"/><path d="M30 122h4V360h-4Z"/><use href="#fir" transform="translate(30 68) scale(0.83)"/><path d="M33 123h4V360h-4Z"/><use href="#fir" transform="translate(33 86) scale(0.57)"/><path d="M36 125h4V360h-4Z"/><use href="#fir" transform="translate(36 108) scale(0.25)"/><path d="M39 126h4V360h-4Z"/><use href="#fir" transform="translate(39 112) scale(0.21)"/><path d="M42 127h4V360h-4Z"/><use href="#fir" transform="translate(42 111) scale(0.23)"/><path d="M45 128h4V360h-4Z"/><use href="#fir" transform="translate(45 91) scale(0.56)"/><path d="M48 129h4V360h-4Z"/><use href="#fir" transform="translate(48 78) scale(0.78)"/><path d="M51 130h4V360h-4Z"/><use href="#fir" transform="translate(51 99) scale(0.47)"/><path d="M54 131h4V360h-4Z"/><use href="#fir" transform="translate(54 99) scale(0.48)"/><path d="M57 132h4V360h-4Z"/><use href="#fir" transform="translate(57 96) scale(0.55)"/><path d="M60 133h4V360h-4Z"/><use href="#fir" transform="translate(60 85) scale(0.72)"/><path d="M63 133h4V360h-4Z"/><use href="#fir" transform="translate(63 78) scale(0.85)"/><path d="M66 134h4V360h-4Z"/><use href="#fir" transform="translate(66 86) scale(0.73)"/><path d="M69 134h4V360h-4Z"/><use href="#fir" transform="translate(69 86) scale(0.73)"/><path d="M72 135h4V360h-4Z"/><use href="#fir" transform="translate(72 118) scale(0.26)"/><path d="M75 136h4V360h-4Z"/><use href="#fir" transform="translate(75 120) scale(0.24)"/><path d="M78 136h4V360h-4Z"/><use href="#fir" transform="translate(78 80) scale(0.85)"/><path d="M81 137h4V360h-4Z"/><use href="#fir" transform="translate(81 109) scale(0.42)"/><path d="M84 137h4V360h-4Z"/><use href="#fir" transform="translate(84 83) scale(0.82)"/><path d="M87 137h4V360h-4Z"/><use href="#fir" transform="translate(87 110) scale(0.42)"/><path d="M90 138h4V360h-4Z"/><use href="#fir" transform="translate(90 97) scale(0.62)"/><path d="M93 138h4V360h-4Z"/><use href="#fir" transform="translate(93 130) scale(0.12)"/><path d="M96 139h4V360h-4Z"/><use href="#fir" transform="translate(96 91) scale(0.74)"/><path d="M99 140h4V360h-4Z"/><use href="#fir" transform="translate(99 99) scale(0.62)"/><path d="M102 140h4V360h-4Z"/><use href="#fir" transform="translate(102 98) scale(0.63)"/><path d="M105 141h4V360h-4Z"/><use href="#fir" transform="translate(105 98) scale(0.66)"/><path d="M108 142h4V360h-4Z"/><use href="#fir" transform="translate(108 127) scale(0.23)"/><path d="M111 143h4V360h-4Z"/><use href="#fir" transform="translate(111 93) scale(0.76)"/><path d="M114 144h4V360h-4Z"/><use href="#fir" transform="translate(114 106) scale(0.58)"/><path d="M117 145h4V360h-4Z"/><use href="#fir" transform="translate(117 103) scale(0.64)"/><path d="M120 146h4V360h-4Z"/><use href="#fir" transform="translate(120 92) scale(0.83)"/><path d="M123 147h4V360h-4Z"/><use href="#fir" transform="translate(123 89) scale(0.89)"/><path d="M126 148h4V360h-4Z"/><use href="#fir" transform="translate(126 133) scale(0.22)"/><path d="M129 149h4V360h-4Z"/><use href="#fir" transform="translate(129 123) scale(0.39)"/><path d="M132 151h4V360h-4Z"/><use href="#fir" transform="translate(132 133) scale(0.26)"/><path d="M135 152h4V360h-4Z"/><use href="#fir" transform="translate(135 138) scale(0.21)"/><path d="M138 154h4V360h-4Z"/><use href="#fir" transform="translate(138 138) scale(0.23)"/><path d="M141 155h4V360h-4Z"/><use href="#fir" transform="translate(141 93) scale(0.94)"/><path d="M144 157h4V360h-4Z"/><use href="#fir" transform="translate(144 98) scale(0.90)"/><path d="M147 159h4V360h-4Z"/><use href="#fir" transform="translate(147 137) scale(0.33)"/><path d="M150 160h4V360h-4Z"/><use href="#fir" transform="translate(150 99) scale(0.93)"/><path d="M153 162h4V360h-4Z"/><use href="#fir" transform="translate(153 103) scale(0.89)"/><path d="M156 164h4V360h-4Z"/><use href="#fir" transform="translate(156 136) scale(0.42)"/><path d="M159 166h4V360h-4Z"/><use href="#fir" transform="translate(159 111) scale(0.83)"/><path d="M162 168h4V360h-4Z"/><use href="#fir" transform="translate(162 143) scale(0.38)"/><path d="M165 169h4V360h-4Z"/><use href="#fir" transform="translate(165 127) scale(0.64)"/><path d="M168 171h4V360h-4Z"/><use href="#fir" transform="translate(168 158) scale(0.20)"/><path d="M171 173h4V360h-4Z"/><use href="#fir" transform="translate(171 124) scale(0.75)"/><path d="M174 175h4V360h-4Z"/><use href="#fir" transform="translate(174 143) scale(0.49)"/><path d="M177 177h4V360h-4Z"/><use href="#fir" transform="translate(177 119) scale(0.88)"/><path d="M180 179h4V360h-4Z"/><use href="#fir" transform="translate(180 163) scale(0.24)"/><path d="M183 180h4V360h-4Z"/><use href="#fir" transform="translate(183 164) scale(0.24)"/><path d="M186 182h4V360h-4Z"/><use href="#fir" transform="translate(186 153) scale(0.44)"/><path d="M189 183h4V360h-4Z"/><use href="#fir" transform="translate(189 136) scale(0.71)"/><path d="M192 185h4V360h-4Z"/><use href="#fir" transform="translate(192 162) scale(0.35)"/><path d="M195 186h4V360h-4Z"/><use href="#fir" transform="translate(195 180) scale(0.09)"/><path d="M198 188h4V360h-4Z"/><use href="#fir" transform="translate(198 150) scale(0.57)"/><path d="M201 189h4V360h-4Z"/><use href="#fir" transform="translate(201 131) scale(0.89)"/><path d="M204 190h4V360h-4Z"/><use href="#fir" transform="translate(204 160) scale(0.45)"/><path d="M207 191h4V360h-4Z"/><use href="#fir" transform="translate(207 131) scale(0.91)"/><path d="M210 193h4V360h-4Z"/><use href="#fir" transform="translate(210 162) scale(0.48)"/><path d="M213 193h4V360h-4Z"/><use href="#fir" transform="translate(213 138) scale(0.84)"/><path d="M216 194h4V360h-4Z"/><use href="#fir" transform="translate(216 179) scale(0.23)"/><path d="M219 195h4V360h-4Z"/><use href="#fir" transform="translate(219 162) scale(0.50)"/><path d="M222 196h4V360h-4Z"/><use href="#fir" transform="translate(222 178) scale(0.27)"/><path d="M225 197h4V360h-4Z"/><use href="#fir" transform="translate(225 188) scale(0.14)"/><path d="M228 197h4V360h-4Z"/><use href="#fir" transform="translate(228 153) scale(0.67)"/><path d="M231 198h4V360h-4Z"/><use href="#fir" transform="translate(231 179) scale(0.29)"/><path d="M234 198h4V360h-4Z"/><use href="#fir" transform="translate(234 143) scale(0.84)"/><path d="M237 199h4V360h-4Z"/><use href="#fir" transform="translate(237 183) scale(0.24)"/><path d="M240 200h4V360h-4Z"/><use href="#fir" transform="translate(240 167) scale(0.50)"/><path d="M243 200h4V360h-4Z"/><use href="#fir" transform="translate(243 156) scale(0.66)"/><path d="M246 200h4V360h-4Z"/><use href="#fir" transform="translate(246 185) scale(0.22)"/><path d="M249 201h4V360h-4Z"/><use href="#fir" transform="translate(249 167) scale(0.52)"/><path d="M252 201h4V360h-4Z"/><use href="#fir" transform="translate(252 156) scale(0.69)"/><path d="M255 202h4V360h-4Z"/><use href="#fir" transform="translate(255 169) scale(0.50)"/><path d="M258 203h4V360h-4Z"/><use href="#fir" transform="translate(258 188) scale(0.23)"/><path d="M261 203h4V360h-4Z"/><use href="#fir" transform="translate(261 178) scale(0.38)"/><path d="M264 204h4V360h-4Z"/><use href="#fir" transform="translate(264 192) scale(0.17)"/><path d="M267 204h4V360h-4Z"/><use href="#fir" transform="translate(267 166) scale(0.57)"/><path d="M270 205h4V360h-4Z"/><use href="#fir" transform="translate(270 165) scale(0.61)"/><path d="M273 206h4V360h-4Z"/><use href="#fir" transform="translate(273 163) scale(0.65)"/><path d="M276 207h4V360h-4Z"/><use href="#fir" transform="translate(276 157) scale(0.77)"/><path d="M279 208h4V360h-4Z"/><use href="#fir" transform="translate(279 181) scale(0.41)"/><path d="M282 209h4V360h-4Z"/><use href="#fir" transform="translate(282 178) scale(0.48)"/><path d="M285 210h4V360h-4Z"/><use href="#fir" transform="translate(285 148) scale(0.94)"/><path d="M288 211h4V360h-4Z"/><use href="#fir" transform="translate(288 150) scale(0.93)"/><path d="M291 212h4V360h-4Z"/><use href="#fir" transform="translate(291 163) scale(0.74)"/><path d="M294 214h4V360h-4Z"/><use href="#fir" transform="translate(294 169) scale(0.69)"/><path d="M297 215h4V360h-4Z"/><use href="#fir" transform="translate(297 160) scale(0.84)"/><path d="M300 217h4V360h-4Z"/><use href="#fir" transform="translate(300 167) scale(0.75)"/><path d="M303 218h4V360h-4Z"/><use href="#fir" transform="translate(303 173) scale(0.69)"/><path d="M306 220h4V360h-4Z"/><use href="#fir" transform="translate(306 171) scale(0.74)"/><path d="M309 221h4V360h-4Z"/><use href="#fir" transform="translate(309 206) scale(0.22)"/><path d="M312 223h4V360h-4Z"/><use href="#fir" transform="translate(312 189) scale(0.51)"/><path d="M315 225h4V360h-4Z"/><use href="#fir" transform="translate(315 203) scale(0.33)"/><path d="M318 227h4V360h-4Z"/><use href="#fir" transform="translate(318 210) scale(0.25)"/><path d="M321 229h4V360h-4Z"/><use href="#fir" transform="translate(321 187) scale(0.64)"/><path d="M324 230h4V360h-4Z"/><use href="#fir" transform="translate(324 183) scale(0.72)"/><path d="M327 232h4V360h-4Z"/><use href="#fir" transform="translate(327 214) scale(0.26)"/><path d="M330 234h4V360h-4Z"/><use href="#fir" transform="translate(330 193) scale(0.62)"/><path d="M333 236h4V360h-4Z"/><use href="#fir" transform="translate(333 192) scale(0.68)"/><path d="M336 238h4V360h-4Z"/><use href="#fir" transform="translate(336 218) scale(0.30)"/><path d="M339 240h4V360h-4Z"/><use href="#fir" transform="translate(339 220) scale(0.30)"/><path d="M342 241h4V360h-4Z"/><use href="#fir" transform="translate(342 208) scale(0.50)"/><path d="M345 243h4V360h-4Z"/><use href="#fir" transform="translate(345 223) scale(0.30)"/><path d="M348 245h4V360h-4Z"/><use href="#fir" transform="translate(348 216) scale(0.43)"/><path d="M351 246h4V360h-4Z"/><use href="#fir" transform="translate(351 229) scale(0.25)"/><path d="M354 248h4V360h-4Z"/><use href="#fir" transform="translate(354 188) scale(0.91)"/><path d="M357 250h4V360h-4Z"/><use href="#fir" transform="translate(357 204) scale(0.70)"/><path d="M360 251h4V360h-4Z"/><use href="#fir" transform="translate(360 199) scale(0.79)"/><path d="M363 252h4V360h-4Z"/><use href="#fir" transform="translate(363 193) scale(0.91)"/><path d="M366 253h4V360h-4Z"/><use href="#fir" transform="translate(366 197) scale(0.86)"/><path d="M369 255h4V360h-4Z"/><use href="#fir" transform="translate(369 234) scale(0.32)"/><path d="M372 256h4V360h-4Z"/><use href="#fir" transform="translate(372 225) scale(0.47)"/><path d="M375 257h4V360h-4Z"/><use href="#fir" transform="translate(375 231) scale(0.39)"/><path d="M378 258h4V360h-4Z"/><use href="#fir" transform="translate(378 221) scale(0.57)"/><path d="M381 259h4V360h-4Z"/><use href="#fir" transform="translate(381 222) scale(0.57)"/><path d="M384 259h4V360h-4Z"/><use href="#fir" transform="translate(384 224) scale(0.53)"/><path d="M387 260h4V360h-4Z"/><use href="#fir" transform="translate(387 202) scale(0.89)"/><path d="M390 261h4V360h-4Z"/><use href="#fir" transform="translate(390 247) scale(0.21)"/><path d="M393 261h4V360h-4Z"/><use href="#fir" transform="translate(393 251) scale(0.15)"/><path d="M396 262h4V360h-4Z"/><use href="#fir" transform="translate(396 233) scale(0.43)"/><path d="M399 262h4V360h-4Z"/><use href="#fir" transform="translate(399 227) scale(0.54)"/><path d="M402 263h4V360h-4Z"/><use href="#fir" transform="translate(402 219) scale(0.66)"/><path d="M405 263h4V360h-4Z"/><use href="#fir" transform="translate(405 213) scale(0.75)"/><path d="M408 264h4V360h-4Z"/><use href="#fir" transform="translate(408 252) scale(0.18)"/><path d="M411 264h4V360h-4Z"/><use href="#fir" transform="translate(411 228) scale(0.55)"/><path d="M414 265h4V360h-4Z"/><use href="#fir" transform="translate(414 247) scale(0.27)"/><path d="M417 265h4V360h-4Z"/><use href="#fir" transform="translate(417 231) scale(0.52)"/><path d="M420 266h4V360h-4Z"/><use href="#fir" transform="translate(420 247) scale(0.28)"/><path d="M423 267h4V360h-4Z"/><use href="#fir" transform="translate(423 240) scale(0.41)"/><path d="M426 267h4V360h-4Z"/><use href="#fir" transform="translate(426 225) scale(0.64)"/><path d="M429 268h4V360h-4Z"/><use href="#fir" transform="translate(429 252) scale(0.24)"/><path d="M432 269h4V360h-4Z"/><use href="#fir" transform="translate(432 233) scale(0.55)"/><path d="M435 269h4V360h-4Z"/><use href="#fir" transform="translate(435 221) scale(0.73)"/><path d="M438 270h4V360h-4Z"/><use href="#fir" transform="translate(438 209) scale(0.94)"/><path d="M441 271h4V360h-4Z"/><use href="#fir" transform="translate(441 210) scale(0.93)"/><path d="M444 272h4V360h-4Z"/><use href="#fir" transform="translate(444 221) scale(0.77)"/><path d="M447 273h4V360h-4Z"/><use href="#fir" transform="translate(447 251) scale(0.33)"/><path d="M450 274h4V360h-4Z"/><use href="#fir" transform="translate(450 225) scale(0.75)"/><path d="M453 275h4V360h-4Z"/><use href="#fir" transform="translate(453 234) scale(0.62)"/><path d="M456 277h4V360h-4Z"/><use href="#fir" transform="translate(456 260) scale(0.25)"/><path d="M459 278h4V360h-4Z"/><use href="#fir" transform="translate(459 222) scale(0.85)"/><path d="M462 280h4V360h-4Z"/><use href="#fir" transform="translate(462 231) scale(0.75)"/><path d="M465 281h4V360h-4Z"/><use href="#fir" transform="translate(465 225) scale(0.86)"/><path d="M468 283h4V360h-4Z"/><use href="#fir" transform="translate(468 262) scale(0.32)"/><path d="M471 284h4V360h-4Z"/><use href="#fir" transform="translate(471 254) scale(0.45)"/><path d="M474 286h4V360h-4Z"/><use href="#fir" transform="translate(474 227) scale(0.91)"/><path d="M477 288h4V360h-4Z"/><use href="#fir" transform="translate(477 260) scale(0.43)"/><path d="M480 290h4V360h-4Z"/><use href="#fir" transform="translate(480 244) scale(0.69)"/><path d="M483 292h4V360h-4Z"/><use href="#fir" transform="translate(483 280) scale(0.17)"/><path d="M486 293h4V360h-4Z"/><use href="#fir" transform="translate(486 270) scale(0.35)"/><path d="M489 295h4V360h-4Z"/><use href="#fir" transform="translate(489 270) scale(0.37)"/><path d="M492 297h4V360h-4Z"/><use href="#fir" transform="translate(492 271) scale(0.40)"/><path d="M495 299h4V360h-4Z"/><use href="#fir" transform="translate(495 253) scale(0.71)"/><path d="M498 301h4V360h-4Z"/><use href="#fir" transform="translate(498 252) scale(0.75)"/><path d="M501 303h4V360h-4Z"/><use href="#fir" transform="translate(501 264) scale(0.60)"/><path d="M504 304h4V360h-4Z"/><use href="#fir" transform="translate(504 292) scale(0.18)"/><path d="M507 306h4V360h-4Z"/><use href="#fir" transform="translate(507 276) scale(0.46)"/><path d="M510 308h4V360h-4Z"/><use href="#fir" transform="translate(510 275) scale(0.50)"/><path d="M513 309h4V360h-4Z"/><use href="#fir" transform="translate(513 274) scale(0.52)"/><path d="M516 311h4V360h-4Z"/><use href="#fir" transform="translate(516 303) scale(0.12)"/><path d="M519 313h4V360h-4Z"/><use href="#fir" transform="translate(519 301) scale(0.17)"/><path d="M522 314h4V360h-4Z"/><use href="#fir" transform="translate(522 283) scale(0.47)"/><path d="M525 315h4V360h-4Z"/><use href="#fir" transform="translate(525 290) scale(0.38)"/><path d="M528 317h4V360h-4Z"/><use href="#fir" transform="translate(528 307) scale(0.15)"/><path d="M531 318h4V360h-4Z"/><use href="#fir" transform="translate(531 302) scale(0.23)"/><path d="M534 319h4V360h-4Z"/><use href="#fir" transform="translate(534 303) scale(0.24)"/><path d="M537 320h4V360h-4Z"/><use href="#fir" transform="translate(537 317) scale(0.04)"/><path d="M540 321h4V360h-4Z"/><use href="#fir" transform="translate(540 302) scale(0.28)"/><path d="M543 322h4V360h-4Z"/><use href="#fir" transform="translate(543 320) scale(0.02)"/><path d="M546 323h4V360h-4Z"/><use href="#fir" transform="translate(546 309) scale(0.21)"/><path d="M549 323h4V360h-4Z"/><use href="#fir" transform="translate(549 313) scale(0.15)"/><path d="M552 324h4V360h-4Z"/><use href="#fir" transform="translate(552 322) scale(0.02)"/><path d="M555 325h4V360h-4Z"/><use href="#fir" transform="translate(555 319) scale(0.09)"/><path d="M558 325h4V360h-4Z"/><use href="#fir" transform="translate(558 319) scale(0.08)"/><path d="M561 326h4V360h-4Z"/><use href="#fir" transform="translate(561 323) scale(0.04)"/><path d="M564 326q22 4 55 7l-104 3v100h52Z"/><path d="M564 326h4V360h-4Z"/><use href="#fir" transform="translate(564 324) scale(0.02)"/></g><g fill="#302039" transform="translate(949 134)">
<path d="M-22 99V24h7v75h32V24h7v75h8v5h-64v-5Z M-33 41h67v5h-67ZM-44 15Q0 24 44 15L41 22Q0 31-41 22Z M-35 23h70v6h-70ZM-3 26h6v17h-6Z"/>
<path fill="#ffbd78" d="M-25 54h12v12h-12ZM15 54h12v12H15Z"/></g><path transform="translate(635 76) scale(1.2)" fill="#492a40" d="M-11-4Q-4-4 0 0Q5-5 11-4Q4-2 0 4Z"/><path transform="translate(666 99) scale(0.8)" fill="#492a40" d="M-11-4Q-4-4 0 0Q5-5 11-4Q4-2 0 4Z"/><path transform="translate(700 66) scale(0.7)" fill="#492a40" d="M-11-4Q-4-4 0 0Q5-5 11-4Q4-2 0 4Z"/><path transform="translate(614 90) scale(0.6)" fill="#492a40" d="M-11-4Q-4-4 0 0Q5-5 11-4Q4-2 0 4Z"/><path transform="translate(858 112) scale(0.7)" fill="#492a40" d="M-11-4Q-4-4 0 0Q5-5 11-4Q4-2 0 4Z"/><path transform="translate(880 94) scale(0.9)" fill="#492a40" d="M-11-4Q-4-4 0 0Q5-5 11-4Q4-2 0 4Z"/><path fill="#38263f" d="M535 269H661L637 272 672 275 612 278 623 281 571 287 588 291 547 300H495Z M962 254L846 251 872 256 820 258 862 261 844 263 897 269 874 271 968 282Z"/><path fill="#211b30" d="M460 360L510 306 562 315 547 322 585 330 580 334 621 339 597 342 662 348 689 360Z M811 360L874 344 848 342 919 329 900 326 951 303 1064 360Z"/><path fill="#38263f" d="M630 268l64 5 -39 2 26 2 -21 3 16 3 -23 5 12 3 -12 3 10 5 -61 20 -12 -45Z M895 253l-55 5 22 3 -13 2 13 3 -17 3 20 4 -26 3 19 5 -12 2 18 3 -21 5 72 26Z"/><path fill="#211b30" d="M565 332l120 10 -25 3 29 6 -20 1 40 8H563Z M908 329l-55 6 16 3 -42 6 13 3 -66 13h148Z"/></svg>
`````

</details>

<details>
<summary>extension/background.js</summary>

`````javascript
const api=globalThis.browser||chrome;
const bridge='http://127.0.0.1:47821/';
let cache,stamp=0;
let quiet;
async function notifications(value){
  const setting=api.contentSettings?.notifications;
  if(!setting||quiet===value)return;
  try{
    if(value)await setting.set({primaryPattern:'<all_urls>',setting:'block',scope:'regular'});
    else await setting.clear({scope:'regular'});
    quiet=value;
  }catch{quiet=undefined}
}
async function state(force=false){
  if(!force && cache && Date.now()-stamp<2000)return cache;
  try{
    const res=await fetch(bridge+'browser',{method:'POST',headers:{'X-StudyGuard':'1'}});
    if(!res.ok)throw Error();
    cache=await res.json();
    stamp=Date.now();
  }catch{
    if(!cache||Date.now()-stamp>15000||cache.end_timestamp<Date.now()/1000){await notifications(false);return {active:false}}
  }
  await notifications(!!cache.quiet);
  return cache;
}
function forbidden(raw,s){
  if(!s.active||!/^https?:/.test(raw))return false;
  const host=new URL(raw).hostname;
  if(['localhost','127.0.0.1','[::1]'].includes(host))return false;
  function matches(value){
    const name=value.trim().toLowerCase().replace(/^https?:\/\//,'').split('/')[0];
    return name&&(host===name||host.endsWith('.'+name));
  }
  return s.deny.some(matches)||(s.restricted&&!s.allowed_websites.some(matches));
}
async function block(id,url,reason){
  const host=new URL(url).hostname;
  const current=await api.tabs.get(id).catch(()=>null);
  if(current?.url!==url)return;
  await api.tabs.update(id,{url:api.runtime.getURL('blocked.html')+'?reason='+encodeURIComponent(reason)+'&target='+encodeURIComponent(host)});
  await fetch(bridge+'incident',{method:'POST',headers:{'X-StudyGuard':'1','X-Site':host}}).catch(()=>{});
}
async function check(id,url){
  if(!url?.startsWith('http'))return;
  if(forbidden(url,await state()))await block(id,url,'Website blocked during focus');
}
api.tabs.onUpdated.addListener((id,info,tab)=>{if(info.url||info.status==='loading')check(id,info.url||tab.url)});
api.tabs.onActivated.addListener(({tabId})=>api.tabs.get(tabId).then(tab=>check(tabId,tab.url)).catch(()=>{}));
api.runtime.onMessage.addListener((msg,sender,reply)=>{
  if(msg.type==='GET_STUDY_STATE'){state().then(reply);return true}
  if(msg.type==='YOUTUBE_BLOCKED'&&sender.tab)state(true).then(s=>{
    if(s.active&&s.studyYT)block(sender.tab.id,msg.detail,msg.reason);
  });
});
api.alarms.create('sync',{periodInMinutes:.5});
api.alarms.onAlarm.addListener(async()=>{
  if((await state(true)).active)for(const tab of await api.tabs.query({active:true}))check(tab.id,tab.url);
});

`````

</details>

<details>
<summary>extension/blocked.html</summary>

`````html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>StudyGuard — Blocked</title>
  <style>
    body {
      margin: 0;
      font-family: "Segoe UI", system-ui, sans-serif;
      background: #0f172a;
      color: #f8fafc;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
    }
    .card {
      background: #1e293b;
      border: 2px solid #ef4444;
      border-radius: 16px;
      padding: 36px 42px;
      max-width: 560px;
      text-align: center;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
    }
    h1 { color: #f87171; margin-top: 0; font-size: 28px; }
    p { color: #cbd5e1; line-height: 1.6; }
    .meta {
      background: #0f172a;
      border-radius: 8px;
      padding: 12px;
      margin-top: 18px;
      font-family: Consolas, monospace;
      font-size: 13px;
      color: #94a3b8;
      word-break: break-all;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Focus Mode Active — Blocked</h1>
    <p id="reason">This page is blocked while your StudyGuard timer is running.</p>
    <p>Close this tab and get back to your syllabus! StudyGuard has logged this distraction.</p>
    <div class="meta" id="target"></div>
  </div>
  <script src="blocked.js"></script>
</body>
</html>

`````

</details>

<details>
<summary>extension/blocked.js</summary>

`````javascript
const params = new URLSearchParams(window.location.search);
const reason = params.get("reason");
const target = params.get("target");
if (reason) document.getElementById("reason").textContent = reason;
if (target) document.getElementById("target").textContent = target;

`````

</details>

<details>
<summary>extension/content_youtube.js</summary>

`````javascript
const api=globalThis.browser||chrome;
const style=document.createElement("style");
style.textContent="#comments,#related,ytd-reel-shelf-renderer,ytd-rich-shelf-renderer,ytd-watch-next-secondary-results-renderer,ytd-browse[page-subtype=home] #contents,a[href^='/shorts/'],.ytp-endscreen-content,.ytp-ce-element{display:none!important}";
document.head.append(style);
style.disabled=true;
setInterval(evaluateYouTubePage,5000);
let lastCheckedUrl = "";

function normalize(str) {
  return (str || "").trim().toLowerCase();
}

function isChannelAllowlisted(candidates, allowlist) {
  if (!allowlist || allowlist.length === 0) return false;
  const cleanAllow = allowlist.map((c) => normalize(c).replace(/^@/, "")).filter(Boolean);
  for (const cand of candidates) {
    const cleanCand = normalize(cand).replace(/^@/, "");
    if (!cleanCand) continue;
    for (const allowed of cleanAllow) {
      if (cleanCand === allowed) {
        return true;
      }
    }
  }
  return false;
}

function collectChannelCandidates() {
  const candidates = [];
  const path = window.location.pathname;
  if (path.startsWith("/@") || path.startsWith("/channel/") || path.startsWith("/c/")) {
    candidates.push(path.split("/")[1] || "");
  }

  const selectors = [
    "ytd-video-owner-renderer ytd-channel-name a",
    "ytd-video-owner-renderer a.yt-simple-endpoint",
    "#owner #channel-name a",
    "#channel-handle",
    "ytd-channel-name #text",
    'meta[itemprop="channelId"]'
  ];

  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (!el) continue;
    if (el.tagName === "META") {
      candidates.push(el.getAttribute("content") || "");
    } else {
      candidates.push(el.textContent || "");
      const href = el.getAttribute("href") || "";
      if (href) {
        candidates.push(href.replace(/^\//, "").split("/")[0]);
      }
    }
  }
  return candidates.filter(Boolean);
}

async function evaluateYouTubePage() {
  let state;
  try {
    state = await api.runtime.sendMessage({ type: "GET_STUDY_STATE" });
  } catch (_) {
    return;
  }
  const enabled=!!(state?.active && state.studyYT);
  style.disabled=!enabled;
  if(!enabled)return;

  const path = window.location.pathname;
  if (path === "/" || path === "" || path.startsWith("/shorts")) {
    api.runtime.sendMessage({
      type: "YOUTUBE_BLOCKED",
      reason: "YouTube Home Feed & Shorts are blocked during study sessions",
      detail: window.location.href
    });
    return;
  }

  if (!state.restricted)return;
  const target=location.href;
  if (path.startsWith("/watch") || path.startsWith("/@") || path.startsWith("/channel/") || path.startsWith("/c/")) {
    // Wait briefly for YouTube SPA DOM to render channel metadata
    setTimeout(() => {
      if(target!==location.href||style.disabled)return;
      const candidates = collectChannelCandidates();
      if (candidates.length === 0) return;
      if (!isChannelAllowlisted(candidates, state.allowed_youtube_channels || [])) {
        api.runtime.sendMessage({
          type: "YOUTUBE_BLOCKED",
          reason: `YouTube channel not in allowlist (${candidates[0]})`,
          detail: window.location.href
        });
      }
    }, 1200);
  }
}

window.addEventListener("yt-navigate-finish", evaluateYouTubePage);
const observer = new MutationObserver(() => {
  if (window.location.href !== lastCheckedUrl) {
    lastCheckedUrl = window.location.href;
    evaluateYouTubePage();
  }
});
observer.observe(document.documentElement, { childList: true, subtree: true });
evaluateYouTubePage();

`````

</details>

<details>
<summary>extension/manifest.json</summary>

`````json
{
  "manifest_version": 3,
  "name": "StudyGuard Blocker",
  "version": "2.0.0",
  "description": "Blocks distracting websites and non-allowlisted YouTube channels during active StudyGuard sessions.",
  "permissions": [
    "tabs",
    "alarms"
  ],
  "host_permissions": [
    "*://*.youtube.com/*",
    "http://127.0.0.1/*"
  ],
  "background": {
    "scripts": [
      "background.js"
    ]
  },
  "content_scripts": [
    {
      "matches": [
        "*://*.youtube.com/*"
      ],
      "js": [
        "content_youtube.js"
      ],
      "run_at": "document_idle"
    }
  ],
  "browser_specific_settings": {
    "gecko": {
      "id": "studyguard@local",
      "strict_min_version": "109.0"
    }
  }
}
`````

</details>

<details>
<summary>chromium/background.js</summary>

`````javascript
const api=globalThis.browser||chrome;
const bridge='http://127.0.0.1:47821/';
let cache,stamp=0;
let quiet;
async function notifications(value){
  const setting=api.contentSettings?.notifications;
  if(!setting||quiet===value)return;
  try{
    if(value)await setting.set({primaryPattern:'<all_urls>',setting:'block',scope:'regular'});
    else await setting.clear({scope:'regular'});
    quiet=value;
  }catch{quiet=undefined}
}
async function state(force=false){
  if(!force && cache && Date.now()-stamp<2000)return cache;
  try{
    const res=await fetch(bridge+'browser',{method:'POST',headers:{'X-StudyGuard':'1'}});
    if(!res.ok)throw Error();
    cache=await res.json();
    stamp=Date.now();
  }catch{
    if(!cache||Date.now()-stamp>15000||cache.end_timestamp<Date.now()/1000){await notifications(false);return {active:false}}
  }
  await notifications(!!cache.quiet);
  return cache;
}
function forbidden(raw,s){
  if(!s.active||!/^https?:/.test(raw))return false;
  const host=new URL(raw).hostname;
  if(['localhost','127.0.0.1','[::1]'].includes(host))return false;
  function matches(value){
    const name=value.trim().toLowerCase().replace(/^https?:\/\//,'').split('/')[0];
    return name&&(host===name||host.endsWith('.'+name));
  }
  return s.deny.some(matches)||(s.restricted&&!s.allowed_websites.some(matches));
}
async function block(id,url,reason){
  const host=new URL(url).hostname;
  const current=await api.tabs.get(id).catch(()=>null);
  if(current?.url!==url)return;
  await api.tabs.update(id,{url:api.runtime.getURL('blocked.html')+'?reason='+encodeURIComponent(reason)+'&target='+encodeURIComponent(host)});
  await fetch(bridge+'incident',{method:'POST',headers:{'X-StudyGuard':'1','X-Site':host}}).catch(()=>{});
}
async function check(id,url){
  if(!url?.startsWith('http'))return;
  if(forbidden(url,await state()))await block(id,url,'Website blocked during focus');
}
api.tabs.onUpdated.addListener((id,info,tab)=>{if(info.url||info.status==='loading')check(id,info.url||tab.url)});
api.tabs.onActivated.addListener(({tabId})=>api.tabs.get(tabId).then(tab=>check(tabId,tab.url)).catch(()=>{}));
api.runtime.onMessage.addListener((msg,sender,reply)=>{
  if(msg.type==='GET_STUDY_STATE'){state().then(reply);return true}
  if(msg.type==='YOUTUBE_BLOCKED'&&sender.tab)state(true).then(s=>{
    if(s.active&&s.studyYT)block(sender.tab.id,msg.detail,msg.reason);
  });
});
api.alarms.create('sync',{periodInMinutes:.5});
api.alarms.onAlarm.addListener(async()=>{
  if((await state(true)).active)for(const tab of await api.tabs.query({active:true}))check(tab.id,tab.url);
});

`````

</details>

<details>
<summary>chromium/blocked.html</summary>

`````html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>StudyGuard — Blocked</title>
  <style>
    body {
      margin: 0;
      font-family: "Segoe UI", system-ui, sans-serif;
      background: #0f172a;
      color: #f8fafc;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
    }
    .card {
      background: #1e293b;
      border: 2px solid #ef4444;
      border-radius: 16px;
      padding: 36px 42px;
      max-width: 560px;
      text-align: center;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
    }
    h1 { color: #f87171; margin-top: 0; font-size: 28px; }
    p { color: #cbd5e1; line-height: 1.6; }
    .meta {
      background: #0f172a;
      border-radius: 8px;
      padding: 12px;
      margin-top: 18px;
      font-family: Consolas, monospace;
      font-size: 13px;
      color: #94a3b8;
      word-break: break-all;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Focus Mode Active — Blocked</h1>
    <p id="reason">This page is blocked while your StudyGuard timer is running.</p>
    <p>Close this tab and get back to your syllabus! StudyGuard has logged this distraction.</p>
    <div class="meta" id="target"></div>
  </div>
  <script src="blocked.js"></script>
</body>
</html>

`````

</details>

<details>
<summary>chromium/blocked.js</summary>

`````javascript
const params = new URLSearchParams(window.location.search);
const reason = params.get("reason");
const target = params.get("target");
if (reason) document.getElementById("reason").textContent = reason;
if (target) document.getElementById("target").textContent = target;

`````

</details>

<details>
<summary>chromium/content_youtube.js</summary>

`````javascript
const api=globalThis.browser||chrome;
const style=document.createElement("style");
style.textContent="#comments,#related,ytd-reel-shelf-renderer,ytd-rich-shelf-renderer,ytd-watch-next-secondary-results-renderer,ytd-browse[page-subtype=home] #contents,a[href^='/shorts/'],.ytp-endscreen-content,.ytp-ce-element{display:none!important}";
document.head.append(style);
style.disabled=true;
setInterval(evaluateYouTubePage,5000);
let lastCheckedUrl = "";

function normalize(str) {
  return (str || "").trim().toLowerCase();
}

function isChannelAllowlisted(candidates, allowlist) {
  if (!allowlist || allowlist.length === 0) return false;
  const cleanAllow = allowlist.map((c) => normalize(c).replace(/^@/, "")).filter(Boolean);
  for (const cand of candidates) {
    const cleanCand = normalize(cand).replace(/^@/, "");
    if (!cleanCand) continue;
    for (const allowed of cleanAllow) {
      if (cleanCand === allowed) {
        return true;
      }
    }
  }
  return false;
}

function collectChannelCandidates() {
  const candidates = [];
  const path = window.location.pathname;
  if (path.startsWith("/@") || path.startsWith("/channel/") || path.startsWith("/c/")) {
    candidates.push(path.split("/")[1] || "");
  }

  const selectors = [
    "ytd-video-owner-renderer ytd-channel-name a",
    "ytd-video-owner-renderer a.yt-simple-endpoint",
    "#owner #channel-name a",
    "#channel-handle",
    "ytd-channel-name #text",
    'meta[itemprop="channelId"]'
  ];

  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (!el) continue;
    if (el.tagName === "META") {
      candidates.push(el.getAttribute("content") || "");
    } else {
      candidates.push(el.textContent || "");
      const href = el.getAttribute("href") || "";
      if (href) {
        candidates.push(href.replace(/^\//, "").split("/")[0]);
      }
    }
  }
  return candidates.filter(Boolean);
}

async function evaluateYouTubePage() {
  let state;
  try {
    state = await api.runtime.sendMessage({ type: "GET_STUDY_STATE" });
  } catch (_) {
    return;
  }
  const enabled=!!(state?.active && state.studyYT);
  style.disabled=!enabled;
  if(!enabled)return;

  const path = window.location.pathname;
  if (path === "/" || path === "" || path.startsWith("/shorts")) {
    api.runtime.sendMessage({
      type: "YOUTUBE_BLOCKED",
      reason: "YouTube Home Feed & Shorts are blocked during study sessions",
      detail: window.location.href
    });
    return;
  }

  if (!state.restricted)return;
  const target=location.href;
  if (path.startsWith("/watch") || path.startsWith("/@") || path.startsWith("/channel/") || path.startsWith("/c/")) {
    // Wait briefly for YouTube SPA DOM to render channel metadata
    setTimeout(() => {
      if(target!==location.href||style.disabled)return;
      const candidates = collectChannelCandidates();
      if (candidates.length === 0) return;
      if (!isChannelAllowlisted(candidates, state.allowed_youtube_channels || [])) {
        api.runtime.sendMessage({
          type: "YOUTUBE_BLOCKED",
          reason: `YouTube channel not in allowlist (${candidates[0]})`,
          detail: window.location.href
        });
      }
    }, 1200);
  }
}

window.addEventListener("yt-navigate-finish", evaluateYouTubePage);
const observer = new MutationObserver(() => {
  if (window.location.href !== lastCheckedUrl) {
    lastCheckedUrl = window.location.href;
    evaluateYouTubePage();
  }
});
observer.observe(document.documentElement, { childList: true, subtree: true });
evaluateYouTubePage();

`````

</details>

<details>
<summary>chromium/manifest.json</summary>

`````json
{
  "manifest_version": 3,
  "name": "StudyGuard Blocker",
  "version": "2.0.0",
  "description": "Blocks distracting websites and non-allowlisted YouTube channels during active StudyGuard sessions.",
  "permissions": [
    "tabs",
    "alarms",
    "contentSettings"
  ],
  "host_permissions": [
    "*://*.youtube.com/*",
    "http://127.0.0.1/*"
  ],
  "background": {
    "service_worker": "background.js"
  },
  "content_scripts": [
    {
      "matches": [
        "*://*.youtube.com/*"
      ],
      "js": [
        "content_youtube.js"
      ],
      "run_at": "document_idle"
    }
  ]
}
`````

</details>

<details>
<summary>test_launch.py</summary>

`````python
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

`````

</details>

<details>
<summary>test_rules.py</summary>

`````python
import time
import unittest
from unittest.mock import patch
import rules
import sessions


class TestFocusPolicies(unittest.TestCase):
    def test_night_window(self):
        cfg = rules.validate(dict(games=['Game.exe'], scheduled=True, fromTime='22:00', untilTime='06:00'))
        for hour in (0,5,6,20,22,23):
            point=time.mktime((2026,12,12,hour,0,0,0,0,-1))
            self.assertEqual(bool(rules.game_block({'rules':cfg},point)),hour>=22 or hour<6)

    @patch('sessions.save_state')
    def test_breaks_and_earned_minutes(self, save):
        state={'rules':rules.validate(dict(earn=True, games=['Game.exe'],strict=True))}
        sessions.begin(state,30,{'rounds':2},time.time())
        self.assertTrue(rules.locked(state))
        for phase in ('Break','Focus','Idle'):
            sessions.advance(state,state['timer']['end_timestamp'])
            self.assertEqual(state['timer']['phase'],phase)
        self.assertFalse(rules.locked(state))
        self.assertEqual(rules.credit(state),15)
        state.update(spent=15,playUntil=200)
        self.assertEqual(rules.credit(state),0)
        self.assertEqual(rules.game_block(state,199),[])
        self.assertEqual(rules.game_block(state,200),['game.exe'])

    def test_browsing(self):
        state={'rules':rules.validate(dict(webQuiet=True,deny=['Example.org'])),
               'allowed_websites':['study.org'],'allowed_youtube_channels':[]}
        for mode in ('Light','Balanced','Deep','Exam'):
            sessions.begin(state,30,dict(mode=mode),time.time())
            cfg=rules.browser_state(state)
            self.assertEqual(cfg['active'], mode!='Light')
            self.assertEqual(cfg['restricted'],mode in ('Exam','Deep'))
            self.assertTrue(cfg['quiet'])
            self.assertEqual(cfg['deny'],['example.org'])
            if mode=='Exam': self.assertEqual(cfg['allowed_websites'],[])
            state['timer']['phase']='Break'
            self.assertFalse(rules.browser_state(state)['quiet'])


`````

</details>

<details>
<summary>test_studyguard.py</summary>

`````python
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

`````

</details>

<details>
<summary>syllabus_ai.py</summary>

`````python
import json
import re
import urllib.error
import urllib.request
from datetime import datetime
from html.parser import HTMLParser
from typing import List, Tuple


class _TextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self._skip_depth = 0
        self._chunks: List[str] = []

    def handle_starttag(self, tag: str, attrs) -> None:
        if tag in ("script", "style", "noscript", "svg", "nav", "footer"):
            self._skip_depth += 1
        elif tag in ("p", "br", "li", "h1", "h2", "h3", "h4", "tr", "div"):
            self._chunks.append("\n")

    def handle_endtag(self, tag: str) -> None:
        if tag in ("script", "style", "noscript", "svg", "nav", "footer") and self._skip_depth > 0:
            self._skip_depth -= 1

    def handle_data(self, data: str) -> None:
        if self._skip_depth == 0:
            text = data.strip()
            if text:
                self._chunks.append(text + " ")

    def get_text(self) -> str:
        raw = "".join(self._chunks)
        lines = [re.sub(r"\s+", " ", line).strip() for line in raw.splitlines()]
        return "\n".join(line for line in lines if line)


def extract_topics(text: str, max_topics: int = 80) -> List[str]:
    topics: List[str] = []
    seen = set()
    for line in text.splitlines():
        cleaned = re.sub(r"^[\-\*\•\d\.\)\s]+", "", line).strip()
        if 4 <= len(cleaned) <= 140 and cleaned.lower() not in seen:
            seen.add(cleaned.lower())
            topics.append(cleaned)
            if len(topics) >= max_topics:
                break
    return topics


def fetch_syllabus_from_url(url: str, timeout: int = 15) -> Tuple[str, List[str], str]:
    req = urllib.request.Request(
        url.strip(),
        headers={"User-Agent": "StudyGuard/1.0 (SyllabusFetcher)"},
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw_bytes = resp.read(2_000_000)
        content_type = resp.headers.get("Content-Type", "").lower()
    decoded = raw_bytes.decode("utf-8", errors="replace")
    if "html" in content_type or "<html" in decoded.lower():
        parser = _TextExtractor()
        parser.feed(decoded)
        text = parser.get_text()
    else:
        text = decoded.strip()
    text = text[:25000]
    topics = extract_topics(text)
    fetched_at = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    return text, topics, fetched_at


def ask_gemini(api_key: str, syllabus_text: str, topic: str, problem: str) -> str:
    if not api_key.strip():
        return "Error: No Gemini API key configured. Add your key in the Settings tab or GEMINI_API_KEY env var."
    prompt = (
        "You are StudyGuard AI Tutor. The student is currently in a focused study session.\n"
        "Use their syllabus context below to give clear, concise, step-by-step advice on the problem.\n"
        "Include: (1) Direct explanation of the concept/mistake, (2) Key formula or rule, (3) 1 quick practice check.\n\n"
        f"--- SYLLABUS CONTEXT ---\n{syllabus_text[:12000]}\n\n"
        f"--- TOPIC ---\n{topic or 'General'}\n\n"
        f"--- STUDENT PROBLEM ---\n{problem}\n"
    )
    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"gemini-2.5-flash:generateContent?key={api_key.strip()}"
    )
    payload = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.4, "maxOutputTokens": 1024},
    }).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        candidates = data.get("candidates", [])
        if not candidates:
            return "No response returned from Gemini."
        parts = candidates[0].get("content", {}).get("parts", [])
        return "\n".join(p.get("text", "") for p in parts).strip() or "Empty response."
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        return f"Gemini API HTTP {e.code}: {body[:400]}"
    except Exception as e:
        return f"Gemini request failed: {e}"

`````

</details>

