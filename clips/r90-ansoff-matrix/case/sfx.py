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
CUES = [('open', 'pop_2', 0.3, 'ถ้ายังไม่เช่า', 'ยังไม่เช่า'), ('open', 'ding_1', 0.3, 'ร้านจะโต', 'จะโตยังไง'), ('open', 'bonk_2', 0.4, 'ค่าเช่าเริ่ม', 'ค่าเช่า'), ('open', 'pop_1', 0.3, 'ทันทีที่เซ็น', 'ที่เซ็น'), ('open', 'bonk_1', 0.4, 'ไม่รับปาก'), ('open', 'pop_2', 0.3, 'สักคน'), ('open', 'ding_1', 0.3, 'ทีมเลย'), ('repeat', 'pop_1', 0.3, 'ลูกค้าประจำ'), ('repeat', 'ding_1', 0.3, 'จองอาหาร'), ('repeat', 'spoon_clink', 0.5, 'ก่อนมาถึง'), ('repeat', 'pop_2', 0.3, 'ขายของเดิม', 'ของเดิม'), ('repeat', 'pop_1', 0.3, 'ที่ชอบร้าน', 'ชอบร้าน'), ('repeat', 'ding_2', 0.3, 'กลับมาบ่อย', 'บ่อยขึ้น'), ('lunchset', 'pop_1', 0.3, 'อีกทาง'), ('lunchset', 'drop_1', 0.5, 'ชุดมื้อด่วน'), ('lunchset', 'pop_2', 0.3, 'คนกลุ่มเดิม', 'กลุ่มเดิม'), ('lunchset', 'pop_1', 0.3, 'คราวนี้'), ('lunchset', 'ding_1', 0.3, 'พัฒนาใหม่'), ('lunchset', 'bonk_2', 0.4, 'ต้องลอง'), ('lunchset', 'ding_2', 0.3, 'ได้จริง'), ('newmarket', 'pop_1', 0.3, 'ส่งเมนูเดิม', 'เมนูเดิม'), ('newmarket', 'pop_2', 0.3, 'ออฟฟิศย่านใหม่', 'ย่านใหม่'), ('newmarket', 'bonk_1', 0.4, 'ต้องพิสูจน์', 'พิสูจน์'), ('newmarket', 'ding_1', 0.3, 'ลูกค้ากลุ่มใหม่', 'กลุ่มใหม่'), ('newmarket', 'pop_2', 0.3, 'ชุดพร้อมปรุง'), ('newmarket', 'pop_1', 0.3, 'คนทำกับข้าวเอง', 'ทำกับข้าว'), ('newmarket', 'ding_2', 0.3, 'ทั้งสองด้าน', 'สองด้าน'), ('matrix', 'tada_1', 0.3, 'แอนซอฟฟ์'), ('matrix', 'pop_1', 0.3, 'สองคำถาม'), ('matrix', 'pop_2', 0.3, 'ขายอะไร'), ('matrix', 'pop_1', 0.3, 'ขายให้ใคร'), ('matrix', 'page_flip', 3.0, 'ทีมจด', 'จดสิ่งที่'), ('matrix', 'bonk_1', 0.4, 'ยังต้องรู้'), ('matrix', 'drop_1', 0.4, 'พักชุดพร้อมปรุง', 'พักชุด'), ('matrix', 'pop_2', 0.3, 'ทั้งสูตร', 'สูตร'), ('matrix', 'pop_1', 0.3, 'แพ็ก'), ('matrix', 'pop_2', 0.3, 'คนซื้อ'), ('close', 'pop_1', 0.3, 'ตอนนี้เหลือ'), ('close', 'pop_2', 0.3, 'รับจอง'), ('close', 'pop_1', 0.3, 'ชุดมื้อด่วน'), ('close', 'pop_2', 0.3, 'ส่งออฟฟิศ'), ('close', 'ding_1', 0.3, 'กำไร'), ('close', 'ding_2', 0.3, 'ลูกค้าใหม่'), ('close', 'bonk_2', 0.4, 'ภาระครัว'), ('close', 'tada_1', 0.35, 'ตอนหน้า'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, k, g, *w in CUES: add(k, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', snd(k)]; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
