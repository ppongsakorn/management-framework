// edgecheck.mjs <case dir> <desktop|mobile> [step=0.25] [out.json]
// Steps through the timeline of a built size dir every `step` seconds (the same frame function that is rendered to the MP4), measures the box of every visible person
// and reports people CUT by the frame edge (visible share 5%..93%), and in 9:16 faces inside the platform safe zone (top 250, bottom 420, right 120 px).
// Method note for reports: geometry of the rendered frames, not pixels of the MP4; cross-check with pxdiff90.py (MP4 frame vs this render).
const { chromium } = await import(process.env.PLAYWRIGHT_MJS);
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const [, , caseDir, sz, stepS = '0.25', outJ] = process.argv; const step = +stepS;
const dir = path.resolve(caseDir, sz), tl = JSON.parse(fs.readFileSync(dir + '/timeline.json')), W = tl.width, H = tl.height, V = H > W, D = tl.duration;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: W, height: H } }); pg.on("pageerror", (e) => { console.error("PAGE ERROR " + e.message); process.exit(2); });
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?capture`); await pg.evaluate(() => window.__ready);
const rows = [];
for (let t = 0; t <= D - 0.02; t += step) {
  const r = await pg.evaluate((t) => {
    window.__frameAt(t); const out = [];
    document.querySelectorAll('[class$="-hd"]').forEach((hd) => {
      const root = hd.parentNode; let op = 1, el = root, vis = true;
      while (el && el !== document.body) { const cs = getComputedStyle(el); op *= +cs.opacity; if (cs.display === 'none' || cs.visibility === 'hidden') vis = false; el = el.parentNode; }
      if (!vis || op < 0.5) return;
      // body box without the floor shadow: union of head + torso + legs, ignoring the shadow ellipse
      const rects = [...root.children].filter((c) => c.tagName !== 'ellipse').map((c) => c.getBoundingClientRect());
      const L = Math.min(...rects.map((q) => q.left)), T = Math.min(...rects.map((q) => q.top)), R = Math.max(...rects.map((q) => q.right)), B = Math.max(...rects.map((q) => q.bottom));
      const h = hd.getBoundingClientRect();
      out.push({ k: root.getAttribute('class'), L, T, R, B, hc: [(h.left + h.right) / 2, (h.top + h.bottom) / 2] });
    });
    return out;
  }, t);
  for (const p of r) {
    const w = p.R - p.L, h = p.B - p.T, iw = Math.max(0, Math.min(p.R, W) - Math.max(p.L, 0)), ih = Math.max(0, Math.min(p.B, H) - Math.max(p.T, 0)), share = (iw * ih) / (w * h || 1);
    const face = V ? (p.hc[1] < 250 || p.hc[1] > H - 420 || p.hc[0] > W - 120) : false;
    rows.push({ t: +t.toFixed(2), k: p.k, share: +share.toFixed(2), cut: share > 0.05 && share < 0.93, face_in_safe_zone: face && share > 0.05 });
  }
}
await br.close(); srv.close();
const cutRows = rows.filter((x) => x.cut), faceRows = rows.filter((x) => x.face_in_safe_zone);
const group = (rs) => { const o = {}; rs.forEach((x) => { (o[x.k] = o[x.k] || []).push(x.t); }); return Object.entries(o).map(([k, ts]) => { const runs = []; let a = ts[0], b = ts[0]; for (const t of ts.slice(1)) { if (t - b <= step + 1e-6) b = t; else { runs.push([a, b]); a = b = t; } } runs.push([a, b]); return k + ': ' + runs.map(([a, b]) => a + '-' + b + 's').join(', '); }); };
console.log(`${sz} ${W}x${H} step ${step}s frames ${Math.floor(D / step)}  person-frames ${rows.length}`);
console.log('CUT by frame edge (5-93% visible):', cutRows.length ? '\n  ' + group(cutRows).join('\n  ') : 'none');
if (V) console.log('FACE in safe zone:', faceRows.length ? '\n  ' + group(faceRows).join('\n  ') : 'none');
if (outJ) fs.writeFileSync(outJ, JSON.stringify({ step, cut: cutRows, face: faceRows, rows }, null, 0));
