#!/usr/bin/env python3
"""Sound effects for the reversible-vs-irreversible clip, placed on the same words as the cues in scenes.js.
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
CUES = [('hook', 'bonk_1', 0.4, 'เตาที่ซื้อแล้ว', 'ซื้อแล้วล่ะ'), ('hook', 'pop_1', 0.3, 'ลองแบ่งรอบ'), ('hook', 'pop_2', 0.3, 'ใบเสนอราคา'), ('hook', 'pop_2', 0.3, 'บัตรนัดรับ'), ('hook', 'bonk_2', 0.4, 'ชนกันอีกจริง', 'คิวมาชน'), ('hook', 'pop_1', 0.3, 'ตรงเตา'), ('hook', 'pop_1', 0.3, 'จ่ายเงิน'), ('hook', 'pop_1', 0.3, 'ส่งของ'), ('game', 'pop_1', 0.3, 'เกมสั้น'), ('game', 'bonk_2', 0.4, 'เดาผิด'), ('game', 'pop_1', 0.3, 'ปิดรอบ'), ('game', 'ding_1', 0.3, 'นัดไปแล้ว'), ('game', 'pop_2', 0.3, 'มื้อถัดไป'), ('cost', 'pop_2', 0.3, 'ใบเสนอราคา'), ('cost', 'pop_1', 0.3, 'เผื่อที่'), ('cost', 'pop_1', 0.3, 'ติดตั้ง'), ('cost', 'pop_1', 0.3, 'ยกกลับไปคืน', 'คืน'), ('cost', 'bonk_2', 0.4, 'ค่าขน'), ('cost', 'ding_1', 0.3, 'พยักหน้า'), ('cost', 'bonk_1', 0.4, 'ทำงานเต็ม', 'เตากำลัง'), ('rule', 'tada_1', 0.35, 'ย้อนกลับได้เร็วแค่ไหน', 'ถ้าเลือกผิด'), ('rule', 'pop_1', 0.3, 'ใครต้องจ่าย'), ('rule', 'ding_1', 0.3, 'ในวงเล็ก', 'ลองได้'), ('rule', 'pop_1', 0.3, 'คนใกล้งาน'), ('rule', 'bonk_2', 0.4, 'ถอยยาก'), ('rule', 'pop_2', 0.3, 'ขอหลักฐาน'), ('rule', 'ding_2', 0.3, 'จดทั้งเวลา'), ('trial', 'pop_1', 0.3, 'สองช่วง'), ('trial', 'pop_1', 0.3, 'สมัครใจ'), ('trial', 'pop_1', 0.3, 'สองวัน'), ('trial', 'ding_1', 0.3, 'หลังมื้อที่สอง'), ('trial', 'bonk_2', 0.4, 'เกินเป้า'), ('trial', 'pop_2', 0.3, 'หยุดเพิ่มยอด'), ('trial', 'ding_2', 0.3, 'รักษานัด'), ('trial', 'tada_1', 0.35, 'สิบนาที'), ('close', 'pop_1', 0.3, 'ชี้หน้าจอ'), ('close', 'pop_1', 0.3, 'โต๊ะหก'), ('close', 'pop_2', 0.3, 'ปุ่มรับออเดอร์'), ('close', 'bonk_1', 0.4, 'นาทีนั้นไปอยู่ไหน', 'ไปอยู่ไหน'), ('close', 'tada_1', 0.35, 'สองแบบพร้อมกัน', 'จับเวลา'), ('close', 'pop_1', 0.3, 'ดูวิธี'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
