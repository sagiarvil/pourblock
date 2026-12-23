#!/usr/bin/env python3
"""POURBLOCK B2B RFQ & Trade Enquiry Lead Capture & Mail Daemon (127.0.0.1:9091)."""
from __future__ import annotations

import datetime as dt
import fcntl
import html
import json
import os
import re
import smtplib
import subprocess
import threading
import urllib.request
from email.message import EmailMessage
from email.utils import formataddr, formatdate, make_msgid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

STORE_PATH = Path(os.environ.get("PB_LEADS_FILE", "/var/lib/pourblock/leads.jsonl"))
WEBHOOK_URL = os.environ.get("PB_LEAD_WEBHOOK_URL", "").strip()
SENDMAIL_BIN = Path(os.environ.get("PB_SENDMAIL_BIN", "/usr/sbin/sendmail"))
SMTP_HOST = os.environ.get("PB_SMTP_HOST", "127.0.0.1").strip()
SMTP_PORT = int(os.environ.get("PB_SMTP_PORT", "25"))
MAIL_TO = os.environ.get("PB_LEAD_MAIL_TO", "barisbagirlar@gmail.com").strip()
MAIL_FROM = os.environ.get("PB_LEAD_MAIL_FROM", "info@pourblock.com").strip()
DISABLE_MAIL = os.environ.get("PB_DISABLE_MAIL", "0").strip() == "1"
HOST = "127.0.0.1"
PORT = int(os.environ.get("PB_LEAD_PORT", "9091"))
MAX_BYTES = 32768
EMAIL_RE = re.compile(r"^[^@\s<>()]{1,64}@[^@\s<>()]+\.[^@\s<>()]{2,24}$")
CTRL_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")
HDR_CLEAN_RE = re.compile(r"[\r\n\x00-\x1f\x7f]+")


def clean_str(val: Any, max_len: int = 200) -> str:
    if not isinstance(val, str):
        return ""
    return CTRL_RE.sub("", val).strip()[:max_len]


def clean_hdr(val: str, max_len: int = 150) -> str:
    return HDR_CLEAN_RE.sub(" ", val).strip()[:max_len]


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


