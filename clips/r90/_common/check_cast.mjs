// check_cast.mjs: every central code in cast-all.json must be drawn by R90 with identical values AND render the same SVG as rig-reference.js + rig-extensions.js
// usage: PLAYWRIGHT_MJS=... node check_cast.mjs   (exit 1 on any difference)
const { chromium } = await import(process.env.PLAYWRIGHT_MJS);
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const H = path.dirname(fileURLToPath(import.meta.url)), REF = '/Users/pongsakorn/OpenBot/Shared/Character-Reference-v1';
const all = JSON.parse(fs.readFileSync(REF + '/cast-all.json')).characters;
const br = await chromium.launch(); const pg = await br.newPage();
await pg.setContent('<body></body>');
await pg.addScriptTag({ content: 'window.window=window;' });
await pg.addScriptTag({ content: fs.readFileSync(path.join(H, '../ep11-kanban/case/cf.js'), 'utf8') });
await pg.addScriptTag({ content: fs.readFileSync(path.join(H, 'r90.js'), 'utf8') });
const mine = await pg.evaluate(() => { const o = {}; for (const k of Object.keys(window.R90.CAST)) o[k] = window.R90.personSVG('x', window.R90.CAST[k]); return { svg: o, cast: JSON.parse(JSON.stringify(window.R90.CAST)) }; });
// the reference drawing, loaded in a clean page
const pr = await br.newPage(); await pr.setContent('<body></body>');
await pr.addScriptTag({ content: fs.readFileSync(path.join(H, '../ep11-kanban/case/cf.js'), 'utf8') });
await pr.addScriptTag({ content: fs.readFileSync(REF + '/rig-reference.js', 'utf8') });
await pr.addScriptTag({ content: fs.readFileSync(REF + '/rig-extensions.js', 'utf8') });
const ref = await pr.evaluate((all) => Object.fromEntries(all.map((c) => [c.id, window.RIG.personSVG('x', c.appearance)])), all);
let bad = 0;
for (const c of all) {
  const a = JSON.stringify(Object.entries(c.appearance).sort()), b = JSON.stringify(Object.entries(mine.cast[c.id] || {}).sort());
  const norm = (x) => x.replace(/ class="x-[a-z0-9]+"/g, ''); // R90 only adds animation class names (blink/brows); drawing must be identical
  const vals = a === b, same = norm(mine.svg[c.id]) === norm(ref[c.id]);
  if (!same && c.id==='__none') { const A=norm(mine.svg[c.id]),B=norm(ref[c.id]); let i=0; while(A[i]===B[i]) i++; console.log('first diff at',i,'\nMINE',A.slice(i-60,i+160),'\nREF ',B.slice(i-60,i+160)); }
  if (!vals || !same) { bad++; console.log('DIFF', c.id, 'values', vals ? 'same' : 'DIFFERENT', 'svg', same ? 'same' : 'DIFFERENT'); } else console.log('ok  ', c.id);
}
await br.close(); console.log(bad ? bad + ' codes differ' : 'all ' + all.length + ' central codes: values equal'); process.exit(bad ? 1 : 0);
