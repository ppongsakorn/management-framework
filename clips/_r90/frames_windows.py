#!/usr/bin/env python3
"""frames_windows.py <dir with EPxx-16x9.mp4/9x16.mp4> <EPxx> <name:lo:hi[:step]> ... : contact sheets from the FINAL mp4s, both sizes, labelled with time (default step 0.25 s).
   writes <dir>/review-frames-<name>-<ratio>-<step>s.png"""
import subprocess, sys, glob, os
from PIL import Image, ImageDraw
d, ep = sys.argv[1], sys.argv[2]
for spec in sys.argv[3:]:
    p = spec.split(':'); name, lo, hi = p[0], float(p[1]), float(p[2]); step = float(p[3]) if len(p) > 3 else 0.25
    for z, (w, h, cols) in (('16x9', (320, 180, 6)), ('9x16', (200, 356, 9))):
        t = f'/tmp/r90/fw_{ep}_{name}_{z}'; os.makedirs(t, exist_ok=True)
        for f in glob.glob(t + '/*'): os.remove(f)
        subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(lo), '-t', str(hi - lo), '-i', f'{d}/{ep}-{z}.mp4', '-vf', f'fps={1/step},scale={w}:{h}', t + '/f%03d.png'], check=True)
        fs = sorted(glob.glob(t + '/f*.png')); rows = (len(fs) + cols - 1) // cols; im = Image.new('RGB', (w * cols, h * rows), 'white')
        for i, f in enumerate(fs):
            x = Image.open(f); ImageDraw.Draw(x).text((3, 2), f'{lo + i * step:.2f}', fill=(255, 0, 0)); im.paste(x, ((i % cols) * w, (i // cols) * h))
        out = f'{d}/review-frames-{name}-{z}-{step}s.png'; im.save(out); print(out, len(fs))
