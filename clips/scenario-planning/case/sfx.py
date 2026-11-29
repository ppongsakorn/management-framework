#!/usr/bin/env python3
"""Sound effects for the scenario-planning clip, placed on the same words as the cues in scenes.js.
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
CUES = [('where', 'tada_1', 0.3, '11โมง50', 'สิบเอ็ดโมงห้าสิบ'), ('where', 'bonk_2', 0.4, 'คนรับยังไม่มา'), ('where', 'ding_1', 0.3, 'ใครจะอยู่เฝ้ากล่อง', 'เฝ้ากล่อง'), ('where', 'pop_2', 0.3, 'เลื่อนเก้าอี้ว่าง', 'เก้าอี้ว่าง'), ('where', 'pop_1', 0.3, 'ลองเล่นเหตุการณ์'), ('where', 'pop_2', 0.3, 'ยืนตรงจุดรับของ', 'จุดรับของ'), ('where', 'pop_1', 0.3, 'ยืนตรงคิวหน้าร้าน', 'คิวหน้าร้าน'), ('axes', 'pop_2', 0.3, 'จะให้ผมเดา', 'เดาว่าศุกร์นี้'), ('axes', 'pop_1', 0.3, 'หยิบบัตรสองใบ', 'บัตรสองใบ'), ('axes', 'ding_1', 0.3, 'คิวหน้าร้านยังเดินได้', 'คิวหน้าร้าน'), ('axes', 'ding_2', 0.3, 'มาตามนัด'), ('axes', 'bonk_1', 0.35, 'ยังไม่เห็นตัว', 'ถึงเวลาแล้ว'), ('axes', 'pop_2', 0.3, 'แยกบัตรออฟฟิศ', 'บัตรออฟฟิศ'), ('axes', 'pop_1', 0.3, 'ผู้ประสานงานของออฟฟิศ', 'ผู้ประสานงาน'), ('ontime', 'pop_2', 0.3, 'เดินเข้ามา'), ('ontime', 'pop_1', 0.3, 'ชี้จุดรับข้างโต๊ะ', 'จุดรับข้างโต๊ะ'), ('ontime', 'ding_1', 0.3, 'ถ้าหน้าร้านยังว่าง', 'หน้าร้านยังว่าง'), ('ontime', 'pop_2', 0.3, 'ยกบัตรพร้อมเสิร์ฟขึ้นสองใบ', 'บัตรพร้อมเสิร์ฟ'), ('ontime', 'ding_2', 0.3, 'มีคนรอจานอยู่', 'คนรอจาน'), ('ontime', 'pop_1', 0.3, 'ส่งจานตามเดิม', 'ตามเดิม'), ('ontime', 'pop_2', 0.3, 'ขยับไปจุดนัดด้านข้าง', 'จุดนัดด้านข้าง'), ('late', 'bonk_1', 0.35, 'ลองใหม่'), ('late', 'pop_2', 0.3, 'เลย11โมง50', 'พอเลย', 'เลยสิบเอ็ดโมงห้าสิบ', 'เลยสิบเอ็ดโมง'), ('late', 'ding_1', 0.3, 'โทรหาผู้ประสานงาน', 'ผู้ประสานงาน'), ('late', 'pop_1', 0.3, 'ถ้าคิวยังบาง', 'คิวยังบาง'), ('late', 'pop_2', 0.3, 'ถ้าคิวแน่นด้วย', 'คิวแน่น'), ('late', 'pop_1', 0.3, 'ให้คนเสิร์ฟอยู่กับลูกค้า', 'อยู่กับลูกค้า'), ('late', 'bonk_2', 0.4, 'เสี่ยงออกหลังเที่ยง15', 'เสี่ยงออกหลังเที่ยงสิบห้า', 'เที่ยงสิบห้า'), ('test', 'pop_2', 0.3, 'ปิดตาราง', 'เอามือปิด'), ('test', 'bonk_1', 0.35, 'สมมติผมไม่อยู่', 'ไม่อยู่'), ('test', 'pop_1', 0.3, 'ทั้ง20ชุด', 'ทั้งยี่สิบชุดทีเดียว', 'ยี่สิบชุด'), ('test', 'ding_1', 0.3, 'เผื่อ10นาที', 'เผื่อสิบนาที'), ('test', 'ding_2', 0.3, 'เที่ยงครึ่งพอดี', 'เที่ยงครึ่ง'), ('test', 'pop_2', 0.3, 'โทรหาคนประสานงาน', 'คนประสานงาน'), ('test', 'pop_1', 0.3, 'เลือกคนมารับทันรอบเดิม', 'ทันรอบเดิม'), ('answer', 'pop_2', 0.3, 'เจ้าของโทรกลับ', 'โทรกลับ'), ('answer', 'ding_1', 0.3, 'แบ่ง2รอบ', 'แบ่งสองรอบ'), ('answer', 'pop_1', 0.3, 'ยืนยันยอดสุดท้าย'), ('answer', 'pop_2', 0.3, 'ปลายสายตอบ'), ('answer', 'pop_1', 0.3, 'จดข้อตกลง'), ('answer', 'pop_1', 0.3, 'เข็มทิศ'), ('answer', 'ding_2', 0.3, 'ถ้าพรุ่งนี้ต่างจากวันที่ซ้อม', 'ต่างจากวันที่ซ้อม'), ('answer', 'tada_1', 0.4, 'จะจดทั้งเวลาส่งมอบจริง', 'เวลาส่งมอบจริง')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
