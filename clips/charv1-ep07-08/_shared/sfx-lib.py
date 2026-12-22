#!/usr/bin/env python3
"""Sound effects from a cue list. python3 sfx-lib.py <clip dir> <in.mp4> <out.mp4> <cues.json>
   cues.json: [{"k":"pop_1","s":"hook","w":["8","แปด"],"g":0.35}, {"k":"drop_1","s":"hook","at":0.1,"g":0.3}]
   w = words to find in the scene's voice (first heard wins, placed cue_lead before the word); at = scene-local seconds."""
import json, os, re, subprocess, sys
d, src, out, cf = sys.argv[1:5]
SND = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sound')
tl = json.load(open(f'{d}/timeline.json')); lead = tl.get('cue_lead', 0.08)
nm = lambda s: re.sub(r'[^\w฀-๿]', '', s.lower()).replace('_', '')
S = {s['id']: s for s in tl['scenes']}
def word(sid, alts):
    s = S[sid]; cat, own = '', []
    for i, w in enumerate(s['words']):
        n = nm(w['w']); cat += n; own += [i] * len(n)
    for a in alts:
        k = cat.find(nm(a))
        if k >= 0: return s['words'][own[k]]['s'] - lead
    return s['voice']['at'] + 0.5
fx = []
for c in json.load(open(cf)):
    t = S[c['s']]['start'] + c['at'] if 'at' in c else word(c['s'], c['w']) + c.get('off', 0)
    fx.append((c['k'], t, c.get('g', 0.35)))
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
