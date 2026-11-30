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
CUES = [('open', 'pop_2', 0.3, 'ทำเลนี้'), ('open', 'ding_1', 0.3, 'น่าเปิดร้าน', 'เปิดร้าน'), ('open', 'bonk_2', 0.4, 'ยังไม่ทันเซ็น', 'ไม่ทันเซ็น'), ('open', 'pop_1', 0.3, 'ร้านลดราคา', 'ลดราคา'), ('open', 'pop_2', 0.25, 'เรียงกัน'), ('open', 'ding_1', 0.3, 'ขายได้เยอะ'), ('open', 'bonk_1', 0.4, 'ไม่ได้แปลว่า', 'ไม่ได้แปล'), ('open', 'pop_1', 0.3, 'เหลือกำไร', 'กำไรเยอะ'), ('rivals', 'pop_1', 0.3, 'พอร์เตอร์'), ('rivals', 'pop_2', 0.3, 'ห้าด้าน'), ('rivals', 'ding_1', 0.3, 'คู่แข่งเดิม'), ('rivals', 'bonk_1', 0.4, 'แย่งลูกค้า', 'แย่ง'), ('rivals', 'pop_2', 0.3, 'รายใหม่'), ('rivals', 'drop_1', 0.5, 'เข้ามาได้ง่าย', 'ได้ง่าย'), ('rivals', 'pop_1', 0.3, 'ร้านเรามี', 'ร้านเรา'), ('rivals', 'bonk_2', 0.4, 'ลอกยาก', 'คนอื่นลอก'), ('suppliers', 'drop_1', 0.5, 'ผู้ขายวัตถุดิบ', 'ผู้ขาย'), ('suppliers', 'pop_1', 0.3, 'เปลี่ยนเจ้ายาก', 'เปลี่ยนเจ้า'), ('suppliers', 'page_flip', 3.0, 'ต่อรองได้มาก', 'ต่อรอง'), ('suppliers', 'bonk_2', 0.4, 'ต้นทุนขึ้น', 'ต้นทุน'), ('suppliers', 'pop_2', 0.3, 'ขึ้นราคาตามไม่ได้', 'ขึ้นราคา'), ('suppliers', 'bonk_1', 0.4, 'ไม่ได้', 'ตามไม่ได้'), ('suppliers', 'ding_1', 0.3, 'รักษาคุณภาพ', 'คุณภาพ'), ('buyers', 'pop_1', 0.3, 'ฝั่งลูกค้า'), ('buyers', 'ding_1', 0.3, 'เทียบราคา'), ('buyers', 'pop_2', 0.3, 'เปลี่ยนร้าน'), ('buyers', 'pop_1', 0.3, 'สินค้าทดแทน', 'ทดแทน'), ('buyers', 'pop_2', 0.3, 'อาหารพร้อมทาน', 'พร้อมทาน'), ('buyers', 'ding_2', 0.3, 'ทำกินเอง', 'กินเอง'), ('buyers', 'pop_1', 0.3, 'มื้อเดียวกัน'), ('home', 'pop_1', 0.3, 'ทั้งห้าแรง', 'ห้าแรง'), ('home', 'bonk_2', 0.4, 'กำไรถูกกด', 'ถูกกด'), ('home', 'drop_1', 0.4, 'กลับมาถาม', 'เจ้าของจึง'), ('home', 'pop_1', 0.3, 'ลงทุนสาขาใหม่', 'สาขาใหม่'), ('home', 'pop_2', 0.3, 'ให้ออฟฟิศก่อน', 'ออฟฟิศ'), ('close', 'pop_1', 0.3, 'ตลาดของคุณ'), ('close', 'ding_1', 0.3, 'กดดันกำไรมากที่สุด', 'กดดันกำไร'), ('close', 'drop_1', 0.4, 'รู้แรงกดดัน'), ('close', 'pop_2', 0.3, 'ค่อยเลือกวิธีโต', 'วิธีโต'), ('close', 'drop_1', 0.4, 'ไม่จำเป็น'), ('close', 'tada_1', 0.35, 'ตอนหน้า'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, k, g, *w in CUES: add(k, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', snd(k)]; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
