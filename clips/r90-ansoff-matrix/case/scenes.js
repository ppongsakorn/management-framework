/* Ansoff Matrix, episode 15 of the restaurant series: 90-second remake on ContentWriter's batch C brief (batch-C-EP14-15-16-17.md).
   Story shown by people: the owner puts the pen beside the unsigned lease and the lead slides the lease away and points to a regular
   guest hurrying back to work; the order of a regular guest is followed from his phone call to the plate in his hand (sell the old to
   the old); the chef sets out trial lunch sets for the same guests (new product, old customers); a boxed old dish goes to a new office
   district and a meal kit goes to a home cook (two kinds of "new"); the owner puts four tokens on a two-question board, notes what is
   still unknown, and the chef folds the meal-kit token away; three papers remain on the table and the team points at different
   criteria for the next episode.
   Facts only from the brief: no sales results, no "ordering more often" result, no ranking of risk. Cues are spoken words.
   Built on clips/_shared/kit.js and _r90/r90kit.js. */
(() => {
  const CF = window.CF, KIT = window.KIT, R = window.R90, K = CF.K, { seg, lerp, eio, eob } = K;
  const { HEARD, LAY, at, mid, q, box, endRender } = KIT;
  const { place, fadeAfter, bob, stand, pose, hand, held, mix, step, phase } = R;
  const FL = R.FLOOR;
  const P = (x, y, w, face) => ({ x, y, w, face });
  const clampU = (t, a, b) => eio(seg(t, a, b));
  const walkArms = (t, i, k) => ({ f: [(k || 20) * Math.sin(t * 11 + i), 12], b: [-(k || 20) * Math.sin(t * 11 + i), 12] });
  const pop2 = (t, t0, d) => 1 + (d || 0.15) * Math.exp(-(t - t0) * 4) * (t > t0 ? Math.abs(Math.sin((t - t0) * 8)) : 0);
  const sc = (el, v) => { el.style.transform += ' scale(' + v.toFixed(3) + ')'; };

  // =========================================================================================== 1 open: the pen beside the lease, the lease slid away, a hurried regular guest
  CF.scenes.open = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'open'); this.host = host;
      this.C = { ifnot: T('ถ้ายังไม่เช่า', 'ยังไม่เช่า'), grow: T('ร้านจะโตยังไง', 'จะโตยังไง'), rent: T('ค่าเช่าเริ่ม', 'ค่าเช่า'), sign: T('ทันทีที่เซ็น', 'ที่เซ็น'), nobody: T('ลูกค้ายังไม่รับปาก', 'ไม่รับปาก'), one: T('สักคน'), team: T('ทีมเลย', 'หันกลับมา'), existing: T('ที่มีอยู่ก่อน', 'มีอยู่') };
      const W = 2700, gw = V ? 190 : 205;
      host.insertAdjacentHTML('beforeend', R.world('o-wd', W, R.decor('in', W, { x0: 120, gap: 600 }) + R.floor('o-fl', W) + R.table('o-tb', 520) +
        R.lbl('o-ls', '📜', 'ใบเช่า', V ? 30 : 34, '#FFF4E3') + R.icon('o-pen', '🖊️', 80) + R.icon('o-q', '❓', 120) +
        '<div class="o-meter" style="position:absolute;left:0;top:0;transform-origin:50% 50%"><div class="card" style="position:relative;padding:8px 18px 12px;background:#FFE0DA;white-space:nowrap;text-align:center"><p style="font-size:' + (V ? 54 : 60) + 'px;line-height:1">⏱️</p><p style="font-weight:700;font-size:' + (V ? 26 : 28) + 'px">ค่าเช่าเดินแล้ว</p></div></div>' +
        [0, 1, 2].map((i) => '<div class="o-gh' + i + '" style="position:absolute;left:0;top:0;opacity:.0;transform-origin:50% 100%"><div style="width:' + (V ? 120 : 130) + 'px;height:' + (V ? 270 : 290) + 'px;border:7px dashed #8A8F99;border-radius:60px 60px 18px 18px"></div><p style="position:absolute;left:0;right:0;top:40px;text-align:center;font-weight:700;font-size:70px;color:#8A8F99">?</p></div>').join('') +
        R.person('o-o', 'owner', V ? 200 : 215) + R.person('o-l', 'lead', V ? 200 : 215) + R.person('o-g', 'guest', gw, '#6B3FA0') + R.icon('o-bag', '💼', 70) + R.icon('o-clk', '⏰', 80) + R.icon('o-door', '🚪', 220)));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('o-wd'), fl: g('o-fl'), tb: g('o-tb'), ls: g('o-ls'), pen: g('o-pen'), qm: g('o-q'), meter: g('o-meter'), gh: [0, 1, 2].map((i) => g('o-gh' + i)), o: g('o-o'), l: g('o-l'), g: g('o-g'), bag: g('o-bag'), clk: g('o-clk'), door: g('o-door') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, ow = V ? 200 : 215, gw = V ? 190 : 205;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      const top = R.tbl(this.tb, 760, FL, 520);
      // owner puts the pen down beside the lease (it stays there), ❓ over his head
      const put = clampU(t, C.ifnot - 0.5, C.ifnot + 0.5), PO = P(520, FL, ow, 1);
      const penTgt = [830, top - 14], oArm = mix([60, 70], R.reach(PO, penTgt[0], penTgt[1]), put);
      pose(this.o, 'o-o', { f: oArm, b: [-8, 4], look: [4, t > C.ifnot + 0.6 ? 2 : 0] }); stand(this.o, t, -0.3, 520, FL, 1);
      const ph = hand(PO, 'f', oArm); place(this.pen, t, -0.1, mid(put < 1 ? ph[0] + 2 : penTgt[0], put < 1 ? ph[1] - 18 : penTgt[1] - 8), put < 1 ? 24 : 78);
      place(this.ls, t, 0.0, mid(lerp(820, 1010, clampU(t, C.rent + 0.6, C.rent + 1.6)), top - 44), -2);
      place(this.qm, t, C.grow - 0.2, mid(560, FL - R.height('owner', ow) - 70 + bob(t, 6, 5)), 5); fadeAfter(this.qm, t, C.nobody - 0.2, 0.3);
      // the rent meter starts at "signing"
      place(this.meter, t, C.sign - 0.3, mid(V ? 760 : 900, FL - 520), -3); sc(this.meter, pop2(t, C.sign, 0.12)); fadeAfter(this.meter, t, C.team + 0.5, 0.3);
      // the lead pushes the lease away, then points to the regular guest
      const push = clampU(t, C.rent + 0.5, C.rent + 1.6), pt = clampU(t, C.team - 0.4, C.team + 0.3), PL = P(1180, FL, ow, -1);
      const lease = [lerp(820, 1010, push), top - 40];
      const lArm = mix(mix([8, 6], R.reach(PL, lease[0] + 70, lease[1] + 6), clampU(t, C.rent + 0.3, C.rent + 0.8)), [92, 6], pt) ;
      pose(this.l, 'o-l', { f: pt > 0 ? lArm : mix([8, 6], R.reach(PL, lease[0] + 70, lease[1] + 6), clampU(t, C.rent + 0.3, C.rent + 0.8) * (1 - clampU(t, C.rent + 1.6, C.rent + 2.1))), b: [-8, 4], look: [t > C.team - 0.3 ? 4 : -4, 0] });
      stand(this.l, t, -0.2, 1180, FL, t > C.team - 0.3 ? 1 : -1);
      // three would-be customers, only outlines, none gives a promise
      [0, 1, 2].forEach((i) => place(this.gh[i], t, C.nobody + i * 0.35 - 0.3, V ? mid(1450 + i * 140, FL - 150) : mid(1450 + i * 150, FL - 150), (i - 1) * 3));
      // a regular guest hurries toward the door with a bag and a clock
      const gx = lerp(1900, 2380, clampU(t, C.team + 0.2, C.team + 3.2)), moving = t > C.team + 0.2 && t < C.team + 3.2, PG = P(gx, FL, gw, 1);
      pose(this.g, 'o-g', { ...walkArms(t, 1, moving ? 24 : 6), walk: moving ? t * 13 : undefined, look: [4, 0] }); stand(this.g, t, C.nobody - 0.5, gx, FL, 1, step(t, C.team + 0.2, C.team + 3.2, 8));
      place(this.bag, t, C.nobody - 0.4, mid(gx + 54, FL - 105 - (moving ? Math.abs(Math.sin(t * 13)) * 6 : 0)), 6);
      place(this.clk, t, C.existing - 0.6, mid(gx + 10, FL - R.height('guest', gw) - 60 + bob(t, 6, 6)), 6);
      place(this.door, t, 0.0, mid(2560, FL - 110), 0);
      const cam = R.path(t, V ? [[0, 760], [C.rent, 880], [C.team - 0.3, 1100], [C.team + 1.5, 1650], [C.team + 4, 1850]] : [[0, 900], [C.rent, 1000], [C.team - 0.3, 1200], [C.team + 1.5, 1550], [C.team + 4, 1600]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 2 repeat: follow the order of a regular guest (old dish, old customer)
  CF.scenes.repeat = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'repeat'); this.host = host;
      this.C = { reg: T('ลูกค้าประจำ'), short: T('พักเที่ยงสั้น', 'พักเที่ยง'), book: T('ให้จองอาหารเดิม', 'จองอาหาร'), before: T('ก่อนมาถึง'), qq: T('ไหม'), old: T('ขายของเดิม', 'ของเดิม'), toold: T('ให้ลูกค้าเดิม', 'ลูกค้าเดิม'), like: T('ที่ชอบร้าน', 'ชอบร้าน'), back: T('กลับมาบ่อยขึ้น', 'บ่อยขึ้น') };
      const W = 3000, gw = V ? 190 : 205;
      host.insertAdjacentHTML('beforeend', R.world('r-wd', W, R.decor('in', W, { x0: 160, gap: 640 }) + R.floor('r-fl', W) +
        R.table('r-desk', 380) + R.icon('r-pc', '💻', 90) + R.icon('r-ph', '📱', 76) + R.icon('r-call', '📞', 80) + '<p class="sticker r-try" style="font-size:' + (V ? 30 : 34) + 'px;background:#FFF4E3;border-style:dashed">ลองดู</p>' +
        R.table('r-ct', 460) + R.icon('r-tel', '☎️', 80) + R.icon('r-tk', '🧾', 70) + box('r-rail', '<div class="card" style="position:relative;width:250px;height:120px;background:#FFF4E3;text-align:center"><p style="font-weight:700;font-size:26px;margin-top:6px">ใบออเดอร์</p></div>') +
        R.icon('r-stove', '🔥', 120, 'เตา', 28) + R.icon('r-pan', '🍳', 80) + R.table('r-pass', 380) + R.icon('r-plate', '🍜', 100) + R.icon('r-heart', '❤️', 90) + R.icon('r-dash', '🔁', 90) +
        R.person('r-l', 'lead', V ? 200 : 215) + R.person('r-c', 'chef', V ? 200 : 215) + R.person('r-w', 'waiter', gw) + R.person('r-g', 'guest', gw, '#6B3FA0')));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('r-wd'), fl: g('r-fl'), desk: g('r-desk'), pc: g('r-pc'), ph: g('r-ph'), call: g('r-call'), tryy: g('r-try'), ct: g('r-ct'), tel: g('r-tel'), tk: g('r-tk'), rail: g('r-rail'), stove: g('r-stove'), pan: g('r-pan'), pass: g('r-pass'), plate: g('r-plate'), heart: g('r-heart'), dash: g('r-dash'), g: g('r-g'), l: g('r-l'), c: g('r-c'), w: g('r-w') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, ow = V ? 200 : 215, gw = V ? 190 : 205;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      const topD = R.tbl(this.desk, 380, FL, 380), topC = R.tbl(this.ct, 1150, FL, 460), topP = R.tbl(this.pass, 2080, FL, 380);
      // the guest at his office desk phones in the order; the call travels to the shop
      const PG0 = P(300, FL, gw, 1), tele = clampU(t, C.book - 0.5, C.book + 0.3);
      const gArm = mix([8, 6], [150, 40], tele) , back = clampU(t, C.before + 0.2, C.before + 2.6);
      place(this.pc, t, 0.0, mid(420, topD - 46), 0);
      place(this.tryy, t, C.book - 0.2, mid(300, FL - R.height('guest', gw) - 100), -4); fadeAfter(this.tryy, t, C.old - 0.3, 0.3);
      const call = clampU(t, C.book + 0.2, C.before + 0.4), calling = call > 0 && call < 1;
      // later the guest leaves the desk and walks to the shop door area to collect
      const gx = t < C.before + 0.2 ? 300 : lerp(300, 1960, back), mv = t > C.before + 0.2 && t < C.before + 2.6;
      const PG = P(gx, FL, gw, 1);
      const recv = clampU(t, C.old - 0.2, C.old + 0.6);
      pose(this.g, 'r-g', { f: mv ? walkArms(t, 0, 22).f : mix(gArm, [60, 80], recv), b: mv ? walkArms(t, 0, 22).b : [-8, 4], walk: mv ? t * 12 : undefined, look: [4, 0] });
      stand(this.g, t, -0.3, gx, FL + (mv ? 58 : 0), 1, step(t, C.before + 0.2, C.before + 2.6, 7));
      const hg = hand(PG, 'f', gArm); place(this.ph, t, -0.1, mid(hg[0] + 6, hg[1] - 16), 18); this.ph.style.opacity = (t < C.before ? 1 : 0).toFixed(1);
      // the call icon flies from the desk to the shop phone
      const ci = [lerp(hg[0], 1000, call), lerp(hg[1] - 80, topC - 90, call) - 90 * Math.sin(call * Math.PI)];
      place(this.call, t, C.book + 0.1, mid(ci[0], ci[1] + (calling ? 0 : 0)), 10); fadeAfter(this.call, t, C.book + 1.9, 0.2);
      // the lead at the counter takes the order, pins the ticket on the rail
      place(this.tel, t, 0.0, mid(1000, topC - 36), -4);
      const take = clampU(t, C.book + 1.3, C.book + 2.0), pin = clampU(t, C.book + 2.2, C.book + 3.0), PL = P(1250, FL, ow, pin > 0.05 ? 1 : -1);
      const railPos = [1400, FL - 410], tkPos = [lerp(1060, railPos[0], pin), lerp(topC - 40, railPos[1], pin)];
      const lArm = mix(mix([8, 6], R.reach(PL, 1010, topC - 40), take), R.reach(PL, railPos[0] - 14, railPos[1]), pin);
      pose(this.l, 'r-l', { f: t > C.book + 1.0 ? lArm : [8, 6], b: [-8, 4], look: [-4, 0] }); stand(this.l, t, -0.2, 1250, FL, pin > 0.05 ? 1 : -1);
      place(this.rail, t, 0.0, mid(1400, FL - 410), 0);
      place(this.tk, t, C.book + 1.3, mid(tkPos[0], tkPos[1] + (pin >= 1 ? 6 : 0)), pin >= 1 ? 4 : 10);
      // the chef cooks to the ticket; the plate goes to the pass
      place(this.stove, t, 0.0, mid(1760, FL - 100), 0);
      const cook = clampU(t, C.short, C.before + 1.2), PC = P(1650, FL, ow, 1), cArm = mix([8, 6], [70, 40], 0.5 + 0.5 * Math.sin(t * 5) * cook);
      pose(this.c, 'r-c', { f: cook > 0 ? cArm : [8, 6], b: [-8, 4], look: [4, 2] }); stand(this.c, t, -0.2, 1650, FL, 1);
      place(this.pan, t, C.short, mid(1750 + 8 * Math.sin(t * 5) * cook, FL - 230), 8);
      const out = clampU(t, C.before + 0.4, C.before + 1.2), serve = clampU(t, C.old - 0.4, C.old + 0.5);
      // waiter at the pass hands the plate to the guest
      const PW = P(2200, FL, gw, -1), wArm = mix([20, 40], R.reach(PW, gx + 30, FL - 250), serve);
      pose(this.w, 'r-w', { f: wArm, b: [-8, 4], look: [-4, 0] }); stand(this.w, t, -0.2, 2200, FL, -1);
      const hw = hand(PW, 'f', wArm);
      const plateAt = serve < 1 ? [lerp(lerp(1960, hw[0], out), hw[0], serve), lerp(lerp(FL - 150, topP - 60, out), hw[1] - 16, serve)] : [hand(PG, 'f', mix(gArm, [60, 80], recv))[0] + 4, hand(PG, 'f', mix(gArm, [60, 80], recv))[1] - 22];
      place(this.plate, t, C.short + 0.8, mid(plateAt[0], plateAt[1]), 0);
      place(this.heart, t, C.like - 0.2, mid(gx + 6, FL - R.height('guest', gw) - 60 + bob(t, 5)), 4);
      place(this.dash, t, C.back - 0.3, mid(gx + 130, FL - R.height('guest', gw) * 0.7), -6); this.dash.style.opacity = (+this.dash.style.opacity * 0.55).toFixed(2); this.dash.style.filter = 'grayscale(.4)';
      const k1 = C.book + 2.0, k2 = Math.max(k1 + 1.4, C.book + 3.5), k3 = Math.max(k2 + 0.8, C.before + 0.5), k4 = Math.max(k3 + 1.6, C.before + 2.4), cam = R.path(t, V ? [[0, 400], [C.book + 0.2, 700], [k1, 1330], [k2, 1330], [k3, 1700], [k4, 2050], [k4 + 3, 2150]] : [[0, 760], [C.book + 0.2, 900], [C.book + 2.2, 1250], [C.before + 0.5, 1550], [C.before + 2.4, 1900], [C.old + 3, 1900]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 3 lunchset: the chef sets out trial lunch sets for the same guests
  CF.scenes.lunchset = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'lunchset'); this.host = host;
      this.C = { other: T('อีกทาง'), quick: T('ชุดมื้อด่วน'), same: T('คนกลุ่มเดิม', 'กลุ่มเดิม'), now: T('คราวนี้'), oldc: T('ลูกค้าเดิม'), newp: T('สิ่งที่ขายต้องพัฒนาใหม่', 'พัฒนาใหม่'), try: T('ต้องลองว่า', 'ต้องลอง'), help: T('ช่วยเขาได้จริง', 'ได้จริง') };
      const W = 2600, gw = V ? 190 : 205;
      host.insertAdjacentHTML('beforeend', R.world('l-wd', W, R.decor('in', W, { x0: 130, gap: 620 }) + R.floor('l-fl', W) + R.icon('l-stove', '🔥', 110) + R.table('l-tb', 700) +
        [0, 1, 2].map((i) => R.icon('l-b' + i, '🍱', 84)).join('') + R.paper('l-sign', 'ชุดทดลอง', V ? 32 : 36, '#FFE680', 'border-style:dashed') + R.icon('l-new', '✨', 80) +
        R.person('l-c', 'chef', V ? 200 : 215) + R.person('l-g1', 'guest', gw, '#6B3FA0') + R.person('l-g2', 'guest', gw, '#C7791A') + R.icon('l-q', '❓', 120) + R.icon('l-eye', '👀', 70)));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('l-wd'), fl: g('l-fl'), stove: g('l-stove'), tb: g('l-tb'), bs: [0, 1, 2].map((i) => g('l-b' + i)), sign: g('l-sign'), nw: g('l-new'), c: g('l-c'), g1: g('l-g1'), g2: g('l-g2'), qm: g('l-q'), eye: g('l-eye') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, ow = V ? 200 : 215, gw = V ? 190 : 205;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      const top = R.tbl(this.tb, 1300, FL, 700);
      place(this.stove, t, 0.0, mid(520, FL - 90), 0);
      // the chef carries three lunch sets from the stove to the table, one at a time
      const slots = [1080, 1250, 1420], tm = (i) => C.quick - 0.6 + i * 0.9, trip = (i) => clampU(t, tm(i), tm(i) + 0.9);
      let cx = 760; for (let i = 0; i < 3; i++) cx = trip(i) > 0 ? lerp(i % 2 ? 940 : 770, i % 2 ? 770 : 940, trip(i)) : cx;
      const walkNow = [0, 1, 2].some((i) => trip(i) > 0 && trip(i) < 1);
      const PC = P(cx, FL, ow, 1), putting = [0, 1, 2].some((i) => t > tm(i) + 0.7 && t < tm(i) + 1.3), cArm = mix([70, 60], [60, 30], 0.5);
      pose(this.c, 'l-c', { f: walkNow ? cArm : mix([8, 6], R.reach(PC, cx + 150, top - 40), 0.0), b: walkNow ? [50, 40] : [-8, 4], walk: walkNow ? t * 11 : undefined, look: [4, 0] }); stand(this.c, t, -0.3, cx, FL, 1, step(t, C.quick - 0.6, C.quick + 2.1, 5));
      this.bs.forEach((e, i) => { const u = trip(i), hp = hand(PC, 'f', cArm), x = u < 1 ? lerp(hp[0] + 18, slots[i], eio(seg(t, tm(i) + 0.55, tm(i) + 0.95))) : slots[i], y = u < 1 ? lerp(hp[1] - 22, top - 44, eio(seg(t, tm(i) + 0.55, tm(i) + 0.95))) : top - 44; place(e, t, tm(i) - 0.1, mid(x, y), (i - 1) * 4); });
      place(this.sign, t, C.same - 0.3, mid(1250, top - 190), -2);
      // two guests of the same group come, look, one picks a set up and weighs it
      const come = clampU(t, C.same - 0.3, C.now + 0.5), g1x = lerp(1900, 1650, come), g2x = lerp(2150, 1880, come), pick = clampU(t, C.try - 0.3, C.try + 0.6);
      const PG1 = P(g1x, FL, gw, -1), g1Arm = mix([8, 6], R.reach(PG1, slots[2], top - 50), pick);
      pose(this.g1, 'l-g1', { f: g1Arm, b: [-8, 4], walk: come > 0 && come < 1 ? t * 11 : undefined, look: [-4, 2] }); stand(this.g1, t, C.same - 0.6, g1x, FL, -1, step(t, C.same - 0.3, C.now + 0.5, 5));
      pose(this.g2, 'l-g2', { f: [8, 6], b: [-8, 4], walk: come > 0 && come < 1 ? t * 11 + 2 : undefined, look: [-4, t > C.help - 0.6 ? 3 : 0] }); stand(this.g2, t, C.same - 0.5, g2x, FL, -1, step(t, C.same - 0.3, C.now + 0.5, 5));
      place(this.nw, t, C.newp - 0.2, mid(1250, top - 100 + bob(t, 6)), 8);
      place(this.qm, t, C.help - 0.3, mid(g1x - 20, FL - R.height('guest', gw) - 70 + bob(t, 6, 5)), 5);
      const cam = R.path(t, V ? [[0, 700], [C.quick, 980], [C.same, 1300], [C.help + 1, 1450]] : [[0, 800], [C.quick, 1000], [C.same, 1250], [C.help + 1, 1350]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 4 newmarket: the old dish to a new office district, a meal kit to a home cook
  CF.scenes.newmarket = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'newmarket'); this.host = host;
      this.C = { old: T('ส่งเมนูเดิม', 'เมนูเดิม'), office: T('ออฟฟิศย่านใหม่', 'ย่านใหม่'), prove: T('พิสูจน์', 'ต้องพิสูจน์'), newc: T('ลูกค้ากลุ่มใหม่', 'กลุ่มใหม่'), kit: T('ชุดพร้อมปรุง'), cook: T('คนทำกับข้าวเอง', 'ทำกับข้าว'), both: T('ทั้งของที่ขาย', 'ทั้งของ'), buyer: T('คนซื้อใหม่', 'ซื้อใหม่'), learn: T('เรียนรู้ทั้งสองด้าน', 'สองด้าน') };
      const W = 4000, gw = V ? 190 : 205;
      host.insertAdjacentHTML('beforeend', R.world('n-wd', W, R.decor('out', W, { noTrees: true, x0: 150, gap: 600 }) + R.floor('n-fl', W) +
        R.shop('n-us', 300, '#E5402F', { cap: 'ร้านเรา', size: 34 }) + R.icon('n-off', '🏢', 360, '', 0) + R.pill('n-pnc', 'ลูกค้ากลุ่มใหม่', V ? 34 : 38, '#245FA6') + R.icon('n-box', '🍜', 80) + R.icon('n-bag', '📦', 110) +
        '<div class="n-gh" style="position:absolute;left:0;top:0;transform-origin:50% 100%"><div style="width:' + (V ? 120 : 130) + 'px;height:' + (V ? 270 : 290) + 'px;border:7px dashed #245FA6;border-radius:60px 60px 18px 18px"></div></div>' +
        R.icon('n-home', '🏠', 280) + R.table('n-tb', 460) + R.icon('n-kit', '🥘', 110) + R.pill('n-pk', 'ของใหม่', V ? 34 : 38, '#E5402F') + R.pill('n-pc', 'คนซื้อใหม่', V ? 34 : 38, '#6B3FA0') +
        R.icon('n-q1', '❓', 110) + R.icon('n-q2', '❓', 110) +
        R.person('n-w', 'waiter', gw) + R.person('n-b', 'guest', gw, '#245FA6') + R.person('n-ch', 'chef', V ? 200 : 215) + R.person('n-h', 'guest', gw, '#C7791A')));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('n-wd'), fl: g('n-fl'), us: g('n-us'), off: g('n-off'), pnc: g('n-pnc'), box: g('n-box'), bag: g('n-bag'), gh: g('n-gh'), home: g('n-home'), tb: g('n-tb'), kit: g('n-kit'), pk: g('n-pk'), pc: g('n-pc'), q1: g('n-q1'), q2: g('n-q2'), w: g('n-w'), b: g('n-b'), ch: g('n-ch'), h: g('n-h') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, ow = V ? 200 : 215, gw = V ? 190 : 205;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      place(this.us, t, -0.2, mid(480, FL - 36 - 0.46 * 300), -1); place(this.off, t, C.office - 0.8, mid(1900, FL - 36 - 190), 0);
      // the waiter carries the old dish out of our shop, across the street, to a new customer at the office
      const go = clampU(t, C.old - 0.3, C.prove + 0.6), wx = lerp(560, 1500, go), PW = P(wx, FL, gw, 1), hand0 = mix([72, 42], [86, 20], clampU(t, C.prove, C.prove + 0.6));
      pose(this.w, 'n-w', { f: hand0, b: hand0, walk: go > 0 && go < 1 ? t * 11 : undefined, look: [4, 0] }); stand(this.w, t, -0.3, wx, FL, 1, step(t, C.old - 0.3, C.prove + 0.6, 6));
      const hw = hand(PW, 'f', hand0); place(this.box, t, -0.1, mid(hw[0] + 12, hw[1] - 26), 0); this.box.style.opacity = (t < C.prove + 0.7 ? 1 : 0).toFixed(1);
      // the new customer (an outline until proven) takes it
      const PB = P(1700, FL, gw, -1), take = clampU(t, C.prove + 0.3, C.prove + 1.0);
      place(this.gh, t, C.office - 0.3, mid(1700, FL - 140), 0); this.gh.style.opacity = (+this.gh.style.opacity * (1 - clampU(t, C.newc - 0.3, C.newc + 0.3))).toFixed(2);
      pose(this.b, 'n-b', { f: mix([8, 6], R.reach(PB, 1560, FL - 230), take), b: [-8, 4], look: [-4, 1] }); stand(this.b, t, C.newc - 0.3, 1700, FL, -1); fadeIn(this.b, t, C.newc - 0.3);
      place(this.bag, t, C.prove + 0.7, mid(lerp(hw[0], 1590, 1), FL - 240), 4); this.bag.style.opacity = (t > C.prove + 0.9 ? 1 : 0).toFixed(1);
      place(this.pnc, t, C.newc - 0.2, mid(1700, FL - 470), 2);
      place(this.q1, t, C.newc + 0.3, mid(1660, FL - 400 + bob(t, 6, 5)), 5);
      // second "new": a meal kit and a home cook
      place(this.home, t, C.kit - 0.6, mid(3050, FL - 36 - 140), 0);
      const topT = R.tbl(this.tb, 3050, FL, 460), un = clampU(t, C.kit, C.cook + 0.8);
      place(this.kit, t, C.kit - 0.2, mid(2940, topT - 56), -3);
      const PH = P(3250, FL, gw, -1), hArm = mix([8, 6], R.reach(PH, 2950, topT - 56), un);
      pose(this.h, 'n-h', { f: hArm, b: [-8, 4], look: [-4, 3] }); stand(this.h, t, C.cook - 0.5, 3250, FL, -1);
      const PCh = P(2750, FL, ow, 1), cArm = mix([8, 6], R.reach(PCh, 2900, topT - 56), clampU(t, C.kit - 0.2, C.kit + 0.6));
      pose(this.ch, 'n-ch', { f: cArm, b: [-8, 4], look: [4, 2] }); stand(this.ch, t, C.kit - 0.5, 2750, FL, 1);
      place(this.pk, t, C.both - 0.1, mid(2940, topT - 190), -3); place(this.pc, t, C.buyer - 0.1, mid(3250, FL - R.height('guest', gw) - 70), 3);
      place(this.q2, t, C.learn - 0.2, mid(3100, FL - 470 + bob(t, 6, 5)), 6); place(this.q1, t, C.learn - 0.1, mid(1700, FL - 400 + bob(t, 6, 5)), 5);
      const cam = R.path(t, V ? [[0, 700], [C.old, 900], [C.prove, 1500], [C.newc + 0.5, 1650], [C.kit - 0.4, 2550], [C.kit + 0.6, 3000], [C.learn + 1.5, 3000]] : [[0, 1000], [C.old, 1100], [C.prove, 1300], [C.newc + 0.5, 1350], [C.kit - 0.4, 2300], [C.kit + 0.6, 2750], [C.learn + 0.5, 2000], [C.learn + 1.5, 2000]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };
  const fadeIn = (el, t, t0) => { el.style.opacity = Math.min(+el.style.opacity, seg(t, t0, t0 + 0.3)).toFixed(2); };

  // =========================================================================================== 5 matrix: four tokens on a two-question board, notes, the meal kit folded away
  CF.scenes.matrix = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'matrix'); this.host = host;
      this.C = { name: T('แอนซอฟฟ์'), ask: T('สองคำถาม'), what: T('ขายอะไร'), who: T('ขายให้ใคร'), note: T('ทีมจด', 'จดสิ่งที่'), unk: T('ยังต้องรู้'), park: T('พักชุดพร้อมปรุง', 'พักชุด'), why: T('เพราะยังต้องลอง', 'ยังต้องลอง'), rec: T('ทั้งสูตร', 'สูตร'), pack: T('แพ็ก'), buy: T('คนซื้อ') };
      const bw = V ? 640 : 820, bh = V ? 560 : 520, W = 2600, gw = V ? 190 : 205;
      const cell = (k, a, b, bg) => '<div class="m-c' + k + '" style="position:absolute;left:' + (k % 2) * bw / 2 + 'px;top:' + Math.floor(k / 2) * bh / 2 + 'px;width:' + (bw / 2 - 8) + 'px;height:' + (bh / 2 - 8) + 'px;background:' + bg + ';border:6px solid var(--ink);border-radius:18px"><p style="font-weight:700;font-size:' + (V ? 24 : 26) + 'px;color:var(--ink2);margin:6px 10px">' + a + '</p></div>';
      host.insertAdjacentHTML('beforeend', R.world('m-wd', W, R.decor('in', W, { x0: 100, gap: 700 }) + R.floor('m-fl', W) +
        box('m-board', '<div style="position:relative;width:' + bw + 'px;height:' + bh + 'px">' + cell(0, 'ขายของเดิม · ลูกค้าเดิม', '', '#E3F3EA') + cell(1, 'ขายของเดิม · ลูกค้าใหม่', '', '#E3EEFA') + cell(2, 'ของใหม่ · ลูกค้าเดิม', '', '#FFF4E3') + cell(3, 'ของใหม่ · ลูกค้าใหม่', '', '#F7E3F0') +
          '<p style="position:absolute;left:0;right:0;top:-54px;text-align:center;font-weight:700;font-size:' + (V ? 34 : 38) + 'px">ขายให้ใคร  →  เดิม | ใหม่</p><p style="position:absolute;left:-12px;top:' + bh / 2 + 'px;transform:rotate(-90deg) translate(-50%,0);transform-origin:0 0;font-weight:700;font-size:' + (V ? 34 : 38) + 'px;white-space:nowrap">ขายอะไร  →  เดิม | ใหม่</p></div>', 'transform-origin:50% 50%') +
        R.lbl('m-t0', '🔁', 'รับจอง', V ? 26 : 28, '#fff') + R.lbl('m-t1', '🍱', 'ชุดมื้อด่วน', V ? 26 : 28, '#fff') + R.lbl('m-t2', '🏢', 'ส่งออฟฟิศ', V ? 26 : 28, '#fff') + R.lbl('m-t3', '🥘', 'ชุดพร้อมปรุง', V ? 26 : 28, '#fff') +
        [0, 1, 2, 3].map((i) => '<div class="card m-n' + i + '" style="position:absolute;left:0;top:0;padding:4px 14px 8px;background:#FFE680;white-space:nowrap;transform-origin:50% 50%"><p style="font-weight:700;font-size:' + (V ? 22 : 24) + 'px">✏️ ต้องรู้ <span style="color:var(--main)">?</span></p></div>').join('') +
        box('m-tray', '<div style="width:300px;height:100px;border:6px dashed #8A8F99;border-radius:16px;text-align:center;padding-top:6px"><p style="font-weight:700;font-size:28px;color:var(--ink2)">พักไว้</p></div>') +
        [['สูตร', 0], ['แพ็ก', 1], ['คนซื้อ', 2]].map(([n, i]) => R.pill('m-q' + i, n, V ? 28 : 30, '#8A8F99')).join('') +
        R.person('m-o', 'owner', V ? 200 : 215) + R.person('m-c', 'chef', V ? 200 : 215)));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('m-wd'), fl: g('m-fl'), board: g('m-board'), ts: [0, 1, 2, 3].map((i) => g('m-t' + i)), ns: [0, 1, 2, 3].map((i) => g('m-n' + i)), tray: g('m-tray'), qs: [0, 1, 2].map((i) => g('m-q' + i)), o: g('m-o'), c: g('m-c'), bw, bh });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, ow = V ? 200 : 215, bw = this.bw, bh = this.bh;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      const bx = 1150, by = V ? 560 : 540;                       // board centre in the world
      place(this.board, t, C.ask - 0.8, at(bx - bw / 2, by - bh / 2).replace('translate', 'translate'), -0.5); this.board.style.transform = at(bx - bw / 2, by - bh / 2) + ' scale(' + Math.min(1, 0.4 + 0.6 * eob(seg(t, C.ask - 0.8, C.ask - 0.4), 1.6)).toFixed(3) + ')'; this.board.style.opacity = seg(t, C.ask - 0.8, C.ask - 0.6).toFixed(2);
      // cell centres (cell 0 = old/old, 1 = old/new, 2 = new/old, 3 = new/new)
      const cc = (k) => [bx - bw / 4 + (k % 2) * bw / 2, by - bh / 4 + Math.floor(k / 2) * bh / 2 + 18];
      const when = [C.what + 0.2, C.who + 0.4, C.who + 2.0, C.who + 3.0], order = [0, 2, 1, 3];       // owner places: old/old, new/old, old/new, new/new
      const tk = [0, 1, 2, 3];
      // the owner walks along under the board and presses each token into its cell
      const cellFor = [0, 2, 1, 3], oxs = [cc(0)[0] - 150, cc(2)[0] - 150, cc(1)[0] - 150, cc(3)[0] - 150];
      let ox = 700, ph = undefined; for (let i = 0; i < 4; i++) { const u = clampU(t, when[i] - 1.0, when[i] - 0.5); if (u > 0 && u < 1) ph = t * 11; ox = lerp(ox, oxs[i], u); }
      const PO = P(ox, FL, ow, 1);
      let tgt = null, act = 0, cur = -1;
      for (let i = 0; i < 4; i++) if (t >= when[i] - 0.5 && t < when[i] + 0.7) { cur = i; const k = cellFor[i], c = cc(k); tgt = [c[0] - 20, c[1] + 10]; act = clampU(t, when[i] - 0.5, when[i] - 0.1) * (1 - clampU(t, when[i] + 0.2, when[i] + 0.7)); }
      const fArm = tgt ? mix([8, 6], R.reach(PO, tgt[0], tgt[1]), act) : [8, 6];
      pose(this.o, 'm-o', { f: fArm, b: [-8, 4], walk: ph, look: [4, -2] }); stand(this.o, t, -0.3, ox, FL, 1, ph !== undefined ? step(t, 0, 99, 5) * 0 + Math.abs(Math.sin(t * 11)) * 5 : 0);
      this.ts.forEach((e, i) => { const k = cellFor[i], c = cc(k), inHand = cur === i && t < when[i] + 0.1; const hp = hand(PO, 'f', fArm); place(e, t, when[i] - 0.9, mid(inHand ? hp[0] + 6 : c[0], inHand ? hp[1] : c[1]), (k - 1.5) * 2); });
      // notes: what is still unknown, one per way, written after the tokens are in
      this.ns.forEach((e, i) => { const k = cellFor[i], c = cc(k); place(e, t, C.note + i * 0.45, mid(c[0] + (V ? 40 : 60), c[1] + (V ? 90 : 80)), (i - 1.5) * 3); });
      // the chef folds the meal-kit token and puts it in the "park" tray; the three things still to learn tag along
      const cu = clampU(t, C.park - 0.9, C.park - 0.2), cx = lerp(2300, 1760, cu), PC = P(cx, FL, ow, -1), grab = clampU(t, C.park - 0.5, C.park + 0.2), fold = clampU(t, C.park + 0.1, C.park + 0.8), goBack = clampU(t, C.park + 0.8, C.park + 1.8);
      const kitC = cc(3), cx2 = lerp(1760, 2250, goBack), PC2 = P(cx2, FL, ow, -1), cArm = mix(mix([8, 6], R.reach(PC, kitC[0] + 30, kitC[1] + 10), grab), R.reach(PC2, 2090, FL - 250), goBack);
      pose(this.c, 'm-c', { f: cArm, b: [-8, 4], walk: (cu > 0 && cu < 1) || (goBack > 0 && goBack < 1) ? t * 11 : undefined, look: [-4, 1] }); stand(this.c, t, C.park - 1.0, cx2, FL, -1, step(t, C.park - 0.9, C.park - 0.2, 5) + step(t, C.park + 0.8, C.park + 1.8, 5));
      place(this.tray, t, C.park, at(1980, FL - 300), 0); this.tray.style.transform = at(1960, FL - 290) + ' scale(' + (this.tray.style.opacity > 0 ? 1 : 0.4) + ')';
      const hk = hand(PC2, 'f', cArm), k3 = this.ts[3];
      if (grab > 0) { const hp = goBack < 1 ? hand(goBack > 0 ? PC2 : PC, 'f', cArm) : [2090, FL - 250]; place(k3, t, C.park - 0.1, mid(goBack < 1 ? hp[0] - 6 : 2090, goBack < 1 ? hp[1] : FL - 262), lerp(0, -12, fold)); k3.style.transform += ' scale(' + lerp(1, 0.72, fold).toFixed(2) + ',' + lerp(1, 0.55, fold).toFixed(2) + ')'; }
      this.ns[3].style.opacity = (+this.ns[3].style.opacity * (1 - grab)).toFixed(2);
      this.qs.forEach((e, i) => place(e, t, [C.rec, C.pack, C.buy][i] - 0.2, mid(2090 + (i - 1) * 140, FL - 400 + bob(t + i, 4, 4)), (i - 1) * 4));
      const cam = R.path(t, V ? [[0, 900], [C.what - 0.5, 1150], [C.who + 3, 1250], [C.park - 0.5, 1600], [C.park + 1.5, 1850], [C.buy + 2, 1850]] : [[0, 1000], [C.what - 0.5, 1180], [C.who + 3, 1300], [C.park - 0.5, 1500], [C.park + 1.5, 1650], [C.buy + 2, 1650]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 6 close: three papers left, two people point at different criteria, next episode
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close'); this.host = host;
      this.C = { left: T('ตอนนี้เหลือ'), a: T('รับจอง'), b: T('ชุดมื้อด่วน'), c: T('ส่งออฟฟิศ'), one: T('ทีละอย่าง'), pick: T('จะเลือก'), profit: T('กำไร'), newc: T('ลูกค้าใหม่'), load: T('ภาระครัว'), ep: T('ตอนหน้า'), set: T('มาตกลงเกณฑ์', 'เกณฑ์'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      const W = 2400, gw = V ? 200 : 215;
      host.insertAdjacentHTML('beforeend', R.world('c-wd', W, R.decor('in', W, { x0: 160, gap: 700 }) + R.floor('c-fl', W) + R.person('c-o', 'owner', V ? 205 : 220) + R.table('c-tb', 860) +
        R.lbl('c-p0', '🔁', 'รับจอง', V ? 28 : 30, '#E3F3EA') + R.lbl('c-p1', '🍱', 'ชุดมื้อด่วน', V ? 28 : 30, '#FFF4E3') + R.lbl('c-p2', '🏢', 'ส่งออฟฟิศ', V ? 28 : 30, '#E3EEFA') +
        R.icon('c-pk', '🥘', 80) + R.paper('c-pkp', 'พักไว้', 26, '#fff', 'border-style:dashed;color:#8A8F99') +
        R.pill('c-k0', '💰 กำไร', V ? 32 : 36, '#2B7A4B') + R.pill('c-k1', '👥 ลูกค้าใหม่', V ? 32 : 36, '#245FA6') + R.pill('c-k2', '🔥 ภาระครัว', V ? 32 : 36, '#C7791A') +
        R.person('c-ch', 'chef', V ? 205 : 220) + R.person('c-l', 'lead', V ? 205 : 220) + R.icon('c-q', '❓', V ? 130 : 150) + R.icon('c-hold', '✋', 90)) +
        KIT.nextCard(V, 'cl-next', 'Weighted Decision Matrix', 'เลือกทีละใบ ด้วยคะแนนที่ตกลงกันก่อน') + KIT.siteBlock(V, 'Strategic Planning · Igor Ansoff'));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('c-wd'), fl: g('c-fl'), tb: g('c-tb'), ps: [0, 1, 2].map((i) => g('c-p' + i)), pk: g('c-pk'), pkp: g('c-pkp'), ks: [0, 1, 2].map((i) => g('c-k' + i)), ch: g('c-ch'), o: g('c-o'), l: g('c-l'), qm: g('c-q'), hold: g('c-hold') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, ow = V ? 205 : 220, out = C.ep - 0.5;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      const top = R.tbl(this.tb, 1200, FL, 860), cardY = top - 56, xs = [1000, 1200, 1400];
      this.ps.forEach((e, i) => place(e, t, [C.a, C.b, C.c][i] - 0.4, mid(xs[i], cardY), (i - 1) * 2));
      place(this.pkp, t, 0.0, mid(1560, top - 30), 2); place(this.pk, t, 0.0, mid(1560, top - 66), -8); this.pk.style.filter = 'grayscale(.9)'; this.pk.style.opacity = (+this.pk.style.opacity * 0.5).toFixed(2);
      // criteria tags over the table; the chef points at profit, the front-of-house lead at new customers
      const ky = FL - 520, kx = V ? [820, 1200, 1580] : [880, 1200, 1520], tags = [C.profit, C.newc, C.load];
      this.ks.forEach((e, i) => place(e, t, tags[i] - 0.3, mid(kx[i], ky + (V ? 0 : 0)), (i - 1) * 3));
      const PC = P(760, FL, ow, 1), pc = clampU(t, C.profit - 0.4, C.profit + 0.3) * (1 - clampU(t, C.newc + 1.2, C.newc + 1.8)), cArm = mix([8, 6], R.reach(PC, kx[0] - 30, ky + 40), pc);
      pose(this.ch, 'c-ch', { f: cArm, b: [-8, 4], look: [4, -2] }); stand(this.ch, t, C.left - 0.6, 760, FL, 1);
      const PL = P(1640, FL, ow, -1), pl = clampU(t, C.newc - 0.4, C.newc + 0.3) * (1 - clampU(t, C.load + 1.5, C.load + 2.1)), lArm = mix([8, 6], R.reach(PL, kx[1] + 40, ky + 40), pl);
      pose(this.l, 'c-l', { f: lArm, b: [-8, 4], look: [-4, -2] }); stand(this.l, t, C.left - 0.5, 1640, FL, -1);
      // the owner behind the table holds up a hand: not choosing yet, looks from one to the other
      const stopH = clampU(t, C.pick - 0.2, C.pick + 0.5), PO = P(1200, FL, ow, 1), oArm = mix([8, 6], [150, 20], stopH);
      pose(this.o, 'c-o', { f: oArm, b: [-8, 4], look: [4 * Math.sin(t * 1.7), 0] }); stand(this.o, t, C.left - 0.4, 1200, FL, 1);
      place(this.hold, t, C.pick + 0.1, mid(1260, FL - R.height('owner', ow) - 40 + bob(t, 4, 4)), 6); fadeAfter(this.hold, t, C.profit - 0.3, 0.2);
      place(this.qm, t, C.load + 0.4, mid(1330, FL - R.height('owner', ow) - 60 + bob(t, 7, 5)), 5);
      const cam = R.path(t, V ? [[0, 1200], [C.profit, 1000], [C.newc, 1400], [C.load + 1, 1200], [C.ep, 1200]] : [[0, 1200], [C.ep, 1200]]);
      R.cam(this.wd, V, cam.cx, cam.z);
      const fo = 1 - seg(t, out, out + 0.3); this.wd.style.opacity = fo.toFixed(2);
      endRender(this.host, t, V, C.ep - 0.1, C.see < 1 ? C.nm - 0.8 : C.see, C.nm);
    },
  };

  R.mount();
})();
