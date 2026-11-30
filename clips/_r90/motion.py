#!/usr/bin/env python3
"""motion.py <mp4> [<mp4> ...]: frame-difference measurement (NOT a viewing of the video). Samples 10 frames a second at 192x108 / 108x192 grey,
   prints per file: duration, share of 0.1 s steps with visible change, the longest run with (almost) no change, and the 5 quietest 1 s windows."""
import subprocess, sys, json
import numpy as np
out = {}
for f in sys.argv[1:]:
    info = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'json', f]))['streams'][0]
    w, h = (192, 108) if info['width'] > info['height'] else (108, 192)
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'fps=10,scale={w}:{h},format=gray', '-f', 'rawvideo', '-'])
    fr = np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(np.float32)
    d = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))
    moving = d > 0.12; run = best = 0; bi = 0
    for i, m in enumerate(~moving):
        run = run + 1 if m else 0
        if run > best: best, bi = run, i
    win = np.convolve(d, np.ones(10) / 10, mode='valid'); q = np.argsort(win)[:5]
    out[f] = {'frames10fps': len(fr), 'seconds': round(len(fr) / 10, 1), 'moving_steps_pct': round(100 * moving.mean(), 1), 'longest_still_s': round(best / 10, 1), 'longest_still_ends_at_s': round((bi + 1) / 10, 1), 'quietest_1s_windows_start_s': sorted(round(x / 10, 1) for x in q), 'mean_diff': round(float(d.mean()), 2)}
    print(f, json.dumps(out[f], ensure_ascii=False))
