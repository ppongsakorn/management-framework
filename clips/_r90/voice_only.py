#!/usr/bin/env python3
"""voice_only.py <size dir> <out.m4a>: the narration alone (scene voice files at their timeline positions, no music, no effects)."""
import json, subprocess, sys
d, out = sys.argv[1:3]; tl = json.load(open(f'{d}/timeline.json')); sc = tl['scenes']; args = ['ffmpeg', '-v', 'error', '-y']; f = []
for i, s in enumerate(sc):
    args += ['-i', f"{d}/{s['voice']['file']}"]; ms = int(s['voice']['at'] * 1000); f.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{i}]')
f.append(''.join(f'[v{i}]' for i in range(len(sc))) + f'amix=inputs={len(sc)}:normalize=0,apad,atrim=0:{tl["duration"]}[a]')
subprocess.run(args + ['-filter_complex', ';'.join(f), '-map', '[a]', '-c:a', 'aac', '-b:a', '192k', out], check=True); print(out)
