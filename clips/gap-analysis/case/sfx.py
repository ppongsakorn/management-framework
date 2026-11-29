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
CUES = [('hook', 'bonk_1', 0.4, 'ยี่สิบ'), ('hook', 'ding_1', 0.3, 'สิบเก้า'), ('hook', 'bonk_2', 0.4, 'ผ่าน'), ('hook', 'pop_2', 0.3, 'กระดาษอีกแผ่น', 'วางกระดาษ'), ('hook', 'pop_1', 0.3, 'นั่งกินในร้าน', 'เวลาของคน'), ('goal', 'tada_1', 0.35, 'ไม่เกินสิบนาที', 'สิบนาที'), ('goal', 'pop_1', 0.3, 'เริ่มเข้าคิว'), ('goal', 'pop_1', 0.3, 'ได้รับอาหาร'), ('goal', 'pop_2', 0.3, 'สิบคนแรก'), ('goal', 'ding_1', 0.3, 'ร้อยห้าสิบ'), ('goal', 'pop_1', 0.3, 'หารสิบ'), ('goal', 'bonk_2', 0.4, 'คนละสิบห้า', 'สิบห้านาที'), ('goal', 'pop_1', 0.3, 'โต๊ะหก'), ('gap', 'pop_1', 0.3, 'ตอนนี้'), ('gap', 'pop_1', 0.3, 'อยากให้เหลือ'), ('gap', 'ding_1', 0.3, 'ห้านาทีต่อคน', 'ยังห่าง'), ('gap', 'tada_1', 0.4, 'แก๊ป', 'อะนาลิซิส'), ('gap', 'pop_2', 0.3, 'ไม้บรรทัด'), ('gap', 'bonk_1', 0.4, 'นับคนมารับ', 'ช่องหนึ่ง'), ('clue', 'pop_2', 0.3, 'บัตรเวลา'), ('clue', 'pop_1', 0.3, 'รอนานหลายใบ', 'หลายใบ'), ('clue', 'bonk_2', 0.4, 'พร้อมกัน'), ('clue', 'pop_1', 0.3, 'มองนาฬิกา', 'นาฬิกา'), ('clue', 'ding_2', 0.3, 'วันเดียว'), ('clue', 'pop_1', 0.3, 'ลองตรวจ', 'ตรวจช่วงคิว'), ('owner', 'pop_1', 0.3, 'ยอดจองที่ขาด', 'ขาดไปหนึ่งคน'), ('owner', 'bonk_1', 0.4, 'เกินเป้า', 'เวลารอที่เกิน'), ('owner', 'bonk_2', 0.4, 'คืนไม่ได้'), ('owner', 'pop_2', 0.3, 'รับหน้าที่'), ('owner', 'pop_1', 0.3, 'พรุ่งนี้เที่ยง'), ('owner', 'ding_1', 0.3, 'ทาบกัน'), ('close', 'pop_1', 0.3, 'บัตรรับอาหาร', 'สองปึก'), ('close', 'pop_1', 0.3, 'เลือกรอบรับ', 'ให้เขาเลือก'), ('close', 'pop_2', 0.3, 'ราคาเตา', 'เพิ่มกำลังครัว'), ('close', 'ding_1', 0.3, 'พรุ่งนี้ลองได้', 'พรุ่งนี้'), ('close', 'bonk_2', 0.4, 'รูดบัตร'), ('close', 'drop_2', 0.45, 'ดูวิธี'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
