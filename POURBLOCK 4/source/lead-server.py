#!/usr/bin/env python3
"""POURBLOCK B2B Lead, Grounded Specification Concierge & Escalation Daemon (127.0.0.1:9091)."""
from __future__ import annotations

import collections
import datetime as dt
import fcntl
import html
import json
import os
import re
import smtplib
import subprocess
import threading
import time
import unicodedata
import urllib.request
from email.message import EmailMessage
from email.utils import formataddr, formatdate, make_msgid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

BASE_DIR = Path(__file__).resolve().parent
STORE_PATH = Path(os.environ.get("PB_LEADS_FILE", "/var/lib/pourblock/leads.jsonl"))
GROUNDING_PATH = Path(os.environ.get("PB_GROUNDING_FILE", str(BASE_DIR / "concierge-grounding.json")))
WEBHOOK_URL = os.environ.get("PB_LEAD_WEBHOOK_URL", "").strip()
SENDMAIL_BIN = Path(os.environ.get("PB_SENDMAIL_BIN", "/usr/sbin/sendmail"))
SMTP_HOST = os.environ.get("PB_SMTP_HOST", "127.0.0.1").strip()
SMTP_PORT = int(os.environ.get("PB_SMTP_PORT", "25"))
MAIL_TO = os.environ.get("PB_LEAD_MAIL_TO", "info@pourblock.com").strip()
MAIL_FROM = os.environ.get("PB_LEAD_MAIL_FROM", "info@pourblock.com").strip()
DISABLE_MAIL = os.environ.get("PB_DISABLE_MAIL", "0").strip() == "1"

GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash").strip()
RATE_LIMIT_PER_MIN = int(os.environ.get("CONCIERGE_RATE_LIMIT_PER_MIN", "15"))
TELEGRAM_BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
TELEGRAM_CHAT_ID = os.environ.get("TELEGRAM_CHAT_ID", "").strip()

HOST = "127.0.0.1"
PORT = int(os.environ.get("PB_LEAD_PORT", "9091"))
MAX_BYTES = 49152
EMAIL_RE = re.compile(r"^[^@\s<>()]{1,64}@[^@\s<>()]+\.[^@\s<>()]{2,24}$")
CTRL_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")
HDR_CLEAN_RE = re.compile(r"[\r\n\x00-\x1f\x7f]+")

_RATE_LOCK = threading.Lock()
_IP_HITS: dict[str, collections.deque[float]] = {}
_CACHE_LOCK = threading.Lock()
_LLM_CACHE: collections.OrderedDict[str, dict[str, Any]] = collections.OrderedDict()
_GROUNDING_DB: dict[str, Any] | None = None
_B2B_QA_INDEX: dict[str, list[tuple[set[str], str, dict[str, Any]]]] = {}


