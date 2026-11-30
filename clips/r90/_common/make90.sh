#!/usr/bin/env bash
# make90.sh <case dir> <stage> [workers]   stages: check (build both sizes), render (render both sizes in parallel -> sfx -> out/<slug>-final.mp4)
# Uses clip-tools/render_par.mjs (shared, do not edit) and the case's sfx.py. No WebM: these are review files, not for the site.
set -euo pipefail
export PLAYWRIGHT_MJS=${PLAYWRIGHT_MJS:-/Users/pongsakorn/OpenBot/Agents/agent-f45f52be-eb3a-4805-9735-6f98beaf826d/tools/node-tools/node_modules/playwright/index.mjs}
C=$(cd "$1" && pwd); ST=${2:-render}; W=${3:-4}; HERE=$(cd "$(dirname "$0")" && pwd); NS="$HERE/../../_shared/no-skill"
for sz in desktop mobile; do python3 "$NS/build.py" "$C/$sz" | tail -1; done
[ "$ST" = check ] && exit 0
rm -rf "$C/desktop/out" "$C/mobile/out"
node /Users/pongsakorn/OpenBot/Shared/clip-tools/render_par.mjs "$C/desktop" "$W" 2>&1 | tail -2 & p1=$!
node /Users/pongsakorn/OpenBot/Shared/clip-tools/render_par.mjs "$C/mobile" "$W" 2>&1 | tail -2 & p2=$!
wait $p1; wait $p2
for sz in desktop mobile; do
  slug=$(python3 -c "import json;print(json.load(open('$C/$sz/clip.json'))['slug'])")
  python3 "$C/sfx.py" "$C/$sz" "$C/$sz/out/$slug.mp4" "$C/$sz/out/$slug-final.mp4"
  ffprobe -v error -show_entries format=duration -of csv=p=0 "$C/$sz/out/$slug-final.mp4"
done
