#!/usr/bin/env python3
"""compare360.py <new.mp4> <old.mp4|-> <out.png> <times comma list> [label_new] [label_old]
Frames from the final MP4s at the given times, scaled to 360 px wide (the phone check size). With an old file: two rows (old above,
new below) at the same times; with '-': one row of the new file only."""
import os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont
new, old, out, ts = sys.argv[1], sys.argv[2], sys.argv[3], [float(x) for x in sys.argv[4].split(',')]
ln, lo = (sys.argv[5] if len(sys.argv) > 5 else 'ใหม่'), (sys.argv[6] if len(sys.argv) > 6 else 'เดิม')
tmp = tempfile.mkdtemp()
def grab(src, t, k):
    p = os.path.join(tmp, '%s-%d.png' % (k, int(t * 100)))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '%.3f' % t, '-i', src, '-frames:v', '1', '-vf', 'scale=360:-2:flags=lanczos', p], check=True)
    return Image.open(p).convert('RGB')
rows = [('new', new, ln)] + ([('old', old, lo)] if old != '-' else [])
if old != '-': rows = rows[::-1]
fr = {(k, t): grab(src, t, k) for k, src, _ in rows for t in ts}
w, h = fr[(rows[0][0], ts[0])].size
try: font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 20); tf = ImageFont.truetype('/System/Library/Fonts/Supplemental/Tahoma Bold.ttf', 20)
except Exception: font = tf = ImageFont.load_default()
pad, top = 12, 30
sheet = Image.new('RGB', (pad + len(ts) * (w + pad), top + len(rows) * (h + top)), '#FFFFFF'); d = ImageDraw.Draw(sheet)
for r, (k, _, lab) in enumerate(rows):
    y = top + r * (h + top)
    for i, t in enumerate(ts):
        x = pad + i * (w + pad); sheet.paste(fr[(k, t)], (x, y)); d.text((x, y - 24), '%s  %.1fs' % (lab, t), fill='#1D2430', font=tf)
sheet.save(out); print(out, sheet.size)
