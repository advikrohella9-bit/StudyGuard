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
