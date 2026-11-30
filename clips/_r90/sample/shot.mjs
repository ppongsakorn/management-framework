const { chromium } = await import(process.env.PLAYWRIGHT_MJS);
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const here = path.resolve(path.dirname(new URL(import.meta.url).pathname)), clips = path.resolve(here, '../..'), out = path.resolve(process.argv[2]); fs.mkdirSync(out, { recursive: true });
const roots = [here, path.resolve(here, '..'), path.join(clips, 'r90-pre-mortem/case/desktop')];
const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]); const f = roots.map((d) => path.join(d, p)).find((x) => fs.existsSync(x) && fs.statSync(x).isFile()); if (!f) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f)); } }).listen(0);
const br = await chromium.launch();
for (const beat of ['a', 'b', 'c']) for (const [n, w, h] of [['16x9', 1920, 1080], ['9x16', 1080, 1920]]) {
  const pg = await br.newPage({ viewport: { width: w, height: h } }); pg.on('pageerror', (e) => console.error('PAGE ERROR', beat, n, e.message));
  await pg.goto(`http://127.0.0.1:${srv.address().port}/sample17.html?beat=${beat}`); await pg.waitForFunction(() => window.__done === true, null, { timeout: 8000 }).catch(() => console.error('not done', beat, n)); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(200);
  await pg.screenshot({ path: `${out}/sample-${beat}-${n}.png` }); await pg.close();
}
await br.close(); srv.close(); console.log('ok');
