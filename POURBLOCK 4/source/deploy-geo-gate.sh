#!/usr/bin/env bash
# POURBLOCK / ELM-ARCH-2026-V2.1 — Fail-Closed Build, 14-Gate Verify, Deploy & Changed-URL IndexNow Pipeline
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SITE="$ROOT/site"
STATE_FILE="$ROOT/.geo-indexnow-state.json"
HOST="pourblock.com"
BASE_URL="https://$HOST"
VERIFY_SEO="${VERIFY_SEO_BIN:-$HOME/.gemini/config/plugins/master-suite/skills/real-seo-2026/scripts/verify_seo.py}"
SSH_TARGET="${PB_SSH_TARGET:-contabo-vps}"
REMOTE_WEBROOT="${PB_REMOTE_WEBROOT:-/var/www/pourblock.com/}"

cd "$ROOT"

echo "[1/5] Deterministic build..."
node source/build.cjs
node source/sheets.cjs

echo "[2/5] Static fail-closed quality gates (checkfiles + G0-G10 + REAL-SEO-2026 10/10)..."
python3 tests/checkfiles.py
python3 -B tests/verify_llms.py --site site --base-url "$BASE_URL"
if [[ -f "$VERIFY_SEO" ]]; then
  python3 "$VERIFY_SEO" "$SITE" --base-url "$BASE_URL" --allow-external-domain wa.me --allow-external-domain linkedin.com
fi

echo "[3/5] Snapshot backup + atomic rsync deploy to $SSH_TARGET:$REMOTE_WEBROOT..."
BACKUP_DIR="/var/backups/pourblock-site-prev"
ssh "$SSH_TARGET" "rm -rf '$BACKUP_DIR' && mkdir -p '$BACKUP_DIR' && cp -a '${REMOTE_WEBROOT}.' '$BACKUP_DIR/'"
rsync -az --checksum --delete "$SITE/" "$SSH_TARGET:$REMOTE_WEBROOT"
ssh "$SSH_TARGET" "nginx -s reload"

echo "[4/5] Live verification gates (G11-G13: 304/ETag/Cache-Control + 12 bots + Link headers)..."
sleep 2
if ! python3 -B tests/verify_llms.py --site site --base-url "$BASE_URL" --live; then
  echo "LIVE_GATE_FAILED -> AUTOMATIC ROLLBACK FROM $BACKUP_DIR" >&2
  ssh "$SSH_TARGET" "rsync -a --delete '$BACKUP_DIR/' '$REMOTE_WEBROOT' && nginx -s reload"
  echo "ROLLBACK_COMPLETE" >&2
  exit 1
fi

echo "[5/5] Idempotent SHA-256 diff IndexNow broadcast (changed canonical URLs only)..."
python3 - "$SITE" "$STATE_FILE" "$HOST" <<'PY'
import hashlib, json, pathlib, sys, urllib.request, xml.etree.ElementTree as ET

site = pathlib.Path(sys.argv[1])
state_path = pathlib.Path(sys.argv[2])
host = sys.argv[3]
ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}

prev = json.loads(state_path.read_text("utf-8")) if state_path.is_file() else {}
curr = {}
changed = []

for sm_name in ("sitemap-en.xml", "sitemap-tr.xml"):
    for el in ET.parse(site / sm_name).getroot().findall(".//sm:url/sm:loc", ns):
        url = el.text.strip()
        rel = url.replace(f"https://{host}/", "")
        if rel == "":
            rel = "index.html"
        elif rel.endswith("/"):
            rel += "index.html"
        hp = site / rel
        if hp.is_file():
            digest = hashlib.sha256(hp.read_bytes()).hexdigest()
            curr[url] = digest
            if prev.get(url) != digest:
                changed.append(url)

if not changed:
    print("INDEXNOW: 0 changed canonical URLs (skipped, idempotent)")
else:
    key = hashlib.sha256(f"{host}:indexnow:v1".encode("utf-8")).hexdigest()[:32]
    payload = json.dumps({
        "host": host,
        "key": key,
        "keyLocation": f"https://{host}/{key}.txt",
        "urlList": changed,
    }).encode("utf-8")
    req = urllib.request.Request(
        "https://api.indexnow.org/indexnow",
        data=payload,
        headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": "ELM-Deploy/2.0"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        print(f"INDEXNOW: HTTP {resp.status} for {len(changed)} changed canonical URLs")
    state_path.write_text(json.dumps(curr, indent=2, sort_keys=True) + "\n", "utf-8")
PY

echo "DONE: ELM-ARCH-2026-V2.1 pipeline complete."
