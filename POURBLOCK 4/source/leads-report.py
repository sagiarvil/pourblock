#!/usr/bin/env python3
"""CLI summary report for POURBLOCK live B2B RFQ & Trade leads."""
import json
from collections import Counter
from pathlib import Path

STORE = Path("/var/lib/pourblock/leads.jsonl")
rows = (
    [json.loads(line) for line in STORE.read_text(encoding="utf-8").splitlines() if line.strip()]
    if STORE.is_file()
    else []
)
print(f"POURBLOCK B2B Leads Total: {len(rows)}")
if rows:
    print("By Source:", dict(Counter(r.get("source", "direct") for r in rows)))
    print("By Kind  :", dict(Counter(r.get("kind", "rfq") for r in rows)))
    for r in rows[-10:]:
        ts = r.get("ts", "")
        kind = r.get("kind", "rfq").upper()
        comp = r.get("company", "")
        name = r.get("name", "")
        email = r.get("email", "")
        cnt = r.get("itemCount", 0)
        src = r.get("source", "direct")
        print(f"- [{ts}] {kind} | {comp} ({name} <{email}>) | items={cnt} | src={src}")
