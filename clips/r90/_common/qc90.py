#!/usr/bin/env python3
"""qc90.py <case dir> <out dir>: measured checks on the final MP4s of both sizes (ffprobe duration/streams, ebur128 loudness, per-scene frame-change stats,
static spans, one contact-sheet set per size). Writes <out>/qc.json and <out>/sheets/*.png. These are measurements and thumbnails for a person to look at;
they are not a watch-through and say nothing about sound quality."""
import glob, json, os, subprocess, sys
import numpy as np
from PIL import Image
case, out = map(os.path.abspath, sys.argv[1:3]); os.makedirs(f'{out}/sheets', exist_ok=True); rep = {}
def probe(f):
    j = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,codec_name,width,height,r_frame_rate,duration,nb_frames:format=duration', '-of', 'json', f]))
    return {'format_duration': float(j['format']['duration']), 'streams': [{k: s.get(k) for k in ('codec_type', 'codec_name', 'width', 'height', 'r_frame_rate', 'duration', 'nb_frames')} for s in j['streams']]}
def lufs(f):
    r = subprocess.run(['ffmpeg', '-nostats', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    i = r.rfind('Integrated loudness'); seg = r[i:i + 200]
    try: return float(seg.split('I:')[1].split('LUFS')[0])
    except Exception: return None
for sz in ('desktop', 'mobile'):
    slug = json.load(open(f'{case}/{sz}/clip.json'))['slug']; f = f'{case}/{sz}/out/{slug}-final.mp4'; tl = json.load(open(f'{case}/{sz}/timeline.json'))
    p = probe(f); p['lufs'] = lufs(f); p['file'] = os.path.basename(f)
    w, h = (160, 90) if sz == 'desktop' else (90, 160)
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'fps=10,scale={w}:{h},format=gray', '-f', 'rawvideo', '-'])
    fr = np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(np.int16); d = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))
    scenes = []
    for s in tl['scenes']:
        a, b = int(s['start'] * 10), min(len(d), int(s['end'] * 10)); seg = d[a:b]; run = best = 0; at = 0
        for k, v in enumerate(seg):
            run = run + 1 if v < 0.12 else 0
            if run > best: best, at = run, k - run + 1
        scenes.append({'id': s['id'], 'start': s['start'], 'end': s['end'], 'voice_at': s['voice']['at'], 'voice_dur': s['voice']['dur'], 'mean_change': round(float(seg.mean()), 2), 'longest_still_s': round(best / 10, 1), 'still_from_s': round(s['start'] + at / 10, 1)})
    p['scenes'] = scenes; p['overall_mean_change'] = round(float(d.mean()), 2); rep[sz] = p
    # contact sheets: one frame per second, 30 per sheet
    tmp = f'{out}/sheets/.{sz}'; os.makedirs(tmp, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-vf', f'fps=1,scale={480 if sz == "desktop" else 216}:-1', f'{tmp}/%03d.png'], check=True)
    fs = sorted(glob.glob(f'{tmp}/*.png')); tw, th = Image.open(fs[0]).size; cols = 6 if sz == 'desktop' else 10
    for si in range(0, len(fs), 30):
        grp = fs[si:si + 30]; rows = (len(grp) + cols - 1) // cols; sh = Image.new('RGB', (tw * cols, th * rows), 'black')
        for i, g in enumerate(grp): sh.paste(Image.open(g), ((i % cols) * tw, (i // cols) * th))
        sh.save(f'{out}/sheets/{sz}-{si:03d}s.png')
    for g in fs: os.remove(g)
    os.rmdir(tmp)
json.dump(rep, open(f'{out}/qc.json', 'w'), indent=1, ensure_ascii=False)
for sz in rep:
    print(sz, rep[sz]['format_duration'], 'LUFS', rep[sz]['lufs'], 'streams', [(s['codec_type'], s['codec_name'], s['width']) for s in rep[sz]['streams']])
    for s in rep[sz]['scenes']: print('  ', s['id'], f"{s['start']:.1f}-{s['end']:.1f} mean_change {s['mean_change']} longest_still {s['longest_still_s']}s from {s['still_from_s']}")
