// sheethtml.mjs <dir with check/> <out.png> <cols> "t=label;..." [title]: 360px-wide frames with Thai labels, laid out in Chromium so Thai marks shape correctly
const { chromium } = await import(process.env.PLAYWRIGHT_MJS);
import fs from 'node:fs'; import path from 'node:path';
const [, , dir, out, cols, spec, title] = process.argv; const items = spec.split(';').map((x) => x.split('='));
const img = (t) => 'data:image/png;base64,' + fs.readFileSync(path.resolve(dir, 'check', 't' + (+t).toFixed(1) + '.png')).toString('base64');
const html = `<html><body style="margin:0;background:#222;font-family:Thonburi,Sukhumvit Set,sans-serif;color:#fff">${title ? `<div style="padding:10px 12px 0;font-size:20px;font-weight:700;white-space:nowrap">${title}</div>` : ''}<div id="g" style="display:grid;grid-template-columns:repeat(${cols},360px);gap:10px;padding:10px;width:max-content">${items.map(([t, l], i) => `<div><div style="font-size:16px;line-height:24px;height:26px;white-space:nowrap;overflow:hidden;width:360px">${i + 1}. ${l} · ${(+t).toFixed(1)} วิ</div><img src="${img(t)}" style="width:360px;display:block"></div>`).join('')}</div></body></html>`;
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 400, height: 400 } }); await pg.setContent(html); await pg.waitForTimeout(300);
await pg.screenshot({ path: out, fullPage: true }); await br.close();