_B2B_BY_ID: dict[int, dict[str, Any]] = {}
_EXPORT_SUBTOPIC_RE = re.compile(r"\b(atr|eur\.?1|ispm|sandik|crate|crating|video|kalite kontrol|voltaj|110v|220v|priz|plug|fatura|kdv|vat|yangin|fire|bayi|distributor|paket|konteyner|container|gtip|hs code|incoterm|exw|fob|dap)\b")
_COUNTRY_RULES = [
    (re.compile(r"\b(almanya|berlin|munih|munich|frankfurt|dusseldorf|koln|cologne|hamburg|stuttgart|germany)\b"), 961),
    (re.compile(r"\b(hollanda|belcika|amsterdam|rotterdam|utrecht|bruksel|brussels|anvers|antwerp|netherlands|belgium)\b"), 962),
    (re.compile(r"\b(ingiltere|londra|manchester|birmingham|birlesik krallik|united kingdom|london|uk)\b"), 963),
    (re.compile(r"\b(fransa|isvicre|luksemburg|paris|lyon|zurih|zurich|cenevre|geneva|basel|france|switzerland|luxembourg)\b"), 964),
    (re.compile(r"\b(avusturya|viyana|vienna|isvec|stockholm|danimarka|kopenhag|copenhagen|norvec|oslo|iskandinav|austria|nordic|scandinav)\b"), 965),
    (re.compile(r"\b(dubai|abu dabi|abu dhabi|bae|uae|emirates)\b"), 966),
    (re.compile(r"\b(suudi|riyad|riyadh|cidde|jeddah|dammam|saudi)\b"), 967),
    (re.compile(r"\b(katar|doha|kuveyt|kuwait|bahreyn|bahrain|umman|oman|korfez|qatar|gcc)\b"), 968),
    (re.compile(r"\b(azerbaycan|baku|kazakistan|almati|astana|ozbekistan|taskent|turkmenistan|azerbaijan|kazakhstan|uzbekistan)\b"), 969),
    (re.compile(r"\b(kktc|kibris|lefkosa|girne|gazimagusa|cyprus|nicosia|kyrenia)\b"), 970),
    (re.compile(r"\b(gurcistan|tiflis|batum|georgia|tbilisi|batumi)\b"), 971),
    (re.compile(r"\b(romanya|bukres|bulgaristan|sofya|yunanistan|atina|selanik|romania|bucharest|bulgaria|sofia|greece|athens)\b"), 972),
    (re.compile(r"\b(sirbistan|arnavutluk|kosova|bosna|karadag|makedonya|serbia|albania|bosnia|montenegro)\b"), 973),
    (re.compile(r"\b(irak|erbil|bagdat|basra|iraq|baghdad)\b"), 974),
    (re.compile(r"\b(fas|cezayir|tunus|misir|libya|morocco|algeria|tunisia|egypt|north africa)\b"), 975),
    (re.compile(r"\b(nijerya|senegal|gana|kenya|etiyopya|tanzanya|nigeria|ghana|ethiopia|tanzania)\b"), 976),
    (re.compile(r"\b(abd|amerika|kanada|new york|miami|houston|toronto|usa|canada)\b"), 977),
    (re.compile(r"\b(italya|milano|roma|ispanya|madrid|barselona|portekiz|lizbon|italy|milan|spain|barcelona|portugal|lisbon)\b"), 978),
    (re.compile(r"\b(polonya|varsova|cekya|prag|macaristan|budapeste|poland|warsaw|czech|prague|hungary|budapest)\b"), 979),
]
_TR_REGION_RULES = [
    (re.compile(r"\b(istanbul|maslak|levent|atasehir|sisli|ikitelli|tuzla|beylikduzu)\b"), 937),
    (re.compile(r"\b(ankara|cankaya|sogutozu|cukurambar|ostim|sincan)\b"), 938),
    (re.compile(r"\b(bursa|nilufer|nosab|dosab|gemlik|inegol)\b"), 940),
    (re.compile(r"\b(antalya|mugla|bodrum|fethiye|marmaris|kusadasi|aydin)\b"), 941),
    (re.compile(r"\b(kocaeli|gebze|dilovasi|izmit|cayirova|sakarya)\b"), 942),
    (re.compile(r"\b(adana|mersin|gaziantep)\b"), 943),
    (re.compile(r"\b(kayseri|konya|eskisehir)\b"), 944),
    (re.compile(r"\b(tekirdag|corlu|cerkezkoy|kapakli|trakya)\b"), 945),
    (re.compile(r"\b(samsun|trabzon|ordu|karadeniz)\b"), 946),
    (re.compile(r"\b(diyarbakir|sanliurfa|mardin|van)\b"), 947),
    (re.compile(r"\b(denizli|manisa|balikesir|canakkale)\b"), 948),
]


def load_grounding() -> dict[str, Any]:
    global _GROUNDING_DB
    if _GROUNDING_DB is not None:
        return _GROUNDING_DB
    if GROUNDING_PATH.exists():
        try:
            _GROUNDING_DB = json.loads(GROUNDING_PATH.read_text(encoding="utf-8"))
            for entry in _GROUNDING_DB.get("b2bQaFull", []):
                _B2B_BY_ID[int(entry["id"])] = entry
            for lg in ("tr", "en"):
                idx_rows: list[tuple[set[str], str, dict[str, Any]]] = []
                for entry in _GROUNDING_DB.get("b2bQaFull", []):
                    q_s = entry.get("qTr" if lg == "tr" else "qEn", "")
                    v_s = " ".join(entry.get("variantsTr" if lg == "tr" else "variantsEn", []))
                    k_s = " ".join(entry.get("keywordsTr" if lg == "tr" else "keywordsEn", []))
                    full_norm = norm_text(f"{q_s} {v_s} {k_s}")
                    toks = {t for t in full_norm.split() if len(t) >= 2}
                    idx_rows.append((toks, norm_text(q_s), entry))
                _B2B_QA_INDEX[lg] = idx_rows
            return _GROUNDING_DB
        except Exception:
            pass
    _GROUNDING_DB = {"models": [], "finishes": [], "suites": [], "faqs": [], "b2bQaFull": [], "topicsEn": [], "topicsTr": []}
    return _GROUNDING_DB


