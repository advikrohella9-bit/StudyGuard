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
