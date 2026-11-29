// cover-text.mjs <size dir> <out png>: the poster for EP.27 — the opening scene at 15 s (praise chat + empty booking slot)
// without the scene's own note and question, plus the cover text "ชมว่าอร่อย = สั่งซ้ำ?". finish with cover-text.py (resize to webp).
const { chromium } = await import(process.env.PLAYWRIGHT_MJS || '/opt/node-tools/node_modules/playwright/index.mjs');
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const dir = path.resolve(process.argv[2]), outPng = path.resolve(process.argv[3]);
const tl = JSON.parse(fs.readFileSync(dir + '/timeline.json')); const W = tl.width, H = tl.height, V = H > W;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.m4a': 'audio/mp4' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
await new Promise((r) => srv.on('listening', r));
const port = srv.address().port;
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await pg.goto(`http://127.0.0.1:${port}/index.html?capture`); await pg.evaluate(() => window.__ready);
await pg.evaluate((t) => window.__frameAt(t), 15);
await pg.evaluate(({ V }) => {
  document.querySelectorAll('.hk-n, .hk-q').forEach((e) => { e.style.display = 'none'; });
  const el = document.createElement('p'); el.className = 'sticker';
  el.textContent = 'ชมว่าอร่อย = สั่งซ้ำ?';
  el.style.cssText = `font-size:${V ? 92 : 110}px;white-space:normal;text-align:center;width:${V ? 900 : 1300}px;transform:translate(${V ? 540 : 960}px,${V ? 1190 : 830}px) translate(-50%,-50%) rotate(-2deg);z-index:50`;
  document.querySelector('#stage').appendChild(el);
}, { V });
await pg.screenshot({ path: outPng });
await br.close(); srv.close();
