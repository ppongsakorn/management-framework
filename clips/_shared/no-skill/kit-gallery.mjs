// node clips/_shared/no-skill/kit-gallery.mjs [out.png]: screenshot clips/_shared/kit-gallery.html (every kit part, finished state)
const { chromium } = await import(process.env.PLAYWRIGHT_MJS || '/opt/node-tools/node_modules/playwright/index.mjs');
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import url from 'node:url';
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '../..'), out = path.resolve(process.argv[2] || root + '/_shared/kit-gallery.png');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (f.includes('/_shared/fonts/') && !fs.existsSync(f)) f = f.replace('/_shared/fonts/', '/_shared/../gap-analysis/case/desktop/fonts/');
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
const br = await chromium.launch(), pg = await br.newPage({ viewport: { width: 1920, height: 1000 }, deviceScaleFactor: 1 });
pg.on('pageerror', (e) => console.error('PAGE ERROR', e.message));
await pg.goto(`http://127.0.0.1:${srv.address().port}/_shared/kit-gallery.html`); await pg.waitForSelector('body[data-ready]'); await pg.evaluate(() => document.fonts.ready);
await pg.screenshot({ path: out, fullPage: true }); console.log('wrote', out);
await br.close(); srv.close();
