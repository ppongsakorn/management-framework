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
CUES = [('open', 'pop_2', 0.3, 'ของผมชนะ', 'ของผม'), ('open', 'ding_1', 0.35, 'ลูกค้าใหม่'), ('open', 'ding_2', 0.35, 'วัดกำไร', 'กำไร'), ('open', 'bonk_1', 0.4, 'ยังไม่ทันลอง'), ('open', 'pop_1', 0.3, 'คนละทาง'), ('open', 'page_flip', 3.0, 'ยังไม่ตกลง'), ('open', 'bonk_2', 0.4, 'จะวัดอะไร', 'วัดอะไร'), ('weights', 'pop_1', 0.35, 'กำไรสี่สิบ', 'กำไร'), ('weights', 'pop_2', 0.35, 'ลูกค้าใหม่สามสิบ', 'ลูกค้าใหม่'), ('weights', 'pop_1', 0.35, 'ใช้เงินน้อย'), ('weights', 'pop_2', 0.35, 'เบาภาระครัว', 'เบาภาระ'), ('weights', 'ding_1', 0.35, 'รวมร้อยแต้ม', 'ร้อยแต้ม'), ('weights', 'pop_1', 0.3, 'หนึ่งถึงห้า'), ('weights', 'ding_2', 0.3, 'คะแนนยิ่งสูง', 'ยิ่งสูง'), ('score', 'pop_1', 0.3, 'ประเมินแยก', 'แต่ละคน'), ('score', 'drop_1', 0.4, 'ค่อยเฉลี่ย'), ('score', 'ding_1', 0.3, 'กำไรสี่'), ('score', 'pop_2', 0.3, 'คูณน้ำหนัก', 'คูณ'), ('score', 'bonk_2', 0.4, 'หนึ่งจุดหก'), ('score', 'pop_1', 0.3, 'รวมกับเกณฑ์อื่น', 'เกณฑ์อื่น'), ('score', 'tada_1', 0.3, 'ตารางตัดสินใจ'), ('total', 'pop_1', 0.3, 'รับจองได้สามจุดสาม', 'รับจองได้'), ('total', 'pop_2', 0.3, 'ชุดมื้อด่วนสามจุดหนึ่ง', 'ชุดมื้อด่วน'), ('total', 'pop_1', 0.3, 'ส่งออฟฟิศสามจุดศูนย์', 'ส่งออฟฟิศ'), ('total', 'bonk_1', 0.4, 'แต่คะแนน'), ('total', 'ding_1', 0.3, 'ตั้งอยู่บนอะไร', 'บนอะไร'), ('total', 'bonk_2', 0.4, 'เรารู้หรือยัง', 'รู้หรือยัง'), ('flip', 'pop_1', 0.3, 'ลองลดคะแนนกำไร', 'ลดคะแนนกำไร'), ('flip', 'bonk_1', 0.45, 'เป็นสาม'), ('flip', 'bonk_2', 0.4, 'ยอดรับจองเหลือ', 'เหลือสอง'), ('flip', 'tada_1', 0.35, 'ชุดมื้อด่วนขึ้นนำ', 'ขึ้นนำ'), ('flip', 'pop_2', 0.3, 'ไม่ได้ฟันธง'), ('flip', 'ding_1', 0.3, 'ต้องไปพิสูจน์', 'พิสูจน์'), ('close', 'pop_1', 0.3, 'ลองรับจองวงเล็ก', 'วงเล็ก'), ('close', 'ding_1', 0.3, 'มารับ'), ('close', 'pop_2', 0.3, 'ของเหลือ'), ('close', 'ding_2', 0.3, 'และกำไร', 'กำไร'), ('close', 'pop_1', 0.3, 'ก่อนกดเปิด', 'กดเปิด'), ('close', 'bonk_2', 0.45, 'หัวหน้าครัวขอคิด', 'ขอคิด'), ('close', 'tada_1', 0.35, 'ตอนหน้า'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, k, g, *w in CUES: add(k, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', snd(k)]; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
