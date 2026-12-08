// COVER_LEFT=<px> moves the title band. cover.mjs <case dir> <desktop|mobile> <t> <out.png> <l1> [l2] [pos]  = ../../_common/cover90.mjs plus window.__cover (hook scene draws its cover layout; never used in the video)
// Renders the real scene at clip time t, then lays the episode's conflict as a big title band on top (inside the 9:16 safe zone), writes a PNG.
const { chromium } = await import(process.env.PLAYWRIGHT_MJS);
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const [, , caseDir, sz, tS, out, l1, l2 = '', pos = 'top'] = process.argv;
const dir = path.resolve(caseDir, sz), tl = JSON.parse(fs.readFileSync(dir + '/timeline.json')), W = tl.width, H = tl.height, V = H > W;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: W, height: H } });
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?capture`); await pg.evaluate(() => window.__ready); await pg.evaluate(() => { window.__cover = 1; }); await pg.evaluate((t) => window.__frameAt(t), +tS);
if (process.env.COVER_CAM) { const [cx, cy, z] = process.env.COVER_CAM.split(',').map(Number); await pg.evaluate(({ cx, cy, z, W, H }) => { const vw = W / z, vh = H / z; document.querySelectorAll('svg.w').forEach((sv) => sv.setAttribute('viewBox', (cx - vw / 2) + ' ' + (cy - vh / 2) + ' ' + vw + ' ' + vh)); }, { cx, cy, z, W, H }); }
if (process.env.COVER_DY) { await pg.evaluate((dy) => { document.querySelectorAll('svg.w').forEach((sv) => { const v = sv.getAttribute('viewBox').split(' ').map(Number); sv.setAttribute('viewBox', v[0] + ' ' + (v[1] - dy * v[3] / sv.getAttribute('height')) + ' ' + v[2] + ' ' + v[3]); }); }, +process.env.COVER_DY); }
await pg.evaluate(({ l1, l2, pos, V, W, H, left }) => {
  const top = pos === 'top' ? (V ? 270 : 70) : pos === 'bottom' ? (V ? H - 700 : H - 330) : (V ? 640 : 330);
  const d = document.createElement('div');
  d.style.cssText = `position:absolute;${left !== '' ? 'left:' + left : 'left:' + (V ? 60 : 90)}px;top:${top}px;max-width:${W - (V ? 240 : 180)}px;z-index:99;font-family:"IBM Plex Sans Thai",sans-serif;font-weight:700;background:#FFC21A;color:#1D2430;border:8px solid #1D2430;border-radius:26px;box-shadow:12px 14px 0 #1D2430;padding:${V ? 18 : 16}px ${V ? 34 : 44}px ${V ? 26 : 24}px;transform:rotate(-2deg);line-height:1.12`;
  d.innerHTML = `<div style="font-size:${V ? 92 : 104}px">${l1}</div>` + (l2 ? `<div style="font-size:${V ? 64 : 70}px;color:#E5402F;margin-top:6px">${l2}</div>` : '');
  document.getElementById('stage').appendChild(d);
}, { l1, l2, pos, V, W, H, left: process.env.COVER_LEFT || '' });
await pg.screenshot({ path: out }); await br.close(); srv.close();
