/* EP.4 Pareto 80/20, remake from the short script (batch A). Six scenes on the shared stage (clips/_shared/stage*.js):
   people walk, hand things over and look at what the narration names; numbers appear on objects (a bar board, strips, a chart).
   Numbers are the canon: 8 problems, 1,000 minutes in a month = 380 + 250 + 170 + 200 (five others), cumulative 38 / 63 / 80 %.
   Cues T('word') are scene-local seconds of a spoken word; digits are looked up the way the transcript writes them. */
(() => {
  const CF = window.CF, SD = CF.stage, KIT = CF.kit, K = CF.K, { clamp01, seg, eo, eio, lerp } = K;
  const { actor, prop, pin, show, head, hand, at, SC, C } = SD, { INK, CREAM, RED, YEL, GRN, BLU, PUR, ORG, TEAL, WOOD, GRY } = C, R = SD.R;
  const ST = ';stroke:' + INK + ';stroke-width:6';
  const MIN = [380, 250, 170, 70, 50, 40, 25, 15];           // eight problems (minutes in the month); the last five sum to 200
  const TOKCOL = [GRN, ORG, RED, '#8D97A5', '#A9B1BF', '#8D97A5', '#A9B1BF', '#8D97A5'];

  const tokens = (P, slotFn, o) => {
    const defs = [['tub', { color: GRN }], ['pan', { scale: 0.55 }], ['ticket', { x: true }], ['paper', { w: 50, h: 64, scale: 0.9 }], ['clock', { scale: 0.8, update: KIT.clockUpdate }], ['dirty', { scale: 0.9 }], ['box', { w: 30, h: 22 }], ['sign', { label: 'ป้าย', fs: 20 }]];
    defs.forEach(([type, op], i) => { P['tok' + i] = prop(type, Object.assign({ z: 2 }, op), slotFn(i)); });
  };
  const flatbook = (x, y, w) => '<path d="M' + (x - w / 2) + ' ' + (y + 8) + ' L' + (x - w / 2 + 34) + ' ' + (y - 26) + ' H' + (x + w / 2 - 34) + ' L' + (x + w / 2) + ' ' + (y + 8) + ' Z" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:6;stroke-linejoin:round"/><path d="M' + x + ' ' + (y - 26) + ' V' + (y + 8) + '" style="stroke:' + INK + ';stroke-width:4"/>';

  // =============================================================== 1 hook: eight problems on the table, one owner, three people, little money
  SD.defScene('hook', ({ L, V, T }) => {
    const c8 = T('8', 'แปด'), cTog = T('พร้อมกัน', 'พร้อม'), cWhere = T('เริ่มตรงไหน', 'ตรงไหน', 'เริ่ม');
    const owner = actor('owner', 1130, { face: -1 }), chef = actor('chef', 80), mgr = actor('manager', 190), srv = actor('server', 300);
    const P = {};
    P.cash = prop('cash', { z: 1 }, at(1030, 520));
    const slotX = [590, 640, 700, 750, 800, 860, 910, 960];
    tokens(P, (i) => at(slotX[i], 512));
    // carried loads
    P.tok0.init = hand('chef', 'L', 0, -6); P.tok1.init = hand('chef', 'R', -34, -6);
    P.tok2.init = hand('mgr', 'R', 0, -10); P.tok3.init = hand('mgr', 'L', 0, -16); P.tok4.init = { p: 'tok3', dx: 0, dy: -50 };
    P.tok5.init = hand('srv', 'R', 0, -8); P.tok6.init = hand('srv', 'L', 0, -12); P.tok7.init = { p: 'tok6', dx: 0, dy: -36 };
    chef.pose('R', 0, 'hold', 0.01).pose('L', 0, 'chest', 0.01); mgr.pose('R', 0, 'hold', 0.01).pose('L', 0, 'chest', 0.01); srv.pose('R', 0, 'hold', 0.01).pose('L', 0, 'chest', 0.01);
    KIT.go(srv, 0.0, 1.7, 885); KIT.go(mgr, 0.3, 2.0, 725); KIT.go(chef, 0.6, 2.3, 570);
    KIT.place(chef, 'L', P.tok0, 2.6, 3.0, at(slotX[0], 512)); KIT.place(chef, 'R', P.tok1, 3.2, 3.6, at(slotX[1], 512));
    KIT.place(mgr, 'R', P.tok2, 3.1, 3.5, at(slotX[2], 512)); KIT.place(mgr, 'L', P.tok3, 3.7, 4.1, at(slotX[3], 512)); P.tok4.go(4.3, 4.7, at(slotX[4], 512), 30);
    KIT.place(srv, 'R', P.tok5, 3.9, 4.3, at(slotX[5], 512)); KIT.place(srv, 'L', P.tok6, 4.5, 4.9, at(slotX[6], 512)); P.tok7.go(5.1, 5.5, at(slotX[7], 512), 30);
    mgr.pose('R', 4.2, 'give', 0.3).pose('R', 4.7, 'down', 0.3); srv.pose('R', 5.0, 'give', 0.3).pose('R', 5.5, 'down', 0.3);
    owner.gaze(0, '#cash').gaze(3.2, '@mgr').gaze(4.4, '#cash').gaze(5.6, '@srv').gaze(cWhere - 0.3, '@chef');
    [chef, mgr, srv].forEach((a) => a.gaze(5.8, '@owner'));
    owner.pose('LR', cWhere - 0.2, 'front', 0.4).expr(0, 'flat', 0).expr(cWhere - 0.4, 'worry', 1); [chef, mgr, srv].forEach((a) => a.expr(0, 'flat', 0));
    const N = { q: show(pin('?', head('owner', -52), { size: 70, fg: RED }), cWhere, undefined) };
    return {
      bg: SC.room() + SC.window(300, 230) + SC.window(1300, 230) + SC.plant(1420),
      fg: flatbook(775, 548, 470) + SC.counter(825, 580, 548),
      actors: { owner, chef, mgr, srv }, props: P, pins: N,
      focus: [{ t: 0, ids: ['srv'] }, { t: 2.0, ids: ['chef', 'mgr', 'srv'] }, { t: 5.4, ids: ['mgr', 'srv', 'owner'], pad: 200 }, { t: cWhere - 0.6, ids: ['srv', 'owner'], pad: 150 }],
      kpis: [],
    };
  });

  // =============================================================== 2 log: a month of lost minutes, strips sorted, the loud voice is not the data
  SD.defScene('log', ({ L, V, T }) => {
    const cMonth = T('เดือน'), cK = T('1000', 'หนึ่งพัน'), cSort = T('เรียง'), cMore = T('มากไปน้อย', 'มาก'), cLoud = T('ไม่เลือก', 'ไม่'), cLoud2 = T('บ่นดัง', 'ดัง');
    const mgr = actor('manager', 120), chefA = actor('chef', 330, { face: -1 }), cook = actor('chef', 700, { ph: 1 }), srv = actor('server', 940, { face: -1 }), owner = actor('owner', 1170), cash = actor('cashier', 1730, { face: -1 });
    const P = {};
    P.nb = prop('notebook', { scale: 0.42, z: 3 }, hand('mgr', 'L', 0, 12));
    P.pen = prop('pen', { z: 4, scale: 0.8 }, hand('mgr', 'R', -6, -8, -30));
    P.pan = prop('pan', { scale: 0.7, z: 1 }, at(660, 508));
    P.tix = prop('ticket', { scale: 0.8, z: 1 }, at(925, 520));
    P.dish = prop('plate', { z: 2 }, hand('srv', 'R', 0, 0)); P.dishx = prop('ticket', { x: true, scale: 0.75, z: 3 }, { p: 'dish', dx: 0, dy: -44 });
    P.c1 = prop('clock', { z: 4, update: KIT.clockUpdate, scale: 0.9 }, head('chefA', -120)); P.c2 = prop('clock', { z: 4, update: KIT.clockUpdate, scale: 0.9 }, head('cook', -130)); P.c3 = prop('clock', { z: 4, update: KIT.clockUpdate, scale: 0.9 }, head('srv', -100));
    P.emptytub = prop('tub', { z: 2 }, hand('chefA', 'R', 0, -4));
    // the board: three named problems and the other five as ONE group (no per-problem minutes were given for them)
    const order0 = [1, 3, 0, 2], x0 = 1230, rowY = (r) => 266 + r * 74, lens = [380, 250, 170, 200], cols4 = [GRN, ORG, RED, '#A9B1BF'];
    for (let i = 0; i < 4; i++) {
      const w = lens[i] * 0.78, r0 = order0.indexOf(i), g = i === 3;
      P['st' + i] = prop('custom', { svg: '<rect x="' + -w / 2 + '" y="-20" width="' + w + '" height="40" rx="9" style="fill:' + cols4[i] + ';stroke:' + INK + ';stroke-width:4' + (g ? ';stroke-dasharray:10 6' : '') + '"/>' + (g ? '<text x="' + (w / 2 + 12) + '" y="8" style="font-size:22px;font-weight:700;fill:' + INK + '">อีก 5 เรื่อง รวม 200</text>' : ''), z: 2 }, at(x0 + w / 2, rowY(r0)));
      const rs = g ? 3 : [0, 1, 2][i === 0 ? 0 : i === 1 ? 1 : 2];
      P['st' + i].go(cSort + 0.15 + i * 0.12, cSort + 0.75 + i * 0.12, at(x0 + w / 2, rowY(rs)), 18);
    }
    // manager visits the three waits and writes
    mgr.pose('L', 0, 'chest', 0.01);
    const wr = (t0, t1) => { mgr.pose('R', t0, 'writeNb', 0.3); for (let k = 0; t0 + 0.3 + k * 0.28 < t1; k++) mgr.pose('R', t0 + 0.3 + k * 0.28, k % 2 ? 'writeNb' : 'writeNb2', 0.14); mgr.pose('R', t1, 'down', 0.25); };
    KIT.go(mgr, 0.0, 0.5, 215); mgr.gaze(0, '@chefA').gaze(0.9, '#nb'); wr(0.9, 1.7); P.c1.vanish(1.7);
    KIT.go(mgr, 1.8, 2.6, 585); mgr.gaze(1.8, '@cook').gaze(2.9, '#nb'); wr(2.9, 3.6); P.c2.vanish(3.6);
    KIT.go(mgr, 3.7, 4.4, 825); mgr.gaze(3.7, '@srv').gaze(4.5, '#nb'); wr(4.5, 5.0); P.c3.vanish(5.0);
    KIT.go(mgr, 5.1, 5.8, 1060); mgr.gaze(5.1, [1400, 380, 'w']);
    chefA.gaze(0, [230, 480, 'w']).gaze(0.5, '@mgr').expr(0, 'flat', 1); cook.gaze(0, '#pan').gaze(2.6, '@mgr').expr(0, 'flat', 1); srv.gaze(0, '#tix').gaze(4.2, '@mgr').expr(0, 'worry', 1); mgr.expr(0, 'flat', 0); owner.expr(0, 'flat', 0);
    chefA.pose('LR', 0.3, 'hold', 0.4).pose('LR', 1.7, 'down', 0.3); cook.pose('R', 0.0, 'front', 0.01); srv.pose('R', 0, 'hold', 0.01);
    // the owner sorts the strips with his hand at the board
    owner.gaze(0, [1400, 380, 'w']).pose('R', cSort - 0.2, 'point', 0.4).pose('R', cMore + 0.8, 'down', 0.4);
    // the loud one
    cash.gaze(0, '@owner').expr(cLoud, 'open', 1); for (let k = 0; k < 7; k++) cash.pose('LR', cLoud + k * 0.28, k % 2 ? 'wave' : 'up', 0.14);
    cash.pose('LR', cLoud2 + 1.2, 'down', 0.3);
    const N = { loud: show(pin('!!!', head('cash', -105), { size: 66, bg: YEL, fg: RED }), cLoud, cLoud2 + 1.6) };
    return {
      bg: SC.room() + SC.window(120, 250) + SC.shelf(230) + SC.stove(700, 300, 3) + SC.counter(1120, 200) + SC.plant(1560) + SD.R(1200, 190, 440, 400, '#fff', ST) + SD.R(1190, 590, 460, 12, WOOD, ';stroke:' + INK + ';stroke-width:4'),
      actors: { mgr, chefA, cook, srv, owner, cash }, props: P, pins: N,
      focus: [{ t: 0, ids: ['mgr', 'chefA'], pad: 120 }, { t: 1.5, ids: ['mgr', 'cook'], pad: 120 }, { t: 3.3, ids: ['mgr', 'srv'], pad: 120 }, { t: 4.6, ids: ['owner', 'mgr', 1450], pad: 260 }, { t: cLoud - 0.3, ids: ['owner', 'cash', 1450], pad: 200 }],
      kpis: [{ text: '1,000 นาที', color: 'red', t: cK, row: 0, core: true }],
    };
  });

  // =============================================================== 3 bars: three waits are 800 of the 1,000 minutes
  SD.defScene('bars', ({ L, V, T }) => {
    const c1 = T('380', 'สามร้อยแปดสิบ'), c2 = T('250'), c3 = T('170'), cTot = T('รวม'), c800 = T('800'), cWait = T('รอเตา', 'รอ'), cWrong = T('ออเดอร์ผิด', 'ออ');
    const chef = actor('chef', 330, { face: -1 }), cook = actor('chef', 590, { ph: 1 }), srv = actor('server', 830, { face: -1 }), mgr = actor('manager', 1010);
    const P = {};
    P.s1 = prop('sign', { label: 'เตรียมของ', fs: 30, z: 2 }, at(250, 262)); P.s2 = prop('sign', { label: 'รอเตา', fs: 30, z: 2 }, at(590, 262)); P.s3 = prop('sign', { label: 'ออร์เดอร์ผิด', fs: 30, z: 2 }, at(830, 262));
    P.tub = prop('tub', { z: 2 }, hand('chef', 'R', 0, -4)); P.pan = prop('pan', { scale: 0.7, z: 1 }, at(550, 508));
    P.t1 = prop('ticket', { scale: 0.8, z: 1 }, at(560, 330)); P.t2 = prop('ticket', { scale: 0.8, z: 1 }, at(590, 335)); P.t3 = prop('ticket', { scale: 0.8, z: 1 }, at(620, 330));
    P.dish = prop('plate', { z: 2 }, hand('srv', 'R', 0, 0)); P.dx = prop('ticket', { x: true, scale: 0.75, z: 3 }, { p: 'dish', dx: 0, dy: -44 });
    P.k1 = prop('clock', { z: 4, update: KIT.clockUpdate, scale: 0.9 }, head('chef', -125)); P.k2 = prop('clock', { z: 4, update: KIT.clockUpdate, scale: 0.9 }, head('cook', -135)); P.k3 = prop('clock', { z: 4, update: KIT.clockUpdate, scale: 0.9 }, head('srv', -105));
    const bx = [1150, 1235, 1320, 1405], hts = [380, 250, 170, 200].map((v) => v * 0.9), base = 585, cols = [GRN, ORG, RED, '#A9B1BF'], labs = ['380', '250', '170', '200'], ct = [c1, c2, c3, cTot + 1.3];
    let svg = '<path d="M1105 ' + base + ' H1460" style="stroke:' + INK + ';stroke-width:6;stroke-linecap:round"/>';
    bx.forEach((x, i) => { svg += '<rect class="b' + i + '" x="' + (x - 30) + '" y="' + base + '" width="60" height="0" style="fill:' + cols[i] + ';stroke:' + INK + ';stroke-width:5"/><text class="v' + i + '" x="' + x + '" y="' + (base - hts[i] - 14) + '" style="font-size:38px;font-weight:700;fill:' + INK + ';text-anchor:middle;opacity:0">' + labs[i] + '</text>'; });
    svg += '<text class="o3" x="1430" y="' + (base + 38) + '" style="font-size:24px;font-weight:700;fill:#5A6270;text-anchor:middle;opacity:0">อีก 5 เรื่อง</text><text class="o3" x="1430" y="' + (base + 66) + '" style="font-size:24px;font-weight:700;fill:#5A6270;text-anchor:middle;opacity:0">รวม 200</text>';
    svg += '<g class="br" style="opacity:0"><path d="M1122 616 V630 H1353 V616" style="fill:none;stroke:' + RED + ';stroke-width:6;stroke-linecap:round;stroke-linejoin:round"/><text x="1238" y="676" style="font-size:44px;font-weight:700;fill:' + RED + ';text-anchor:middle">800 นาที</text></g>';
    P.bars = prop('custom', { svg, z: 1, update: (el, t) => {
      bx.forEach((x, i) => { const h = hts[i] * eo(seg(t, ct[i], ct[i] + 0.7)); const r = el.pi.querySelector('.b' + i); r.setAttribute('y', (base - h).toFixed(1)); r.setAttribute('height', h.toFixed(1)); el.pi.querySelector('.v' + i).style.opacity = seg(t, ct[i] + 0.45, ct[i] + 0.7).toFixed(2); });
      el.pi.querySelectorAll('.o3').forEach((o) => { o.style.opacity = seg(t, ct[3] + 0.3, ct[3] + 0.7).toFixed(2); }); el.pi.querySelector('.br').style.opacity = seg(t, c800 - 0.1, c800 + 0.3).toFixed(2);
    } }, at(0, 0));
    // the three waits, each acted out just before its number grows
    chef.gaze(0, [260, 470, 'w']).pose('LR', 0.2, 'front', 0.4).pose('LR', c1 + 1, 'down', 0.4); P.tub.go(0.2, 0.6, hand('chef', 'R', 0, -4));
    chef.gaze(0.9, [300, 480, 'w']).gaze(1.6, '@mgr');
    cook.gaze(0, '#pan').pose('R', 0.0, 'front', 0.01).pose('L', 0, 'chest', 0.01); cook.gaze(c2, '@mgr');
    srv.pose('R', 0, 'hold', 0.01).gaze(0, '#dish').gaze(c3 - 0.5, '@mgr');
    mgr.gaze(0, [1280, 380, 'w']).pose('R', c1 - 0.2, 'point', 0.4).pose('R', c1 + 0.9, 'down', 0.3).pose('R', c2 - 0.2, 'point', 0.4).pose('R', c2 + 0.9, 'down', 0.3).pose('R', c3 - 0.2, 'point', 0.4).pose('R', c3 + 0.9, 'down', 0.3);
    mgr.pose('R', c800 - 0.3, 'point', 0.4).pose('R', c800 + 1.0, 'down', 0.3);
    chef.expr(0, 'worry', 1); cook.expr(0, 'flat', 1); srv.expr(0, 'worry', 1); mgr.expr(0, 'flat', 0);
    P.k1.vanish(c1 + 1.6); P.k2.vanish(c2 + 1.6); P.k3.vanish(c3 + 1.6);
    return {
      bg: SC.room() + SC.window(120, 260) + SC.shelf(250) + SC.stove(590, 300, 3) + SC.counter(830, 190) + SD.R(1070, 215, 410, 375, '#fff', ST) + SD.R(1060, 590, 430, 12, WOOD, ';stroke:' + INK + ';stroke-width:4'),
      actors: { chef, cook, srv, mgr }, props: P, pins: {},
      focus: [{ t: 0, ids: ['chef'], pad: 120, minD: 1150 }, { t: c1 + 0.1, ids: ['mgr', 1480], pad: 200, minD: 1150 }, { t: c2 - 1.3, ids: ['cook'], pad: 120, minD: 1150 }, { t: c2 - 0.1, ids: ['mgr', 1480], pad: 200, minD: 1150 }, { t: c3 - 1.3, ids: ['srv'], pad: 120, minD: 1150 }, { t: c3 - 0.1, ids: ['mgr', 1480], pad: 200, minD: 1150 }],
      kpis: [{ text: '800 นาที', color: 'red', t: c800, row: 0, core: true }],
    };
  });

  // =============================================================== 4 idea: pick the few, move people, cumulative 38 -> 63 -> 80
  SD.defScene('idea', ({ L, V, T }) => {
    const cName = T('พาเรโต้', 'พาเร'), cFew = T('ไม่กี่เรื่อง', 'ไม่กี่'), c3of8 = T('3', 'สามใน'), c80 = T('80'), cPick = T('เลือกจุด', 'เลือก');
    const owner = actor('owner', 620, { face: -1 }), chef = actor('chef', 730, { face: -1 }), mgr = actor('manager', 840, { face: -1 }), srv = actor('server', 950, { face: -1 });
    const P = {}, slotX = [80, 142, 204, 266, 328, 390, 452, 514];
    tokens(P, (i) => at(slotX[i], 512));
    P.tok0.scale = 1.15; P.tok1.scale = 0.66; P.tok2.scale = 1.15;
    P.eq0 = prop('tub', { z: 3 }, hand('chef', 'R', 0, -4)); P.eq1 = prop('pan', { scale: 0.7, z: 3 }, hand('mgr', 'R', -40, -4)); P.eq2 = prop('ticket', { z: 3 }, hand('srv', 'R', 0, -8));
    // the owner picks the three: they glow (lift), the other five fade
    [3, 4, 5, 6, 7].forEach((i) => P['tok' + i].vis.to(cFew, cFew + 0.5, 0.25, eio));
    [0, 1, 2].forEach((i) => { P['tok' + i].go(cFew + 0.2 + i * 0.25, cFew + 0.6 + i * 0.25, at(slotX[i], 470), 10); P['tok' + i].vis.to(c3of8 + 0.8 + i * 0.1, c3of8 + 1.1 + i * 0.1, 0.0, eio); });
    owner.gaze(0, '#book').pose('R', cFew - 0.1, 'point', 0.4).pose('R', c3of8 + 1.2, 'down', 0.4).turn(cFew + 0.5, -1, 0.1);
    owner.gaze(cName + 2.2, '@chef');
    // three people walk their gear to the three stations
    const sx = [1260, 1470, 1680];
    const walkAt = [c3of8 - 0.1, c3of8 - 0.5, c3of8 - 0.9];
    [[chef, 0], [mgr, 1], [srv, 2]].forEach(([a, i]) => { a.pose('R', 0, 'hold', 0.01); KIT.go(a, walkAt[i], walkAt[i] + 1.7, sx[i], 1); a.gaze(walkAt[i], [sx[i] + 120, 470, 'w']); });
    // chart board: bars faint, cumulative line 38 -> 63 -> 80
    const cx = [1860, 1980, 2100], cy = [600 - 38 * 4, 600 - 63 * 4, 600 - 80 * 4], bh = [380, 250, 170].map((v) => v * 0.4);
    let svg = '<path d="M1810 600 H2160" style="stroke:' + INK + ';stroke-width:6;stroke-linecap:round"/><path d="M1810 ' + cy[2] + ' H2160" style="stroke:' + RED + ';stroke-width:4;stroke-dasharray:14 10"/><text x="2158" y="' + (cy[2] - 10) + '" style="font-size:26px;font-weight:700;fill:' + RED + ';text-anchor:end">80%</text>';
    cx.forEach((x, i) => { svg += '<rect x="' + (x - 28) + '" y="' + (600 - bh[i]) + '" width="56" height="' + bh[i] + '" style="fill:' + [GRN, ORG, RED][i] + ';opacity:.45;stroke:' + INK + ';stroke-width:3"/>'; });
    svg += '<path class="ln" pathLength="100" d="M' + cx[0] + ' ' + cy[0] + ' L' + cx[1] + ' ' + cy[1] + ' L' + cx[2] + ' ' + cy[2] + '" style="fill:none;stroke:' + INK + ';stroke-width:7;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:100 100;stroke-dashoffset:100"/>';
    cx.forEach((x, i) => { svg += '<g class="pt' + i + '" style="opacity:0"><circle cx="' + x + '" cy="' + cy[i] + '" r="13" style="fill:' + YEL + ';stroke:' + INK + ';stroke-width:5"/><text x="' + x + '" y="' + (cy[i] - 24) + '" style="font-size:34px;font-weight:700;fill:' + INK + ';text-anchor:middle">' + ['38%', '63%', '80%'][i] + '</text></g>'; });
    const tl = [c80 - 1.0, c80 - 0.6, c80 - 0.2];
    P.chart = prop('custom', { svg, z: 1, update: (el, t) => { el.pi.querySelector('.ln').style.strokeDashoffset = (100 * (1 - eo(seg(t, tl[0], tl[2] + 0.4)))).toFixed(1); [0, 1, 2].forEach((i) => { el.pi.querySelector('.pt' + i).style.opacity = seg(t, tl[i], tl[i] + 0.3).toFixed(2); }); } }, at(0, 0));
    const N = { eight: show(pin('3 ใน 8', at(slotX[3] + 60, 400), { size: 56, bg: YEL }), c3of8 - 0.5, c3of8 + 1.2) };
    return {
      bg: SC.room() + SC.window(120, 240) + SC.shelf(1260) + SC.stove(1470, 220, 2) + SC.counter(1690, 170) + SD.R(1790, 190, 390, 430, '#fff', ST) +
        '<g transform="translate(1260 360)"><rect x="-70" y="-26" width="140" height="42" rx="10" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:5"/><text y="6" style="font-size:28px;font-weight:700;fill:' + INK + ';text-anchor:middle">เตรียมของ</text></g><g transform="translate(1470 360)"><rect x="-50" y="-26" width="100" height="42" rx="10" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:5"/><text y="6" style="font-size:28px;font-weight:700;fill:' + INK + ';text-anchor:middle">เตา</text></g><g transform="translate(1680 360)"><rect x="-86" y="-26" width="172" height="42" rx="10" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:5"/><text y="6" style="font-size:28px;font-weight:700;fill:' + INK + ';text-anchor:middle">ตรวจออร์เดอร์</text></g>',
      fg: flatbook(300, 548, 560) + SC.counter(300, 590, 548),
      actors: { owner, chef, mgr, srv }, props: P, pins: N,
      focus: [{ t: 0, ids: ['owner', 'chef', 300] }, { t: c3of8 - 1.0, ids: ['owner', 'chef', 'mgr', 'srv'], pad: 200 }, { t: c3of8 + 0.2, ids: ['srv', 'mgr'], pad: 180, tr: 1.3 }, { t: c80 - 0.9, ids: [1700, 2190], pad: 160, tr: 1.2 }],
      kpis: [{ text: 'Pareto 80/20', t: cName, row: 0, size: V ? 76 : 84, core: true }, { text: '80%', color: 'red', t: c80, row: 1, size: V ? 100 : 110, core: true }],
    };
  });

  // =============================================================== 5 try: fix the cause, re-measure, 80/20 is not a rule, safety first
  SD.defScene('try', ({ L, V, T }) => {
    const cTry = T('ทดลองแก้', 'ทดลอง'), cTime = T('เก็บเวลาใหม่', 'เวลาใหม่'), cDrop = T('ลดจริง', 'จริงไหม'), c8020 = T('80', 'แปดสิบ'), cRule = T('ไม่ใช่สูตร', 'สูตร'), cSafe = T('ความปลอดภัย', 'ปลอดภัย'), cRare = T('ไม่บ่อย', 'แม้เกิด');
    const owner = actor('owner', 380), mgr = actor('manager', 620), chef = actor('chef', 790, { face: 1 }), srv = actor('server', 1500, { face: -1 }), helper = actor('server', 1860, { face: -1, ph: 2 });
    const P = {};
    P.tub = prop('tub', { z: 3, scale: 1.1 }, at(1160, 548)); P.shelfTub = prop('tub', { z: 1 }, at(1120, 548)); P.pan = prop('pan', { scale: 0.7, z: 1 }, at(790, 508));
    P.tix = prop('ticket', { z: 3 }, hand('mgr', 'R', 0, -10)); P.stoveT = prop('ticket', { scale: 0.8, z: 2 }, at(740, 500));
    P.nb = prop('notebook', { scale: 0.42, z: 3 }, hand('owner', 'L', 0, 12)); P.pen = prop('pen', { scale: 0.8, z: 4 }, hand('owner', 'R', -6, -8, -30));
    P.ok = prop('check', { z: 4, hidden: true, scale: 0.8 }, at(690, 400));
    P.rule = prop('sign', { label: '80/20', fs: 40, fill: YEL, z: 3, hidden: true }, hand('owner', 'R', 0, -40));
    P.cord = prop('custom', { z: 1, svg: '<rect x="-34" y="-30" width="68" height="60" rx="8" style="fill:#8D97A5;stroke:' + INK + ';stroke-width:6"/><path d="M0 -30 V-60 M-14 -30 L-22 -56 M14 -30 L22 -56" style="stroke:' + INK + ';stroke-width:6;stroke-linecap:round"/>' }, at(1640, 512));
    P.spark = prop('spark', { z: 4, update: KIT.flick }, at(1610, 470)); P.spark.vanish(cSafe + 1.5);
    P.noUse = prop('sign', { label: 'ห้ามใช้', fs: 30, fill: RED, color: '#fff', z: 5, hidden: true }, at(1640, 430));
    // the chef fetches the prep tub from the shelf with both hands and puts it next to the stove (he picks it up, he carries it, he sets it down)
    chef.pose('LR', 0, 'down', 0.01); KIT.go(chef, 0.1, 1.2, 1060, 1); chef.gaze(0.1, '#tub');
    chef.pose('LR', 1.2, 'give', 0.3); P.tub.go(1.5, 1.8, hand('chef', 'R', -34, -4), 10); chef.pose('LR', 1.8, 'hold', 0.3);
    KIT.go(chef, 2.0, 3.1, 800, -1); chef.gaze(2.0, [880, 520, 'w']);
    chef.pose('LR', 3.1, 'give', 0.3); P.tub.go(3.4, 3.8, at(900, 520), 22); chef.pose('LR', 3.8, 'down', 0.3); chef.gaze(3.9, '#pan').expr(3.9, 'smile', 1);
    chef.expr(0, 'flat', 0); mgr.expr(0, 'flat', 1); owner.expr(0, 'flat', 0);
    // the manager checks the ticket before the dish is cooked
    mgr.pose('R', 0, 'hold', 0.01).gaze(0, '#tix'); mgr.pose('R', 2.5, 'front', 0.3); mgr.gaze(2.5, '#stoveT'); P.tix.go(2.5, 2.9, at(740, 470), 14); P.ok.appear(3.0); P.ok.vanish(4.4); mgr.pose('R', 3.0, 'down', 0.3); mgr.expr(3.2, 'smile', 0);
    // the owner records the new times: pen in his own hand, tip on the page, eyes on the page
    owner.pose('L', 0, 'chest', 0.01).gaze(0, '#nb');
    owner.pose('R', cTime, 'writeNb', 0.3); for (let k = 0; cTime + 0.3 + k * 0.28 < cDrop + 0.6; k++) owner.pose('R', cTime + 0.3 + k * 0.28, k % 2 ? 'writeNb' : 'writeNb2', 0.14); owner.pose('R', cDrop + 0.6, 'down', 0.3);
    P.pen.vanish(c8020 - 0.3, 0.2);
    // 80/20 is not a rule: he sets the sign down and spreads his hands
    P.rule.appear(c8020 - 0.1); P.rule.go(c8020 + 0.5, c8020 + 1.0, at(450, 520), 20); owner.pose('R', c8020 - 0.2, 'front', 0.3).pose('LR', cRule - 0.2, 'front', 0.4).pose('LR', cRule + 1.2, 'down', 0.4);
    owner.gaze(c8020 + 0.3, '#rule').expr(cRule, 'flat', 1);
    // the unsafe item: spotted, unplugged, marked, ahead of any queue
    srv.gaze(0, [1100, 480, 'w']).gaze(cSafe - 0.6, '#cord'); KIT.go(srv, cSafe - 0.3, cSafe + 0.7, 1720);
    srv.pose('R', cSafe + 0.8, 'give', 0.25); P.noUse.appear(cSafe + 1.2); srv.expr(cSafe - 0.6, 'open', 1); srv.pose('R', cSafe + 1.6, 'down', 0.3);
    helper.gaze(0, '@srv').expr(cSafe - 0.4, 'worry', 1);
    const N = { warn: show(pin('!', at(1640, 380), { size: 62, bg: YEL, fg: RED }), cSafe - 0.7, cSafe + 1.2) };
    return {
      bg: SC.room() + SC.window(150, 260) + SC.shelf(1150) + SC.stove(820, 300, 3) + SC.counter(1060, 150, 548) + SC.rail(700, 400) + SC.counter(1640, 140),
      actors: { owner, mgr, chef, srv, helper }, props: P, pins: N,
      focus: [{ t: 0, ids: ['chef', 1160], pad: 160 }, { t: 1.9, ids: ['mgr', 'chef', 900], pad: 140 }, { t: cTime + 0.3, ids: ['owner', 'mgr'], pad: 180 }, { t: c8020 - 0.4, ids: ['owner', 'mgr'], pad: 200 }, { t: cSafe - 1.2, ids: ['srv', 'helper', 1100], pad: 200, tr: 1.3 }, { t: cSafe + 0.6, ids: ['srv', 'helper'], pad: 120 }],
      kpis: [],
    };
  });

  // =============================================================== 6 close: notebook closed, the ticket rides to the stove, plates pile up, more servers?
  SD.defScene('close', ({ L, V, T }) => {
    const cPick = T('เลือกก่อน', 'เลือก'), cProve = T('พิสูจน์'), cStove = T('หน้าเตา'), cMore = T('เพิ่มคน'), cAsk = T('เร็วขึ้นไหม', 'ไหม'), cNext = T('ตอนหน้า'), cName = T('เข็มทิศ', 'เข็ม');
    const owner = actor('owner', 380), cook = actor('chef', 1510, { ph: 1 }), s1 = actor('server', 1900, { face: -1 }), s2 = actor('server', 2020, { face: -1, ph: 2 }), n1 = actor('server', 2400, { face: -1 }), n2 = actor('server', 2520, { face: -1 });
    const P = {};
    P.nbo = prop('notebook', { scale: 0.5, z: 1 }, at(330, 520));
    P.nbc = prop('notebookClosed', { scale: 0.5, z: 2, hidden: true }, hand('owner', 'R', 20, -4));
    P.tk = prop('ticket', { z: 4, hidden: true }, at(520, 480));
    for (let i = 0; i < 4; i++) P['rt' + i] = prop('ticket', { scale: 0.8, z: 1 }, at(1330 + i * 40, 330));
    P.pan = prop('pan', { scale: 0.7, z: 3 }, hand('cook', 'R', -30, 2));
    const pl = [];
    for (let i = 0; i < 6; i++) pl.push(prop('plate', { z: 2, hidden: true }, at(1705, 500 - i * 12)));
    pl.forEach((p, i) => { P['pl' + i] = p; });
    // owner closes the book and sends the ticket to the stove
    owner.gaze(0, '#nbo'); for (let k = 0; k < 6; k++) owner.pose('R', 0.2 + k * 0.45, k % 2 ? 'low' : 'write', 0.2);
    owner.gaze(1.4, [700, 380, 'w']).gaze(2.2, '#nbo').gaze(3.0, [700, 380, 'w']);
    owner.pose('R', cPick - 0.3, 'give', 0.3); P.nbo.vanish(cPick + 0.1, 0.2); P.nbc.appear(cPick + 0.1); P.nbc.go(cPick + 0.1, cPick + 0.5, hand('owner', 'R', 20, -4)); owner.pose('R', cPick + 0.5, 'chest', 0.3);
    owner.turn(cProve, 1, 0.3).gaze(cProve, [900, 420, 'w']); owner.pose('L', cProve + 0.4, 'point', 0.4);
    P.tk.appear(cProve + 0.2); P.tk.go(cProve + 0.2, cProve + 1.2, at(900, 330), 120); P.tk.go(cProve + 1.3, cStove + 0.4, at(1520, 330), 0); P.tk.go(cStove + 0.5, cStove + 1.0, at(1600, 380), 20);
    // cook plates the dishes; they pile up at the pass
    cook.gaze(0, '#pan').pose('L', 0, 'chest', 0.01);
    for (let i = 0; i < 6; i++) { const t0 = cStove + 0.3 + i * 0.42; pl[i].appear(t0); pl[i].set(t0, at(1580, 500)); pl[i].go(t0 + 0.05, t0 + 0.4, at(1705, 500 - i * 12), 30); }
    s1.gaze(0, '#pl0').pose('R', 0, 'front', 0.01); s2.gaze(0, '#pl0').gaze(cMore, '@n1');
    KIT.go(n1, cMore, cMore + 2.0, 2130, -1); KIT.go(n2, cMore + 0.3, cMore + 2.3, 2250, -1);
    n1.gaze(cMore, '#pl3'); n2.gaze(cMore, '#pl3');
    const N = { q: show(pin('?', at(1700, 400), { size: 80, fg: RED }), cAsk - 0.4, undefined), q0: show(pin('?', head('owner', -52), { size: 64, fg: RED }), 1.0, cPick - 0.1) };
    return {
      bg: SC.room() + SC.window(150, 250) + SC.window(1000, 250) + SC.rail(1250, 480) + SC.stove(1500, 300, 3) + SC.pass(1705) + SC.window(2300, 250),
      fg: SC.counter(380, 330, 560),
      actors: { owner, cook, s1, s2, n1, n2 }, props: P, pins: N,
      focus: [{ t: 0, ids: ['owner'], pad: 220 }, { t: cProve + 0.1, ids: ['#tk'], min: 520, tr: 0.6 }, { t: cStove - 0.4, ids: ['cook', 1705], pad: 220, tr: 0.8 }, { t: cMore - 0.3, ids: ['s1', 'n1', 1705], pad: 140, tr: 1.0 }],
      kpis: [],
      end: { stamp: 'Pareto', next: { big: 'Theory of<br>Constraints ▶', sub: 'เพิ่มคนแล้วเร็วขึ้นไหม?', icon: '<svg width="' + (V ? 210 : 190) + '" height="' + (V ? 210 : 190) + '" viewBox="0 0 200 200" style="flex:none"><rect x="6" y="70" width="52" height="60" rx="10" style="fill:#fff;stroke:#1D2430;stroke-width:7"/><rect x="74" y="70" width="52" height="60" rx="10" style="fill:#F7C6BD;stroke:#E5402F;stroke-width:9"/><rect x="142" y="70" width="52" height="60" rx="10" style="fill:#fff;stroke:#1D2430;stroke-width:7"/><path d="M58 100 H74 M126 100 H142" style="stroke:#1D2430;stroke-width:7"/></svg>' }, origin: 'Economics &amp; Quality Management · Vilfredo Pareto, Joseph Juran', tNext: cNext, tName: cName },
    };
  });
})();
