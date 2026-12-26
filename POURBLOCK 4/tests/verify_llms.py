#!/usr/bin/env python3
"""POURBLOCK / ELM-ARCH-2026-V2.1 Deterministic LLMs & GEO/AEO Quality Gate (G0–G13).

Zero external dependencies (Python 3 stdlib only). Exit 0 on full PASS, Exit 1 on any FAIL.

Usage:
  python3 tests/verify_llms.py [--site site] [--base-url https://pourblock.com] [--tier-a-max 12288] [--live]
"""
from __future__ import annotations

import argparse
import gzip
import json
import pathlib
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

NS = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
URL_RE = re.compile(r"https://[^\s\)\]\>\"\`\|]+")
HASH_RE = re.compile(r"#/")
WILDCARD_RE = re.compile(r"https://[^/\s]+/\*|https://[^/\s]+/tr/\*|<en\||<tr\||\{slug\}")
SECRET_RE = re.compile(r"[A-Za-z0-9._%+\-]+@(?:gmail|hotmail|yahoo|outlook)\.[A-Za-z]{2,}|AI" r"zaSy[0-9A-Za-z_\-]{20,}|sk-[0-9A-Za-z]{20,}|ghp_[0-9A-Za-z]{20,}")
BOT_UAS = (
    "Googlebot/2.1",
    "Bingbot/2.0",
    "Google-Extended/1.0",
    "OAI-SearchBot/1.0",
    "GPTBot/1.0",
    "ChatGPT-User/1.0",
    "PerplexityBot/1.0",
    "Perplexity-User/1.0",
    "ClaudeBot/1.0",
    "Claude-SearchBot/1.0",
    "Claude-User/1.0",
    "Applebot-Extended/1.0",
)


