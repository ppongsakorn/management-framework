const V = innerHeight > innerWidth, W = innerWidth, H = innerHeight, cv = document.getElementById('cv'), R = window.R90, KIT = window.KIT;
cv.style.width = W + 'px'; cv.style.height = H + 'px'; R.FLOOR = V ? 1190 : 650; const FL = R.FLOOR;
const add = (html) => { const t = document.createElement('div'); t.innerHTML = html; const e = t.firstElementChild; cv.appendChild(e); return e; };
const put = (e, x, y, rot) => { e.style.opacity = 1; e.style.transform = KIT.mid(x, y) + ' rotate(' + (rot || 0) + 'deg)'; return e; };
cv.insertAdjacentHTML('beforeend', R.decor('in', W, { x0: 60, gap: V ? 420 : 560 }));
cv.insertAdjacentHTML('beforeend', R.floor('fl', W)); cv.lastElementChild.style.transform = KIT.at(0, FL);
// the conflict: booking is full, but the notebook is red and food is left over (imagined, so it sits in a dashed frame)
const ow = V ? 150 : 185, ox = V ? 110 : 210, oy = FL + (V ? 20 : 30), PO = { x: ox, y: oy, w: ow, face: 1 }, fArm = [96, 8];
const own = add(R.person('o', 'owner', ow)); R.pose(cv, 'o', { f: fArm, b: [-8, 4], look: [4, 2], still: true }); R.stand(own, 9, 0, ox, oy, 1, 0);
const hf = R.hand(PO, 'f', fArm);
put(add('<div class="card" style="position:absolute;left:0;top:0;padding:8px 18px 12px;background:#fff;text-align:center;white-space:nowrap"><p style="font-size:' + (V ? 56 : 60) + 'px;line-height:1">📱</p><p style="font-weight:700;font-size:' + (V ? 26 : 28) + 'px;color:var(--d)">จองเต็ม ✔</p><p style="font-weight:700;font-size:' + (V ? 28 : 30) + 'px;background:var(--d);color:#fff;border-radius:10px;padding:2px 14px 6px;margin-top:4px">เปิดรับจอง</p></div>'), hf[0] + (V ? 90 : 90), hf[1] + (V ? 10 : 20), 3);
const fw = V ? 620 : 520, fh = V ? 300 : 250, fx = V ? 370 : 1000, fy = V ? 880 : 470;
const fr = add('<div style="position:absolute;left:0;top:0;width:' + fw + 'px;height:' + fh + 'px;border:7px dashed #8A8F99;border-radius:28px;background:rgba(255,255,255,.4)"><p style="position:absolute;left:18px;top:-24px;background:#8A8F99;color:#fff;font-weight:700;font-size:28px;padding:0 18px 6px;border-radius:999px;white-space:nowrap">สมมติ · อีกหกเดือน</p></div>'); fr.style.transform = KIT.at(fx - fw / 2, fy - fh / 2) + ' rotate(1deg)';
[['📒', -0.3, 'กำไร'], ['🍲', 0, 'อาหารเหลือ'], ['🍽️', 0.3, 'จานรอ']].forEach(([e, k, n]) => put(add(R.icon('i' + n, e, V ? 90 : 90, n, 26)), fx + k * fw * 0.9, fy + 10, k * 8));
put(add(R.icon('dn', '📉', V ? 70 : 70)), fx - 0.3 * fw * 0.9 + 55, fy - 50, 8);
const title = (V ? '<p style="font-weight:700;font-size:44px;color:var(--main)">Pre-mortem</p><p style="font-weight:700;font-size:96px;line-height:1.08">จองเต็ม<br>แต่ทำไม<br>ยังขาดทุน?</p>' : '<p style="font-weight:700;font-size:36px;color:var(--main)">Pre-mortem</p><p style="font-weight:700;font-size:82px;line-height:1.08">จองเต็ม แต่ทำไม<br>ยังขาดทุน?</p>');
const tt = add('<div class="sticker" style="padding:14px 46px 30px;border-width:8px;border-radius:26px;box-shadow:12px 14px 0 #1D2430;text-align:left;white-space:nowrap">' + title + '</div>');
tt.style.transform = KIT.at(V ? 50 : 60, V ? 270 : 26) + ' rotate(-2deg)';
window.__done = true;
