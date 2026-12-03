#!/usr/bin/env python3
"""sync_cast.py: copy Character-Reference-v1/cast-all.json here and regenerate the R.CAST block in r90.js (central codes, values unchanged)."""
import json,shutil,os
H=os.path.dirname(os.path.abspath(__file__)); src='/Users/pongsakorn/OpenBot/Shared/Character-Reference-v1/cast-all.json'
shutil.copy(src,H+'/cast-all.json'); c=json.load(open(H+'/cast-all.json'))['characters']; s=open(H+'/r90.js').read()
i=s.index("  R.CAST = {"); j=s.index("  R.CAST.senior")
L=["  R.CAST = {","    // CENTRAL CAST: generated from cast-all.json (Character-Reference-v1) by sync_cast.py; do not hand-edit. Checked by check_cast.mjs."]+["    %s: %s,"%(x['id'],json.dumps(x['appearance'],ensure_ascii=False)) for x in c]+["  };\n  // legacy names used by older scene files (same people, central codes)\n"]
open(H+'/r90.js','w').write(s[:i]+"\n".join(L)+s[j:]); print(len(c),'central codes synced')