def match_b2b_qa_server(nq: str, lang: str) -> dict[str, Any] | None:
    load_grounding()
    if re.match(r"^(fiyat|fiyatlar|maliyet|kac tl|price|prices|pricing|cost|how much)$", nq):
        return _B2B_BY_ID.get(626)
    if re.match(r"^(numune|kartela|numune kutusu|sample|samples|sample box|swatch)$", nq):
        return _B2B_BY_ID.get(517)
    if re.match(r"^(kac gunde|kac gunde gelir|teslim suresi|termin|uretim suresi|lead time|delivery time)$", nq):
        return _B2B_BY_ID.get(919)
    if re.match(r"^(garanti|garanti suresi|warranty|guarantee|garanti ne kadar)$", nq):
        return _B2B_BY_ID.get(924)
    q_toks = [t for t in nq.split() if len(t) >= 2]
    if not _EXPORT_SUBTOPIC_RE.search(nq) and len(q_toks) <= 6 and not re.search(r"\b(bayi|dealer|fiyat|price|numune|sample|franke|jura|wmf)\b", nq):
        for rx, cid in _COUNTRY_RULES:
            if rx.search(nq):
                return _B2B_BY_ID.get(cid)
        for rx, rid in _TR_REGION_RULES:
            if rx.search(nq):
                return _B2B_BY_ID.get(rid)
    rows = _B2B_QA_INDEX.get(lang) or []
    if not rows or not nq or not q_toks:
        return None
    best_entry: dict[str, Any] | None = None
    best_score = 0.0
    for toks, q_norm, entry in rows:
        if nq == q_norm:
            return entry
        q_word_set = set(q_norm.split())
        hits = 0.0
        for t in q_toks:
            if t in q_word_set or (len(t) >= 5 and t in q_norm):
                hits += 1.35
            elif t in toks:
                hits += 1.0
        if hits <= 0:
            continue
        coverage = hits / max(len(q_toks), 2)
        if nq in q_norm or q_norm in nq:
            coverage += 0.65
        eid = int(entry["id"])
        is_core = (
            eid <= 170 or 271 <= eid <= 392 or 503 <= eid <= 552
            or 623 <= eid <= 644 or 735 <= eid <= 754 or 825 <= eid <= 846
            or 917 <= eid <= 980 or eid >= 1081
        )
        if is_core:
            coverage += 0.12
        if coverage > best_score:
            best_score = coverage
            best_entry = entry
    return best_entry if best_score >= 0.72 else None


def check_rate_limit(ip: str) -> bool:
    now = time.monotonic()
    with _RATE_LOCK:
        dq = _IP_HITS.setdefault(ip, collections.deque())
        while dq and now - dq[0] > 60.0:
            dq.popleft()
        if len(dq) >= RATE_LIMIT_PER_MIN:
            return False
        dq.append(now)
        return True


def clean_str(val: Any, max_len: int = 200) -> str:
    if not isinstance(val, str):
        return ""
    return CTRL_RE.sub("", val).strip()[:max_len]


def clean_hdr(val: str, max_len: int = 150) -> str:
    return HDR_CLEAN_RE.sub(" ", val).strip()[:max_len]


def norm_text(val: str) -> str:
    folded = (
        val.lower()
        .replace("ğ", "g")
        .replace("ü", "u")
        .replace("ş", "s")
        .replace("ı", "i")
        .replace("İ", "i")
        .replace("ö", "o")
        .replace("ç", "c")
    )
    decomposed = unicodedata.normalize("NFD", folded)
    stripped = "".join(ch for ch in decomposed if unicodedata.category(ch) != "Mn")
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9.,+\-\s]", " ", stripped)).strip()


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


def append_jsonl(record: dict[str, Any]) -> None:
    STORE_PATH.parent.mkdir(parents=True, exist_ok=True)
    line = (json.dumps(record, ensure_ascii=False) + "\n").encode("utf-8")
    fd = os.open(str(STORE_PATH), os.O_WRONLY | os.O_CREAT | os.O_APPEND, 0o600)
    try:
        fcntl.flock(fd, fcntl.LOCK_EX)
        os.write(fd, line)
    finally:
        fcntl.flock(fd, fcntl.LOCK_UN)
        os.close(fd)


def send_email_message(msg: EmailMessage) -> None:
    if DISABLE_MAIL or not MAIL_TO:
        return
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


def send_telegram_alert(text: str) -> None:
    if not TELEGRAM_BOT_TOKEN or not TELEGRAM_CHAT_ID:
        return
    try:
        url = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage"
        payload = json.dumps({"chat_id": TELEGRAM_CHAT_ID, "text": text[:3900]}).encode("utf-8")
        req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
        urllib.request.urlopen(req, timeout=4).close()
    except Exception:
        pass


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
    msg["X-Mailer"] = "POURBLOCK-LeadEngine/3.0"
    msg.set_content(text_body)
    msg.add_alternative(html_body, subtype="html")
    return msg


