#!/usr/bin/env python3
"""mk_v4.py <src r90 case dir name> <new dir name> <slug> <title> : scaffold a locked-cast (rig27) case from a v1 case (same voice, same say strings, same sfx file).
   Writes clips/<new>/case/{desktop,mobile}/clip.json and the symlinks; index.html/scenes.js/cover.html are written by hand."""
import json, os, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CLIPS = os.path.dirname(HERE)
src, new, slug, title = sys.argv[1:5]
S = os.path.join(CLIPS, src, 'case'); N = os.path.join(CLIPS, new, 'case'); os.makedirs(N, exist_ok=True)
for f in ('cf.js', 'sfx.py', 'trimmed.txt'): shutil.copy(os.path.join(S, f), os.path.join(N, f))
if not os.path.exists(N + '/sound'): shutil.copytree(S + '/sound', N + '/sound')
def ln(path, tgt):
    if os.path.lexists(path): os.remove(path)
    os.symlink(tgt, path)
ln(N + '/music', '../../5-whys/case/music'); ln(N + '/voice', f'../../{src}/case/voice'); ln(N + '/kit.js', '../../_shared/kit.js')
for f in ('rig27.js', 'shop27.js', 'cast-central.js', 'lib27.js'): ln(N + '/' + f, '../../_r90/' + f)
for sub in ('desktop', 'mobile'):
    d = os.path.join(N, sub); os.makedirs(d, exist_ok=True)
    c = json.load(open(os.path.join(S, sub, 'clip.json'))); c['title'] = title; c['slug'] = slug + ('' if sub == 'desktop' else '-mobile'); json.dump(c, open(d + '/clip.json', 'w'), ensure_ascii=False, indent=1)
    for f, t in (('cf.js', '../cf.js'), ('kit.js', '../kit.js'), ('index.html', '../index.html'), ('scenes.js', '../scenes.js'), ('music', '../music'), ('voice', '../voice'), ('rig27.js', '../rig27.js'), ('shop27.js', '../shop27.js'),
                 ('cast-central.js', '../cast-central.js'), ('lib27.js', '../lib27.js'), ('fonts', '../../../_shared/fonts'), ('runtime.js', '../../../_shared/runtime.js')): ln(d + '/' + f, t)
print('ok', N)
