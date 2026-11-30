const V = innerHeight > innerWidth, W = innerWidth, H = innerHeight, cv = document.getElementById('cv'), R = window.R90, KIT = window.KIT;
cv.style.width = W + 'px'; cv.style.height = H + 'px'; R.FLOOR = V ? 1160 : 650; const FL = R.FLOOR;
const add = (html) => { const t = document.createElement('div'); t.innerHTML = html; const e = t.firstElementChild; cv.appendChild(e); return e; };
const put = (e, x, y, rot) => { e.style.opacity = 1; e.style.transform = KIT.mid(x, y) + ' rotate(' + (rot || 0) + 'deg)'; return e; };
cv.insertAdjacentHTML('beforeend', R.decor('in', W, { x0: 60, gap: V ? 420 : 560 }));
cv.insertAdjacentHTML('beforeend', R.floor('fl', W)); cv.lastElementChild.style.transform = KIT.at(0, FL);
// owner with the unsigned lease and the pen laid down, beside a two-by-two board with four tokens: the conflict is "grow without opening the branch"
const ow = V ? 190 : 190, ox = V ? 130 : 230, oy = FL + 30, PO = { x: ox, y: oy, w: ow, face: 1 }, fArm = [72, 40];
const own = add(R.person('o', 'owner', ow)); R.pose(cv, 'o', { f: fArm, b: [-8, 4], look: [4, -2], still: true }); R.stand(own, 9, 0, ox, oy, 1, 0);
const hf = R.hand(PO, 'f', fArm); put(add(R.lbl('ls', '📜', 'ใบเช่า', V ? 34 : 30, '#FFF4E3')), hf[0] + 24, hf[1] - 40, 8);
cv.insertAdjacentHTML('beforeend', '<p class="stamp green st" style="font-size:' + (V ? 36 : 32) + 'px;padding:0 20px 10px;border-width:8px">ยังไม่เซ็น</p>'); put(cv.lastElementChild, hf[0] + (V ? 100 : 100), hf[1] + (V ? 90 : 80), -8);
const bw = V ? 460 : 520, bh = V ? 380 : 340, bx = V ? 510 : 940, by = V ? 930 : 470;
const cell = (k, bg) => '<div style="position:absolute;left:' + (k % 2) * bw / 2 + 'px;top:' + Math.floor(k / 2) * bh / 2 + 'px;width:' + (bw / 2 - 8) + 'px;height:' + (bh / 2 - 8) + 'px;background:' + bg + ';border:6px solid var(--ink);border-radius:16px"></div>';
const brd = add('<div style="position:absolute;left:0;top:0;width:' + bw + 'px;height:' + bh + 'px">' + cell(0, '#E3F3EA') + cell(1, '#E3EEFA') + cell(2, '#FFF4E3') + cell(3, '#F7E3F0') + '</div>'); brd.style.transform = KIT.at(bx - bw / 2, by - bh / 2) + ' rotate(1.5deg)';
[['🔁', 0], ['🏢', 1], ['🍱', 2], ['🥘', 3]].forEach(([e, k]) => put(add(R.icon('tk' + k, e, V ? 84 : 84)), bx - bw / 4 + (k % 2) * bw / 2, by - bh / 4 + Math.floor(k / 2) * bh / 2, (k - 1.5) * 3));
const title = (V ? '<p style="font-weight:700;font-size:44px;color:var(--main)">Ansoff Matrix</p><p style="font-weight:700;font-size:96px;line-height:1.08">โตได้ไหม<br>ถ้ายังไม่<br>เปิดสาขา?</p>' : '<p style="font-weight:700;font-size:36px;color:var(--main)">Ansoff Matrix</p><p style="font-weight:700;font-size:82px;line-height:1.08">โตได้ไหม ถ้ายังไม่<br>เปิดสาขา?</p>');
const tt = add('<div class="sticker" style="padding:14px 46px 30px;border-width:8px;border-radius:26px;box-shadow:12px 14px 0 #1D2430;text-align:left;white-space:nowrap">' + title + '</div>');
tt.style.transform = KIT.at(V ? 50 : 60, V ? 270 : 26) + ' rotate(-2deg)';
window.__done = true;