def build_escalation_email(record: dict[str, Any]) -> EmailMessage:
    sid = clean_hdr(str(record.get("session_id", "PB-DESK")), 20)
    contact = clean_hdr(str(record.get("contact", "")), 150)
    company = clean_hdr(str(record.get("company", "")), 120)
    topic = clean_hdr(str(record.get("topic", "Proje Masası Teknik Dönüş")), 140)
    country = clean_hdr(str(record.get("country") or "-"), 12)
    active_sku = clean_hdr(str(record.get("active_sku") or "-"), 32)
    page_url = clean_hdr(str(record.get("page_url") or "-"), 300)
    transcript: list[dict[str, str]] = list(record.get("transcript") or [])

    subject = f"[POURBLOCK PROJECT DESK · {sid}] {country} — {topic[:72]}"

    t_lines = [
        f"{'MÜŞTERİ' if row.get('role') == 'user' else 'ASİSTAN'}: {row.get('text', '')}"
        for row in transcript
    ]
    text_body = "\n".join([
        f"POURBLOCK PROJECT DESK ESKALASYON BİLDİRİMİ [{sid}]",
        "=" * 58,
        f"Tarih (UTC)   : {record.get('ts', '-')}",
        f"İletişim      : {contact}",
        f"Firma / Şehir : {company or '-'}",
        f"Ülke / Dil    : {country} / {str(record.get('lang', 'tr')).upper()}",
        f"Aktif Model   : {active_sku}",
        f"Konu / Soru   : {topic}",
        f"Sayfa URL     : {page_url}",
        "",
        "SOHBET GEÇMİŞİ:",
        "-" * 58,
        *(t_lines or ["-"]),
        "",
        "-" * 58,
        "POURBLOCK Architectural Modules · https://pourblock.com",
    ])

    esc = html.escape
    contact_cell = (
        f'<a href="mailto:{esc(contact)}" style="color:#8c643d;font-weight:600">{esc(contact)}</a>'
        if EMAIL_RE.match(contact)
        else esc(contact)
    )
    meta_rows = "".join(
        f'<tr><td style="padding:8px 12px;border-bottom:1px solid #dfdfd9;color:#63635f;width:140px;font-size:13px">{esc(k)}</td>'
        f'<td style="padding:8px 12px;border-bottom:1px solid #dfdfd9;color:#191917;font-size:13px;font-weight:500">{v}</td></tr>'
        for k, v in (
            ("Oturum Kodu", f"<code>{esc(sid)}</code>"),
            ("İletişim", contact_cell),
            ("Firma / Şehir", esc(company or "-")),
            ("Ülke / Dil", esc(f"{country} · {str(record.get('lang', 'tr')).upper()}")),
            ("İncelenen SKU", esc(active_sku)),
            ("Konu / Talep", esc(topic)),
            ("Sayfa", esc(page_url)),
            ("Tarih (UTC)", esc(str(record.get("ts", "-")))),
        )
    )
    chat_html = "".join(
        f'<div style="margin-bottom:10px;padding:10px 12px;background:{"#191917" if row.get("role") == "user" else "#f6f5f1"};'
        f'color:{"#f6f5f1" if row.get("role") == "user" else "#191917"};border-left:3px solid {"#d5ab6b" if row.get("role") == "user" else "#8c643d"};font-size:13px;line-height:1.5">'
        f'<div style="font-size:10px;letter-spacing:0.1em;opacity:0.75;margin-bottom:4px">{"MÜŞTERİ" if row.get("role") == "user" else "PROJE MASASI ASİSTANI"}</div>'
        f'{esc(str(row.get("text", "")))}</div>'
        for row in transcript
    )

    html_body = (
        '<!doctype html><html lang="tr"><body style="margin:0;padding:24px;background:#f6f5f1;font-family:Inter,-apple-system,Segoe UI,Arial,sans-serif;color:#191917">'
        '<div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #dfdfd9;padding:28px 32px">'
        '<div style="border-bottom:2px solid #191917;padding-bottom:14px;margin-bottom:20px">'
        '<div style="font-size:11px;letter-spacing:0.18em;color:#8c643d;font-weight:600">POURBLOCK · PROJECT DESK CONCIERGE</div>'
        f'<h2 style="margin:6px 0 0;font-size:19px;font-weight:600;color:#191917">Teknik / Ticari Dönüş Talebi ({esc(sid)})</h2>'
        '</div>'
        f'<table style="width:100%;border-collapse:collapse">{meta_rows}</table>'
        '<h3 style="margin:22px 0 10px;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#63635f">Görüşme Özeti</h3>'
        f'{chat_html or "<p>-</p>"}'
        '</div></body></html>'
    )

    msg = EmailMessage()
    msg["From"] = formataddr(("POURBLOCK Project Desk", MAIL_FROM))
    msg["To"] = MAIL_TO
    if EMAIL_RE.match(contact):
        msg["Reply-To"] = formataddr((company or f"Visitor {sid}", contact))
    msg["Subject"] = subject
    msg["Date"] = formatdate(localtime=True)
    msg["Message-ID"] = make_msgid(domain="pourblock.com")
    msg["X-Mailer"] = "POURBLOCK-Concierge/3.0"
    msg.set_content(text_body)
    msg.add_alternative(html_body, subtype="html")
    return msg


