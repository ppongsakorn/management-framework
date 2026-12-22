// cover-batch.mjs <size dir> <out png> <t> <title> <framework> : poster = a story frame at t (scene text hidden) + the clip title as a sticker.
const { chromium } = await import(process.env.PLAYWRIGHT_MJS || '/opt/node-tools/node_modules/playwright/index.mjs');
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const dir = path.resolve(process.argv[2]), outPng = path.resolve(process.argv[3]), at = +process.argv[4], title = process.argv[5], fw = process.argv[6] || '', fsz = +(process.argv[7] || 0);
// optional argv[8] 'titleX,titleWidth,frameworkX' moves the title sticker (e.g. to keep a character's pin clear); default = centred
const tl = JSON.parse(fs.readFileSync(dir + '/timeline.json')); const W = tl.width, H = tl.height, V = H > W;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.m4a': 'audio/mp4' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
await new Promise((r) => srv.on('listening', r));
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?capture`); await pg.evaluate(() => window.__ready);
await pg.evaluate((t) => window.__frameAt(t), at);
const [tx, tw, fx] = (process.argv[8] || '').split(',').map((v) => +v || 0);
await pg.evaluate(({ V, title, fw, fsz, tx, tw, fx }) => {
  document.querySelectorAll('#stage .t, #stage .tape, #stage .stamp').forEach((e) => { e.style.display = 'none'; });
  const st = document.querySelector('#stage');
  const el = document.createElement('p'); el.className = 'sticker'; el.innerHTML = title;
  el.style.cssText = `font-size:${fsz || (V ? 98 : 96)}px;white-space:normal;text-align:center;line-height:1.12;width:${tw || (V ? 940 : 1500)}px;transform:translate(${tx || (V ? 540 : 960)}px,${V ? 420 : 175}px) translate(-50%,-50%) rotate(-2deg);z-index:50`;
  st.appendChild(el);
  if (fw) { const p = document.createElement('p'); p.textContent = fw; p.style.cssText = `position:absolute;left:0;top:0;font-weight:700;font-size:${V ? 64 : 58}px;background:#1D2430;color:#fff;padding:8px 36px 16px;border-radius:20px;box-shadow:8px 8px 0 #E5402F;white-space:nowrap;transform:translate(${fx || (V ? 540 : 960)}px,${V ? 640 : 345}px) translate(-50%,-50%) rotate(1deg);z-index:50`; st.appendChild(p); }
}, { V, title, fw, fsz, tx, tw, fx });
await pg.screenshot({ path: outPng });
await br.close(); srv.close();
