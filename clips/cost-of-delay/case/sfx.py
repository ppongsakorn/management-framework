#!/usr/bin/env python3
"""Sound effects for the cost-of-delay clip, placed on the same words as the cues in scenes.js.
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
CUES = [('hook', 'bonk_1', 0.4, 'กี่นาที'), ('hook', 'pop_2', 0.3, 'ย้ายบัตรพร้อมเสิร์ฟ', 'ใบแรก'), ('hook', 'pop_2', 0.3, 'ปรับช่วงนัดรับ'), ('hook', 'pop_1', 0.3, 'ปากกา', 'คว้า'), ('hook', 'ding_1', 0.3, 'ด่วน'), ('hook', 'bonk_2', 0.4, 'ทั้งคู่'), ('groups', 'pop_2', 0.3, 'สองมื้อที่เก็บเพิ่ม', 'กลับไปดูบัตร'), ('groups', 'ding_1', 0.3, 'หกออเดอร์'), ('groups', 'pop_1', 0.3, 'รอคนเห็นบัตร'), ('groups', 'ding_1', 0.3, 'สี่ออเดอร์'), ('groups', 'pop_1', 0.3, 'รอตอนคนจอง', 'มารับพร้อมกัน'), ('groups', 'pop_2', 0.3, 'สองกอง', 'แยกบัตร'), ('groups', 'bonk_2', 0.4, 'คิดซ้ำ', 'ไม่เอานาที'), ('guess', 'pop_2', 0.3, 'แบบง่าย ๆ'), ('guess', 'pop_1', 0.3, 'ลูกค้าหกคน'), ('guess', 'ding_1', 0.3, 'คนละสองนาที'), ('guess', 'ding_2', 0.3, 'สิบสองนาที'), ('guess', 'pop_2', 0.3, 'ห้ามื้อ'), ('guess', 'bonk_1', 0.4, 'หกสิบนาที'), ('guess', 'bonk_2', 0.4, 'คาดไว้'), ('guess', 'tada_1', 0.35, 'วัดจริง'), ('other', 'pop_2', 0.3, 'ฝั่งคนมารับ'), ('other', 'pop_1', 0.3, 'สี่คนรอน้อยลง'), ('other', 'ding_1', 0.3, 'แปดนาที'), ('other', 'ding_2', 0.3, 'สี่สิบนาที'), ('other', 'pop_2', 0.3, 'ข้อสมมติ'), ('other', 'bonk_2', 0.4, 'คิวใกล้เคียง'), ('cost', 'tada_1', 0.4, 'ต้นทุนของการเลื่อน'), ('cost', 'pop_2', 0.3, 'นาทีที่ลูกค้าต้องรอ'), ('cost', 'pop_1', 0.3, 'เริ่มได้เมื่อไหร่'), ('cost', 'ding_1', 0.3, 'ก่อนเปิดมื้อเที่ยง'), ('cost', 'bonk_1', 0.35, 'ลูกค้าที่จองไว้แล้ว'), ('cost', 'tada_1', 0.35, 'ลองย้ายบัตรก่อน'), ('cost', 'pop_1', 0.3, 'หลังเห็นผล'), ('close', 'pop_2', 0.3, 'รางบัตรใหม่'), ('close', 'pop_1', 0.3, 'สองช่อง', 'ขีดช่อง'), ('close', 'pop_1', 0.3, 'ได้ประโยชน์คือใคร', 'ใคร'), ('close', 'ding_1', 0.35, 'วางบัตรใบแรก'), ('close', 'bonk_1', 0.4, 'หันมาเห็นพร้อมกัน', 'พร้อมกัน'), ('close', 'drop_2', 0.45, 'ดูวิธี'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