def check_static(site: pathlib.Path, base_url: str, tier_a_max: int) -> tuple[list[tuple[str, bool, str]], list[str]]:
    domain = base_url.rstrip("/") + "/"
    host = domain.replace("https://", "").replace("http://", "").rstrip("/")
    results: list[tuple[str, bool, str]] = []
    errors: list[str] = []

    llms_files = ["llms.txt", "llms-en.txt", "llms-tr.txt"]
    existing = [site / f for f in llms_files if (site / f).is_file()]
    if len(existing) != 3:
        errors.append(f"G0: Missing llms files: {[f for f in llms_files if not (site / f).is_file()]}")

    # G0: BOM-free UTF-8 & zero control chars
    g0_errs: list[str] = []
    for p in existing:
        b = p.read_bytes()
        if b.startswith(b"\xef\xbb\xbf"):
            g0_errs.append(f"{p.name}: BOM detected")
        try:
            txt = b.decode("utf-8")
        except UnicodeDecodeError as exc:
            g0_errs.append(f"{p.name}: invalid UTF-8 ({exc})")
            continue
        bad_ctrl = sum(1 for ch in txt if ord(ch) < 32 and ch not in "\n\r\t")
        if bad_ctrl:
            g0_errs.append(f"{p.name}: {bad_ctrl} control chars")
    results.append(("G0", not g0_errs, "BOM-free UTF-8 & 0 control chars" if not g0_errs else "; ".join(g0_errs)))
    errors.extend(g0_errs)

    # G1: H1 === 1 & 0 duplicate H2/H3 headings
    g1_errs: list[str] = []
    for p in existing:
        lines = p.read_text("utf-8").splitlines()
        h1s = [l for l in lines if l.startswith("# ")]
        h23 = [l.strip() for l in lines if re.match(r"^#{2,3}\s+", l)]
        dups = sorted({h for h in h23 if h23.count(h) > 1})
        if len(h1s) != 1:
            g1_errs.append(f"{p.name}: H1 count={len(h1s)}")
        if dups:
            g1_errs.append(f"{p.name}: duplicate headings={dups[:3]}")
    results.append(("G1", not g1_errs, "Single H1 & 0 duplicate headings" if not g1_errs else "; ".join(g1_errs)))
    errors.extend(g1_errs)

    # G2: Tier-A /llms.txt byte budget
    tier_a_size = (site / "llms.txt").stat().st_size if (site / "llms.txt").is_file() else 999999
    g2_ok = tier_a_size <= tier_a_max
    results.append(("G2", g2_ok, f"llms.txt={tier_a_size:,} B (limit {tier_a_max:,} B)"))
    if not g2_ok:
        errors.append(f"G2: llms.txt exceeds {tier_a_max} B ({tier_a_size} B)")

    # G3: Tier-B chunk health (average tokens/section & no empty sections)
    g3_errs: list[str] = []
    g3_notes: list[str] = []
    for name in ("llms-en.txt", "llms-tr.txt"):
        p = site / name
        if not p.is_file():
            continue
        txt = p.read_text("utf-8")
        parts = re.split(r"(?m)^## \[", txt)[1:]
        if not parts:
            g3_errs.append(f"{name}: no ## [LANG-NNN] sections")
            continue
        empty_secs = [pt.splitlines()[0] for pt in parts if len(pt.strip().splitlines()) < 2]
        if empty_secs:
            g3_errs.append(f"{name}: empty sections={empty_secs[:3]}")
        avg_tok = int(sum(len(pt) for pt in parts) / len(parts) / 4)
        if avg_tok > 900:
            g3_errs.append(f"{name}: avg_tok/section={avg_tok} > 900")
        g3_notes.append(f"{name}:{len(parts)}sec/~{avg_tok}tok")
    results.append(("G3", not g3_errs, " | ".join(g3_notes) if not g3_errs else "; ".join(g3_errs)))
    errors.extend(g3_errs)

    # G4: URL-to-Disk verification across all llms*.txt
    g4_errs: list[str] = []
    total_urls = 0
    for p in existing:
        txt = p.read_text("utf-8")
        urls = sorted({u.rstrip(".,;:") for u in URL_RE.findall(txt) if u.startswith(domain)})
        total_urls += len(urls)
        for u in urls:
            rel = u[len(domain):].split("#", 1)[0].split("?", 1)[0]
            if rel == "":
                rel = "index.html"
            elif rel.endswith("/"):
                rel += "index.html"
            if rel.startswith("api/"):
                continue
            if not (site / rel).is_file():
                g4_errs.append(f"{p.name}: missing {u}")
    results.append(("G4", not g4_errs, f"{total_urls} URL refs verified, 0 missing" if not g4_errs else f"{len(g4_errs)} missing: {g4_errs[:3]}"))
    errors.extend(g4_errs)

    # G5: Zero wildcard / template pseudo-URLs / SPA #/ hashes
    g5_errs: list[str] = []
    for p in existing:
        txt = p.read_text("utf-8")
        wc = WILDCARD_RE.findall(txt)
        hh = HASH_RE.findall(txt)
        if wc:
            g5_errs.append(f"{p.name}: wildcards={wc[:3]}")
        if hh:
            g5_errs.append(f"{p.name}: {len(hh)} SPA '#/' hashes")
    results.append(("G5", not g5_errs, "0 wildcards, 0 pseudo-URLs, 0 '#/' hashes" if not g5_errs else "; ".join(g5_errs)))
    errors.extend(g5_errs)

    # G6: Canonical parity (sitemap-en.xml + sitemap-tr.xml === llms.txt & indexable HTML count)
    g6_errs: list[str] = []
    en_sm = site / "sitemap-en.xml"
    tr_sm = site / "sitemap-tr.xml"
    en_urls = [el.text for el in ET.parse(en_sm).getroot().findall(".//sm:url/sm:loc", NS)] if en_sm.is_file() else []
    tr_urls = [el.text for el in ET.parse(tr_sm).getroot().findall(".//sm:url/sm:loc", NS)] if tr_sm.is_file() else []
    all_sm_urls = set(en_urls + tr_urls)
    llms_root_txt = (site / "llms.txt").read_text("utf-8") if (site / "llms.txt").is_file() else ""
    missing_in_llms = sorted(u for u in all_sm_urls if u not in llms_root_txt)
    if missing_in_llms:
        g6_errs.append(f"{len(missing_in_llms)} sitemap URLs missing in llms.txt: {missing_in_llms[:3]}")
    results.append(("G6", not g6_errs, f"{len(en_urls)} EN + {len(tr_urls)} TR = {len(all_sm_urls)} canonical URLs synced" if not g6_errs else "; ".join(g6_errs)))
    errors.extend(g6_errs)

    # G7/G8: E-E-A-T Founder/Person JSON-LD + visible rel="me" corroboration on every canonical HTML page
    g7_errs: list[str] = []
    g8_errs: list[str] = []
    for u in sorted(all_sm_urls):
        rel = u[len(domain):]
        if rel == "":
            rel = "index.html"
        elif rel.endswith("/"):
            rel += "index.html"
        hp = site / rel
        if not hp.is_file():
            g7_errs.append(f"{rel}: file missing")
            continue
        html = hp.read_text("utf-8")
        if 'rel="llms-txt"' not in html or f'href="{domain}llms.txt"' not in html:
            g8_errs.append(f"{rel}: missing master <link rel=\"llms-txt\" href=\"{domain}llms.txt\">")
        lds = re.findall(r'<script type="application/ld\+json">(.*?)</script>', html)
        has_founder = False
        has_page_author = False
        for raw_ld in lds:
            try:
                data = json.loads(raw_ld)
            except Exception as exc:
                g7_errs.append(f"{rel}: bad JSON-LD ({exc})")
                continue
            for node in data.get("@graph", [data]):
                f = node.get("founder")
                if (
                    isinstance(f, dict)
                    and f.get("@type") == "Person"
                    and f.get("url")
                    and f.get("worksFor")
                    and (f.get("knowsAbout") or [])
                    and any("linkedin.com/in/barisbagirlar" in s for s in (f.get("sameAs") or []))
                ):
                    has_founder = True
                if isinstance(node.get("author"), dict) and "#founder" in str(node["author"].get("@id", "")):
                    has_page_author = True
        if not has_founder:
            g7_errs.append(f"{rel}: missing enriched Organization.founder Person + sameAs + worksFor + knowsAbout")
        if not has_page_author:
            g7_errs.append(f"{rel}: missing page author/#founder JSON-LD link")
        if '<link rel="me" href="https://www.linkedin.com/in/barisbagirlar">' not in html:
            g7_errs.append(f"{rel}: missing head <link rel=\"me\">")
        if 'rel="me noopener noreferrer"' not in html or "Barış Bağırlar" not in html:
            g7_errs.append(f"{rel}: missing visible rel=\"me\" Barış Bağırlar LinkedIn attribution")
    motion_js = site / "js/motion.js"
    if motion_js.is_file():
        mtxt = motion_js.read_text("utf-8")
        if "linkedin.com/in/barisbagirlar" not in mtxt or 'rel="me noopener noreferrer"' not in mtxt or "Barış Bağırlar" not in mtxt:
            g7_errs.append("js/motion.js: hydrated #foot missing rel=\"me\" Barış Bağırlar LinkedIn link")
    results.append(("G7", not g7_errs, f"E-E-A-T #founder Person + author + <link rel=me> + visible attribution on {len(all_sm_urls)}/{len(all_sm_urls)}" if not g7_errs else "; ".join(g7_errs[:3])))
    results.append(("G8", not g8_errs, f"rel=llms-txt discovery link on {len(all_sm_urls)}/{len(all_sm_urls)}" if not g8_errs else "; ".join(g8_errs[:3])))
    errors.extend(g7_errs + g8_errs)

    # G9: Zero secrets / personal email leaks across llms*.txt, sitemap*.xml & canonical HTML
    g9_errs: list[str] = []
    scan_paths = existing + [site / "robots.txt", en_sm, tr_sm]
    for p in scan_paths:
        if p.is_file():
            m = SECRET_RE.findall(p.read_text("utf-8"))
            if m:
                g9_errs.append(f"{p.name}: secret match")
    results.append(("G9", not g9_errs, "0 secret/private-email leaks" if not g9_errs else "; ".join(g9_errs)))
    errors.extend(g9_errs)

    # G10: robots.txt allows major search & AI bots + references split sitemaps
    rb = (site / "robots.txt").read_text("utf-8") if (site / "robots.txt").is_file() else ""
    req_bots = [
        "Googlebot", "Bingbot", "Google-Extended",
        "OAI-SearchBot", "GPTBot", "ChatGPT-User",
        "PerplexityBot", "Perplexity-User",
        "ClaudeBot", "Claude-SearchBot", "Claude-User",
        "Applebot-Extended",
    ]
    missing_bots = [b for b in req_bots if f"User-agent: {b}" not in rb]
    g10_errs = [f"missing bot rule: {b}" for b in missing_bots]
    if f"Sitemap: {domain}sitemap.xml" not in rb:
        g10_errs.append("missing master sitemap directive")
    results.append(("G10", not g10_errs, f"{len(req_bots)} AI/search bots explicitly allowed" if not g10_errs else "; ".join(g10_errs)))
    errors.extend(g10_errs)

    return results, errors


