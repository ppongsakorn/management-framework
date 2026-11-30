#!/usr/bin/env python3
"""Sound effects for the SWOT (episode 18) motion clip: library sounds plus a few ambience sounds in sound/, placed on the same words as the cues in scenes.js.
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
for sid in S: add('drop_1', st(sid) + .12, .22) if sid != 'hook' else None
CUES = [('hook', 'pop_2', 0.3, 'จอง'), ('hook', 'ding_1', 0.3, '19', 'สิบเก้า'), ('hook', 'bonk_1', 0.4, 'แต่ทำไม'), ('hook', 'pop_1', 0.3, 'โต๊ะ6', 'โต๊ะหก'), ('hook', 'bonk_2', 0.4, 'ได้อาหารทัน', 'อาหารทัน'), ('goal', 'pop_2', 0.3, 'ทีมตกลง'), ('goal', 'pop_1', 0.3, 'ไม่เกิน10', 'ไม่เกิน'), ('goal', 'ding_1', 0.3, 'ได้อาหาร'), ('goal', 'pop_1', 0.3, '10คนแรก', 'คนแรก'), ('goal', 'bonk_2', 0.4, '150', 'ร้อยห้าสิบ'), ('goal', 'tada_1', 0.3, 'สิบห้านาที', '15นาที', 'เฉลี่ย15'), ('gap', 'pop_2', 0.3, 'ตอนนี้'), ('gap', 'pop_1', 0.3, 'เป้า'), ('gap', 'page_flip', 3.0, 'ห่าง'), ('gap', 'tada_1', 0.4, 'GapAnalysis', 'แก๊ป'), ('gap', 'ding_2', 0.3, 'เดียวกัน'), ('clue', 'pop_2', 0.3, 'หลายใบ'), ('clue', 'bonk_1', 0.4, 'เบาะแส'), ('clue', 'bonk_2', 0.4, 'ยังไม่ใช่'), ('clue', 'pop_1', 0.3, 'พรุ่งนี้'), ('clue', 'ding_1', 0.3, 'ตรวจอีกครั้ง', 'อีกครั้ง'), ('team', 'pop_2', 0.3, 'ทีมแยกยอด', 'แยกยอด'), ('team', 'pop_1', 0.3, 'ออกจาก'), ('team', 'spoon_clink', 0.5, 'หัวหน้าร้านดูเรื่องคิว', 'ดูเรื่องคิว'), ('team', 'page_flip', 3.0, 'จดเวลา'), ('team', 'pop_2', 0.3, 'เครื่องหมาย'), ('team', 'ding_1', 0.3, 'ช่องว่าง'), ('close', 'pop_2', 0.3, 'คิวชนกัน'), ('close', 'pop_1', 0.3, 'แบ่งรอบ'), ('close', 'pop_1', 0.3, 'เตาเพิ่ม'), ('close', 'bonk_1', 0.4, 'ถอยยาก'), ('close', 'bonk_2', 0.4, 'ถ้าเลือกผิด'), ('close', 'ding_2', 0.3, 'ย้อนกลับ'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, k, g, *w in CUES: add(k, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', snd(k)]; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
