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
