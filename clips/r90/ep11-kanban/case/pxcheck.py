#!/usr/bin/env python3
"""pxcheck.py <case dir> <slug-desktop> <slug-mobile>: pixel cross-check of 5 MP4 frames per size against the page render of the same time (frame.mjs)."""
import subprocess, sys, os, json
import numpy as np
from PIL import Image
c, sd, sm = sys.argv[1:4]; F = '/Users/pongsakorn/OpenBot/Agents/agent-643bb5c1-9501-485a-8d8a-982257d29b21/audit-charref/frame.mjs'
tl = json.load(open(f'{c}/desktop/timeline.json')); D = tl['duration']; ts = [round(D * f, 2) for f in (.1, .3, .5, .7, .9)]
out = {}
for sz, mp in (('desktop', f'{c}/desktop/out/{sd}-final.mp4'), ('mobile', f'{c}/mobile/out/{sm}-final.mp4')):
    r = []
    for t in ts:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', mp, '-frames:v', '1', '/tmp/px_a.png'], check=True)
        subprocess.run(['node', F, f'{c}/{sz}', str(t), '/tmp/px_b.png'], check=True)
        a = np.asarray(Image.open('/tmp/px_a.png').convert('RGB')).astype(int); b = np.asarray(Image.open('/tmp/px_b.png').convert('RGB')).astype(int)
        d = np.abs(a - b).max(axis=2); r.append({'t': t, 'mean_abs': round(float(np.abs(a - b).mean()), 2), 'pct_px_diff_gt40': round(float((d > 40).mean() * 100), 3)})
    out[sz] = r
print(json.dumps(out)); 
