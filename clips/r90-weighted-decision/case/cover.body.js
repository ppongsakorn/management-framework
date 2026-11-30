const V = innerHeight > innerWidth, W = innerWidth, H = innerHeight, cv = document.getElementById('cv'), R = window.R90, KIT = window.KIT;
cv.style.width = W + 'px'; cv.style.height = H + 'px'; R.FLOOR = V ? 1160 : 650; const FL = R.FLOOR;
const add = (html) => { const t = document.createElement('div'); t.innerHTML = html; const e = t.firstElementChild; cv.appendChild(e); return e; };
const put = (e, x, y, rot) => { e.style.opacity = 1; e.style.transform = KIT.mid(x, y) + ' rotate(' + (rot || 0) + 'deg)'; return e; };
cv.insertAdjacentHTML('beforeend', R.decor('in', W, { x0: 60, gap: V ? 420 : 560 }));
cv.insertAdjacentHTML('beforeend', R.floor('fl', W)); cv.lastElementChild.style.transform = KIT.at(0, FL);
// the conflict: 3.3 -> 2.9 after changing one score, the lead (3.1) overtakes
const ow = V ? 190 : 190, ox = V ? 120 : 200, oy = FL + 30, PO = { x: ox, y: oy, w: ow, face: 1 }, fArm = [92, 10];
const own = add(R.person('o', 'owner', ow)); R.pose(cv, 'o', { f: fArm, b: [-8, 4], look: [4, -2], still: true }); R.stand(own, 9, 0, ox, oy, 1, 0);
const rows = [['🔁 รับจอง', 3.3, 2.9, '#BFE5CC'], ['🍱 ชุดมื้อด่วน', 3.1, 3.1, '#FFE680']];
const cw = V ? 440 : 600, cx = V ? 420 : 930, cyy = V ? 940 : 470;
const card = add('<div class="card" style="position:absolute;left:0;top:0;width:' + cw + 'px;padding:14px 20px 18px;background:#fff;transform-origin:50% 50%">' + rows.map(([n, a, b, c]) => '<div style="display:flex;align-items:center;gap:10px;margin:8px 0;height:' + (V ? 70 : 80) + 'px"><p style="width:' + (V ? 190 : 240) + 'px;font-weight:700;font-size:' + (V ? 26 : 32) + 'px;white-space:nowrap">' + n + '</p><div style="height:100%;width:' + (b / 3.5 * (V ? 190 : 270)) + 'px;background:' + c + ';border:5px solid var(--ink);border-radius:10px"></div><p style="font-weight:700;font-size:' + (V ? 40 : 52) + 'px;white-space:nowrap">' + (a !== b ? '<span style="color:#B9AFA2;text-decoration:line-through;font-size:' + (V ? 28 : 36) + 'px">' + a + '</span> <span style="color:var(--main)">' + b + '</span>' : b) + '</p></div>').join('') + '</div>');
card.style.transform = KIT.at(cx - cw / 2, cyy - 90) + ' rotate(1.5deg)'; put(add(R.icon('cr', '👑', V ? 80 : 90)), cx - cw / 2 + 24, cyy + (V ? 40 : 40), -14);
const hf = R.hand(PO, 'f', fArm); put(add(R.lbl('cell', '💰', 'กำไร 4 → 3', V ? 28 : 28, '#E3F3EA')), hf[0] + 10, hf[1] - 70, -4);
const title = (V ? '<p style="font-weight:700;font-size:34px;color:var(--main)">Weighted Decision Matrix</p><p style="font-weight:700;font-size:84px;line-height:1.08">เปลี่ยน<br>คะแนนเดียว<br>ผู้ชนะเปลี่ยน</p>' : '<p style="font-weight:700;font-size:36px;color:var(--main)">Weighted Decision Matrix</p><p style="font-weight:700;font-size:82px;line-height:1.08">เปลี่ยนคะแนนเดียว<br>ผู้ชนะเปลี่ยน</p>');
const tt = add('<div class="sticker" style="padding:14px 46px 30px;border-width:8px;border-radius:26px;box-shadow:12px 14px 0 #1D2430;text-align:left;white-space:nowrap">' + title + '</div>');
tt.style.transform = KIT.at(V ? 40 : 60, V ? 270 : 26) + ' rotate(-2deg)';
window.__done = true;
