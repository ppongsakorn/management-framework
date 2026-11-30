const V = innerHeight > innerWidth, W = innerWidth, H = innerHeight, cv = document.getElementById('cv'), R = window.R90, KIT = window.KIT;
cv.style.width = W + 'px'; cv.style.height = H + 'px'; R.FLOOR = V ? 1130 : 640; const FL = R.FLOOR;
const add = (html) => { const t = document.createElement('div'); t.innerHTML = html; const e = t.firstElementChild; cv.appendChild(e); return e; };
const put = (e, x, y, rot) => { e.style.opacity = 1; e.style.transform = KIT.mid(x, y) + ' rotate(' + (rot || 0) + 'deg)'; return e; };
cv.insertAdjacentHTML('beforeend', R.decor('out', W, { noTrees: true, x0: 90, gap: 420 })); // skyline, lamp posts, ground
cv.insertAdjacentHTML('beforeend', R.floor('fl', W)); const fl = cv.lastElementChild; fl.style.transform = KIT.at(0, FL);
const shops = V ? [[200, '#E5402F'], [440, '#245FA6'], [660, '#6B3FA0']] : [[800, '#E5402F'], [970, '#245FA6'], [1140, '#C7791A']], sw = V ? 190 : 150;
shops.forEach(([x, c], i) => { put(add(R.shop('s' + i, sw, c)), x, FL - 36 - 0.46 * sw, i % 2 ? 1 : -1); put(add(R.paper('t' + i, 'ลดราคา', V ? 34 : 30, '#FFE680')), x, FL - 36 - 0.92 * sw - 40, i % 2 ? 4 : -4); });
const cols = ['#2B7A4B', '#C7791A', '#245FA6', '#6B3FA0', '#E5402F'], gw = V ? 130 : 100, cx = V ? [90, 330, 560, 640] : [560, 690, 880, 1050, 1210];
cx.forEach((x, i) => { const e = add(R.person('g' + i, 'guest', gw, cols[i])); R.pose(cv, 'g' + i, { f: [18 * (i % 2 ? -1 : 1), 12], b: [-18 * (i % 2 ? -1 : 1), 12], walk: i * 1.7, look: [3, 0] }); R.stand(e, 9, 0, x, FL - 14, i % 2 ? -1 : 1, 6); });
const ow = V ? 210 : 185, ox = V ? 240 : 260, oy = FL + (V ? 50 : 44), PO = { x: ox, y: oy, w: ow, face: 1 }, fArm = [76, 46];
const own = add(R.person('o', 'owner', ow)); R.pose(cv, 'o', { f: fArm, b: [20, 30], look: [4, -2], still: true }); R.stand(own, 9, 0, ox, oy, 1, 0);
const hf = R.hand(PO, 'f', fArm); put(add(R.lbl('ls', '📜', 'ใบค่าเช่า', V ? 34 : 30, '#FFF4E3')), hf[0] + 20, hf[1] - 40, 8);
put(add(R.icon('q', '❓', V ? 130 : 120)), ox - (V ? 100 : 120), oy - R.height('owner', ow) * 0.78, -8);
const title = (V ? '<p style="font-weight:700;font-size:44px;color:var(--main)">Porter\'s 5 Forces</p><p style="font-weight:700;font-size:100px;line-height:1.08">คนเดินเยอะ<br>แล้วกำไร<br>เหลือไหม?</p>' : '<p style="font-weight:700;font-size:36px;color:var(--main)">Porter\'s 5 Forces</p><p style="font-weight:700;font-size:82px;line-height:1.08">คนเดินเยอะ<br>แล้วกำไรเหลือไหม?</p>');
const tt = add('<div class="sticker" style="padding:14px 46px 30px;border-width:8px;border-radius:26px;box-shadow:12px 14px 0 #1D2430;text-align:left;white-space:nowrap">' + title + '</div>');
tt.style.position = 'absolute'; tt.style.transform = KIT.at(V ? 50 : 60, V ? 270 : 26) + ' rotate(-2deg)';
window.__done = true;
