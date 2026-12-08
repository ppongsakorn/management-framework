#!/usr/bin/env python3
"""Sound effects for the feedback loop clip, placed on the same words as the cues in scenes.js.
   words[].s in timeline.json are absolute seconds, so T() already gives clip time (no scene start is added).
   python3 sfx.py <clip dir> <in.mp4> <out.mp4>"""
import json, os, re, subprocess, sys
d, src, out = sys.argv[1:4]
SND = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '_shared', 'sound')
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
CUES = [('s1', 'pop_1', 0.3, 'บัตรไปเร็วขึ้น'), ('s1', 'pop_2', 0.3, 'หัวหน้าครัวบอกว่า'), ('s1', 'ding_1', 0.3, 'ทุกคนเห็น'), ('s1', 'pop_2', 0.3, 'มองหน้ากัน'), ('s1', 'pop_1', 0.3, 'เห็นทั้งคู่'), ('s1', 'ding_2', 0.3, 'ใครรับไป'), ('s2', 'pop_1', 0.3, 'หลังมือ', 'หลังมื้อ', 'ทีมมานั่ง'), ('s2', 'pop_2', 0.3, 'อะไรดีขึ้น', 'ดีขึ้น'), ('s2', 'ding_1', 0.3, 'อะไรยังติด', 'ยังติด'), ('s2', 'pop_2', 0.3, 'สงสัยอะไร'), ('s2', 'pop_1', 0.3, 'ทุกคนเขียนก่อนคุย', 'เขียนก่อน'), ('s2', 'ding_2', 0.3, 'เจ้าของเขียนด้วย'), ('s2', 'pop_1', 0.3, 'ถ้าพูดคนแรก', 'พูดคนแรก'), ('s2', 'pop_2', 0.3, 'เสียงตัวเอง'), ('s3', 'ding_1', 0.3, 'คนหนึ่งนึกว่าเพื่อนรับแล้ว', 'นึกว่าเพื่อนรับแล้ว'), ('s3', 'pop_2', 0.3, 'เดินผ่านราง', 'ผ่านราง'), ('s3', 'pop_1', 0.3, 'อีกคนกำลังส่งของจอง', 'ส่งของจอง'), ('s3', 'ding_2', 0.3, 'คิดว่าเพื่อนดูอยู่', 'เพื่อนดูอยู่'), ('s3', 'pop_1', 0.3, 'ทั้งคู่เห็นจริง', 'เห็นจริง'), ('s3', 'pop_2', 0.3, 'ใบนี้เป็นงานของใคร', 'งานของใคร'), ('s4', 'ding_1', 0.3, 'ดูเวลาจริง', 'เวลาจริง'), ('s4', 'pop_2', 0.3, 'ค้างจุดส่ง'), ('s4', 'pop_1', 0.3, 'รวมเรื่องที่คล้ายกัน', 'ที่คล้ายกัน'), ('s4', 'ding_2', 0.3, 'เลือกแก้'), ('s4', 'pop_1', 0.3, 'เห็นแล้ว'), ('s4', 'pop_2', 0.3, 'ไม่รู้ว่าใครรับ', 'ไม่รู้ว่าใคร'), ('s4', 'ding_1', 0.3, 'คำถามเล็กพอ', 'เล็กพอ'), ('s4', 'pop_2', 0.3, 'มื้อเดียว'), ('s5', 'pop_1', 0.3, 'พรุ่งนี้ใครรับไปเสิร์ฟ', 'ใครรับไปเสิร์ฟ'), ('s5', 'ding_2', 0.3, 'พลิกบัตร'), ('s5', 'pop_1', 0.3, 'คงรางเดิม'), ('s5', 'pop_2', 0.3, 'เปลี่ยนอย่างเดียว'), ('s5', 'ding_1', 0.3, 'จนเวลาอาหารพร้อม', 'เวลาอาหารพร้อม', 'จดเวลา'), ('s5', 'pop_2', 0.3, 'กลับมาดู'), ('s5', 'pop_1', 0.3, 'รอสั้นลงจริงไหม', 'รอสั้นลง'), ('s6', 'ding_2', 0.3, 'retrospective', 'เรโทรสเปกทีฟ'), ('s6', 'pop_1', 0.3, 'เล่าเหตุการณ์'), ('s6', 'pop_2', 0.3, 'เลือกสิ่งที่จะเปลี่ยน'), ('s6', 'ding_1', 0.3, 'นัดดูผล'), ('s6', 'pop_2', 0.3, 'ทันใดนั้น'), ('s6', 'pop_1', 0.3, 'ลูกค้าออฟฟิศถาม', 'ออฟฟิศ'), ('s6', 'ding_2', 0.3, '20ชุด', 'ยี่สิบชุด'), ('s6', 'pop_1', 0.3, 'กระทบใครบ้าง', 'ใครบ้าง'), ('s6', 'pop_1', 0.3, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
