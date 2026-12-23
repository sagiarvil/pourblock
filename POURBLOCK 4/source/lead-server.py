#!/usr/bin/env python3
"""POURBLOCK B2B RFQ & Trade Enquiry Lead Capture Daemon (127.0.0.1:9091)."""
from __future__ import annotations

import datetime as dt
import fcntl
import json
import os
import re
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

STORE_PATH = Path(os.environ.get("PB_LEADS_FILE", "/var/lib/pourblock/leads.jsonl"))
WEBHOOK_URL = os.environ.get("PB_LEAD_WEBHOOK_URL", "").strip()
HOST = "127.0.0.1"
PORT = int(os.environ.get("PB_LEAD_PORT", "9091"))
MAX_BYTES = 32768
EMAIL_RE = re.compile(r"^[^@\s]{1,64}@[^@\s]+\.[^@\s]{2,24}$")
CTRL_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


def clean_str(val: Any, max_len: int = 200) -> str:
    if not isinstance(val, str):
        return ""
    return CTRL_RE.sub("", val).strip()[:max_len]


def classify_source(referrer: str, ai_header: str) -> str:
    if ai_header:
        return f"ai:{ai_header}"
    r = referrer.lower()
    for key, dom in (
        ("ai:chatgpt", "chatgpt.com"),
        ("ai:openai", "openai.com"),
        ("ai:perplexity", "perplexity.ai"),
        ("ai:claude", "claude.ai"),
        ("ai:gemini", "gemini.google.com"),
        ("ai:copilot", "copilot.microsoft.com"),
        ("search:google", "google."),
        ("search:bing", "bing.com"),
        ("search:yandex", "yandex."),
    ):
        if dom in r:
            return key
    return "direct_or_referral" if r else "direct"


class LeadHandler(BaseHTTPRequestHandler):
    server_version = "POURBLOCKLead/1.0"

    def log_message(self, fmt: str, *args: Any) -> None:
        return

    def _reply(self, code: int, payload: dict[str, Any]) -> None:
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def do_POST(self) -> None:
        if self.path.split("?", 1)[0] != "/api/lead":
            self._reply(404, {"ok": False, "error": "not_found"})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            length = -1
        if length <= 0 or length > MAX_BYTES:
            self._reply(413, {"ok": False, "error": "invalid_payload_size"})
            return
        try:
            data = json.loads(self.rfile.read(length).decode("utf-8"))
        except Exception:
            self._reply(400, {"ok": False, "error": "invalid_json"})
            return
        if not isinstance(data, dict):
            self._reply(400, {"ok": False, "error": "invalid_object"})
            return

        kind = clean_str(data.get("kind"), 16)
        if kind not in {"rfq", "trade"}:
            kind = "rfq"
        lang = "en" if clean_str(data.get("lang"), 5) == "en" else "tr"
        company = clean_str(data.get("company"), 150)
        name = clean_str(data.get("name"), 150)
        email = clean_str(data.get("email"), 150)
        city = clean_str(data.get("city"), 150)
        notes = clean_str(data.get("notes"), 1500)
        page_url = clean_str(data.get("pageUrl"), 400)
        referrer = clean_str(data.get("referrer"), 500)

        if not company or not name or not EMAIL_RE.match(email):
            self._reply(422, {"ok": False, "error": "validation_failed"})
            return

        clean_items: list[dict[str, Any]] = []
        raw_items = data.get("items")
        if isinstance(raw_items, list):
            for row in raw_items[:50]:
                if not isinstance(row, dict):
                    continue
                qty = row.get("qty", 1)
                qty_i = qty if isinstance(qty, int) and 1 <= qty <= 9999 else 1
                clean_items.append(
                    {
                        "sku": clean_str(row.get("sku"), 24),
                        "model": clean_str(row.get("model"), 80),
                        "size": clean_str(row.get("size"), 4),
                        "widthCm": row.get("widthCm") if isinstance(row.get("widthCm"), (int, float)) else 0,
                        "finish": clean_str(row.get("finish"), 16),
                        "finishLabel": clean_str(row.get("finishLabel"), 80),
                        "qty": qty_i,
                        "branding": clean_str(row.get("branding"), 140),
                    }
                )

        ai_hdr = clean_str(self.headers.get("X-AI-Referral", ""), 32)
        country = clean_str(self.headers.get("X-Country", ""), 8)
        record = {
            "ts": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
            "kind": kind,
            "lang": lang,
            "country": country,
            "source": classify_source(referrer, ai_hdr),
            "company": company,
            "name": name,
            "email": email,
            "city": city,
            "notes": notes,
            "itemCount": sum(x["qty"] for x in clean_items),
            "items": clean_items,
            "pageUrl": page_url,
            "referrer": referrer,
        }

        STORE_PATH.parent.mkdir(parents=True, exist_ok=True)
        line = (json.dumps(record, ensure_ascii=False) + "\n").encode("utf-8")
        fd = os.open(str(STORE_PATH), os.O_WRONLY | os.O_CREAT | os.O_APPEND, 0o600)
        try:
            fcntl.flock(fd, fcntl.LOCK_EX)
            os.write(fd, line)
        finally:
            fcntl.flock(fd, fcntl.LOCK_UN)
            os.close(fd)

        if WEBHOOK_URL.startswith("https://"):
            try:
                req = urllib.request.Request(
                    WEBHOOK_URL,
                    data=json.dumps(record, ensure_ascii=False).encode("utf-8"),
                    headers={"Content-Type": "application/json; charset=utf-8"},
                    method="POST",
                )
                urllib.request.urlopen(req, timeout=4).close()
            except Exception:
                pass

        self._reply(200, {"ok": True})


def main() -> None:
    STORE_PATH.parent.mkdir(parents=True, exist_ok=True)
    srv = ThreadingHTTPServer((HOST, PORT), LeadHandler)
    srv.serve_forever()


if __name__ == "__main__":
    main()