def build_email_message(record: dict[str, Any]) -> EmailMessage:
    is_trade = record.get("kind") == "trade"
    company = clean_hdr(str(record.get("company", "")))
    name = clean_hdr(str(record.get("name", "")))
    reply_email = clean_hdr(str(record.get("email", "")))
    phone = clean_hdr(str(record.get("phone", "")), 48)
    city = clean_hdr(str(record.get("city", "")))
    notes = str(record.get("notes", "")).strip()
    items: list[dict[str, Any]] = list(record.get("items") or [])
    item_count = int(record.get("itemCount") or 0)

    if is_trade:
        subject = f"[POURBLOCK İş Birliği / CAD] {company} — {name}"
        heading = "Mimar & Bayi İş Birliği Talebi"
    else:
        suffix = f" ({item_count} Ünite)" if item_count > 0 else ""
        subject = f"[POURBLOCK Teklif Talebi] {company} — {name}{suffix}"
        heading = "Kurumsal Proje & Teklif Talebi (RFQ)"

    lines = [
        f"POURBLOCK — {heading}",
        "=" * 56,
        f"Tarih (UTC) : {record.get('ts', '-')}",
        f"Firma       : {company or '-'}",
        f"Ad Soyad    : {name or '-'}",
        f"E-posta     : {reply_email or '-'}",
        f"Telefon     : {phone or '-'}",
        f"Şehir/Ülke  : {city or '-'}",
        f"Dil / Ülke  : {str(record.get('lang', 'tr')).upper()} / {record.get('country') or '-'}",
        f"Kaynak      : {record.get('source', '-')}",
        f"Sayfa URL   : {record.get('pageUrl') or '-'}",
    ]

    if items:
        lines.extend(["", "SEÇİLEN MİMARİ MODÜLLER:", "-" * 56])
        for idx, it in enumerate(items, 1):
            dim_parts = [f"{it.get('widthCm', 0)} cm"]
            if it.get("depthCm") and it.get("heightCm"):
                dim_parts = [f"{it.get('widthCm', 0)}×{it.get('depthCm')}×{it.get('heightCm')} cm"]
            brand_txt = f" | Kurumsal: {it['branding']}" if it.get("branding") else ""
            lines.append(
                f"{idx:02d}. {it.get('qty', 1)} × {it.get('model', '-')} "
                f"({it.get('sku', '-')} / {it.get('size', '-')} / {' '.join(dim_parts)}) "
                f"— {it.get('finish', '-')} {it.get('finishLabel', '')}{brand_txt}"
            )

    if notes:
        lines.extend(["", "PROJE NOTU / TALEP DETAYI:", "-" * 56, notes])

    lines.extend(["", "-" * 56, "POURBLOCK Architectural Modules · https://pourblock.com"])
    text_body = "\n".join(lines)

    esc = html.escape
    meta_rows = "".join(
        f'<tr><td style="padding:8px 12px;border-bottom:1px solid #dfdfd9;color:#63635f;width:140px;font-size:13px">{esc(k)}</td>'
        f'<td style="padding:8px 12px;border-bottom:1px solid #dfdfd9;color:#191917;font-size:13px;font-weight:500">{v}</td></tr>'
        for k, v in (
            ("Talep Türü", esc(heading)),
            ("Firma", esc(company or "-")),
            ("Ad Soyad", esc(name or "-")),
            ("E-posta", f'<a href="mailto:{esc(reply_email)}" style="color:#8c643d;text-decoration:none">{esc(reply_email)}</a>' if reply_email else "-"),
            ("Telefon", esc(phone or "-")),
            ("Şehir / Ülke", esc(city or "-")),
            ("Dil / Kaynak", esc(f"{str(record.get('lang', 'tr')).upper()} · {record.get('country') or '-'} · {record.get('source', '-')}")),
            ("Sayfa", esc(str(record.get("pageUrl") or "-"))),
            ("Tarih (UTC)", esc(str(record.get("ts") or "-"))),
        )
    )

    items_html = ""
    if items:
        rows_buf: list[str] = []
        for it in items:
            b_val = str(it.get("branding") or "").strip()
            b_sub = f'<br><span style="font-size:12px;color:#63635f">{esc(b_val)}</span>' if b_val else ""
            rows_buf.append(
                "<tr>"
                f'<td style="padding:8px 10px;border-bottom:1px solid #dfdfd9;font-family:monospace;font-size:12px;color:#8c643d">{esc(str(it.get("sku", "-")))}</td>'
                f'<td style="padding:8px 10px;border-bottom:1px solid #dfdfd9;font-size:13px;color:#191917"><strong>{esc(str(it.get("model", "-")))}</strong>{b_sub}</td>'
                f'<td style="padding:8px 10px;border-bottom:1px solid #dfdfd9;font-size:12px;color:#191917">{esc(str(it.get("size", "-")))} ({esc(str(it.get("widthCm", 0)))} cm)</td>'
                f'<td style="padding:8px 10px;border-bottom:1px solid #dfdfd9;font-size:12px;color:#191917">{esc(str(it.get("finish", "-")))} · {esc(str(it.get("finishLabel", "")))}</td>'
                f'<td style="padding:8px 10px;border-bottom:1px solid #dfdfd9;font-size:13px;font-weight:600;text-align:right;color:#191917">× {int(it.get("qty", 1))}</td>'
                "</tr>"
            )
        item_trs = "".join(rows_buf)
        items_html = (
            '<h3 style="margin:24px 0 10px;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#63635f">Seçilen Mimari Modüller</h3>'
            '<table style="width:100%;border-collapse:collapse;background:#ffffff;border:1px solid #dfdfd9">'
            '<thead><tr style="background:#f6f5f1;text-align:left">'
            '<th style="padding:8px 10px;font-size:11px;color:#63635f;border-bottom:1px solid #dfdfd9">KOD</th>'
            '<th style="padding:8px 10px;font-size:11px;color:#63635f;border-bottom:1px solid #dfdfd9">MODEL</th>'
            '<th style="padding:8px 10px;font-size:11px;color:#63635f;border-bottom:1px solid #dfdfd9">ÖLÇÜ</th>'
            '<th style="padding:8px 10px;font-size:11px;color:#63635f;border-bottom:1px solid #dfdfd9">YÜZEY</th>'
            '<th style="padding:8px 10px;font-size:11px;color:#63635f;border-bottom:1px solid #dfdfd9;text-align:right">ADET</th>'
            f'</tr></thead><tbody>{item_trs}</tbody></table>'
        )

    notes_html = (
        '<h3 style="margin:24px 0 10px;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#63635f">Proje Notu ve Talep Detayı</h3>'
        f'<div style="padding:14px 16px;background:#f6f5f1;border-left:3px solid #8c643d;color:#191917;font-size:13px;line-height:1.6;white-space:pre-wrap">{esc(notes)}</div>'
        if notes
        else ""
    )

    html_body = (
        '<!doctype html><html lang="tr"><body style="margin:0;padding:24px;background:#f6f5f1;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Arial,sans-serif;color:#191917">'
        '<div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #dfdfd9;padding:28px 32px">'
        '<div style="border-bottom:2px solid #191917;padding-bottom:14px;margin-bottom:20px">'
        '<div style="font-size:11px;letter-spacing:0.18em;color:#8c643d;font-weight:600">POURBLOCK · ARCHITECTURAL MODULES</div>'
        f'<h2 style="margin:6px 0 0;font-size:20px;font-weight:600;color:#191917">{esc(heading)}</h2>'
        '</div>'
        f'<table style="width:100%;border-collapse:collapse">{meta_rows}</table>'
        f'{items_html}{notes_html}'
        '<div style="margin-top:26px;padding-top:14px;border-top:1px solid #dfdfd9;font-size:11px;color:#63635f">'
        'Bu bildirim <a href="https://pourblock.com" style="color:#191917">pourblock.com</a> proje formu üzerinden otomatik iletilmiştir. '
        'Yanıtla (Reply) düğmesi doğrudan talep sahibinin e-posta adresine yönlenir.'
        '</div></div></body></html>'
    )

    msg = EmailMessage()
    msg["From"] = formataddr(("POURBLOCK Proje Masası", MAIL_FROM))
    msg["To"] = MAIL_TO
    if reply_email and EMAIL_RE.match(reply_email):
        msg["Reply-To"] = formataddr((name or company, reply_email))
    msg["Subject"] = subject
    msg["Date"] = formatdate(localtime=True)
    msg["Message-ID"] = make_msgid(domain="pourblock.com")
    msg["X-Mailer"] = "POURBLOCK-LeadEngine/2.0"
    msg.set_content(text_body)
    msg.add_alternative(html_body, subtype="html")
    return msg


