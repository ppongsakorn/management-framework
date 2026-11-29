#!/usr/bin/env python3
"""Sound effects for the value-stream-mapping clip, placed on the same words as the cues in scenes.js.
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
CUES = [('hook', 'pop_2', 0.3, 'กี่นาที'), ('hook', 'pop_1', 0.3, 'พลิกบัตรโต๊ะหก', 'พลิกบัตร'), ('hook', 'ding_1', 0.3, 'เที่ยงเจ็ด'), ('hook', 'ding_1', 0.3, 'เที่ยงสิบห้า'), ('hook', 'bonk_2', 0.4, 'ว่าง'), ('hook', 'pop_1', 0.3, 'บัตรเปล่า'), ('hook', 'tada_1', 0.35, 'เดินตามสักออเดอร์', 'พรุ่งนี้'), ('follow', 'pop_2', 0.3, 'เข้าคิว'), ('follow', 'bonk_1', 0.35, 'ยืนรอ'), ('follow', 'pop_1', 0.3, 'รับออเดอร์'), ('follow', 'bonk_2', 0.35, 'ทำของคิวก่อน'), ('follow', 'ding_1', 0.3, 'ทำจริง'), ('follow', 'tada_1', 0.35, 'เที่ยงสิบเอ็ด'), ('ready', 'pop_2', 0.3, 'บัตรพร้อมเสิร์ฟ'), ('ready', 'pop_1', 0.3, 'มารับของที่จองไว้', 'จองไว้'), ('ready', 'bonk_1', 0.4, 'จุดส่งอีกสามนาที', 'สามนาที'), ('ready', 'ding_1', 0.3, 'อีกหนึ่งนาที', 'ถึงมือลูกค้า'), ('ready', 'tada_1', 0.35, 'เที่ยงสิบห้า'), ('rows', 'pop_2', 0.3, 'เรียงตรงหน้า', 'เอาบัตรมาเรียง'), ('rows', 'ding_1', 0.3, 'หกนาที', 'ลงมือ'), ('rows', 'bonk_1', 0.35, 'เก้านาที', 'ยืนรอ'), ('rows', 'pop_1', 0.3, 'ทำไมใช้เวลา', 'นึกว่า'), ('rows', 'ding_2', 0.3, 'ชวนใครมาคุย', 'เดินตามจริง'), ('name', 'tada_1', 0.4, 'สายธารคุณค่า', 'แผนที่'), ('name', 'pop_2', 0.3, 'งานหนึ่งชนิด', 'เลือกงาน'), ('name', 'ding_1', 0.3, 'เส้นเดียวกัน'), ('name', 'bonk_1', 0.4, 'สามนาที'), ('name', 'pop_1', 0.3, 'ทำจานต่อไป'), ('name', 'bonk_2', 0.4, 'ไม่รู้เลย'), ('close', 'pop_2', 0.3, 'อีกสองมื้อ'), ('close', 'pop_1', 0.3, 'ค้างที่จุดส่ง'), ('close', 'pop_1', 0.3, 'จองมารับพร้อมกัน', 'พร้อมกัน'), ('close', 'ding_1', 0.3, 'ภาพที่อยากเห็น', 'ร่างภาพ'), ('close', 'pop_2', 0.3, 'คนเสิร์ฟเห็นทันที'), ('close', 'pop_1', 0.3, 'รอบรับก็ขยับ', 'ขยับได้'), ('close', 'bonk_2', 0.4, 'ลองได้อย่างเดียว'), ('close', 'drop_2', 0.45, 'ห้ามื้อ'), ('close', 'pop_1', 0.3, 'ดูวิธี'), ('close', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, snd, g, *w in CUES: add(snd, T(sid, *w), g)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
