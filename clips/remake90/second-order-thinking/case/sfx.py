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
CUES = [('s1', 'pop_1', 0.3, '20ชุด', 'ยี่สิบชุด'), ('s1', 'pop_2', 0.3, 'ได้ครับ', 'ได้ครั'), ('s1', 'ding_1', 0.3, 'เจ้าของหยุดก่อนส่ง', 'หยุดก่อนส่ง'), ('s1', 'pop_2', 0.3, 'วางบัตรพร้อมเสิร์ฟ', 'บัตรพร้อมเสิร์ฟ'), ('s1', 'pop_1', 0.3, 'พร้อมคิวเที่ยง', 'คิวเที่ยง'), ('s1', 'ding_2', 0.3, 'ใครจะยกจานนี้', 'ใครจะยก'), ('s2', 'pop_1', 0.3, 'ลองนับกล่อง', 'นับกล่อง'), ('s2', 'pop_2', 0.3, 'นับถึง17', 'นับถึงสิบเจ็ด', 'ถึง17'), ('s2', 'ding_1', 0.3, 'ได้ยินครัวเรียก', 'ครัวเรียก'), ('s2', 'pop_2', 0.3, 'นับให้จบ'), ('s2', 'pop_1', 0.3, 'จานทำเสร็จแล้ว'), ('s2', 'ding_2', 0.3, 'นั่งรอ', 'ยังนั่งรอ'), ('s2', 'pop_1', 0.3, 'รีบกลับไปทำงาน', 'รีบกลับ'), ('s3', 'pop_2', 0.3, 'เมื่อกี้เราเห็นแค่ยอดขายเพิ่ม', 'ยอดขายเพิ่ม'), ('s3', 'ding_1', 0.3, 'มือที่หายไปจากจุดส่ง', 'หายไปจากจุดส่ง'), ('s3', 'pop_2', 0.3, 'ถ้าลูกค้ากินไม่ทัน', 'กินไม่ทัน'), ('s3', 'pop_1', 0.3, 'กล้าแวะมาไหม', 'แวะมา'), ('s3', 'ding_2', 0.3, 'ไม่ได้อยู่ในแชท', 'ไม่ได้อยู่'), ('s4', 'pop_1', 0.3, 'แบ่งรอบรับ', 'แบ่งรอบ'), ('s4', 'pop_2', 0.3, 'เหลือมือดูแลคนในร้าน', 'ดูแลคนในร้าน'), ('s4', 'ding_1', 0.3, 'เดินกลับมาอีกรอบ', 'อีกรอบ'), ('s4', 'pop_2', 0.3, 'สะดวกจริงไหม', 'สะดวกจริง'), ('s4', 'pop_1', 0.3, 'แก้ปัญหาที่ร้านแล้ว', 'แก้ปัญหา'), ('s4', 'ding_2', 0.3, 'ผลักงานไปให้คนถัดไป', 'คนถัดไป'), ('s5', 'pop_1', 0.3, 'เจ้าของโทรถาม', 'โทรถาม'), ('s5', 'pop_2', 0.3, 'ต้องรับพร้อมกันไหม', 'พร้อมกันไหม'), ('s5', 'ding_1', 0.3, 'ทยอยได้'), ('s5', 'pop_2', 0.3, 'เพื่อนช่วยถือรอบแรก', 'ช่วยถือรอบแรก'), ('s5', 'pop_1', 0.3, 'ขอแค่ชุดสุดท้าย'), ('s5', 'ding_2', 0.3, 'ถึงห้องก่อนประชุม', 'ห้องก่อนประชุม', 'ก่อนประชุม'), ('s5', 'pop_1', 0.3, 'เงื่อนไขที่ต้องจัดให้ได้', 'เงื่อนไข'), ('s6', 'pop_2', 0.3, 'การคิดถึงผลที่ตามมา', 'คิดถึงผลที่ตามมา'), ('s6', 'ding_1', 0.3, 'ไล่จากสิ่งที่จะทำ', 'ไล่จาก'), ('s6', 'pop_2', 0.3, 'งานของคนถัดไป', 'คนถัดไป'), ('s6', 'pop_1', 0.3, 'ลูกค้าจะเจออะไร', 'จะเจออะไร'), ('s6', 'ding_2', 0.3, 'เจ้าของจึงถามต่อ', 'ถามต่อ'), ('s6', 'pop_1', 0.3, 'ประชุมเริ่มกี่โมง', 'เริ่มกี่โมง'), ('s6', 'pop_2', 0.3, 'เราต้องพร้อมเมื่อไหร่', 'พร้อมเมื่อไหร่'), ('s6', 'pop_1', 0.3, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
