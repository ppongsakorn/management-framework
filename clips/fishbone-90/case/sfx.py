#!/usr/bin/env python3
"""Sound effects for the Fishbone (episode 3) remake: few, quiet library sounds, placed on actions (a board slid, a note pinned, a form set down), never on a key word.
   Key words kept clean: ฟิชโบน, ก้างปลา, พาเรโต้, the site name, numbers, the six side names, หน้างาน, โหวต. Each cue sits on an action that happens AFTER its anchor word (offset in seconds).
   words[].s in timeline.json are absolute seconds, so T() already gives clip time (no scene start is added).
   python3 sfx.py <clip dir> <in.mp4> <out.mp4>"""
import json, os, re, subprocess, sys
d, src, out = sys.argv[1:4]
HERE = os.path.dirname(os.path.abspath(__file__)); SND = os.path.join(HERE, '..', '..', '_shared', 'sound')
snd = lambda k: os.path.join(HERE, 'sound', k + '.mp3') if os.path.exists(os.path.join(HERE, 'sound', k + '.mp3')) else os.path.join(SND, k + '.mp3')
tl = json.load(open(f'{d}/timeline.json')); lead = tl.get('cue_lead', 0.08)
nm = lambda s: re.sub(r'[^\w฀-๿]', '', s.lower()).replace('_', '')
S = {s['id']: s for s in tl['scenes']}
def T(sid, *alts):
    s = S[sid]; cat, own = '', []
    for i, w in enumerate(s['words']):
        n = nm(w['w']); cat += n; own += [i] * len(n)
    for a in alts:
        k = cat.find(nm(a))
        if k >= 0: return s['words'][own[k]]['s'] - lead
    print('NOT HEARD', sid, alts); return s['voice']['at'] + 0.5            # word not heard: fall back to just after the voice starts
st = lambda sid: S[sid]['start']
fx = []
add = lambda k, t, g: fx.append((k, t, g))
for sid in S: add('drop_1', st(sid) + .12, .14) if sid != 'argue' else None
# (scene, sound, gain, offset after the anchor word, anchor words): the offsets match the action times in scenes.js
CUES = [('argue', 'page_flip', 2.0, 1.0, 'ลองวาง'),
        ('notes', 'pop_1', 0.14, 1.2, 'จดข้อสงสัย'), ('notes', 'pop_2', 0.14, 2.0, 'จดข้อสงสัย'),
        ('pick', 'pop_1', 0.14, 0.5, 'ตามไปเก็บข้อมูล', 'เก็บข้อมูล'),
        ('log', 'page_flip', 2.0, 0.8, 'เริ่มจดเวลา', 'จดเวลา')]
for sid, k, g, off, *w in CUES: add(k, T(sid, *w) + off, g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', snd(k)]; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
