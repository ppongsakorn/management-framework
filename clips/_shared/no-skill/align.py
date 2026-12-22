# align.py <clip set dir> [--take a] [--check small|medium|large-v3]
# words.json from ElevenLabs character timings (tts.py --ts), no Whisper: each spoken character becomes a "word" with
# its start/end, which is what runtime.js and HEARD need (they search the joined text). Chosen take → voice/s<N>.flac.
# --check runs a quick Whisper pass only to print a CER per scene, so the owner still knows where to listen first
# (Whisper still cannot hear a dropped consonant cluster; the owner listens to names either way).
import json, os, re, subprocess, sys
d = sys.argv[1]; os.chdir(d); a = sys.argv[2:]
take = a[a.index('--take') + 1] if '--take' in a else 'a'
# per-scene choice kept in voice/takes.json ({"4": "b"}), so a re-run keeps the takes picked by ear or by the check
per = json.load(open('voice/takes.json')) if os.path.exists('voice/takes.json') else {}
check = a[a.index('--check') + 1] if '--check' in a else None
clip = json.load(open('desktop/clip.json'))
strip = lambda s: re.sub(r'\[[^\]]*\]', '', s)
out = {}
for i, s in enumerate(clip['scenes'], 1):
    base = f'voice/raw/s{i}_{per.get(str(i), take)}'; al = json.load(open(base + '.align.json'))
    ch, st, en = al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']
    words, depth = [], 0
    for c, s0, e0 in zip(ch, st, en):
        if c == '[': depth += 1
        if depth == 0 and c.strip() and c not in '…“”"?!,.': words.append({'w': c, 's': round(s0, 3), 'e': round(e0, 3)})
        if c == ']': depth = max(0, depth - 1)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', base + '.mp3', '-ar', '44100', '-ac', '1', f'voice/s{i}.flac'], check=True)
    out[str(i)] = {'text': s['say'], 'take': os.path.basename(base) + '.mp3', 'heard': strip(s['say']).strip(), 'source': 'elevenlabs-alignment', 'words': words}
    print(i, s['id'], len(words), 'chars', round(words[-1]['e'], 2) if words else 0, 's')
json.dump(out, open('voice/words.json', 'w'), ensure_ascii=False, indent=1)
if check:
    import numpy as np
    from faster_whisper import WhisperModel
    m = WhisperModel(check, device='cpu', compute_type='int8')
    norm = lambda s: re.sub(r'[^฀-๿a-z0-9]', '', strip(s).lower())
    def cer(x, y):
        x, y = norm(x), norm(y); dd = list(range(len(y) + 1))
        for p, cx in enumerate(x, 1):
            prev, dd[0] = dd[0], p
            for q, cy in enumerate(y, 1): prev, dd[q] = dd[q], min(dd[q] + 1, dd[q - 1] + 1, prev + (cx != cy))
        return dd[len(y)] / max(1, len(x))
    for i, s in enumerate(clip['scenes'], 1):
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'voice/s{i}.flac', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
        segs, _ = m.transcribe(np.frombuffer(raw, np.int16).astype(np.float32) / 32768, language='th', beam_size=1)
        txt = ''.join(x.text for x in segs); c = cer(s['say'], txt); out[str(i)]['cer'] = round(c, 3); out[str(i)]['heard_check'] = txt
        print('check', i, s['id'], 'CER', round(c, 3), '(listen first)' if c > 0.15 else '')
    json.dump(out, open('voice/words.json', 'w'), ensure_ascii=False, indent=1)
