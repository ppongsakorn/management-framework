#!/usr/bin/env python3
"""Sound effects for the cost-of-delay clip, placed on the same words as the cues in scenes.js.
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
CUES = [('hook', 'bonk_1', 0.4, 'เลื่อนแก้', 'ห้ามื้อ'), ('hook', 'pop_1', 0.3, 'กี่นาที'), ('hook', 'pop_2', 0.3, 'บัตรสองทาง', 'ค้างมา'), ('hook', 'pop_1', 0.3, 'เมื่อวาน'), ('hook', 'ding_1', 0.3, 'พยักหน้า'), ('hook', 'pop_1', 0.3, 'เลขคร่าว ๆ', 'เลือกง่าย'), ('unit', 'pop_2', 0.3, 'หน่วยเดียวกัน'), ('unit', 'ding_1', 0.3, 'นาทีลูกค้า'), ('unit', 'pop_1', 0.3, 'สิบคน', 'ลูกค้าสิบ'), ('unit', 'ding_2', 0.3, 'ยี่สิบนาทีลูกค้า', 'ยี่สิบ'), ('unit', 'pop_1', 0.3, 'ห้ามื้อเที่ยง', 'ฐานเวลา'), ('unit', 'bonk_2', 0.4, 'ประมาณการ'), ('unit', 'tada_1', 0.4, 'คอสต์'), ('unit', 'pop_1', 0.3, 'ราคาเท่าไหร่', 'มีราคา'), ('patha', 'drop_1', 0.35, 'ทางแรก'), ('patha', 'pop_2', 0.3, 'หกออเดอร์'), ('patha', 'pop_1', 0.3, 'สี่นาที'), ('patha', 'ding_1', 0.3, 'สองนาที'), ('patha', 'pop_1', 0.3, 'ยี่สิบใบ', 'ราวยี่สิบ'), ('patha', 'ding_2', 0.3, 'สี่สิบนาทีลูกค้า'), ('patha', 'pop_2', 0.3, 'ห้ามื้อ'), ('patha', 'tada_1', 0.4, 'สองร้อย'), ('pathb', 'drop_1', 0.35, 'ทางที่สอง'), ('pathb', 'ding_1', 0.3, 'สามนาที'), ('pathb', 'pop_2', 0.3, 'แปดใบ'), ('pathb', 'pop_1', 0.3, 'หกใบ'), ('pathb', 'bonk_2', 0.4, 'นับซ้ำ'), ('pathb', 'pop_1', 0.3, 'เหลือสอง', 'สองใบ'), ('pathb', 'ding_1', 0.3, 'หกนาทีลูกค้า'), ('pathb', 'tada_1', 0.4, 'สามสิบ'), ('prep', 'pop_2', 0.3, 'เวลาเตรียมงาน'), ('prep', 'pop_1', 0.3, 'ครึ่งมื้อ'), ('prep', 'pop_1', 0.3, 'ล่วงหน้าหนึ่งวัน', 'หนึ่งวัน'), ('prep', 'ding_1', 0.3, 'ไม่ใช่เวลาที่ลูกค้ารอ'), ('prep', 'bonk_2', 0.4, 'คนละบัญชี'), ('close', 'pop_1', 0.3, 'ทดลองทางแรก'), ('close', 'ding_1', 0.3, 'ลดได้มากกว่า'), ('close', 'ding_2', 0.3, 'เริ่มได้เร็วกว่า'), ('close', 'pop_2', 0.3, 'สองร้อยเทียบ', 'สองร้อย'), ('close', 'bonk_2', 0.4, 'ประมาณการ'), ('close', 'pop_1', 0.3, 'วางบัตร', 'หัวหน้าครัว'), ('close', 'tada_1', 0.35, 'ที่ใหม่'), ('close', 'pop_1', 0.3, 'ดูวิธี'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
