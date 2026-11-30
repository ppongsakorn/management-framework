#!/usr/bin/env python3
"""snap.py <case> <size desktop|mobile> [scene indexes e.g. 1,2] [per-scene samples N=4] -> sheets under /tmp/r90/<case>-<size>-sceneK.png
   Renders N stills per scene (evenly from voice start to end) with render.mjs check mode and makes one contact sheet per scene."""
import json, os, subprocess, sys, glob
from PIL import Image, ImageDraw
case, size = sys.argv[1], sys.argv[2]; only = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 and sys.argv[3] != 'all' else None
N = int(sys.argv[4]) if len(sys.argv) > 4 else 4
d = os.path.join(case, size); tl = json.load(open(d + '/timeline.json')); here = os.path.dirname(os.path.abspath(__file__))
ts = []
for s in tl['scenes']:
    if only and s['index'] not in only: continue
    a, b = s['voice']['at'] + 0.4, s['end'] - 0.7
    ts += [round(a + (b - a) * k / (N - 1), 1) for k in range(N)]
subprocess.run(['rm', '-rf', d + '/check'])
subprocess.run(['node', here + '/../_shared/no-skill/render.mjs', d, ','.join(map(str, ts))], check=True)
os.makedirs('/tmp/r90', exist_ok=True)
w, h, cols = (640, 360, 2) if size == 'desktop' else (360, 640, 4)
for s in tl['scenes']:
    if only and s['index'] not in only: continue
    fs = [f for f in sorted(glob.glob(d + '/check/t*.png'), key=lambda f: float(os.path.basename(f)[1:-4])) if s['start'] <= float(os.path.basename(f)[1:-4]) <= s['end']]
    rows = (len(fs) + cols - 1) // cols; sheet = Image.new('RGB', (w * cols, h * rows), 'black')
    for i, f in enumerate(fs):
        im = Image.open(f).resize((w, h)); ImageDraw.Draw(im).text((6, 6), os.path.basename(f)[1:-4], fill=(255, 0, 0)); sheet.paste(im, ((i % cols) * w, (i // cols) * h))
    out = f'/tmp/r90/{os.path.basename(os.path.dirname(case.rstrip("/")))}-{size}-s{s["index"]}.png'; sheet.save(out); print(out)