def dispatch_email_async(record: dict[str, Any]) -> None:
    if DISABLE_MAIL or not MAIL_TO:
        return

    def _worker() -> None:
        msg = build_email_message(record)
        try:
            with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=8) as smtp:
                smtp.send_message(msg, from_addr=MAIL_FROM, to_addrs=[MAIL_TO])
            return
        except Exception:
            pass
        if SENDMAIL_BIN.exists():
            try:
                subprocess.run(
                    [str(SENDMAIL_BIN), "-t", "-i", "-f", MAIL_FROM],
                    input=msg.as_bytes(),
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    timeout=8,
                    check=False,
                )
            except Exception:
                pass

    threading.Thread(target=_worker, daemon=True).start()


class LeadHandler(BaseHTTPRequestHandler):
    server_version = "POURBLOCKLead/2.0"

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
        phone = clean_str(data.get("phone"), 48)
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
                        "depthCm": row.get("depthCm") if isinstance(row.get("depthCm"), (int, float)) else 0,
                        "heightCm": row.get("heightCm") if isinstance(row.get("heightCm"), (int, float)) else 0,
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
            "phone": phone,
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
            fcntl.flock(fd, os.LOCK_EX if hasattr(os, "LOCK_EX") else fcntl.LOCK_EX)
            os.write(fd, line)
        finally:
            fcntl.flock(fd, os.LOCK_UN if hasattr(os, "LOCK_UN") else fcntl.LOCK_UN)
            os.close(fd)

        dispatch_email_async(record)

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
