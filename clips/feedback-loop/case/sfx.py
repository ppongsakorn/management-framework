#!/usr/bin/env python3
"""Sound effects for the feedback loop clip, placed on the same words as the cues in scenes.js.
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
CUES = [('hook', 'pop_2', 0.3, 'อร่อยครับ'), ('hook', 'ding_1', 0.3, 'ขอบคุณมาก'), ('hook', 'pop_1', 0.3, 'ศุกร์หน้า'), ('hook', 'pop_2', 0.3, 'ยี่สิบกล่อง', 'ยี่สิบ'), ('hook', 'bonk_1', 0.4, 'เดี๋ยวก่อน'), ('hook', 'bonk_2', 0.35, 'คนที่พิมพ์', 'ลงมารับ'),
 ('card', 'pop_1', 0.3, 'สิบเอ็ดโมงห้าสิบ'), ('card', 'pop_2', 0.3, 'เที่ยงสิบสี่'), ('card', 'pop_1', 0.3, 'ชุดสุดท้ายขึ้นถึงห้อง', 'ถึงห้องทันไหม'), ('card', 'ding_1', 0.3, 'เที่ยงยี่สิบสี่'), ('card', 'bonk_1', 0.4, 'อะไรทำให้พี่', 'วิ่งลงมา'),
 ('walk', 'pop_2', 0.3, 'ผมลงไปรับรอบสอง', 'ลงไปรับ'), ('walk', 'pop_1', 0.3, 'ตอนลงลิฟต์', 'ลงลิฟต์'), ('walk', 'ding_1', 0.3, 'ชื่อคนรับอยู่ในแชตหนึ่ง', 'แชตหนึ่ง'), ('walk', 'bonk_2', 0.35, 'เวลานัดอยู่อีกแชตหนึ่ง', 'อีกแชต'), ('walk', 'pop_1', 0.3, 'นับกล่อง'),
 ('msg', 'pop_2', 0.3, 'ลองพิมพ์ข้อความใหม่', 'ข้อความใหม่'), ('msg', 'ding_1', 0.3, 'ปักหมุด'), ('msg', 'pop_1', 0.3, 'แบบนี้ผมส่งต่อ', 'ส่งต่อให้น้อง'), ('msg', 'pop_2', 0.3, 'จดข้างบัตร', 'หัวหน้าร้านจด'), ('msg', 'bonk_2', 0.4, 'เปิดดูจากข้อความนี้', 'ได้เลยไหม'),
 ('book', 'pop_2', 0.3, 'วางบิลกล่อง', 'บิลกล่อง'), ('book', 'pop_1', 0.3, 'ต้นทุนวัตถุดิบ'), ('book', 'pop_1', 0.3, 'ค่ากล่อง'), ('book', 'pop_1', 0.3, 'ค่าแรงเพิ่ม', 'ค่าแรง'), ('book', 'pop_2', 0.3, 'สะดวกจองไหม', 'ศุกร์หน้า ยี่สิบชุด'), ('book', 'ding_2', 0.3, 'จองครับ'), ('book', 'tada_1', 0.4, 'เขียนยี่สิบ', 'ช่องศุกร์หน้า'),
 ('close', 'pop_2', 0.3, 'พลิกบัตรใหม่', 'พลิกบัตร'), ('close', 'pop_1', 0.3, 'คนรับต้องโทรถามซ้ำไหม', 'โทรถามซ้ำ'), ('close', 'pop_1', 0.3, 'ชุดสุดท้ายถึงห้องกี่โมง', 'ถึงห้องกี่โมง'), ('close', 'tada_1', 0.4, 'วงจรป้อนกลับ'), ('close', 'pop_1', 0.3, 'ดูวิธี'), ('close', 'tada_2', 0.45, 'เข็มทิศ'), ('close', 'bonk_1', 0.4, 'โทรศัพท์เจ้าของ', 'สว่างขึ้นอีกครั้ง'), ('close', 'pop_2', 0.3, 'ศุกร์หน้า ถ้าอยากเห็น', 'อยากเห็นคนเดิน'), ('close', 'ding_2', 0.3, 'มาเที่ยงตรง'), ('close', 'pop_1', 0.3, 'เขามองตาราง', 'ตารางนัดรับ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
