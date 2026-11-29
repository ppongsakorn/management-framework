// render.mjs <size dir> [check t1,t2,...]: frame-by-frame capture through window.__frameAt, piped to ffmpeg (or stills for a check)
// Parallel: RENDER_WORKERS pages (default 2) each render one contiguous slice of frames into its own H.264 segment,
// then the segments are joined without re-encoding and the audio is muxed in. Frame t depends only on t, so slices are
// independent. Two sizes rendered at once on a 4-core machine → 2 workers each.
const { chromium } = await import(process.env.PLAYWRIGHT_MJS || '/opt/node-tools/node_modules/playwright/index.mjs');
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const dir = path.resolve(process.argv[2]), check = process.argv[3];
const tl = JSON.parse(fs.readFileSync(dir + '/timeline.json')); const W = tl.width, H = tl.height, fps = tl.fps || 30;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.m4a': 'audio/mp4' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); }).listen(0);
const port = srv.address().port;
const br = await chromium.launch();
const open = async (log) => {
  const pg = await br.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  pg.on('pageerror', (e) => console.error('PAGE ERROR', e.message));
  await pg.goto(`http://127.0.0.1:${port}/index.html?capture`); await pg.evaluate(() => window.__ready);
  if (log) { const issues = await pg.evaluate(() => window.__issues); if (issues.length) console.error('ISSUES', issues.slice(0, 20)); }
  return pg;
};
const run = (args) => new Promise((ok, no) => { const p = spawn('ffmpeg', args, { stdio: ['ignore', 'inherit', 'inherit'] }); p.on('close', (c) => (c ? no(new Error('ffmpeg ' + c)) : ok())); });
if (check) {
  const pg = await open(true);
  fs.mkdirSync(dir + '/check', { recursive: true });
  for (const t of check.split(',').map(Number)) { await pg.evaluate((t) => window.__frameAt(t), t); await pg.screenshot({ path: `${dir}/check/t${t.toFixed(1)}.png` }); }
} else {
  fs.mkdirSync(dir + '/out', { recursive: true });
  const N = Math.round(tl.duration * fps), K = Math.max(1, Math.min(8, +(process.env.RENDER_WORKERS || 2))), t0 = Date.now();
  const slice = (k) => [Math.floor((k * N) / K), Math.floor(((k + 1) * N) / K)];
  const seg = (k) => `${dir}/out/.seg${k}.mp4`;
  await Promise.all([...Array(K).keys()].map(async (k) => {
    const pg = await open(k === 0), [a, b] = slice(k);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', seg(k)], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = a; i < b; i++) {
      await pg.evaluate((t) => window.__frameAt(t), i / fps);
      const buf = await pg.screenshot({ type: 'jpeg', quality: 90 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if (k === 0 && (i - a) % 300 === 0) console.log(path.basename(dir), 'worker 0', i - a, '/', b - a, `(${K} workers)`);
    }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await pg.close();
  }));
  const list = `${dir}/out/.segs.txt`; fs.writeFileSync(list, [...Array(K).keys()].map((k) => `file '${seg(k)}'`).join('\n'));
  await run(['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-i', dir + '/audio.m4a', '-map', '0:v', '-map', '1:a', '-c', 'copy', '-shortest', '-movflags', '+faststart', `${dir}/out/${tl.slug}.mp4`]);
  for (let k = 0; k < K; k++) fs.rmSync(seg(k), { force: true }); fs.rmSync(list, { force: true });
  console.log(path.basename(dir), 'rendered', N, 'frames in', ((Date.now() - t0) / 1000).toFixed(0), 's with', K, 'workers');
}
await br.close(); srv.close();
