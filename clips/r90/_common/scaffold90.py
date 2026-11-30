#!/usr/bin/env python3
"""scaffold90.py <case dir> <slug> <title> <episode no>: index.html, clip.json (both sizes) and symlinks for one remake-90s episode.
   Reads <case>/trimmed.txt (id|say per line). The series voice (Mind, eleven_v4) and music are the same as EP5/EP13/EP27."""
import json, os, re, sys, shutil
case, slug, title, ep = sys.argv[1:5]; case = os.path.abspath(case); clips = os.path.abspath(os.path.join(case, '../../..'))
rows = [l.rstrip('\n').split('|', 1) for l in open(f'{case}/trimmed.txt', encoding='utf8') if l.strip()]
tpl = open(f'{clips}/swot-remake/case/index.html', encoding='utf8').read()
tpl = re.sub(r'<title>.*?</title>', f'<title>{title} ตอนที่ {ep}</title>', tpl)
tpl = re.sub(r'<!--.*?-->', f'<!-- {title}, episode {ep}, 90-second remake: people with arms (r90.js), scenes in scenes.js. -->', tpl, count=1, flags=re.S)
tpl = re.sub(r'(<div id="stage">).*?(</div>\n<script)', lambda m: m.group(1) + '\n' + ''.join(f'  <section class="scene" data-scene="{i}"></section>\n' for i, _ in rows) + m.group(2), tpl, flags=re.S)
tpl = tpl.replace('<script src="kit.js"></script>', '<script src="kit.js"></script><script src="r90.js"></script>')
open(f'{case}/index.html', 'w', encoding='utf8').write(tpl)
shutil.copy(f'{clips}/swot-remake/case/cf.js', f'{case}/cf.js')
rel = lambda tgt, frm: os.path.relpath(tgt, frm)
def link(path, target):
    if os.path.lexists(path): os.remove(path)
    os.symlink(rel(target, os.path.dirname(path)), path)
link(f'{case}/r90.js', f'{clips}/r90/_common/r90.js'); link(f'{case}/kit.js', f'{clips}/_shared/kit.js'); link(f'{case}/music', f'{clips}/swot-remake/case/music')
os.makedirs(f'{case}/voice/raw', exist_ok=True)
base = json.load(open(f'{clips}/swot-remake/case/desktop/clip.json'))
for size, (w, h) in {'desktop': (1920, 1080), 'mobile': (1080, 1920)}.items():
    d = f'{case}/{size}'; os.makedirs(d, exist_ok=True)
    for name, tgt in {'cf.js': f'{case}/cf.js', 'r90.js': f'{case}/r90.js', 'kit.js': f'{case}/kit.js', 'index.html': f'{case}/index.html', 'music': f'{case}/music', 'scenes.js': f'{case}/scenes.js', 'voice': f'{case}/voice', 'fonts': f'{clips}/_shared/fonts', 'runtime.js': f'{clips}/_shared/runtime.js'}.items():
        link(f'{d}/{name}', tgt)
    c = dict(base); c.update(title=f'{title} ตอนที่ {ep} ร้านอาหาร (ฉบับย่อ 90 วินาที)', slug=f'{slug}-90s' + ('-mobile' if size == 'mobile' else ''), width=w, height=h)
    c['scenes'] = [{'id': i, 'say': t, 'lead': 0.3, 'tail': 0.6} for i, t in rows]
    json.dump(c, open(f'{d}/clip.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print(case, len(rows), 'scenes')
