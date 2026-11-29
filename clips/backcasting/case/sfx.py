#!/usr/bin/env python3
"""Sound effects for the backcasting clip, placed on the same words as the cues in scenes.js.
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
CUES = [('news', 'tada_1', 0.3, 'ประชุมเที่ยงครึ่ง', 'เที่ยงครึ่ง'), ('news', 'pop_1', 0.3, 'หยิบปากกา', 'ปากกา'), ('news', 'bonk_2', 0.4, 'แล้วหยุด', 'หยุด'), ('news', 'ding_1', 0.3, 'เดี๋ยวนะ'), ('news', 'pop_2', 0.3, 'กล่องสุดท้าย'), ('ask', 'pop_2', 0.3, 'อยากให้ครบที่ห้อง', 'อยากให้ครบ'), ('ask', 'ding_1', 0.3, 'เที่ยง25', 'เที่ยงยี่สิบห้า', 'ยี่สิบห้า'), ('ask', 'ding_2', 0.3, 'ขึ้นลิฟต์', 'ลิฟต์'), ('ask', 'pop_1', 0.3, 'ไว้10', 'เผื่อไว้สิบนาที', 'สิบนาที'), ('ask', 'pop_2', 0.3, 'จดไว้ข้างกัน', 'จดไว้'), ('ask', 'tada_1', 0.4, 'เที่ยง15', 'ภายในเที่ยงสิบห้า', 'เที่ยงสิบห้า'), ('gap', 'pop_2', 0.3, '11โมง50', 'สิบเอ็ดโมงห้าสิบ'), ('gap', 'pop_1', 0.3, 'รอบ2เข', 'รอบสองเขาวง', 'รอบสอง'), ('gap', 'ding_1', 0.3, 'เริ่มตรวจกล่องสุดท้าย', 'ตรวจกล่องสุดท้าย'), ('gap', 'bonk_1', 0.4, 'สายหน้า', 'ส่ายหน้า'), ('gap', 'bonk_2', 0.4, 'ยังไม่เคยจับเวลา', 'ไม่เคยจับเวลา'), ('drill', 'pop_2', 0.3, 'เรียงกล่องเปล่า', 'กล่องเปล่า'), ('drill', 'pop_1', 0.3, 'นับซ้ำ'), ('drill', 'ding_1', 0.3, 'ได้4นาที', 'สี่นาที'), ('drill', 'ding_2', 0.3, 'รอบ25นาที', 'ห้านาที'), ('drill', 'bonk_1', 0.4, 'นาฬิกาเรายังเริ่มไม่ได้', 'นาฬิกา'), ('trace', 'pop_2', 0.3, 'เอา5นาที', 'เอาห้านาที', 'ห้านาที'), ('trace', 'pop_1', 0.3, 'อีก2นาที', 'เผื่ออีกสองนาที', 'สองนาที'), ('trace', 'ding_1', 0.3, 'เที่ยง8', 'ก่อนเที่ยงแปด', 'เที่ยงแปด'), ('trace', 'ding_2', 0.3, 'ส่วนรอบแรก', 'รอบแรก'), ('trace', 'pop_1', 0.3, 'เปิดตารางวันศุกร์', 'ตารางวันศุกร์'), ('trace', 'pop_2', 0.3, 'ขีดชื่อ'), ('call', 'pop_2', 0.3, 'เจ้าของเขียนเพิ่ม', 'เขียนเพิ่ม'), ('call', 'bonk_1', 0.4, 'พร้อมเมื่อไ', 'ใครต้องพร้อมเมื่อไร'), ('call', 'pop_1', 0.3, 'เข็มทิศ'), ('call', 'ding_1', 0.3, 'ลองเริ่มจากภาพ', 'เริ่มจากภาพ'), ('call', 'pop_2', 0.3, 'เดินย้อนกลับ', 'ย้อนกลับ'), ('call', 'ding_2', 0.3, 'แตะช่อง'), ('call', 'bonk_2', 0.4, 'คนรับยังไม่มา')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
