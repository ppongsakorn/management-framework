# EP62 variant of no-skill/build.py: same output, plus music.dips in clip.json (music cut or lowered between two spoken words).
# timeline.json + audio.m4a for one size folder, from clip.json and voice/s<N>.flac + voice/words.json
# scene i: start = previous end; voice.at = start + lead; end = voice.at + dur + tail (frame-aligned). words are absolute seconds.
import json, subprocess, sys, os
d=sys.argv[1]; c=json.load(open(f'{d}/clip.json')); W=json.load(open(f'{d}/voice/words.json')); fps=c.get('fps',30)
fr=lambda x: round(x*fps)/fps
dur=lambda f: float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
t=0; sc=[]
for i,s in enumerate(c['scenes'],1):
    vd=dur(f'{d}/voice/s{i}.flac'); at=fr(t+s.get('lead',c.get('lead',.3))); end=fr(at+vd+s.get('tail',c.get('tail',.5)))
    sc.append({'id':s['id'],'index':i,'say':s['say'],'start':round(t,3),'end':end,'voice':{'file':f'voice/s{i}.flac','at':at,'dur':round(vd,3)},
               'words':[{'w':w['w'],'s':round(at+w['s'],3),'e':round(at+w['e'],3)} for w in W[str(i)]['words']]})
    t=end
tl={k:c[k] for k in ('title','slug','lang','width','height','fps','captions','xfade','cue_lead') if k in c}; tl['duration']=round(t,3); tl['scenes']=sc
json.dump(tl,open(f'{d}/timeline.json','w'),ensure_ascii=False,indent=1)

import re
nm = lambda s: re.sub(r'[^\w\u0e00-\u0e7f]', '', s.lower()).replace('_', '')
def cue_time(sid, cue, edge):
    s = next(x for x in sc if x['id'] == sid); cat, own = '', []
    for i, w in enumerate(s['words']):
        n = nm(w['w']); cat += n; own += [i] * len(n)
    k = cat.find(nm(cue)); assert k >= 0, (sid, cue)
    w = s['words'][own[k]]; return w['s'] if edge == 'start' else w['e']
dip = []
for dp in c['music'].get('dips', []):
    a = cue_time(dp['scene'], dp['cue'], dp.get('edge', 'start')) + dp.get('dt', 0)
    if 'to' in dp: b = cue_time(dp['scene'], dp['to']['cue'], dp['to'].get('edge', 'end')) + dp['to'].get('dt', 0)
    else: b = next(x for x in sc if x['id'] == dp['scene'])['end'] + 0.2
    g = dp.get('gain', 0.2); dip.append(f"(1-{1-g}*clip((t-{a:.3f})/0.35,0,1)*clip(({b:.3f}-t)/0.35,0,1))"); print('music dip', dp['scene'], round(a, 2), '->', round(b, 2), 'gain', g)
dipf = (",volume='" + '*'.join(dip) + "':eval=frame") if dip else ''
args=['ffmpeg','-v','error','-y']; f=[]
for i,s in enumerate(sc): args+=['-i',f"{d}/{s['voice']['file']}"]; ms=int(s['voice']['at']*1000); f.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{i}]')
n=len(sc); m=c['music']; args+=['-stream_loop','-1','-i',f"{d}/{m['file']}"]
f.append(''.join(f'[v{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad,atrim=0:{t},asplit=2[vo][sc]')
f.append(f"[{n}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{t},volume={m.get('gain_db',-14)}dB,afade=t=out:st={max(0,t-2)}:d=2{dipf}[mu]")
f.append('[mu][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[md]' if m.get('duck') else '[mu]anull[md]')
f.append('[vo][md]amix=inputs=2:normalize=0[a]')
subprocess.run(args+['-filter_complex',';'.join(f),'-map','[a]','-c:a','aac','-b:a','192k',f'{d}/audio.m4a'],check=True)
print(d,'duration',round(t,2),'s')
