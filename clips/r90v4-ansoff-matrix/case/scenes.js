/* Ansoff Matrix, episode 15 (90-second remake on the locked central cast): people come only from window.CAST (cast-central.js = Character-Reference-v1/cast-all.json)
   and are drawn by rig27.js (faces, eyes, hair, arms that reach); the shop comes from shop27.js / lib27.js. Narration is the recorded one (voice/ shared with v1).
   1 the owner lays a pen beside the unsigned lease, the lead slides the lease away, three dashed would-be guests, a regular guest (customer_a) hurries off to work.
   2 the same regular guest phones a lunch order from his desk, the lead takes the call and pins a ticket, the chef cooks the old dish, the waiter hands it over (sell the old to the old).
   3 the chef sets three trial lunch sets on the pass, the same guests (customer_a/b) look at them (new product, old customers, still to be tried).
   4 the waiter carries a boxed old dish to an unknown office guest (customer_c), the chef brings a meal kit to a home cook (customer_b): two kinds of "new".
   5 the owner puts four tokens on a two-question board (what do we sell / to whom), notes what is still unknown in each cell, the chef parks the meal-kit token on a dashed tray.
   6 the owner lays three papers (booking, quick lunch set, office delivery) on the table, the parked kit stays faded, three criteria tags light up; the next-episode card and the site name.
   Facts only from the brief: four cells, meal kit parked, no numbers, no ratings. Cues are spoken words. */
