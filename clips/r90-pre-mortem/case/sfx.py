#!/usr/bin/env python3
"""Sound effects for a 90-second remake clip (EP14-17): library sounds plus a few ambience sounds in sound/, placed on the same words as the cues in scenes.js.
   words[].s in timeline.json are absolute seconds, so T() already gives clip time (no scene start is added).
   python3 sfx.py <clip dir> <in.mp4> <out.mp4>"""
import json, os, re, subprocess, sys
d, src, out = sys.argv[1:4]
HERE = os.path.dirname(os.path.abspath(__file__)); SND = os.path.join(HERE, '..', '..', '_shared', 'sound')
snd = lambda k: os.path.join(HERE, 'sound', k + '.mp3') if os.path.exists(os.path.join(HERE, 'sound', k + '.mp3')) else os.path.join(SND, k + '.mp3')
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
for sid in S: add('drop_1', st(sid) + .12, .22) if sid != 'open' else None
CUES = [('open', 'pop_1', 0.3, 'ยอดจองเต็ม', 'จองเต็ม'), ('open', 'bonk_2', 0.45, 'ร้านขาดทุน', 'ขาดทุน'), ('open', 'ding_1', 0.3, 'เกิดอะไรขึ้น'), ('open', 'pop_2', 0.3, 'สมมติ'), ('open', 'bonk_1', 0.4, 'หกเดือน'), ('open', 'pop_1', 0.3, 'เลิกรับจอง'), ('open', 'ding_1', 0.3, 'ลองฟัง'), ('open', 'pop_2', 0.3, 'คนที่ต้องลงมือ', 'ลงมือ'), ('silent', 'drop_1', 0.4, 'ทีมให้แต่ละคน', 'แต่ละคน'), ('silent', 'page_flip', 3.0, 'เขียนเงียบ'), ('silent', 'pop_1', 0.3, 'หน้าร้าน'), ('silent', 'pop_2', 0.3, 'ครัว'), ('silent', 'pop_1', 0.3, 'จัดซื้อ'), ('silent', 'bonk_1', 0.4, 'ถ้าเจ้าของตอบก่อน', 'เจ้าของตอบก่อน'), ('silent', 'ding_2', 0.3, 'อยากฟัง'), ('risks', 'pop_1', 0.3, 'หน้าร้านกลัว'), ('risks', 'bonk_1', 0.4, 'ฝนตก'), ('risks', 'pop_2', 0.3, 'ครัวกลัว'), ('risks', 'bonk_2', 0.4, 'มาพร้อมกัน'), ('risks', 'pop_1', 0.3, 'จัดซื้อกลัว'), ('risks', 'bonk_1', 0.4, 'ของแพงขึ้น'), ('risks', 'ding_1', 0.3, 'ทั้งหมดคือความเสี่ยง', 'ความเสี่ยง'), ('owners', 'pop_1', 0.3, 'เลือกสามเรื่อง', 'สามเรื่อง'), ('owners', 'ding_1', 0.3, 'ใครจะเห็นก่อน'), ('owners', 'pop_2', 0.3, 'ทำอะไรได้'), ('owners', 'pop_1', 0.3, 'หน้าร้านยืนยัน', 'ยืนยันเวลา'), ('owners', 'ding_2', 0.3, 'แยกยอดจอง'), ('owners', 'bonk_1', 0.4, 'ของเหลือ'), ('owners', 'drop_1', 0.4, 'ขายหมด'), ('plans', 'pop_1', 0.3, 'ครัวแบ่งรอบรับ', 'แบ่งรอบ'), ('plans', 'bonk_2', 0.4, 'เกินเป้า'), ('plans', 'bonk_1', 0.45, 'หยุดเพิ่มยอด'), ('plans', 'pop_2', 0.3, 'จัดซื้อเช็กราคา', 'เช็กราคา'), ('plans', 'bonk_2', 0.4, 'ต่ำกว่าเกณฑ์'), ('plans', 'pop_1', 0.3, 'ต้องคุยก่อน', 'คุยก่อน'), ('close', 'tada_1', 0.3, 'พรีมอร์เท็ม'), ('close', 'pop_1', 0.3, 'วันที่แผนพัง', 'แผนพัง'), ('close', 'pop_2', 0.3, 'เตรียมคนรับมือ', 'คนรับมือ'), ('close', 'ding_1', 0.3, 'วันแรก'), ('close', 'pop_1', 0.3, 'มารับจริงกี่จาน', 'กี่จาน'), ('close', 'ding_2', 0.3, 'ยังได้กินทันไหม', 'กินทันไหม'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, k, g, *w in CUES: add(k, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', snd(k)]; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