def synthesize_grounded_concierge(payload: dict[str, Any], country: str) -> dict[str, Any]:
    """Zero-dependency grounded concierge reasoning: optional Gemini JSON + deterministic 100-topic synthesis."""
    db = load_grounding()
    lang = "en" if clean_str(payload.get("lang"), 5) == "en" else "tr"
    query = clean_str(payload.get("query"), 800)
    active_sku = clean_str(payload.get("active_sku"), 24)
    active_size = clean_str(payload.get("active_size"), 4) or "M"
    active_finish = clean_str(payload.get("active_finish"), 12)
    candidates = [clean_str(x, 24) for x in (payload.get("candidate_skus") or [])[:4] if isinstance(x, str)]
    history = payload.get("history") if isinstance(payload.get("history"), list) else []

    cache_key = f"{lang}:{active_sku}:{norm_text(query)}"
    with _CACHE_LOCK:
        if cache_key in _LLM_CACHE:
            _LLM_CACHE.move_to_end(cache_key)
            return _LLM_CACHE[cache_key]

    models_by_sku = {m["sku"]: m for m in db.get("models", [])}
    picked_model = (
        models_by_sku.get(candidates[0])
        if candidates and candidates[0] in models_by_sku
        else models_by_sku.get(active_sku)
    )

    # 1. Optional Gemini 2.5 Flash grounded JSON synthesis when GEMINI_API_KEY is configured
    if GEMINI_API_KEY:
        try:
            topics = db.get("topicsTr" if lang == "tr" else "topicsEn", [])
            q_tokens = [t for t in norm_text(query).split() if len(t) >= 3]
            scored_topics = sorted(
                topics,
                key=lambda tp: sum(2 if tok in norm_text(tp.get("title", "")) else (1 if tok in norm_text(tp.get("body", "")) else 0) for tok in q_tokens),
                reverse=True,
            )[:6]
            topic_context = "\n\n".join(f"[{tp['id']}] {tp['title']}\n{tp['body'][:2200]}" for tp in scored_topics)
            compact_models = [
                {
                    "sku": m["sku"],
                    "name": m["nameTr"] if lang == "tr" else m["nameEn"],
                    "collection": m["collection"],
                    "widthsCm": m["widthsCm"],
                    "depthCm": m["depthCm"],
                    "heightCm": m["heightCm"],
                    "defaultFinish": m["defaultFinish"],
                    "plumbingFree": m.get("plumbingFree"),
                    "hasCooler": m.get("hasCooler"),
                    "summary": m["summaryTr"] if lang == "tr" else m["summaryEn"],
                }
                for m in db.get("models", [])
            ]
            sys_prompt = (
                "You are POURBLOCK Project Desk, the B2B architectural specification concierge for POURBLOCK (Izmir, Turkey; serving TR & Europe). "
                "STRICT RULES: "
                "1) Use ONLY the provided catalogue JSON and engineering corpus. NEVER invent numerical prices, discounts, lead-time days, or non-catalogue dimensions. "
                f"2) Reply strictly in {'Turkish' if lang == 'tr' else 'English'}, concise B2B architectural tone. "
                "3) If the visitor asks for prices, discounts, custom non-standard sizes (outside S/M/L), custom RAL/natural stone slabs, export freight/customs quotes, or dealership terms, set needs_escalation=true. "
                "4) Return strict JSON: "
                '{"reply":"string","bullets":["string"],"recommended_sku":"PB-.. or null","recommended_size":"S|M|L","recommended_finish":"FIN-01..04","needs_escalation":true|false,"escalation_topic":"string"}'
            )
            api_url = f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL}:generateContent?key={GEMINI_API_KEY}"
            req_body = {
                "system_instruction": {"parts": [{"text": f"{sys_prompt}\n\nMODELS:\n{json.dumps(compact_models, ensure_ascii=False)}\n\nENGINEERING CORPUS:\n{topic_context}"}]},
                "contents": [{"role": "user", "parts": [{"text": f"Country: {country}\nActive SKU: {active_sku}\nHistory: {json.dumps(history[-4:], ensure_ascii=False)}\nQuestion: {query}"}]}],
                "generationConfig": {"temperature": 0.15, "responseMimeType": "application/json"},
            }
            req = urllib.request.Request(
                api_url,
                data=json.dumps(req_body).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=8) as resp:
                raw = json.loads(resp.read().decode("utf-8"))
                parsed = json.loads(raw["candidates"][0]["content"]["parts"][0]["text"])
                if isinstance(parsed, dict) and parsed.get("reply"):
                    with _CACHE_LOCK:
                        _LLM_CACHE[cache_key] = parsed
                        if len(_LLM_CACHE) > 256:
                            _LLM_CACHE.popitem(last=False)
                    return parsed
        except Exception:
            pass

    # 2. Deterministic Zero-Cost Grounded Synthesis over 1,130 B2B Q&As + 100 Topics + FAQs + Catalogue
    nq = norm_text(query)
    rec_size = active_size if active_size in {"S", "M", "L"} else "M"
    rec_fin_default = active_finish if active_finish in {"FIN-01", "FIN-02", "FIN-03", "FIN-04"} else "FIN-01"
    if re.match(r"^(merhaba|selam|selamlar|slm|gunaydin|iyi gunler|iyi aksamlar|kolay gelsin|mrb|hello|hi|hey|good morning|good afternoon|good evening)$", nq):
        return {
            "reply": (
                "Merhaba, POURBLOCK Proje Masası’na hoş geldiniz. Kahve köşesi, karşılama bankosu, duvar ölçüsü (ör. **175 cm klinik**), yüzey numunesi, 1:1 CAD (DXF) çizim veya ihracat hakkında sorunuzu yazabilirsiniz."
                if lang == "tr"
                else "Hello, welcome to the POURBLOCK Project Desk. Ask about coffee stations, reception desks, wall niche widths (e.g., **175 cm clinic**), finish samples, 1:1 CAD (DXF) drawings, or export shipping."
            ),
            "bullets": [],
            "recommended_sku": None,
            "recommended_size": rec_size,
            "recommended_finish": rec_fin_default,
            "needs_escalation": False,
            "escalation_topic": "",
        }
    if re.match(r"^(iletisim|bize ulasin|telefon|tel|e posta|eposta|mail|email|adres|neredesiniz|nerede|showroom|fabrika|atolye|contact|contact us|phone|address|where are you|location|izmir)$", nq) or ("info pourblock" in nq):
        return {
            "reply": (
                "POURBLOCK üretim merkezi ve proje masası **İzmir, Türkiye**’dedir. Kurumsal e-posta: **info@pourblock.com** · Doğrudan WhatsApp proje hattı ve form için **İletişim** sayfamızı (`/tr/iletisim.html`) kullanabilirsiniz."
                if lang == "tr"
                else "POURBLOCK operates from **Izmir, Turkey**. Corporate email: **info@pourblock.com** · Use our **Contact** page (`/contact.html`) or WhatsApp Project Desk for direct project enquiries."
            ),
            "bullets": [],
            "recommended_sku": None,
            "recommended_size": rec_size,
            "recommended_finish": rec_fin_default,
            "needs_escalation": False,
            "escalation_topic": "",
        }
    if not picked_model:
        for m in db.get("models", []):
            if norm_text(m["sku"]).replace(" ", "") in nq.replace(" ", "") or norm_text(m["nameEn"]) in nq or norm_text(m["nameTr"]) in nq:
                picked_model = m
                break

    rec_sku = picked_model["sku"] if picked_model else None
    rec_fin = active_finish if active_finish in {"FIN-01", "FIN-02", "FIN-03", "FIN-04"} else (picked_model["defaultFinish"] if picked_model else "FIN-01")

    # Match against 1,130-entry B2B Corporate Q&A Knowledge Base FIRST
    b2b_hit = match_b2b_qa_server(nq, lang)
    if b2b_hit:
        ans = b2b_hit["aTr"] if lang == "tr" else b2b_hit["aEn"]
        hit_skus = b2b_hit.get("suggestSkus") or []
        hit_sku = rec_sku or (hit_skus[0] if hit_skus else None)
        hit_size = b2b_hit.get("preferSize") if b2b_hit.get("preferSize") in {"S", "M", "L"} else rec_size
        hit_fin = b2b_hit.get("preferFinish") if b2b_hit.get("preferFinish") in {"FIN-01", "FIN-02", "FIN-03", "FIN-04"} else rec_fin
        hit_esc = bool(b2b_hit.get("escalate"))
        return {
            "reply": ans,
            "bullets": [],
            "recommended_sku": hit_sku,
            "recommended_size": hit_size,
            "recommended_finish": hit_fin,
            "needs_escalation": hit_esc,
            "escalation_topic": f"Q{b2b_hit['id']} — {query[:90]}" if hit_esc else "",
        }

    is_price = bool(re.search(r"\b(fiyat|maliyet|butce|kac tl|lira|iskonto|indirim|odeme|price|pricing|cost|how much|budget|discount)\b", nq))
    is_export_or_lead = bool(re.search(r"\b(teslim|termin|kac gun|nakliye|kargo|ihracat|gumruk|avrupa|almanya|yurtdisi|sandik|montaj|lead time|delivery|ship|shipping|freight|customs|export|europe|germany|frankfurt|london|uk|abroad|international|crating)\b", nq))
    is_custom = bool(re.search(r"\b(ozel olcu|duvardan duvara|ozel renk|ral|dogal mermer|masif tas|bayilik|custom size|bespoke|wall to wall|custom ral|natural stone|marble|dealership)\b", nq))

    bullets: list[str] = []
    if is_price:
        reply = (
            "POURBLOCK’ta standart perakende fiyat listesi uygulanmaz; her sipariş seçilen modül genişliği (S / M / L), yüzey kodu (FIN-01..FIN-04), ünite adedi, kurumsal logo/isimlik kapsamı ve teslim şehrine göre **B2B proje teklifi** olarak fiyatlandırılır."
            if lang == "tr"
            else "POURBLOCK operates strictly on **project-based B2B quotation** determined by selected modular width (S / M / L), finish pair (FIN-01..FIN-04), unit quantity, custom corporate signage scope, and delivery destination."
        )
        bullets = (
            [
                "• Modülleri **+ Teklife Ekle** ile sepetinize ekleyip tek seferde resmi proje teklifi oluşturabilir veya aşağıdaki karttan doğrudan fiyat dönüşü isteyebilirsiniz.",
                "• Kahve makinesi, mini soğutucu ve su arıtma gibi elektrikli cihazlar ayrıca talep edilmedikçe mobilya kapsamı dışındadır.",
            ]
            if lang == "tr"
            else [
                "• Add units via **+ Add to Quote** to submit a multi-item RFQ schedule, or leave your contact below for direct B2B pricing.",
                "• Appliances (espresso machines, mini-coolers, filtration units) are excluded unless explicitly itemized in your RFQ.",
            ]
        )
        return {
            "reply": reply,
            "bullets": bullets,
            "recommended_sku": rec_sku,
            "recommended_size": rec_size,
            "recommended_finish": rec_fin,
            "needs_escalation": True,
            "escalation_topic": f"B2B Fiyat Teklifi ({rec_sku or 'Genel Koleksiyon'}) — {query[:90]}",
        }

    if is_export_or_lead:
        reply = (
            "POURBLOCK İzmir üretim merkezinden **Türkiye geneli ve Avrupa** kurumsal projelerine sevkiyat yapar. Büyük banko ve kahve üniteleri bina yük asansörlerine ve koridor dönüşlerine sığacak şekilde **kilitli modüler alt gruplar (knock-down)** hâlinde sandıklanarak sevk edilir; üretim ve teslim takvimi sipariş adedi ile teslim ülkesine/şehrine göre kesinleştirilir."
            if lang == "tr"
            else "POURBLOCK manufactures in Izmir, Turkey and ships commercial millwork across **Turkey and Europe**. Large reception desks and coffee stations ship in **modular knock-down sub-assemblies** engineered for standard freight elevators, with crating and production schedules confirmed per order volume and destination city."
        )
        return {
            "reply": reply,
            "bullets": [],
            "recommended_sku": rec_sku,
            "recommended_size": rec_size,
            "recommended_finish": rec_fin,
            "needs_escalation": True,
            "escalation_topic": f"Sevkiyat / Termin ({country or 'Global'}) — {query[:90]}",
        }

    if is_custom:
        reply = (
            "Standart koleksiyonumuz 14 model × 3 genişlik (S / M / L) × 4 yüzey (FIN-01..FIN-04) = 168 konfigürasyondan oluşur. Standart dışı duvardan duvara özel kapama, özel RAL/kaplama, masif doğal taş statik etüdü veya kurumsal bayilik talepleri doğrudan **POURBLOCK Proje Mühendisliği** tarafından değerlendirilir."
            if lang == "tr"
            else "Our standard system covers 14 models × 3 widths (S / M / L) × 4 finishes (FIN-01..FIN-04) = 168 configurations. Wall-to-wall custom infill, bespoke RAL/veneer finishes, solid quarry stone structural engineering, and trade partnerships are reviewed directly by **POURBLOCK Project Engineering**."
        )
        return {
            "reply": reply,
            "bullets": [],
            "recommended_sku": rec_sku,
            "recommended_size": rec_size,
            "recommended_finish": rec_fin,
            "needs_escalation": True,
            "escalation_topic": f"Özel Üretim / Mimari Revizyon — {query[:90]}",
        }

    # Match against verified B2B FAQs next
    q_tokens = [t for t in nq.split() if len(t) >= 3]
    best_faq = None
    best_faq_hits = 0
    for faq in db.get("faqs", []):
        fq_txt = norm_text((faq["qTr"] + " " + faq["aTr"]) if lang == "tr" else (faq["qEn"] + " " + faq["aEn"]))
        hits = sum(1 for tok in q_tokens if tok in fq_txt)
        if hits > best_faq_hits:
            best_faq_hits = hits
            best_faq = faq

    if best_faq and best_faq_hits >= 2:
        ans = best_faq["aTr"] if lang == "tr" else best_faq["aEn"]
        return {
            "reply": ans,
            "bullets": [],
            "recommended_sku": rec_sku,
            "recommended_size": rec_size,
            "recommended_finish": rec_fin,
            "needs_escalation": False,
            "escalation_topic": "",
        }

    # Fallback: escalate gracefully to Project Director so no technical question goes unanswered
    fallback_reply = (
        "Bu proje detayının şantiye ve atölye standartlarımıza tam uyumu için mimari ekibimizin doğrudan incelemesi en sağlıklı sonucu verecektir. İletişim bilginizi aşağıya bırakırsanız görüşme özetinizle birlikte size dönüş yapalım."
        if lang == "tr"
        else "For accurate workshop and site verification on this project detail, our architectural engineering desk should review your brief directly. Leave your contact below so we can follow up with your full session context."
    )
    return {
        "reply": fallback_reply,
        "bullets": [],
        "recommended_sku": rec_sku,
        "recommended_size": rec_size,
        "recommended_finish": rec_fin,
        "needs_escalation": True,
        "escalation_topic": query[:120],
    }


