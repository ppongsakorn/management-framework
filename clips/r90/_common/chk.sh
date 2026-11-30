#!/usr/bin/env bash
# chk.sh <case dir> <desktop|mobile> <t1,t2,...>   build timeline for that size and write stills (absolute clip seconds) to <size>/check/, plus a sheet.png
set -euo pipefail
export PLAYWRIGHT_MJS=${PLAYWRIGHT_MJS:-/Users/pongsakorn/OpenBot/Agents/agent-f45f52be-eb3a-4805-9735-6f98beaf826d/tools/node-tools/node_modules/playwright/index.mjs}
C=$(cd "$1" && pwd); SZ=$2; TS=$3; HERE=$(cd "$(dirname "$0")/../../_shared/no-skill" && pwd)
python3 "$HERE/build.py" "$C/$SZ" >/dev/null
rm -rf "$C/$SZ/check"; node "$HERE/render.mjs" "$C/$SZ" "$TS" 2>&1 | grep -v "^$" || true
python3 - "$C/$SZ" "$SZ" <<'PY'
import sys,glob
from PIL import Image
d,sz=sys.argv[1:]; fs=sorted(glob.glob(f'{d}/check/t*.png'),key=lambda f: float(f.split('/t')[-1][:-4]))
w,h,cols=(800,450,3) if sz=='desktop' else (360,640,5)
rows=(len(fs)+cols-1)//cols; sh=Image.new('RGB',(w*cols,h*rows),'black')
for i,f in enumerate(fs): sh.paste(Image.open(f).resize((w,h)),((i%cols)*w,(i//cols)*h))
sh.save(f'{d}/check/sheet.png'); print(len(fs),'stills ->',f'{d}/check/sheet.png')
PY