(() => {
  const L = window.L27, { CF, K, R, S, INK, FLOOR, seg, lerp, sg, put, bob, HEARD, camSet, svgOpen, op, G, rest, moving, q } = L, KIT = window.KIT;
  const PERSON = R.personSVG, cast = window.CAST, tagBox = L.tagBox;
  const bubbleQ = (cls) => L.emoji(cls, '❓', 110);
  const fade = (el, t, a, b) => { el.style.opacity = (+el.style.opacity * (1 - seg(t, a, b))).toFixed(2); };
  const hop = (t, k) => -Math.abs(Math.sin(t * 11 + (k || 0))) * 7;
  // a person walking from x0 to x1 between t0 and t1 (arms swing), face = 1/-1 forced; returns x
  const mvp = (p, k, x0, x1, t, t0, t1, face) => { const x = L.walkTo(p, k, x0, x1, t, t0, t1, FLOOR, face); L.swing(p, t, k, moving(t, t0, t1)); return x; };
  const stand = (p, x, flip, t, k) => { p.place(x, FLOOR, { flip, bob: bob(t, k || 0) }); p.walk(0, 0); L.rest(p, 0); };
  const shopBack = (extra) => S.back(Object.assign({ x0: -700, x1: 3300, windows: [330, 1500, 2150] }, extra || {}));

  // =========================================================================================== 1 open: the pen beside the lease, the lease slid away, a hurried regular guest
  CF.scenes.open = {
    init(host, api) {
      const T = HEARD(api, 'open'), W = api.W, H = api.H;
      this.C = { ifnot: T('ถ้ายังไม่เช่า', 'ยังไม่เช่า'), grow: T('ร้านจะโตยังไง', 'จะโตยังไง'), rent: T('ค่าเช่าเริ่ม', 'ค่าเช่า'), sign: T('ทันทีที่เซ็น', 'ที่เซ็น'), nobody: T('ลูกค้ายังไม่รับปาก', 'ไม่รับปาก'), one: T('สักคน'), team: T('ทีมเลย', 'หันกลับมา'), existing: T('ที่มีอยู่ก่อน', 'มีอยู่') };
      const body = shopBack({ door: 2460 }) + PERSON('ow', cast.owner) + PERSON('ld', cast.lead) + PERSON('ga', cast.customer_a) + [0, 1, 2].map((i) => L.ghost('gh' + i, 130, 300)).join('') + L.table('tb', 420) +
        L.lease('ls', '') + S.pencil('pen') + L.G('mtr', '<g transform="translate(-205 0)">' + S.clock('mck') + '</g>' + tagBox('mb', 320, 76, '#FFE0DA', 'ค่าเช่าเดินแล้ว', 32)) + L.bag('bag') + S.clock('clk') + bubbleQ('qm');
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['ow', 'ld', 'ga'].forEach((k) => (this[k] = new R.Person(host, k))); ['tb', 'ls', 'pen', 'mtr', 'bag', 'clk', 'qm', 'gh0', 'gh1', 'gh2'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, ld = this.ld, ga = this.ga;
      put(this.tb, 900, FLOOR - 150, 1, 0, 99, 0); op(this.tb, 1); const top = FLOOR - 150 - 24;
      // the owner walks in with a pen in hand and lays it beside the lease
      const ox = mvp(ow, 0, 330, 600, t, 0.1, 1.4, 1), lay = sg(t, 1.5, 2.2), back = sg(t, 2.3, 2.8);
      const hp = ow.reach(1, lerp(lerp(70, 100, lay), 56, back), lerp(lerp(-190, -176, lay), -110, back), 1); ow.reach(0, 30, -170, 1);
      put(this.pen, lerp(hp[0] + 4, 700, lay), lerp(hp[1] + 6, 640, lay), 1, lerp(20, 80, lay), t, 0.05);
      ow.look(0.9, t > C.grow ? 0.2 : 0); ow.face(t > C.nobody ? 'worry' : 'smile', t > C.nobody ? 1 : 0, 0);
      put(this.qm, ox + 40, FLOOR - 480 + bob(t, 6) * 2, 1, 5, t, C.grow - 0.1); fade(this.qm, t, C.nobody - 0.2, C.nobody + 0.1);
      // the lead steps up to the table and slides the lease away from the owner, then points to the regular guest
      const lw = sg(t, C.rent + 0.1, C.rent + 0.9), lx = lerp(1250, 1020, lw), mvL = lw > 0 && lw < 1, pull = sg(t, C.rent + 1.0, C.rent + 1.9);
      ld.place(lx, FLOOR, { flip: t > C.team - 0.4 ? 1 : -1, bob: mvL ? hop(t, 1) : bob(t, 1) }); ld.walk(mvL ? t * 11 + 1 : 0, mvL ? 26 : 0); L.swing(ld, t, 1, mvL); ld.reach(0, 40, -120, 1);
      const leaseX = lerp(850, 950, pull); put(this.ls, leaseX, top - 40, 0.9, lerp(-2, 4, pull), t, 0.1);
      if (t < C.team - 0.4) { const base = ld.toW(56, -110), u = sg(t, C.rent + 0.9, C.rent + 1.3) * (1 - sg(t, C.rent + 2.0, C.rent + 2.5)); L.P(ld, 1, lerp(base[0], leaseX + 18, u), lerp(base[1], top - 8, u), 1); }
      else { const pt = sg(t, C.team - 0.3, C.team + 0.3); ld.reach(1, lerp(56, 125, pt), lerp(-110, -300, pt), 1); }
      ld.look(t > C.team - 0.3 ? 0.9 : -0.9, 0.1); ld.face('smile', 0, 0);
      // rent meter (the rent has started), three dashed would-be guests
      if (!V) { put(this.mtr, 900, 300, 0.9, -2, t, C.sign - 0.2); fade(this.mtr, t, C.team + 0.4, C.team + 0.8); }
      [0, 1, 2].forEach((i) => { put(this['gh' + i], 1380 + i * 150, FLOOR - 6, 1, (i - 1) * 2, t, C.nobody + i * 0.35 - 0.3); fade(this['gh' + i], t, C.existing + 0.2, C.existing + 0.7); });
      // a regular guest hurries toward the door with a bag and a clock
      const g0 = C.team - 0.4, g1 = g0 + 3.3, gx = mvp(ga, 2, 1950, 2420, t, g0, g1, 1); ga.show(seg(t, g0 - 0.3, g0));
      const hg = ga.reach(1, 72, -150, 1); ga.look(0.9, 0); ga.face('smile', 0, 0);
      put(this.bag, hg[0] + 6, hg[1] + 12, 0.9, 4); this.bag.style.opacity = seg(t, g0 - 0.3, g0).toFixed(2); put(this.clk, gx + 10, FLOOR - 440 + bob(t, 3) * 2, 1.2, 0, t, g0 - 0.1);
      const cam = camSet(this, t, [[0, 760, 540, 1.0], [3.0, 1000, 540, 1.0], [6.0, 1220, 540, 1.0], [C.team - 0.2, 1650, 540, 1.0], [11, 1900, 540, 1.0]],
        [[0, 620, 627, 1.2], [3.0, 900, 627, 1.2], [5.3, 950, 627, 1.2], [6.1, 1300, 627, 1.2], [C.team - 0.4, 1350, 627, 1.2], [9.5, 1700, 627, 1.2], [11, 2000, 627, 1.2]]);
      // the rent meter rides with the vertical camera so that it is read whole while the narration builds the pressure
      if (V) { put(this.mtr, cam[0] + 70, 300, 0.9, -2, t, C.sign - 0.2); fade(this.mtr, t, C.team + 0.4, C.team + 0.8); }
    },
  };

  // =========================================================================================== 2 repeat: the order of a regular guest, from phone call to plate (old dish, old customer)
  CF.scenes.repeat = {
    init(host, api) {
      const T = HEARD(api, 'repeat'), W = api.W, H = api.H;
      this.C = { reg: T('ลูกค้าประจำ'), short: T('พักเที่ยงสั้น', 'พักเที่ยง'), book: T('ให้จองอาหารเดิม', 'จองอาหาร'), before: T('ก่อนมาถึง'), qq: T('ไหม'), old: T('ขายของเดิม', 'ของเดิม'), toold: T('ให้ลูกค้าเดิม', 'ลูกค้าเดิม'), like: T('ที่ชอบร้าน', 'ชอบร้าน'), back: T('กลับมาบ่อยขึ้น', 'บ่อยขึ้น') };
      const body = shopBack({ windows: [650, 1250], hatch: [1700, 2100], hood: 1900 }) + PERSON('ld', cast.lead) + PERSON('ch', cast.chef) + S.front({ counters: [[1000, 1480]], hatch: [1700, 2100] }) + PERSON('ca', cast.customer_a) + PERSON('wt', cast.waiter_a) +
        L.table('dk', 300) + L.emoji('pc', '🖥️', 110) + R.phone('pho', '#fff') + R.phone('lph', '#fff') + R.bubble('msg', 'จอง', 36, '#FFF4E3', 0) + bubbleQ('qm') + tagBox('tg0', 270, 64, '#E3EEFA', 'ลูกค้าประจำ', 32) + S.clock('clk') +
        '<g class="rail"><rect x="-90" y="-8" width="180" height="16" rx="8" fill="#8E99A8" stroke="' + INK + '" stroke-width="4"/></g>' + tagBox('tk', 120, 56, '#FFF4E3', 'จอง', 28) + L.pan('pan') + L.emoji('st', '♨️', 56) + S.plate('pl') + tagBox('tg1', 360, 66, '#E3F3EA', 'กลับมาบ่อยขึ้นไหม?', 30);
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['ld', 'ch', 'ca', 'wt'].forEach((k) => (this[k] = new R.Person(host, k))); ['dk', 'pc', 'pho', 'lph', 'msg', 'qm', 'tg0', 'clk', 'rail', 'tk', 'pan', 'st', 'pl', 'tg1'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ld = this.ld, ch = this.ch, ca = this.ca, wt = this.wt;
      put(this.dk, 300, FLOOR - 150, 1, 0, 99, 0); op(this.dk, 1); put(this.pc, 385, FLOOR - 150 - 24 - 58, 1, 0, t, 0.05); put(this.rail, 1660, 440, 1, 0, 99, 0); op(this.rail, 1);
      // the regular guest at his office desk: pill, short-lunch clock, phone to his ear
      const phoneUp = sg(t, C.book - 0.5, C.book + 0.2) * (1 - sg(t, 4.5, 4.9)), atDesk = t < 6.6;
      if (atDesk) { stand(ca, 230, 1, t, 0); L.rest(ca, 0); const hh = ca.reach(1, lerp(56, 66, phoneUp), lerp(-110, -330, phoneUp), 1); put(this.pho, hh[0] + 8, hh[1] - 30, 0.8, 14); op(this.pho, phoneUp); ca.look(0.7, 0.2); ca.face('smile', 0, 0); ca.show(1 - seg(t, 5.3, 5.6)); }
      else { stand(ca, 2560, -1, t, 1); const base = ca.toW(56, -110), gu = sg(t, 8.0, 8.5); L.P(ca, 1, lerp(base[0], 2495, gu), lerp(base[1], 636, gu), 1); op(this.pho, 0); ca.look(-0.8, 0.3); ca.face('smile', 0, 0); ca.show(seg(t, 7.3, 7.6)); }
      put(this.tg0, 250, FLOOR - 540, 0.9, -2, t, C.reg - 0.1); fade(this.tg0, t, C.short + 0.9, C.short + 1.2);
      put(this.clk, 380, FLOOR - 460 + bob(t, 3) * 2, 1.2, 0, t, C.short - 0.1); fade(this.clk, t, C.book - 0.3, C.book);
      put(this.qm, 290, FLOOR - 480 + bob(t, 6) * 2, 1, 5, t, C.qq - 0.2); fade(this.qm, t, C.qq + 0.8, C.qq + 1.1);
      // the order message flies from his desk to the lead, who takes the call, writes a ticket and pins it on the rail by the kitchen
      const fly = sg(t, C.before - 0.2, C.before + 0.8); put(this.msg, lerp(330, 1250, fly), FLOOR - 480 - 120 * Math.sin(fly * Math.PI), 0.9, -4); op(this.msg, seg(t, C.before - 0.2, C.before - 0.1) * (1 - seg(t, C.before + 0.7, C.before + 0.9)));
      const call = sg(t, C.before + 0.6, C.before + 1.0) * (1 - sg(t, 4.7, 5.0)), lw = sg(t, 4.6, 5.1), lx = lerp(1400, 1520, lw), mvL = lw > 0 && lw < 1;
      ld.place(lx, FLOOR, { flip: t > 4.55 ? 1 : -1, bob: mvL ? hop(t, 2) : bob(t, 2) }); ld.walk(mvL ? t * 11 + 2 : 0, mvL ? 26 : 0); L.swing(ld, t, 2, mvL);
      const pin = sg(t, 5.2, 5.6), hl = t < 5.0 ? ld.reach(1, lerp(56, 66, call), lerp(-110, -330, call), 1) : ld.reach(1, lerp(100, 125, pin), lerp(-190, -300, pin), 1); ld.reach(0, 40, -120, 1);
      put(this.lph, hl[0] + 8, hl[1] - 30, 0.8, -14); op(this.lph, t < 5.0 ? call : 0);
      put(this.tk, t < 5.5 ? hl[0] + 6 : 1651, t < 5.5 ? hl[1] - 14 : 506, 0.9, t < 5.5 ? 6 : -3, t, 4.9); ld.look(t < 4.55 ? -0.9 : 0.9, 0); ld.face('smile', 0, 0);
      // the chef reads the ticket, then cooks the old dish; the plate lands on the pass
      stand(ch, 1900, -1, t, 3); const sh = Math.sin(t * 9), cook = sg(t, 5.3, 5.6) * (1 - sg(t, 6.4, 6.7));
      const hc = ch.reach(1, lerp(100, 96, cook) + 0, lerp(-150, -190, cook), 1); if (cook > 0.02) L.P(ch, 1, 1885 + 6 * sh * cook, 616 + 5 * sh * cook, 1);
      put(this.pan, 1790 + 6 * sh * cook, 612 + 5 * sh * cook, 1, 0, t, 5.3); fade(this.pan, t, 6.4, 6.7); put(this.st, 1790, 540 - ((t * 30) % 40), 0.9, 0, t, 5.5); fade(this.st, t, 6.3, 6.6);
      ch.look(t < 5.4 ? -0.9 : -0.3, 0.2); ch.face('smile', 0, 0);
      // the waiter picks the plate up, walks it out and hands it over
      const wp = sg(t, 6.6, 7.0), ww = sg(t, 7.0, 8.0), wx = lerp(2150, 2400, ww), mvW = ww > 0 && ww < 1;
      wt.place(wx, FLOOR, { flip: t > 6.95 ? 1 : -1, bob: mvW ? hop(t, 4) : bob(t, 4) }); wt.walk(mvW ? t * 11 + 4 : 0, mvW ? 26 : 0); L.swing(wt, t, 4, mvW);
      let plX, plY;
      if (t < 6.6) { plX = 2010; plY = 622; wt.reach(1, 80, -150, 1); }
      else if (t < 7.0) { plX = 2010; plY = 622; L.P(wt, 1, lerp(2090, 2020, wp), lerp(640, 604, wp), 1); }
      else { const hh = wt.toW(100, -190); wt.reach(1, 100, -190, 1); plX = hh[0]; plY = hh[1] + 12; }
      put(this.pl, plX, plY, 1, 0, t, 6.5); wt.look(t > 6.95 ? 0.9 : -0.8, 0.2); wt.face('smile', 0, 0);
      // the hoped-for result stays a question (no hearts, no up arrow): will the guest come back more often?
      put(this.tg1, 2500, 240, 0.95, -2, t, C.back - 0.2);
      camSet(this, t, [[0, 700, 540, 1.0], [3.3, 800, 540, 1.0], [4.3, 1250, 540, 1.0], [5.1, 1500, 540, 1.0], [6.3, 1850, 540, 1.0], [7.2, 2100, 540, 1.0], [11, 2150, 540, 1.0]],
        [[0, 400, 627, 1.2], [3.4, 420, 627, 1.2], [4.3, 1000, 627, 1.2], [5.0, 1500, 627, 1.2], [6.3, 1900, 627, 1.2], [7.2, 2250, 627, 1.2], [11, 2300, 627, 1.2]]);
    },
  };

  // =========================================================================================== 3 lunchset: trial lunch sets for the same guests (new product, old customers)
  CF.scenes.lunchset = {
    init(host, api) {
      const T = HEARD(api, 'lunchset'), W = api.W, H = api.H;
      this.C = { other: T('อีกทาง'), quick: T('ชุดมื้อด่วน'), same: T('คนกลุ่มเดิม', 'กลุ่มเดิม'), now: T('คราวนี้'), oldc: T('ลูกค้าเดิม'), newp: T('สิ่งที่ขายต้องพัฒนาใหม่', 'พัฒนาใหม่'), try: T('ต้องลองว่า', 'ต้องลอง'), help: T('ช่วยเขาได้จริง', 'ได้จริง') };
      const body = shopBack({ windows: [400, 1850, 2400], hatch: [900, 1300], hood: 1100 }) + PERSON('ch', cast.chef) + S.front({ hatch: [900, 1300] }) + PERSON('ga', cast.customer_a) + PERSON('gb', cast.customer_b) +
        [0, 1, 2].map((i) => L.emoji('b' + i, '🍱', 90)).join('') + tagBox('sg', 280, 66, '#FFE680', 'ชุดทดลอง', 34) + tagBox('nw', 200, 60, '#FFF4E3', 'ชุดใหม่', 32) + L.emoji('sp', '✨', 90) + bubbleQ('qm');
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['ch', 'ga', 'gb'].forEach((k) => (this[k] = new R.Person(host, k))); ['b0', 'b1', 'b2', 'sg', 'nw', 'sp', 'qm'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ch = this.ch, ga = this.ga, gb = this.gb;
      // the chef walks to the pass and sets three trial lunch sets on it, one after another
      const cx = mvp(ch, 0, 700, 1070, t, 0.1, 1.0, 1), slot = [1020, 1130, 1240], s = [1.5, 2.2, 2.9];
      const hand0 = ch.toW(100, -200); let active = null;
      const pos = [0, 1, 2].map((i) => { const a = s[i] - 0.5, b = s[i] - 0.15, u = sg(t, b, s[i] + 0.25); let x, y; if (t < a) return null; if (t < b) { x = hand0[0]; y = hand0[1]; } else { x = lerp(hand0[0], slot[i], u); y = lerp(hand0[1], 580, u) - 26 * Math.sin(u * Math.PI); }
        if (t < s[i] + 0.25) active = [x, y]; return [x, y, u]; });
      let pk = null;
      const pickU = sg(t, C.oldc - 0.3, C.oldc + 0.3), gaX = mvp(ga, 1, 2000, 1390, t, 2.2, 3.8, -1), gHold = [1305, 630];
      pos.forEach((p, i) => { const e = this['b' + i]; if (!p) { e.style.opacity = 0; return; } let x = p[0], y = p[1]; if (i === 2 && pickU > 0) { const gh = ga.toW(85, -190), gl = sg(t, C.newp - 0.6, C.newp + 0.2); x = lerp(slot[2], gh[0], pickU); y = lerp(580, gh[1], pickU) - 20 * Math.sin(pickU * Math.PI); if (gl > 0) y -= 30 * gl; pk = [x, y]; } put(e, x, y, 1, 0); e.style.opacity = 1; });
      if (active && t < s[2] + 0.25 && !(pickU > 0)) ch.reach(1, ch.toL(active[0], active[1])[0], ch.toL(active[0], active[1])[1], 1); else ch.reach(1, 100, -200, 1);
      ch.reach(0, 40, -120, 1); ch.look(0.5, 0.2); ch.face('smile', 0, 0);
      put(this.sg, 1100, 735, 1, -1, t, C.quick - 0.1);
      // two of the same guests walk up; customer_a picks a set and weighs it in his hand
      ga.show(seg(t, 2.1, 2.4)); if (pickU > 0) { const hh = L.P(ga, 1, pk[0] - 6, pk[1] + 20, 1); } else ga.reach(1, 56, -110, 1); ga.reach(0, 30, -120, 1);
      ga.look(-0.9, 0.2); ga.face(t > C.help - 0.4 ? 'smile' : 'flat', 0, 0);
      const gbX = mvp(gb, 2, 2300, 1660, t, 2.4, 4.0, -1); gb.show(seg(t, 2.3, 2.6)); const pt = sg(t, C.oldc - 0.2, C.oldc + 0.4) * (1 - sg(t, C.newp + 0.4, C.newp + 0.9)); if (t > 4.0) { L.rest(gb, 0); } gb.reach(1, lerp(56, 112, pt), lerp(-110, -250, pt), 1); gb.look(-0.8, 0.1); gb.face('smile', 0, 0);
      const hx = pk ? pk[0] : 1250, hy = pk ? pk[1] : 580;
      put(this.nw, hx + 10, 330, 1, -3, t, C.newp - 0.1); fade(this.nw, t, C.try - 0.3, C.try); put(this.qm, 1400, FLOOR - 470 + bob(t, 6) * 2, 1, 5, t, C.try - 0.1); fade(this.qm, t, C.help - 0.3, C.help);
      put(this.sp, hx + 10, hy - 90 + bob(t, 4) * 2, 1, 0, t, C.help - 0.1);
      camSet(this, t, [[0, 1000, 540, 1.0], [2.4, 1250, 540, 1.0], [4.0, 1350, 540, 1.0], [11, 1350, 540, 1.0]], [[0, 900, 627, 1.2], [1.5, 1050, 627, 1.2], [2.6, 1250, 627, 1.2], [4.0, 1400, 627, 1.2], [11, 1400, 627, 1.2]]);
    },
  };

  // =========================================================================================== 4 newmarket: two kinds of "new" (new customers for the old dish, new product for a new buyer)
  CF.scenes.newmarket = {
    init(host, api) {
      const T = HEARD(api, 'newmarket'), W = api.W, H = api.H;
      this.C = { old: T('ส่งเมนูเดิม', 'เมนูเดิม'), off: T('ออฟฟิศย่านใหม่', 'ย่านใหม่'), prove: T('พิสูจน์', 'ต้องพิสูจน์'), newc: T('ลูกค้ากลุ่มใหม่', 'กลุ่มใหม่'), kit: T('ชุดพร้อมปรุง'), cook: T('คนทำกับข้าวเอง', 'ทำกับข้าว'), both: T('ทั้งของที่ขาย', 'ทั้งของ'), buyer: T('คนซื้อใหม่', 'ซื้อใหม่'), learn: T('เรียนรู้ทั้งสองด้าน', 'สองด้าน') };
      const body = L.street({ x0: -700, x1: 3900, skipLamp: [2380, 3140] }) + L.shopF('us', 300, '#E5402F', 'ร้านเรา') + L.office('of', 320, 520, 'ออฟฟิศ') + L.house('hs', 380, 260) + L.ghost('gh', 130, 300) + PERSON('wt', cast.waiter_a) + PERSON('cc', cast.customer_c) + PERSON('ch', cast.chef) + PERSON('cb', cast.customer_b) +
        L.emoji('bx', '🍱', 100) + L.table('tk', 170) + L.G('kit', L.crate('k1', 110, 70) + '<g transform="translate(-10 -80)">' + L.pan('k2') + '</g>') + tagBox('tg0', 340, 64, '#E3EEFA', 'ลูกค้ากลุ่มใหม่', 32) + tagBox('tg1', 200, 60, '#FFE680', 'ของใหม่', 34) + tagBox('tg2', 240, 60, '#FFE680', 'คนซื้อใหม่', 34) + bubbleQ('qm');
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['wt', 'cc', 'ch', 'cb'].forEach((k) => (this[k] = new R.Person(host, k))); ['us', 'of', 'hs', 'gh', 'bx', 'tk', 'kit', 'tg0', 'tg1', 'tg2', 'qm'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, wt = this.wt, cc = this.cc, ch = this.ch, cb = this.cb;
      put(this.us, 420, FLOOR, 1, 0, t, -0.2); put(this.of, 1500, FLOOR, 1, 0, t, 0.0); put(this.hs, 3450, FLOOR, 1, 0, t, 0.1);
      // the waiter carries a boxed old dish to the office; the unknown guest (dashed, then customer_c) takes it
      const wx = mvp(wt, 0, 650, 1250, t, 0.35, 3.0, 1), handed = t >= 3.1; if (!handed) { wt.reach(0, 40, -160, 1); wt.reach(1, 125, -170, 1); }
      const bw = wt.toW(85, -170), bc = cc.toW(85, -170);
      put(this.gh, 1380, FLOOR, 1, 0, t, C.off - 0.2); fade(this.gh, t, 3.2, 3.5);
      stand(cc, 1380, -1, t, 2); if (handed) { cc.reach(0, 40, -160, 1); cc.reach(1, 125, -170, 1); } cc.show(seg(t, 3.2, 3.5)); cc.look(0.8, 0); cc.face('smile', 0, 0);
      const bpos = handed ? bc : bw; put(this.bx, bpos[0], bpos[1], 1, 0, t, 0.2); wt.look(0.8, 0); wt.face('smile', 0, 0);
      put(this.tg0, 1380, 190, 0.95, -2, t, C.newc - 0.2);
      // the chef carries a meal kit to a home cook and sets it on a table between them
      const chX = mvp(ch, 1, 2680, 2930, t, 4.45, 5.45, 1), lay = sg(t, C.cook - 0.4, C.cook + 0.3), carry = t < C.cook - 0.4;
      put(this.tk, 3035, FLOOR - 150, 1, 0, 99, 0); op(this.tk, seg(t, 4.5, 4.9)); const tkTop = FLOOR - 150 - 24;
      ch.show(seg(t, 4.3, 4.45));
      if (carry) { ch.reach(0, 40, -160, 1); ch.reach(1, 125, -170, 1); } else { const kh = ch.toW(85, -170); L.P(ch, 1, lerp(kh[0], 3010, lay), lerp(kh[1], tkTop - 20, lay), 1); L.P(ch, 0, lerp(kh[0], 2990, lay) - 20, lerp(kh[1], tkTop - 40, lay) * 0 + lerp(kh[1], tkTop - 40, lay), 1); }
      const kp = ch.toW(85, -170); put(this.kit, lerp(kp[0], 3040, lay), lerp(kp[1] + 40, tkTop - 2, lay), 1, 0, t, C.kit - 0.7); this.kit.style.opacity = seg(t, 4.3, 4.6).toFixed(2);
      ch.look(0.8, 0.1); ch.face('smile', 0, 0);
      stand(cb, 3140, -1, t, 3); cb.show(seg(t, 5.0, 5.4)); const take = sg(t, C.cook + 0.5, C.cook + 1.1); L.P(cb, 1, lerp(3170, 3070, take), lerp(FLOOR - 150, tkTop - 10, take), 1); cb.look(-0.8, 0.2); cb.face('flat', 1, 0);
      put(this.tg1, 2950, 235, 0.95, -3, t, C.both - 0.2); put(this.tg2, 3180, 235, 0.95, 3, t, C.buyer - 0.2); put(this.qm, 3065, 350 + bob(t, 6) * 2, 0.9, 5, t, C.learn - 0.2);
      // the camera stays on the office guest taking the box while "ลูกค้ากลุ่มใหม่" is said, then cuts to the chef just before "ส่วนชุดพร้อมปรุง" (no empty pan)
      camSet(this, t, [[0, 900, 540, 1.0], [3.0, 1000, 540, 1.0], [3.5, 1100, 540, 1.0], [4.5, 1130, 540, 1.0], [4.51, 2880, 540, 1.0], [5.4, 2950, 540, 1.0], [13, 3000, 540, 1.0]],
        [[0, 760, 461, 1.45], [1.4, 950, 461, 1.45], [3.0, 1300, 461, 1.45], [4.5, 1310, 461, 1.45], [4.51, 2960, 461, 1.45], [5.4, 3010, 461, 1.45], [13, 3040, 461, 1.45]]);
    },
  };

  // =========================================================================================== 5 matrix: two questions, four cells, a note per cell, the meal kit parked
  CF.scenes.matrix = {
    init(host, api) {
      const T = HEARD(api, 'matrix'), W = api.W, H = api.H;
      this.C = { name: T('แอนซอฟฟ์'), ask: T('สองคำถาม'), what: T('ขายอะไร'), who: T('ขายให้ใคร'), note: T('ทีมจด', 'จดสิ่งที่'), unk: T('ยังต้องรู้'), park: T('พักชุดพร้อมปรุง', 'พักชุด'), why: T('เพราะยังต้องลอง', 'ยังต้องลอง'), rec: T('ทั้งสูตร', 'สูตร'), pack: T('แพ็ก'), buy: T('คนซื้อ') };
      const board = '<g class="bd"><rect x="-320" y="-190" width="640" height="380" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="7"/><path d="M0 -190 V190 M-320 0 H320" stroke="' + INK + '" stroke-width="5"/></g>';
      const toks = [['รับจอง', '#E3F3EA'], ['ส่งออฟฟิศ', '#E3EEFA'], ['ชุดมื้อด่วน', '#FFF4E3'], ['ชุดพร้อมปรุง', '#F7C6BD']];
      const body = shopBack({ windows: [330, 2150, 2700] }) + board + tagBox('ta', 200, 60, '#FFE680', 'ขายอะไร', 34) + tagBox('tb', 190, 60, '#FFE680', 'ขายให้ใคร', 32) + tagBox('ch0', 200, 56, '#fff', 'ของเดิม', 30) + tagBox('ch1', 200, 56, '#fff', 'ของใหม่', 30) + tagBox('rh0', 170, 56, '#fff', 'ลูกค้าเดิม', 28) + tagBox('rh1', 170, 56, '#fff', 'ลูกค้าใหม่', 28) +
        PERSON('ow', cast.owner) + PERSON('ch', cast.chef) + toks.map(([n, f], i) => tagBox('k' + i, 180, 52, f, n, 26)).join('') + [0, 1, 2, 3].map((i) => tagBox('n' + i, 150, 44, '#FFE680', 'ต้องรู้ ?', 24)).join('') +
        '<g class="tray"><rect x="-130" y="-80" width="260" height="160" rx="20" fill="rgba(255,255,255,.35)" stroke="#8A8F99" stroke-width="7" stroke-dasharray="20 12"/><text y="60" text-anchor="middle" font-size="30" font-weight="700" fill="#5A6270">พักไว้ก่อน</text></g>' +
        tagBox('p0', 110, 50, '#fff', 'สูตร', 28) + tagBox('p1', 110, 50, '#fff', 'แพ็ก', 28) + tagBox('p2', 130, 50, '#fff', 'คนซื้อ', 28);
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['ow', 'ch'].forEach((k) => (this[k] = new R.Person(host, k))); ['bd', 'ta', 'tb', 'ch0', 'ch1', 'rh0', 'rh1', 'tray', 'p0', 'p1', 'p2', 'k0', 'k1', 'k2', 'k3', 'n0', 'n1', 'n2', 'n3'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, ch = this.ch;
      put(this.bd, 1150, 575, 1, 0, t, C.ask - 0.2);
      put(this.ta, 1150, 270, 1, 0, t, C.what - 0.2); put(this.ch0, 990, 340, 1, 0, t, C.what - 0.1); put(this.ch1, 1310, 340, 1, 0, t, C.what + 0.1);
      put(this.tb, 735, 395, 1, 0, t, C.who - 0.2); put(this.rh0, 740, 480, 1, 0, t, C.who - 0.1); put(this.rh1, 740, 670, 1, 0, t, C.who + 0.1);
      // the owner puts four tokens on the board: left column first, then he steps into the gap between the columns and stays there (he never walks back across the row labels)
      // he crosses before the board appears, then stays in the gap between the columns: facing left for the left column, right for the right one
      const ox = lerp(560, 1175, sg(t, 0.3, 1.6)), mvO = t > 0.3 && t < 1.6, fl = t < 1.6 || t >= 5.7 ? 1 : -1;
      ow.place(ox, FLOOR, { flip: fl, bob: mvO ? hop(t, 0) : bob(t, 0) }); ow.walk(mvO ? t * 11 : 0, mvO ? 26 : 0); L.swing(ow, t, 0, mvO); ow.reach(0, 30, -120, 1);
      const cells = [[990, 480], [990, 670], [1310, 480], [1310, 670]], ts = [4.3, 4.95, 6.4, 7.05]; let hand = null; const handBase = [70, -190];
      const kpos = cells.map(([cx, cy], i) => { const a = ts[i] - 0.35, u = sg(t, ts[i] - 0.1, ts[i] + 0.35); if (t < a) return null; const h0 = ow.toW(handBase[0], handBase[1]); const x = lerp(h0[0], cx, u), y = lerp(h0[1], cy, u); if (t < ts[i] + 0.35) hand = [x, y]; return [x, y, u]; });
      if (t < 8.6) { if (hand) L.P(ow, 1, hand[0] - 14, hand[1] + 8, 1); else ow.reach(1, handBase[0], handBase[1], 1); } else ow.reach(1, 56, -110, 1);
      // the chef takes the meal-kit token (new product, new customers), walks it to the dashed tray and parks it
      const cIn = sg(t, 7.6, 8.4), chx0 = lerp(1650, 1430, cIn), grab = sg(t, 8.5, 8.9), walkC = sg(t, 9.0, 9.7), chx = t < 9.0 ? chx0 : lerp(1430, 1530, walkC), mvC = (cIn > 0 && cIn < 1) || (walkC > 0 && walkC < 1);
      ch.show(seg(t, 7.4, 7.7)); ch.place(chx, FLOOR, { flip: t < 9.0 ? -1 : 1, bob: mvC ? hop(t, 1) : bob(t, 1) }); ch.walk(mvC ? t * 11 + 1 : 0, mvC ? 26 : 0); L.swing(ch, t, 1, mvC); ch.reach(0, 30, -120, 1);
      const land = sg(t, 9.7, 10.1), tray = [1680, 650]; let kitXY = null;
      if (t < 8.5) ch.reach(1, 56, -110, 1);
      else if (t < 9.0) { kitXY = [lerp(1310, 1310 - 0, grab), 670]; L.P(ch, 1, 1310 + 16, 670 + 4, 1); }
      else { const hk = ch.toW(100, -190); kitXY = [lerp(1310, hk[0], sg(t, 8.9, 9.1)), lerp(670, hk[1], sg(t, 8.9, 9.1))]; if (t >= 9.7) kitXY = [lerp(hk[0], tray[0], land), lerp(hk[1], tray[1] - 14, land)]; if (t < 9.7) ch.reach(1, 100, -190, 1); else L.P(ch, 1, kitXY[0] - 16, kitXY[1] + 6, 1); }
      ch.look(t < 9.0 ? -0.8 : 0.8, 0.1); ch.face('smile', 0, 0); ow.look(t < 7.6 ? 0.9 : 0.9, 0); ow.face('smile', 0, 0);
      kpos.forEach((p, i) => { const e = this['k' + i]; if (!p) { e.style.opacity = 0; return; } let x = p[0], y = p[1] - (i === 1 || i === 3 ? 0 : 0); if (i === 3 && kitXY) { x = kitXY[0]; y = kitXY[1]; } put(e, x, y, 1, i === 3 && t > 9.7 ? -3 : 0); e.style.opacity = i === 3 && t > 10.1 ? 0.55 : 1; });
      // notes of what is still unknown, one per cell
      [[0, 5.9], [1, 6.15], [2, 6.8], [3, 7.5]].forEach(([i, a]) => put(this['n' + i], cells[i][0], cells[i][1] + 62, 0.95, i % 2 ? 2 : -2, t, a));
      put(this.tray, 1690, 650, 1, 0, t, C.park - 0.4);
      put(this.p0, 1565, 320, 1, -2, t, C.rec - 0.1); put(this.p1, 1680, 320, 1, 2, t, C.pack - 0.1); put(this.p2, 1795, 320, 1, -2, t, C.buy - 0.1);
      camSet(this, t, [[0, 1100, 540, 1.0], [7.8, 1250, 540, 1.0], [9.4, 1330, 540, 1.0], [14, 1330, 540, 1.0]], [[0, 1060, 387, 1.2], [7.7, 1060, 387, 1.2], [8.4, 1372, 440, 1.075], [14, 1372, 440, 1.075]]); // fix3 9:16: frame x 870..1874 so the 'ขายอะไร' header and both column heads sit whole, no cut 'ของเดิม' at the left edge, tray/tags/chef/owner kept
    },
  };

  // =========================================================================================== 6 close: three papers, the parked kit, three criteria, the next episode
  CF.scenes.close = {
    init(host, api) {
      const T = HEARD(api, 'close'), W = api.W, H = api.H;
      this.C = { left: T('ตอนนี้เหลือ'), a: T('รับจอง'), b: T('ชุดมื้อด่วน'), c: T('ส่งออฟฟิศ'), one: T('ทีละอย่าง'), pick: T('จะเลือก'), profit: T('กำไร'), newc: T('ลูกค้าใหม่'), load: T('ภาระครัว'), ep: T('ตอนหน้า'), set: T('มาตกลงเกณฑ์', 'เกณฑ์'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      const paper = (cls, txt, f) => tagBox(cls, 160, 64, f, txt, 23);
      const body = shopBack({ windows: [330, 1900, 2750] }) + PERSON('ow', cast.owner) + PERSON('ch', cast.chef) + PERSON('ld', cast.lead) + L.table('tb', 760) + tagBox('pk', 190, 60, '#F7C6BD', 'ชุดพร้อมปรุง', 24) +
        paper('p0', 'รับจอง', '#E3F3EA') + paper('p1', 'ชุดมื้อด่วน', '#FFF4E3') + paper('p2', 'ส่งออฟฟิศ', '#E3EEFA') + L.emoji('fold', '🗂️', 96) +
        tagBox('cr0', 160, 60, '#FFE680', 'กำไร', 34) + tagBox('cr1', 230, 60, '#FFE680', 'ลูกค้าใหม่', 34) + tagBox('cr2', 220, 60, '#FFE680', 'ภาระครัว', 34) + bubbleQ('qm');
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body) + '<div class="endc" style="position:absolute;inset:0;background:rgba(243,238,228,.97);opacity:0"></div>' + KIT.nextCard(H > W, 'cl-next', 'Weighted Decision Matrix', 'เลือกทีละใบ ด้วยคะแนนที่ตกลงกันก่อน') + KIT.siteBlock(H > W, 'Strategic Planning · Igor Ansoff'));
      this.svg = q(host, 'svg.w'); this.host = host; ['ow', 'ch', 'ld'].forEach((k) => (this[k] = new R.Person(host, k))); ['tb', 'pk', 'p0', 'p1', 'p2', 'fold', 'cr0', 'cr1', 'cr2', 'qm', 'endc'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, ch = this.ch, ld = this.ld, out = C.ep - 0.5;
      put(this.tb, 1200, FLOOR - 150, 1, 0, 99, 0); op(this.tb, 1); const cardY = FLOOR - 150 - 24;
      // he takes three papers from a folder in his other hand and lays them in a row, stepping before each so that his hand reaches
      const pt = [0.95, 2.1, 3.25], spot = [1000, 1160, 1320], oxs = [890, 1050, 1210];
      let ox = 800; for (let i = 0; i < 3; i++) ox = lerp(ox, oxs[i], sg(t, pt[i] - 0.65, pt[i] - 0.1)); ox = lerp(ox, 1150, sg(t, 4.3, 5.0));
      const mvO = [0, 1, 2].some((i) => moving(t, pt[i] - 0.65, pt[i] - 0.1)) || moving(t, 4.3, 5.0);
      ow.place(ox, FLOOR, { flip: 1, bob: mvO ? hop(t, 0) : bob(t, 0) }); ow.walk(mvO ? t * 11 : 0, mvO ? 26 : 0); L.swing(ow, t, 0, mvO);
      const bk = [50, -130]; if (t < 4.2) { var hbW = ow.reach(0, bk[0], bk[1], 1); } else { ow.reach(0, 56, -110, 1); hbW = ow.toW(56, -110); } const fold = [hbW[0] + 6, hbW[1] - 4];
      let tgt = null, act = 0;
      for (let i = 0; i < 3; i++) { const a = pt[i] - 0.25, g = pt[i] + 0.1, p = pt[i] + 0.55, r = pt[i] + 0.85;
        if (t >= a && t < r) { const u1 = sg(t, a, g), u2 = sg(t, g, p); tgt = u2 > 0 ? [lerp(fold[0], spot[i], u2), lerp(fold[1], cardY - 8, u2) - 40 * Math.sin(u2 * Math.PI)] : [lerp(ox + 70, fold[0], u1), lerp(FLOOR - 330, fold[1], u1)]; act = t < p + 0.1 ? 1 : 1 - sg(t, p + 0.1, r); } }
      const up = sg(t, C.load - 0.4, C.load + 0.2) * (1 - sg(t, C.ep - 0.6, C.ep - 0.3)); let hf;
      if (tgt && act > 0.02) { const l = ow.toL(tgt[0], tgt[1]); const rl = [lerp(8, l[0], act), lerp(130, l[1], act)]; hf = ow.reach(1, rl[0], rl[1], 1); } else { hf = ow.reach(1, lerp(56, 80, up), lerp(-110, -320, up), 1); }
      put(this.fold, fold[0] + 4, fold[1] - 44, 0.9, -4, t, pt[0] - 0.8); fade(this.fold, t, 4.1, 4.4);
      [this.p0, this.p1, this.p2].forEach((e, i) => { const p = pt[i] + 0.55, inH = t >= pt[i] + 0.1 && t < p + 0.1, x = inH ? hf[0] + 4 : t >= p + 0.1 ? spot[i] : fold[0], y = inH ? hf[1] - 10 : t >= p + 0.1 ? cardY - 40 : fold[1] - 44; put(e, x, y, 0.9, t >= p + 0.1 ? (i - 1) * 3 : 4, t, pt[i] - 0.05); });
      put(this.pk, 1470, cardY - 34, 0.8, 4, t, C.left); this.pk.style.opacity = (+this.pk.style.opacity * 0.4).toFixed(2); fade(this.pk, t, C.profit - 1.2, C.profit - 0.9); // still parked; hidden before the camera moves to the chef and before the lead steps in behind it
      ow.look(0.9, t > C.pick ? 0.3 : 0); ow.face(t > C.pick ? 'worry' : 'smile', t > C.pick ? 1 : 0, 0);
      put(this.qm, 1255, FLOOR - 430 + bob(t, 8) * 2, 0.9, 6, t, C.pick - 0.2); fade(this.qm, t, C.load - 0.5, C.load - 0.2);
      // three criteria, one per role as in EP16: profit over the chef, new customers over the lead, kitchen load over the owner; each raises a hand on his word and keeps it up
      put(this.cr0, 860, 300, 1, -2, t, C.profit - 0.1); put(this.cr1, 1440, 300, 1, 2, t, C.newc - 0.1); put(this.cr2, 1150, 290, 1, -2, t, C.load - 0.1);
      const cp = sg(t, C.profit - 0.4, C.profit + 0.2) * (1 - sg(t, C.ep - 0.6, C.ep - 0.3)), lp = sg(t, C.newc - 0.4, C.newc + 0.2) * (1 - sg(t, C.ep - 0.6, C.ep - 0.3));
      ch.show(seg(t, C.profit - 0.9, C.profit - 0.6)); stand(ch, 860, 1, t, 2); ch.reach(1, lerp(56, 115, cp), lerp(-110, -330, cp), 1); ch.look(0.9, 0.3); ch.face('smile', 0, 0);
      ld.show(seg(t, C.newc - 0.9, C.newc - 0.6)); stand(ld, 1440, -1, t, 3); ld.reach(1, lerp(56, 115, lp), lerp(-110, -330, lp), 1); ld.look(0.9, 0.3); ld.face('smile', 0, 0);
      camSet(this, t, [[0, 1100, 600, 1.1], [pt[0] - 0.3, 1100, 600, 1.1], [pt[2], 1150, 600, 1.1], [C.profit + 0.5, 1180, 600, 1.0], [C.load + 3, 1180, 600, 1.0]],
        [[0, 1000, 461, 1.45], [pt[0] - 0.3, 1000, 461, 1.45], [pt[2], 1200, 461, 1.45], [4.4, 1200, 461, 1.45], [C.profit - 0.9, 1150, 461, 1.45], [C.profit - 0.3, 1030, 461, 1.45], [C.newc - 0.5, 1030, 461, 1.45], [C.newc - 0.1, 1320, 461, 1.45], [C.load - 0.5, 1320, 461, 1.45], [C.load, 1165, 417, 1.29], [C.load + 3, 1165, 417, 1.29]]);
      this.endc.style.opacity = seg(t, out, out + 0.3).toFixed(2);
      KIT.endRender(this.host, t, V, C.ep - 0.1, C.see < 1 ? C.nm - 0.8 : C.see, C.nm);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
