#!/usr/bin/env python3
"""Sound effects for the PDCA (episode 2) remake: a few quiet library sounds plus sound/, placed on the same words as the cues in scenes.js.
   Brief: music low, no effect over the key words (พีดีซีเอ, ฟิชโบน, the site name, the numbers); any cue that would land on one is dropped and reported.
   words[].s / .e in timeline.json are absolute seconds, so T() already gives clip time.
   Final loudness about -15 LUFS integrated, true peak at most -1 dBTP (measured afterwards with ffmpeg ebur128 on the finished files).
   python3 sfx.py <clip dir> <in.mp4> <out.mp4>"""
import json, os, re, subprocess, sys
d, src, out = sys.argv[1:4]
HERE = os.path.dirname(os.path.abspath(__file__)); SND = os.path.join(HERE, '..', '..', '_shared', 'sound')
snd = lambda k: os.path.join(HERE, 'sound', k + '.mp3') if os.path.exists(os.path.join(HERE, 'sound', k + '.mp3')) else os.path.join(SND, k + '.mp3')
tl = json.load(open(f'{d}/timeline.json')); lead = tl.get('cue_lead', 0.08)
nm = lambda s: re.sub(r'[^\w฀-๿]', '', s.lower()).replace('_', '')
S = {s['id']: s for s in tl['scenes']}


def find(sid, a):
    s = S[sid]; cat, own = '', []
    for i, w in enumerate(s['words']):
        n = nm(w['w']); cat += n; own += [i] * len(n)
    k = cat.find(nm(a))
    if k < 0: return None
    return s['words'][own[k]]['s'], s['words'][own[k + len(nm(a)) - 1]]['e']


def T(sid, *alts):
    for a in alts:
        r = find(sid, a)
        if r: return r[0] - lead
    print('NOT HEARD', sid, alts); return S[sid]['voice']['at'] + 0.5


# spans that must stay clean: the framework names, the site name and every number in the script
KEY = [('question', 'พีดีซีเอ'), ('plan', 'ยี่สิบนาที'), ('plan', 'สี่สิบนาที'), ('do', 'สองวันเสาร์'), ('check', 'สามสิบสองนาที'), ('check', 'แปดนาที'), ('check', 'สิบสอง'),
       ('learn', 'พีดีซีเอ'), ('close', 'ฟิชโบน'), ('close', 'เข็มทิศ'), ('close', 'กรอบ'), ('close', 'ความคิด')]
SPANS = [r for r in (find(*k) for k in KEY) if r]
fx = []


def add(k, t, g, length=0.6):
    for a, b in SPANS:
        if t < b + 0.1 and t + length > a - 0.1:
            print('SKIP (key word)', k, round(t, 2)); return
    fx.append((k, t, g))


CUES = [('question', 'pop_1', 0.22, 'ทุกเช้า'),
        ('plan', 'pop_2', 0.22, 'เริ่มรอ'), ('plan', 'pop_1', 0.22, 'ได้รับอาหาร'),
        ('do', 'spoon_clink', 0.35, 'เตรียมของ'), ('do', 'page_flip', 1.6, 'หัวหน้าครัว'),
        ('act', 'pop_1', 0.22, 'เก็บขั้นตอน'), ('act', 'page_flip', 1.6, 'กลับมาถาม'),
        ('learn', 'pop_2', 0.2, 'ข้อสงสัย')]
for sid, k, g, *w in CUES: add(k, T(sid, *w), g)
# the stopwatch click after "เก็บเวลารอ" (matches the click in scenes.js, 0.35 s after the word)
add('ding_1', T('do', 'เก็บเวลารอ') + lead + 0.35, 0.16)
# the blank page coming down over the board at the start of the close, and a soft reveal as the end card arrives
add('page_flip', S['close']['start'] + 0.1, 1.2)
add('reveal_1', T('close', 'ดูวิธี') - 0.5, 0.18, 0.4)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', snd(k)]; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
for k, t, g in fx: print(f'  {t:7.2f}s {k} {g}')
