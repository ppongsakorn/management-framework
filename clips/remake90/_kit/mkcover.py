import re,os,sys
# mkcover.py <slug> <script file>: write cover.html + links for one episode
slug,sf=sys.argv[1:3]; base=os.path.dirname(os.path.abspath(__file__))+'/..'
idx=open(f'{base}/{slug}/case/index.html',encoding='utf8').read(); style=re.search(r'<style>.*?</style>',idx,re.S).group(0)
script=open(sf,encoding='utf8').read()
html='<!doctype html>\n<html lang="th"><head><meta charset="utf-8"><title>cover</title>\n'+style+'\n</head><body><div id="stage" style="width:100vw;height:100vh"></div>\n<script src="cf.js"></script><script src="rig.js"></script><script src="world.js"></script><script src="coverkit.js"></script>\n<script>\nconst R = window.RIG;\n'+script+'\n</script></body></html>\n'
open(f'{base}/{slug}/case/cover.html','w',encoding='utf8').write(html)
for sz in ('desktop','mobile'):
    for n,t in {'coverkit.js':'../../../_kit/coverkit.js','cover.html':'../cover.html'}.items():
        p=f'{base}/{slug}/case/{sz}/{n}'
        if os.path.lexists(p): os.remove(p)
        os.symlink(t,p)
print('cover written')
