/* EP.6 Eisenhower Matrix, remake from the short script (batch A). Same stage as EP.4 (clips/_shared/stage*.js).
   Story: the owner is pulled in four directions (dishes, chat, a dead burner) -> he sorts the real objects on a 2x2 board by two
   questions -> stove now / dishwasher booked in the calendar -> chat handed to the cashier, the paint sample parked -> Monday
   block, two weeks later a new dishwasher and clean plates on the rack -> the team now queues for approvals (next: delegation). */
(() => {
  const CF = window.CF, SD = CF.stage, KIT = CF.kit, K = CF.K, { clamp01, seg, eo, eio, lerp } = K;
  const { actor, prop, pin, show, head, hand, at, SC, C } = SD, { INK, CREAM, RED, YEL, GRN, BLU, PUR, ORG, TEAL, WOOD, GRY } = C, R = SD.R;
  const ST = ';stroke:' + INK + ';stroke-width:6';
  const chair = (x) => '<g><rect x="' + (x - 6) + '" y="470" width="12" height="170" style="fill:#8F623B;stroke:' + INK + ';stroke-width:4"/><rect x="' + (x - 6) + '" y="470" width="12" height="40" style="fill:#8F623B"/><rect x="' + (x - 56) + '" y="560" width="112" height="16" rx="6" style="fill:#A8744A;stroke:' + INK + ';stroke-width:5"/><rect x="' + (x - 50) + '" y="576" width="12" height="64" style="fill:#8F623B"/><rect x="' + (x + 38) + '" y="576" width="12" height="64" style="fill:#8F623B"/></g>';
  // a wall calendar around local (0,0): cells at (-108 + 36c, -50 + 42r)
  const calArt = (title) => { let s = '<rect x="-140" y="-125" width="280" height="250" rx="8" style="fill:#fff;stroke:' + INK + ';stroke-width:6"/><rect x="-140" y="-125" width="280" height="42" rx="8" style="fill:' + RED + ';stroke:' + INK + ';stroke-width:6"/><text y="-94" style="font-size:26px;font-weight:700;fill:#fff;text-anchor:middle">' + title + '</text>';
    ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'].forEach((d, c) => { s += '<text x="' + (-108 + c * 36) + '" y="-62" style="font-size:17px;font-weight:700;fill:#5A6270;text-anchor:middle">' + d + '</text>'; });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) s += '<rect x="' + (-108 + c * 36 - 15) + '" y="' + (-50 + r * 42 - 17) + '" width="30" height="34" rx="4" style="fill:#F4EFE3;stroke:' + INK + ';stroke-width:2"/>'; return s; };
  const cell = (cx, cy, c, r) => at(cx - 108 + c * 36, cy - 50 + r * 42);

  // =============================================================== 1 hook: dishes, chat, a dead burner, everything looks urgent
  SD.defScene('hook', ({ L, V, T }) => {
    const cDish = T('จานไม่พอ', 'จาน'), cChat = T('แชทดัง', 'แช'), cBurner = T('เตาอีกหัว', 'อีกหัว'), cUrgent = T('ทุกเรื่อง', 'ด่วน'), cWhen = T('งานสำคัญ', 'งานสำ');
    const owner = actor('owner', 780), wash = actor('wash', 370, { face: -1 }), cook = actor('chef', 500, { ph: 1 });
    const P = {}, sinkX = 290;
    for (let k = 0; k < 6; k++) P['dp' + k] = prop('dirty', { z: 1, hidden: true }, at(sinkX + ((k * 13) % 20) - 10, 484 - k * 11)), P['dp' + k].appear(cDish + k * 0.3);
    P.phone = prop('phone', { z: 2, update: (el, t) => { const r = t > cChat ? 7 * Math.sin(t * 30) * Math.exp(-((t - cChat) % 1.2) * 1.5) : 0; el.pi.setAttribute('transform', 'rotate(' + r.toFixed(1) + ')'); } }, at(1040, 500));
    P.nb = prop('notebookClosed', { scale: 0.5, z: 1 }, at(1130, 515));
    P.spark = prop('spark', { z: 3, hidden: true, update: KIT.flick }, at(562, 500)); P.spark.appear(cBurner - 0.2);
    // owner walks toward the chair, then every call turns his head
    KIT.go(owner, 0.3, 2.3, 900, 1); owner.gaze(0, '#chair'); owner.turn(cDish - 0.1, -1, 0.2).gaze(cDish, [sinkX, 470, 'w']);
    owner.turn(cChat - 0.1, 1, 0.2).gaze(cChat, '#phone'); owner.turn(cBurner - 0.1, -1, 0.2).gaze(cBurner, [562, 500, 'w']);
    owner.turn(cUrgent + 0.2, -1, 0.2).gaze(cUrgent + 0.3, [sinkX, 470, 'w']).turn(cUrgent + 0.7, 1, 0.2).gaze(cUrgent + 0.7, '#phone').turn(cUrgent + 1.2, -1, 0.2).gaze(cUrgent + 1.2, [562, 500, 'w']);
    owner.turn(cWhen - 0.1, 1, 0.2).gaze(cWhen, '#nb').pose('LR', cWhen, 'front', 0.4);
    owner.expr(0, 'flat', 0).expr(cDish, 'worry', 1); wash.expr(0, 'flat', 1); cook.expr(0, 'flat', 1);
    for (let k = 0; k < 14; k++) wash.pose('R', 0.2 + k * 0.4, k % 2 ? 'low' : 'write', 0.18);
    wash.gaze(0, [sinkX, 480, 'w']);
    for (let k = 0; k < 12; k++) cook.pose('R', cBurner + k * 0.4, k % 2 ? 'low' : 'front', 0.2);
    cook.gaze(0, '#spark');
    const N = { chat: show(pin('•••', at(1040, 440), { size: 40 }), cChat, cUrgent - 0.1), u1: show(pin('!', at(sinkX, 390), { size: 62, bg: YEL, fg: RED }), cUrgent), u2: show(pin('!', at(1040, 440), { size: 62, bg: YEL, fg: RED }), cUrgent + 0.2), u3: show(pin('!', at(560, 400), { size: 62, bg: YEL, fg: RED }), cUrgent + 0.4), q: show(pin('?', head('owner', -52), { size: 64, fg: RED }), cWhen + 0.1) };
    return {
      bg: SC.room() + SC.window(500, 230) + SC.window(1200, 230) + SC.sink(sinkX) + SC.stove(600, 380, 4) + chair(960) + SC.table(1080, 280, 540) + SC.plant(1280),
      actors: { owner, wash, cook }, props: P, pins: N,
      focus: [{ t: 0, ids: ['owner', 1040], pad: 200 }, { t: cDish - 0.3, ids: ['wash', 290], pad: 200 }, { t: cChat - 0.3, ids: ['owner', 1040], pad: 160 }, { t: cBurner - 0.3, ids: ['cook', 562], pad: 200 }, { t: cUrgent - 0.2, ids: ['wash', 'cook', 'owner'], pad: 140, minD: 1150 }, { t: cWhen - 0.3, ids: ['owner', 1040], pad: 160 }],
      kpis: [],
    };
  });

  // =============================================================== 2 ask: two questions, four real objects on a 2x2 board
  SD.defScene('ask', ({ L, V, T }) => {
    const cName = T('Eisenhower', 'ไอเซนฮาวร์'), cImp = T('สำคัญต่อเป้า', 'สำคัญ'), cUrg = T('ต้องทำทัน', 'ทำทัน'), cLoud = T('ดังที่สุด', 'ดัง'), cNot = T('ไม่จำเป็น', 'จำเป็น');
    const owner = actor('owner', 540);
    const P = {};
    const tx = [610, 660, 710, 760], cells = [[1015, 335], [1165, 335], [1015, 505], [1165, 505]], stance = [920, 1070, 920, 1070];
    P.t0 = prop('pan', { scale: 0.5, z: 2 }, at(tx[0], 512));
    P.t1 = prop('paper', { w: 58, h: 70, label: ['หาคน', 'ล้างจาน'], fs: 15, scale: 0.85, z: 2 }, at(tx[1], 508));
    P.t2 = prop('phone', { scale: 0.85, z: 2, update: (el, t) => { const r = (t > cLoud - 0.8 && t < cLoud + 1.6) ? 9 * Math.sin(t * 34) : 0; el.pi.setAttribute('transform', 'rotate(' + r.toFixed(1) + ')'); } }, at(tx[2], 508));
    P.t3 = prop('sign', { label: 'สีป้าย', fs: 20, fill: '#F7C6BD', z: 2 }, at(tx[3], 512));
    P.fl = prop('spark', { z: 3, update: KIT.flick, scale: 0.6 }, at(tx[0] + 22, 488));
    const t0 = [2.4, 4.3, 6.2, 8.1];
    owner.gaze(0, '#t0').expr(0, 'flat', 0).expr(cLoud, 'worry', 1);
    [0, 1, 2, 3].forEach((i) => {
      const p = P['t' + i], t = t0[i];
      KIT.go(owner, t - 1.0, t - 0.45, tx[i] - 62, 1);
      owner.pose('R', t - 0.4, 'give', 0.25); p.go(t - 0.25, t, hand('owner', 'R', 0, -8), 10); owner.pose('R', t, 'hold', 0.2); owner.gaze(t - 0.5, '#t' + i);
      KIT.go(owner, t, t + 0.55, stance[i], 1); owner.gaze(t + 0.1, [cells[i][0], cells[i][1], 'w']);
      owner.pose('R', t + 0.55, i < 2 ? 'high' : 'front', 0.25); p.go(t + 0.6, t + 0.95, at(cells[i][0], cells[i][1] + (i < 2 ? 6 : 0)), 26); owner.pose('R', t + 0.95, 'down', 0.3);
    });
    P.fl.go(t0[0] - 0.25, t0[0], hand('owner', 'R', 8, -26), 0);
    P.fl.vanish(t0[0] + 1.0);
    P.no = prop('custom', { z: 5, hidden: true, svg: '<path d="M-30 -30 L30 30 M30 -30 L-30 30" style="stroke:' + RED + ';stroke-width:9;stroke-linecap:round"/>' }, at(cells[2][0], cells[2][1])); P.no.appear(cNot + 0.1);
    P.ring = prop('custom', { z: 5, hidden: true, svg: '<ellipse class="rg" rx="62" ry="58" style="fill:none;stroke:' + GRN + ';stroke-width:8"/>', update: (el, t) => { el.pi.querySelector('.rg').style.opacity = (0.6 + 0.4 * Math.sin(t * 9)).toFixed(2); } }, at(cells[0][0], cells[0][1])); P.ring.appear(cNot + 0.9);
    owner.pose('R', cNot + 0.7, 'point', 0.4).pose('R', cNot + 2.2, 'down', 0.4).gaze(cNot + 0.7, [cells[0][0], cells[0][1], 'w']);
    const N = { loud: show(pin('!!!', at(tx[2] + 20, 440), { size: 54, bg: YEL, fg: RED }), cLoud - 0.4, cLoud + 1.4) };
    // the board: columns urgent / not urgent, rows important / not important
    const bd = '<rect x="860" y="200" width="400" height="390" rx="10" style="fill:#fff;stroke:' + INK + ';stroke-width:6"/><path d="M940 200 V590 M860 250 H1260 M1090 200 V590 M940 420 H1260" style="stroke:' + INK + ';stroke-width:4"/>' +
      '<text x="1015" y="236" style="font-size:26px;font-weight:700;fill:' + RED + ';text-anchor:middle">ด่วน</text><text x="1165" y="236" style="font-size:26px;font-weight:700;fill:#5A6270;text-anchor:middle">ไม่ด่วน</text>' +
      '<text x="900" y="340" style="font-size:22px;font-weight:700;fill:' + GRN + ';text-anchor:middle">สำคัญ</text><text x="900" y="515" style="font-size:20px;font-weight:700;fill:#5A6270;text-anchor:middle">ไม่สำคัญ</text>';
    return {
      bg: SC.room() + SC.window(300, 230) + SC.table(690, 300, 540) + bd,
      actors: { owner }, props: P, pins: N,
      focus: [{ t: 0, ids: ['owner', 700], pad: 240 }, { t: 2.3, ids: ['owner', 1100], pad: 200 }, { t: cNot - 0.4, ids: [860, 1260, 'owner'], pad: 100 }],
      kpis: [{ text: 'Eisenhower Matrix', t: cName, row: 0, size: V ? 62 : 70, core: true }],
    };
  });

  // =============================================================== 3 sort: stove now, dishwasher booked in the calendar
  SD.defScene('sort', ({ L, V, T }) => {
    const cStove = T('เตาเสีย'), cNow = T('สำคัญและด่วน', 'สำคัญและ'), cFirst = T('จัดการก่อน', 'ต้องจัดการ'), cWash = T('หาคนล้างจาน', 'หาคน'), cWait = T('ยังนัดได้', 'นัดได้'), cBook = T('จองเวลา', 'จอง'), cEmerg = T('ฉุกเฉิน', 'เหตุ');
    const owner = actor('owner', 760, { face: -1 }), tech = actor('tech', 250), cx = 1240, cy = 400;
    const P = {};
    P.phone = prop('phone', { scale: 0.9, z: 3, hidden: false }, hand('owner', 'R', 0, -30)); P.phone.vanish(1.5, 0.2);
    P.spark = prop('spark', { z: 3, update: KIT.flick }, at(484, 500)); P.spark.vanish(3.9, 0.2);
    P.flame = prop('custom', { z: 3, hidden: true, svg: '<g class="fl"><path d="M-17 0 Q-12 -24 0 -38 Q12 -24 17 0 Z" style="fill:' + RED + '"/><path d="M-8 0 Q-5 -14 0 -22 Q5 -14 8 0 Z" style="fill:' + YEL + '"/></g>', update: (el, t) => { const f = el.pi.querySelector('.fl'); f.setAttribute('transform', 'scale(' + (0.95 + 0.12 * Math.sin(t * 17)).toFixed(2) + ')'); } }, at(484, 520)); P.flame.appear(4.0);
    P.tool = prop('toolbox', { z: 3, scale: 0.8 }, hand('tech', 'L', 0, 10));
    P.closed = prop('sign', { label: 'ยังไม่เปิด', fs: 26, fill: '#F7C6BD', z: 2 }, at(200, 280)); P.closed.vanish(4.2);
    P.open = prop('sign', { label: 'เปิดร้าน', fs: 26, fill: '#BFE5CC', z: 2, hidden: true }, at(200, 280)); P.open.appear(4.4);
    P.cal = prop('custom', { svg: calArt('ปฏิทิน'), z: 0 }, at(cx, cy));
    P.pen = prop('pen', { scale: 0.8, z: 4 }, hand('owner', 'R', 4, -20));
    P.note = prop('sticky', { label: ['คุย', 'คนล้างจาน'], fs: 13, scale: 0.5, z: 4, hidden: true }, hand('owner', 'L', 0, -20));
    P.circ = prop('custom', { z: 3, svg: '<ellipse class="cr" rx="24" ry="26" pathLength="100" style="fill:none;stroke:' + RED + ';stroke-width:5;stroke-dasharray:100 100;stroke-dashoffset:100"/>', update: (el, t) => { el.pi.querySelector('.cr').style.strokeDashoffset = (100 * (1 - eo(seg(t, cBook + 0.45, cBook + 1.0)))).toFixed(1); } }, cell(cx, cy, 2, 1));
    P.ok = prop('check', { z: 4, scale: 0.55, hidden: true }, cell(cx, cy, 2, 1)); P.ok.init = at(cx - 108 + 72 + 22, cy - 50 + 42 - 22); P.ok.appear(cEmerg);
    // call, stop the stove, the technician fixes it before opening
    owner.pose('R', 0, 'ear', 0.01).gaze(0, [484, 500, 'w']).pose('R', 1.5, 'down', 0.4).gaze(1.6, '@tech');
    KIT.go(tech, 0.8, 2.6, 430); tech.gaze(0.8, [484, 500, 'w']); tech.pose('L', 0, 'hold', 0.01);
    tech.pose('R', 3.0, 'front', 0.3); for (let k = 0; k < 3; k++) tech.pose('R', 3.0 + k * 0.4, k % 2 ? 'front' : 'low', 0.2); tech.pose('R', 4.3, 'down', 0.3);
    // then the calendar: book a slot for the dishwasher talk
    owner.pose('L', cWash - 0.3, 'give', 0.3); KIT.go(owner, 4.5, 5.6, 1085, 1); owner.gaze(cWash, [cx, cy, 'w']);
    P.note.appear(5.6); P.note.set(5.6, hand('owner', 'L', 0, -20)); owner.pose('L', 5.7, 'chest', 0.3);
    owner.pose('L', cBook - 0.3, 'high', 0.3); P.note.go(cBook, cBook + 0.4, cell(cx, cy, 2, 1), 20); owner.pose('L', cBook + 0.45, 'down', 0.3);
    owner.pose('R', cBook + 0.4, 'high', 0.3).pose('R', cBook + 1.1, 'down', 0.3);
    P.pen.go(cBook + 0.4, cBook + 1.1, hand('owner', 'R', 4, -20), 0);
    [[0, 0], [1, 0], [3, 1], [4, 2], [2, 1]].forEach(([c, r], i) => { const t = 5.8 + i * 0.5; if (t < cBook - 0.4) owner.pose('R', t, [(cx - 108 + c * 36 - 1100) / 0.68 - 50, (cy - 50 + r * 42 - 477) / 0.68], 0.3); });
    owner.expr(0, 'worry', 1).expr(4.2, 'smile', 0); tech.expr(0, 'flat', 0);
    owner.pose('R', cEmerg - 0.2, 'up', 0.35).pose('R', cEmerg + 0.9, 'down', 0.4);
    return {
      bg: SC.room() + SC.door(200) + SC.window(340, 230) + SC.stove(520, 360, 4) + SC.plant(1000),
      actors: { owner, tech }, props: P, pins: {},
      focus: [{ t: 0, ids: ['owner', 484], pad: 220 }, { t: 2.2, ids: ['tech', 484], pad: 220 }, { t: 4.3, ids: ['owner', 1240], pad: 180, tr: 1.2 }, { t: cBook - 0.5, ids: [1100, 1260], pad: 160 }],
      kpis: [],
    };
  });

  // =============================================================== 4 hand: chat to the cashier, paint sample parked, back to the system
  SD.defScene('hand', ({ L, V, T }) => {
    const cChat = T('เปิดร้าน'), cFront = T('คนหน้าร้าน', 'หน้าร้าน'), cAgreed = T('ตกลงกัน', 'ข้อมูล'), cPaint = T('เปลี่ยนสีป้าย', 'สีป้าย'), cPark = T('พักไว้'), cSelf = T('ทุกอย่าง', 'ไม่ต้องทำ');
    const owner = actor('owner', 640), cashier = actor('cashier', 1320, { face: -1 });
    const P = {};
    P.phone = prop('phone', { z: 3, update: (el, t) => { const r = (t > cChat - 0.3 && t < cFront) ? 6 * Math.sin(t * 30) : 0; el.pi.setAttribute('transform', 'rotate(' + r.toFixed(1) + ')'); } }, hand('owner', 'R', 0, -24));
    P.card = prop('paper', { w: 56, h: 70, label: ['เวลา', 'เปิดร้าน'], fs: 14, scale: 0.85, z: 3 }, hand('owner', 'L', 0, -20));
    P.sample = prop('sign', { label: 'สีป้าย', fs: 22, fill: '#F7C6BD', z: 2 }, at(520, 500));
    P.box = prop('box', { w: 56, h: 36, label: 'พักไว้', fs: 18, z: 1 }, at(330, 512));
    P.nb = prop('notebookClosed', { scale: 0.5, z: 2 }, at(120, 520));
    P.nbo = prop('notebook', { scale: 0.42, z: 2, hidden: true }, at(120, 524));
    P.ok = prop('check', { z: 4, scale: 0.6, hidden: true }, head('cashier', -90));
    owner.pose('R', 0, 'hold', 0.01).pose('L', 0, 'chest', 0.01).gaze(0, '#phone');
    KIT.go(cashier, 0.3, 1.8, 880, -1); cashier.gaze(0, '@owner');
    KIT.go(owner, 1.0, 1.6, 700, 1);
    KIT.pass(owner, 'R', cashier, 'R', P.phone, cFront - 0.3, cFront + 0.2, hand('cashier', 'R', 0, -24));
    KIT.pass(owner, 'L', cashier, 'L', P.card, cFront + 0.3, cFront + 0.8, hand('cashier', 'L', 0, -20));
    cashier.gaze(cFront, '#phone').gaze(cFront + 0.9, '#card'); for (let k = 0; k < 5; k++) cashier.pose('R', cAgreed + 0.6 + k * 0.4, k % 2 ? 'chest' : 'front', 0.18);
    P.ok.appear(cAgreed + 1.2); P.ok.vanish(cAgreed + 2.6);
    // sample sign: taken from the table, put into the "parked" box
    owner.turn(cFront + 1.1, -1, 0.3); KIT.go(owner, cFront + 1.1, cPaint - 0.2, 580, -1); owner.gaze(cFront + 1.2, '#sample');
    owner.pose('R', cPaint, 'give', 0.25); P.sample.go(cPaint + 0.15, cPaint + 0.5, hand('owner', 'R', 0, -10), 10); owner.pose('R', cPaint + 0.5, 'hold', 0.2);
    KIT.go(owner, cPaint + 0.6, cPark - 0.5, 400, -1); owner.gaze(cPaint + 0.7, '#box');
    owner.pose('R', cPark - 0.45, 'give', 0.25); P.sample.go(cPark - 0.3, cPark + 0.1, at(330, 500), 24); P.sample.vanish(cPark + 0.2); owner.pose('R', cPark + 0.1, 'down', 0.3);
    KIT.go(owner, cPark + 0.4, cSelf - 0.3, 160, -1); owner.gaze(cPark + 0.5, '#nb');
    P.nb.vanish(cSelf - 0.2, 0.1); P.nbo.appear(cSelf - 0.2); owner.pose('R', cSelf, 'write', 0.3); for (let k = 0; k < 4; k++) owner.pose('R', cSelf + 0.5 + k * 0.45, k % 2 ? 'low' : 'write', 0.2);
    owner.expr(0, 'worry', 1).expr(cFront + 0.6, 'smile', 0); cashier.expr(0, 'flat', 0);
    const N = {};
    return {
      bg: SC.room() + SC.window(240, 230) + SC.window(1000, 230) + SC.table(520, 200, 540) + SC.counter(330, 140, 548) + SC.counter(120, 160, 548) + SC.plant(1450),
      actors: { owner, cashier }, props: P, pins: N,
      focus: [{ t: 0, ids: ['owner', 'cashier'], pad: 160 }, { t: cFront - 0.6, ids: ['owner', 'cashier'], pad: 100 }, { t: cFront + 1.0, ids: ['owner', 520], pad: 200 }, { t: cPaint + 0.7, ids: ['owner', 330], pad: 200 }, { t: cPark + 0.5, ids: ['owner', 120], pad: 220, tr: 1.1 }],
      kpis: [],
    };
  });

  // =============================================================== 5 week: Monday block, two weeks later a new dishwasher and clean plates on the rack
  SD.defScene('week', ({ L, V, T }) => {
    const cMon = T('ทุกวันจันทร์', 'ทุกวัน'), cReview = T('ทบทวนงาน', 'ทบทวน'), cBlock = T('กันเวลา'), cTwo = T('2', 'สองสัปดาห์'), cNew = T('คนล้างจาน'), cRack = T('เพิ่ม'), cOwner = T('เจ้าของ'), cSys = T('วางระบบ'), cQual = T('รักษา');
    const owner = actor('owner', 560, { face: -1 }), chef = actor('chef', 690, { face: -1 }), cash = actor('cashier', 820, { face: -1, ph: 2 }), newb = actor('wash', 1400, { face: -1 });
    const P = {}, calx = 420, caly = 380;
    P.cal = prop('custom', { svg: calArt('ปฏิทิน'), z: 0 }, at(calx, caly));
    P.cal2 = prop('custom', { svg: calArt('หลังผ่านไป'), z: 0, hidden: true }, at(calx, caly));
    P.block = prop('custom', { z: 2, hidden: true, svg: '<rect x="-14" y="-17" width="28" height="168" rx="5" style="fill:' + GRN + ';opacity:.85;stroke:' + INK + ';stroke-width:3"/>' }, at(calx - 108, caly - 50));
    P.block2 = prop('custom', { z: 2, hidden: true, svg: '<rect x="-14" y="-17" width="28" height="168" rx="5" style="fill:' + GRN + ';opacity:.85;stroke:' + INK + ';stroke-width:3"/>' }, at(calx - 108, caly - 50));
    P.pen = prop('pen', { scale: 0.8, z: 4 }, hand('owner', 'R', 4, -22));
    P.two = prop('sign', { label: '2 สัปดาห์', fs: 34, fill: YEL, z: 5, hidden: true }, at(calx, caly - 160));
    P.flip = prop('custom', { z: 3, hidden: true, svg: '<rect x="-140" y="-125" width="280" height="250" rx="8" style="fill:#fff;stroke:' + INK + ';stroke-width:6"/>' }, at(calx, caly));
    // washing: dirty plates leave the sink one by one and arrive clean on the rack
    const sinkX = 1000, rackX = 1200;
    for (let k = 0; k < 5; k++) {
      P['d' + k] = prop('dirty', { z: 1 }, at(sinkX + ((k * 11) % 16) - 8, 484 - k * 10)); P['c' + k] = prop('plate', { z: 2, hidden: true }, at(sinkX, 480));
      const t = cNew + 1.0 + k * 0.5;
      P['d' + k].vanish(t, 0.15); P['c' + k].appear(t); P['c' + k].go(t + 0.05, t + 0.5, at(rackX, 552 - k * 12), 36);
    }
    P.sheet = prop('paper', { w: 60, h: 78, label: ['ขั้นตอน', 'งาน'], fs: 16, z: 3, hidden: true }, hand('owner', 'R', 0, -30)); P.sheet.appear(cSys - 0.2);
    // Monday: the owner marks a block, the team looks at the calendar
    owner.gaze(0, [calx, caly, 'w']); chef.gaze(0, [calx, caly, 'w']); cash.gaze(0, [calx, caly, 'w']); newb.expr(0, 'smile', 0);
    owner.pose('R', cReview, 'point', 0.4); owner.pose('R', cBlock - 0.3, 'high', 0.3).pose('R', cBlock + 0.7, 'down', 0.3);
    P.block.appear(cBlock + 0.1, 0.5); P.pen.go(cBlock, cBlock + 0.7, hand('owner', 'R', 4, -22), 0);
    chef.pose('R', cBlock + 0.8, 'chest', 0.3); cash.pose('R', cBlock + 0.5, 'chest', 0.3);
    cash.turn(cTwo + 0.9, 1, 0.3).gaze(cTwo + 0.9, '@newb'); chef.turn(cTwo + 1.3, 1, 0.3).gaze(cTwo + 1.3, '@newb');
    // two weeks later: a page turns, a new dishwasher walks in and washes
    P.flip.appear(cTwo - 0.2, 0.2); P.flip.vanish(cTwo + 0.5, 0.3); P.cal.vanish(cTwo + 0.1, 0.1); P.block.vanish(cTwo + 0.1, 0.1); P.cal2.appear(cTwo + 0.4); P.block2.appear(cTwo + 0.5);
    P.two.appear(cTwo - 0.1); P.two.vanish(cTwo + 2.0);
    KIT.go(newb, cTwo + 0.5, cNew + 0.4, sinkX + 60, -1); newb.gaze(cTwo + 0.5, [sinkX, 480, 'w']);
    for (let k = 0; k < 10; k++) newb.pose('R', cNew + 0.6 + k * 0.4, k % 2 ? 'low' : 'write', 0.18);
    // the owner moves on to the system sheet; the chef reads it
    KIT.go(owner, cOwner - 0.2, cOwner + 1.6, 150); owner.turn(cOwner + 1.7, 1, 0.25).gaze(cOwner + 1.7, '@chef'); KIT.go(chef, cOwner + 0.8, cOwner + 2.4, 270); chef.gaze(cOwner + 0.4, '@owner');
    P.sheet.go(cQual - 0.2, cQual + 0.4, hand('chef', 'R', 0, -30), 20); chef.pose('R', cQual - 0.5, 'give', 0.3).pose('R', cQual + 0.4, 'hold', 0.3); owner.pose('R', cQual - 0.5, 'give', 0.3).pose('R', cQual + 0.5, 'down', 0.3);
    chef.gaze(cQual, '#sheet').gaze(cQual + 0.9, '@owner').gaze(cQual + 1.6, '#sheet').gaze(cQual + 2.3, '@owner');
    for (let k = 0; k < 4; k++) chef.pose('L', cQual + 0.6 + k * 0.6, k % 2 ? 'chest' : 'front', 0.25);
    P.done = prop('check', { z: 5, scale: 0.6, hidden: true }, at(calx + 118, caly - 118)); P.done.appear(cQual + 0.7);
    P.done2 = prop('check', { z: 5, scale: 0.6, hidden: true }, at(calx + 118, caly - 80)); P.done2.appear(cQual + 1.6);
    return {
      bg: SC.room() + SC.window(700, 230) + SC.window(1500, 230) + SC.sink(sinkX) + SC.rack(rackX) + SC.plant(880) + SC.window(150, 230),
      fg: SC.counter(150, 240, 560),
      actors: { owner, chef, cash, newb }, props: P, pins: {},
      focus: [{ t: 0, ids: ['owner', 'chef', 'cash', 420], pad: 160 }, { t: cTwo + 0.3, ids: ['newb', 1000, 1200], pad: 140, tr: 1.2 }, { t: cOwner - 0.3, ids: ['owner', 'chef', 150], pad: 200, tr: 1.3 }],
      kpis: [],
    };
  });

  // =============================================================== 6 close: calendar has a place for important work; the team still queues for approvals
  SD.defScene('close', ({ L, V, T }) => {
    const cCal = T('ปฏิทิน'), cPlace = T('มีที่อยู่', 'ที่อยู่'), cHand = T('ร้านมอบ', 'มอบงาน'), cAsk = T('เดินมาขอ', 'ยังเดิน'), cAppr = T('อนุมัติ'), cNext = T('ตอนหน้า'), cAuth = T('อำนาจ'), cName = T('เข็มทิศ', 'เข็ม');
    const owner = actor('owner', 800), cashier = actor('cashier', 1420, { face: -1 }), chef = actor('chef', 1550, { face: -1, ph: 1 }), mgr = actor('manager', 1680, { face: -1, ph: 2 });
    const P = {}, calx = 450, caly = 380;
    P.cal = prop('custom', { svg: calArt('ปฏิทิน'), z: 0 }, at(calx, caly));
    [[0, 0, 2], [2, 1, 1], [4, 2, 1]].forEach(([c, r, n], i) => { P['b' + i] = prop('custom', { z: 2, hidden: true, svg: '<rect x="-14" y="-17" width="28" height="' + (n * 42 - 8) + '" rx="5" style="fill:' + [GRN, BLU, ORG][i] + ';opacity:.85;stroke:' + INK + ';stroke-width:3"/>' }, at(calx - 108 + c * 36, caly - 50 + r * 42)); P['b' + i].appear(cPlace + 0.1 + i * 0.4); });
    P.nb = prop('notebook', { scale: 0.45, z: 2 }, at(800, 536));
    ['cashier', 'chef', 'mgr'].forEach((k, i) => { P['pa' + i] = prop('paper', { w: 54, h: 66, label: ['ขอ', 'อนุมัติ'], fs: 14, scale: 0.85, z: 3 }, hand(k, 'R', 0, -20)); });
    // owner has just sat (lowered behind the desk), looks at the calendar, relaxes
    owner.lift(0.1, 0.7, -42).gaze(0, [calx, caly, 'w']).turn(0.0, -1, 0.01); owner.pose('R', cCal, 'write', 0.3).pose('R', cPlace + 0.6, 'down', 0.3);
    owner.gaze(cPlace + 0.8, [calx + 20, caly - 20, 'w']).pose('LR', cHand, 'hip', 0.5);
    // the queue arrives one after another, spaced
    [[cashier, 960, cHand - 1.0], [chef, 1090, cHand - 0.4], [mgr, 1220, cHand + 0.2]].forEach(([a, x, t]) => { KIT.go(a, t, t + 1.4, x, -1); a.pose('R', 0, 'hold', 0.01).gaze(0, [800, 480, 'w']); });
    owner.turn(cHand + 0.5, 1, 0.3).gaze(cHand + 0.5, '@cashier').gaze(cAsk + 0.4, '@chef').gaze(cAsk + 1.0, '@mgr'); owner.pose('R', cAppr, 'ear', 0.4).pose('R', cNext - 0.3, 'down', 0.4);
    owner.expr(0, 'flat', 0).expr(cPlace, 'smile', 0).expr(cAppr, 'open', 1); [cashier, chef, mgr].forEach((a) => a.expr(0, 'flat', 1));
    const N = ['cashier', 'chef', 'mgr'].reduce((o, k, i) => { o[k] = show(pin('?', head(k, k === 'chef' ? -105 : -60), { size: 58, fg: RED }), cAsk + i * 0.45); return o; }, {});
    return {
      bg: SC.room() + SC.window(700, 230) + SC.window(1100, 230) + SC.plant(1300),
      fg: SC.counter(800, 300, 560),
      actors: { owner, cashier, chef, mgr }, props: P, pins: N,
      focus: [{ t: 0, ids: ['owner', 450], pad: 160 }, { t: cHand - 0.8, ids: ['owner', 'cashier'], pad: 120 }, { t: cAsk, ids: ['owner', 'chef', 'mgr'], pad: 230 }],
      kpis: [],
      end: { stamp: 'Eisenhower', next: { big: 'Delegation<br>Levels ▶', sub: 'จะให้อำนาจแค่ไหน?', icon: '<svg width="' + (V ? 210 : 190) + '" height="' + (V ? 210 : 190) + '" viewBox="0 0 200 200" style="flex:none"><path d="M70 20 V180 M130 20 V180" style="stroke:#1D2430;stroke-width:12;stroke-linecap:round"/><path d="M70 45 H130 M70 75 H130 M70 105 H130 M70 135 H130 M70 165 H130" style="stroke:#1D2430;stroke-width:10;stroke-linecap:round"/></svg>' }, origin: 'Time Management · Dwight D. Eisenhower', tNext: cNext, tName: cName },
    };
  });
})();
