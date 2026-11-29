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
CUES = [('hook', 'bonk_1', 0.4, 'ถึงโต๊ะเร็วขึ้นไหม', 'อาหารถึงโต๊ะ'), ('hook', 'pop_2', 0.3, 'หยิบบัตรใบแรก', 'หลังเก็บร้าน'), ('hook', 'ding_1', 0.3, 'ทุกคนหันมาเห็น'), ('hook', 'pop_1', 0.3, 'มองหน้ากัน'), ('hook', 'tada_1', 0.35, 'เห็นทั้งคู่', 'เห็นค่ะพี่'), ('write', 'pop_2', 0.3, 'เลื่อนเก้าอี้'), ('write', 'pop_1', 0.3, 'คนรับออเดอร์'), ('write', 'ding_1', 0.3, 'อะไรดีขึ้น'), ('write', 'bonk_2', 0.35, 'อะไรยังติด'), ('write', 'pop_1', 0.3, 'ยังสงสัย', 'ที่ยังสงสัย'), ('write', 'pop_2', 0.3, 'ขอให้ผมเขียนด้วย'), ('write', 'bonk_1', 0.4, 'เสียงตัวเอง'), ('read', 'ding_1', 0.3, 'ดีขึ้นตรง'), ('read', 'pop_2', 0.3, 'เห็นบัตรแล้วค่ะ'), ('read', 'pop_2', 0.3, 'ผมกำลังเอาของไปให้', 'ยกมือ'), ('read', 'bonk_1', 0.4, 'หันไปมองบัตร'), ('read', 'pop_1', 0.3, 'วางหงาย', 'ท่าเดิม'), ('vote', 'pop_2', 0.3, 'บันทึกเวลา'), ('vote', 'pop_1', 0.3, 'แปะโน้ต'), ('vote', 'ding_1', 0.3, 'โหวต'), ('vote', 'ding_2', 0.3, 'ได้เสียงมาก', 'กลุ่มที่ได้'), ('vote', 'tada_1', 0.35, 'ตั้งคำถามได้แคบ', 'แคบพอ'), ('vote', 'pop_1', 0.3, 'มื้อเดียว'), ('pick', 'pop_2', 0.3, 'พลิกบัตรให้ดู', 'พรุ่งนี้ใครรับ'), ('pick', 'ding_1', 0.3, 'เปลี่ยนอย่างเดียว'), ('pick', 'pop_1', 0.3, 'คงรางเดิมไว้'), ('pick', 'pop_1', 0.3, 'จดเวลา'), ('pick', 'ding_2', 0.3, 'หลังมื้อเที่ยงพรุ่งนี้', 'พรุ่งนี้จะกลับมา'), ('pick', 'bonk_2', 0.4, 'สั้นลงจริงไหม', 'สั้นลง'), ('close', 'tada_1', 0.4, 'เรโทรสเปกทีฟ', 'นี่คือ'), ('close', 'pop_1', 0.3, 'เล่าว่าเกิดอะไรขึ้น'), ('close', 'ding_1', 0.3, 'สิ่งเดียวที่จะเปลี่ยน', 'สิ่งเดียว'), ('close', 'pop_1', 0.3, 'นัดกลับมาดูผล'), ('close', 'bonk_1', 0.4, 'โทรศัพท์ก็สว่าง', 'สว่างขึ้น'), ('close', 'pop_2', 0.3, 'ข้อความจากลูกค้า'), ('close', 'ding_2', 0.3, 'ยี่สิบชุด'), ('close', 'pop_1', 0.3, 'ดูวิธี'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
