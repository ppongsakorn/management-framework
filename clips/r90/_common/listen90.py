#!/usr/bin/env python3
"""listen90.py <case dir> <out dir> <name scene id> <name word> <last scene id> <next word> <site word>
Cuts short listening excerpts (final mix and voice-only) for the owner to listen to: the framework name (from <name word> to +5 s), the next-episode line
(from <next word> to <site word>) and the site name (from <site word> to the end of the voice). Times come from timeline.json word times. Does not judge anything."""
import json, os, re, subprocess, sys
case, out, ns, nw, ls, xw, sw = sys.argv[1:8]; os.makedirs(out, exist_ok=True)
tl = json.load(open(f'{case}/desktop/timeline.json')); slug = json.load(open(f'{case}/desktop/clip.json'))['slug']
mix = f'{case}/desktop/out/{slug}-final.mp4'; voice = [f for f in os.listdir(os.path.dirname(out.rstrip("/"))) if f.endswith('voice-only.m4a')]
voice = os.path.join(os.path.dirname(out.rstrip('/')), voice[0])
nm = lambda s: re.sub(r'[^\w฀-๿]', '', s.lower())
S = {s['id']: s for s in tl['scenes']}
def at(sid, word):
    s = S[sid]; cat, own = '', []
    for i, w in enumerate(s['words']): n = nm(w['w']); cat += n; own += [i] * len(n)
    k = cat.find(nm(word)); assert k >= 0, (sid, word); return s['words'][own[k]]['s']
vend = S[ls]['voice']['at'] + S[ls]['voice']['dur']
cuts = [('1-framework-name', at(ns, nw) - 0.5, at(ns, nw) + 5.0), ('2-next-episode-line', at(ls, xw) - 0.5, at(ls, sw) - 0.05), ('3-site-name', at(ls, sw) - 0.5, vend + 0.4)]
for name, a, b in cuts:
    for tag, src in (('final-mix', mix), ('voice-only', voice)):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{max(0, a):.2f}', '-to', f'{b:.2f}', '-i', src, '-vn', '-c:a', 'aac', '-b:a', '160k', f'{out}/{name}-{tag}.m4a'], check=True)
    print(name, round(a, 2), round(b, 2))
