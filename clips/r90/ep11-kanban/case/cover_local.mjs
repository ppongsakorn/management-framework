// cover_local.mjs <case dir> <desktop|mobile> <t> <out.png> <line1> <line2> <left> <top> <fs1> <fs2>
// Like _common/cover90.mjs but hides the "Kanban" name tag (the cover has its own title) and takes an explicit position/size so the title sits on empty wall, not on people.
const { chromium } = await import(process.env.PLAYWRIGHT_MJS);
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const [, , caseDir, sz, tS, out, l1, l2, left, top, fs1, fs2] = process.argv;
const dir = path.resolve(caseDir, sz), tl = JSON.parse(fs.readFileSync(dir + '/timeline.json')), W = tl.width, H = tl.height;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: W, height: H } });
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?capture`); await pg.evaluate(() => window.__ready); await pg.evaluate((t) => window.__frameAt(t), +tS);
if (process.env.COVER_CAM) { const [cx, cy, z] = process.env.COVER_CAM.split(',').map(Number); await pg.evaluate(({ cx, cy, z, W, H }) => { const vw = W / z, vh = H / z; document.querySelectorAll('svg.w').forEach((sv) => sv.setAttribute('viewBox', (cx - vw / 2) + ' ' + (cy - vh / 2) + ' ' + vw + ' ' + vh)); }, { cx, cy, z, W, H }); }
await pg.evaluate(({ l1, l2, left, top, fs1, fs2 }) => {
  document.querySelectorAll('.r90tag').forEach((e) => { e.style.display = 'none'; });
  const d = document.createElement('div');
  d.style.cssText = `position:absolute;left:${left}px;top:${top}px;z-index:99;font-family:"IBM Plex Sans Thai",sans-serif;font-weight:700;background:#FFC21A;color:#1D2430;border:8px solid #1D2430;border-radius:26px;box-shadow:12px 14px 0 #1D2430;padding:16px 38px 24px;transform:rotate(-2deg);line-height:1.12;white-space:nowrap`;
  d.innerHTML = `<div style="font-size:${fs1}px">${l1}</div><div style="font-size:${fs2}px;color:#E5402F;margin-top:6px">${l2}</div>`;
  document.getElementById('stage').appendChild(d);
}, { l1, l2, left, top, fs1, fs2 });
await pg.screenshot({ path: out }); await br.close(); srv.close();
