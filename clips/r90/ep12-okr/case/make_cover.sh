#!/usr/bin/env bash
# make_cover.sh [t desktop] [t mobile] [output dir]: EP12 covers with a larger title than the shared cover90.mjs (the 180 px preview of the first try was unreadable)
set -euo pipefail
export PLAYWRIGHT_MJS=${PLAYWRIGHT_MJS:-/Users/pongsakorn/OpenBot/Agents/agent-f45f52be-eb3a-4805-9735-6f98beaf826d/tools/node-tools/node_modules/playwright/index.mjs}
C=$(cd "$(dirname "$0")" && pwd); O=${3:-/Users/pongsakorn/OpenBot/Shared/Remake-90s/output/EP12/review-character-v1}; P=$O/cover-previews; mkdir -p "$P"
node "$C/cover12.mjs" "$C" desktop "${1:-6.6}" "$P/d.png" "งานเสร็จเต็มกระดาน" "ลูกค้ากลับมาหรือยัง?" top
node "$C/cover12.mjs" "$C" mobile "${2:-4.6}" "$P/m.png" "งานเสร็จ<br>เต็มกระดาน" "ลูกค้ากลับมาหรือยัง?" top
python3 - "$O" <<'PY'
import sys
from PIL import Image
o = sys.argv[1]
for k, name, size in (('d', '16x9', (1280, 720)), ('m', '9x16', (720, 1280))):
    im = Image.open(f'{o}/cover-previews/{k}.png').convert('RGB'); im.resize(size, Image.LANCZOS).save(f'{o}/EP12-cover-{name}.webp', quality=82, method=6)
    for w in (400, 180): im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(f'{o}/cover-previews/{k}-{w}.png')
PY
ls -la "$O"/EP12-cover-*
