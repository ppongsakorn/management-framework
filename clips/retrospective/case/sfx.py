#!/usr/bin/env python3
"""Sound effects for the retrospective clip, placed on the same words as the cues in scenes.js.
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
CUES = [('hook', 'pop_2', 0.3, 'เห็นบัตรเร็วขึ้น', 'เห็นบัตร'), ('hook', 'pop_1', 0.3, 'ตำแหน่งใหม่'), ('hook', 'ding_1', 0.3, 'เห็นง่ายขึ้นจริง'), ('hook', 'pop_1', 0.3, 'ลูกค้าได้กินเร็ว'), ('hook', 'bonk_2', 0.4, 'สองเรื่อง'), ('silent', 'pop_1', 0.3, 'คนครัวกับคนเสิร์ฟ', 'เรียกคนครัว'), ('silent', 'pop_2', 0.3, 'สามหัวข้อ'), ('silent', 'pop_1', 0.3, 'อะไรดีขึ้น'), ('silent', 'pop_1', 0.3, 'อะไรยังติด'), ('silent', 'pop_1', 0.3, 'ยังไม่รู้'), ('silent', 'bonk_2', 0.4, 'เงียบ ๆ'), ('silent', 'pop_2', 0.3, 'ผลัดกันอ่าน'), ('share', 'pop_2', 0.3, 'คนครัวเขียน'), ('share', 'ding_1', 0.3, 'ไม่ต้องตะโกน', 'ตะโกน'), ('share', 'pop_2', 0.3, 'คนเสิร์ฟเขียน'), ('share', 'bonk_1', 0.4, 'พร้อมกันสองคน', 'สองคน'), ('share', 'pop_1', 0.3, 'คิดว่าอีกคนรับ', 'อีกคนรับ'), ('share', 'pop_1', 0.3, 'ครู่หนึ่ง'), ('share', 'pop_2', 0.3, 'ยังไม่รู้'), ('share', 'bonk_2', 0.4, 'กินเร็วขึ้นจริงไหม', 'เร็วขึ้นจริง'), ('share', 'ding_2', 0.3, 'กระดานเดียวกัน'), ('share', 'pop_1', 0.3, 'ไม่เถียง'), ('name', 'tada_1', 0.4, 'เรโทร', 'สเปกทีฟ'), ('name', 'pop_2', 0.3, 'เล่าสิ่งที่เห็น'), ('name', 'ding_1', 0.3, 'เรื่องเดียว'), ('name', 'pop_1', 0.3, 'ทุกอย่างพร้อมกัน', 'ไม่ใช่แก้'), ('name', 'pop_1', 0.3, 'หลายเรื่อง'), ('name', 'bonk_2', 0.4, 'ไม่รู้ว่าอะไรช่วย', 'อะไรช่วย'), ('pick', 'ding_1', 0.3, 'เรื่องเดียว'), ('pick', 'pop_2', 0.3, 'พลิกบัตรเอง'), ('pick', 'pop_1', 0.3, 'ใครก็ได้'), ('pick', 'pop_2', 0.3, 'รับหน้าที่'), ('pick', 'pop_1', 0.3, 'มื้อเที่ยงถัดไป', 'ถัดไป'), ('pick', 'ding_2', 0.3, 'นัดคุย'), ('pick', 'bonk_1', 0.4, 'ยังไม่มีผล'), ('pick', 'bonk_2', 0.4, 'พูดไม่ได้'), ('pick', 'pop_1', 0.3, 'ยังไม่มีใครพลิกบัตร', 'ไม่มีใครพลิก'), ('pick', 'ding_1', 0.3, 'ติดตรงไหน'), ('close', 'pop_1', 0.3, 'ยกโทรศัพท์'), ('close', 'pop_2', 0.3, 'ข้อความจากลูกค้า', 'ข้อความ'), ('close', 'pop_1', 0.3, 'ศุกร์หน้า'), ('close', 'ding_1', 0.3, 'ยี่สิบชุด'), ('close', 'bonk_1', 0.4, 'ร้านรับไหว'), ('close', 'pop_2', 0.3, 'ลูกค้าออฟฟิศ'), ('close', 'pop_1', 0.3, 'ไม่ใช่โต๊ะหก'), ('close', 'pop_1', 0.3, 'ยังไม่ได้รับออเดอร์'), ('close', 'pop_1', 0.3, 'ยังไม่ได้ซื้อเตา'), ('close', 'ding_2', 0.3, 'เจ้าของร้านมองข้อความ', 'มองข้อความ'), ('close', 'pop_1', 0.3, 'ดูวิธี'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
