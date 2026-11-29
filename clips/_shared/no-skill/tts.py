# tts.py [--ts] <scene:take> …  e.g. python3 tts.py --ts 1:a 2:a   (run inside the clip set folder; needs ELEVENLABS_API_KEY)
# --ts asks ElevenLabs for the audio WITH character timings (/with-timestamps) and keeps them next to the take as
# voice/raw/s<N>_<take>.align.json, so align.py can write words.json without Whisper (the slow step on a CPU).
import base64, json, os, sys, urllib.request
args = sys.argv[1:]; ts = '--ts' in args; args = [a for a in args if a != '--ts']
clip = json.load(open('desktop/clip.json')); v = clip['voice']
os.makedirs('voice/raw', exist_ok=True)
for arg in args:
    i, take = arg.split(':'); s = clip['scenes'][int(i) - 1]
    out = f'voice/raw/s{i}_{take}.mp3'
    body = json.dumps({'text': s['say'], 'model_id': v['model_id']}).encode()
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{v['voice_id']}{'/with-timestamps' if ts else ''}?output_format=mp3_44100_192"
    hdr = {'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json', 'Accept': 'application/json' if ts else 'audio/mpeg'}
    for attempt in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, data=body, headers=hdr), timeout=300) as r:
                if ts:
                    d = json.load(r); open(out, 'wb').write(base64.b64decode(d['audio_base64']))
                    json.dump(d['alignment'], open(out[:-4] + '.align.json', 'w'), ensure_ascii=False)
                else:
                    open(out, 'wb').write(r.read())
                print('ok', out, r.headers.get('x-character-count') or r.headers.get('character-cost'), flush=True); break
        except urllib.error.HTTPError as e:
            print('ERR', out, e.code, e.read()[:300], flush=True); break
        except Exception as e:  # dropped connection: retry
            print('retry', out, type(e).__name__, flush=True)
