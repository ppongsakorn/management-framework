#!/usr/bin/env python3
"""sheet360.py <video.mp4> <out_prefix> <step_s> <cols> <rows>
Whole-clip still sheets from a final MP4: one frame every <step_s> seconds (from step/2), scaled to 360 px wide, each labelled
with its time, cols x rows frames per sheet. Writes <out_prefix>-1.png, -2.png, ... These are stills, not playback."""
import json, os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont
src, pre, step, cols, rows = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
dur = float(json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'json', src],
                                      capture_output=True, text=True, check=True).stdout)['format']['duration'])
ts, t = [], step / 2
while t < dur: ts.append(round(t, 2)); t += step
tmp = tempfile.mkdtemp()
def grab(t):
    p = os.path.join(tmp, '%d.png' % int(t * 100))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '%.3f' % t, '-i', src, '-frames:v', '1', '-vf', 'scale=360:-2:flags=lanczos', p], check=True)
    return Image.open(p).convert('RGB')
try: font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 20)
except Exception: font = ImageFont.load_default()
n, pad, top = cols * rows, 8, 26
for k in range(0, len(ts), n):
    part = ts[k:k + n]; fr = [grab(t) for t in part]; w, h = fr[0].size
    sheet = Image.new('RGB', (pad + cols * (w + pad), rows * (h + top) + pad), '#FFFFFF'); d = ImageDraw.Draw(sheet)
    for i, (t, im) in enumerate(zip(part, fr)):
        x, y = pad + (i % cols) * (w + pad), top + (i // cols) * (h + top)
        sheet.paste(im, (x, y)); d.text((x, y - 22), '%.2fs' % t, fill='#1D2430', font=font)
    out = '%s-%d.png' % (pre, k // n + 1); sheet.save(out); print(out, sheet.size)