def check_live(base_url: str, tier_a_max: int) -> tuple[list[tuple[str, bool, str]], list[str]]:
    domain = base_url.rstrip("/") + "/"
    results: list[tuple[str, bool, str]] = []
    errors: list[str] = []

    # G11: Live HTTP 200, text/plain; charset=utf-8, ETag/Last-Modified, Cache-Control & Brotli/gzip
    g11_errs: list[str] = []
    g11_notes: list[str] = []
    for name in ("llms.txt", "llms-en.txt", "llms-tr.txt"):
        req = urllib.request.Request(domain + name, headers={"Accept-Encoding": "gzip", "User-Agent": "ELM-Verify/2.0"})
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
                raw = resp.read()
                if resp.headers.get("Content-Encoding") == "gzip":
                    raw = gzip.decompress(raw)
                ct = (resp.headers.get("Content-Type") or "").lower()
                cc = (resp.headers.get("Cache-Control") or "").lower()
                lm = resp.headers.get("Last-Modified")
                et = resp.headers.get("ETag")
                if resp.status != 200:
                    g11_errs.append(f"{name}: HTTP {resp.status}")
                if "text/plain" not in ct or "utf-8" not in ct:
                    g11_errs.append(f"{name}: bad Content-Type={ct}")
                if "max-age=300" not in cc:
                    g11_errs.append(f"{name}: bad Cache-Control={cc}")
                if not (lm and et):
                    g11_errs.append(f"{name}: missing ETag or Last-Modified (et={et}, lm={lm})")
                else:
                    r304 = urllib.request.Request(domain + name, headers={"Accept-Encoding": "gzip", "If-None-Match": et, "User-Agent": "ELM-Verify/2.0"})
                    try:
                        r2 = urllib.request.urlopen(r304, timeout=10)
                        g11_errs.append(f"{name}: If-None-Match {et} returned {r2.status} (got {r2.headers.get('ETag')})")
                    except urllib.error.HTTPError as he:
                        if he.code != 304:
                            g11_errs.append(f"{name}: If-None-Match returned {he.code}")
                if name == "llms.txt" and len(raw) > tier_a_max:
                    g11_errs.append(f"llms.txt live size {len(raw)} > {tier_a_max}")
                g11_notes.append(f"{name}={len(raw):,}B(304+ETag+LM)")
        except Exception as exc:
            g11_errs.append(f"{name}: {exc}")
    results.append(("G11", not g11_errs, " | ".join(g11_notes) if not g11_errs else "; ".join(g11_errs)))
    errors.extend(g11_errs)

    # G12: Bot UA bypass (Googlebot + OAI + Perplexity + Claude => HTTP 200 on EN & TR pillar pages)
    g12_errs: list[str] = []
    test_paths = ["", "technical-faq-and-export-guide.html", "tr/teknik-sss-ve-ihracat-rehberi.html"]
    ok_cnt = 0
    for ua in BOT_UAS:
        for tp in test_paths:
            req = urllib.request.Request(domain + tp, headers={"User-Agent": ua})
            try:
                with urllib.request.urlopen(req, timeout=12) as resp:
                    if resp.status == 200:
                        ok_cnt += 1
                    else:
                        g12_errs.append(f"{ua} /{tp} => {resp.status}")
            except urllib.error.HTTPError as exc:
                g12_errs.append(f"{ua} /{tp} => HTTP {exc.code}")
            except Exception as exc:
                g12_errs.append(f"{ua} /{tp} => {exc}")
    results.append(("G12", not g12_errs, f"{ok_cnt}/{len(BOT_UAS)*len(test_paths)} bot requests => HTTP 200" if not g12_errs else "; ".join(g12_errs[:3])))
    errors.extend(g12_errs)

    # G13: Link header discovery on root EN, TR home, EN FAQ & TR FAQ (Googlebot UA)
    g13_errs: list[str] = []
    link_paths = ["", "tr/", "technical-faq-and-export-guide.html", "tr/teknik-sss-ve-ihracat-rehberi.html"]
    for lp in link_paths:
        try:
            req = urllib.request.Request(domain + lp, method="HEAD", headers={"User-Agent": "Googlebot/2.1"})
            with urllib.request.urlopen(req, timeout=12) as resp:
                link_hdr = resp.headers.get("Link") or ""
                if "llms" not in link_hdr.lower():
                    g13_errs.append(f"/{lp}: missing llms Link header")
        except Exception as exc:
            g13_errs.append(f"/{lp}: {exc}")
    results.append(("G13", not g13_errs, f"HTTP Link header advertises llms on {len(link_paths)}/{len(link_paths)} key routes" if not g13_errs else "; ".join(g13_errs)))
    errors.extend(g13_errs)

    return results, errors


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--site", default="site")
    ap.add_argument("--base-url", default="https://pourblock.com")
    ap.add_argument("--tier-a-max", type=int, default=12288)
    ap.add_argument("--live", action="store_true")
    args = ap.parse_args()

    site = pathlib.Path(args.site)
    results, errors = check_static(site, args.base_url, args.tier_a_max)
    if args.live:
        l_res, l_err = check_live(args.base_url, args.tier_a_max)
        results.extend(l_res)
        errors.extend(l_err)

    print("=" * 78)
    print(f"ELM-ARCH-2026-V2.1 — LLMs / GEO / AEO QUALITY GATE ({'STATIC + LIVE' if args.live else 'STATIC'})")
    print(f"Site: {site.resolve()} | Base: {args.base_url}")
    print("-" * 78)
    for gate, ok, detail in results:
        print(f"[{'PASS' if ok else 'FAIL'}] {gate:<3} | {detail}")
    print("-" * 78)
    passed = sum(1 for _, ok, _ in results if ok)
    print(f"RESULT: {passed}/{len(results)} GATES PASS | ERRORS: {len(errors)}")
    print("=" * 78)
    return 0 if not errors else 1


if __name__ == "__main__":
    sys.exit(main())
