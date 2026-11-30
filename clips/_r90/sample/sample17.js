/* three direction samples for EP17 on the EP27-v2 rig: (a) three people write alone, (b) an imagined failure in a dashed frame, (c) names beside the risks and the open button */
const R = window.RIG, S = window.SHOP, CF_ = window.CF, FLOOR = 820, INK = '#1D2430';
const beat = new URLSearchParams(location.search).get('beat') || 'a', W = innerWidth, H = innerHeight, V = H > W, cv = document.getElementById('cv'); cv.style.width = W + 'px'; cv.style.height = H + 'px';
const svgNS = (body) => '<svg id="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0">' + body + '</svg>';
const person = (k, o) => R.personSVG(k, o);
let body = '', cam, L, people = {};
const P = (k) => (people[k] = new R.Person(document.getElementById('w'), k));
const T = 3.2;                                                                       // a time in the scene (for the writing motion)
const wrist = (p, i, x, y) => p.reach(i, x, y, 1);
const writing = (p, t) => { const a = p.reach(0, 64, -176, 1), b = p.reach(1, 84 + 8 * Math.sin(t * 9), -196 + 3 * Math.cos(t * 7), 1); p.look(0.4, 1); p.face('flat', 0, 7); return { pad: a, pen: b }; };
if (beat === 'a') {
  L = V ? { x0: -500, x1: 1700, counters: [[40, 400]], hatch: [440, 760], hood: 600, stock: [800, 1010], windows: [300] } : { x0: -500, x1: 2300, counters: [[40, 640]], hatch: [820, 1220], hood: 1020, stock: [1380, 1760], windows: [420, 1700], plants: [-60] };
  const X = V ? { lead: 250, owner: 1090, chef: 600, buyer: 900 } : { lead: 250, owner: 760, chef: 1000, buyer: 1560 };
  cam = V ? [660, 600, 1.1] : [900, 540, 0.98];
  body = S.back(L) + person('ld', S.cast.lead) + person('ow', S.cast.owner) + person('ch', S.cast.chef) + person('by', S.cast.buyer) + S.front(L) +
    ['ld', 'ch', 'by'].map((k) => S.pad('pad_' + k) + S.pencil('pen_' + k)).join('') +
    [['ld', 'หน้าร้าน', '#BFD6F2'], ['ch', 'ครัว', '#F7C6BD'], ['by', 'จัดซื้อ', '#E3F3EA']].map(([k, n, c]) => R.bubble('sg_' + k, n, V ? 34 : 38, c, 0)).join('') +
    ['ld', 'ch', 'by'].map((k) => [0, 1, 2].map((i) => S.sticky('st_' + k + i, ['#FFE680', '#BFE5CC', '#F7C6BD'][i])).join('')).join('') + R.phone('ph', '#E3F3EA');
  cv.innerHTML = svgNS(body);
  const svg = document.getElementById('w'); R.camSet(svg, V, W, H, cam[0], cam[1], cam[2]);
  const ld = P('ld'), ow = P('ow'), ch = P('ch'), by = P('by');
  const put = (sel, x, y, rot, s) => { const e = svg.querySelector('.' + sel); e.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (rot || 0) + ') scale(' + (s || 1) + ')'); };
  [['ld', ld, X.lead, 1], ['ch', ch, X.chef, 1], ['by', by, X.buyer, 1]].forEach(([k, p, x, f], i) => { p.place(x, FLOOR, { flip: f, bob: Math.sin(T * 2 + i) * 2 }); const h = writing(p, T + i);
    put('pad_' + k, h.pad[0] + 4, h.pad[1] - 8, -8, 0.95); put('pen_' + k, h.pen[0], h.pen[1], 24, 0.9);
    put('sg_' + k, x + 20, 235); [0, 1, 2].forEach((j) => put('st_' + k + j, x + 150 + (j - 1) * 6 - 40 + j * 62, 430 + (j % 2) * 8, (j - 1) * 6, 0.9)); });
  // owner: steps back, hands behind, looks at them (not at the board)
  ow.place(X.owner, FLOOR, { flip: -1, bob: Math.sin(T * 2.4) * 2 }); ow.reach(0, -40, -150, -1); ow.reach(1, -52, -140, -1); ow.look(-0.7, 0.2); ow.face('flat', 0, -3);
  put('ph', V ? 340 : 560, 604, 90, 0.85);
} else if (beat === 'b') {
  L = V ? { x0: -500, x1: 1700, hatch: [380, 700], hood: 540, windows: [-60] } : { x0: -500, x1: 2300, hatch: [500, 900], hood: 700, windows: [1450], plants: [1950] };
  const X = V ? { chef: 540, wait: 900 } : { chef: 700, wait: 1520 };
  cam = V ? [610, 560, 1.45] : [1000, 520, 0.98];
  const fx = V ? 235 : 380, fw = V ? 760 : 1380;
  body = S.back(L) + person('ch', S.cast.chef) + person('gs', S.cast.guest1) + S.front(L) + S.frame('fr', fx, 60, fw, 800, 'สมมติ') +
    [0, 1, 2].map((i) => R.ticket('tk' + i, 118, 84, 'จอง', 'ใบจอง')).join('') + R.ticket('tw', 130, 90, 'หน้าร้าน', 'รอ') + S.clock('ck') + R.bubble('bb', 'มาพร้อมกัน', V ? 34 : 38, '#FFE0DA', 0) + R.pin('pn');
  cv.innerHTML = svgNS(body);
  const svg = document.getElementById('w'); R.camSet(svg, V, W, H, cam[0], cam[1], cam[2]);
  const ch = P('ch'), gs = P('gs'); const put = (sel, x, y, rot, s) => svg.querySelector('.' + sel).setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + (s || 1) + ')');
  ch.place(X.chef, FLOOR, { flip: 1, bob: 1 }); const tgt = V ? [X.chef + 110, 470] : [X.chef + 230, 450]; const lt = ch.toL(tgt[0], tgt[1]); ch.reach(0, lt[0], lt[1], 1); ch.reach(1, 60, -150, 1); ch.look(0.8, -0.2); ch.face('worry', 2, 4);
  gs.place(X.wait, FLOOR, { flip: -1, bob: 2 }); gs.reach(0, 40, -190, 1); gs.reach(1, 60, -150, 1); gs.look(-0.4, 0.3); gs.face('worry', 1, -4);
  [0, 1, 2].forEach((i) => put('tk' + i, (V ? 735 : 1180) + i * 56, (V ? 400 : 470) + (i % 2) * 24 - i * 6, (i - 1) * 14, 0.95)); put('tw', X.wait + 10, 330, -4, 1); put('ck', X.wait + 110, 300, 0, 1.2); put('bb', V ? 640 : 1000, 160, 0, 1); put('pn', V ? 620 : 960, 390, 0, 1);
} else {
  L = V ? { x0: -500, x1: 1700, counters: [[900, 1250]], plants: [30], windows: [100, 800] } : { x0: -500, x1: 2300, counters: [[1420, 1980]], plants: [-60], windows: [380, 1000] };
  const X = V ? { lead: 260, chef: 520, buyer: 780, owner: 1040, bx: 520 } : { lead: 560, chef: 900, buyer: 1240, owner: 1700, bx: 900 };
  cam = V ? [640, 560, 1.1] : [1000, 540, 0.98];
  const cards = [['🌧️', 'ฝน/ไม่มารับ', '#F7E0DA'], ['⏳', 'คิวชนกัน', '#FFF4E3'], ['💸', 'ของแพง', '#E3EEFA']];
  body = S.back(L) + '<g class="bd" transform="translate(' + X.bx + ' 255)"><rect x="-' + (V ? 380 : 520) + '" y="-165" width="' + (V ? 760 : 1040) + '" height="330" rx="18" fill="#FFFDF6" stroke="' + INK + '" stroke-width="7"/><text y="-122" text-anchor="middle" font-size="34" font-weight="700" fill="#5A6270">ความเสี่ยงที่เลือก</text></g>' +
    person('ld', S.cast.lead) + person('ch', S.cast.chef) + person('by', S.cast.buyer) + person('ow', S.cast.owner) + S.front(L) +
    cards.map(([e, n, c], i) => S.card('cd' + i, e, n, c)).join('') + [['หน้าร้าน', '#245FA6'], ['ครัว', '#1D2430'], ['จัดซื้อ', '#6B3FA0']].map(([n, c], i) => S.tag('nm' + i, n, c)).join('') + R.phone('ph', '#E3F3EA') +
    '<g class="btn"><rect x="-96" y="-24" width="192" height="48" rx="12" fill="#2B7A4B" stroke="' + INK + '" stroke-width="4"/><text y="9" text-anchor="middle" font-size="28" font-weight="700" fill="#fff">เปิดรับจอง</text></g>' + R.bubble('qq', 'ใครเห็นก่อน?', V ? 34 : 38, '#FFE680', 0);
  cv.innerHTML = svgNS(body);
  const svg = document.getElementById('w'); R.camSet(svg, V, W, H, cam[0], cam[1], cam[2]);
  const put = (sel, x, y, rot, s) => svg.querySelector('.' + sel).setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + (s || 1) + ')');
  const ld = P('ld'), ch = P('ch'), by = P('by'), ow = P('ow'); const xs = [X.lead, X.chef, X.buyer], ps = [ld, ch, by];
  const cardPos = (i) => [X.bx + (i - 1) * (V ? 240 : 330), 290];
  cards.forEach((_, i) => { const c = cardPos(i); put('cd' + i, c[0], c[1], (i - 1) * 2, V ? 0.95 : 1.1); });
  ps.forEach((p, i) => { p.place(xs[i], FLOOR, { flip: 1, bob: Math.sin(T * 2 + i) * 2 }); const c = cardPos(i), lt = p.toL(c[0], c[1] + 80); p.reach(0, lt[0], lt[1], 1); const tg = p.reach(1, 78, -186, 1); put('nm' + i, tg[0] + 6, tg[1] + 6, -6, 0.8); p.look(0.5, -0.5); p.face('smile', 0, -3); });
  ow.place(X.owner, FLOOR, { flip: -1, bob: 1 }); const pt = ow.toL((V ? 1010 : X.owner - 190) + 40, 600); ow.reach(0, pt[0], pt[1], 1); ow.reach(1, 40, -150, 1); ow.look(-0.8, 0.5); ow.face('flat', 1, 0);
  const px = V ? 1010 : X.owner - 190; put('ph', px, 604, 90, 0.9); put('btn', px, 548, 0, 0.8); put('qq', X.owner - 20, 330, 0, 1);
}
window.__done = true;
