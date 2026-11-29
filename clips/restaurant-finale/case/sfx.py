#!/usr/bin/env python3
"""Sound effects for the episode 62 finale clip (library sounds + ambience made for it in sound/), placed on the same words as the cues in scenes.js.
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
for sid in S: add('drop_1', st(sid) + .12, .22) if sid not in ('spoon', 'door') else None
CUES = [('spoon', 'pop_1', 0.3, 'ตอกบัตร', 'ผมต้องกลับไป'), ('spoon', 'spoon_clink', 0.7, 'วางช้อน'), ('spoon', 'pop_2', 0.3, 'เสียงกระทะ'), ('spoon', 'bonk_1', 0.4, 'นาฬิกาข้อมือ'), ('spoon', 'bonk_2', 0.35, 'อีกกี่นาที'), ('sat', 'pop_1', 0.3, 'คนเสิร์ฟจำได้', 'จำได้ว่าโต๊ะ'), ('sat', 'pop_1', 0.3, 'หัวหน้าครัวจำได้', 'หัวหน้าครัว'), ('sat', 'pop_1', 0.3, 'เจ้าของจำได้', 'เย็นวันนั้น'), ('sat', 'ding_1', 0.3, 'ใครเห็นยอดจอง', 'ยอดจอง'), ('sat', 'page_flip', 3.0, 'เปิดสมุด', 'สมุดย้อนดู'), ('sat', 'bonk_2', 0.45, 'เฉลี่ย'), ('plate', 'pop_2', 0.3, 'ตอนยังเป็นออร์เดอร์', 'ติดอยู่หน้าเตา'), ('plate', 'ding_1', 0.3, 'จานสะอาดอยู่ไหน'), ('plate', 'pop_1', 0.3, 'อีกมื้อ'), ('plate', 'fan_hum', 3.0, 'จานยังอยู่ที่เดิม', 'จานยังอยู่'), ('plate', 'pop_2', 0.3, 'คนเสิร์ฟสองคน'), ('plate', 'wok_stop', 0.5, 'ปิดเตา'), ('plate', 'bonk_1', 0.4, 'ลูกค้าบนโต๊ะนั้น', 'ลูกค้าบนโต๊ะ'), ('line', 'pop_2', 0.3, 'ข้อความจากออฟฟิศ', 'โทรศัพท์ร้านขึ้นข้อความ'), ('line', 'pop_1', 0.3, 'นับกล่อง'), ('line', 'pop_1', 0.3, 'คนรอจาน', 'รอจานอยู่'), ('line', 'lift_ding', 1.0, 'ลงลิฟต์'), ('line', 'bonk_1', 0.4, 'ได้ครับ'), ('line', 'bonk_2', 0.4, 'ใครจะรู้', 'กล่องสุดท้าย'), ('noon', 'ding_2', 0.3, 'นายหน้าก็โทร', 'นายน่าก็โทร', 'โทรมา'), ('noon', 'pop_1', 0.3, 'บัตรนัดรับ', 'นัดรับอาหาร'), ('noon', 'pop_2', 0.3, 'เลี้ยวไปทางไหน'), ('noon', 'pop_1', 0.3, 'หากล่อง'), ('noon', 'pop_2', 0.3, 'พับใบเสนอ'), ('noon', 'bonk_1', 0.4, 'ใครจะเป็นคนตอบ', 'ใครจะตอบ'), ('newbie', 'pop_1', 0.3, 'เด็กใหม่เห็น', 'ชื่อบนกล่อง'), ('newbie', 'pop_2', 0.3, 'ทำงานที่นี่มานาน', 'มานานกว่า'), ('newbie', 'bonk_1', 0.4, 'ถ้าเขาเงียบ', 'เงียบ'), ('newbie', 'bonk_2', 0.4, 'ทักผิด'), ('newbie', 'ding_1', 0.35, 'ขอเช็ค', 'ขอเช็กใบนี้'), ('newbie', 'pop_1', 0.3, 'มีหลายครั้งที่คำตอบ', 'หลายครั้ง'), ('newbie', 'pop_2', 0.3, 'ฟังจบ'), ('chair', 'pop_1', 0.3, 'อีกนานไหม', 'เสียงถามว่า'), ('chair', 'pop_2', 0.3, 'เดี๋ยวผมดูให้', 'คนเสิร์ฟตอบ'), ('chair', 'chair_scrape', 0.6, 'ขยับเก้าอี้'), ('chair', 'tada_1', 0.35, 'ข้าวยังร้อนอยู่'), ('chair', 'pop_1', 0.3, 'เพิ่งเข้าร้านมา'), ('chair', 'pop_2', 0.3, 'ตั้งแต่วันแรก', 'อยู่กับร้านนี้'), ('door', 'pop_1', 0.3, 'ในทีมของคุณ'), ('door', 'page_flip', 3.0, 'วันเสาร์แรก', 'กลับไปที่วันเสาร์แรก'), ('door', 'pop_2', 0.3, 'ตอนที่หนึ่ง', 'ตอนที่'), ('door', 'ding_1', 0.3, 'ทำไมอาหาร'), ('door', 'tada_2', 0.45, 'เข็มทิศ')]
for sid, k, g, *w in CUES: add(k, T(sid, *w), g)
add('spoon_clink', st('door') + .35, .6)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', snd(k)]; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
