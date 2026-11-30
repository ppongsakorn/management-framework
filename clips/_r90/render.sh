#!/bin/bash
# render.sh <case dir> : build both sizes and render both with render_par (8 workers each) -> <size>/out/<slug>.mp4
set -e
export PLAYWRIGHT_MJS=/Users/pongsakorn/OpenBot/Agents/agent-f45f52be-eb3a-4805-9735-6f98beaf826d/tools/node-tools/node_modules/playwright/index.mjs
C=$1; cd "$(dirname "$0")/.."
for sz in desktop mobile; do python3 _shared/no-skill/build.py $C/$sz >/dev/null; done
node /Users/pongsakorn/OpenBot/Shared/clip-tools/render_par.mjs $C/desktop 8 > /tmp/r90/rd.log 2>&1 &
node /Users/pongsakorn/OpenBot/Shared/clip-tools/render_par.mjs $C/mobile 8 > /tmp/r90/rm.log 2>&1 &
wait; tail -n 1 /tmp/r90/rd.log /tmp/r90/rm.log
