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
CUES = [('s1', 'pop_1', 0.3, '11โมง50', 'สิบเอ็ดโมงห้าสิบ'), ('s1', 'pop_2', 0.3, 'กล่องครบ10', 'กล่องครบ'), ('s1', 'ding_1', 0.3, 'คนรับไม่มา'), ('s1', 'pop_2', 0.3, 'ใครจะเฝ้ากล่อง'), ('s1', 'pop_1', 0.3, 'คืนก่อนตอบลูกค้า'), ('s1', 'ding_2', 0.3, 'ทีมซ้อมทั้งวัน', 'ซ้อมทั้งวัน'), ('s1', 'pop_1', 0.3, 'คิวบางกับคิวแน่น', 'คิวบาง'), ('s1', 'pop_2', 0.3, 'คนรับตรงนัด', 'ตรงนัด'), ('s2', 'ding_1', 0.3, 'คนรับมาตรงนัด', 'มาตรงนัด'), ('s2', 'pop_2', 0.3, 'ตรวจกล่องให้'), ('s2', 'pop_1', 0.3, 'เมื่อคิวแน่น', 'คิวแน่น'), ('s2', 'ding_2', 0.3, 'อยู่กับลูกค้าในร้าน', 'ลูกค้าในร้าน'), ('s2', 'pop_1', 0.3, 'จุดรับด้านข้าง', 'ด้านข้าง'), ('s2', 'pop_2', 0.3, 'ไม่ดึงมือเสิร์ฟ', 'ดึงมือเสิร์ฟ'), ('s3', 'ding_1', 0.3, 'คนรับยังไม่มา', 'ยังไม่มา'), ('s3', 'pop_2', 0.3, 'โทรหาผู้ประสานงาน', 'ผู้ประสานงาน'), ('s3', 'pop_1', 0.3, 'ถามเวลาและคนมารับแทน', 'คนมารับแทน'), ('s3', 'ding_2', 0.3, 'ถ้าคิวแน่นด้วย', 'คิวแน่นด้วย'), ('s3', 'pop_1', 0.3, 'คนเสิร์ฟยังดูหน้าร้าน', 'ยังดูหน้าร้าน'), ('s3', 'pop_2', 0.3, 'ตามเรื่องกล่องต่อ', 'เรื่องกล่อง'), ('s4', 'ding_1', 0.3, 'เปลี่ยนเป็นรับทั้งหมด', 'รับทั้งหมด'), ('s4', 'pop_2', 0.3, 'เที่ยง20', 'เที่ยงยี่สิบ'), ('s4', 'pop_1', 0.3, 'เดินอีก10นาที', 'อีก10นาที'), ('s4', 'ding_2', 0.3, 'ถึงเที่ยงครึ่ง'), ('s4', 'pop_1', 0.3, 'ไม่ทันเวลาที่ลูกค้าขอ', 'ไม่ทัน'), ('s4', 'pop_2', 0.3, 'คุยคนรับแทนหรือเวลาใหม่', 'คนรับแทน'), ('s4', 'ding_1', 0.3, 'แจ้งทันที'), ('s4', 'pop_2', 0.3, 'รอบสุดท้ายเสี่ยงสาย', 'เสี่ยงสาย'), ('s5', 'pop_1', 0.3, 'เจ้าของจึงตอบ', 'จึงตอบ'), ('s5', 'ding_2', 0.3, 'รับ20ชุด', 'ยี่สิบชุด'), ('s5', 'pop_1', 0.3, 'แบ่งรอบละ10', 'รอบละ10'), ('s5', 'pop_2', 0.3, 'ออกจากร้าน11โมง50', 'ออกจากร้าน'), ('s5', 'ding_1', 0.3, 'เที่ยง15', 'กับเที่ยง'), ('s5', 'pop_2', 0.3, 'ยืนยันยอดก่อน', 'ก่อน4โมงเย็น'), ('s5', 'pop_1', 0.3, 'ถ้าคนรับติด', 'คนรับติด'), ('s5', 'ding_2', 0.3, 'คุยโดยตรง'), ('s6', 'pop_1', 0.3, 'สีนาริโอแพลนนิ่ง', 'ซีนาริโอแพลนนิ่ง', 'แพลนนิ่ง'), ('s6', 'pop_2', 0.3, 'ไม่ต้องเดา'), ('s6', 'ding_1', 0.3, 'เตรียมให้คนหน้างาน', 'คนน่างาน', 'รู้ว่าจะทำอะไร'), ('s6', 'pop_2', 0.3, 'วันจริงต้องจด', 'วันจริง'), ('s6', 'pop_1', 0.3, 'เวลาส่งมอบ'), ('s6', 'ding_2', 0.3, 'สิ่งที่คนรับบอก', 'คนรับบอก'), ('s6', 'pop_1', 0.3, 'ตอนหน้า'), ('s6', 'pop_2', 0.3, 'มาฟังให้ครบ'), ('s6', 'pop_1', 0.3, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
