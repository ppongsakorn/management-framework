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
CUES = [('hook', 'pop_2', 0.3, 'อร่อยครับ'), ('hook', 'ding_1', 0.3, 'ขอบคุณมาก'), ('hook', 'pop_1', 0.3, 'เจ้าของจะจด', 'จะจด'), ('hook', 'bonk_2', 0.4, 'หัวหน้าร้านถาม'), ('hook', 'pop_2', 0.3, 'แล้วคนลงมารับกล่อง', 'ลงมารับกล่อง'), ('lift', 'pop_1', 0.3, 'คนรับเล่าว่า'), ('lift', 'bonk_1', 0.35, 'ผมยังต้องโทรถาม', 'โทรถามว่า'), ('lift', 'pop_2', 0.3, 'รับกี่กล่อง'), ('lift', 'pop_1', 0.3, 'ชื่ออยู่อีกแชท', 'ชื่ออยู่อีก'), ('lift', 'pop_2', 0.3, 'เวลาก็อยู่อีกแชท', 'เวลาก็อยู่'), ('lift', 'ding_2', 0.4, 'อาหารถึงห้องทัน', 'ถึงห้องทัน'), ('lift', 'reveal_1', 0.3, 'คนจัดประชุมต้องวิ่ง', 'ต้องวิ่งลงมา'), ('lift', 'pop_1', 0.3, 'รับแทน'), ('merge', 'pop_2', 0.3, 'จำนวน'), ('merge', 'pop_1', 0.3, 'และชื่อคนรับ', 'ชื่อคนรับ'), ('merge', 'ding_1', 0.3, 'ข้อความเดียว'), ('merge', 'ding_2', 0.35, 'ปักหมุด'), ('merge', 'pop_2', 0.3, 'เปิดเจอไหม', 'คนรับแทน'), ('pass', 'pop_2', 0.3, 'แบบนี้ผมส่งต่อ', 'ส่งต่อให้น้อง'), ('pass', 'ding_1', 0.3, 'น้องได้เลย', 'ได้เลยครับ'), ('pass', 'pop_1', 0.3, 'ทีมจดไว้ว่า', 'จดไว้ว่า'), ('pass', 'pop_2', 0.3, 'ยังต้องโทรถามซ้ำ', 'โทรถามซ้ำ'), ('pass', 'pop_1', 0.3, 'ชุดสุดท้ายถึงห้อง', 'ถึงห้องกี่โมง'), ('book', 'pop_1', 0.3, 'ตรวจต้นทุน'), ('book', 'pop_2', 0.3, 'เจ้าของจึงเสนอจอง', 'เสนอจอง'), ('book', 'ding_1', 0.3, 'ลูกค้ายืนยัน'), ('book', 'pop_1', 0.3, 'ส่งชื่อคนรับ', 'ชื่อคนรับ'), ('book', 'pop_2', 0.3, 'ฟังคนที่เจอปัญหา', 'ฟังคน'), ('book', 'pop_1', 0.3, 'ปรับวิธี'), ('book', 'pop_2', 0.3, 'กลับไปตรวจผล', 'ตรวจผล'), ('book', 'reveal_1', 0.3, 'วงจรป้อนกลับ', 'วงจร'), ('close', 'ding_1', 0.35, 'นายน่าโทรมา', 'นายหน้า', 'โทรมา'), ('close', 'pop_2', 0.3, 'มาดูทำเล', 'ทำเล'), ('close', 'pop_1', 0.3, 'ตอนเที่ยง', 'เที่ยงได้ไหม'), ('close', 'pop_2', 0.3, 'เที่ยง15', 'เที่ยงสิบห้า'), ('close', 'bonk_2', 0.4, 'เขาจะไปดูอะไร', 'ดูอะไร'), ('close', 'pop_1', 0.3, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
