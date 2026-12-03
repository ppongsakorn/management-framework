#!/usr/bin/env python3
"""build_charv1.py <slug>: full render copy of an episode at remake90/<slug>-charv1/case wired to the central cast
(Shared/Character-Reference-v1/cast-all.json). Real episode folder and _kit are untouched. Voice, music, timeline inputs are symlinked,
scenes.js and cover.html are patched copies (customers, cover looks), rig.js gets only the reference chef hat."""
import os, sys, json, re, shutil
slug = sys.argv[1]; base = os.path.dirname(os.path.abspath(__file__)); rm = os.path.realpath(base + '/..')
src = f'{rm}/{slug}/case'; dst = f'{rm}/{slug}-charv1/case'
REF = '/Users/pongsakorn/OpenBot/Shared/Character-Reference-v1'
CUST = {  # scene -> {style var in the old scenes.js -> central code}; only where the old look is a customer
 'retrospective': {'s3': 'customer_a'},
 'second-order-thinking': {'s1': 'diner_a', 's2': 'diner_a', 's3': 'diner_b'},
}
shutil.rmtree(os.path.dirname(dst), ignore_errors=True); os.makedirs(dst)
def link(a, b):
    if os.path.lexists(b): os.remove(b)
    os.symlink(os.path.realpath(a), b)
SKIP = ('desktop', 'mobile', 'out', 'check', 'index.html', 'cover.html', 'scenes.js', 'notes.md')
for n in os.listdir(src):
    if n in SKIP or n.startswith('.'): continue
    link(f'{src}/{n}', f'{dst}/{n}')
cast = {c['id']: c['appearance'] for c in json.load(open(f'{REF}/cast-all.json'))['characters']}
mp = {'RB': 'office_backup', 'OW': 'owner', 'HS': 'lead', 'CH': 'chef', 'WA': 'waiter_a', 'WB': 'waiter_b', 'RC': 'receiver', 'OG': 'organizer'}
open(f'{dst}/cast-ref.js', 'w', encoding='utf8').write('window.CAST = ' + json.dumps(cast) + ';\n(() => { const MAP = ' + json.dumps(mp) + ';\n  for (const [k, id] of Object.entries(MAP)) { const o = STAGE.S[k]; for (const key of Object.keys(o)) delete o[key]; Object.assign(o, window.CAST[id]); }\n})();\n')
idx = open(f'{src}/index.html', encoding='utf8').read()
idx = idx.replace('<script src="scenes.js"></script>', '<script src="cast-ref.js"></script>\n<script src="scenes.js"></script>\n<script src="seam-patch.js"></script>')
open(f'{dst}/index.html', 'w', encoding='utf8').write(idx)
sc = open(f'{src}/scenes.js', encoding='utf8').read()
if slug in CUST:
    parts = re.split(r"(?=STAGE\.define\('s\d')", sc); outp = []
    for p in parts:
        m = re.match(r"STAGE\.define\('(s\d)'", p)
        if m and m.group(1) in CUST[slug]: p = re.sub(r'style: CU\b', "style: window.CAST." + CUST[slug][m.group(1)], p)
        outp.append(p)
    sc = ''.join(outp)
CUSTV = {'scenario-planning': {'CU': 'customer_a', 'CU2': 'customer_b', 'CU3': 'customer_c'}}  # whole-file var -> central code (same person keeps same code across scenes)
for v, code in CUSTV.get(slug, {}).items():
    sc, n = re.subn(r'style: ' + v + r'\b', 'style: window.CAST.' + code, sc); assert n >= 1, ('customer var not used', v)
INLINE = {'second-order-thinking': [(r"style: \{ shirt: '#6B7B3A'[^}]*\}", 'style: window.CAST.diner_b')]}  # s1 second queue customer (inline look, not a named const)
for pat, rep in INLINE.get(slug, []):
    sc, n = re.subn(pat, rep, sc); assert n == 1, ('inline customer not found', pat)
assert 'style: CU' not in sc and 'style: CU2' not in sc, 'unmapped customer left'
open(f'{dst}/scenes.js', 'w', encoding='utf8').write(sc)
cv = open(f'{src}/cover.html', encoding='utf8').read()
def cov(m):
    keys = re.findall(r'(\b[A-Z]{2}):\s*\{', m.group(0)); mapc = dict(mp); mapc['CU'] = 'diner_a'
    return 'const S = { ' + ', '.join(f"{k}: window.CAST.{mapc[k]}" for k in keys) + ' };'
cv = re.sub(r'const S = \{.*\};', cov, cv, count=1)
cv = cv.replace('<script src="cf.js"></script>', '<script src="cast-ref.js"></script><script src="cf.js"></script>', 1) if False else cv
cv = cv.replace('<script src="rig.js"></script>', '<script src="cast-all.js"></script><script src="rig.js"></script>', 1)
open(f'{dst}/cover.html', 'w', encoding='utf8').write(cv)
open(f'{dst}/cast-all.js', 'w', encoding='utf8').write('window.CAST = ' + json.dumps(cast) + ';\n')
seam = f'{base}/seam-{slug}.js'
open(f'{dst}/seam-patch.js', 'w', encoding='utf8').write(open(seam).read() if os.path.exists(seam) else '')
rig = open(f'{rm}/_kit/rig.js', encoding='utf8').read(); ref = open(f'{REF}/rig-reference.js', encoding='utf8').read()
hat = [l for l in ref.split('\n') if l.strip().startswith('const hatSvg')][0]
m = re.search(r"\(o\.hat === 'chef' \? '<path d=\"M-36 -352 V-374.*?: ''\) \+ glasses", rig); assert m
rig = rig.replace(m.group(0), 'hatSvg + glasses'); gi = rig.index('const glasses'); ge = rig.index('\n', gi); rig = rig[:ge + 1] + hat + '\n' + rig[ge + 1:]
open(f'{dst}/rig.js', 'w', encoding='utf8').write(rig)
for sz in ('desktop', 'mobile'):
    d = f'{dst}/{sz}'; os.makedirs(d)
    for n in os.listdir(f'{src}/{sz}'):
        p = f'{src}/{sz}/{n}'
        if n in ('out', 'check', 'audio.m4a', 'timeline.json', 'cover.html', 'coverkit.js'): continue
        if n == 'clip.json': shutil.copy(p, f'{d}/{n}')
        elif n in ('index.html', 'scenes.js', 'rig.js'): os.symlink('../' + n, f'{d}/{n}')
        else: link(p, f'{d}/{n}')
    for n in ('cast-ref.js', 'seam-patch.js', 'cast-all.js', 'cover.html'): os.symlink('../' + n, f'{d}/{n}')
    os.symlink(f'{rm}/_kit/coverkit.js', f'{d}/coverkit.js')
print('charv1 copy', dst)
