#!/usr/bin/env python3
"""Sound effects for the value-stream-mapping clip, placed on the same words as the cues in scenes.js.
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
CUES = [('hook', 'pop_2', 0.3, 'พลิกบัตร'), ('hook', 'bonk_1', 0.4, 'เจ็ดนาที'), ('hook', 'bonk_2', 0.4, 'แปดนาที', 'อีกแปด'), ('hook', 'pop_1', 0.3, 'ใครทำอะไร', 'ตรงไหน'), ('hook', 'drop_2', 0.45, 'ไม่มีใครรู้', 'ยังไม่มีใคร'), ('map', 'pop_2', 0.3, 'ห้าจุด'), ('map', 'pop_1', 0.3, 'เข้าคิว'), ('map', 'pop_1', 0.3, 'รับออเดอร์'), ('map', 'pop_1', 0.3, 'เริ่มทำ'), ('map', 'pop_1', 0.3, 'อาหารพร้อม'), ('map', 'pop_1', 0.3, 'ส่งถึงลูกค้า'), ('map', 'ding_1', 0.3, 'สองช่อง'), ('map', 'tada_1', 0.35, 'รวมกัน'), ('name', 'tada_1', 0.4, 'แวลู', 'สตรีม'), ('name', 'pop_2', 0.3, 'เส้นเดียว', 'แผนผัง'), ('name', 'pop_1', 0.3, 'ใต้ทุกขั้น', 'แยกเวลา'), ('name', 'bonk_2', 0.4, 'ครัวช้า'), ('name', 'bonk_2', 0.4, 'หน้าร้านช้า'), ('name', 'ding_1', 0.3, 'ไม่ต้องเดา', 'เดาจาก'), ('data', 'pop_2', 0.3, 'หกออเดอร์', 'มื้อเที่ยง'), ('data', 'pop_1', 0.3, 'รอก่อนรับ'), ('data', 'pop_1', 0.3, 'หนึ่งนาที'), ('data', 'ding_1', 0.3, 'ทำจริงหกนาที', 'ทำจริง'), ('data', 'bonk_1', 0.4, 'อีกสี่นาที', 'พร้อมแล้ว'), ('data', 'pop_2', 0.3, 'สิบห้านาที', 'รวม'), ('data', 'bonk_2', 0.4, 'หกนาทีเอง', 'มีแค่'), ('find', 'pop_2', 0.3, 'ชี้ช่วงสุดท้าย', 'ชี้'), ('find', 'pop_1', 0.3, 'รับลูกค้าที่จองไว้', 'จองไว้'), ('find', 'bonk_1', 0.4, 'ไม่ได้ช้าที่เตา', 'ช้าที่เตา'), ('find', 'pop_1', 0.3, 'จุดส่ง'), ('find', 'ding_1', 0.3, 'ยังไม่รีบสรุป', 'ไม่รีบ'), ('find', 'pop_2', 0.3, 'หกออเดอร์'), ('find', 'pop_1', 0.3, 'เทียบกับบัตร', 'บัตรใบอื่น'), ('close', 'pop_1', 0.3, 'สองทาง'), ('close', 'pop_1', 0.3, 'ปรับจุดส่งอาหาร', 'จุดส่ง'), ('close', 'pop_1', 0.3, 'ปรับช่วงนัดรับ', 'ช่วงนัดรับ'), ('close', 'ding_1', 0.3, 'ยังไม่หยิบ'), ('close', 'bonk_1', 0.4, 'อีกหลายมื้อ', 'รอเพิ่มเท่าไหร่'), ('close', 'drop_2', 0.45, 'ดูวิธี'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
