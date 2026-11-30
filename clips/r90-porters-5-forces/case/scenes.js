/* Porter's 5 Forces, episode 14 of the restaurant series: 90-second remake on ContentWriter's batch C brief (batch-C-EP14-15-16-17.md).
   Story shown by people: the owner walks the office street with the assessment notebook and the unsigned lease and sees rival shops
   with sale signs; guests choose between shops while a newcomer lifts a stove in; the supplier holds out a higher price and the owner
   finds few suppliers that pass the quality check; one guest compares shops on a phone, another buys a ready meal, a third opens a
   lunch box from home; the owner goes back to his own shop, lays the lease beside the office-lunch picture and asks the question;
   the lease, old customers, a new menu and an office go on the table for the next episode (Ansoff).
   Facts only from the brief: five forces, no percentages, no price-rise number, no high/medium rating. Cues are spoken words.
   Built on clips/_shared/kit.js and _r90/r90kit.js (people with arms and eyes, camera that follows). */
(() => {
  const CF = window.CF, KIT = window.KIT, R = window.R90, K = CF.K, { seg, lerp, eio, eob, eo } = K;
  const { HEARD, LAY, at, mid, q, box, endRender } = KIT;
  const { place, fadeAfter, bob, stand, pose, hand, held, mix, step, phase, G } = R;
  const FL = R.FLOOR;
  const FORCES = ['คู่แข่งเดิม', 'รายใหม่', 'ผู้ขาย', 'ลูกค้า', 'ของทดแทน'];
  const COL = ['#2B7A4B', '#C7791A', '#245FA6', '#6B3FA0', '#E5402F', '#1D2430', '#2B7A4B', '#C7791A'];
  const P = (x, y, w, face) => ({ x, y, w, face });
  const shopAt = (el, x, w, dy) => { el.style.opacity = 1; el.style.transform = mid(x, FL - 36 - 0.46 * w + (dy || 0)); };
  const walkArms = (t, i, k) => ({ f: [(k || 20) * Math.sin(t * 11 + i), 12], b: [-(k || 20) * Math.sin(t * 11 + i), 12] });
  const clampU = (t, a, b) => eio(seg(t, a, b));
  // the five forces as a small row of tags: grey until the word is heard, then dark; the one being talked about is red
  const hud = (cls, V) => '<div class="' + cls + '" style="position:absolute;left:' + (V ? 80 : 110) + 'px;top:' + (V ? 268 : 62) + 'px;width:' + (V ? 860 : 1500) + 'px;display:flex;flex-wrap:wrap;gap:12px">' +
    FORCES.map((n, i) => '<p class="pill ' + cls + i + '" style="position:static;font-size:' + (V ? 30 : 34) + 'px;background:#B9AFA2;transform-origin:50% 50%">' + n + '</p>').join('') + '</div>';
  const hudRender = (host, cls, t, lit, hot) => FORCES.forEach((_, i) => {
    const e = q(host, '.' + cls + i), tl = lit[i], on = tl !== undefined && t >= tl, ageing = on ? t - tl : 0;
    e.style.background = hot === i ? '#E5402F' : on ? '#1D2430' : '#B9AFA2';
    e.style.transform = 'scale(' + (on ? 1 + 0.1 * Math.exp(-ageing * 5) * Math.abs(Math.cos(ageing * 9)) : 1).toFixed(3) + ')';
  });
  const hudIn = (host, cls, t, t0) => { const e = q(host, '.' + cls); e.style.opacity = seg(t, t0, t0 + 0.3).toFixed(2); };

  // =========================================================================================== 1 open: crowd, rival sale signs, lease in hand
  CF.scenes.open = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'open'); this.host = host;
      this.C = { crowd: T('คนเยอะ'), q: T('น่าเปิดร้านไหม', 'เปิดร้านไหม'), sign: T('ยังไม่ทันเซ็น', 'ไม่ทันเซ็น'), sale: T('ร้านลดราคา', 'ลดราคา'), row: T('เรียงกัน'), sold: T('ขายได้เยอะ'), but: T('ไม่ได้แปลว่า', 'ไม่ได้แปล'), prof: T('กำไรเยอะ', 'เหลือกำไร') };
      const W = 3100, gw = V ? 150 : 170;
      host.insertAdjacentHTML('beforeend', R.world('o-wd', W, R.decor('out', W, { noTrees: true }) + R.floor('o-fl', W) +
        [0, 1, 2, 3, 4].map((i) => R.shop('o-s' + i, 230, ['#E5402F', '#245FA6', '#6B3FA0', '#C7791A', '#2B7A4B'][i])).join('') +
        [0, 1, 2, 3, 4].map((i) => R.paper('o-t' + i, 'ลดราคา', 30, '#FFE680')).join('') +
        R.shop('o-site', 250, '#8A8F99', { dashed: true, cap: 'ทำเลนี้', size: 34 }) +
        COL.map((c, i) => R.person('o-g' + i, 'guest', gw, c)).join('') + R.person('o-o', 'owner', V ? 200 : 215) +
        R.lbl('o-nb', '📒', 'ประเมินร้าน', 26) + R.lbl('o-ls', '📜', 'ใบค่าเช่า', 26, '#FFF4E3') + R.icon('o-q', '❓', 120)) +
        // sold a lot vs profit left: five plates against one coin (no numbers)
        '<div class="card o-card" style="position:absolute;left:0;top:0;padding:14px 26px 18px;background:#fff;display:flex;gap:26px;align-items:flex-end;transform-origin:50% 50%"><div style="text-align:center"><p style="font-weight:700;font-size:' + (V ? 40 : 34) + 'px">ขายได้</p><p style="font-size:' + (V ? 84 : 76) + 'px;line-height:1;white-space:nowrap">' + [0, 1, 2, 3, 4].map((i) => '<span class="o-p' + i + '" style="display:inline-block;transform-origin:50% 100%">🍽️</span>').join('') + '</p></div><p style="font-weight:700;font-size:70px;align-self:center">≠</p><div style="text-align:center"><p style="font-weight:700;font-size:' + (V ? 40 : 34) + 'px">กำไร</p><p class="o-c1" style="font-size:' + (V ? 84 : 76) + 'px;line-height:1;transform-origin:50% 100%">🪙</p></div></div>');
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('o-wd'), fl: g('o-fl'), site: g('o-site'), o: g('o-o'), nb: g('o-nb'), ls: g('o-ls'), qm: g('o-q'), card: g('o-card'), gs: COL.map((_, i) => g('o-g' + i)), ss: [0, 1, 2, 3, 4].map((i) => g('o-s' + i)), ts: [0, 1, 2, 3, 4].map((i) => g('o-t' + i)), ps: [0, 1, 2, 3, 4].map((i) => g('o-p' + i)), coin: g('o-c1') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, ow = V ? 200 : 215, gw = V ? 150 : 170, tA = C.q + 0.1;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      // the owner walks in and stops at the empty site
      const ox = lerp(330, 1000, eio(seg(t, 0, tA))), mv = t < tA;
      const OY = FL + 48, PO = P(ox, OY, ow, 1);
      const raiseNb = clampU(t, C.sold - 0.2, C.sold + 0.5) * (1 - clampU(t, C.prof + 1.2, C.prof + 1.8)), showLs = clampU(t, C.sign - 0.2, C.sign + 0.4) * (1 - clampU(t, C.sale - 0.3, C.sale + 0.2));
      const fArm = mix([70, 100], [118, 55], raiseNb), bArm = mix([22, 28], [88, 38], showLs);
      const lookx = t < tA ? 4 : 4 * Math.sin((t - tA) * 2.2);
      pose(this.o, 'o-o', { f: fArm, b: bArm, walk: phase(t, 0, tA), look: [lookx, -1] });
      stand(this.o, t, -0.25, ox, OY, 1, step(t, 0, tA, 6));
      held(this.nb, t, 0, PO, 'f', fArm, 6, -34, -3);
      held(this.ls, t, 0, PO, 'b', bArm, 8, 36, 6);
      place(this.site, t, 0.1, mid(1230, FL - 36 - 0.46 * 250), -1);
      place(this.qm, t, C.q - 0.1, mid(ox + 20, OY - R.height('owner', ow) - 70 + bob(t, 6, 5)), 6); fadeAfter(this.qm, t, C.sign - 0.3, 0.3);
      // the crowd (back lane, smaller, drawn behind the owner) crosses the street in both directions
      const base = [480, 800, 1120, 1440, 1760, 2080, 2400, 2720], spd = [70, 95, 60, 110, 80, 100, 65, 90];
      this.gs.forEach((e, i) => { const d = i % 2 ? -1 : 1, x = base[i] + d * spd[i] * t, ph = t * 11 + i * 1.3, w = gw * (0.88 + 0.04 * (i % 3));
        pose(e, 'o-g' + i, { ...walkArms(t, i, 18), walk: ph, look: [3, 0] });
        stand(e, t, C.crowd - 0.7 + i * 0.1, x, FL - 14, d, Math.abs(Math.sin(ph)) * 6); });
      // rival shops with sale signs, one after another
      const sx = [1530, 1800, 2070, 2340, 2610];
      this.ss.forEach((e, i) => { place(e, t, C.sale - 0.2 + i * 0.28, mid(sx[i], FL - 56 - 0.46 * 230), i % 2 ? 1 : -1); place(this.ts[i], t, C.sale + 0.1 + i * 0.28, mid(sx[i], 505 + bob(t + i, 5, 4)), (i % 2 ? 4 : -4)); });
      // sold a lot, profit left small
      const cardP = V ? mid(540, 560) : mid(1450, 250);
      place(this.card, t, C.sold - 0.3, cardP, -1);
      this.ps.forEach((e, i) => { const u = eob(seg(t, C.sold + i * 0.12, C.sold + i * 0.12 + 0.3), 1.8); e.style.transform = 'scale(' + Math.max(0, u).toFixed(2) + ')'; });
      this.coin.style.transform = 'scale(' + (0.55 * Math.max(0, eob(seg(t, C.prof - 0.1, C.prof + 0.3), 1.8))).toFixed(2) + ')';
      const cam = R.path(t, V ? [[0, 520], [tA, 1020], [C.sale, 1330], [C.sale + 2.5, 1330]] : [[0, 1000], [tA, 1300], [C.sale, 1750], [C.sale + 2.5, 1750]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 2 rivals: guests choose, a newcomer lifts a stove in
  CF.scenes.rivals = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'rivals'); this.host = host;
      this.C = { pt: T('พอร์เตอร์', 'พอร์เตอร์ส'), five: T('ห้าด้าน'), rival: T('คู่แข่งเดิม'), steal: T('แย่งลูกค้า', 'แย่ง'), nw: T('รายใหม่'), easy: T('เข้ามาได้ง่าย', 'ได้ง่าย'), ours: T('ร้านเรามี', 'ร้านเรา'), copy: T('ลอกยาก', 'คนอื่นลอก') };
      const W = 3000, gw = V ? 170 : 190;
      host.insertAdjacentHTML('beforeend', R.world('r-wd', W, R.decor('out', W, { noTrees: true }) + R.floor('r-fl', W) +
        R.shop('r-us', 300, '#E5402F', { cap: 'ร้านเรา', size: 34 }) + R.shop('r-a', 250, '#245FA6') + R.shop('r-b', 250, '#6B3FA0') +
        R.shop('r-nd', 260, '#8A8F99', { dashed: true }) + R.shop('r-ns', 260, '#2B7A4B') + R.icon('r-cone', '🚧', 110) + R.icon('r-truck', '🚚', 190) +
        R.pill('r-p1', 'คู่แข่งเดิม', V ? 34 : 38, '#245FA6') + R.pill('r-p2', 'รายใหม่', V ? 34 : 38, '#2B7A4B') +
        R.person('r-g0', 'guest', gw, '#C7791A') + R.person('r-g1', 'guest', gw, '#6B3FA0') + R.person('r-g2', 'guest', gw, '#245FA6') +
        R.person('r-o', 'owner', V ? 200 : 215) + R.person('r-w', 'buyer', V ? 190 : 205) + R.icon('r-stove', '🔥', 100, '', 0) + R.icon('r-q', '❓', 120)) +
        hud('r-hud', V));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('r-wd'), fl: g('r-fl'), us: g('r-us'), a: g('r-a'), b: g('r-b'), nd: g('r-nd'), ns: g('r-ns'), cone: g('r-cone'), truck: g('r-truck'), p1: g('r-p1'), p2: g('r-p2'), gs: [0, 1, 2].map((i) => g('r-g' + i)), o: g('r-o'), w: g('r-w'), stove: g('r-stove'), qm: g('r-q'), hud: g('r-hud') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, ow = V ? 200 : 215, gw = V ? 170 : 190, bw = V ? 190 : 205;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      this.hud.style.opacity = seg(t, C.five - 0.3, C.five).toFixed(2);
      FORCES.forEach((_, i) => { const e = q(this.host, '.r-hud' + i); e.style.opacity = seg(t, C.five + i * 0.12 - 0.2, C.five + i * 0.12).toFixed(2); });
      hudRender(this.host, 'r-hud', t, { 0: C.rival, 1: C.nw }, t < C.nw - 0.2 ? 0 : 1);
      // shops: ours at 650, two old rivals, a newcomer's site that turns solid
      place(this.us, t, -0.2, mid(650, FL - 36 - 0.46 * 300), -1);
      place(this.a, t, 0.0, mid(1560, FL - 36 - 0.46 * 250), 1); place(this.b, t, 0.1, mid(1860, FL - 36 - 0.46 * 250), -1);
      const solid = seg(t, C.easy - 0.3, C.easy + 0.3);
      place(this.nd, t, 0.2, mid(2330, FL - 36 - 0.46 * 260), 1); this.nd.style.opacity = (+this.nd.style.opacity * (1 - solid)).toFixed(2);
      place(this.ns, t, C.easy - 0.3, mid(2330, FL - 36 - 0.46 * 260), 1);
      place(this.cone, t, 0.3, mid(2150, FL - 60)); fadeAfter(this.cone, t, C.easy, 0.3);
      place(this.truck, t, C.nw - 0.8, mid(2800, FL - 105));
      place(this.p1, t, C.rival - 0.2, mid(1710, 470), -2); place(this.p2, t, C.nw - 0.2, mid(2330, 470), 2);
      // the owner beside his shop, looking toward the rivals, then at the newcomer
      const PO = P(940, FL, ow, 1);
      pose(this.o, 'r-o', { f: mix([8, 6], [84, 10], clampU(t, C.pt - 0.2, C.pt + 0.4) * (1 - clampU(t, C.five, C.five + 0.5))), b: [-8, 4], look: [4, t > C.copy - 0.4 ? 2 : -1] }); stand(this.o, t, -0.3, 940, FL, 1);
      place(this.qm, t, C.copy - 0.2, mid(960, FL - R.height('owner', ow) - 70 + bob(t, 6, 5)), 5);
      // three guests deciding: they stand between the shops, look both ways, then two go to the rivals and one to our door
      const dec = [1100, 1290, 1480], dest = [760, 1560, 1860], go = (i) => clampU(t, C.steal - 0.2 + i * 0.35, C.steal + 1.5 + i * 0.35);
      this.gs.forEach((e, i) => { const u = go(i), x0 = lerp(dec[i], dest[i], u), mv = u > 0 && u < 1, face = dest[i] < dec[i] ? -1 : 1, lk = t < C.steal ? Math.sin(t * 3 + i) * 4 : 4;
        const x = x0 + (t < C.steal - 0.2 ? 26 * Math.sin(t * 1.1 + i * 2.1) : 0), pace = t < C.steal - 0.2 ? 26 * Math.sin(t * 1.1 + i * 2.1) : 0, pm = t < C.steal - 0.2;
        pose(e, 'r-g' + i, { ...walkArms(t, i, mv || pm ? 14 : 4), walk: mv || pm ? t * 8 + i : undefined, look: [lk, -1] });
        stand(e, t, 0.3 + i * 0.2, x, FL + (i === 1 ? -14 : 24), t < C.steal ? (Math.sin(t * 1.7 + i) > 0 ? 1 : -1) : face, step(t, C.steal, C.steal + 2.2, 6));
        if (u > 0.96) e.style.opacity = (+e.style.opacity * (1 - seg(t, C.steal + 1.55 + i * 0.35, C.steal + 1.8 + i * 0.35))).toFixed(2); });
      // the newcomer's worker brings a stove from the truck to the front of the site
      const wu = clampU(t, C.nw - 0.3, C.nw + 2.2), wx = lerp(2720, 2420, wu), carrying = t < C.easy + 0.2, down = clampU(t, C.easy - 0.6, C.easy + 0.2);
      const PW = P(wx, FL, bw, -1), wArm = mix([80, 18], [18, 20], down);
      pose(this.w, 'r-w', { f: wArm, b: wArm, walk: phase(t, C.nw - 0.3, C.nw + 2.2), look: [3, 0] }); stand(this.w, t, C.nw - 0.4, wx, FL, -1, step(t, C.nw - 0.3, C.nw + 2.2, 6));
      const hp = hand(PW, 'f', wArm);
      place(this.stove, t, C.nw - 0.2, mid(hp[0] + (carrying ? -6 : 0), carrying ? hp[1] - 10 : FL - 62), 0);
      const cam = R.path(t, V ? [[0, 1040], [C.rival - 0.2, 1040], [C.rival + 1.5, 1700], [C.nw - 0.6, 1950], [C.nw + 0.6, 2430], [C.copy - 0.6, 2430], [C.copy + 0.4, 1040]] : [[0, 1050], [C.rival - 0.2, 1100], [C.rival + 1.4, 1700], [C.nw - 0.2, 1900], [C.nw + 1.4, 2100], [C.copy - 0.7, 2100], [C.copy + 0.4, 1250]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 3 suppliers: a higher price, few suppliers pass the check
  CF.scenes.suppliers = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'suppliers'); this.host = host;
      this.C = { sup: T('ผู้ขายวัตถุดิบ', 'ผู้ขาย'), hard: T('เปลี่ยนเจ้ายาก', 'เปลี่ยนเจ้า'), bargain: T('ต่อรองได้มาก', 'ต่อรอง'), cost: T('ต้นทุนขึ้น', 'ต้นทุน'), price: T('ขึ้นราคาตามไม่ได้', 'ขึ้นราคา'), keep: T('รักษาคุณภาพ', 'คุณภาพ'), alt: T('หาทางเลือก', 'ทางเลือก') };
      const W = 3000, gw = V ? 190 : 205;
      host.insertAdjacentHTML('beforeend', R.world('s-wd', W, R.decor('in', W, { x0: 100, gap: 560 }) + R.floor('s-fl', W) +
        box('s-door', '<div style="width:170px;height:330px;background:#8B5E34;border:8px solid var(--ink);border-radius:10px 10px 0 0"></div><p style="font-weight:700;font-size:28px;text-align:center">ประตูหลัง</p>') +
        R.table('s-tb', 460) + R.table('s-ins', 420) + R.icon('s-crate', '📦', 120) + R.icon('s-crate2', '📦', 120) + R.lbl('s-tag', '🏷️', 'ราคาใหม่ ▲', 26, '#FFE0DA') + R.icon('s-nb', '📒', 84) +
        '<div class="card s-list" style="position:absolute;left:0;top:0;padding:10px 22px 14px;background:#fff;transform-origin:50% 100%"><p style="font-weight:700;font-size:' + (V ? 28 : 30) + 'px;margin-bottom:6px">ผู้ขายวัตถุดิบ</p>' +
        [['เจ้าเดิม', '✔', '#2B7A4B'], ['เจ้า B', '✖', '#E5402F'], ['เจ้า C', '✖', '#E5402F']].map(([n, m, c], i) => '<p class="s-r' + i + '" style="font-weight:700;font-size:' + (V ? 30 : 32) + 'px;white-space:nowrap;margin:2px 0">' + n + ' <span style="color:' + c + '">' + m + '</span>' + (i ? ' <span style="font-size:' + (V ? 24 : 26) + 'px;color:var(--ink2)">ไม่ผ่านตรวจ</span>' : '') + '</p>').join('') + '</div>' +
        R.paper('s-cost', 'ต้นทุน <span style="color:var(--main)">▲</span>', 34, '#F7C6BD') + box('s-menu', '<div style="width:300px;height:260px;background:#FFF4E3;border:7px solid var(--ink);border-radius:14px;text-align:center"><p style="font-weight:700;font-size:40px;margin-top:10px">เมนู</p><p style="font-size:70px;line-height:1.1">🍜</p></div><div style="width:12px;height:200px;background:var(--ink);margin:0 auto"></div>') +
        R.paper('s-mp', 'ราคา', 32, '#FFE680') + R.icon('s-x', '🙅', 110) +
        R.person('s-sp', 'guest', gw, '#C7791A') + R.person('s-o', 'owner', V ? 200 : 215) + R.person('s-gu', 'guest', gw, '#245FA6') + R.person('s-ch', 'chef', V ? 200 : 215) + R.icon('s-lens', '🔍', 100) + R.icon('s-q', '❓', 110)));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('s-wd'), fl: g('s-fl'), door: g('s-door'), tb: g('s-tb'), ins: g('s-ins'), crate: g('s-crate'), crate2: g('s-crate2'), tag: g('s-tag'), nb: g('s-nb'), list: g('s-list'), cost: g('s-cost'), menu: g('s-menu'), mp: g('s-mp'), x: g('s-x'), sp: g('s-sp'), o: g('s-o'), gu: g('s-gu'), ch: g('s-ch'), lens: g('s-lens'), qm: g('s-q'), rows: [0, 1, 2].map((i) => g('s-r' + i)) });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, ow = V ? 200 : 215, gw = V ? 190 : 205;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      this.door.style.opacity = 1; this.door.style.transform = at(150, FL - 366);
      const topA = R.tbl(this.tb, 1000, FL, 460), topI = R.tbl(this.ins, 2330, FL, 420);
      // the supplier carries a crate in, sets it on the table, then holds out the new price to the owner
      const wu = clampU(t, 0.1, C.sup + 1.6), sx = lerp(260, 700, wu), put = clampU(t, C.sup + 1.2, C.sup + 2.1), offer = clampU(t, C.hard - 0.6, C.hard - 0.1) * (1 - clampU(t, C.cost + 0.2, C.cost + 0.7));
      const PS = P(sx, FL, gw, 1), carry = mix([72, 38], [60, 30], put), sArm = mix(carry, [92, 4], offer);
      pose(this.sp, 's-sp', { f: sArm, b: put < 1 ? carry : [8, 6], walk: phase(t, 0.1, C.sup + 1.6), look: [4, -1] }); stand(this.sp, t, -0.2, sx, FL, 1, step(t, 0.1, C.sup + 1.6, 6));
      const hp = hand(PS, 'f', carry);
      place(this.crate, t, 0.0, mid(lerp(hp[0] + 16, 900, put), lerp(hp[1] - 22, topA - 62, put)), 0);
      const th = hand(PS, 'f', sArm); place(this.tag, t, C.hard - 0.6, mid(th[0] + 40, th[1] - 74), -3); fadeAfter(this.tag, t, C.cost + 0.4, 0.3);
      // the owner holds the notebook, turns the pages, finds few suppliers that pass the check; then walks to the menu board
      const toBoard = clampU(t, C.cost + 0.4, C.cost + 1.9), ox = lerp(1180, 1600, toBoard), face = toBoard > 0.4 ? 1 : -1, PO = P(ox, FL, ow, face);
      const rs = Math.max(C.price - 0.2, C.cost + 2.0), raise = clampU(t, rs, rs + 0.6) * (1 - clampU(t, rs + 1.8, rs + 2.4)), grab = clampU(t, rs - 0.5, rs);
      const tagPos = [1792, lerp(FL - 130, FL - 200, raise)];
      const bArm = mix([40, 105], [62, 88], 0.5 + 0.5 * Math.sin(t * 2.6));
      const pageArm = mix([8, 6], [62, 74], clampU(t, C.hard - 0.4, C.hard + 0.1)), fArm = t < C.cost + 0.4 ? mix(pageArm, [48, 96], 0.5 + 0.5 * Math.sin(t * 5) * clampU(t, C.hard + 0.1, C.hard + 0.3)) : mix(mix([8, 6], R.reach(PO, tagPos[0], tagPos[1] - 24), grab), [8, 6], clampU(t, rs + 2.0, rs + 2.6));
      pose(this.o, 's-o', { f: fArm, b: t < rs + 2.0 ? bArm : [-8, 4], walk: phase(t, C.cost + 0.4, C.cost + 1.9), look: [4, 0] });
      stand(this.o, t, -0.3, ox, FL, face, step(t, C.cost + 0.4, C.cost + 1.9, 6));
      const hb = hand(PO, 'b', bArm); place(this.nb, t, 0.0, mid(hb[0], hb[1] - 28), -4); this.nb.style.opacity = (t < rs + 2.0 ? 1 : 0).toFixed(1);
      place(this.list, t, C.hard + 0.1, mid(hb[0] + (V ? 40 : 60) * -1 * face + 0, hb[1] - 190), -1); this.list.style.opacity = (+this.list.style.opacity * (1 - seg(t, C.cost - 0.2, C.cost + 0.1))).toFixed(2);
      this.rows.forEach((e, i) => { e.style.opacity = seg(t, C.hard + 0.3 + i * 0.8, C.hard + 0.5 + i * 0.8).toFixed(2); });
      place(this.cost, t, C.cost - 0.2, mid(1180, FL - 560), -2);
      this.cost.style.transform += ' scale(' + (1 + 0.15 * Math.exp(-(t - C.cost) * 4) * (t > C.cost ? Math.abs(Math.sin((t - C.cost) * 8)) : 0)).toFixed(3) + ')'; fadeAfter(this.cost, t, rs + 2.4, 0.3);
      // the menu board with its price tag: the owner raises the tag and a guest turns away
      place(this.menu, t, C.cost + 0.2, mid(1700, FL - 190), 0);
      place(this.mp, t, C.cost + 0.3, mid(tagPos[0], tagPos[1]), 2);
      const away = clampU(t, rs + 0.5, rs + 2.6), gx = lerp(2000, 2750, away);
      pose(this.gu, 's-gu', { ...walkArms(t, 2, away > 0 && away < 1 ? 20 : 4), walk: away > 0 && away < 1 ? t * 11 : undefined, look: [3, 0] });
      stand(this.gu, t, C.cost + 0.2, gx, FL, away > 0.05 ? 1 : -1, step(t, rs + 0.5, rs + 2.6, 6));
      place(this.x, t, rs + 0.6, mid(2010, FL - R.height('guest', gw) - 60 + bob(t, 5)), 4); fadeAfter(this.x, t, rs + 2.2, 0.3);
      // the chef checks another supplier's crate with a lens; the question stays open
      place(this.crate2, t, C.keep - 1.2, mid(2330, topI - 62), 0);
      const look = clampU(t, C.keep - 0.6, C.keep + 0.4), PC = P(2540, FL, V ? 200 : 215, -1), cArm = mix([8, 6], R.reach(PC, 2350, topI - 84), look);
      pose(this.ch, 's-ch', { f: cArm, b: [-8, 4], look: [4, 3] }); stand(this.ch, t, C.keep - 0.8, 2540, FL, -1);
      const lh = hand(PC, 'f', cArm); place(this.lens, t, C.keep - 0.5, mid(lh[0] - 6 + 8 * Math.sin(t * 2) * look, lh[1] + 4), -20);
      place(this.qm, t, C.keep + 0.5, mid(2420, FL - 500 + bob(t, 7, 5)), 5);
      const cam = R.path(t, V ? [[0, 500], [C.sup + 1.2, 800], [C.hard - 0.5, 950], [C.cost, 1180], [C.cost + 1.4, 1500], [rs + 1.8, 1700], [C.keep - 0.9, 2400], [C.keep + 1, 2400]] : [[0, 780], [C.hard - 0.5, 1000], [C.cost, 1180], [C.cost + 1.4, 1400], [rs + 1.8, 1550], [C.keep - 0.9, 2100], [C.keep + 1, 2100]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 4 buyers: compare on a phone, a ready meal, a lunch box from home
  CF.scenes.buyers = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'buyers'); this.host = host;
      this.C = { cust: T('ฝั่งลูกค้า'), cmp: T('เทียบราคา'), sw: T('เปลี่ยนร้านได้ง่าย', 'เปลี่ยนร้าน'), sub: T('สินค้าทดแทน', 'ทดแทน'), meal: T('อาหารพร้อมทาน', 'พร้อมทาน'), home: T('ทำกินเอง', 'กินเอง'), notus: T('ไม่ใช่ร้านแบบเรา', 'ไม่ใช่ร้าน'), same: T('มื้อเดียวกัน') };
      const W = 3000, gw = V ? 180 : 195;
      host.insertAdjacentHTML('beforeend', R.world('b-wd', W, R.decor('out', W, { noTrees: true }) + R.floor('b-fl', W) +
        R.shop('b-us', 280, '#E5402F', { cap: 'ร้านเรา', size: 32 }) + R.shop('b-rv', 250, '#245FA6', { cap: 'อีกร้าน', size: 32 }) + R.shop('b-rd', 270, '#2B7A4B', { cap: 'พร้อมทาน', size: 32 }) + R.icon('b-bento', '🍱', 80) +
        R.table('b-dk', 400) + R.icon('b-pc', '🖥️', 110) + R.icon('b-box', '🍱', 100) + R.icon('b-home', '🏠', 90) +
        '<div class="card b-ph" style="position:absolute;left:0;top:0;padding:10px 22px 14px;background:#fff;transform-origin:50% 100%"><p style="font-weight:700;font-size:' + (V ? 28 : 30) + 'px;white-space:nowrap">ร้านเรา ⭐⭐⭐⭐ ⇄ อีกร้าน ⭐⭐⭐⭐</p></div>' + R.icon('b-pho', '📱', 72) +
        R.pill('b-p1', 'ลูกค้า', V ? 34 : 38, '#6B3FA0') + R.pill('b-p2', 'ของทดแทน', V ? 34 : 38, '#E5402F') + R.icon('b-bag', '🛍️', 90) +
        R.person('b-a', 'guest', gw, '#C7791A') + R.person('b-o', 'owner', V ? 200 : 215) + R.person('b-b', 'guest', gw, '#6B3FA0') + R.person('b-c', 'guest', gw, '#245FA6')) + hud('b-hud', V));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('b-wd'), fl: g('b-fl'), us: g('b-us'), rv: g('b-rv'), rd: g('b-rd'), bento: g('b-bento'), dk: g('b-dk'), pc: g('b-pc'), box: g('b-box'), home: g('b-home'), ph: g('b-ph'), pho: g('b-pho'), p1: g('b-p1'), p2: g('b-p2'), bag: g('b-bag'), a: g('b-a'), o: g('b-o'), b: g('b-b'), c: g('b-c'), hud: g('b-hud') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, ow = V ? 200 : 215, gw = V ? 180 : 195;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      this.hud.style.opacity = 1; hudRender(this.host, 'b-hud', t, { 0: -1, 1: -1, 2: -1, 3: C.cust, 4: C.sub }, t < C.sub - 0.2 ? 3 : 4);
      place(this.us, t, -0.2, mid(560, FL - 36 - 0.46 * 280), -1); place(this.rv, t, -0.1, mid(980, FL - 36 - 0.46 * 250), 1);
      place(this.rd, t, C.sub - 0.5, mid(1930, FL - 36 - 0.46 * 270), -1); place(this.bento, t, C.meal - 0.3, mid(1930, FL - 36 - 0.46 * 270 - 190), 3);
      // guest A compares two shops on a phone, then walks to the other one
      const sw = clampU(t, C.sw - 0.2, C.sw + 1.8), ax = lerp(780, 1000, sw), PA = P(ax, FL, gw, 1), aArm = mix([55, 85], [40, 75], sw);
      pose(this.a, 'b-a', { f: aArm, b: [-6, 4], walk: phase(t, C.sw - 0.2, C.sw + 1.8), look: [4, 3] }); stand(this.a, t, -0.2, ax, FL - 6, 1, step(t, C.sw - 0.2, C.sw + 1.8, 5));
      place(this.ph, t, C.cmp - 0.4, mid(ax + 10, FL - R.height('guest', gw) - 110 + bob(t, 3, 3)), -2);
      const hA = hand(PA, 'f', aArm); place(this.pho, t, -0.1, mid(hA[0] + 6, hA[1] - 18), -8); if (sw > 0.97) fadeAfter(this.pho, t, C.sw + 2.0, 0.3);
      this.ph.style.transform += sw > 0 ? ' rotateY(' + (sw * 180).toFixed(0) + 'deg)' : ''; if (sw > 0.55) this.ph.style.opacity = (+this.ph.style.opacity * (1 - seg(t, C.sw + 0.9, C.sw + 1.3))).toFixed(2);
      if (sw > 0.97) fadeAfter(this.a, t, C.sw + 2.0, 0.3);
      place(this.p1, t, C.cust - 0.2, mid(ax, FL - R.height('guest', gw) - 300), -2); fadeAfter(this.p1, t, C.sub - 0.3, 0.3);
      // the owner stands in the middle and sees both ways
      const lk = t < C.sub - 0.3 ? -4 : t < C.home - 0.2 ? 4 : 4, ly = 0;
      pose(this.o, 'b-o', { f: [8, 6], b: [-8, 4], look: [t < C.sw + 1 ? -4 : 4, ly + (t > C.same - 0.5 ? 1 : 0)] });
      stand(this.o, t, -0.3, 1380, FL, t < C.sub - 0.3 ? -1 : 1);
      // guest B walks into the ready-meal shop and comes out with a box
      const into = clampU(t, C.meal - 0.8, C.meal + 0.5), out = clampU(t, C.meal + 1.0, C.meal + 2.6), bx = out > 0 ? lerp(1930, 2150, out) : lerp(1720, 1930, into);
      const PB = P(bx, FL, gw, 1), bArm = mix([8, 6], [58, 66], out);
      pose(this.b, 'b-b', { f: bArm, b: [-8, 4], walk: (into > 0 && into < 1) || (out > 0 && out < 1) ? t * 11 : undefined, look: [4, 0] });
      stand(this.b, t, C.sub - 0.6, bx, FL - 18, 1, step(t, C.meal - 0.8, C.meal + 0.5, 6) + step(t, C.meal + 1.0, C.meal + 2.6, 6));
      if (into > 0.85 && out === 0) this.b.style.opacity = 0; if (out > 0) this.b.style.opacity = seg(t, C.meal + 1.0, C.meal + 1.2).toFixed(2);
      const hb = hand(PB, 'f', bArm); place(this.bag, t, C.meal + 1.1, mid(hb[0] + 8, hb[1] + 24), 3);
      // guest C opens a lunch box from home at an office desk
      R.tbl(this.dk, 2560, FL, 400);
      const dt = FL - 22 - R.legs(400) - 5; place(this.pc, t, C.home - 0.6, mid(2680, dt - 52), 0);
      const open = clampU(t, C.home + 0.0, C.home + 0.9), PC = P(2480, FL, gw, 1), cArm = mix([20, 40], [60, 60], open);
      pose(this.c, 'b-c', { f: cArm, b: [-6, 4], look: [4, 3] }); stand(this.c, t, C.home - 0.8, 2480, FL, 1);
      const hc = hand(PC, 'f', cArm); place(this.box, t, C.home - 0.3, mid(2570, dt - 44 - open * 6), -3 * (1 - open));
      this.box.style.transform += ' scaleY(' + (1 + 0.1 * open).toFixed(2) + ')';
      place(this.home, t, C.home + 0.3, mid(2600, dt - 200 + bob(t, 4, 4)), 3);
      place(this.p2, t, C.sub - 0.2, mid(2040, FL - 470), 2);
      const cam = R.path(t, V ? [[0, 800], [C.sw + 0.2, 950], [C.sub - 0.4, 1500], [C.meal + 0.4, 1950], [C.home - 0.3, 2400], [C.same + 1, 2400]] : [[0, 1000], [C.sw + 0.5, 1150], [C.sub - 0.3, 1500], [C.home - 0.3, 1950], [C.same + 1, 1950]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 5 home: back in the shop, the lease beside the office-lunch picture, the question
  CF.scenes.home = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'home'); this.host = host;
      this.C = { five: T('ทั้งห้าแรง', 'ห้าแรง'), prof: T('กำไรถูกกด', 'ถูกกดตรงไหน'), notj: T('ไม่ได้ตัดสิน'), back: T('กลับมาถาม', 'กลับมา'), branch: T('ลงทุนสาขาใหม่', 'สาขาใหม่'), old: T('ใช้ร้านเดิม', 'ร้านเดิม'), off: T('ให้ออฟฟิศก่อน', 'ออฟฟิศ') };
      const W = 2600, gw = V ? 180 : 195;
      host.insertAdjacentHTML('beforeend', R.world('h-wd', W, R.decor('in', W, { x0: 120, gap: 620 }) + R.floor('h-fl', W) +
        R.table('h-t1', 460) + R.icon('h-f1', '🍜', 80) + R.icon('h-f2', '🍜', 80) + R.icon('h-st', '♨️', 56) +
        R.person('h-g1', 'guest', gw, '#6B3FA0') + R.person('h-g2', 'guest', gw, '#C7791A') +
        R.table('h-ct', 560) + R.icon('h-bx0', '🍱', 70) + R.icon('h-bx1', '🍱', 70) + R.icon('h-bag', '🛍️', 100) + R.person('h-w', 'waiter', gw) + R.person('h-ld', 'lead', gw) +
        '<div class="card h-pic" style="position:absolute;left:0;top:0;padding:10px 24px 14px;background:#fff;text-align:center;transform-origin:50% 50%"><p style="font-size:' + (V ? 70 : 80) + 'px;line-height:1">🍱 → 🏢</p><p style="font-weight:700;font-size:' + (V ? 28 : 32) + 'px;white-space:nowrap">ชุดอาหารไปออฟฟิศ</p></div>' +
        R.lbl('h-nb', '📒', 'ประเมินร้าน', 26) + R.lbl('h-ls', '📜', 'ใบค่าเช่า', 26, '#FFF4E3') + R.person('h-o', 'owner', V ? 200 : 215) +
        R.lbl('h-c1', '📜', 'สาขาใหม่', V ? 28 : 32, '#FFF4E3') + R.lbl('h-c2', '🍱', 'ลองขายออฟฟิศก่อน', V ? 28 : 32, '#E3F3EA') + R.icon('h-q', '❓', 110)) +
        '<div class="h-coin" style="position:absolute;left:0;top:0;transform-origin:50% 100%;text-align:center"><p style="font-size:' + (V ? 96 : 110) + 'px;line-height:1">🪙</p></div><p class="h-ar" style="position:absolute;left:0;top:0;font-size:' + (V ? 60 : 70) + 'px;line-height:1;white-space:nowrap;transform-origin:50% 100%">⬇️⬇️⬇️⬇️⬇️</p>' + hud('h-hud', V));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('h-wd'), fl: g('h-fl'), t1: g('h-t1'), f1: g('h-f1'), f2: g('h-f2'), st: g('h-st'), g1: g('h-g1'), g2: g('h-g2'), ct: g('h-ct'), bx: [0, 1].map((i) => g('h-bx' + i)), bag: g('h-bag'), w: g('h-w'), ld: g('h-ld'), pic: g('h-pic'), nb: g('h-nb'), ls: g('h-ls'), o: g('h-o'), c1: g('h-c1'), c2: g('h-c2'), qm: g('h-q'), coin: g('h-coin'), ar: g('h-ar'), hud: g('h-hud') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, ow = V ? 200 : 215, gw = V ? 180 : 195;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      // all five forces press on the profit coin
      this.hud.style.opacity = 1; hudRender(this.host, 'h-hud', t, { 0: -1, 1: -1, 2: -1, 3: -1, 4: -1 }, -1);
      const press = clampU(t, C.prof - 0.3, C.prof + 0.6) * (1 - clampU(t, C.notj + 0.2, C.notj + 0.9));
      const cp = V ? [800, 450] : [420, 250]; place(this.ar, t, C.prof - 0.3, mid(cp[0], cp[1] - 90 + 10 * Math.abs(Math.sin(t * 6)) * press), 0); this.ar.style.opacity = (+this.ar.style.opacity * (1 - clampU(t, C.notj + 0.2, C.notj + 0.9))).toFixed(2);
      place(this.coin, t, C.five - 0.2, at(cp[0] - 50, cp[1] + 30)); this.coin.style.transform += ' translate(0px,0px) scale(' + (1.1 - 0.28 * press).toFixed(3) + ',' + (1.1 - 0.5 * press).toFixed(3) + ')';
      // regular guests eating, steam rising
      const topA = R.tbl(this.t1, 820, FL, 460);
      place(this.f1, t, 0.0, mid(790, topA - 40), -2); place(this.f2, t, 0.1, mid(900, topA - 40), 2); this.st.style.opacity = 0.5 + 0.5 * Math.sin(t * 3); this.st.style.transform = mid(795, topA - 100 - ((t * 24) % 30));
      const eat = (i) => Math.max(0, Math.sin(t * 2.4 + i * 1.7));
      pose(this.g1, 'h-g1', { f: mix([30, 60], [58, 90], eat(0)), b: [-6, 4], look: [4, 3] }); stand(this.g1, t, -0.2, 700, FL, 1);
      pose(this.g2, 'h-g2', { f: mix([30, 60], [58, 90], eat(1)), b: [-6, 4], look: [-4, 3] }); stand(this.g2, t, -0.1, 980, FL, -1);
      // the delivery team packs lunch boxes
      const topB = R.tbl(this.ct, 1560, FL, 560), pack = (i) => clampU(t, C.five + 0.4 + i * 1.3, C.five + 1.1 + i * 1.3);
      place(this.bag, t, 0.0, mid(1620, topB - 50), 0);
      const PW = P(1500, FL, gw, 1), wA = mix([10, 20], [55, 60], 0.5 + 0.5 * Math.sin(t * 3));
      pose(this.w, 'h-w', { f: wA, b: [-6, 4], look: [4, 3] }); stand(this.w, t, 0.0, 1500, FL, 1);
      pose(this.ld, 'h-ld', { f: [20, 40], b: [-6, 4], look: [4, 1] }); stand(this.ld, t, 0.1, 1290, FL, 1);
      this.bx.forEach((e, i) => { const u = pack(i), hp = hand(PW, 'f', wA); place(e, t, 0.0, mid(lerp(1500 + i * 30, 1620, u), lerp(topB - 38, topB - 70 - 10 * Math.sin(u * 3.14), u)), 0); e.style.opacity = (u < 1 ? 1 : 0).toFixed(1); });
      place(this.pic, t, 0.1, mid(1500, FL - 560), 0);
      // the owner comes back across the shop with notebook and lease and lays the lease beside the picture
      const walk = clampU(t, 0.6, C.back + 0.2), ox = lerp(2600, 1960, walk), lay = clampU(t, C.back + 0.1, C.back + 1.0);
      const PO = P(ox, FL, ow, -1), oArm = mix([70, 100], [20, 35], lay), bArm = mix([22, 28], [88, 12], lay);
      pose(this.o, 'h-o', { f: oArm, b: bArm, walk: phase(t, 0.6, C.back + 0.2), look: [t < C.back ? 4 : (t < C.off - 0.5 ? 3 : -3), t < C.back ? 0 : -1] }); stand(this.o, t, -0.3, ox, FL, -1, step(t, 0.6, C.back + 0.2, 6));
      held(this.nb, t, 0, PO, 'f', oArm, 6, -34, -3); this.nb.style.opacity = (+this.nb.style.opacity * (1 - lay)).toFixed(2);
      const hb = hand(PO, 'b', bArm), dest = [1700, topB - 52];
      place(this.ls, t, 0, mid(lerp(hb[0] + 8, dest[0], lay), lerp(hb[1] + 36, dest[1], lay)), 6 * (1 - lay));
      // the question: two ways, the owner looks from one to the other
      place(this.c1, t, C.branch - 0.3, mid(ox - (V ? 210 : 260), FL - R.height('owner', ow) - (V ? 90 : 60)), -3); place(this.c2, t, C.off - 0.8, mid(ox + (V ? -20 : 330), FL - R.height('owner', ow) - (V ? 230 : 60)), 3);
      place(this.qm, t, C.old - 0.2, mid(ox + (V ? 150 : 30), FL - R.height('owner', ow) - (V ? 120 : 70) + bob(t, 6, 5)), 5);
      const cam = R.path(t, V ? [[0, 1700], [C.back, 1780], [C.off + 1, 1780]] : [[0, 1300], [C.back - 1, 1500], [C.back + 1, 1650], [C.off + 1, 1650]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 6 close: the unsigned lease, three papers on the table, the next episode
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close'); this.host = host;
      this.C = { who: T('ตลาดของคุณ', 'ใครกดดัน'), most: T('กดดันกำไรมากที่สุด', 'มากที่สุด'), know: T('รู้แรงกดดัน'), grow: T('ค่อยเลือกวิธีโต', 'วิธีโต'), nb: T('ไม่จำเป็นต้องเริ่ม', 'ไม่จำเป็น'), br: T('เปิดสาขา'), ep: T('ตอนหน้า'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      const W = 2300, tw = 950;
      host.insertAdjacentHTML('beforeend', R.world('c-wd', W, R.decor('in', W, { x0: 160, gap: 700 }) + R.floor('c-fl', W) + R.person('c-o', 'owner', V ? 210 : 225) + R.table('c-tb', tw) +
        R.paper('c-ls', '📜 ใบค่าเช่า', 30, '#FFF4E3') + '<p class="stamp green c-st" style="font-size:' + (V ? 30 : 36) + 'px;padding:0 20px 10px;border-width:8px">ยังไม่เซ็น</p>' +
        R.paper('c-p0', '👥 ลูกค้าเดิม', 30, '#E3F3EA') + R.paper('c-p1', '📋 เมนูใหม่', 30, '#FFF4E3') + R.paper('c-p2', '🏢 สำนักงาน', 30, '#E3EEFA') + R.icon('c-fold', '🗂️', 96)) +
        hud('c-hud', V) + R.icon('c-q', '❓', V ? 130 : 150) + KIT.nextCard(V, 'cl-next', 'Ansoff Matrix', 'โตได้หลายทาง ไม่ต้องเปิดสาขาก่อน') + KIT.siteBlock(V, 'Strategic Management · Michael Porter'));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('c-wd'), fl: g('c-fl'), o: g('c-o'), tb: g('c-tb'), ls: g('c-ls'), st: g('c-st'), ps: [0, 1, 2].map((i) => g('c-p' + i)), fold: g('c-fold'), hud: g('c-hud'), qm: g('c-q') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, ow = V ? 210 : 225, out = C.ep - 0.5, tw = 950;
      const top = R.tbl(this.tb, 1125, FL, tw), cardY = top - 34, restArm = [8, 6];
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      // the owner stands behind the table. He lays the unsigned lease down, then takes three papers from a folder in his other hand
      // and lays them in a row; he steps along the table before each one so that his hand really reaches the spot.
      const pt = [C.know + 0.4, C.know + 2.3, C.know + 4.2], spot = [1060, 1230, 1400], oxs = [880, 1040, 1210], leaseX = 850;
      let ox = 700; for (let i = 0; i < 3; i++) ox = lerp(ox, oxs[i], clampU(t, pt[i] - 0.9, pt[i] - 0.3));
      const PO = P(ox, FL, ow, 1), bArm = [50, 22];
      const hbk = hand(PO, 'b', bArm), fold = [hbk[0] + 6, hbk[1] - 4];
      // front-hand target path: (time, x, y); between the points the hand moves eased
      const path = [[0.0, PO.x + 60, FL - 360, 1], [1.0, leaseX, cardY - 10, 1], [1.6, leaseX, cardY - 10, 1], [2.1, PO.x + 60, FL - 330, 0]];
      let tgt = null, act = 0;
      const lay = clampU(t, 0.1, 1.0), drop = clampU(t, 1.0, 1.4);
      if (t < 2.2) { tgt = [lerp(PO.x + 70, leaseX, lay), lerp(FL - 380, cardY - 8, lay)]; act = 1 - clampU(t, 1.5, 2.1); }
      for (let i = 0; i < 3; i++) {
        const a = pt[i] - 0.3, g = pt[i] + 0.15, p = pt[i] + 0.9, r = pt[i] + 1.5;
        if (t >= a && t < r) { const u1 = clampU(t, a, g), u2 = clampU(t, g, p); tgt = u2 > 0 ? [lerp(fold[0], spot[i], u2), lerp(fold[1], cardY - 8, u2) - 40 * Math.sin(u2 * Math.PI)] : [lerp(PO.x + 70, fold[0], u1), lerp(FL - 330, fold[1], u1)]; act = t < p + 0.1 ? 1 : 1 - clampU(t, p + 0.1, r); }
      }
      const fArm = tgt ? mix(restArm, R.reach(PO, tgt[0], tgt[1]), act) : restArm;
      pose(this.o, 'c-o', { f: fArm, b: bArm, walk: phase(t, pt[0] - 0.9, pt[0] - 0.3) || phase(t, pt[1] - 0.9, pt[1] - 0.3) || phase(t, pt[2] - 0.9, pt[2] - 0.3), look: [4, t > C.most ? 2 : 0] });
      stand(this.o, t, -0.2, ox, FL, 1, step(t, pt[0] - 0.9, pt[0] - 0.3, 6) + step(t, pt[1] - 0.9, pt[1] - 0.3, 6) + step(t, pt[2] - 0.9, pt[2] - 0.3, 6));
      const hf = hand(PO, 'f', fArm);
      place(this.fold, t, pt[0] - 0.8, mid(fold[0] + 4, fold[1] - 44), -4);
      // lease: in the hand until it is set down, then it stays on the table
      place(this.ls, t, 0.0, mid(t < 1.2 ? hf[0] + 6 : leaseX, t < 1.2 ? hf[1] - 10 : cardY), t < 1.2 ? 6 : -2);
      place(this.st, t, 1.8, mid(leaseX + 10, cardY - 90), -5);
      this.ps.forEach((e, i) => { const p = pt[i] + 0.9, inHand = t >= pt[i] + 0.15 && t < p + 0.1, x = inHand ? hf[0] + 4 : t >= p + 0.1 ? spot[i] : fold[0], y = inHand ? hf[1] - 10 : t >= p + 0.1 ? cardY : fold[1] - 44;
        place(e, t, pt[i] - 0.05, mid(x, y), t >= p + 0.1 ? (i - 1) * 3 : 4); });
      // the narrator's question: the five tags light one after another with a question mark
      this.hud.style.opacity = (seg(t, C.who - 0.2, C.who) * (1 - seg(t, C.know - 0.3, C.know))).toFixed(2);
      const hot = Math.floor(Math.max(0, t - C.who) / 0.55) % 5; hudRender(this.host, 'c-hud', t, { 0: -1, 1: -1, 2: -1, 3: -1, 4: -1 }, t > C.who && t < C.know - 0.3 ? hot : -1);
      place(this.qm, t, C.most - 0.2, V ? mid(860, 620 + bob(t, 8, 4)) : mid(1560, 300 + bob(t, 8, 4)), 6); fadeAfter(this.qm, t, C.know - 0.3, 0.3);
      const cam = R.path(t, V ? [[0, 900], [pt[0] - 0.3, 1000], [pt[2], 1180], [pt[2] + 3, 1180]] : [[0, 1000], [pt[0] - 0.3, 1050], [pt[2], 1150], [pt[2] + 3, 1150]]);
      R.cam(this.wd, V, cam.cx, cam.z);
      const fo = 1 - seg(t, out, out + 0.3);
      this.wd.style.opacity = fo.toFixed(2); this.hud.style.opacity = (+this.hud.style.opacity * fo).toFixed(2); this.qm.style.opacity = (+this.qm.style.opacity * fo).toFixed(2);
      endRender(this.host, t, V, C.ep - 0.1, C.see < 1 ? C.nm - 0.8 : C.see, C.nm);
    },
  };

  R.mount();
})();
