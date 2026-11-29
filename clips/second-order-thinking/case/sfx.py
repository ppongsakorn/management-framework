#!/usr/bin/env python3
"""Sound effects for the second-order-thinking clip, placed on the same words as the cues in scenes.js.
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
CUES = [('hook', 'tada_1', 0.3, 'ยี่สิบชุดเหรอ'), ('hook', 'bonk_2', 0.4, 'ชะงัก'), ('hook', 'pop_2', 0.3, 'บัตรพร้อมเสิร์ฟ', 'ดึงบัตร'), ('hook', 'ding_1', 0.3, 'ใครจะยกจานนี้', 'ใครจะยก'), ('solo', 'pop_2', 0.3, 'กล่องเปล่า'), ('solo', 'pop_1', 0.3, 'พร้อมกันหมด'), ('solo', 'bonk_1', 0.4, 'ครัวเรียกให้ยกจาน', 'ครัวเรียก'), ('solo', 'pop_1', 0.3, 'ยืนตรงจุดรับ'), ('solo', 'ding_1', 0.3, 'รางบัตร'), ('solo', 'bonk_2', 0.4, 'นับถึงสิบเจ็ด', 'สิบเจ็ด'), ('who', 'pop_2', 0.3, 'เลื่อนบัตร'), ('who', 'pop_1', 0.3, 'จานทำเสร็จแล้ว'), ('who', 'bonk_1', 0.4, 'นั่งรอ'), ('who', 'ding_1', 0.3, 'พรุ่งนี้เขาจะยัง', 'กล้าแวะ'), ('who', 'pop_1', 0.3, 'โอกาสขายเพิ่ม'), ('who', 'pop_2', 0.3, 'เก้าอี้ตัวนั้น', 'เก้าอี้'), ('who', 'bonk_2', 0.4, 'คนที่กินอยู่ในร้าน', 'กินอยู่ในร้าน'), ('trips', 'pop_2', 0.3, 'ทยอยให้เขารับ', 'ทยอย'), ('trips', 'pop_1', 0.3, 'แยกกล่อง'), ('trips', 'ding_1', 0.3, 'มือยกจานทัน', 'คนละช่วง'), ('trips', 'pop_1', 0.3, 'คนที่ออฟฟิศ'), ('trips', 'bonk_1', 0.4, 'อีกรอบ'), ('trips', 'bonk_2', 0.4, 'สะดวกจริงหรือเปล่า', 'สะดวกจริง'), ('ask', 'bonk_2', 0.35, 'ลบคำว่า', 'ได้ครับ'), ('ask', 'pop_1', 0.3, 'กดโทรออก'), ('ask', 'pop_2', 0.3, 'ขอถามก่อน'), ('ask', 'pop_1', 0.3, 'ออกจากร้านพร้อมกัน'), ('ask', 'ding_1', 0.3, 'ทยอยรับได้'), ('ask', 'pop_1', 0.3, 'เพื่อนที่ลงมา', 'ซื้อกาแฟ'), ('ask', 'ding_2', 0.3, 'ขออย่างเดียว'), ('ask', 'tada_1', 0.4, 'ถึงห้องประชุม'), ('close', 'tada_1', 0.4, 'การคิดถึงผลที่ตามมา', 'วิธีคิดแบบนี้'), ('close', 'pop_2', 0.3, 'ไล่จากสิ่งที่เราจะทำ', 'ไล่จาก'), ('close', 'ding_1', 0.3, 'งานประจำ'), ('close', 'pop_1', 0.3, 'สมุดหน้าว่าง'), ('close', 'bonk_1', 0.4, 'ประชุมเริ่มกี่โมง'), ('close', 'pop_1', 0.3, 'ดูวิธี'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
