#!/usr/bin/env python3
"""transcribe.py <case dir> <out.md>: Whisper large-v3 (faster-whisper, CPU) on each chosen scene take; table of script vs heard text and CER.
   Needs the venv python. This is a transcription check only: it cannot judge emotion, pronunciation of names, or music/voice balance."""
import json, os, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
case, out = sys.argv[1:3]; clip = json.load(open(case + '/desktop/clip.json')); strip = lambda s: re.sub(r'\[[^\]]*\]', '', s)
norm = lambda s: re.sub(r'[^฀-๿a-z0-9]', '', strip(s).lower())
def cer(a, b):
    p = list(range(len(b) + 1))
    for i in range(1, len(a) + 1):
        c = [i]
        for j in range(1, len(b) + 1): c.append(min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] != b[j - 1])))
        p = c
    return p[-1] / max(1, len(a))
m = WhisperModel('large-v3', device='cpu', compute_type='int8'); rows = []
for i, s in enumerate(clip['scenes'], 1):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{case}/voice/s{i}.flac', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    segs, _ = m.transcribe(np.frombuffer(raw, np.int16).astype(np.float32) / 32768, language='th', beam_size=5, condition_on_previous_text=False)
    heard = ''.join(x.text for x in segs).strip(); rows.append((i, s['id'], strip(s['say']).strip(), heard, cer(norm(s['say']), norm(heard))))
with open(out, 'w') as f:
    f.write('| ฉาก | CER | บทที่ส่งเสียง (ตัดแท็กอารมณ์) | Whisper ถอดได้ |\n|---|---|---|---|\n')
    for i, sid, say, heard, c in rows: f.write(f'| {i} {sid} | {c:.3f} | {say} | {heard} |\n')
print(open(out).read())
