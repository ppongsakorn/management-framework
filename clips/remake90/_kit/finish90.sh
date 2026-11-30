#!/bin/bash
# finish90.sh <slug>  : build -> render both sizes (render_par) -> finish.sh (sfx, WebM, poster) -> covers -> voice-only
R=/Users/pongsakorn/OpenBot/Agents/agent-65954c53-6916-43ca-a92f-dad83c66899e/repo/r90e-cc3/clips
export PLAYWRIGHT_MJS=/Users/pongsakorn/OpenBot/Agents/agent-f45f52be-eb3a-4805-9735-6f98beaf826d/tools/node-tools/node_modules/playwright/index.mjs
C=$R/remake90/$1/case; cd $R/remake90
for sz in desktop mobile; do python3 $R/_shared/no-skill/build.py $C/$sz | tail -1; done
for sz in desktop mobile; do node /Users/pongsakorn/OpenBot/Shared/clip-tools/render_par.mjs $C/$sz 8 > /tmp/cc3-rp-$1-$sz.log 2>&1 & done; wait
tail -1 /tmp/cc3-rp-$1-desktop.log
for sz in desktop mobile; do slug=$(python3 -c "import json;print(json.load(open('$C/$sz/clip.json'))['slug'])"); python3 $C/sfx.py $C/$sz $C/$sz/out/$slug.mp4 $C/$sz/out/$slug-final.mp4 | tail -1; done
node $R/remake90/_kit/cover.mjs $C 2>&1 | grep -iE "error" 
# voice only (the chosen takes at their timeline offsets, no music, no effects)
python3 - $C <<'PY'
import json,subprocess,sys
c=sys.argv[1]; tl=json.load(open(c+'/desktop/timeline.json')); a=['ffmpeg','-v','error','-y']; f=[]
for i,s in enumerate(tl['scenes']): a+=['-i',c+'/desktop/'+s['voice']['file']]; ms=int(s['voice']['at']*1000); f.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{i}]')
n=len(tl['scenes']); f.append(''.join(f'[v{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad,atrim=0:{tl["duration"]}[a]')
subprocess.run(a+['-filter_complex',';'.join(f),'-map','[a]','-c:a','aac','-b:a','160k',c+'/desktop/out/voice-only.m4a'],check=True); print('voice-only ok')
PY
