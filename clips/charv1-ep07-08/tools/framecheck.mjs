// framecheck.mjs <size dir> [step=frame] [out.json]
// Steps through the built timeline of one size dir with the same frame function that is rendered to the MP4 (window.__frameAt),
// every frame by default, and reports from the geometry of the live SVG (boxes, not pixels):
//   cut   : a head, a hand, a pin or a text label partly outside the visible scene viewport (2%..98% inside)
//   cover : a pin or a prop drawn in front of a face (box share of the head >= 25%)
// Each hit is grouped into time runs (from-to, frame count, worst share); whether the camera was moving is judged on stills.
// Boxes are conservative: a rotated arm or round prop can count larger than it looks, so every hit is checked on a still before it is called a fault.
const { chromium } = await import(process.env.PLAYWRIGHT_MJS);
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const [, , sizeDir, stepS, outJ] = process.argv;
const dir = path.resolve(sizeDir), tl = JSON.parse(fs.readFileSync(dir + '/timeline.json')), W = tl.width, H = tl.height, D = tl.duration, fps = tl.fps || 30;
const step = stepS ? +stepS : 1 / fps;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: W, height: H } });
pg.on('pageerror', (e) => { console.error('PAGE ERROR ' + e.message); process.exit(2); });
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?capture`); await pg.evaluate(() => window.__ready);
const rows = []; let n = 0;
const N = Math.floor(D / step + 1e-6);
for (let i = 0; i < N; i++) {
  const t = i * step;
  const r = await pg.evaluate((t) => {
    window.__frameAt(t);
    const opOf = (el) => { let op = 1; while (el && el !== document.body) { const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return 0; op *= +cs.opacity; el = el.parentNode; } return op; };
    const area = (a) => Math.max(0, a.right - a.left) * Math.max(0, a.bottom - a.top);
    const inter = (a, b) => ({ left: Math.max(a.left, b.left), top: Math.max(a.top, b.top), right: Math.min(a.right, b.right), bottom: Math.min(a.bottom, b.bottom) });
    const out = [];
    document.querySelectorAll('div[class$="-vp"]').forEach((vp) => {
      if (opOf(vp) < 0.5) return;
      const sc = vp.className.split(' ').find((c) => c.endsWith('-vp')).slice(0, -3);
      const F = vp.getBoundingClientRect(); const cam = vp.querySelector('g.cam'); const camT = cam ? (cam.getAttribute('transform') || '') : '';
      const inside = (b) => { const a = area(b); return a ? area(inter(b, F)) / a : 1; };
      const heads = [];
      vp.querySelectorAll('g.lyr-a > g[class^="a-"]').forEach((a) => {
        if (opOf(a) < 0.5) return; const id = a.getAttribute('class').slice(2);
        const hd = a.querySelector('g.hd'); if (!hd) return; const h = hd.getBoundingClientRect(); const s = inside(h);
        heads.push({ id, h, s });
        if (s > 0.02 && s < 0.98) out.push({ sc, kind: 'cut', what: 'head ' + id, s, camT });
        ['f0', 'f1'].forEach((f, k) => { const c = a.querySelector('g.' + f + ' > circle'); if (!c) return; const s2 = inside(c.getBoundingClientRect()); if (s2 > 0.02 && s2 < 0.98 && s > 0.02) out.push({ sc, kind: 'cut', what: 'hand ' + id + (k ? ' R' : ' L'), s: s2, camT }); });
      });
      const checkFront = (el, label) => { const b = el.getBoundingClientRect(); for (const hh of heads) { if (hh.s < 0.5) continue; const sh = area(inter(hh.h, b)) / (area(hh.h) || 1); if (sh >= 0.25) out.push({ sc, kind: 'cover', what: label + ' over face ' + hh.id, s: sh, camT }); } return b; };
      vp.querySelectorAll('g.lyr-n > g[class^="n-"]').forEach((p) => {
        if (opOf(p) < 0.5) return; const lab = 'pin ' + p.getAttribute('class').slice(2) + ' "' + (p.textContent || '').trim().slice(0, 12) + '"';
        const b = checkFront(p, lab); const s = inside(b); if (s > 0.02 && s < 0.98) out.push({ sc, kind: 'cut', what: lab, s, camT });
      });
      vp.querySelectorAll('g.lyr-p > g[class^="p-"]').forEach((p) => {
        if (opOf(p) < 0.5) return; const lab = 'prop ' + p.getAttribute('class').slice(2);
        checkFront(p, lab);
        p.querySelectorAll('text').forEach((tx) => { if (opOf(tx) < 0.5 || !tx.textContent.trim()) return; const s = inside(tx.getBoundingClientRect()); if (s > 0.02 && s < 0.98) out.push({ sc, kind: 'cut', what: lab + ' text "' + tx.textContent.trim().slice(0, 12) + '"', s, camT }); });
      });
      // background text drawn into the set (signs, boards) is not checked here: it is scenery and may leave the frame on a pan
    });
    return out;
  }, t);
  rows.push(...r.map((x) => ({ ...x, t: +t.toFixed(3) }))); n++;
}
await br.close(); srv.close();
const key = (x) => x.kind + ' | ' + x.sc + ' | ' + x.what;
const groups = {}; rows.forEach((x) => { (groups[key(x)] = groups[key(x)] || []).push(x); });
const res = [];
for (const [k, xs] of Object.entries(groups)) {
  const ts = xs.map((x) => x.t); const runs = []; let a = ts[0], b = ts[0], m = xs[0].s;
  for (let j = 1; j < ts.length; j++) { if (ts[j] - b <= step * 1.5) { b = ts[j]; m = xs[j].kind === 'cut' ? Math.min(m, xs[j].s) : Math.max(m, xs[j].s); } else { runs.push([a, b, m]); a = b = ts[j]; m = xs[j].s; } }
  runs.push([a, b, m]);
  res.push({ k, runs: runs.map(([a, b, m]) => ({ from: a, to: b, frames: Math.round((b - a) / step) + 1, worst: +m.toFixed(2) })) });
}
const sz = path.basename(dir);
console.log(`${sz} ${W}x${H} frames checked ${n} (step ${step.toFixed(4)} s) hits ${rows.length}`);
res.sort((a, b) => a.runs[0].from - b.runs[0].from).forEach((g) => console.log('  ' + g.k + ' :: ' + g.runs.map((r) => r.from.toFixed(2) + '-' + r.to.toFixed(2) + 's(' + r.frames + 'f,' + r.worst + ')').join(', ')));
if (outJ) fs.writeFileSync(outJ, JSON.stringify({ size: sz, W, H, step, frames: n, groups: res }, null, 1));
