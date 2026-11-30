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
CUES = [('s1', 'pop_1', 0.3, 'ประชุมเที่ยงครึ่ง'), ('s1', 'pop_2', 0.3, 'งั้นนัดรับเที่ยงครึ่ง', 'นัดรับเที่ยงครึ่ง'), ('s1', 'ding_1', 0.3, 'เดี๋ยว'), ('s1', 'pop_2', 0.3, 'เวลาเริ่มประชุม', 'เริ่มประชุม'), ('s1', 'pop_1', 0.3, 'กล่องสุดท้ายต้องถึงห้องก่อน', 'ต้องถึงห้องก่อน'), ('s1', 'ding_2', 0.3, 'ไม่ใช่เพิ่งออกจากร้าน', 'เพิ่งออกจากร้าน'), ('s2', 'pop_1', 0.3, 'ลูกค้าขอให้ครบที่ห้อง'), ('s2', 'pop_2', 0.3, 'เที่ยง25', '12.25'), ('s2', 'ding_1', 0.3, 'เผื่อเดินและขึ้นลิฟท์', 'เผื่อเดิน'), ('s2', 'pop_2', 0.3, '10นาที', 'สิบนาที'), ('s2', 'pop_1', 0.3, 'ชุดสุดท้ายจึงต้องออกจากร้าน', 'ต้องออกจากร้าน'), ('s2', 'ding_2', 0.3, 'เที่ยง15', '12.15'), ('s2', 'pop_1', 0.3, 'เริ่มจากปลายทาง'), ('s2', 'pop_2', 0.3, 'ค่อยเดินย้อนกลับ', 'เดินย้อนกลับ'), ('s3', 'ding_1', 0.3, 'แบ่ง2รอบ', 'แบ่งสองรอบ'), ('s3', 'pop_2', 0.3, 'รอบละ10', 'รอบละสิบ'), ('s3', 'pop_1', 0.3, '11โมง50', 'ชุดแรกออก'), ('s3', 'ding_2', 0.3, 'รอบ2เที่ยง15', 'เที่ยง15'), ('s3', 'pop_1', 0.3, 'ตรวจ10กล่อง', 'ตรวจสิบกล่อง'), ('s3', 'pop_2', 0.3, 'ยังไม่เคยวัด'), ('s3', 'ding_1', 0.3, 'ซ้อมก่อน'), ('s3', 'pop_2', 0.3, 'ไม่ใส่เวลาจากการเดา', 'จากการเดา'), ('s4', 'pop_1', 0.3, 'ซ้อมได้4กับ5นาที', 'ซ้อมได้'), ('s4', 'ding_2', 0.3, '4กับ', 'สี่'), ('s4', 'pop_1', 0.3, '5นาทีตอนของ', 'กับ5นาที'), ('s4', 'pop_2', 0.3, 'ตอนของวางครบแล้ว', 'ของวางครบแล้ว'), ('s4', 'ding_1', 0.3, 'เลือกใช้5นาที', 'ทีมเลือกใช้'), ('s4', 'pop_2', 0.3, 'เผื่อคนมาชนอีก2', 'เผื่อคนมาชน'), ('s4', 'pop_1', 0.3, 'รวม7นาที', 'รวม7'), ('s4', 'ding_2', 0.3, 'เวลาที่เผื่อเป็นข้อตกลง', 'เป็นข้อตกลง'), ('s4', 'pop_1', 0.3, 'ไม่ใช่ผลจับเวลา', 'ผลจับเวลา'), ('s5', 'pop_2', 0.3, 'รอบ2ต้องวางครบ', 'ต้องวางครบก่อนเที่ยง'), ('s5', 'ding_1', 0.3, 'รอบแรกก่อน11โมง43', 'รอบแรกก่อน'), ('s5', 'pop_2', 0.3, 'เช็คทั้งคนและที่วาง', 'ทั้งคนและที่วาง'), ('s5', 'pop_1', 0.3, 'ลงชื่อ'), ('s5', 'ding_2', 0.3, 'ใครจัดแต่ละรอบ', 'แต่ละรอบ'), ('s5', 'pop_1', 0.3, 'ยืนยันยอดก่อน', 'ก่อน4โมงเย็น'), ('s5', 'pop_2', 0.3, 'วันพฤหัส'), ('s6', 'ding_1', 0.3, 'Backcasting', 'แบ็กแคสติง'), ('s6', 'pop_2', 0.3, 'เริ่มจากภาพที่ลูกค้าต้องเห็น', 'ภาพที่ลูกค้าต้องเห็น'), ('s6', 'pop_1', 0.3, 'ไล่กลับมาหางานวันนี้', 'หางานวันนี้'), ('s6', 'ding_2', 0.3, 'แต่ถ้าถึง11โมง50', '11โมง50'), ('s6', 'pop_1', 0.3, 'กล่องครบ'), ('s6', 'pop_2', 0.3, 'คนรับยังไม่มา'), ('s6', 'ding_1', 0.3, 'ใครจะทำอะไร'), ('s6', 'pop_1', 0.3, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
