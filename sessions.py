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

