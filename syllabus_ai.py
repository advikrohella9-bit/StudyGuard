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
