#!/usr/bin/env python3
"""Sound effects for the SWOT (episode 13) motion clip: library sounds plus a few ambience sounds in sound/, placed on the same words as the cues in scenes.js.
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
CUES = [('open', 'pop_2', 0.3, 'ร้านแรกดีขึ้น'), ('open', 'pop_1', 0.3, 'เปิดอีกสาขา'), ('open', 'pop_2', 0.3, 'หัวหน้าครัว'), ('open', 'bonk_2', 0.4, 'แล้วใครดู'), ('open', 'pop_1', 0.3, 'ครัวใหม่'), ('open', 'ding_1', 0.3, 'ปากกา'), ('open', 'bonk_1', 0.4, 'หยุด'), ('system', 'pop_1', 0.3, 'ร้านมีระบบ'), ('system', 'ding_1', 0.35, 'อาหารออกเร็ว'), ('system', 'spoon_clink', 0.6, 'ลูกค้ากลับมา'), ('system', 'pop_2', 0.3, 'ลูกค้ากลับมา'), ('system', 'bonk_1', 0.4, 'แต่หัวหน้าครัว'), ('system', 'bonk_2', 0.4, 'ใครจะดูร้านเดิม'), ('system', 'pop_1', 0.3, 'จุดแข็ง'), ('system', 'pop_2', 0.3, 'จุดอ่อน'), ('system', 'ding_2', 0.3, 'พร้อมกัน'), ('street', 'pop_1', 0.3, 'ออฟฟิศ'), ('street', 'ding_1', 0.3, 'มีโอกาส'), ('street', 'bonk_2', 0.4, 'ลูกค้าเรา'), ('street', 'page_flip', 3.0, 'ค่าเช่า'), ('street', 'bonk_1', 0.4, 'คู่แข่ง'), ('swot', 'tada_1', 0.3, 'สวอต'), ('swot', 'pop_1', 0.3, 'จุดแข็ง'), ('swot', 'pop_1', 0.3, 'จุดอ่อน'), ('swot', 'pop_2', 0.3, 'อยู่ในร้าน'), ('swot', 'pop_1', 0.3, 'โอกาส'), ('swot', 'pop_1', 0.3, 'ภัยคุกคาม'), ('swot', 'pop_2', 0.3, 'อยู่ข้างนอก'), ('swot', 'ding_2', 0.3, 'ทางเลือก'), ('plan', 'pop_2', 0.3, 'มื้อเที่ยง'), ('plan', 'spoon_clink', 0.5, 'ลองขาย'), ('plan', 'pop_2', 0.3, 'หัวหน้าครัว'), ('plan', 'ding_1', 0.3, 'ฝึกคนรับเวร', 'ฝึก'), ('plan', 'page_flip', 3.0, 'ยังไม่เซ็น'), ('plan', 'bonk_1', 0.4, 'ยังไม่เซ็น'), ('plan', 'pop_1', 0.3, 'เขารู้แล้ว'), ('close', 'pop_1', 0.3, 'ครบสี่ช่อง'), ('close', 'ding_1', 0.3, 'ทดลองอะไร'), ('close', 'reveal_1', 0.4, 'วันรุ่งขึ้น'), ('close', 'pop_2', 0.3, 'ทำเล'), ('close', 'bonk_1', 0.4, 'การแข่งขัน'), ('close', 'pop_2', 0.3, 'ร้านข้าง'), ('close', 'tada_1', 0.4, 'ตอนหน้า'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, k, g, *w in CUES: add(k, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', snd(k)]; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
