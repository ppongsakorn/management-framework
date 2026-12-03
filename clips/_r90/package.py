#!/usr/bin/env python3
"""package.py <case dir> <EPxx> : sfx -> final mp4 for both sizes, voice-only, cover, motion numbers, timing table and source folder into Shared/Remake-90s/output/<EPxx>/ (README-review.md is written by hand afterwards)."""
import json, os, shutil, subprocess, sys
case, ep = os.path.abspath(sys.argv[1]), sys.argv[2]; sub = sys.argv[3] if len(sys.argv) > 3 else ''; here = os.path.dirname(os.path.abspath(__file__)); out = f'/Users/pongsakorn/OpenBot/Shared/Remake-90s/output/{ep}' + ('/' + sub if sub else '')
os.makedirs(out + '/source', exist_ok=True)
d = json.load(open(case + '/desktop/clip.json')); m = json.load(open(case + '/mobile/clip.json'))
procs = []
for sz, c, dst in (('desktop', d, '16x9'), ('mobile', m, '9x16')):
    slug = c['slug']; mp4 = f'{case}/{sz}/out/{slug}.mp4'; fin = f'{case}/{sz}/out/{slug}-final.mp4'
    procs.append(subprocess.Popen(['python3', case + '/sfx.py', f'{case}/{sz}', mp4, fin], stdout=subprocess.DEVNULL))
for p in procs: p.wait()
for sz, c, dst in (('desktop', d, '16x9'), ('mobile', m, '9x16')): shutil.copy(f"{case}/{sz}/out/{c['slug']}-final.mp4", f'{out}/{ep}-{dst}.mp4')
subprocess.run(['python3', here + '/voice_only.py', case + '/desktop', f'{out}/{ep}-voice-only.m4a'], check=True, stdout=subprocess.DEVNULL)
env = dict(os.environ); env.setdefault('PLAYWRIGHT_MJS', '/Users/pongsakorn/OpenBot/Agents/agent-f45f52be-eb3a-4805-9735-6f98beaf826d/tools/node-tools/node_modules/playwright/index.mjs'); subprocess.run(['node', here + '/cover.mjs', case, out + '/_cov'], check=True, env=env, stdout=subprocess.DEVNULL)
for n in ('16x9', '9x16'):
    shutil.copy(f'{out}/_cov/cover-{n}.webp', f'{out}/{ep}-cover-{n}.webp'); shutil.copy(f'{out}/_cov/cover-{n}-full.png', f'{out}/{ep}-cover-{n}.png')
shutil.rmtree(out + '/_cov')
for f in ('scenes.js', 'cf.js', 'sfx.py', 'trimmed.txt', 'cover.html', 'index.html'): shutil.copy(f'{case}/{f}', f'{out}/source/{f}')
shutil.copy(here + '/rig27.js', out + '/source/rig27.js'); shutil.copy(here + '/shop27.js', out + '/source/shop27.js'); shutil.copy(here + '/cast-central.js', out + '/source/cast-central.js'); shutil.copy(here + '/r90kit.js', out + '/source/r90kit.js'); shutil.copy(here + '/../_shared/kit.js', out + '/source/kit.js'); shutil.copy(case + '/desktop/clip.json', out + '/source/clip-desktop.json'); shutil.copy(case + '/mobile/clip.json', out + '/source/clip-mobile.json'); shutil.copy(case + '/voice/words.json', out + '/source/voice-words.json')
for f in ('mk_ep.py', 'mk_sfx.py', 'snap.py', 'motion.py', 'transcribe.py', 'voice_only.py', 'package.py', 'cover.mjs', 'render.sh'): shutil.copy(f'{here}/{f}', f'{out}/source/tools-{f}')
shutil.copytree(case + '/voice', out + '/source/voice', ignore=shutil.ignore_patterns('raw'), dirs_exist_ok=True)
# timing table
rows = ['| ฉาก | id | เริ่ม (วินาที) | จบ | เสียงเริ่ม | เสียงยาว | จบเสียง |', '|---|---|---|---|---|---|---|']
tl = json.load(open(case + '/desktop/timeline.json')); tm = json.load(open(case + '/mobile/timeline.json'))
for s in tl['scenes']: rows.append(f"| {s['index']} | {s['id']} | {s['start']:.2f} | {s['end']:.2f} | {s['voice']['at']:.2f} | {s['voice']['dur']:.2f} | {s['voice']['at'] + s['voice']['dur']:.2f} |")
rows.append(f"\nทั้งคลิป 16:9 = {tl['duration']:.2f} วินาที, 9:16 = {tm['duration']:.2f} วินาที (เวลาฉากเหมือนกันทั้งสองขนาด เพราะใช้เสียงชุดเดียวกัน)")
open(out + '/timing.md', 'w').write('\n'.join(rows) + '\n')
mo = subprocess.check_output(['python3', here + '/motion.py', f'{out}/{ep}-16x9.mp4', f'{out}/{ep}-9x16.mp4']).decode(); open(out + '/motion-measure.txt', 'w').write(mo)
for n in ('16x9', '9x16'):
    print(n, subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{out}/{ep}-{n}.mp4']).decode().strip(), 's')
print(mo)
