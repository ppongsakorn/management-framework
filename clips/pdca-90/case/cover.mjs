const { chromium } = await import(process.env.PLAYWRIGHT_MJS);
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve(process.argv[2]);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
const br = await chromium.launch();
for (const [n, w, h] of [['desktop', 1920, 1080], ['mobile', 1080, 1920]]) {
  const pg = await br.newPage({ viewport: { width: w, height: h } }); pg.on('pageerror', (e) => console.error('PAGE ERROR', e.message)); pg.on('console', (m) => { if (m.type() === 'error') console.error('console', m.text()); });
  await pg.goto(`http://127.0.0.1:${srv.address().port}/cover.html`); await pg.evaluate(() => document.fonts.ready); await pg.waitForFunction(() => window.__done); await pg.waitForTimeout(500);
  await pg.screenshot({ path: `/tmp/ep02/cover_${n}.png` });
  const r = await pg.evaluate(({ w, h }) => { const b = (s) => document.querySelector(s).getBoundingClientRect(), t = b('.title'), tg = b('.tag'), o = {}; for (const s of ['.bd-b32', '.bd-k12', '.bd-tgl', '.bd-b40', '.ow-hd', '.hs-hd', '.ck-hd', '.cbd', '.bks']) { const x = b(s); for (const [nm, bb] of [['title', t], ['tag', tg]]) { const ox = Math.min(bb.right, x.right) - Math.max(bb.left, x.left), oy = Math.min(bb.bottom, x.bottom) - Math.max(bb.top, x.top); o[nm + ' x ' + s] = ox > 0 && oy > 0 ? Math.round(ox * oy) : 0; } } const box = (x) => [x.left, x.top, x.right, x.bottom].map(Math.round); const safe = (bb) => h > w ? bb.top >= 250 && bb.bottom <= h - 420 && bb.right <= w - 120 : true; return { title: box(t), tag: box(tg), overlapPx: o, titleInSafe: safe(t), tagInSafe: safe(tg) }; }, { w, h });
  console.log(n, JSON.stringify(r));
}
await br.close(); srv.close();
