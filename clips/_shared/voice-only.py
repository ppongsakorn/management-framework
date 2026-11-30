#!/usr/bin/env python3
"""The narration alone, placed on the timeline (no music, no effects). python3 voice-only.py <size dir> <out.m4a>"""
import json, subprocess, sys
d, out = sys.argv[1:3]
tl = json.load(open(f'{d}/timeline.json')); args = ['ffmpeg', '-loglevel', 'error', '-y']; fl = []; labs = []
for i, s in enumerate(tl['scenes']):
    args += ['-i', f'{d}/{s["voice"]["file"]}']; ms = int(s['voice']['at'] * 1000)
    fl.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=mono,adelay={ms}[v{i}]'); labs.append(f'[v{i}]')
fl.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,apad,atrim=0:{tl["duration"]}[a]')
subprocess.run(args + ['-filter_complex', ';'.join(fl), '-map', '[a]', '-c:a', 'aac', '-b:a', '160k', out], check=True); print(out)
