#!/usr/bin/env python3
"""Sound effects for the gap-analysis clip, placed on the same words as the cues in scenes.js.
   words[].s in timeline.json are absolute seconds, so T() already gives clip time (no scene start is added).
   python3 sfx.py <clip dir> <in.mp4> <out.mp4>"""
import json, os, re, subprocess, sys
d, src, out = sys.argv[1:4]
SND = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '_shared', 'sound')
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
    return s['voice']['at'] + 0.5            # word not heard: fall back to just after the voice starts
st = lambda sid: S[sid]['start']
fx = []
add = lambda k, t, g: fx.append((k, t, g))
for sid in S: add('drop_1', st(sid) + .12, .22) if sid not in ('hook',) else None
CUES = [('hook', 'pop_2', 0.3, 'ตาราง'), ('hook', 'ding_1', 0.25, 'ยี่สิบ', '20'), ('hook', 'ding_2', 0.3, 'สิบเก้า', '19'), ('hook', 'bonk_2', 0.4, 'ผ่าน'), ('hook', 'pop_1', 0.3, 'กระดาษ', 'วาง'), ('hook', 'bonk_1', 0.4, 'นั่งกิน', 'เวลาของคน'), ('goal', 'pop_2', 0.3, 'ตกลง'), ('goal', 'tada_1', 0.3, 'ไม่เกิน'), ('goal', 'pop_1', 0.3, 'จดเวลา'), ('goal', 'drop_1', 0.35, 'สิบคนแรก', 'คนแรก'), ('goal', 'ding_2', 0.3, 'ร้อยห้าสิบ', '150'), ('goal', 'bonk_2', 0.4, 'เฉลี่ยคนละ', 'คนละ'), ('gap', 'pop_1', 0.3, 'ตอนนี้'), ('gap', 'pop_1', 0.3, 'อยากให้เหลือ', 'เหลือ'), ('gap', 'tada_1', 0.4, 'ห่างอยู่', 'ห่าง'), ('gap', 'drop_2', 0.45, 'Gap', 'แก๊ป', 'Analysis'), ('gap', 'ding_1', 0.3, 'ไม้บรรทัด'), ('gap', 'bonk_1', 0.4, 'ลบกัน'), ('clue', 'drop_1', 0.35, 'ดึงบัตร', 'บัตรเวลา'), ('clue', 'pop_2', 0.3, 'ดูตรงนี้'), ('clue', 'bonk_2', 0.35, 'พร้อมกันพอดี', 'พร้อมกัน'), ('clue', 'pop_1', 0.3, 'วันเดียว'), ('clue', 'pop_1', 0.3, 'พรุ่งนี้'), ('clue', 'ding_1', 0.3, 'ตรวจช่วง', 'อีกครั้ง'), ('owner', 'pop_2', 0.3, 'ขาดไป'), ('owner', 'bonk_2', 0.4, 'เกินเป้า'), ('owner', 'bonk_1', 0.4, 'คืนไม่ได้'), ('owner', 'ding_2', 0.35, 'รับหน้าที่'), ('owner', 'pop_1', 0.3, 'เครื่องหมาย'), ('owner', 'tada_1', 0.35, 'ทาบกัน', 'สองแผ่น'), ('close', 'pop_2', 0.3, 'บัตรรับอาหาร', 'สองปึก'), ('close', 'pop_1', 0.3, 'เลือกรอบ'), ('close', 'pop_1', 0.3, 'ราคาเตา', 'เตา'), ('close', 'ding_1', 0.3, 'ลองได้'), ('close', 'bonk_2', 0.4, 'รูดบัตร'), ('close', 'drop_2', 0.45, 'ดูวิธี'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
