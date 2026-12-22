#!/usr/bin/env python3
"""Sound effects for the 5 Whys (episode 1) 90-second remake: few, quiet library sounds placed on action words from scenes.js,
   never on the key words (ไฟว์วายส์, พีดีซีเอ, the site name) or on a number.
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
for sid in S: add('drop_1', st(sid) + .12, .16) if sid != 'suspect' else None
CUES = [('suspect', 'pop_1', 0.16, 'รออาหาร'),
        ('chase', 'spoon_clink', 0.35, 'ทิ้งเตา'), ('chase', 'pop_2', 0.16, 'ของที่เตรียม'),
        ('sheet', 'page_flip', 1.8, 'ใบยอดจอง'), ('sheet', 'page_flip', 1.8, 'เปิดดู'),
        ('method', 'pop_1', 0.16, 'ถามทำไม'), ('method', 'pop_2', 0.16, 'ต่อกัน'), ('method', 'ding_1', 0.16, 'ควรแก้'),
        ('fix', 'page_flip', 1.8, 'รอบนี้'), ('fix', 'pop_1', 0.16, 'ทีมจึงเพิ่ม'), ('fix', 'pop_2', 0.14, 'ช่วยตรวจ'),
        ('measure', 'pop_1', 0.16, 'วิ่งซื้อของ'), ('measure', 'spoon_clink', 0.25, 'ส่วนวิธีใหม่'), ('measure', 'page_flip', 1.8, 'จะได้ผลไหม'),
        ('close', 'pop_1', 0.16, 'ลองวิธีใหม่'), ('close', 'ding_2', 0.16, 'ดูวิธี')]
for sid, k, g, *w in CUES: add(k, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', snd(k)]; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
