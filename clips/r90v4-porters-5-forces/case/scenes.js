/* Porter's 5 Forces, episode 14 (90-second remake on the locked central cast): people come only from window.CAST (cast-central.js = Character-Reference-v1/cast-all.json)
   and are drawn by rig27.js (faces, eyes, hair, arms that reach); the street and the shop come from lib27.js / shop27.js. Narration is the recorded one (voice/ shared with v1).
   1 the owner (notebook + unsigned lease) walks the office street among five different passers; rival shops put up sale signs; "sold a lot is not profit left" card.
   2 three guests deciding between shops (customer_a/b/c), the newcomer's worker (rival_worker) carries a stove to an empty site that turns into a shop.
   3 the supplier (supplier_rep) carries a crate in, holds out a higher price tag, the owner finds few suppliers that pass the check; a guest (customer_c) turns away from a raised menu price; the chef inspects the crate.
   4 customer_a compares two shops on a phone, customer_b buys a ready meal, customer_c opens a lunch box from home at an office desk; the owner sees both ways.
   5 back in the shop: diners eat, waiter_a and the lead pack lunch boxes, the owner lays the lease beside the office-lunch picture and asks the question.
   6 the owner lays the unsigned lease and three papers on the table; the next-episode card and the site name.
   Facts only from the brief: five forces, no percentages, no price-rise number, no rating. Cues are spoken words. */