class LeadHandler(BaseHTTPRequestHandler):
    server_version = "POURBLOCKLead/3.0"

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

    def _read_json(self) -> dict[str, Any] | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            length = -1
        if length <= 0 or length > MAX_BYTES:
            self._reply(413, {"ok": False, "error": "invalid_payload_size"})
            return None
        try:
            data = json.loads(self.rfile.read(length).decode("utf-8"))
        except Exception:
            self._reply(400, {"ok": False, "error": "invalid_json"})
            return None
        if not isinstance(data, dict):
            self._reply(400, {"ok": False, "error": "invalid_object"})
            return None
        return data

    def _client_ip(self) -> str:
        return (
            clean_str(self.headers.get("X-Real-IP", ""), 64)
            or clean_str(self.headers.get("CF-Connecting-IP", ""), 64)
            or self.client_address[0]
        )

    def _client_country(self) -> str:
        return (
            clean_str(self.headers.get("X-Country", ""), 8)
            or clean_str(self.headers.get("CF-IPCountry", ""), 8)
        )

    def do_POST(self) -> None:
        route_path = self.path.split("?", 1)[0]

        if route_path == "/api/concierge":
            if not check_rate_limit(self._client_ip()):
                self._reply(429, {"ok": False, "error": "rate_limited"})
                return
            data = self._read_json()
            if data is None:
                return
            query = clean_str(data.get("query"), 800)
            if not query:
                self._reply(422, {"ok": False, "error": "empty_query"})
                return
            result = synthesize_grounded_concierge(data, self._client_country())
            self._reply(200, {"ok": True, **result})
            return

        if route_path == "/api/concierge/escalate":
            if not check_rate_limit(self._client_ip()):
                self._reply(429, {"ok": False, "error": "rate_limited"})
                return
            data = self._read_json()
            if data is None:
                return
            contact = clean_str(data.get("contact"), 150)
            is_valid_email = bool(EMAIL_RE.match(contact))
            phone_digits = sum(1 for ch in contact if ch.isdigit())
            is_valid_phone = (phone_digits >= 7 and phone_digits <= 16 and bool(re.match(r"^[+0-9()\s.\-/]+$", contact)))
            if not (is_valid_email or is_valid_phone):
                self._reply(422, {"ok": False, "error": "invalid_contact"})
                return
            raw_tr = data.get("transcript")
            clean_tr: list[dict[str, str]] = []
            if isinstance(raw_tr, list):
                for row in raw_tr[:16]:
                    if isinstance(row, dict):
                        clean_tr.append({
                            "role": "user" if row.get("role") == "user" else "assistant",
                            "text": clean_str(row.get("text"), 900),
                        })
            record = {
                "ts": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
                "kind": "concierge_escalation",
                "session_id": clean_str(data.get("session_id"), 24) or "PB-DESK",
                "lang": "en" if clean_str(data.get("lang"), 5) == "en" else "tr",
                "country": self._client_country(),
                "contact": contact,
                "company": clean_str(data.get("company"), 120),
                "topic": clean_str(data.get("topic"), 200) or "Proje Masası Teknik Dönüş",
                "active_sku": clean_str(data.get("active_sku"), 24),
                "page_url": clean_str(data.get("page_url"), 400),
                "transcript": clean_tr,
            }
            append_jsonl(record)
            threading.Thread(
                target=lambda: (
                    send_email_message(build_escalation_email(record)),
                    send_telegram_alert(
                        f"⬛ POURBLOCK PROJECT DESK [{record['session_id']}]\n"
                        f"🌍 Ülke: {record['country'] or '-'} | SKU: {record['active_sku'] or '-'}\n"
                        f"📌 Konu: {record['topic']}\n"
                        f"👤 İletişim: {record['contact']} ({record['company'] or '-'})"
                    ),
                ),
                daemon=True,
            ).start()
            self._reply(200, {"ok": True})
            return

        if route_path != "/api/lead":
            self._reply(404, {"ok": False, "error": "not_found"})
            return

        data = self._read_json()
        if data is None:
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
        country = self._client_country()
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

        append_jsonl(record)
        threading.Thread(target=lambda: send_email_message(build_email_message(record)), daemon=True).start()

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
    load_grounding()
    srv = ThreadingHTTPServer((HOST, PORT), LeadHandler)
    srv.serve_forever()


if __name__ == "__main__":
    main()
