// cover.mjs <case dir> : render <case>/cover.html at 1280x720 and 720x1280 (also 1920x1080 / 1080x1920) -> <out>/cover-16x9.(png|webp), cover-9x16.(png|webp)
// cover.html is served from the case folder, everything else (fonts, cf.js, kit.js, r90kit.js) from <case>/desktop.
const { chromium } = await import(process.env.PLAYWRIGHT_MJS);
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const dir = path.resolve(process.argv[2]), out = path.resolve(process.argv[3] || dir + '/cover-out'); fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]); const f = [path.join(dir, p), path.join(dir, 'desktop', p)].find((x) => fs.existsSync(x) && fs.statSync(x).isFile()); if (!f) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f)); } }).listen(0);
const port = srv.address().port, br = await chromium.launch();
for (const [name, w, h, ow, oh] of [['16x9', 1280, 720, 1280, 720], ['9x16', 720, 1280, 720, 1280], ['16x9-full', 1920, 1080, 1920, 1080], ['9x16-full', 1080, 1920, 1080, 1920]]) {
  const full = name.endsWith('full'), pg = await br.newPage({ viewport: { width: full ? (w === 1920 ? 1280 : 720) : w, height: full ? (w === 1920 ? 720 : 1280) : h }, deviceScaleFactor: full ? 1.5 : 1 });
  pg.on('pageerror', (e) => console.error('PAGE ERROR', e.message)); await pg.goto(`http://127.0.0.1:${port}/cover.html`); await pg.waitForFunction(() => window.__done === true); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
  const png = `${out}/cover-${name}.png`; await pg.screenshot({ path: png }); await pg.close();
  if (!full) execFileSync('python3', ['-c', `from PIL import Image;Image.open('${png}').convert('RGB').save('${out}/cover-${name}.webp',quality=86,method=6)`]);
}
await br.close(); srv.close(); console.log('covers in', out);
