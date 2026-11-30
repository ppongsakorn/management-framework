/* EP.8 RACI, remake from the short script (batch A). Same stage as EP.4/6/7 (clips/_shared/stage*.js).
   Story: Saturday, full house, no ingredients (the kitchen thought purchasing ordered, purchasing thought the kitchen did) ->
   the purchase path on a board, badges R / A / C / I placed beside the people who hold them -> an order acted out (R phones, A checks the
   delivery) -> consult before ordering, inform the owner after -> another work sheet gets its missing A -> new and experienced people
   need different help (next: Skill/Will). Letters are objects here (badges); no new numbers. */
(() => {
  const CF = window.CF, SD = CF.stage, KIT = CF.kit, K = CF.K, { clamp01, seg, eo, eio, lerp } = K;
  const { actor, prop, pin, show, head, hand, at, SC, C } = SD, { INK, CREAM, RED, YEL, GRN, BLU, PUR, ORG, TEAL, WOOD, GRY } = C, R = SD.R;
  const ST = ';stroke:' + INK + ';stroke-width:6';
  const BC = { R: '#8EB8E8', A: '#F4A79B', C: '#FFE680', I: '#A9DDB8' };
  const badge = (l) => '<circle r="24" style="fill:' + BC[l] + ';stroke:' + INK + ';stroke-width:5"/><text y="10" style="font-size:30px;font-weight:700;fill:' + INK + ';text-anchor:middle">' + l + '</text>';
  const truck = () => '<rect x="-120" y="-78" width="170" height="104" rx="8" style="fill:#fff;stroke:' + INK + ';stroke-width:6"/><path d="M50 -50 H100 L124 -14 V26 H50 Z" style="fill:' + BLU + ';stroke:' + INK + ';stroke-width:6;stroke-linejoin:round"/><rect x="66" y="-38" width="30" height="22" style="fill:#D4E6F7;stroke:' + INK + ';stroke-width:4"/><circle cx="-70" cy="30" r="20" style="fill:' + INK + '"/><circle cx="80" cy="30" r="20" style="fill:' + INK + '"/><circle cx="-70" cy="30" r="8" style="fill:#fff"/><circle cx="80" cy="30" r="8" style="fill:#fff"/>';
  const personTok = (col) => '<circle cy="-14" r="13" style="fill:' + INK + '"/><path d="M-20 22 Q-20 0 0 0 Q20 0 20 22 Z" style="fill:' + col + ';stroke:' + INK + ';stroke-width:4"/>';
  const thought = (inner) => '<ellipse rx="52" ry="38" style="fill:#fff;stroke:' + INK + ';stroke-width:5"/><circle cx="-34" cy="46" r="8" style="fill:#fff;stroke:' + INK + ';stroke-width:4"/><circle cx="-46" cy="62" r="5" style="fill:#fff;stroke:' + INK + ';stroke-width:3"/>' + inner;
  const phoneIcon = '<rect x="-12" y="-24" width="24" height="42" rx="5" style="fill:' + INK + '"/><rect x="-8" y="-19" width="16" height="30" rx="2" style="fill:#CFE6FF"/>';
  const tick = '<path d="M14 -2 l8 10 l15 -20" style="fill:none;stroke:' + GRN + ';stroke-width:7;stroke-linecap:round;stroke-linejoin:round"/>';

  // =============================================================== 1 hook: full house, empty fridge, each side thought the other ordered
  SD.defScene('hook', ({ L, V, T }) => {
    const cSat = T('วันเสาร์'), cFull = T('เต็มร้าน'), cNo = T('ยังไม่มา', 'ไม่มา'), cK = T('ครัวนึกว่า', 'ครัว'), cB = T('จัดซื้อนึกว่า', 'ครัวสั่ง'), cAuth = T('มีอำนาจ'), cWho = T('ใครต้อง', 'รับผิดชอบ');
    const chef = actor('chef', 330), buyer = actor('buyer', 890, { face: -1 }), owner = actor('owner', 1040, { face: -1 });
    const P = {};
    P.list = prop('paper', { w: 66, h: 84, label: ['รายการ', 'สั่งของ'], fs: 16, z: 3 }, hand('chef', 'R', 0, -26));
    P.phone = prop('phone', { z: 3 }, hand('buyer', 'R', 0, -20));
    P.sat = prop('sign', { label: 'เสาร์', fs: 36, fill: YEL, z: 2 }, at(780, 300));
    P.thK = prop('custom', { svg: thought(phoneIcon + tick), z: 5, hidden: true }, head('chef', -150));
    P.thC = prop('custom', { svg: thought('<path d="M-22 12 H22 M-18 12 Q-16 -14 0 -14 Q16 -14 18 12" style="fill:none;stroke:' + INK + ';stroke-width:6;stroke-linecap:round"/>' + tick), z: 5, hidden: true }, head('buyer', -140));
    P.thK.appear(cK + 0.6); P.thK.vanish(cWho - 0.3); P.thC.appear(cB + 0.2); P.thC.vanish(cWho - 0.3);
    P.none = prop('sign', { label: 'ไม่มีคำสั่งซื้อ', fs: 22, fill: '#F7C6BD', z: 5, hidden: true }, head('buyer', -190)); P.none.appear(cB + 0.9); P.none.vanish(cWho - 0.3);
    // customers arrive table by table
    [[1260, 0], [1460, 1]].forEach(([x, i]) => { P['g' + i] = prop('custom', { z: 1, hidden: true, svg: SC.guests(0, 0, 2) }, at(x - 34, 554)); P['g' + i].appear(cFull - 0.4 + i * 0.5); });
    P.g2 = prop('custom', { z: 1, hidden: true, svg: SC.guests(0, 0, 2) }, at(1660 - 34, 554)); P.g2.appear(cFull + 0.6);
    // chef opens the fridge: empty
    chef.pose('R', 0, 'hold', 0.01).gaze(0, [200, 480, 'w']); chef.pose('L', cNo - 0.3, 'front', 0.3).pose('L', cNo + 1.4, 'down', 0.3); chef.gaze(cNo, '#list').gaze(cK + 0.4, '@buyer');
    chef.pose('R', cK, 'point', 0.3).pose('R', cB, 'hold', 0.3);
    buyer.pose('R', 0, 'ear', 0.01).gaze(0, '@chef'); buyer.pose('R', cB, 'hold', 0.3).gaze(cB, '@chef').gaze(cB + 0.9, '#phone');
    owner.gaze(0, [1400, 480, 'w']).gaze(cNo, '@chef').gaze(cAuth, '@buyer').pose('LR', cWho, 'front', 0.4);
    chef.expr(0, 'flat', 0).expr(cNo, 'worry', 1); buyer.expr(0, 'smile', 0).expr(cB + 0.8, 'worry', 1); owner.expr(0, 'smile', 0).expr(cNo, 'worry', 1);
    const N = { q: show(pin('?', head('owner', -52), { size: 64, fg: RED }), cWho) };
    return {
      bg: SC.room() + SC.window(520, 230) + SC.fridge(190, true) + SC.cust(1260) + SC.cust(1460) + SC.cust(1660) + SC.plant(1060),
      fg: SC.counter(890, 220, 560),
      actors: { chef, buyer, owner }, props: P, pins: N,
      focus: [{ t: 0, ids: [1260, 1660], pad: 160 }, { t: cNo - 0.3, ids: ['chef'], pad: 240 }, { t: cK - 0.2, ids: ['chef', 'buyer'], pad: 160 }, { t: cB + 0.4, ids: ['buyer', 'owner'], pad: 200 }, { t: cWho - 0.3, ids: ['buyer', 'owner'], pad: 140 }],
      kpis: [],
    };
  });

  // =============================================================== 2 idea: the purchase path on a board, R / A / C / I badges on the people who hold them
  SD.defScene('idea', ({ L, V, T }) => {
    const cName = T('ราซี', 'ราศี'), cRole = T('บทบาท'), cR = T('อาร์', 'อา'), cA = T('เอคือ', 'เอ'), cCc = T('ซีคือ', 'ซี'), cI = T('ไอคือ', 'ไอ');
    const owner = actor('owner', 380), buyer = actor('buyer', 560, { face: -1 }), chef = actor('chef', 790, { face: -1 }), mgr = actor('manager', 1000, { face: -1 }), fin = actor('finance', 1170, { face: -1 });
    const P = {}, steps = ['ตรวจรายการ', 'ติดต่อผู้ขาย', 'ส่งคำสั่ง', 'ของมาส่ง', 'ตรวจรับ'], sx = [560, 740, 920, 1100, 1280], by = 270;
    let svg = '<rect x="470" y="160" width="900" height="210" rx="12" style="fill:#fff;stroke:' + INK + ';stroke-width:6"/>';
    steps.forEach((s, i) => { svg += '<rect x="' + (sx[i] - 70) + '" y="' + (by - 36) + '" width="140" height="72" rx="10" style="fill:' + (i === 4 ? '#fff' : CREAM) + ';stroke:' + (i === 4 ? RED : INK) + ';stroke-width:' + (i === 4 ? 5 : 4) + ';' + (i === 4 ? 'stroke-dasharray:12 8' : '') + '"/><text x="' + sx[i] + '" y="' + (by + 8) + '" style="font-size:22px;font-weight:700;fill:' + INK + ';text-anchor:middle">' + s + '</text>'; if (i < 4) svg += '<path d="M' + (sx[i] + 72) + ' ' + by + ' H' + (sx[i + 1] - 74) + ' M' + (sx[i + 1] - 86) + ' ' + (by - 8) + ' L' + (sx[i + 1] - 74) + ' ' + by + ' L' + (sx[i + 1] - 86) + ' ' + (by + 8) + '" style="fill:none;stroke:' + INK + ';stroke-width:5;stroke-linecap:round;stroke-linejoin:round"/>'; });
    svg += '<path class="gap" d="M1280 ' + (by + 52) + ' V' + (by + 68) + '" style="stroke:' + RED + ';stroke-width:6"/>';
    P.board = prop('custom', { svg, z: 0 }, at(0, 0));
    P.gap = prop('custom', { z: 3, hidden: true, svg: '<path d="M-10 -14 Q-10 -26 0 -26 Q10 -26 10 -14 Q10 -6 0 -2 V6 M0 16 V18" style="fill:none;stroke:' + RED + ';stroke-width:8;stroke-linecap:round"/>', scale: 1.4 }, at(1280, 330)); P.gap.appear(1.6);
    P.name = prop('sign', { label: 'RACI', fs: 30, fill: YEL, z: 4, hidden: true }, at(940, 200)); P.name.appear(cName);
    // badges (R on two steps, A on the last, C on the order step, I at the end), flying from the owner's hand with person tokens beneath
    const spec = [['R', 560, buyer, 'buyer', GRN], ['R', 740, buyer, 'buyer', GRN], ['R', 920, buyer, 'buyer', GRN]];
    [['R', 560, cR, GRN], ['R', 740, cR + 0.35, GRN], ['R', 920, cR + 0.7, GRN]].forEach(([l, x, t, col], i) => { P['b' + i] = prop('custom', { svg: badge(l), z: 4, hidden: true }, at(x, by + 70)); P['b' + i].appear(t); P['b' + i].set(t, hand('owner', 'R', 0, -10)); P['b' + i].go(t + 0.05, t + 0.5, at(x, by + 70), 40); P['tk' + i] = prop('custom', { svg: personTok(GRN), z: 3, hidden: true, scale: 0.8 }, at(x, by + 118)); P['tk' + i].appear(t + 0.4); });
    P.bA = prop('custom', { svg: badge('A'), z: 4, hidden: true }, at(1280, by + 70)); P.bA.appear(cA); P.bA.set(cA, hand('owner', 'R', 0, -10)); P.bA.go(cA + 0.05, cA + 0.55, at(1280, by + 70), 40); P.tA = prop('custom', { svg: personTok('#fff'), z: 3, hidden: true, scale: 0.8 }, at(1280, by + 118)); P.tA.appear(cA + 0.45);
    [['C', 740, cCc, '#FFB366'], ['C', 740, cCc + 0.35, ORG]].forEach(([l, x, t, col], i) => { P['bC' + i] = prop('custom', { svg: badge(l), z: 4, hidden: true }, at(x - 44 + i * 88, by - 70)); P['bC' + i].appear(t); P['bC' + i].set(t, hand('owner', 'R', 0, -10)); P['bC' + i].go(t + 0.05, t + 0.5, at(x - 44 + i * 88, by - 70), 40); });
    P.bI = prop('custom', { svg: badge('I'), z: 4, hidden: true }, at(1100, by - 70)); P.bI.appear(cI); P.bI.set(cI, hand('owner', 'R', 0, -10)); P.bI.go(cI + 0.05, cI + 0.55, at(1100, by - 70), 40);
    // the team traces the path, then the owner hands out the letters
    buyer.gaze(0, [sx[0], by, 'w']).gaze(1.0, [sx[2], by, 'w']).gaze(1.7, [1280, by, 'w']); chef.gaze(1.7, [1280, by, 'w']); mgr.gaze(1.7, [1280, by, 'w']); fin.gaze(1.7, [1280, by, 'w']); owner.gaze(0, [sx[2], by, 'w']);
    buyer.pose('R', 0.2, 'point', 0.3).pose('R', 1.6, 'down', 0.3);
    [[cR, 'R'], [cA, 'A'], [cCc, 'C'], [cI, 'I']].forEach(([t]) => { owner.pose('R', t - 0.3, 'high', 0.3).pose('R', t + 0.5, 'down', 0.3); });
    const N = { q: show(pin('?', head('chef', -105), { size: 58, fg: RED }), 1.9, cName) };
    return {
      bg: SC.room() + SC.window(380, 190) + SC.plant(1330),
      actors: { owner, buyer, chef, mgr, fin }, props: P, pins: N,
      focus: [{ t: 0, ids: [560, 920], pad: 220 }, { t: cA - 0.6, ids: [920, 1280], pad: 220 }, { t: cCc - 0.6, ids: [740, 1100], pad: 220 }, { t: cI - 0.6, ids: [1100, 1280, 'owner'], pad: 120, minD: 1100 }],
      kpis: [{ text: 'RACI', t: cName, row: 0, size: V ? 56 : 64, color: 'mute', core: true }, { text: 'R', t: cR, row: 1, x: 0, size: V ? 100 : 110, css: 'color:#3F78C0', core: true }, { text: 'A', t: cA, row: 1, x: V ? 140 : 150, size: V ? 100 : 110, css: 'color:#D9503C', core: true }, { text: 'C', t: cCc, row: 1, x: V ? 280 : 300, size: V ? 100 : 110, css: 'color:#C79300', core: true }, { text: 'I', t: cI, row: 1, x: V ? 420 : 450, size: V ? 100 : 110, css: 'color:#2B7A4B', core: true }],
    };
  });

  // =============================================================== 3 order: R phones and sends, A checks the delivery, several can do, one is accountable
  SD.defScene('order', ({ L, V, T }) => {
    const cR = T('จัดซื้อเป็น', 'จัดซื้อ'), cCall = T('ติดต่อผู้ขาย', 'ติดต่อ'), cA = T('หัวหน้าครัวเป็น', 'เป็นเอ'), cCheck = T('ครบและทัน', 'ดูให้'), cMany = T('หลายคน'), cOne = T('คนเดียว', 'ควรชัด');
    const buyer = actor('buyer', 320), chef = actor('chef', 760, { ph: 1 }), srv = actor('server', 930, { face: -1, ph: 2 }), wash = actor('wash', 1060, { face: -1 });
    const P = {};
    P.list = prop('paper', { w: 66, h: 84, label: ['รายการ', 'สั่งของ'], fs: 16, z: 3 }, at(260, 520)); P.phone = prop('phone', { z: 3 }, at(330, 515));
    P.truck = prop('custom', { svg: truck(), z: 1, scale: 1.0 }, at(1700, 590));
    const bx = [0, 1, 2].map((i) => prop('box', { w: 30, h: 22, z: 3, hidden: true }, at(1380 + i * 40, 560))); bx.forEach((b, i) => { P['bx' + i] = b; });
    [0, 1, 2].forEach((i) => { P['ck' + i] = prop('check', { z: 5, scale: 0.5, hidden: true }, at(880 + i * 36, 505)); });
    P.clk = prop('clock', { z: 4, scale: 0.8, hidden: true, update: KIT.clockUpdate }, at(1230, 400));
    P.pR = prop('custom', { svg: badge('R'), z: 6, hidden: true }, head('buyer', -100)); P.pA = prop('custom', { svg: badge('A'), z: 6, hidden: true, scale: 1.0 }, head('chef', -120));
    P.pR2 = prop('custom', { svg: badge('R'), z: 6, hidden: true }, head('srv', -75)); P.pR3 = prop('custom', { svg: badge('R'), z: 6, hidden: true }, head('wash', -75));
    P.pR.appear(cR); P.pA.appear(cA); P.pR2.appear(cMany); P.pR3.appear(cMany + 0.3);
    P.big = prop('custom', { svg: '<ellipse class="bg" rx="52" ry="52" style="fill:none;stroke:' + RED + ';stroke-width:7;stroke-dasharray:18 12"/>', z: 6, hidden: true, update: (el, t) => el.pi.querySelector('.bg').setAttribute('transform', 'rotate(' + (t * 50).toFixed(1) + ')') }, head('chef', -120)); P.big.appear(cOne);
    // R: phone call and send the list to the supplier
    buyer.pose('R', cCall - 0.5, 'ear', 0.3).gaze(cCall - 0.5, [1700, 480, 'w']); P.phone.set(cCall - 0.5, hand('buyer', 'R', 0, -30)); P.phone.go(cCall - 0.4, cCall - 0.1, hand('buyer', 'R', 0, -30), 0);
    buyer.pose('L', cCall + 1.0, 'give', 0.3); P.list.go(cCall + 1.2, cCall + 1.8, at(1100, 470), 120); P.list.vanish(cCall + 1.8, 0.2); buyer.pose('L', cCall + 1.9, 'down', 0.3).pose('R', cCall + 1.9, 'down', 0.3);
    // truck arrives; boxes unloaded; chef checks the delivery
    P.truck.go(cCheck - 1.4, cCheck + 0.6, at(1380, 590), 0);
    [0, 1, 2].forEach((i) => { const t = cCheck + 0.5 + i * 0.5; P['bx' + i].appear(t); P['bx' + i].set(t, at(1330, 530)); P['bx' + i].go(t + 0.05, t + 0.5, at(880 + i * 36, 560), 30); });
    chef.gaze(0, '@buyer').gaze(cCheck + 0.4, [900, 540, 'w']); chef.pose('R', cCheck + 0.5, 'point', 0.3).pose('R', cCheck + 2.5, 'down', 0.3);
    [0, 1, 2].forEach((i) => { P['ck' + i].appear(cCheck + 0.9 + i * 0.5); });
    P.clk.appear(cCheck + 2.2);
    // many can do, one is accountable
    srv.gaze(0, [1000, 540, 'w']); wash.gaze(0, [1000, 540, 'w']); [srv, wash].forEach((a, i) => { a.pose('R', cMany + i * 0.3, 'give', 0.3).pose('R', cMany + 1.2 + i * 0.3, 'down', 0.3); });
    chef.gaze(cOne, '@wash').pose('R', cOne, 'up', 0.4);
    const N = {};
    return {
      bg: SC.room() + SC.window(560, 230) + SC.plant(640) + SC.table(900, 260, 548) + SC.window(1320, 230),
      fg: SC.counter(300, 200, 560),
      actors: { buyer, chef, srv, wash }, props: P, pins: N,
      focus: [{ t: 0, ids: ['buyer', 'chef'], pad: 220 }, { t: cCheck - 1.3, ids: ['chef', 1480], pad: 140, tr: 1.2 }, { t: cMany - 0.4, ids: ['chef', 'srv', 'wash'], pad: 170 }],
      kpis: [],
    };
  });

  // =============================================================== 4 consult first, inform after: front desk and finance, then a short report to the owner
  SD.defScene('ci', ({ L, V, T }) => {
    const cBefore = T('ก่อนสั่ง'), cFront = T('หน้าร้านเรื่องยอดจอง', 'หน้าร้าน'), cFin = T('การเงินเรื่องงบ', 'การเงิน'), cOwn = T('เจ้าของรับรู้', 'เจ้าของ'), cReady = T('พร้อมหรือยัง', 'พร้อม'), cNo = T('ไม่ต้อง');
    const mgr = actor('manager', 360), fin = actor('finance', 540), buyer = actor('buyer', 740, { face: -1 }), owner = actor('owner', 960, { face: -1 });
    const P = {};
    P.book = prop('notebook', { scale: 0.4, z: 3, label: 'ยอดจอง', fs: 20 }, hand('mgr', 'R', 0, -26)); P.bud = prop('paper', { w: 62, h: 78, label: ['งบ'], fs: 24, z: 3 }, hand('fin', 'R', 0, -26));
    P.phone = prop('phone', { z: 3 }, at(800, 520)); P.rep = prop('paper', { w: 64, h: 70, label: ['ของ', 'พร้อม'], fs: 17, fill: '#BFE5CC', z: 3, hidden: true }, hand('buyer', 'L', 0, -22));
    P.nb = prop('notebook', { scale: 0.42, z: 2 }, at(960, 536));
    [mgr, fin].forEach((a) => a.expr(0, 'smile', 0)); buyer.expr(0, 'flat', 0); owner.expr(0, 'flat', 0).expr(cReady + 0.6, 'smile', 0);
    P.ok1 = prop('check', { z: 5, scale: 0.6, hidden: true }, head('buyer', -120)); P.ok2 = prop('check', { z: 5, scale: 0.6, hidden: true }, head('buyer', -120)); P.ok1.set(0, at(710, 400)); P.ok2.set(0, at(770, 400)); P.ok1.appear(cFront + 1.4); P.ok2.appear(cFin + 1.4);
    mgr.pose('R', 0, 'hold', 0.01).gaze(0, '@buyer'); fin.pose('R', 0, 'hold', 0.01).gaze(0, '@buyer'); buyer.gaze(0, '@mgr');
    mgr.pose('R', cFront - 0.3, 'front', 0.3).pose('R', cFront + 1.6, 'hold', 0.3); buyer.gaze(cFin - 0.3, '@fin'); fin.pose('R', cFin - 0.3, 'front', 0.3).pose('R', cFin + 1.6, 'hold', 0.3);
    buyer.pose('R', cBefore + 0.0, 'chest', 0.3); buyer.pose('R', cOwn - 1.0, 'ear', 0.3).gaze(cOwn - 1.0, [900, 440, 'w']).pose('R', cOwn + 0.2, 'down', 0.3);
    P.phone.set(cOwn - 1.0, hand('buyer', 'R', 0, -30)); P.phone.vanish(cOwn + 0.3, 0.2);
    P.rep.appear(cOwn + 0.2); buyer.turn(cOwn + 0.3, 1, 0.3).gaze(cOwn + 0.4, '@owner'); KIT.pass(buyer, 'L', owner, 'R', P.rep, cReady - 0.1, cReady + 0.5, hand('owner', 'R', 0, -24));
    owner.gaze(0, '#nb').gaze(cOwn + 0.3, '@buyer').gaze(cReady + 0.6, '#rep').pose('L', 0, 'chest', 0.01); for (let k = 0; k < 8; k++) owner.pose('R', cNo + k * 0.35, k % 2 ? 'chest' : 'give', 0.2);
    P.rep.go(cNo + 1.0, cNo + 1.5, at(960, 520), 14); owner.pose('R', cNo + 1.5, 'down', 0.3);
    const N = { c1: show(pin('C', head('mgr', -60), { size: 50, bg: BC.C }), cFront + 0.2), c2: show(pin('C', head('fin', -60), { size: 50, bg: BC.C }), cFin + 0.2), i: show(pin('I', head('owner', -52), { size: 50, bg: BC.I }), cOwn + 0.4) };
    return {
      bg: SC.room() + SC.window(280, 230) + SC.window(900, 230) + SC.plant(700) + SC.window(1250, 230),
      fg: SC.counter(960, 220, 560),
      actors: { mgr, fin, buyer, owner }, props: P, pins: N,
      focus: [{ t: 0, ids: ['mgr', 'fin', 'buyer'], pad: 100 }, { t: cOwn - 1.2, ids: ['buyer', 'owner'], pad: 200, tr: 1.1 }],
      kpis: [],
    };
  });

  // =============================================================== 5 week: other sheets, the empty A is filled, next Saturday the delivery arrives and is checked
  SD.defScene('week', ({ L, V, T }) => {
    const cReview = T('ไล่งานสำคัญ', 'ทีมไล่'), cGap = T('ไม่มีคนดูผล', 'ไม่มีคน'), cAgree = T('ตกลงบทบาท', 'ตกลง'), cSat = T('วันเสาร์'), cFull = T('ครบ'), cCheck = T('มีคนตรวจ', 'ตรวจ'), cNoAsk = T('ไม่ต้องรอ', 'เจ้าของเดิน');
    const owner = actor('owner', 400), mgr = actor('manager', 600, { face: -1 }), chef = actor('chef', 790, { face: -1 }), buyer = actor('buyer', 960, { face: -1 });
    const P = {}, sx = [520, 640, 760];
    // three work sheets with a tiny R/A/C/I grid; the middle one has no A
    const sheet = (a) => '<rect x="-50" y="-60" width="100" height="120" rx="6" style="fill:#fff;stroke:' + INK + ';stroke-width:4"/>' + ['R', 'A', 'C', 'I'].map((l, i) => '<rect x="' + (-40 + (i % 2) * 44) + '" y="' + (-44 + Math.floor(i / 2) * 50) + '" width="38" height="40" rx="5" style="fill:' + (l === 'A' && !a ? '#fff' : BC[l]) + ';stroke:' + (l === 'A' && !a ? RED : INK) + ';stroke-width:3;' + (l === 'A' && !a ? 'stroke-dasharray:6 4' : '') + '"/><text x="' + (-21 + (i % 2) * 44) + '" y="' + (-18 + Math.floor(i / 2) * 50) + '" style="font-size:22px;font-weight:700;fill:' + INK + ';text-anchor:middle;opacity:' + (l === 'A' && !a ? 0.3 : 1) + '">' + l + '</text>').join('');
    [true, false, true].forEach((a, i) => { P['sh' + i] = prop('custom', { svg: sheet(a), z: 2, scale: 1.0 }, at(sx[i], 505)); });
    P.fill = prop('custom', { svg: personTok(GRN), z: 4, hidden: true, scale: 0.7 }, at(sx[1] + 22, 499)); P.fill.appear(cAgree + 0.8); P.fill.set(cAgree + 0.8, hand('owner', 'R', 0, -10)); P.fill.go(cAgree + 0.85, cAgree + 1.4, at(sx[1] + 22, 499), 30);
    P.gapMark = prop('custom', { svg: '<path d="M-10 -14 Q-10 -26 0 -26 Q10 -26 10 -14 Q10 -6 0 -2 V6" style="fill:none;stroke:' + RED + ';stroke-width:8;stroke-linecap:round"/>', z: 5, hidden: true }, at(sx[1], 420)); P.gapMark.appear(cGap); P.gapMark.vanish(cAgree + 1.2);
    P.sat = prop('sign', { label: 'เสาร์ถัดมา', fs: 30, fill: YEL, z: 5, hidden: true }, at(1250, 330)); P.sat.appear(cSat);
    P.truck = prop('custom', { svg: truck(), z: 1 }, at(1900, 590)); P.truck.go(cSat + 0.2, cSat + 1.5, at(1480, 590), 0);
    for (let i = 0; i < 3; i++) { P['bx' + i] = prop('box', { w: 30, h: 22, z: 3, hidden: true }, at(1200, 520)); const t = cFull - 0.2 + i * 0.35; P['bx' + i].appear(t); P['bx' + i].set(t, at(1400, 520)); P['bx' + i].go(t + 0.05, t + 0.55, at(1130 + i * 36, 556), 28); }
    P.rcpt = prop('paper', { w: 62, h: 78, label: ['ใบรับ'], fs: 18, z: 3 }, hand('chef2', 'L', 0, 12)); P.pen = prop('pen', { scale: 0.8, z: 4 }, hand('chef2', 'R', -6, -8, -30));
    P.sig = prop('check', { z: 5, hidden: true, scale: 0.6 }, at(1200, 470)); P.sig.appear(cCheck + 0.9);
    // actors: the team around the sheets; after the Saturday cut the chef at the delivery
    const chef2 = actor('chef', 1250, { face: -1, ph: 2 });
    owner.gaze(0, '#sh1'); mgr.gaze(0, '#sh0').gaze(cGap - 0.3, '#sh1'); chef.gaze(0, '#sh2').gaze(cGap - 0.3, '#sh1'); buyer.gaze(0, '#sh2').gaze(cGap - 0.3, '#sh1');
    [mgr, chef, buyer].forEach((a, i) => { a.pose('R', cGap + i * 0.15, 'point', 0.3).pose('R', cAgree + 1.2, 'down', 0.3); });
    owner.pose('R', cAgree + 0.5, 'give', 0.3).pose('R', cAgree + 1.5, 'down', 0.3);
    chef2.pose('L', 0, 'chest', 0.01).gaze(0, [1250, 500, 'w']); chef2.pose('R', cCheck - 0.3, 'writeNb', 0.3); for (let k = 0; k < 4; k++) chef2.pose('R', cCheck + k * 0.4, k % 2 ? 'writeNb2' : 'writeNb', 0.2); chef2.expr(0, 'flat', 0).expr(cCheck + 1.6, 'smile', 0);
    chef2.gaze(cFull, [1160, 540, 'w']).gaze(cCheck + 1.0, '#rcpt');
    owner.turn(cNoAsk - 1.0, -1, 0.3).gaze(cNoAsk - 1.0, '#nb');
    P.nb = prop('notebook', { scale: 0.42, z: 2 }, at(400, 536)); owner.pose('R', cNoAsk - 0.8, 'deskW', 0.3); for (let k = 0; k < 4; k++) owner.pose('R', cNoAsk - 0.3 + k * 0.45, k % 2 ? 'deskW2' : 'deskW', 0.2); owner.expr(0, 'flat', 1).expr(cAgree + 1.2, 'smile', 0);
    return {
      bg: SC.room() + SC.window(300, 230) + SC.window(880, 230) + SC.plant(1020) + SC.table(640, 380, 548),
      actors: { owner, mgr, chef, buyer, chef2 }, props: P, pins: {},
      focus: [{ t: 0, ids: ['owner', 'buyer'], pad: 130 }, { t: cSat - 0.4, ids: ['chef2', 1480], pad: 240, tr: 1.3 }, { t: cNoAsk - 0.3, ids: ['owner', 'chef2'], pad: 200, minD: 1200, tr: 1.2 }],
      kpis: [],
    };
  });

  // =============================================================== 6 close: roles are clear, but a new hire errs and a veteran will not take more: same help?
  SD.defScene('close', ({ L, V, T }) => {
    const cNew = T('คนใหม่'), cVet = T('คนเก่ง'), cBoth = T('ทั้งคู่'), cNext = T('ตอนหน้า'), cName = T('เข็มทิศ', 'เข็ม');
    const newb = actor('newbie', 420), owner = actor('owner', 720, { face: -1 }), vet = actor('vet', 1010, { face: 1 });
    const P = {};
    P.ord = prop('ticket', { z: 3 }, hand('newb', 'R', 0, -20)); P.wrong = prop('ticket', { z: 4, x: true, hidden: true, fill: '#F7C6BD' }, at(420, 440));
    P.fix = prop('ticket', { z: 4, hidden: true, fill: '#BFE5CC' }, hand('newb', 'R', 0, -20));
    P.stack = prop('paper', { w: 70, h: 86, label: ['งานใหม่'], fs: 17, z: 2 }, at(1130, 505)); P.stack2 = prop('paper', { w: 70, h: 86, label: ['งานใหม่'], fs: 17, z: 2 }, at(1140, 498));
    // the new hire takes an order wrong and quickly corrects it
    newb.pose('R', 0, 'hold', 0.01).gaze(0, '#ord'); P.wrong.appear(cNew); P.ord.vanish(cNew, 0.15); newb.expr(0, 'smile', 0).expr(cNew, 'worry', 1).expr(cNew + 1.3, 'smile', 0); vet.expr(0, 'flat', 1); owner.expr(0, 'smile', 0); newb.pose('R', cNew + 0.2, 'low', 0.2).gaze(cNew, '#wrong');
    P.wrong.vanish(cNew + 1.2, 0.15); P.fix.appear(cNew + 1.3); newb.pose('R', cNew + 1.2, 'hold', 0.3).pose('R', cNew + 2.2, 'down', 0.3);
    // the veteran puts his hands down and looks at the new pile without taking it
    vet.pose('LR', 0, 'front', 0.01).pose('LR', cVet, 'hip', 0.5).gaze(0, '#stack').gaze(cVet + 0.8, [800, 480, 'w']);
    // the owner talks to each as an equal
    KIT.go(owner, cNew + 0.8, cNew + 1.6, 560, -1); owner.gaze(cNew + 0.9, '@newb'); owner.pose('R', cNew + 1.8, 'give', 0.3).pose('R', cVet - 0.4, 'down', 0.3);
    KIT.go(owner, cVet - 0.2, cVet + 0.8, 880, 1); owner.gaze(cVet - 0.1, '@vet'); owner.pose('R', cVet + 1.0, 'give', 0.3).pose('R', cBoth - 0.2, 'down', 0.3);
    owner.gaze(cBoth, '@newb').gaze(cBoth + 0.8, '@vet');
    const N = { q1: show(pin('?', head('newb', -52), { size: 58, fg: RED }), cBoth), q2: show(pin('?', head('vet', -52), { size: 58, fg: RED }), cBoth + 0.2) };
    return {
      bg: SC.room() + SC.window(560, 230) + SC.plant(780) + SC.table(1130, 230, 548) + SC.window(1400, 230),
      fg: SC.counter(420, 200, 560),
      actors: { newb, owner, vet }, props: P, pins: N,
      focus: [{ t: 0, ids: ['newb', 'owner'], pad: 180 }, { t: cVet - 0.5, ids: ['owner', 'vet'], pad: 180 }, { t: cBoth - 0.3, ids: ['newb', 'owner', 'vet'], pad: 150 }],
      kpis: [],
      end: { stamp: 'RACI', next: { big: 'Skill / Will<br>Matrix ▶', sub: 'ช่วยคนสองแบบเหมือนกันไหม?', icon: '<svg width="' + (V ? 210 : 190) + '" height="' + (V ? 210 : 190) + '" viewBox="0 0 200 200" style="flex:none"><rect x="6" y="6" width="188" height="188" rx="14" style="fill:#fff;stroke:#1D2430;stroke-width:7"/><path d="M100 10 V190 M10 100 H190" style="stroke:#1D2430;stroke-width:6"/><rect x="108" y="14" width="80" height="80" style="fill:#BFE5CC"/><rect x="14" y="14" width="80" height="80" style="fill:#FFE680"/><rect x="108" y="106" width="80" height="80" style="fill:#BFD6F2"/><rect x="14" y="106" width="80" height="80" style="fill:#F7C6BD"/></svg>' }, origin: 'Project Management', tNext: cNext, tName: cName },
    };
  });
})();
