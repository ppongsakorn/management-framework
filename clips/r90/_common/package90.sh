#!/usr/bin/env bash
# package90.sh <case dir> <EPxx> <cover time desktop> <cover time mobile> "<title 1>" "<title 2>" [pos desktop] [pos mobile]
# Builds everything for Shared/Remake-90s/output/<EPxx>/: both MP4s, voice-only audio, covers (WebP, both sizes + 400px / 180px previews),
# source tarball, narration as recorded, per-scene timings, qc.json and contact sheets. Run after make90.sh render. Does not write anywhere else.
set -euo pipefail
export PLAYWRIGHT_MJS=${PLAYWRIGHT_MJS:-/Users/pongsakorn/OpenBot/Agents/agent-f45f52be-eb3a-4805-9735-6f98beaf826d/tools/node-tools/node_modules/playwright/index.mjs}
C=$(cd "$1" && pwd); EP=$2; TD=$3; TM=$4; L1=$5; L2=${6:-}; PD=${7:-top}; PM=${8:-top}; HERE=$(cd "$(dirname "$0")" && pwd)
O=/Users/pongsakorn/OpenBot/Shared/Remake-90s/output/$EP${OUT_SUB:+/$OUT_SUB}; mkdir -p "$O"   # OUT_SUB=review-character-v1 writes into a sub folder, leaving the earlier delivery untouched
slug() { python3 -c "import json;print(json.load(open('$C/$1/clip.json'))['slug'])"; }
cp "$C/desktop/out/$(slug desktop)-final.mp4" "$O/$EP-16x9.mp4"; cp "$C/mobile/out/$(slug mobile)-final.mp4" "$O/$EP-9x16.mp4"
# voice only: the chosen takes at their timeline positions, no music, no effects
python3 - "$C" "$O/$EP-voice-only.m4a" <<'PY'
import json, subprocess, sys
c, out = sys.argv[1:]; tl = json.load(open(f'{c}/desktop/timeline.json')); a = ['ffmpeg', '-v', 'error', '-y']; f = []
for i, s in enumerate(tl['scenes']):
    a += ['-i', f"{c}/desktop/{s['voice']['file']}"]; ms = int(s['voice']['at'] * 1000); f.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{i}]')
n = len(tl['scenes']); f.append(''.join(f'[v{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0,apad,atrim=0:{tl["duration"]}[a]')
subprocess.run(a + ['-filter_complex', ';'.join(f), '-map', '[a]', '-c:a', 'aac', '-b:a', '192k', out], check=True)
PY
# covers
mkdir -p "$O/cover-tmp"
COVER_CAM="${CAM_D:-}" node "$HERE/cover90.mjs" "$C" desktop "$TD" "$O/cover-tmp/d.png" "$L1" "$L2" "$PD"
COVER_CAM="${CAM_M:-}" COVER_DY="${DY_M:-}" node "$HERE/cover90.mjs" "$C" mobile "$TM" "$O/cover-tmp/m.png" "$L1" "$L2" "$PM"
python3 - "$O" "$EP" <<'PY'
import sys
from PIL import Image
o, ep = sys.argv[1:]
for k, name, size in (('d', '16x9', (1280, 720)), ('m', '9x16', (720, 1280))):
    im = Image.open(f'{o}/cover-tmp/{k}.png').convert('RGB'); im.resize(size, Image.LANCZOS).save(f'{o}/{ep}-cover-{name}.webp', quality=82, method=6)
    for w in (400, 180): im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(f'{o}/cover-tmp/{k}-{w}.png')
PY
rm -rf "$O/cover-previews"; mv "$O/cover-tmp" "$O/cover-previews"
# source (symlinks followed), narration as recorded, timings
tar -chzf "$O/$EP-source.tar.gz" -C "$(dirname "$C")" --exclude='out' --exclude='check' --exclude='sheets' --exclude='raw' --exclude='audio.m4a' --exclude='fonts' --exclude='*.mp3' --exclude='tts.log' --exclude='music' --exclude='runtime.js' "$(basename "$C")" 2>/dev/null
python3 - "$C" "$O/$EP-narration-as-recorded.txt" "$O/$EP-scene-timings.json" <<'PY'
import json, re, sys
c, n, t = sys.argv[1:]; clip = json.load(open(f'{c}/desktop/clip.json')); tl = json.load(open(f'{c}/desktop/timeline.json')); tm = json.load(open(f'{c}/mobile/timeline.json'))
open(n, 'w').write('\n'.join(f"{i}. {s['id']}\n   sent to TTS: {s['say']}\n   spoken text:  {re.sub(chr(92) + chr(91) + '[^' + chr(92) + chr(93) + ']*' + chr(92) + chr(93), '', s['say']).strip()}" for i, s in enumerate(clip['scenes'], 1)) + '\n')
json.dump({'desktop_duration': tl['duration'], 'mobile_duration': tm['duration'], 'scenes': [{k: s[k] for k in ('id', 'start', 'end')} | {'voice_at': s['voice']['at'], 'voice_dur': s['voice']['dur']} for s in tl['scenes']]}, open(t, 'w'), indent=1)
PY
python3 "$HERE/qc90.py" "$C" "$O/qc"
if [ -n "${LISTEN:-}" ]; then python3 "$HERE/listen90.py" "$C" "$O/listen" $LISTEN; fi
ls -la "$O"
