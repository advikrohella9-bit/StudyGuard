# StudyGuard

A Windows focus timer, app/browser distraction blocker, and study planner packaged into a single executable (`StudyGuard.exe`) with two modes—**Desktop** and **Lite**—sharing one local session history.

> **Private repository:** Access to source, issues, and the [`v1.0` release](https://github.com/advikrohella9-bit/StudyGuard/releases/tag/v1.0) is restricted to authorized collaborators. Full design and source reference documentation lives in [StudyGuard.md](StudyGuard.md).

---

## Contents

- [Desktop vs. Lite Modes](#desktop-vs-lite-modes)
- [Focus Timer & Breaks](#focus-timer--breaks)
- [App Blocking & Browser Extensions](#app-blocking--browser-extensions)
- [Planner, Insights & Extras](#planner-insights--extras)
- [Local Data & Permissions](#local-data--permissions)
- [Windows Requirements](#windows-requirements)
- [Getting the v1.0 Release](#getting-the-v10-release)
- [Building from Source](#building-from-source)
- [Support & Troubleshooting](#support--troubleshooting)

---

## Desktop vs. Lite Modes

| Feature | Desktop (`--desktop`) | Lite (`--lite`) |
|---|---|---|
| **Interface** | WebView2 + .NET 10 window, seven sections, glass controls, wallpapers & soundscapes | Compact native Tk countdown timer |
| **Session Controls** | Countdown (`1–12` rounds, breaks), stopwatch, Exam mode, idle pause, reflections | Single countdown (`1–480` min), start or end |
| **Blocking & Planning** | App blocker, browser bridge, calendar/agenda, coach, workspaces, insights | Off (saves study history under `General` only) |
| **Close / End Behavior** | Minimizes to system tray; alarm mixer plays on completion | Prompts before closing active timer; rings Windows bell |
| **Runtime** | Bundled Python + x64 .NET 10 Windows Desktop Runtime + WebView2 | Bundled Python + Tk only |

### Launch & Mode Switching

On first launch, StudyGuard asks whether to start in Lite (`Yes`) or Desktop (`No`) mode and saves the preference to `%APPDATA%\StudyGuard\launch-mode.txt`.

- **Re-open the startup chooser:** Hold **`Shift`** while launching from a fully closed state.
- **One-time CLI override** (when no instance is already running):
  ```powershell
  .\StudyGuard.exe --lite
  .\StudyGuard.exe --desktop
  ```
- **Switch in-app:** In Desktop, use **Settings → Switch to Lite** or the tray menu; in Lite, click **Switch to Desktop**. *(Note: the packaged Desktop-to-Lite transition has not been confirmed end-to-end.)*

---

## Focus Timer & Breaks

- **Duration & Stopwatch:** Countdown supports `1–480` minutes (`25`, `45`, `60`, `90` min presets in Desktop). Stopwatch counts up for one round up to a 24-hour (`1440` min) ceiling; stopping it counts as finished.
- **Rounds & Breaks:** Configure `1–12` rounds with `1–60` min short breaks and a `1–90` min long break after every 4th round (when more rounds remain).
- **Focus Modes:**
  - **Light:** Reminds you when a blocked app opens; no website filtering.
  - **Balanced:** Closes listed apps; blocks denied sites and applies optional YouTube study rules.
  - **Deep** *(default)*: Closes listed apps; enforces the website allowlist, denied sites, and optional YouTube channel filtering.
  - **Exam:** Runs a single round with an optional `0–60` min **Reading** phase before **Writing** (only writing time counts toward study history), disables idle pause, and blocks external HTTP/HTTPS sites while keeping local addresses accessible.
- **Idle Pause & Boundary Guard:** Desktop offers `Off`, `5`, `10`, or `20` min idle pause (up to `60` min in session options), pausing the timer and session blocking on inactivity and resuming on input. Breaks and idle pauses do not count as study time. If a phase boundary is missed by more than `90` seconds, the session ends instead of advancing.

---

## App Blocking & Browser Extensions

### Desktop App Blocker & Gaming Time
- **App Discovery:** Scans Windows shortcuts, registry entries, running processes, Steam, Epic, Riot, and Roblox (with VALORANT and Roblox presets), plus **Browse .exe** and manual `.exe` entry. Essential Windows and StudyGuard processes are excluded.
- **Safeguards:** Supports named blocklists, **Close now** (forced closure), **Strict mode** (locks rule changes and passes during focus; use **Emergency exit** and type `END` to stop early), and **App pass** (30s wait for a 5-min pause of the regular app list when enabled).
- **Gaming Time:** Separate `.exe` list with **Scheduled** windows (can cross midnight) and **Earned mode** (`15` min earned per full recorded study hour, redeemed in 15-min continuous blocks outside active focus while Desktop stays open).

### Browser Extensions
Browser extensions live in the repository (separate from `StudyGuard.exe`) and poll Desktop's local HTTP bridge at `http://127.0.0.1:47821`:

| Browser | Manifest | Installation |
|---|---|---|
| **Firefox** | [`extension/manifest.json`](extension/manifest.json) | Open `about:debugging` → **This Firefox** → **Load Temporary Add-on…** → select [`extension/manifest.json`](extension/manifest.json). |
| **Chrome / Edge** | [`chromium/manifest.json`](chromium/manifest.json) | Open `chrome://extensions` or `edge://extensions` → enable **Developer mode** → **Load unpacked** → select [`chromium/`](chromium). |

In **YouTube study mode**, the extension hides recommendations, comments, and Shorts, redirects Home/Shorts pages, and checks channel names/handles in restricted modes (`Deep` / `Exam`).

---

## Planner, Insights & Extras

- **Subjects:** `General`, `Chemistry`, `Physics`, `Pure Maths 1`, `Pure Maths 3`, `Probability & Statistics 1`, `Mechanics 1`, and `Computer Science`.
- **Planner:**
  - **Calendar & Agenda:** Schedule `Session`, `Revision` (with `1`, `3`, and `7`-day repeats), and `Exam` countdowns.
  - **Automatic Starts:** Opt-in per scheduled session (requires Desktop running and idle; skipped if missed by `≥ 60` s or if a timer is already active).
  - **Study Coach & Exam Survival:** Combines confidence (`1–5`), score (`0–100%`), and recent finishes to recommend durations, or generates a 7-day exam plan (`10–90` min blocks with `10`-min gaps).
  - **Workspaces & Parking:** Attach up to `12` PDFs, folders, or HTTPS URLs per subject; capture thoughts anytime with `Ctrl + N` (or optional global `Ctrl + Alt + K` / `N`).
  - **Focus Rooms & Challenges:** Share `SG-` room codes or `SGW-` progress snapshots locally/peer-to-peer (no central server).
- **Insights, Soundscapes & Appearance:**
  - Post-session reflections, **Today** (streak, 7-day bars, 84-day grid), **Ghost mode**, **Daily budget**, **Time machine**, **Monthly Wrapped**, **Patterns**, and **Focus garden** (`1` XP/min + `10` XP/finish, `300`-min weekly goal).
  - Six synthesized local soundscapes (`Rain`, `Embers`, `Brown noise`, `Shore`, `Breeze`, `Chimes`), unlockable environments, custom media playlists, and wallpaper mode (`Esc` to exit controls).

---

## Local Data & Permissions

All user state stays local under `%APPDATA%\StudyGuard\`:

| File / Folder | Purpose |
|---|---|
| `state.json` / `state.backup.json` | Timer state, history, agenda, profiles, blocklists, rules, gaming credit, and preferences |
| `launch-mode.txt` | Saved startup edition (`desktop` or `lite`) |
| `workspaces.json` | Subject workspace links (files, folders, URLs) |
| `webview_cache/` | WebView2 profile, localStorage (goals, reflections, notes, appearance), and IndexedDB (custom media) |
| `app.log`, `webview_cache\startup.log` | Diagnostic logs and generated alarm `.wav` files |

- **Network & External Services:** Desktop listens only on `127.0.0.1:47821` for the UI and browser extensions. External traffic occurs only if you opt in to **ntfy** phone alerts (`ntfy.sh`), open Spotify/workspace links, or configure a Gemini key.
- **Browser Extension Permissions:** `tabs`, `alarms`, `*://*.youtube.com/*`, `http://127.0.0.1/*` (plus `contentSettings` in [`chromium/manifest.json`](chromium/manifest.json) for optional site notification suppression).

---

## Windows Requirements

- **OS:** Windows 10 or Windows 11 (x64)
- **Desktop Mode:** **Microsoft Edge WebView2 Runtime** and **.NET 10 Windows Desktop Runtime (x64)**
- **Lite Mode:** No extra runtime required beyond `StudyGuard.exe`

---

## Getting the v1.0 Release

1. Open this repository's [**Releases (`v1.0`)**](https://github.com/advikrohella9-bit/StudyGuard/releases/tag/v1.0) page (requires repository access).
2. Download `StudyGuard.exe` and place it in a folder such as `C:\Study\StudyGuard.exe`.
3. *(Optional)* Verify the SHA-256 checksum matches the `v1.0` release asset (`3AD2FB1E48E212336ADA28D3E5FB0477000E43EE649E0CDC63BCCA0F396325E4`):
   ```powershell
   Get-FileHash .\StudyGuard.exe -Algorithm SHA256
   ```
4. Launch `StudyGuard.exe` and optionally load the Firefox or Chrome/Edge extension from [`extension/`](extension) or [`chromium/`](chromium).

---

## Building from Source

### Prerequisites
- Python 3.14 (`.venv` with `PyInstaller` and `pywebview` installed)
- **.NET 10 SDK** (for `webview_host`)

### Commands
Run inside `StudyGuard/` (exit any running `StudyGuard.exe` before packaging so the target executable is unlocked):

```powershell
# 1. Run unit tests
.\.venv\Scripts\python.exe -m unittest discover -v

# 2. Publish the .NET WebView2 desktop host into host_bin/
dotnet publish webview_host/StudyGuardHost.csproj -c Release -o host_bin

# 3. Package StudyGuard.exe into C:\Study
.\.venv\Scripts\python.exe -m PyInstaller --noconfirm --distpath C:\Study StudyGuard.spec
```

### Project Layout

| Path | Role |
|---|---|
| [`main.py`](main.py), [`lite.py`](lite.py), [`StudyGuard.spec`](StudyGuard.spec) | Entry point, local HTTP bridge (`127.0.0.1:47821`), mode switcher, Lite Tk UI, PyInstaller spec |
| [`sessions.py`](sessions.py), [`rules.py`](rules.py), [`state.py`](state.py) | Session lifecycle, idle pause, focus/gaming rules, JSON persistence |
| [`app_blocker.py`](app_blocker.py), [`native_host.py`](native_host.py), [`alarm.py`](alarm.py) | App scanner/blocker, browser bridge port & legacy native messaging, WAV alarm mixer |
| [`webview_host/`](webview_host) | C#/.NET 10 WebView2 host, tray icon, global hotkeys, and workspace launcher |
| [`ui/`](ui) | Desktop frontend (`index.html`, `app.js`, `catalog.js`, `studio.js`, `plus.js`, `wallpaper.js`, `world.js`, `ambience.js`) |
| [`extension/`](extension), [`chromium/`](chromium) | Firefox and Chrome/Edge Manifest V3 blocking extensions |
| [`test_studyguard.py`](test_studyguard.py), [`test_rules.py`](test_rules.py), [`test_review.py`](test_review.py), [`test_launch.py`](test_launch.py) | Unit tests |

---

## Support & Troubleshooting

- **`--lite` or `--desktop` only opens the existing window:** StudyGuard uses a single-instance mutex (`Global\StudyGuard_SingleInstance_Mutex`). Exit the running instance from the system tray (or close Lite) before passing a launch flag or rebuilding `StudyGuard.exe`.
- **Stuck in one mode:** Hold **`Shift`** while launching from a closed state, launch with `--lite` or `--desktop`, or delete `%APPDATA%\StudyGuard\launch-mode.txt`.
- **Desktop fails to start:** Install the **x64 .NET 10 Windows Desktop Runtime** and **WebView2 Runtime**, or choose **Yes** on the fallback prompt to open Lite mode. Check `%APPDATA%\StudyGuard\app.log` and `%APPDATA%\StudyGuard\webview_cache\startup.log` for details.
- **Websites aren't blocked:** Confirm Desktop mode (not Lite or `Light` focus mode) is running so `http://127.0.0.1:47821` is active. In Firefox, temporary add-ons loaded via `about:debugging` must be reloaded after a browser restart.
- **Known note:** A previously reported launch-time Windows blue screen has no confirmed root cause (`Lite` removes several startup dependencies, though it is not a verified fix).
