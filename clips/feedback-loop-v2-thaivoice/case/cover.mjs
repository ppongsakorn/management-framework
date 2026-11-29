// cover.mjs <case dir>: renders cover.html for both sizes to out/cover.png and out/<slug>.webp (1280x720 / 720x1280)
const { chromium } = await import(process.env.PLAYWRIGHT_MJS || '/opt/node-tools/node_modules/playwright/index.mjs');
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const root = path.resolve(process.argv[2]);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
for (const [size, W, H] of [['desktop', 1920, 1080], ['mobile', 1080, 1920]]) {
  const dir = path.join(root, size); const slug = JSON.parse(fs.readFileSync(dir + '/clip.json')).slug;
  const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  pg.on('pageerror', (e) => console.error('PAGE ERROR', e.message));
  await pg.goto(`http://127.0.0.1:${srv.address().port}/cover.html`); await pg.waitForFunction(() => window.__coverReady);
  fs.mkdirSync(dir + '/out', { recursive: true }); const png = dir + '/out/cover.png'; await pg.screenshot({ path: png });
  execFileSync('python3', ['-c', 'import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert("RGB");im.resize((1280,720) if im.width>im.height else (720,1280),Image.LANCZOS).save(sys.argv[2],quality=85,method=6)', png, dir + '/out/' + slug + '-cover.webp']);
  console.log(size, dir + '/out/' + slug + '-cover.webp'); await br.close(); srv.close();
}
