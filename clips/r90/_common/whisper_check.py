#!/usr/bin/env python3
"""whisper_check.py <case dir> [take a]: transcribe each chosen take with mlx-whisper large-v3 and print CER vs the script (tags removed).
Only a text check: it says nothing about emotion, pronunciation or music balance (a person has to listen). Writes voice/whisper-check.json."""
import json, os, re, subprocess, sys, numpy as np, mlx_whisper
d = sys.argv[1]; take = sys.argv[2] if len(sys.argv) > 2 else 'a'; os.chdir(d)
clip = json.load(open('desktop/clip.json')); out = {}
norm = lambda s: re.sub(r'[^฀-๿a-z0-9]', '', re.sub(r'\[[^\]]*\]', '', s).lower())
def cer(a, b):
    a, b = norm(a), norm(b); dd = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        p, dd[0] = dd[0], i
        for j, cb in enumerate(b, 1): p, dd[j] = dd[j], min(dd[j] + 1, dd[j - 1] + 1, p + (ca != cb))
    return dd[len(b)] / max(1, len(a))
for i, s in enumerate(clip['scenes'], 1):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'voice/raw/s{i}_{take}.mp3', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    r = mlx_whisper.transcribe(np.frombuffer(raw, np.int16).astype(np.float32) / 32768, path_or_hf_repo='mlx-community/whisper-large-v3-mlx', language='th', condition_on_previous_text=False)
    c = cer(s['say'], r['text']); out[str(i)] = {'id': s['id'], 'cer': round(c, 3), 'heard': r['text'].strip()}
    print(i, s['id'], 'CER', round(c, 3), '|', r['text'].strip()[:140], flush=True)
json.dump(out, open('voice/whisper-check.json', 'w'), ensure_ascii=False, indent=1)
