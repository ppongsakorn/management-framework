"""sfx_base.py: sound effects for a remake-90s episode. A case's sfx.py sets CUES = [(scene id, sound, gain, spoken word(s)...), ...] and calls run(CUES).
   Same method as EP13's sfx.py: library sounds from clips/_shared/sound (a case's own sound/ folder wins), each placed on a spoken word
   (timeline.json words are absolute clip seconds), a soft 'drop' at each scene start, loudnorm to -14 LUFS.
   usage from the case: python3 sfx.py <size dir> <in.mp4> <out.mp4>"""
import json, os, re, subprocess, sys
def run(CUES, skip_drop=('hook',)):
    d, src, out = sys.argv[1:4]
    HERE = os.path.dirname(os.path.abspath(sys.argv[0])); SND = os.path.join(HERE, '..', '..', '..', '_shared', 'sound')
    CMN = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sound')   # page_flip, spoon_clink, chair_scrape, lift_ding (from EP13)
    snd = lambda k: next((q for q in (os.path.join(HERE, 'sound', k + '.mp3'), os.path.join(CMN, k + '.mp3'), os.path.join(SND, k + '.mp3')) if os.path.exists(q)), os.path.join(SND, k + '.mp3'))
    tl = json.load(open(f'{d}/timeline.json')); lead = tl.get('cue_lead', 0.08)
    nm = lambda s: re.sub(r'[^\w฀-๿]', '', s.lower()).replace('_', '')
    S = {s['id']: s for s in tl['scenes']}
    def T(sid, *alts):
        s = S[sid]; cat, own = '', []
        for i, w in enumerate(s['words']):
            n = nm(w['w']); cat += n; own += [i] * len(n)
        for a in alts:
            k = cat.find(nm(a))
            if k >= 0: return s['words'][own[k]]['s'] - lead
        print('NOT HEARD', sid, alts); return s['voice']['at'] + 0.5
    fx = []
    for sid in S:
        if sid not in skip_drop: fx.append(('drop_1', S[sid]['start'] + .12, .22))
    for sid, k, g, *w in CUES: fx.append((k, T(sid, *w), g))
    args, filt, labs = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src], [], ['[0:a]']
    for i, (k, t, g) in enumerate(fx, 1):
        args += ['-i', snd(k)]; ms = max(0, int(t * 1000))
        filt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g},adelay={ms}|{ms}[e{i}]'); labs.append(f'[e{i}]')
    filt.append(f'{"".join(labs)}amix=inputs={len(labs)}:normalize=0,atrim=0:{tl["duration"]},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]')
    subprocess.run(args + ['-filter_complex', ';'.join(filt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
    print(out, len(fx), 'effects')
