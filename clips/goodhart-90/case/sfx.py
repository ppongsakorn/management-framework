#!/usr/bin/env python3
"""Sound effects for the Goodhart’s Law (episode 20, 90 s remake): library sounds plus a few ambience sounds in sound/, placed on the same words as the cues in scenes.js.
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
for sid in S: add('drop_1', st(sid) + .12, .22) if sid != 'hook' else None
CUES = [('hook', 'pop_2', 0.3, 'จอบอก'), ('hook', 'pop_1', 0.3, 'แต่โต๊ะหก', 'โต๊ะหก'), ('hook', 'bonk_1', 0.4, 'รอสิบห้า'), ('hook', 'bonk_2', 0.4, 'เจ็ดนาที'), ('hook', 'ding_1', 0.3, 'อาหารถึง'), ('hook', 'spoon_clink', 0.6, 'อาหารถึง'), ('hook', 'ding_2', 0.3, 'กดรับ'), ('hook', 'pop_1', 0.3, 'เที่ยงตรง'), ('stamp', 'pop_1', 0.3, 'แข่งกัน'), ('stamp', 'spoon_clink', 0.6, 'ครัวพร้อม'), ('stamp', 'ding_1', 0.3, 'เมื่อครัวพร้อม'), ('stamp', 'pop_2', 0.3, 'ดูดีขึ้น'), ('stamp', 'pop_1', 0.3, 'ลูกค้ายืน'), ('stamp', 'bonk_1', 0.4, 'นอกตัววัด'), ('law', 'pop_1', 0.3, 'กดช้าลง'), ('law', 'pop_2', 0.3, 'ได้กินเร็วขึ้น'), ('law', 'tada_1', 0.35, 'กู๊ดฮาร์ตส์'), ('law', 'pop_1', 0.3, 'กลายเป็นเป้า', 'เป้า'), ('law', 'ding_1', 0.3, 'ทำให้สวย', 'สวย'), ('law', 'bonk_2', 0.4, 'เลิกบอก'), ('pair', 'pop_2', 0.3, 'ร้านเก็บเวลา'), ('pair', 'pop_1', 0.3, 'เจ็ดนาที'), ('pair', 'pop_1', 0.3, 'แปดนาที'), ('pair', 'ding_1', 0.3, 'ยังเป็นสิบห้า', 'สิบห้า'), ('pair', 'bonk_1', 0.4, 'คนรอเท่าเดิม'), ('pair', 'bonk_2', 0.4, 'ตามเวลา'), ('ask', 'page_flip', 3.0, 'สุ่มบัตร'), ('ask', 'pop_1', 0.3, 'สองวัน'), ('ask', 'pop_2', 0.3, 'ถามลูกค้า'), ('ask', 'bonk_1', 0.4, 'บางคน'), ('ask', 'pop_1', 0.3, 'นั่งกิน'), ('ask', 'ding_1', 0.3, 'ตัวเลขจึง'), ('close', 'pop_1', 0.3, 'คำถามใหม่'), ('close', 'page_flip', 3.0, 'ได้กินกี่โมง'), ('close', 'bonk_2', 0.4, 'อยู่ตรงไหน'), ('close', 'pop_2', 0.3, 'ทีมจะเดิน', 'เดินตาม'), ('close', 'ding_1', 0.3, 'ช่วงทำ'), ('close', 'ding_2', 0.3, 'ช่วงรอ'), ('close', 'tada_1', 0.4, 'ตอนหน้า'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, k, g, *w in CUES: add(k, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', snd(k)]; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
