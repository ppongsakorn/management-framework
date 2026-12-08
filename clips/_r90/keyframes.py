#!/usr/bin/env python3
"""keyframes.py <case> <outdir> <spec>: render stills at the SAME absolute times for desktop and mobile, then one sheet per scene
with the 16:9 row above the 9:16 row (each still labelled with its time). spec = "name:t1,t2,..;name:t1,..". Needs PLAYWRIGHT_MJS."""
import os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

case, outdir, spec = sys.argv[1], sys.argv[2], sys.argv[3]
here = os.path.dirname(os.path.abspath(__file__))
render = os.path.join(here, '..', '_shared', 'no-skill', 'render.mjs')
scenes = [(p.split(':')[0], [float(x) for x in p.split(':')[1].split(',')]) for p in spec.split(';') if p]
allt = sorted({t for _, ts in scenes for t in ts})
os.makedirs(outdir, exist_ok=True)
for size in ('desktop', 'mobile'):
    r = subprocess.run(['node', render, os.path.join(case, size), ','.join('%.2f' % t for t in allt)], capture_output=True, text=True)
    if r.returncode or 'PAGE ERROR' in r.stderr: print(size, r.stderr[-2000:]); sys.exit(1)
try: font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 26)
except Exception: font = ImageFont.load_default()
DW, MW = 480, 240                     # 16:9 tile 480x270, 9:16 tile 240x427 (same time column)
for name, ts in scenes:
    cw = max(DW, MW) + 16
    sheet = Image.new('RGB', (cw * len(ts) + 16, 270 + 427 + 3 * 16 + 40), '#FFFFFF'); d = ImageDraw.Draw(sheet)
    for i, t in enumerate(ts):
        x = 16 + i * cw
        d.text((x, 8), '%s  t=%.2fs' % (name, t), fill='#1D2430', font=font)
        a = Image.open(os.path.join(case, 'desktop', 'check', 't%.1f.png' % t)).convert('RGB').resize((DW, 270), Image.LANCZOS)
        b = Image.open(os.path.join(case, 'mobile', 'check', 't%.1f.png' % t)).convert('RGB').resize((MW, 427), Image.LANCZOS)
        sheet.paste(a, (x, 48)); sheet.paste(b, (x + (DW - MW) // 2, 48 + 270 + 16))
        d.rectangle([x - 1, 47, x + DW, 48 + 270], outline='#999999'); d.rectangle([x + (DW - MW) // 2 - 1, 48 + 285, x + (DW + MW) // 2, 48 + 286 + 427], outline='#999999')
    p = os.path.join(outdir, 'kf-%s.png' % name); sheet.save(p); print(p)
