// qc-facecheck.mjs (run with PLAYWRIGHT_MJS set) <size dir> <t0> <t1>: per frame (30 fps), screen boxes of faces (head circle) vs the target note, tickets and the sum card,
// plus how much of the owner's and the head of shop's heads lies outside the frame. Prints counts and first/last offending times.
const { chromium } = await import(process.env.PLAYWRIGHT_MJS);
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const dir = path.resolve(process.argv[2]), t0 = +process.argv[3], t1 = +process.argv[4];
const tl = JSON.parse(fs.readFileSync(dir + '/timeline.json'));
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); r.end(b); } }); }).listen(0);
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: tl.width, height: tl.height } });
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?capture`); await pg.evaluate(() => window.__ready);
const res = { overlap: {}, cut: {} }; const add = (o, k, t) => { const e = o[k] || (o[k] = { n: 0, first: t, last: t, max: 0 }); e.n++; e.last = t; return e; };
for (let i = Math.round(t0 * 30); i <= Math.round(t1 * 30); i++) {
  const t = i / 30;
  const r = await pg.evaluate((t) => {
    window.__frameAt(t);
    const W = innerWidth, H = innerHeight, out = [];
    const vis = (el) => { let o = 1; for (let e = el; e && e !== document.body; e = e.parentElement) { const s = getComputedStyle(e); o *= +s.opacity; if (s.display === 'none' || s.visibility === 'hidden') return 0; const a = e.getAttribute && e.getAttribute('opacity'); if (a !== null && a !== undefined && a !== '') o *= +a; } return o; };
    const svg = [...document.querySelectorAll('svg.w')].find((s) => s.querySelector('.nt')); if (!svg || vis(svg) < 0.05) return null;
    const faces = ['ow', 'hs', 'g1', 'g2', 'g3'].map((k) => { const c = svg.querySelector('.' + k + '-hd > circle'); return c && { k, b: c.getBoundingClientRect(), o: vis(c) }; }).filter((f) => f && f.o > 0.05);
    const items = [['note', svg.querySelector('.nt')], ['sum', svg.querySelector('.sm')], ...[...Array(10).keys()].map((j) => ['ticket' + j, svg.querySelector('.k' + j)])].map(([n, e]) => e && { n, b: e.getBoundingClientRect(), o: vis(e) }).filter((x) => x && x.o > 0.05);
    for (const f of faces) for (const it of items) { const x = Math.max(0, Math.min(f.b.right, it.b.right) - Math.max(f.b.left, it.b.left)), y = Math.max(0, Math.min(f.b.bottom, it.b.bottom) - Math.max(f.b.top, it.b.top)); if (x * y > 0) out.push({ kind: 'overlap', key: it.n + '>' + f.k, v: (x * y) / (f.b.width * f.b.height) }); }
    for (const f of faces) if (f.k === 'ow' || f.k === 'hs') { const b = f.b, inX = Math.max(0, Math.min(b.right, W) - Math.max(b.left, 0)), inY = Math.max(0, Math.min(b.bottom, H) - Math.max(b.top, 0)); const cut = 1 - (inX * inY) / (b.width * b.height); if (cut > 0.001) out.push({ kind: 'cut', key: f.k, v: cut }); }
    return out;
  }, t);
  if (!r) continue;
  for (const e of r) { const x = add(res[e.kind], e.key, +t.toFixed(3)); x.max = Math.max(x.max, +e.v.toFixed(3)); }
}
console.log(JSON.stringify({ dir: path.basename(dir), t0, t1, ...res }));
await br.close(); srv.close();
