#!/usr/bin/env python3
"""Sound effects for the TOC (EP.5 remake) clip, placed on the same words as the cues in scenes.js.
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
# hook: two more servers, the question, the stove
add('pop_1', T('hook', 'เพิ่มคนเสิร์ฟ', 'เพิ่ม'), .35); add('pop_2', T('hook', 'ทำไม'), .4); add('drop_1', T('hook', 'หน้าเตา', 'เต่า', 'เตา'), .35)
# limit: 80 ordered, 60 cooked, every dish passes here, more servers do not help
add('pop_1', T('limit', '80', 'แปดสิบ'), .4); add('pop_2', T('limit', '60', 'หกสิบ'), .4); add('drop_2', T('limit', 'ทุกจาน'), .45); add('pop_1', T('limit', 'เพิ่มคน', 'ปลายทาง'), .3); add('bonk_2', T('limit', 'ไม่ได้'), .5)
# kits: the cook leaves, kits arrive, 60 -> 72
add('drop_1', st('kits') + .2, .3); add('pop_1', T('kits', 'เตรียม'), .3); add('pop_2', T('kits', 'เป็นชุด', 'ชุด'), .3); add('pop_1', T('kits', 'ผัดต่อ'), .3); add('ding_1', T('kits', '72'), .45)
# pace: the order taker waits for a gap; TOC
add('pop_1', T('pace', 'จังหวะ'), .3); add('pop_2', T('pace', 'ทุกคน'), .3); add('drop_2', T('pace', 'ทฤษฎี'), .45); add('tada_1', T('pace', 'toc', 'โอซี'), .4)
# moved: fourth burner, 96, plates run out, the bottleneck moves
add('pop_2', T('moved', 'เพิ่มเตา', 'เพิ่ม'), .4); add('ding_2', T('moved', '96'), .4); add('bonk_1', T('moved', 'คราวนี้'), .4); add('bonk_2', T('moved', 'หมด'), .55); add('drop_1', T('moved', 'คอขวด'), .4)
# close: the loop, the piles, next episode, the site
add('pop_1', T('close', 'ทั้งระบบ'), .3); add('reveal_1', T('close', 'งานกอง', 'กอง'), .3); add('pop_2', T('close', 'เจ้าของ'), .35); add('drop_2', T('close', 'ตอนหน้า'), .45); add('tada_2', T('close', 'เข็มทิศ'), .45)
args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
for i, (k, t, g) in enumerate(fx, 1):
    args += ['-i', f'{SND}/{k}.mp3']; ms = max(0, int(t * 1000))
    filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
print(out, len(fx), 'effects')
