#!/usr/bin/env python3
"""Sound effects for the goodharts-law clip, placed on the same words as the cues in scenes.js.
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
CUES = [('hook', 'bonk_1', 0.4, 'แปดนาที'), ('hook', 'bonk_2', 0.4, 'สิบห้า'), ('hook', 'pop_2', 0.3, 'ใบบันทึก'), ('hook', 'ding_1', 0.3, 'เที่ยงสิบห้า'), ('hook', 'ding_1', 0.3, 'เที่ยงเจ็ด'), ('hook', 'ding_1', 0.3, 'เที่ยงตรง'), ('hook', 'drop_2', 0.45, 'เจ็ดนาทีหายไป', 'เจ็ดนาที'), ('screen', 'pop_2', 0.3, 'แปดนาทีบนจอ'), ('screen', 'pop_1', 0.3, 'เจ็ดนาที'), ('screen', 'pop_1', 0.3, 'สวยที่สุด', 'ทำเวลาบนจอ'), ('screen', 'ding_1', 0.3, 'ตอนครัวพร้อม', 'ครัวพร้อม'), ('screen', 'bonk_2', 0.4, 'กดเร็วกว่านั้น', 'เวลาก็เดิน'), ('law', 'pop_1', 0.3, 'กดช้าลง'), ('law', 'pop_2', 0.3, 'โต๊ะหก'), ('law', 'ding_2', 0.3, 'นาฬิกาที่ผูก', 'เปลี่ยนวิธี'), ('law', 'tada_1', 0.4, 'กู๊ดฮาร์ตส์', 'ลอว์'), ('law', 'pop_1', 0.3, 'พยายามทำตัวเลข', 'สวยที่สุด'), ('law', 'bonk_2', 0.4, 'เลิกบอก'), ('both', 'pop_1', 0.3, 'เก็บเวลาบนจอ'), ('both', 'pop_1', 0.3, 'อีกช่อง', 'วางอีกช่อง'), ('both', 'pop_2', 0.3, 'ลดลง'), ('both', 'pop_1', 0.3, 'ย้ายไปอยู่ช่วงไหน', 'ช่วงไหน'), ('both', 'ding_1', 0.3, 'เจ็ดนาทีก่อนรับ', 'ก่อนรับ'), ('both', 'ding_1', 0.3, 'แปดนาทีหลังรับ', 'หลังรับ'), ('both', 'tada_1', 0.35, 'เท่ากับสิบห้า', 'สิบห้า'), ('sample', 'pop_2', 0.3, 'สุ่มดู', 'สิบใบ'), ('sample', 'pop_1', 0.3, 'ทั้งสองวัน'), ('sample', 'ding_1', 0.3, 'ตัวเลขบนจอดูดี', 'ดูดี'), ('sample', 'pop_2', 0.3, 'ทันพัก', 'ได้กินทัน'), ('sample', 'bonk_1', 0.4, 'นาฬิกาไม่รู้'), ('sample', 'bonk_2', 0.4, 'ไม่มีเวลานั่งกิน', 'แทบไม่มี'), ('close', 'bonk_2', 0.4, 'ป้ายแข่ง', 'เอาป้าย'), ('close', 'pop_1', 0.3, 'บนกระดาน', 'ตัวเลขอยู่'), ('close', 'tada_1', 0.35, 'คำถามแรก'), ('close', 'pop_2', 0.3, 'บัตรสิบใบ'), ('close', 'pop_1', 0.3, 'ลิ้นชัก'), ('close', 'pop_1', 0.3, 'ดูวิธี'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
