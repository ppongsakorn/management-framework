#!/usr/bin/env python3
"""build_audit.py <slug>: make _audit/<slug>/case, a render-only copy of an episode wired to the central cast (Character-Reference-v1/cast.json).
Nothing in the real episode folder or in _kit is changed. Relative symlinks are resolved to absolute ones."""
import os, sys, json, re, shutil
slug = sys.argv[1]; base = os.path.dirname(os.path.abspath(__file__)); src = f'{base}/../{slug}/case'; dst = f'{base}/{slug}/case'
REF = '/Users/pongsakorn/OpenBot/Shared/Character-Reference-v1'
shutil.rmtree(dst, ignore_errors=True); os.makedirs(dst)
def link(a, b):
    if os.path.lexists(b): os.remove(b)
    os.symlink(os.path.realpath(a), b)
for n in os.listdir(src):
    p = f'{src}/{n}'
    if n in ('desktop', 'mobile', 'out', 'check', 'index.html', 'cover.html') or n.startswith('.'): continue
    link(p, f'{dst}/{n}')
idx = open(f'{src}/index.html', encoding='utf8').read()
idx = idx.replace('<script src="scenes.js"></script>', '<script src="scenes.js"></script>\n<script src="cast-ref.js"></script>\n<script src="seam-patch.js"></script>')
open(f'{dst}/index.html', 'w', encoding='utf8').write(idx)
# central cast -> look objects (converter, values come from cast.json only)
cast = {c['id']: c['appearance'] for c in json.load(open(f'{REF}/cast.json'))['characters']}
mp = {'OW': 'owner', 'HS': 'lead', 'CH': 'chef', 'WA': 'waiter_a', 'WB': 'waiter_b', 'RC': 'receiver', 'OG': 'organizer'}
open(f'{dst}/cast-ref.js', 'w', encoding='utf8').write('(() => { const CAST = ' + json.dumps(cast) + ', MAP = ' + json.dumps(mp) + ';\n  for (const [k, id] of Object.entries(MAP)) { const o = STAGE.S[k]; for (const key of Object.keys(o)) delete o[key]; Object.assign(o, CAST[id]); }\n})();\n')
seam = os.path.join(base, f'seam-{slug}.js')
open(f'{dst}/seam-patch.js', 'w', encoding='utf8').write(open(seam).read() if os.path.exists(seam) else '')
# rig copy with the reference chef hat (only the hat hunks of rig-reference.js, nothing else)
rig = open(f'{base}/../_kit/rig.js', encoding='utf8').read(); ref = open(f'{REF}/rig-reference.js', encoding='utf8').read()
hat = [l for l in ref.split('\n') if l.strip().startswith('const hatSvg')][0]
m = re.search(r"\(o\.hat === 'chef' \? '<path d=\"M-36 -352 V-374.*?: ''\) \+ glasses", rig)
assert m, 'old hat not found'
rig = rig.replace(m.group(0), 'hatSvg + glasses'); i = rig.index("R.personSVG = "); j = rig.index('\n', rig.index('const sk', i)) if False else None
# insert hatSvg definition right before the first line that uses it: after the 'const glasses' line
gi = rig.index('const glasses'); ge = rig.index('\n', gi); rig = rig[:ge + 1] + hat + '\n' + rig[ge + 1:]
open(f'{dst}/rig.js', 'w', encoding='utf8').write(rig)
for sz in ('desktop', 'mobile'):
    d = f'{dst}/{sz}'; os.makedirs(d)
    for n in os.listdir(f'{src}/{sz}'):
        p = f'{src}/{sz}/{n}'
        if n in ('out', 'check', 'audio.m4a', 'cover.html', 'coverkit.js'): continue
        if n == 'clip.json' or n == 'timeline.json': shutil.copy(p, f'{d}/{n}')
        elif n == 'index.html': os.symlink('../index.html', f'{d}/{n}')
        elif n == 'scenes.js': os.symlink('../scenes.js', f'{d}/{n}')
        elif n == 'rig.js': os.symlink('../rig.js', f'{d}/{n}')
        else: link(p, f'{d}/{n}')
    for n in ('cast-ref.js', 'seam-patch.js'): os.symlink('../' + n, f'{d}/{n}')
print('audit copy', dst)
