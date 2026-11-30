#!/usr/bin/env python3
"""Sound effects for the feedback loop clip, placed on the same words as the cues in scenes.js.
   words[].s in timeline.json are absolute seconds, so T() already gives clip time (no scene start is added).
   python3 sfx.py <clip dir> <in.mp4> <out.mp4>"""
import json, os, re, subprocess, sys
d, src, out = sys.argv[1:4]
SND = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '_shared', 'sound')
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
CUES = [('s1', 'pop_1', 0.3, 'ย้ายบัตรพร้อมเสิร์ฟ', 'ย้ายบัตร'), ('s1', 'pop_2', 0.3, 'ปรับช่วงนัดรับ', 'ปรับช่วง'), ('s1', 'ding_1', 0.3, 'เขียนว่าด่วน', 'ด่วน'), ('s1', 'pop_2', 0.3, 'ห้ามื้อ', '5มื้อ'), ('s1', 'pop_1', 0.3, 'เสียโอกาส'), ('s1', 'ding_2', 0.3, 'เร็วขึ้นเท่าไหร่', 'เท่าไหร่'), ('s2', 'pop_1', 0.3, 'สองมื้อ', 'สองมือ'), ('s2', 'pop_2', 0.3, '6ออเดอร์', 'หกออร์เดอร์', 'หกออเดอร์'), ('s2', 'ding_1', 0.3, '4ออเดอร์', 'สี่ออร์เดอร์'), ('s2', 'pop_2', 0.3, 'คนละออเดอร์', 'คนละออร์เดอร์'), ('s2', 'pop_1', 0.3, 'ไม่คิดเวลาของคนเดียวซ้ำ', 'คนเดียวซ้ำ'), ('s3', 'ding_2', 0.3, 'หกคนรอน้อยลง', 'ถ้าย้ายบัตร'), ('s3', 'pop_1', 0.3, 'สิบสองนาที', '12นาที'), ('s3', 'pop_2', 0.3, 'ห้ามื้อ', '5มื้อ'), ('s3', 'ding_1', 0.3, 'หกสิบนาที', '60นาที'), ('s3', 'pop_2', 0.3, 'คาดไว้'), ('s4', 'pop_1', 0.3, 'อีกทาง'), ('s4', 'ding_2', 0.3, 'สี่คนรอ', '4คนรอ'), ('s4', 'pop_1', 0.3, 'แปดนาที', '8นาที'), ('s4', 'pop_2', 0.3, 'สี่สิบนาที', '40นาที'), ('s4', 'ding_1', 0.3, 'สมมุติฐาน', 'สมมติฐาน'), ('s4', 'pop_2', 0.3, 'ใกล้เคียง'), ('s5', 'pop_1', 0.3, 'ต้นทุนของการเลื่อนงาน', 'ต้นทุน'), ('s5', 'ding_2', 0.3, 'เริ่มได้เมื่อไหร่', 'เริ่มได้'), ('s5', 'pop_1', 0.3, 'ย้ายบัตรทำได้ก่อนเปิด', 'ก่อนเปิด'), ('s5', 'pop_2', 0.3, 'เปลี่ยนนัดต้องคุยกับลูกค้า', 'คุยกับลูกค้า'), ('s5', 'ding_1', 0.3, 'ร้านจึงลองย้ายบัตรก่อน', 'ลองย้ายบัตร'), ('s5', 'pop_2', 0.3, 'วัดผลจริง', 'วัดผล'), ('s6', 'pop_1', 0.3, 'ทีมจดทั้งอาหารพร้อมกี่โมง', 'ทีมจด'), ('s6', 'ding_2', 0.3, 'บัตรใบแรกเข้ารางใหม่', 'ใบแรก'), ('s6', 'pop_1', 0.3, 'สองคนหันมาเห็นพร้อมกัน', 'หันมาเห็น'), ('s6', 'pop_2', 0.3, 'เห็นแล้ว'), ('s6', 'ding_1', 0.3, 'มีคนรับไป', 'จะมีคนรับ'), ('s6', 'pop_1', 0.3, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
