#!/usr/bin/env python3
"""check90.py <case dir> <outdir>: measurements on the FINAL mp4 files (both sizes) -> <outdir>/metrics.json and key-frame sheets.
   ffprobe length/size/frames, ebur128 loudness and true peak, voice-vs-mix offset (envelope correlation), frame-to-frame differences (jumps, still stretches),
   16 key frames per size taken from the final file. Does not and cannot judge sound by ear."""
import json, subprocess, sys, os, numpy as np
from PIL import Image
case, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True)
tl = json.load(open(case + '/desktop/timeline.json')); SR = 16000
def pcm(args): return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error'] + args + ['-ac', '1', '-ar', str(SR), '-f', 's16le', '-']), np.int16).astype(np.float32) / 32768
N = int(tl['duration'] * SR) + SR; voice = np.zeros(N, np.float32)
for s in tl['scenes']:
    a = pcm(['-i', case + '/desktop/' + s['voice']['file']]); o = int(s['voice']['at'] * SR); voice[o:o + len(a)] += a[:N - o]
env = lambda x: np.sqrt(np.convolve(x ** 2, np.ones(160) / 160, 'valid')[::160])
M = {}
for sz, (w, h) in (('desktop', (192, 108)), ('mobile', (108, 192))):
    slug = json.load(open(f'{case}/{sz}/clip.json'))['slug']; f = f'{case}/{sz}/out/{slug}-final.mp4'
    pr = subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=codec_type,codec_name,width,height,nb_frames', '-of', 'json', f]); pj = json.loads(pr)
    v = [s for s in pj['streams'] if s['codec_type'] == 'video'][0]; hasA = any(s['codec_type'] == 'audio' for s in pj['streams'])
    lu = subprocess.run(['ffmpeg', '-nostats', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[-1]
    import re; I = re.search(r'I:\s+(-?[0-9.]+) LUFS', lu); P = re.search(r'Peak:\s+(-?[0-9.]+) dBFS', lu)
    mix = pcm(['-i', f])[:N]; mix = np.pad(mix, (0, N - len(mix))); ev, em = env(voice), env(mix); n = min(len(ev), len(em)); ev, em = ev[:n] - ev[:n].mean(), em[:n] - em[:n].mean()
    best = max(((float(np.dot(ev[max(0, -l):n - max(0, l)], em[max(0, l):n - max(0, -l)]) / (np.linalg.norm(ev) * np.linalg.norm(em))), l) for l in range(-60, 61)))
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'scale={w}:{h}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-']); fr = np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(np.float32)
    d = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2)); still = d < 0.02; run = 0; st = []
    for i, x in enumerate(still):
        run = run + 1 if x else 0
        if run == 60: st.append(round((i - 59) / 30, 1))
    M[sz] = {'file': os.path.basename(f), 'duration_s': float(pj['format']['duration']), 'width': v['width'], 'height': v['height'], 'frames': int(v['nb_frames']), 'has_audio': hasA, 'lufs': float(I.group(1)) if I else None, 'true_peak_dbfs': float(P.group(1)) if P else None,
             'voice_offset_ms': best[1] * 10, 'voice_corr': round(best[0], 2), 'biggest_jumps_s': sorted(round(float(i / 30), 2) for i in np.argsort(d)[::-1][:6]), 'still_over_2s_from_s': st, 'mean_frame_diff': round(float(d.mean()), 3)}
    sc = tl['scenes']; T = []
    for s in sc: a, b = s['start'], s['end']; T += [a + 0.2 * (b - a), a + 0.5 * (b - a), a + 0.85 * (b - a)]
    T = [round(min(t, tl['duration'] - 0.3), 1) for t in T] + [round(tl['duration'] - 1.0, 1)]
    cols, (tw, th) = (4, (480, 270)) if sz == 'desktop' else (8, (240, 427)); sh = Image.new('RGB', (tw * cols, th * ((len(T) + cols - 1) // cols)), 'black')
    for i, t in enumerate(T):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', f, '-frames:v', '1', '-vf', f'scale={tw}:{th}', '/tmp/cc3-kf.png'], check=True); sh.paste(Image.open('/tmp/cc3-kf.png'), ((i % cols) * tw, (i // cols) * th))
    sh.save(f'{out}/key-frames-{sz}.png'); M[sz]['key_frame_times_s'] = T
M['scenes'] = [{'id': s['id'], 'start_s': round(s['start'], 2), 'end_s': round(s['end'], 2), 'voice_at_s': round(s['voice']['at'], 2), 'voice_dur_s': s['voice']['dur']} for s in tl['scenes']]
json.dump(M, open(out + '/metrics.json', 'w'), ensure_ascii=False, indent=1); print(json.dumps({k: M[k] for k in ('desktop', 'mobile')}, ensure_ascii=False, indent=1)[:1800])
