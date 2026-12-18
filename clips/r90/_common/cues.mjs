// cues.mjs <case dir> <desktop|mobile>   prints every scene's cue times (scene seconds and absolute clip seconds) as the built timeline computes them
const { chromium } = await import(process.env.PLAYWRIGHT_MJS);
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const [, , caseDir, sz] = process.argv, dir = path.resolve(caseDir, sz), tl = JSON.parse(fs.readFileSync(dir + '/timeline.json'));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: tl.width, height: tl.height } }); pg.on("pageerror", (e) => { console.error("PAGE ERROR " + e.message); process.exit(2); });
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?capture`); await pg.evaluate(() => window.__ready);
for (const s of tl.scenes) {
  await pg.evaluate((t) => window.__frameAt(t), s.start + 0.05);
  const C = await pg.evaluate((id) => window.CF.scenes[id].C, s.id);
  console.log(s.id, '@' + s.start.toFixed(2), Object.entries(C || {}).map(([k, v]) => k + '=' + v.toFixed(2) + '(' + (s.start + v).toFixed(2) + ')').join(' '));
}
await br.close(); srv.close();
