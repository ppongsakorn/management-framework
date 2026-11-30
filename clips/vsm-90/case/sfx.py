#!/usr/bin/env python3
"""Sound effects for the Value Stream Mapping (episode 21) remake: library sounds plus a few ambience sounds in sound/, placed on the same words as the cues in scenes.js.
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
for sid in S: add('drop_1', st(sid) + .12, .22) if sid != 'follow' else None
CUES = [('follow', 'bonk_1', 0.4, 'แต่ครัวทำ'), ('follow', 'page_flip', 3.0, 'บัตรเดิม'), ('follow', 'page_flip', 3.0, 'วันถัดมา'), ('follow', 'pop_1', 0.3, 'ทีมเลยเดิน'), ('follow', 'pop_2', 0.3, 'หนึ่งใบ'), ('follow', 'ding_1', 0.3, 'ตั้งแต่ลูกค้าเข้าคิว'), ('follow', 'pop_1', 0.3, 'จนได้อาหาร'), ('queue', 'ding_2', 0.3, 'เที่ยงตรง'), ('queue', 'pop_1', 0.3, 'ลูกค้ารอสี่นาที'), ('queue', 'page_flip', 3.0, 'รับออร์เดอร์หนึ่ง'), ('queue', 'pop_2', 0.3, 'รอคิวครัวอีกสอง'), ('queue', 'ding_1', 0.3, 'แล้วลงมือทำสี่นาที'), ('queue', 'spoon_clink', 0.6, 'ตอนนี้เที่ยงสิบเอ็ด'), ('queue', 'ding_2', 0.35, 'อาหารพร้อมแล้ว'), ('queue', 'bonk_2', 0.4, 'แต่ยังไม่ถึงมือ'), ('pass', 'pop_1', 0.3, 'คนเสิร์ฟหันไป'), ('pass', 'pop_2', 0.3, 'รับของจอง'), ('pass', 'bonk_1', 0.35, 'ค้างจุดส่ง'), ('pass', 'pop_1', 0.3, 'อีกสามนาที'), ('pass', 'pop_2', 0.3, 'พอมีคนยก'), ('pass', 'spoon_clink', 0.6, 'ใช้อีกหนึ่งนาที'), ('pass', 'ding_1', 0.3, 'ถึงมือ'), ('pass', 'tada_1', 0.3, 'เที่ยงสิบห้าพอดี'), ('strip', 'pop_1', 0.3, 'รับออร์เดอร์'), ('strip', 'pop_1', 0.3, 'ทำอาหาร'), ('strip', 'pop_1', 0.3, 'และส่ง'), ('strip', 'ding_1', 0.3, 'ช่วงลงมือหกนาที'), ('strip', 'pop_2', 0.3, 'ส่วนที่นอนรอรวมเก้า'), ('strip', 'bonk_2', 0.4, 'ไม่ใช่ครัว'), ('strip', 'pop_1', 0.3, 'สิบห้านาทีทั้งหมด'), ('strip', 'ding_2', 0.3, 'การตามงาน'), ('strip', 'pop_2', 0.3, 'ชวนใครมาคุย'), ('map', 'tada_1', 0.3, 'นี่คือแผนที่'), ('map', 'pop_1', 0.3, 'สายธารคุณค่า'), ('map', 'pop_2', 0.3, 'ตามงานชนิดหนึ่ง'), ('map', 'pop_1', 0.3, 'วางช่วงทำ'), ('map', 'page_flip', 3.0, 'ทีมเก็บเพิ่ม'), ('map', 'page_flip', 3.0, 'อีกสองมื้อ'), ('map', 'bonk_1', 0.4, 'จุดส่งที่ค้าง'), ('map', 'bonk_2', 0.4, 'ช่วงคิวรับจอง'), ('close', 'pop_1', 0.3, 'จะย้ายจุดวางบัตร'), ('close', 'pop_2', 0.3, 'หรือปรับรอบรับ'), ('close', 'ding_1', 0.3, 'พรุ่งนี้ลองได้อย่างเดียว'), ('close', 'bonk_1', 0.4, 'ถ้าอีกเรื่อง'), ('close', 'pop_1', 0.3, 'ห้ามื้อ'), ('close', 'bonk_2', 0.4, 'ลูกค้าเสียเวลา'), ('close', 'tada_1', 0.4, 'ตอนหน้า'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, k, g, *w in CUES: add(k, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', snd(k)]; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
