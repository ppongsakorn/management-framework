#!/usr/bin/env python3
"""Sound effects for the reversible-vs-irreversible (episode 19) clip, placed on the same words as the cues in scenes.js.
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
    print('NOT HEARD', sid, alts); return s['voice']['at'] + 0.5            # word not heard: fall back to just after the voice starts
st = lambda sid: S[sid]['start']
fx = []
add = lambda k, t, g: fx.append((k, t, g))
for sid in S: add('drop_1', st(sid) + .12, .22) if sid not in ('hook',) else None
CUES = [('hook', 'pop_2', 0.3, 'ลองแบ่งรอบ'), ('hook', 'pop_1', 0.3, 'แล้วเตาที่ซื้อไปแล้ว'), ('hook', 'bonk_2', 0.4, 'คิวชนกันอีกจริง'), ('hook', 'pop_1', 0.3, 'ติดหน้าเตา'), ('hook', 'pop_1', 0.3, 'จุดจ่ายเงิน'), ('hook', 'pop_1', 0.3, 'จุดส่งของ'), ('swap', 'bonk_1', 0.35, 'ถ้าแบ่งรอบแล้วไม่สะดวก'), ('swap', 'pop_2', 0.3, 'ร้านหยุดเปิดรอบใหม่'), ('swap', 'ding_1', 0.3, 'แล้วกลับวิธีเดิมได้'), ('swap', 'pop_1', 0.3, 'แต่นัดที่รับไว้'), ('swap', 'ding_2', 0.3, 'ต้องรักษาไว้ก่อน'), ('swap', 'bonk_2', 0.4, 'ไม่ได้แปลว่าไม่มีใครได้รับผลกระทบ'), ('stove', 'bonk_1', 0.35, 'ถ้าซื้อเตาผิด'), ('stove', 'pop_2', 0.3, 'ต้องย้ายของ'), ('stove', 'pop_1', 0.3, 'ติดตั้ง'), ('stove', 'pop_2', 0.3, 'แล้วอาจมีค่าขน'), ('stove', 'pop_1', 0.3, 'กับค่าติดตั้ง'), ('stove', 'bonk_2', 0.4, 'ที่จ่ายไปแล้ว'), ('stove', 'pop_2', 0.3, 'เจ้าของยังไม่ตัดเรื่องเตาออก'), ('stove', 'pop_1', 0.3, 'แค่ขอหลักฐาน'), ('stove', 'ding_1', 0.3, 'เตาทำงานเต็มจริงไหม'), ('sort', 'pop_2', 0.3, 'ลองถามว่า'), ('sort', 'pop_1', 0.3, 'กลับได้เร็วแค่ไหน'), ('sort', 'pop_2', 0.3, 'ใครต้องจ่ายอะไร'), ('sort', 'ding_1', 0.3, 'เรื่องที่ลองวงเล็กได้'), ('sort', 'pop_1', 0.3, 'ให้คนใกล้งานลงมือ'), ('sort', 'bonk_1', 0.35, 'ส่วนเรื่องถอยยาก'), ('sort', 'pop_2', 0.3, 'เก็บหลักฐานเพิ่ม'), ('trial', 'pop_2', 0.3, 'ร้านลองสองรอบรับ'), ('trial', 'ding_1', 0.3, 'กับคนสมัครใจ'), ('trial', 'pop_1', 0.3, 'มื้อเที่ยงสองวัน'), ('trial', 'pop_2', 0.3, 'แล้วนัดดูผล'), ('trial', 'pop_1', 0.3, 'เก็บเป้าเดิม'), ('trial', 'pop_2', 0.3, 'ตั้งแต่เข้าคิวจนได้อาหาร'), ('trial', 'bonk_1', 0.35, 'ถ้ารอเกินเป้า'), ('trial', 'bonk_2', 0.4, 'หยุดเพิ่มยอดรอบที่เต็ม'), ('close', 'pop_1', 0.3, 'เจ้าของชี้จอ'), ('close', 'bonk_1', 0.35, 'หัวหน้าร้านถาม'), ('close', 'pop_2', 0.3, 'ถ้าลูกค้ายืนรอก่อนกดรับ'), ('close', 'bonk_2', 0.4, 'นาทีนั้นไปไหน'), ('close', 'ding_2', 0.3, 'ทดลองได้แล้ว'), ('close', 'pop_1', 0.3, 'ต้องวัดให้เห็นเวลาจริง'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
