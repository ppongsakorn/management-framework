#!/usr/bin/env bash
# make_cover.sh <output dir>: EP11 covers (run AFTER package90.sh, which overwrites them): real scene t=25.5 s, title band on empty wall, WebP + 400/180 px previews
set -euo pipefail
export PLAYWRIGHT_MJS=${PLAYWRIGHT_MJS:-/Users/pongsakorn/OpenBot/Agents/agent-f45f52be-eb3a-4805-9735-6f98beaf826d/tools/node-tools/node_modules/playwright/index.mjs}
C=$(cd "$(dirname "$0")" && pwd); O=$1; mkdir -p "$O/cover-previews"
COVER_CAM="-695,470,1.2" node "$C/cover_local.mjs" "$C" desktop 25.5 "$O/cover-previews/d.png" "กำลังทำ 12 งาน" "แล้วเสร็จกี่งาน?" 30 22 104 70   # round 4: title size as EP09/10/12 (104/70), camera eased out and down so the plate clears the board headings
COVER_CAM="-700,520,1.15" node "$C/cover_local.mjs" "$C" mobile 25.5 "$O/cover-previews/m.png" "กำลังทำ 12 งาน" "แล้วเสร็จกี่งาน?" 40 290 96 66
python3 - "$O" EP11 <<'PY'
import sys
from PIL import Image
o, ep = sys.argv[1:]
for k, name, size in (('d', '16x9', (1280, 720)), ('m', '9x16', (720, 1280))):
    im = Image.open(f'{o}/cover-previews/{k}.png').convert('RGB'); im.resize(size, Image.LANCZOS).save(f'{o}/{ep}-cover-{name}.webp', quality=82, method=6)
    for w in (400, 180): im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(f'{o}/cover-previews/{k}-{w}.png')
PY
