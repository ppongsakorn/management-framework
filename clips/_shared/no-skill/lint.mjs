// lint.mjs <size dir> [t1,t2,…]: automatic layout check, so the contact sheet is a confirmation, not a hunt.
// At each time (default: 0.6 s before every scene ends) it lists visible boxes (.card .note .sticker .stamp .pill .t
// .tape and positioned divs) and reports pairs that overlap a lot, boxes leaving the frame, and, for 9:16, boxes
// outside the social apps' safe zone (top 250, bottom 420, right 120 px). Exit code 1 when anything is found.
// Opt-outs for intended layouts: data-lint="overlay" on boxes meant to sit on each other, data-lint="skip" to ignore.
const { chromium } = await import(process.env.PLAYWRIGHT_MJS || '/opt/node-tools/node_modules/playwright/index.mjs');
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const dir = path.resolve(process.argv[2]);
const tl = JSON.parse(fs.readFileSync(dir + '/timeline.json')); const W = tl.width, H = tl.height, V = H > W;
const times = process.argv[3] ? process.argv[3].split(',').map(Number) : tl.scenes.map((s) => +(s.end - 0.6).toFixed(2));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: W, height: H } });
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?capture`); await pg.evaluate(() => window.__ready);
let bad = 0;
for (const t of times) {
  await pg.evaluate((t) => window.__frameAt(t), t);
  const r = await pg.evaluate(({ W, H, V }) => {
    const vis = (e) => { let o = 1; for (let n = e; n && n !== document.body; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden') return 0; o *= +cs.opacity; } return o; };
    const sel = '.card,.note,.sticker,.stamp,.pill,.tape,p.t,section.scene > div';
    const els = [...document.querySelectorAll(sel)].filter((e) => vis(e) > 0.5 && !e.closest('[data-lint=skip]')).map((e) => ({ e, r: e.getBoundingClientRect(), n: (e.className.baseVal ?? e.className).toString().split(' ').filter(Boolean).slice(-1)[0] || e.tagName }))
      .filter((x) => x.r.width > 4 && x.r.height > 4);
    const out = [];
    for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) {
      const a = els[i], b = els[j]; if (a.e.contains(b.e) || b.e.contains(a.e) || (a.e.closest('[data-lint=overlay]') && b.e.closest('[data-lint=overlay]'))) continue;
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      if (w <= 0 || h <= 0) continue; const ov = w * h, small = Math.min(a.r.width * a.r.height, b.r.width * b.r.height);
      if (ov > 1500 && ov / small > 0.12) out.push('overlap ' + a.n + ' × ' + b.n + ' ' + Math.round((100 * ov) / small) + '%');
    }
    for (const x of els) {
      if (x.e.matches('.tape')) continue;
      if (x.r.left < -2 || x.r.top < -2 || x.r.right > W + 2 || x.r.bottom > H + 2) out.push('off-frame ' + x.n);
      else if (V && !x.e.matches('.tape') && (x.r.top < 250 || x.r.bottom > H - 420 || x.r.right > W - 120)) out.push('outside safe zone ' + x.n + ' [' + [x.r.left, x.r.top, x.r.right, x.r.bottom].map(Math.round) + ']');
    }
    return out;
  }, { W, H, V });
  const sc = tl.scenes.find((s) => t >= s.start && t < s.end); bad += r.length;
  console.log((sc ? sc.id : '?') + ' @' + t + 's: ' + (r.length ? '\n  ' + r.join('\n  ') : 'ok'));
}
await br.close(); srv.close(); process.exit(bad ? 1 : 0);
