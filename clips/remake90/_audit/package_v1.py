#!/usr/bin/env python3
"""package_v1.py <slug> <EPxx>: copy the character-v1 review package to Shared/Remake-90s/output/review-character-v1/<EPxx>/ (README is written separately). Never touches output/<EPxx>/."""
import json, os, shutil, subprocess, sys
slug, ep = sys.argv[1:3]
base = os.path.realpath(os.path.dirname(os.path.abspath(__file__)) + '/..'); case = f'{base}/{slug}-charv1/case'
out = f"/Users/pongsakorn/OpenBot/Shared/Remake-90s/output/{os.environ.get('V1DIR','review-character-v1')}/{ep}"; os.makedirs(out, exist_ok=True)
M = json.load(open(f'/tmp/cc3-chk-{slug}-charv1/metrics.json'))
for sz, tag in (('desktop', '16x9'), ('mobile', '9x16')):
    shutil.copy(f'{case}/{sz}/out/{M[sz]["file"]}', f'{out}/{ep}-{tag}.mp4')
    cov = [x for x in os.listdir(f'{case}/{sz}/out') if x.endswith('-cover.webp')][0]; shutil.copy(f'{case}/{sz}/out/{cov}', f'{out}/{ep}-cover-{tag}.webp')
    shutil.copy(f'/tmp/cc3-chk-{slug}-charv1/key-frames-{sz}.png', f'{out}/{ep}-key-frames-{tag}.png')
shutil.copy(f'{case}/desktop/out/voice-only.m4a', f'{out}/{ep}-voice-only.m4a'); shutil.copy(f'{case}/trimmed.txt', f'{out}/{ep}-narration-as-produced.txt')
shutil.copy(f'/tmp/cc3-chk-{slug}-charv1/metrics.json', f'{out}/{ep}-metrics.json')
tl = json.load(open(f'{case}/desktop/timeline.json')); open(f'{out}/{ep}-scene-timings.txt', 'w').write('\n'.join(f"{s['id']}: {s['start']:.2f}-{s['end']:.2f} s  voice at {s['voice']['at']:.2f} s" for s in tl['scenes']) + '\n')
subprocess.run(['tar', '-czf', f'{out}/{ep}-source.tar.gz', '--exclude=out', '--exclude=check', '--exclude=seg', '--exclude=audio.m4a', '--exclude=voice/raw', '-C', base, f'{slug}-charv1', '_kit', '_audit/build_charv1.py', f'_audit/seam-{slug}.js'] if os.path.exists(f'{base}/_audit/seam-{slug}.js') else ['tar', '-czf', f'{out}/{ep}-source.tar.gz', '--exclude=out', '--exclude=check', '--exclude=seg', '--exclude=audio.m4a', '--exclude=voice/raw', '-C', base, f'{slug}-charv1', '_kit', '_audit/build_charv1.py'], check=True)
for tag in ('16x9', '9x16'):
    print(tag, subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{out}/{ep}-{tag}.mp4']).decode().strip())
