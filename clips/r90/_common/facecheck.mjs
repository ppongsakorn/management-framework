// facecheck.mjs <case dir> <desktop|mobile> [step=0.25] [min=0.3] [out.json]
// Steps through the built timeline (same frame function as the MP4) and reports faces covered by something painted in front of them:
// a prop (<g class="pr …">) or another person drawn later in the same scene. Cover = share of the head's box inside the box of the thing in front.
// Boxes, not pixels: a round prop or a rotated arm can be counted larger than it looks, so every hit is checked on a still before it is called a cover.
const { chromium } = await import(process.env.PLAYWRIGHT_MJS);
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const [, , caseDir, sz, stepS = '0.25', minS = '0.3', outJ] = process.argv; const step = +stepS, MIN = +minS;
const dir = path.resolve(caseDir, sz), tl = JSON.parse(fs.readFileSync(dir + '/timeline.json')), W = tl.width, H = tl.height, D = tl.duration;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: W, height: H } }); pg.on("pageerror", (e) => { console.error("PAGE ERROR " + e.message); process.exit(2); });
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?capture`); await pg.evaluate(() => window.__ready);
const rows = [];
for (let t = 0; t <= D - 0.02; t += step) {
  const r = await pg.evaluate(([t, W, H]) => {
    window.__frameAt(t); const out = [];
    const opOf = (el) => { let op = 1; while (el && el !== document.body) { const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return 0; op *= +cs.opacity; el = el.parentNode; } return op; };
    const area = (a) => Math.max(0, a.right - a.left) * Math.max(0, a.bottom - a.top);
    const inter = (a, b) => ({ left: Math.max(a.left, b.left), top: Math.max(a.top, b.top), right: Math.min(a.right, b.right), bottom: Math.min(a.bottom, b.bottom) });
    document.querySelectorAll('svg.w').forEach((svg) => {
      if (opOf(svg) < 0.5) return;
      const kids = [...svg.children];
      kids.forEach((root, i) => {
        const hd = [...root.children].find((c) => /-hd$/.test(c.getAttribute('class') || '')); if (!hd || opOf(root) < 0.5) return;
        const h = hd.getBoundingClientRect(); const ha = area(h); if (!ha) return;
        // only faces that are on screen
        const onScr = area(inter(h, { left: 0, top: 0, right: W, bottom: H })) / ha; if (onScr < 0.5) return;
        let best = 0, by = '';
        for (const o of kids.slice(i + 1)) {
          if (opOf(o) < 0.5) continue;
          const cls = o.getAttribute('class') || '', isPerson = [...o.children].some((c) => /-hd$/.test(c.getAttribute('class') || ''));
          if (!isPerson && !/\bpr\b/.test(cls)) continue;
          const parts = isPerson ? [...o.children].filter((c) => c.tagName !== 'ellipse') : [o];
          for (const p of parts) { const s = area(inter(h, p.getBoundingClientRect())) / ha; if (s > best) { best = s; by = isPerson ? (o.getAttribute('class') || '') + '/' + (p.getAttribute('class') || p.tagName) : cls.replace('pr ', ''); } }
        }
        out.push({ k: root.getAttribute('class'), cover: best, by });
      });
    });
    return out;
  }, [t, W, H]);
  for (const p of r) if (p.cover >= MIN) rows.push({ t: +t.toFixed(2), k: p.k, by: p.by, cover: +p.cover.toFixed(2) });
}
await br.close(); srv.close();
const o = {}; rows.forEach((x) => { const key = x.k + ' ← ' + x.by; (o[key] = o[key] || []).push(x); });
console.log(`${sz} ${W}x${H} step ${step}s  faces covered >= ${MIN * 100}% of the head box:`);
if (!rows.length) console.log('  none');
for (const [k, xs] of Object.entries(o)) { const runs = []; let a = xs[0], b = xs[0], mx = xs[0].cover; for (const x of xs.slice(1)) { if (x.t - b.t <= step + 1e-6) { b = x; mx = Math.max(mx, x.cover); } else { runs.push([a.t, b.t, mx]); a = b = x; mx = x.cover; } } runs.push([a.t, b.t, mx]); console.log('  ' + k + ': ' + runs.map(([a, b, m]) => a + '-' + b + 's (max ' + Math.round(m * 100) + '%)').join(', ')); }
if (outJ) fs.writeFileSync(outJ, JSON.stringify({ step, min: MIN, rows }, null, 0));