(() => {
  const L = window.L27, { CF, K, R, S, INK, FLOOR, seg, lerp, sg, put, atp, bob, HEARD, camSet, svgOpen, op, G, P, rest, walkTo, moving, q } = L, KIT = window.KIT;
  const PERSON = R.personSVG, cast = window.CAST, FORCES = ['คู่แข่งเดิม', 'รายใหม่', 'ผู้ขาย', 'ลูกค้า', 'ของทดแทน'];
  const SHOP = { x0: -700, x1: 3300, windows: [330, 1900, 2750], plants: [-120] };
  const backdrop = (extra) => S.back(Object.assign({}, SHOP, extra || {}));
  const wob = (p, t, k, on) => { if (on) { p.walk(t * 11 + k, 26); L.rest(p, 30 * Math.sin(t * 11 + k)); } else p.walk(0, 0); };
  const bubbleQ = (cls) => L.emoji(cls, '❓', 110);
  const hudIn = (host, cls, t, t0) => { q(host, '.' + cls).style.opacity = seg(t, t0, t0 + 0.3).toFixed(2); };
  const hudShow = (host, cls, t, t0) => FORCES.forEach((_, i) => { q(host, '.' + cls + i).style.opacity = seg(t, t0 + i * 0.12 - 0.2, t0 + i * 0.12).toFixed(2); });
  const tagBox = (cls, w, h, fill, txt, fs) => '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + INK + '" stroke-width="6"/><text y="' + fs * 0.35 + '" text-anchor="middle" font-size="' + fs + '" font-weight="700" fill="' + INK + '">' + txt + '</text></g>';
  const COIN = (cls, r) => '<g class="' + cls + '"><circle r="' + (r || 46) + '" fill="#FFC21A" stroke="' + INK + '" stroke-width="6"/><circle r="' + ((r || 46) * 0.66) + '" fill="none" stroke="' + INK + '" stroke-width="4" opacity=".5"/></g>';

  // =========================================================================================== 1 open: crowd, rival sale signs, lease in hand
  CF.scenes.open = {
    init(host, api) {
      const T = HEARD(api, 'open'), W = api.W, H = api.H, RC = ['#E5402F', '#245FA6', '#6B3FA0', '#C7791A', '#2B7A4B'];
      this.C = { crowd: T('คนเยอะ'), q: T('น่าเปิดร้านไหม', 'เปิดร้านไหม'), sign: T('ยังไม่ทันเซ็น', 'ไม่ทันเซ็น'), sale: T('ร้านลดราคา', 'ลดราคา'), sold: T('ขายได้เยอะ'), but: T('ไม่ได้แปลว่า', 'ไม่ได้แปล'), prof: T('เหลือกำไร', 'กำไรเยอะ') };
      this.crowd = ['customer_a', 'customer_b', 'customer_c', 'diner_a', 'diner_b'];
      const plates = [0, 1, 2, 3, 4].map((i) => S.plate('pp' + i)).join('');
      const body = L.street({ x0: -700, x1: 3600 }) + L.shopF('site', 300, '#8A8F99', 'ทำเลนี้', true) + RC.map((c, i) => L.shopF('rs' + i, 230, c)).join('') + RC.map((_, i) => L.saleTag('tg' + i)).join('') +
        [1, 3, 0, 2, 4].map((i) => PERSON('g' + i, cast[this.crowd[i]])).join('') + PERSON('ow', cast.owner) + L.book('nb', '') + L.lease('ls', '') + bubbleQ('qm') +
        '<g class="card"><rect x="-330" y="-110" width="660" height="220" rx="22" fill="#fff" stroke="' + INK + '" stroke-width="6"/><text x="-170" y="-50" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">ขายได้</text>' + plates + '<text x="110" y="30" text-anchor="middle" font-size="84" font-weight="700" fill="' + INK + '">≠</text><text x="210" y="-50" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">กำไร</text>' + COIN('cn') + '</g>';
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      Object.assign(this, { ow: new R.Person(host, 'ow') }); this.gs = this.crowd.map((_, i) => new R.Person(host, 'g' + i));
      ['site', 'nb', 'ls', 'qm', 'card', 'cn'].forEach((c) => (this[c] = q(host, '.' + c))); this.rs = RC.map((_, i) => q(host, '.rs' + i)); this.tg = RC.map((_, i) => q(host, '.tg' + i)); this.pp = [0, 1, 2, 3, 4].map((i) => q(host, '.pp' + i));
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, tA = C.q + 0.1, sx = [1850, 2120, 2390, 2660, 2930];
      const slow = [C.sale - 0.3, C.prof + 1.2], oxA = lerp(330, 1250, sg(t, 0, tA)), ox = t < tA ? oxA : lerp(1250, 1800, seg(t, slow[0], slow[1]));
      const fast = t < tA, drift = t >= slow[0] && t < slow[1];
      ow.place(ox, FLOOR, { flip: 1, bob: fast ? -Math.abs(Math.sin(t * 11)) * 7 : drift ? -Math.abs(Math.sin(t * 6)) * 3 : bob(t, 0) }); ow.walk(fast ? t * 11 : drift ? t * 6 : 0, fast ? 26 : drift ? 14 : 0);
      const raiseNb = sg(t, C.sold - 0.2, C.sold + 0.5) * (1 - sg(t, C.prof + 1.2, C.prof + 1.8)), showLs = sg(t, C.sign - 0.2, C.sign + 0.4) * (1 - sg(t, C.sale - 0.3, C.sale + 0.2));
      const hN = ow.reach(1, lerp(70, 104, raiseNb), lerp(-176, -296, raiseNb), 1), hL = ow.reach(0, lerp(26, 74, showLs), lerp(-168, -296, showLs), 1);
      put(this.nb, hN[0] + 8, hN[1] - 24, 0.8, 8); put(this.ls, hL[0] + 8, hL[1] - 24, 0.8, -6);
      ow.look(t < tA ? 0.9 : 0.8 * Math.sin((t - tA) * 2.2), 0); ow.face(t > C.but ? 'worry' : 'smile', t > C.but ? 2 : 0, 0);
      put(this.site, 1480, FLOOR, 1, 0, t, 0.1);
      put(this.qm, ox + 30, FLOOR - 480 + bob(t, 6) * 2, 1, 5, t, C.q - 0.1); this.qm.style.opacity = (+this.qm.style.opacity * (1 - seg(t, C.sign - 0.3, C.sign))).toFixed(2);
      // five different passers cross the street behind the owner (smaller back lane), both directions
      const base = [495, 2600, 195, 2900, -105], spd = [270, 330, 270, 330, 270];
      this.gs.forEach((g, i) => { const d = i % 2 ? -1 : 1, x = base[i] + d * spd[i] * t, ph = t * 11 + i * 1.3;
        const lane = i % 2 ? { y: 124, s: 0.62 } : { y: 64, s: 0.74 }; g.place(x, FLOOR - lane.y, { flip: d, s: lane.s, bob: -Math.abs(Math.sin(ph)) * 6 }); g.walk(ph, 22); L.rest(g, 26 * Math.sin(ph)); g.look(0.6 * d, 0); g.face('smile', 0, 0); g.show(seg(t, C.crowd - 0.7 + i * 0.1, C.crowd - 0.4 + i * 0.1)); });
      this.rs.forEach((e, i) => { put(e, sx[i], FLOOR, 1, 0, t, C.sale - 0.2 + i * 0.28); put(this.tg[i], sx[i], FLOOR - 586, 1, i % 2 ? 4 : -4, t, C.sale + 0.1 + i * 0.28); });
      const cam = camSet(this, t, [[0, 700, 540, 1.0], [tA, 1150, 540, 1.0], [C.sale - 0.2, 1500, 540, 1.0], [slow[1], 2150, 540, 1.0], [slow[1] + 3, 2150, 540, 1.0]], [[0, 520, 627, 1.2], [tA, 1000, 627, 1.2], [C.sale - 0.2, 1500, 627, 1.1], [slow[1], 2100, 627, 1.1], [slow[1] + 3, 2100, 627, 1.1]]);
      // sold a lot (five plates) is not profit left (one coin): the card rides with the camera
      const cx = cam[0], cy = V ? 120 : 112; put(this.card, cx, cy, 0.85, 0, t, C.sold - 0.3);
      this.pp.forEach((e, i) => put(e, -250 + i * 74, 50, 1.2, 0, t, C.sold + i * 0.12)); put(this.cn, 250, 40, 1, 0, t, C.prof - 0.1);
    },
  };

  // =========================================================================================== 2 rivals: guests choose, a newcomer's worker lifts a stove in
  CF.scenes.rivals = {
    init(host, api) {
      const T = HEARD(api, 'rivals'), W = api.W, H = api.H;
      this.C = { pt: T('พอร์เตอร์', 'พอร์เตอร์ส'), five: T('ห้าด้าน'), rival: T('คู่แข่งเดิม'), steal: T('แย่งลูกค้า', 'แย่ง'), nw: T('รายใหม่'), easy: T('เข้ามาได้ง่าย', 'ได้ง่าย'), ours: T('ร้านเรามี', 'ร้านเรา'), copy: T('ลอกยาก', 'คนอื่นลอก') };
      const body = L.street({ x0: -700, x1: 3800 }) + L.shopF('us', 300, '#E5402F', 'ร้านเรา') + L.shopF('ra', 250, '#245FA6') + L.shopF('rb', 250, '#6B3FA0') + L.shopF('nd', 260, '#8A8F99', '', true) + L.shopF('ns', 260, '#2B7A4B') +
        L.emoji('cone', '🚧', 110) + L.emoji('truck', '🚚', 190) + PERSON('ow', cast.owner) + PERSON('g0', cast.customer_a) + PERSON('g1', cast.customer_b) + PERSON('g2', cast.customer_c) + PERSON('wk', cast.rival_worker) + L.stove('stv') + bubbleQ('qm');
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body) + L.hud('hud', H > W, FORCES)); this.svg = q(host, 'svg.w'); this.host = host;
      Object.assign(this, { ow: new R.Person(host, 'ow'), wk: new R.Person(host, 'wk') }); this.gs = [0, 1, 2].map((i) => new R.Person(host, 'g' + i));
      ['us', 'ra', 'rb', 'nd', 'ns', 'cone', 'truck', 'stv', 'qm'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, wk = this.wk;
      hudIn(this.host, 'hud', t, C.five - 0.3); hudShow(this.host, 'hud', t, C.five); L.hudRender(this.host, 'hud', 5, t, { 0: C.rival, 1: C.nw }, t < C.nw - 0.2 ? 0 : 1);
      put(this.us, 650, FLOOR, 1, 0, t, -0.2); put(this.ra, 1560, FLOOR, 1, 0, t, 0.0); put(this.rb, 1860, FLOOR, 1, 0, t, 0.1);
      const solid = seg(t, C.easy - 0.3, C.easy + 0.3); put(this.nd, 2330, FLOOR, 1, 0, t, 0.2); this.nd.style.opacity = (+this.nd.style.opacity * (1 - solid)).toFixed(2); put(this.ns, 2330, FLOOR, 1, 0, t, C.easy - 0.3);
      put(this.cone, 2150, FLOOR - 55, 1, 0, t, 0.3); this.cone.style.opacity = (+this.cone.style.opacity * (1 - seg(t, C.easy, C.easy + 0.3))).toFixed(2); put(this.truck, 2850, FLOOR - 100, 1, 0, t, C.nw - 0.8);
      // the owner in front of his own door: points toward the five sides, then looks at the newcomer
      const pt = sg(t, C.pt - 0.2, C.pt + 0.4) * (1 - sg(t, C.five + 0.2, C.five + 0.7));
      ow.place(540, FLOOR, { flip: 1, bob: bob(t, 0) }); ow.rest(0, 0); ow.reach(1, lerp(100, 112, pt), lerp(-130, -300, pt), 1); ow.look(0.9, t > C.copy - 0.4 ? -0.3 : 0.1); ow.face(t > C.copy - 0.4 ? 'worry' : 'smile', t > C.copy - 0.4 ? 1 : 0, 0);
      put(this.qm, 600, FLOOR - 480 + bob(t, 6) * 2, 1, 5, t, C.copy - 0.2);
      // three different guests deciding between the shops; then two walk to the rivals' doors and one to ours
      const dec = [880, 1080, 1280], dest = [740, 1610, 1910], go = (i) => sg(t, C.steal - 0.2 + i * 0.35, C.steal + 1.5 + i * 0.35);
      this.gs.forEach((g, i) => { const u = go(i), pm = t < C.steal - 0.2, pace = pm ? 26 * Math.sin(t * 1.1 + i * 2.1) : 0, x = lerp(dec[i], dest[i], u) + pace, mv = (u > 0 && u < 1) || pm, face = dest[i] < dec[i] ? -1 : 1;
        g.place(x, FLOOR, { flip: pm ? (Math.sin(t * 1.1 + i * 2.1 + 1.2) > 0 ? 1 : -1) : face, bob: mv ? -Math.abs(Math.sin(t * 8 + i)) * 4 : bob(t, i + 1) });
        if (mv) { g.walk(t * (pm ? 4 : 11) + i, pm ? 12 : 26); L.rest(g, (pm ? 8 : 28) * Math.sin(t * 11 + i)); } else { g.walk(0, 0); L.rest(g, 0); }
        g.look(pm ? Math.sin(t * 1.3 + i) * 1.2 : face * 0.9, 0); g.face('flat', 0, 0); if (u > 0.96) g.show(1 - seg(t, C.steal + 1.55 + i * 0.35, C.steal + 1.8 + i * 0.35)); });
      // the newcomer's worker carries a stove from the truck to the empty site and sets it down
      const wu = sg(t, C.nw - 0.3, C.nw + 2.2), wx = lerp(2760, 2480, wu), carrying = t < C.easy - 0.2, down = sg(t, C.easy - 0.6, C.easy + 0.0);
      wk.place(wx, FLOOR, { flip: -1, bob: moving(t, C.nw - 0.3, C.nw + 2.2) ? -Math.abs(Math.sin(t * 11)) * 7 : bob(t, 3) }); wk.walk(moving(t, C.nw - 0.3, C.nw + 2.2) ? t * 11 : 0, 26);
      const sy = lerp(-150, -108, down), c0 = wk.toW(85, sy);
      if (carrying) { wk.reach(0, 40, sy - 10, 1); wk.reach(1, 125, sy - 10, 1); put(this.stv, c0[0], c0[1] + 6, 1, 0, t, C.nw - 0.2); } else { L.rest(wk, 0); const f = sg(t, C.easy - 0.2, C.easy + 0.15); put(this.stv, wx - 90, lerp(c0[1] + 6, FLOOR, f), 1, 0); }
      wk.look(-0.7, 0.2); wk.face('smile', 0, 0);
      camSet(this, t, [[0, 900, 540, 1.0], [C.rival - 0.2, 1050, 540, 1.0], [C.rival + 1.4, 1550, 540, 1.0], [C.nw - 0.2, 1900, 540, 1.0], [C.nw + 1.4, 2150, 540, 1.0], [C.copy - 0.7, 2150, 540, 1.0], [C.copy + 0.4, 1000, 540, 1.0]],
        [[0, 860, 627, 1.1], [C.rival + 0.3, 1000, 627, 1.1], [C.steal + 1.2, 1500, 627, 1.2], [C.nw - 0.4, 2200, 627, 1.25], [C.nw + 1.4, 2450, 627, 1.25], [C.copy - 0.7, 2450, 627, 1.25], [C.copy + 0.4, 800, 627, 1.2]]);
    },
  };

  // =========================================================================================== 3 suppliers: a higher price, few suppliers pass the check
  CF.scenes.suppliers = {
    init(host, api) {
      const T = HEARD(api, 'suppliers'), W = api.W, H = api.H;
      this.C = { sup: T('ผู้ขายวัตถุดิบ', 'ผู้ขาย'), hard: T('เปลี่ยนเจ้ายาก', 'เปลี่ยนเจ้า'), bargain: T('ต่อรองได้มาก', 'ต่อรอง'), cost: T('ต้นทุนขึ้น', 'ต้นทุน'), price: T('ขึ้นราคาตามไม่ได้', 'ขึ้นราคา'), keep: T('รักษาคุณภาพ', 'คุณภาพ'), alt: T('หาทางเลือก', 'ทางเลือก') };
      const rows = [['เจ้าเดิม', '✔', '#2B7A4B', ''], ['เจ้า B', '✖', '#E5402F', ' ไม่ผ่านตรวจ'], ['เจ้า C', '✖', '#E5402F', ' ไม่ผ่านตรวจ']].map(([n, m, c, x], i) => '<g class="rw' + i + '"><text x="-170" y="' + (-2 + i * 44) + '" font-size="36" font-weight="700" fill="' + INK + '">' + n + ' <tspan fill="' + c + '">' + m + '</tspan><tspan font-size="26" fill="#5A6270">' + x + '</tspan></text></g>').join('');
      const body = backdrop({ door: 150, stock: [330, 640], windows: [900, 1600, 2400], menu: 1950, hatch: undefined }) + PERSON('sp', cast.supplier_rep) + PERSON('ow', cast.owner) + PERSON('ch', cast.chef) + PERSON('cu', cast.customer_c) + L.table('tb', 440) +
        L.crate('cr', 110, 80) + L.emoji('lens', '🔍', 80) + '<g class="tag"><rect x="-108" y="-34" width="216" height="68" rx="12" fill="#FFE0DA" stroke="' + INK + '" stroke-width="6"/><text y="14" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">ราคาใหม่ ▲</text></g>' + L.book('nb', '') +
        '<g class="lst"><rect x="-210" y="-70" width="420" height="190" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="6"/><text y="-26" text-anchor="middle" font-size="30" font-weight="700" fill="#5A6270">ผู้ขายวัตถุดิบ</text><g transform="translate(0 20)">' + rows + '</g></g>' +
        '<g class="cst"><rect x="-130" y="-52" width="260" height="104" rx="14" fill="#F7C6BD" stroke="' + INK + '" stroke-width="6"/><text y="16" text-anchor="middle" font-size="46" font-weight="700" fill="' + INK + '">ต้นทุน <tspan fill="#E5402F">▲</tspan></text></g>' +
        '<g class="mp"><rect x="-90" y="-36" width="180" height="72" rx="12" fill="#FFE680" stroke="' + INK + '" stroke-width="6"/><text y="14" text-anchor="middle" font-size="40" font-weight="700" fill="' + INK + '">ราคา</text></g>' + R.bubble('x', 'ไม่เอา!', 34, '#FFD9D2', 0) + bubbleQ('qm');
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['sp', 'ow', 'ch', 'cu'].forEach((k) => (this[k] = new R.Person(host, k))); ['tb', 'cr', 'lens', 'tag', 'nb', 'lst', 'cst', 'mp', 'x', 'qm', 'rw0', 'rw1', 'rw2'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, sp = this.sp, ow = this.ow, ch = this.ch, cu = this.cu, tbT = FLOOR - 150 - 24;
      put(this.tb, 1000, FLOOR - 150, 1, 0, 99, 0); op(this.tb, 1);
      // supplier_rep walks in from the back door with a crate in both hands, slides it onto the table, then holds out the new price tag
      const arrive = Math.max(C.sup + 1.0, 2.6), offer = sg(t, C.hard - 0.6, C.hard - 0.1) * (1 - sg(t, C.cost + 0.2, C.cost + 0.7)), leave = sg(t, C.cost + 0.4, C.cost + 1.9), putU = sg(t, arrive, arrive + 0.9);
      const sx = t < arrive ? lerp(330, 770, sg(t, 0.1, arrive)) : lerp(770, 330, leave);
      sp.show(1 - seg(t, C.cost + 1.6, C.cost + 1.9)); sp.place(sx, FLOOR, { flip: t < arrive || t < C.cost + 0.4 ? 1 : -1, bob: moving(t, 0.1, arrive) || (leave > 0 && leave < 1) ? -Math.abs(Math.sin(t * 11)) * 7 : bob(t, 0) });
      if (moving(t, 0.1, arrive) || (leave > 0 && leave < 1)) sp.walk(t * 11, 26); else sp.walk(0, 0);
      const sh = sp.toW(85, -170), crPos = [lerp(sh[0], 1000, putU), lerp(sh[1] + 0, tbT, putU)];
      if (t < arrive + 0.9) { sp.reach(0, 40, -160, 1); sp.reach(1, 125, -170, 1); }
      else if (offer > 0.02 || t < C.cost + 0.7) { L.rest(sp, 0); sp.reach(1, lerp(100, 150, offer), lerp(-140, -210, offer), 1); } else L.rest(sp, 0);
      sp.look(0.8, 0); sp.face(offer > 0.5 ? 'smile' : 'flat', 0, 0);
      put(this.cr, crPos[0], crPos[1] + (t < arrive + 0.9 ? 0 : 0), 1, 0, 99, 0); this.cr.style.opacity = 1;
      const th = sp.toW(150, -210); put(this.tag, th[0] + 30, th[1] - 104, 0.9, -3); op(this.tag, offer);
      // the owner (facing left across the table) turns the notebook's pages and finds only one supplier that passes the check; then walks to the menu board
      const toBoard = sg(t, C.cost + 0.4, C.cost + 1.9), rs = Math.max(C.price - 0.2, C.cost + 2.0), raise = sg(t, rs, rs + 0.6) * (1 - sg(t, rs + 1.8, rs + 2.4)), grab = sg(t, rs - 0.5, rs);
      const ox = lerp(1250, 1720, toBoard), mvO = toBoard > 0 && toBoard < 1;
      ow.place(ox, FLOOR, { flip: toBoard > 0.4 ? 1 : -1, bob: mvO ? -Math.abs(Math.sin(t * 11)) * 7 : bob(t, 1) }); ow.walk(mvO ? t * 11 : 0, mvO ? 26 : 0);
      const flipP = 0.5 + 0.5 * Math.sin(t * 2.6), pages = sg(t, C.hard - 0.4, C.hard + 0.1);
      if (t < C.cost + 0.4) { const hn = ow.reach(1, lerp(40, 66, pages), lerp(-120, -176, pages), 1); ow.reach(0, 20 + 14 * flipP * pages, -190 + 14 * flipP, 1); put(this.nb, hn[0] + 10, hn[1] - 12, 0.8, -4); op(this.nb, 1); }
      else if (t < rs + 2.0) { L.rest(ow, 0); const l = ow.toL(1882, lerp(FLOOR - 250, FLOOR - 300, raise) + 6); const g = [lerp(60, l[0], grab), lerp(-110, l[1], grab)]; ow.reach(1, g[0], g[1], 1); op(this.nb, 0); }
      else { L.rest(ow, 0); op(this.nb, 0); }
      ow.look(t < C.cost + 0.4 ? 0.9 : 0.8, t < C.hard ? 0 : 0.3); ow.face(t > C.cost ? 'worry' : 'flat', t > C.cost ? 2 : 0, 0);
      put(this.lst, 1010, 300, 0.9, -1, t, C.hard + 0.1); this.lst.style.opacity = (+this.lst.style.opacity * (1 - seg(t, C.cost - 0.2, C.cost + 0.1))).toFixed(2);
      [0, 1, 2].forEach((i) => { this['rw' + i].style.opacity = seg(t, C.hard + 0.3 + i * 0.8, C.hard + 0.5 + i * 0.8).toFixed(2); });
      put(this.cst, 1010, 300, 1.0, -2, t, C.cost - 0.2); this.cst.style.opacity = (+this.cst.style.opacity * (1 - seg(t, rs + 2.0, rs + 2.4))).toFixed(2);
      // the menu price card on the board: the owner raises it, the guest in front of the board turns away
      const pY = lerp(FLOOR - 250, FLOOR - 300, raise); put(this.mp, 1960, pY, 1.0, 2, t, C.cost + 0.3); if (V) op(this.mp, +this.mp.style.opacity * (1 - seg(t, C.keep - 1.4, C.keep - 1.2)));
      const away = sg(t, rs + 0.5, rs + 2.6), cx = lerp(2120, 3050, away);
      cu.place(cx, FLOOR, { flip: away > 0.05 ? 1 : -1, bob: away > 0 && away < 1 ? -Math.abs(Math.sin(t * 11)) * 7 : bob(t, 2) }); if (away > 0 && away < 1) { cu.walk(t * 11, 26); L.rest(cu, 28 * Math.sin(t * 11)); } else { cu.walk(0, 0); L.rest(cu, 0); }
      cu.look(away > 0.05 ? 0.8 : -0.9, 0); cu.face(away > 0.05 ? 'worry' : 'flat', away > 0.05 ? 2 : 0, 0); cu.show(seg(t, C.cost + 0.2, C.cost + 0.5) * (1 - seg(t, rs + 2.4, rs + 2.7)));
      put(this.x, 2160, FLOOR - 470, 1, 4, t, rs + 0.6); this.x.style.opacity = (+this.x.style.opacity * (1 - seg(t, V ? C.keep - 1.4 : rs + 2.2, V ? C.keep - 1.2 : rs + 2.5))).toFixed(2); // 9:16: gone before the camera pans back
      // the chef steps up to the same crate and checks it with a lens; the question stays open
      const look = sg(t, C.keep - 0.6, C.keep + 0.4), cxh = lerp(1420, 1170, sg(t, C.keep - 1.6, C.keep - 0.6));
      ch.place(cxh, FLOOR, { flip: -1, bob: moving(t, C.keep - 1.6, C.keep - 0.6) ? -Math.abs(Math.sin(t * 11)) * 7 : bob(t, 3) }); ch.walk(moving(t, C.keep - 1.6, C.keep - 0.6) ? t * 11 : 0, 26); ch.show(seg(t, C.keep - 1.7, C.keep - 1.4));
      L.rest(ch, 0); const lh = ch.reach(1, lerp(100, 125, look), lerp(-150, -190, look), 1); ch.look(-0.9, 0.5); ch.face('flat', 1, 0);
      put(this.lens, lh[0] + 4 + 8 * Math.sin(t * 2) * look, lh[1] - 6, 0.9, -20, t, C.keep - 0.5);
      put(this.qm, 1150, FLOOR - 500 + bob(t, 7) * 2, 1, 5, t, C.keep + 0.5);
      camSet(this, t, [[0, 780, 540, 1.0], [C.hard - 0.5, 1000, 540, 1.0], [C.cost + 0.2, 1000, 540, 1.0], [C.cost + 1.4, 1500, 540, 1.0], [rs + 1.8, 1700, 540, 1.0], [C.keep - 1.7, 1700, 540, 1.0], [C.keep - 0.5, 1200, 540, 1.0]],
        [[0, 700, 461, 1.45], [C.hard - 0.5, 1000, 461, 1.45], [C.cost + 0.2, 1000, 461, 1.45], [C.cost + 1.0, 1700, 461, 1.45], [rs + 0.2, 1990, 461, 1.45], [C.keep - 1.2, 2000, 461, 1.45], [C.keep - 0.4, 1080, 461, 1.45]]);
    },
  };

  // =========================================================================================== 4 buyers: compare on a phone, a ready meal, a lunch box from home
  CF.scenes.buyers = {
    init(host, api) {
      const T = HEARD(api, 'buyers'), W = api.W, H = api.H;
      this.C = { cust: T('ฝั่งลูกค้า'), cmp: T('เทียบราคา'), sw: T('เปลี่ยนร้านได้ง่าย', 'เปลี่ยนร้าน'), sub: T('สินค้าทดแทน', 'ทดแทน'), meal: T('อาหารพร้อมทาน', 'พร้อมทาน'), home: T('ทำกินเอง', 'กินเอง'), notus: T('ไม่ใช่ร้านแบบเรา', 'ไม่ใช่ร้าน'), same: T('มื้อเดียวกัน') };
      const body = L.street({ x0: -700, x1: 3600 }) + L.shopF('us', 280, '#E5402F', 'ร้านเรา') + L.shopF('rv', 250, '#245FA6', 'อีกร้าน') + L.shopF('rd', 270, '#2B7A4B', 'พร้อมทาน') + L.emoji('bento', '🍱', 90) +
        PERSON('ga', cast.customer_a) + PERSON('ow', cast.owner) + PERSON('gb', cast.customer_b) + PERSON('gc', cast.customer_c) + L.table('dk', 400) + L.emoji('pc', '🖥️', 110) + L.emoji('box', '🍱', 100) + L.emoji('home', '🏠', 90) + R.phone('pho', '#fff') + L.emoji('bag', '🛍️', 90) +
        '<g class="cmp"><rect x="-290" y="-44" width="580" height="88" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="6"/><text y="14" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">ร้านเรา ⭐⭐⭐⭐ ⇄ อีกร้าน ⭐⭐⭐⭐</text></g>';
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body) + L.hud('hud', H > W, FORCES)); this.svg = q(host, 'svg.w'); this.host = host;
      ['ga', 'ow', 'gb', 'gc'].forEach((k) => (this[k] = new R.Person(host, k))); ['us', 'rv', 'rd', 'bento', 'dk', 'pc', 'box', 'home', 'pho', 'bag', 'cmp'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ga = this.ga, ow = this.ow, gb = this.gb, gc = this.gc;
      hudIn(this.host, 'hud', t, 0); L.hudRender(this.host, 'hud', 5, t, { 0: -1, 1: -1, 2: -1, 3: C.cust, 4: C.sub }, t < C.sub - 0.2 ? 3 : 4);
      put(this.us, 560, FLOOR, 1, 0, t, -0.2); put(this.rv, 980, FLOOR, 1, 0, t, -0.1); put(this.rd, 1930, FLOOR, 1, 0, t, C.sub - 0.5); put(this.bento, 1930, FLOOR - 560, 1, 3, t, C.meal - 0.3);
      // customer_a compares two shops on a phone, then walks to the other shop's door
      const sw = sg(t, C.sw - 0.2, C.sw + 1.8), ax = lerp(780, 1010, sw), mvA = sw > 0 && sw < 1;
      ga.place(ax, FLOOR, { flip: 1, bob: mvA ? -Math.abs(Math.sin(t * 11)) * 7 : bob(t, 0) }); ga.walk(mvA ? t * 11 : 0, 26); L.rest(ga, 0);
      const hA = ga.reach(1, 58, -230, 1); ga.reach(0, 30, -170, 1); ga.look(0.4, -0.3); ga.face('flat', 0, 0);
      put(this.pho, hA[0] + 4, hA[1] - 36, 0.8, 8); op(this.pho, 1 - seg(t, C.sw + 1.6, C.sw + 2.0)); ga.show(1 - seg(t, C.sw + 1.7, C.sw + 2.0));
      put(this.cmp, ax + 20, FLOOR - 540, 1.0, -2, t, C.cmp - 0.4); this.cmp.style.opacity = (+this.cmp.style.opacity * (1 - seg(t, C.sw + 1.0, C.sw + 1.4))).toFixed(2);
      // the owner stands between the shops and looks at both ways
      ow.place(1400, FLOOR, { flip: t < C.sub - 0.3 ? -1 : 1, bob: bob(t, 1) }); L.rest(ow, 0); ow.look(t < C.sw + 1 ? -0.9 : 0.9, t > C.same - 0.5 ? 0.4 : 0); ow.face(t > C.same - 0.5 ? 'worry' : 'flat', t > C.same - 0.5 ? 1 : 0, 0);
      // customer_b walks into the ready-meal shop and comes out with a bag
      const into = sg(t, C.meal - 0.8, C.meal + 0.5), out = sg(t, C.meal + 1.0, C.meal + 2.6), bx = out > 0 ? lerp(1930, 2110, out) : lerp(1700, 1930, into), mvB = (into > 0 && into < 1) || (out > 0 && out < 1);
      gb.place(bx, FLOOR, { flip: 1, bob: mvB ? -Math.abs(Math.sin(t * 11)) * 7 : bob(t, 2) }); gb.walk(mvB ? t * 11 : 0, 26); L.rest(gb, mvB ? 28 * Math.sin(t * 11) : 0); gb.look(0.8, 0); gb.face(out > 0.3 ? 'smile' : 'flat', 0, 0);
      gb.show(into > 0.85 && out === 0 ? 0 : (out > 0 ? seg(t, C.meal + 1.0, C.meal + 1.2) : seg(t, C.sub - 0.7, C.sub - 0.4)));
      if (out > 0) { const hb = gb.reach(1, 90, -150, 1); put(this.bag, hb[0] + 8, hb[1] + 26, 0.8, 3, t, C.meal + 1.1); } else op(this.bag, 0);
      // customer_c at an office desk opens a lunch box from home
      put(this.dk, 2640, FLOOR - 150, 1, 0, 99, 0); op(this.dk, 1); const dt = FLOOR - 150 - 24, open = sg(t, C.home + 0.0, C.home + 0.9);
      gc.place(2510, FLOOR, { flip: 1, bob: bob(t, 3) }); L.rest(gc, 0); gc.reach(1, lerp(40, 110, open), lerp(-120, -160, open), 1); gc.look(0.7, 0.5); gc.face('smile', 0, 0); gc.show(seg(t, C.home - 0.8, C.home - 0.5));
      put(this.pc, 2770, dt - 52, 1, 0, t, C.home - 0.6); put(this.box, 2620, dt - 46 - open * 6, 0.9, -3 * (1 - open), t, C.home - 0.3); put(this.home, 2680, dt - 280 + bob(t, 4) * 2, 1, 3, t, C.home + 0.3);
      camSet(this, t, [[0, 900, 540, 1.0], [C.sw + 0.5, 1100, 540, 1.0], [C.sub - 0.3, 1500, 540, 1.0], [C.home - 0.3, 1950, 540, 1.0], [C.same + 1, 1950, 540, 1.0]],
        [[0, 760, 627, 1.3], [C.sw + 0.2, 950, 627, 1.3], [C.sub - 0.4, 1500, 627, 1.3], [C.meal + 0.4, 1950, 627, 1.3], [C.home - 0.3, 2480, 627, 1.3], [C.same + 1, 2480, 627, 1.3]]);
    },
  };

  // =========================================================================================== 5 home: back in the shop, the lease beside the office-lunch picture, the question
  CF.scenes.home = {
    init(host, api) {
      const T = HEARD(api, 'home'), W = api.W, H = api.H;
      this.C = { five: T('ทั้งห้าแรง', 'ห้าแรง'), prof: T('กำไรถูกกด', 'ถูกกดตรงไหน'), notj: T('ไม่ได้ตัดสิน'), back: T('กลับมาถาม', 'กลับมา'), branch: T('ลงทุนสาขาใหม่', 'สาขาใหม่'), old: T('ใช้ร้านเดิม', 'ร้านเดิม'), off: T('ให้ออฟฟิศก่อน', 'ออฟฟิศ') };
      const kitchen = { hatch: [1000, 1420], hood: 1210 };
      const body = backdrop(Object.assign({ door: -330, menu: 520 }, kitchen, { stock: [2350, 2680] })) + PERSON('d1', cast.diner_a) + PERSON('d2', cast.diner_b) + PERSON('wt', cast.waiter_a) + PERSON('ld', cast.lead) +
        S.front({ counters: [[20, 650]], hatch: kitchen.hatch, plants: [-120] }) + PERSON('ow', cast.owner) + L.table('sd', 340) + L.table('tb', 360) + S.plate('f1') + S.plate('f2') + L.emoji('st', '♨️', 56) + L.emoji('b0', '🍱', 70) + L.emoji('b1', '🍱', 70) + L.emoji('bag', '🛍️', 100) +
        '<g class="pic"><rect x="-170" y="-90" width="340" height="180" rx="14" fill="#fff" stroke="' + INK + '" stroke-width="6"/><text y="-8" text-anchor="middle" font-size="76">🍱 → 🏢</text><text y="62" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">ชุดอาหารไปออฟฟิศ</text></g>' +
        L.book('nb', '') + L.lease('ls', '') + tagBox('c1', 270, 70, '#FFF4E3', '📜 สาขาใหม่', 32) + tagBox('c2', 400, 70, '#E3F3EA', '🍱 ลองขายออฟฟิศก่อน', 30) + bubbleQ('qm') + COIN('coin', 62) + '<g class="ar"><text text-anchor="middle" font-size="64">⬇️⬇️⬇️⬇️⬇️</text></g>';
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body) + L.hud('hud', H > W, FORCES)); this.svg = q(host, 'svg.w'); this.host = host;
      ['d1', 'd2', 'wt', 'ld', 'ow'].forEach((k) => (this[k] = new R.Person(host, k))); ['sd', 'tb', 'f1', 'f2', 'st', 'b0', 'b1', 'bag', 'pic', 'nb', 'ls', 'c1', 'c2', 'qm', 'coin', 'ar'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, d1 = this.d1, d2 = this.d2, wt = this.wt, ld = this.ld;
      hudIn(this.host, 'hud', t, 0); L.hudRender(this.host, 'hud', 5, t, { 0: -1, 1: -1, 2: -1, 3: -1, 4: -1 }, -1);
      // all five forces press on the profit coin
      const press = sg(t, C.prof - 0.3, C.prof + 0.6) * (1 - sg(t, C.notj + 0.2, C.notj + 0.9)), cam0 = L.camAt(this, t, [[0, 1300, 540, 1.0], [C.five + 1, 1300, 540, 1.0], [C.back - 1, 1500, 540, 1.0], [C.back + 1, 1600, 540, 1.0], [C.off + 1, 1600, 540, 1.0]], [[0, 760, 627, 1.3], [C.five + 1, 1150, 627, 1.3], [C.back - 1.2, 1150, 627, 1.3], [C.back + 0.2, 1500, 627, 1.3], [C.off + 1, 1620, 627, 1.3]]), cp = [cam0[0] - (V ? 150 : 620), V ? 330 : 300];
      put(this.coin, cp[0], cp[1] + 70, 1.1 - 0.0, 0, t, C.five - 0.2); this.coin.setAttribute('transform', this.coin.getAttribute('transform') + ' scale(' + (1 + 0.35 * press).toFixed(2) + ',' + (1 - 0.45 * press).toFixed(2) + ')');
      put(this.ar, cp[0], cp[1] - 40 + 12 * Math.abs(Math.sin(t * 6)) * press, 1, 0, t, C.prof - 0.3); this.ar.style.opacity = (+this.ar.style.opacity * (1 - sg(t, C.notj + 0.2, C.notj + 0.9))).toFixed(2);
      // regular guests (diner_a/b) eat at a table, steam rising
      put(this.sd, 2100, FLOOR - 150, 1, 0, 99, 0); op(this.sd, 1); const eat = (i) => Math.max(0, Math.sin(t * 2.4 + i * 1.7));
      d1.place(2000, FLOOR, { flip: 1, bob: bob(t, 0) }); L.rest(d1, 0); d1.reach(1, lerp(60, 100, eat(0)), lerp(-120, -200, eat(0)), 1); d1.look(0.8, 0.4); d1.face('smile', 0, 0);
      d2.place(2200, FLOOR, { flip: -1, bob: bob(t, 1) }); L.rest(d2, 0); d2.reach(1, lerp(60, 100, eat(1)), lerp(-120, -200, eat(1)), 1); d2.look(0.8, 0.4); d2.face('smile', 0, 0);
      put(this.f1, 2050, FLOOR - 150 - 26, 0.9, 0, 99, 0); put(this.f2, 2150, FLOOR - 150 - 26, 0.9, 0, 99, 0); this.f1.style.opacity = 1; this.f2.style.opacity = 1; put(this.st, 2100, FLOOR - 150 - 100 - ((t * 24) % 30), 1, 0, 99, 0); this.st.style.opacity = (0.5 + 0.5 * Math.sin(t * 3)).toFixed(2);
      // the delivery team (waiter_a, lead) packs lunch boxes at the pass
      const pack = (i) => sg(t, C.five + 0.4 + i * 1.3, C.five + 1.1 + i * 1.3), wA = 0.5 + 0.5 * Math.sin(t * 3);
      wt.place(1130, FLOOR, { flip: 1, bob: bob(t, 2) }); L.rest(wt, 0); ld.place(1330, FLOOR, { flip: -1, bob: bob(t, 3) }); L.rest(ld, 0);
      const boxes = [this.b0, this.b1]; let hw = null; boxes.forEach((e, i) => { const u = pack(i), x = lerp(1060 + i * 40, 1230, u), y = lerp(FLOOR - 190, FLOOR - 190, u) - 40 * Math.sin(u * Math.PI); put(e, x, y, 0.9, 0); if (u > 0 && u < 1) hw = [x, y + 10]; e.style.opacity = u < 1 ? 1 : 0; });
      const bagU = sg(t, C.five + 2.8, C.five + 3.4); put(this.bag, 1230, FLOOR - 205, 0.9, 0, t, C.five + 2.6);
      if (hw) { wt.reach(1, wt.toL(hw[0], hw[1])[0], wt.toL(hw[0], hw[1])[1], 1); } else wt.reach(1, 90, -160 - 20 * wA, 1);
      ld.reach(1, 90, -160 + 10 * wA, 1); wt.look(0.8, 0.6); wt.face('smile', 0, 0); ld.look(0.8, 0.6); ld.face('smile', 0, 0);
      put(this.pic, 1760, FLOOR - 150 - 24 - 80, 0.9, 0, t, 0.1); put(this.tb, 1700, FLOOR - 150, 1, 0, 99, 0); op(this.tb, 1);
      // the owner comes back through the door with notebook and lease and lays the lease beside the picture
      const walk = sg(t, 0.6, C.back + 0.2), ox = lerp(-300, 1500, walk), lay = sg(t, C.back + 0.1, C.back + 1.0), mvO = walk > 0 && walk < 1;
      ow.place(ox, FLOOR, { flip: 1, bob: mvO ? -Math.abs(Math.sin(t * 11)) * 7 : bob(t, 4) }); ow.walk(mvO ? t * 11 : 0, 26);
      const hn = ow.reach(1, lerp(70, 110, lay), lerp(-176, -200, lay), 1), hl = ow.reach(0, lerp(26, 120, lay), lerp(-168, -150, lay), 1); ow.look(t < C.back ? 0.9 : t < C.off - 0.5 ? 0.9 : 1.1, t < C.back ? 0 : -0.1); ow.face(t > C.branch - 0.3 ? 'worry' : 'smile', t > C.branch - 0.3 ? 1 : 0, 0);
      put(this.nb, hn[0] + 8, hn[1] - 24, 0.8, 8); op(this.nb, 1 - lay);
      put(this.ls, lerp(hl[0] + 8, 1572, lay), lerp(hl[1] - 24, FLOOR - 150 + 8, lay), 0.8, lerp(-6, -4, lay)); // fix3: lies on the table edge left of the picture, clear of its caption
      put(this.c1, ox - 170, FLOOR - 560, 1, -3, t, C.branch - 0.3); put(this.c2, ox + 260, FLOOR - 580, 1, 3, t, C.off - 0.8); put(this.qm, ox + 40, FLOOR - 500 + bob(t, 6) * 2, 1, 5, t, C.old - 0.2);
      camSet(this, t, [[0, 1300, 540, 1.0], [C.five + 1, 1300, 540, 1.0], [C.back - 1, 1500, 540, 1.0], [C.back + 1, 1600, 540, 1.0], [C.off + 1, 1600, 540, 1.0]],
        [[0, 760, 627, 1.3], [C.five + 1, 1150, 627, 1.3], [C.back - 1.2, 1150, 627, 1.3], [C.back + 0.2, 1500, 627, 1.3], [C.off + 1, 1620, 627, 1.3]]);
    },
  };

  // =========================================================================================== 6 close: the unsigned lease, three papers, the next episode
  CF.scenes.close = {
    init(host, api) {
      const T = HEARD(api, 'close'), W = api.W, H = api.H;
      this.C = { who: T('ตลาดของคุณ', 'ใครกดดัน'), most: T('กดดันกำไรมากที่สุด', 'มากที่สุด'), know: T('รู้แรงกดดัน'), grow: T('ค่อยเลือกวิธีโต', 'วิธีโต'), nb: T('ไม่จำเป็นต้องเริ่ม', 'ไม่จำเป็น'), br: T('เปิดสาขา'), ep: T('ตอนหน้า'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      const paper = (cls, txt) => tagBox(cls, 196, 72, ['p0', 'p1', 'p2'].indexOf(cls) === 0 ? '#E3F3EA' : cls === 'p1' ? '#FFF4E3' : '#E3EEFA', txt, 27);
      const body = backdrop({ windows: [330, 1900, 2750] }) + PERSON('ow', cast.owner) + L.table('tb', 1500) + L.lease('ls', '') + tagBox('st', 150, 50, '#fff', 'ยังไม่เซ็น', 26) +
        L.emoji('fold', '🗂️', 96) + paper('p0', '👥 ลูกค้าเดิม') + paper('p1', '📋 เมนูใหม่') + paper('p2', '🏢 สำนักงาน') + bubbleQ('qm');
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body) + '<div class="endc" style="position:absolute;inset:0;background:rgba(243,238,228,.97);opacity:0"></div>' + L.hud('hud', H > W, FORCES) + KIT.nextCard(H > W, 'cl-next', 'Ansoff Matrix', 'โตได้หลายทาง ไม่ต้องเปิดสาขาก่อน') + KIT.siteBlock(H > W, 'Strategic Management · Michael Porter'));
      this.svg = q(host, 'svg.w'); this.host = host; this.ow = new R.Person(host, 'ow'); ['tb', 'ls', 'st', 'p0', 'p1', 'p2', 'fold', 'qm', 'endc'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, out = C.ep - 0.5, tw = 950;
      put(this.tb, 1250, FLOOR - 150, 1, 0, 99, 0); op(this.tb, 1); const cardY = FLOOR - 150 - 24;
      // he lays the unsigned lease on the table (facing left), then takes three papers from a folder in his other hand: he walks right past the spot, turns back and lays each paper
      // behind him, so a laid paper is never in front of his body (fix2)
      const pt = [C.know + 0.4, C.know + 2.3, C.know + 4.2], spot = [1080, 1240, 1400], oxs = [1230, 1390, 1550], leaseX = 920;
      let ox = 1080; for (let i = 0; i < 3; i++) ox = lerp(ox, oxs[i], sg(t, pt[i] - 1.0, pt[i] - 0.25));
      const mvO = [0, 1, 2].some((i) => moving(t, pt[i] - 1.0, pt[i] - 0.25)), dir = mvO ? 1 : -1;
      ow.place(ox, FLOOR, { flip: dir, bob: mvO ? -Math.abs(Math.sin(t * 11)) * 7 : bob(t, 0) }); ow.walk(mvO ? t * 11 : 0, 26);
      const bk = [62, -150], hbW = ow.reach(0, bk[0], bk[1], 1), fold = [hbW[0] - 6 * dir, hbW[1] - 4];
      let tgt = null, act = 0; const lay = sg(t, 0.1, 1.0);
      if (t < 2.2) { tgt = [lerp(ox - 70, leaseX, lay), lerp(FLOOR - 380, cardY - 8, lay)]; act = 1 - sg(t, 1.5, 2.1); }
      for (let i = 0; i < 3; i++) { const a = pt[i] - 0.2, g = pt[i] + 0.15, p = pt[i] + 0.9, r = pt[i] + 1.3;
        if (t >= a && t < r) { const u1 = sg(t, a, g), u2 = sg(t, g, p); tgt = u2 > 0 ? [lerp(fold[0], spot[i], u2), lerp(fold[1], cardY - 8, u2) - 40 * Math.sin(u2 * Math.PI)] : [lerp(ox - 70, fold[0], u1), lerp(FLOOR - 330, fold[1], u1)]; act = t < p + 0.1 ? 1 : 1 - sg(t, p + 0.1, r); } }
      let hf; if (tgt && act > 0.02) { const l = ow.toL(tgt[0], tgt[1]); const rl = [lerp(8, l[0], act), lerp(130, l[1], act)]; hf = ow.reach(1, rl[0], rl[1], 1); } else { ow.reach(1, 56, -110, 1); hf = ow.toW(56, -110); }
      put(this.fold, fold[0] - 4 * dir, fold[1] - 44, 0.9, -4 * dir, t, pt[0] - 0.8);
      put(this.ls, t < 1.0 ? hf[0] - 6 : leaseX, t < 1.0 ? hf[1] - 10 : cardY - 34, 0.9, t < 1.0 ? -6 : -2); put(this.st, leaseX, cardY - 118, 0.9, 0, t, 1.6);
      [this.p0, this.p1, this.p2].forEach((e, i) => { const p = pt[i] + 0.9, inH = t >= pt[i] + 0.15 && t < p + 0.1, x = inH ? hf[0] - 4 : t >= p + 0.1 ? spot[i] : fold[0], y = inH ? hf[1] - 10 : t >= p + 0.1 ? cardY - 36 : fold[1] - 44; put(e, x, y, 0.9, t >= p + 0.1 ? (i - 1) * 2 : -4, t, pt[i] - 0.05); });
      ow.look(0.9, t > C.most ? 0.3 : 0.15); ow.face(t > C.most ? 'worry' : 'smile', t > C.most ? 1 : 0, 0);
      // the narrator's question: the five tags light one after another
      q(this.host, '.hud').style.opacity = (seg(t, C.who - 0.2, C.who) * (1 - seg(t, C.know - 0.3, C.know))).toFixed(2); hudShow(this.host, 'hud', t, C.who - 0.2);
      const hot = Math.floor(Math.max(0, t - C.who) / 0.55) % 5; L.hudRender(this.host, 'hud', 5, t, { 0: -1, 1: -1, 2: -1, 3: -1, 4: -1 }, t > C.who && t < C.know - 0.3 ? hot : -1);
      put(this.qm, ox - 110 * dir, FLOOR - 470 + bob(t, 8) * 2, 1, 6, t, C.most - 0.2); this.qm.style.opacity = (+this.qm.style.opacity * (1 - seg(t, C.know - 0.3, C.know))).toFixed(2);
      camSet(this, t, [[0, 1000, 600, 1.2], [pt[0] - 0.3, 1050, 600, 1.2], [pt[2] - 0.2, 1230, 600, 1.2], [pt[2] + 3, 1230, 600, 1.2]], [[0, 1000, 461, 1.45], [pt[0] - 1.0, 1000, 461, 1.45], [pt[0] - 0.2, 1085, 461, 1.45], [pt[1] - 1.0, 1085, 461, 1.45], [pt[1] - 0.2, 1160, 449, 1.4], [pt[2] - 1.0, 1160, 449, 1.4], [pt[2] - 0.2, 1250, 426, 1.32], [pt[2] + 3, 1250, 426, 1.32]]);
      this.endc.style.opacity = seg(t, out, out + 0.3).toFixed(2);
      KIT.endRender(this.host, t, V, C.ep - 0.1, C.see < 1 ? C.nm - 0.8 : C.see, C.nm);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
