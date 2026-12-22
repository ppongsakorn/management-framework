/* EP.7 Delegation Levels, character v1 (2026-12-23): batch A v2 story, script, voice and timing unchanged; the people are the central cast
   (Shared/Character-Reference-v1/cast-all.json through _shared/cast-kinds.js): owner, lead, chef, buyer, waiter_a.
   Story: the team queues at the owner's desk, not at the stove -> giving work is not giving authority, seven levels -> tell / explain /
   ask (lead and chef hand in opinions, the owner picks) -> levels 4-7 on one board, owner and lead point at who decides -> the agreed bounds
   (waiter_a sets tables, buyer checks the budget before sending, the big purchase waits in the owner's approval tray) -> the Saturday order
   sheet was never sent and nobody owns it (next: RACI). */
(() => {
  const CF = window.CF, SD = CF.stage, KIT = CF.kit, K = CF.K, { clamp01, seg, eo, eio, lerp } = K;
  const { actor, prop, pin, show, head, hand, at, SC, C } = SD, { INK, CREAM, RED, YEL, GRN, BLU, PUR, ORG, TEAL, WOOD, GRY } = C, R = SD.R;
  // the cast's own colours, so tokens read as people: owner shirt, lead apron, buyer shirt, chef apron
  const COL = { owner: '#245FA6', lead: '#2B7A4B', buyer: '#2A9D8F', chef: '#5A6270' };
  const ladderSvg = () => { let s = '<path d="M-60 -180 V160 M60 -180 V160" style="stroke:' + INK + ';stroke-width:12;stroke-linecap:round"/>'; for (let i = 1; i <= 7; i++) { const y = 140 - (i - 1) * 50; s += '<g class="rg' + i + '"><path d="M-60 ' + y + ' H60" style="stroke:' + INK + ';stroke-width:10;stroke-linecap:round"/><circle cx="0" cy="' + y + '" r="17" style="fill:#fff;stroke:' + INK + ';stroke-width:4"/><text x="0" y="' + (y + 8) + '" style="font-size:22px;font-weight:700;fill:' + INK + ';text-anchor:middle">' + i + '</text></g>'; } return s; };
  const rungY = (ly, i) => ly + 140 - (i - 1) * 50;
  const bottle = () => '<path d="M-14 -50 H14 V-30 Q40 -10 40 20 V50 H-40 V20 Q-40 -10 -14 -30 Z" style="fill:#F7C6BD;stroke:' + RED + ';stroke-width:7;stroke-linejoin:round"/><rect x="-14" y="-62" width="28" height="14" rx="3" style="fill:' + RED + '"/>';
  const dot = (c, x) => '<circle cx="' + (x || 0) + '" r="13" style="fill:' + c + ';stroke:' + INK + ';stroke-width:4"/>';
  const T0 = (x, y, size, txt, fill) => '<text x="' + x + '" y="' + y + '" style="font-size:' + size + 'px;font-weight:700;fill:' + (fill || INK) + ';text-anchor:middle">' + txt + '</text>';

  // =============================================================== 1 hook: delegated, yet the team queues at the owner's desk
  SD.defScene('hook', ({ L, V, T }) => {
    const c1 = T('จัดโต๊ะได้ไหม', 'จัดโต๊ะ'), c2 = T('สั่งของได้หรือยัง', 'สั่งของ'), cNeck = T('คอขวด'), cStove = T('ไม่ได้อยู่ที่เตา', 'ที่เตา'), cOwner = T('อยู่ที่เจ้าของ', 'เจ้าของร้าน');
    const owner = actor('owner', 600), buyer = actor('buyer', 1250, { face: -1, ph: 1 }), wa = actor('waiter_a', 1420, { face: -1 });
    const P = {}, tbx = 1250;
    P.nb = prop('notebook', { scale: 0.42, z: 1 }, at(600, 530)); P.pen = prop('pen', { scale: 0.8, z: 4 }, hand('owner', 'R', -6, -8, -30));
    P.p1 = prop('paper', { w: 66, h: 80, label: ['ผัง', 'โต๊ะ'], fs: 18, z: 3 }, hand('wa', 'L', 0, -26));
    P.p2 = prop('paper', { w: 70, h: 80, label: ['ใบสั่ง', 'ของ'], fs: 17, z: 3 }, hand('buyer', 'R', 0, -26));
    P.pan = prop('pan', { scale: 0.7, z: 1 }, at(300, 508)); P.ok = prop('check', { z: 5, hidden: true, scale: 0.8 }, at(280, 400)); P.ok.appear(cStove);
    P.bottle = prop('custom', { svg: bottle(), z: 5, hidden: true, scale: 0.9 }, at(600, 330)); P.bottle.appear(cOwner - 0.2);
    P.ring = prop('custom', { z: 5, hidden: true, svg: '<ellipse class="rg" rx="118" ry="138" style="fill:none;stroke:' + RED + ';stroke-width:8;stroke-dasharray:22 14"/>', update: (el, t) => el.pi.querySelector('.rg').setAttribute('transform', 'rotate(' + (t * 40).toFixed(1) + ')') }, head('owner', 28)); P.ring.appear(cOwner);
    // the owner is busy at the desk, then stops to answer
    owner.pose('L', 0, 'chest', 0.01).gaze(0, '#nb'); for (let k = 0; k < 5; k++) owner.pose('R', 0.2 + k * 0.4, k % 2 ? 'deskW2' : 'deskW', 0.18);
    owner.gaze(1.4, '@buyer').pose('R', 2.0, 'down', 0.3); P.pen.go(1.9, 2.2, at(650, 522, 60), 10); owner.gaze(c1 - 0.6, [tbx, 520, 'w']).gaze(c1 + 0.6, '#p1').pose('R', c1 + 0.8, 'give', 0.3).pose('R', c1 + 1.5, 'down', 0.3);
    owner.gaze(c2, '#p2').pose('R', c2 + 0.5, 'give', 0.3).pose('R', c2 + 1.2, 'down', 0.3).pose('LR', cNeck, 'front', 0.4).gaze(cNeck, '@buyer');
    owner.expr(0, 'flat', 0).expr(c1, 'worry', 1);
    // waiter_a: table plan in the left hand, points at the table behind, then waits for the answer
    wa.pose('L', 0, 'hold', 0.01).gaze(0, '@owner').expr(0, 'flat', 1);
    KIT.go(wa, 1.8, 2.9, 1020, -1);
    wa.turn(c1 - 0.8, 1, 0.3).gaze(c1 - 0.7, [tbx, 520, 'w']).pose('R', c1 - 0.6, 'point', 0.3).pose('R', c1 + 0.6, 'down', 0.3).turn(c1 + 0.6, -1, 0.3).gaze(c1 + 0.7, '@owner').pose('L', c1 + 0.8, 'front', 0.3);
    // buyer: the order sheet, second in the queue
    buyer.pose('R', 0, 'hold', 0.01).gaze(0, '@owner').expr(0, 'flat', 1);
    KIT.go(buyer, 1.0, 2.0, 790, -1); buyer.pose('R', c2 - 0.5, 'front', 0.3).pose('R', cNeck + 0.3, 'down', 0.4);
    const N = { q1: show(pin('?', head('wa', -72), { size: 58, fg: RED }), c1), q2: show(pin('?', head('buyer', -72), { size: 58, fg: RED }), c2) };
    return {
      bg: SC.room() + SC.window(480, 230) + SC.window(1000, 230) + SC.stove(300, 300, 3) + SC.table(tbx, 180, 548) + SC.plant(1460),
      fg: SC.counter(600, 260, 560),
      actors: { owner, wa, buyer }, props: P, pins: N,
      focus: [{ t: 0, ids: ['owner', 310], pad: 160 }, { t: 1.0, ids: ['owner', 790], pad: 220 }, { t: c1 - 0.9, ids: V ? [1020, tbx + 60] : ['owner', tbx], pad: V ? 220 : 140 }, { t: c2 - 0.5, ids: ['owner', 790], pad: 200 }, { t: cNeck, ids: [V ? 300 : 190], pad: 200 }, { t: cOwner - 0.6, ids: V ? [440, 1020] : ['owner', 1020], pad: V ? 130 : 200 }],
      kpis: [],
    };
  });

  // =============================================================== 2 idea: giving the work is not giving the authority; seven levels
  SD.defScene('idea', ({ L, V, T }) => {
    const cAuth = T('อำนาจ'), cName = T('Delegation', 'เดลิเกชัน'), c7 = T('7', 'เจ็ด'), cOwn = T('ตัดสินเอง'), cTeam = T('ทีมตัดสินใจ', 'ทีมตัด');
    const owner = actor('owner', 470), lead = actor('lead', 640, { face: -1 }), lx = V ? 910 : 1000, ly = 400;
    const P = {};
    P.list = prop('paper', { w: 62, h: 78, label: ['รายการ', 'ซื้อ'], fs: 16, z: 3 }, hand('owner', 'L', 0, -24));
    P.pen = prop('pen', { scale: 1.3, z: 4 }, hand('owner', 'R', -6, -8, -30));
    P.ladder = prop('custom', { svg: ladderSvg(), z: 1, update: (el, t) => { for (let i = 1; i <= 7; i++) { const g = el.pi.querySelector('.rg' + i), a = seg(t, c7 + (i - 1) * 0.16, c7 + (i - 1) * 0.16 + 0.25); g.style.opacity = (0.25 + 0.75 * a).toFixed(2); } } }, at(lx, ly));
    P.tokO = prop('custom', { z: 3, hidden: true, svg: '<circle r="22" style="fill:' + COL.owner + ';stroke:' + INK + ';stroke-width:5"/>' }, at(lx - 110, rungY(ly, 1))); P.tokO.appear(cOwn);
    P.tokT = prop('custom', { z: 3, hidden: true, svg: '<circle cx="-16" r="16" style="fill:' + COL.lead + ';stroke:' + INK + ';stroke-width:4"/><circle cx="16" r="16" style="fill:' + COL.buyer + ';stroke:' + INK + ';stroke-width:4"/><circle cy="-22" r="16" style="fill:' + COL.chef + ';stroke:' + INK + ';stroke-width:4"/>' }, at(lx + 110, rungY(ly, 7))); P.tokT.appear(cTeam);
    P.arrow = prop('custom', { z: 2, svg: '<path class="ar" pathLength="100" d="M-110 140 Q-190 -20 -110 -160 L-124 -140 M-110 -160 L-92 -144" style="fill:none;stroke:' + RED + ';stroke-width:8;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100 100;stroke-dashoffset:100"/>', update: (el, t) => { el.pi.querySelector('.ar').style.strokeDashoffset = (100 * (1 - eo(seg(t, cOwn, cTeam + 1.0)))).toFixed(1); } }, at(lx, ly));
    // hand the list over; the pen of approval stays in the owner's hand
    KIT.pass(owner, 'L', lead, 'R', P.list, 0.8, 1.3, hand('lead', 'R', 0, -24));
    owner.pose('R', 0, 'high', 0.3).gaze(0, '@lead'); lead.gaze(0, '@owner').gaze(1.5, '#pen'); lead.pose('R', 1.9, 'front', 0.3).pose('R', cAuth + 1.0, 'hold', 0.3);
    owner.gaze(1.9, '#pen').gaze(cAuth + 0.8, '@lead');
    owner.pose('R', cAuth + 1.0, 'down', 0.4); P.pen.vanish(cAuth + 1.2);
    lead.turn(cName - 0.4, 1, 0.3).gaze(cName - 0.3, [lx, ly, 'w']); owner.gaze(cName - 0.3, [lx, ly, 'w']); owner.pose('R', cName, 'point', 0.4).pose('R', cTeam + 1.2, 'down', 0.4);
    owner.expr(0, 'flat', 0); lead.expr(0, 'flat', 0).expr(1.8, 'worry', 1).expr(cAuth + 1.0, 'smile', 0);
    const N = { q: show(pin('?', head('lead', -86), { size: 58, fg: RED }), 2.0, cAuth + 1.0) };
    return {
      bg: SC.room() + SC.window(280, 230) + SC.plant(V ? 1180 : 780) + SC.window(1250, 230),
      actors: { owner, lead }, props: P, pins: N,
      focus: [{ t: 0, ids: ['owner', 'lead'], pad: 160 }, { t: cName - 0.5, ids: V ? ['owner', lx + 150] : [640, 860, 1140], pad: V ? 125 : 140, tr: 1.2 }],
      kpis: [{ text: 'Delegation Levels', t: cName, row: 0, size: V ? 64 : 72, core: true }, { text: '7 ระดับ', color: 'red', t: c7, row: 1, core: true }],
    };
  });

  // =============================================================== 3 tell / explain / ask: three short events
  SD.defScene('tell', ({ L, V, T }) => {
    const cTell = T('บอกให้ทำ', 'บอก'), cSell = T('อธิบาย'), cAsk = T('ถามความเห็น', 'ความเห็น'), cOwnPick = T('เลือกเอง'), cShift = T('เปลี่ยนเวลา', 'เวลาทำงาน');
    const owner = actor('owner', 440, { face: -1 }), chef = actor('chef', 330, { face: -1, ph: 1 }), lead = actor('lead', 1250, { face: -1 });
    const P = {}, sbx = 1300;
    P.box = prop('box', { w: 38, h: 28, label: 'ผัก', fs: 16, z: 3 }, hand('chef', 'R', 0, -20));
    P.mold = prop('custom', { z: 4, svg: '<circle cx="-12" cy="-6" r="9" style="fill:#7BA05B"/><circle cx="10" cy="-12" r="7" style="fill:#7BA05B"/><circle cx="4" cy="6" r="8" style="fill:#5E8A43"/>' }, { p: 'box', dx: 0, dy: -4 });
    P.x = prop('custom', { z: 5, hidden: true, svg: '<path d="M-30 -30 L30 30 M30 -30 L-30 30" style="stroke:' + RED + ';stroke-width:9;stroke-linecap:round"/>' }, { p: 'box', dx: 0, dy: 0 }); P.x.appear(cTell + 0.6);
    for (let i = 0; i < 4; i++) P['tk' + i] = prop('ticket', { scale: 0.85, z: 2 }, at(690 + i * 40, 330));
    // the owner re-orders the tickets and explains why
    P.tk0.go(cSell + 0.1, cSell + 0.4, hand('owner', 'R', 0, -20), 0); P.tk0.go(cSell + 0.5, cSell + 0.8, at(810, 330), 30); P.tk3.go(cSell + 0.8, cSell + 1.1, at(690, 330), 20);
    // shift board
    const board = '<rect x="' + (sbx - 150) + '" y="250" width="300" height="230" rx="10" style="fill:#fff;stroke:' + INK + ';stroke-width:6"/><path d="M' + (sbx - 150) + ' 305 H' + (sbx + 150) + ' M' + (sbx - 20) + ' 250 V480 M' + (sbx - 150) + ' 392 H' + (sbx + 150) + '" style="stroke:' + INK + ';stroke-width:4"/><text x="' + (sbx - 85) + '" y="287" style="font-size:22px;font-weight:700;fill:#5A6270;text-anchor:middle">ครัว</text><text x="' + (sbx + 65) + '" y="287" style="font-size:22px;font-weight:700;fill:#5A6270;text-anchor:middle">ล้างจาน</text><text x="' + (sbx - 85) + '" y="355" style="font-size:20px;font-weight:700;fill:' + INK + ';text-anchor:middle">เช้า</text><text x="' + (sbx - 85) + '" y="440" style="font-size:20px;font-weight:700;fill:' + INK + ';text-anchor:middle">บ่าย</text>';
    P.blk = prop('custom', { z: 3, svg: '<rect x="-48" y="-26" width="96" height="52" rx="8" style="fill:' + BLU + ';stroke:' + INK + ';stroke-width:4"/>' }, at(sbx + 65, 348));
    P.blk.go(cShift + 0.1, cShift + 0.9, at(sbx + 65, 435), 14);
    // opinion cards: the lead's and the chef's, handed to the owner before the owner picks
    P.op1 = prop('paper', { w: 56, h: 66, label: ['ความ', 'เห็น'], fs: 15, fill: '#BFE5CC', z: 4, hidden: true }, hand('lead', 'L', 0, -22));
    P.op2 = prop('paper', { w: 56, h: 66, label: ['ความ', 'เห็น'], fs: 15, fill: '#FFE680', z: 4, hidden: true }, hand('chef', 'R', 0, -22));
    // A: stop at once
    chef.pose('R', 0, 'hold', 0.01).gaze(0, '#box'); owner.gaze(0, '#box').pose('R', cTell - 0.3, 'front', 0.3).pose('R', cTell + 1.2, 'down', 0.4);
    chef.pose('R', cTell + 0.6, 'low', 0.4); P.box.go(cTell + 0.7, cTell + 1.4, at(250, 600), 10); P.box.vanish(cTell + 1.4, 0.2); P.mold.vanish(cTell + 1.4, 0.2);
    // B: the chef goes to the ticket rail; the owner follows and explains the new queue
    KIT.go(chef, cTell + 1.4, cSell - 0.5, 880, 1); chef.turn(cSell - 0.5, -1, 0.3).pose('R', cTell + 1.5, 'down', 0.3);
    KIT.go(owner, cTell + 1.6, cSell - 0.2, 720, 1); owner.gaze(cTell + 1.7, '#tk1'); chef.gaze(cTell + 1.5, [880, 400, 'w']).gaze(cSell - 0.4, '@owner');
    owner.pose('R', cSell - 0.1, 'point', 0.25).pose('R', cSell + 0.1, 'give', 0.25).pose('R', cSell + 1.0, 'down', 0.25);
    chef.pose('R', cSell + 0.9, 'chest', 0.3).pose('R', cAsk - 0.1, 'down', 0.3);
    // C: the lead comes over; the owner points at the shift board and asks; the chef and the lead hand in opinion cards; the owner picks
    KIT.go(lead, cSell + 0.2, cSell + 1.3, 1020, -1); lead.gaze(0, [sbx, 380, 'w']).gaze(cSell + 0.3, '@owner');
    owner.gaze(cAsk - 0.6, [sbx, 380, 'w']).pose('R', cAsk - 0.5, 'point', 0.3).pose('R', cAsk + 0.3, 'down', 0.3);
    P.op2.appear(cAsk - 0.1); P.op1.appear(cAsk + 0.2); chef.pose('R', cAsk, 'hold', 0.2); lead.pose('L', cAsk + 0.2, 'hold', 0.2);
    owner.gaze(cAsk + 0.3, '@chef');
    KIT.pass(chef, 'R', owner, 'L', P.op2, cAsk + 0.5, cAsk + 0.9, hand('owner', 'L', 0, -22));
    KIT.pass(lead, 'L', owner, 'L', P.op1, cAsk + 1.0, cAsk + 1.5, hand('owner', 'L', 12, -34));
    owner.gaze(cAsk + 1.0, '@lead').gaze(cAsk + 1.6, '#op2');
    chef.gaze(cAsk + 1.0, '#op2'); lead.gaze(cAsk + 1.6, '#op1');
    P.op1.vanish(cOwnPick + 0.3, 0.2); P.op2.vanish(cOwnPick + 0.35, 0.2);
    owner.pose('L', cOwnPick + 0.3, 'down', 0.3).pose('R', cOwnPick + 0.4, 'high', 0.3).pose('R', cShift + 1.2, 'down', 0.4);
    owner.gaze(cOwnPick + 0.4, [sbx, 380, 'w']); lead.gaze(cOwnPick + 0.5, [sbx, 380, 'w']); chef.gaze(cOwnPick + 0.6, [sbx, 380, 'w']);
    chef.expr(0, 'worry', 1).expr(cTell + 1.2, 'flat', 0); owner.expr(0, 'flat', 1); lead.expr(0, 'flat', 0).expr(cShift + 0.9, 'smile', 0);
    const N = { tell: show(pin('บอก', at(220, 360), { size: 44, bg: YEL }), cTell + 0.1, V ? cTell + 1.3 : cTell + 2.0), sell: show(pin('อธิบาย', at(760, 270), { size: 44, bg: '#BFD6F2' }), cSell, V ? cAsk - 0.55 : cSell + 2.4), ask: show(pin('ปรึกษา', V ? at(800, 205) : at(sbx, 222), { size: 44, bg: '#BFE5CC' }), cAsk - 0.3, V ? cOwnPick - 0.3 : undefined) };
    return {
      bg: SC.room() + SC.window(560, 230) + SC.fridge(180, true) + SC.rail(660, 260) + SC.counter(790, 220, 548) + board + SC.plant(1000),
      actors: { owner, chef, lead }, props: P, pins: N,
      focus: [{ t: 0, ids: [330, 440], pad: 150 }].concat(V ? [{ t: cTell + 1.3, ids: ['chef', 'owner'], pad: 200, tr: 0.6 }, { t: cSell - 0.6, ids: [700, 880], pad: 160 }] : [{ t: cTell + 1.6, ids: ['chef', 'owner', 1260], pad: 260, tr: 0.9 }, { t: cSell - 0.6, ids: [700, 1260], pad: 140 }]).concat(V ? [{ t: cAsk - 0.9, ids: [680, 1100], pad: 120, tr: 1.2 }, { t: cOwnPick - 0.2, ids: [655, 1445], pad: 60, tr: 1.2, dy: -30 }] : [{ t: cAsk - 0.9, ids: [700, 1450], pad: 140, tr: 1.2, dy: -50 }]),
      kpis: [],
    };
  });

  // =============================================================== 4 levels 4-7 on one board: owner and lead place task cards and point at who decides
  SD.defScene('ladder', ({ L, V, T }) => {
    const cAgree = T('ตัดสินใจร่วม', 'ร่วมกัน'), cAdv = T('คำแนะนำ', 'แนะนำ'), cInq = T('แล้วค่อยถามผล', 'ถามผล'), cDel = T('มอบอำนาจ', 'เต็ม'), cNot = T('ไม่ต้องผลัก', 'ผลัก');
    const owner = actor('owner', 560), lead = actor('lead', V ? 1400 : 1240, { face: -1 });
    const P = {}, bx0 = 700, cw = 140, cx = (i) => bx0 + cw / 2 + i * cw, cy = 318;   // columns for levels 4, 5, 6, 7
    let board = R(bx0, 196, cw * 4, 190, '#fff', ';stroke:' + INK + ';stroke-width:6') + R(bx0 - 8, 386, cw * 4 + 16, 12, WOOD, ';stroke:' + INK + ';stroke-width:4');
    for (let i = 1; i < 4; i++) board += '<path d="M' + (bx0 + i * cw) + ' 196 V386" style="stroke:' + INK + ';stroke-width:3"/>';
    board += '<path d="M' + bx0 + ' 252 H' + (bx0 + 4 * cw) + '" style="stroke:' + INK + ';stroke-width:3"/>';
    // level headers: a number per column, lit when its card lands
    const cue = [cAgree, cAdv, cInq, cDel];
    P.hdr = prop('custom', { z: 1, svg: [0, 1, 2, 3].map((i) => '<g class="h' + i + '"><circle cx="' + (cx(i) - bx0 - 2 * cw) + '" cy="0" r="20" style="fill:#fff;stroke:' + INK + ';stroke-width:4"/>' + T0(cx(i) - bx0 - 2 * cw, 9, 26, String(4 + i)) + '</g>').join(''), update: (el, t) => { [0, 1, 2, 3].forEach((i) => { el.pi.querySelector('.h' + i + ' circle').style.fill = t >= cue[i] + 0.2 ? YEL : '#fff'; }); } }, at(bx0 + 2 * cw, 224));
    // task cards (owner holds levels 4-5, the lead 6-7), each placed in its column
    const card = (lbl) => ({ w: 116, h: 64, label: [lbl], fs: 22, z: 4 });
    P.c4 = prop('paper', Object.assign(card('แบ่งโซน'), { hidden: true }), hand('owner', 'R', 0, -26));
    P.c5 = prop('paper', Object.assign(card('วางของ'), { hidden: true }), hand('owner', 'R', 0, -26));
    P.c6 = prop('paper', Object.assign(card('จัดกะ'), { hidden: true }), hand('lead', 'R', 0, -26));
    P.c7 = prop('paper', Object.assign(card('จัดโต๊ะ'), { hidden: true }), hand('lead', 'R', 0, -26));
    // who decides: coloured dots under each card (owner blue, lead green)
    P.d4 = prop('custom', { z: 5, hidden: true, svg: dot(COL.owner, -16) + dot(COL.lead, 16) }, at(cx(0), 366)); P.d5 = prop('custom', { z: 5, hidden: true, svg: dot(COL.lead) }, at(cx(1), 366));
    P.d6 = prop('custom', { z: 5, hidden: true, svg: dot(COL.lead) }, at(cx(2), 366)); P.d7 = prop('custom', { z: 5, hidden: true, svg: dot(COL.lead) }, at(cx(3), 366));
    // "not everything goes to 7": an arrow pushing every card to the last column, crossed out
    P.no = prop('custom', { z: 6, hidden: true, svg: '<path d="M' + (-1.5 * cw) + ' 0 H' + (1.4 * cw) + ' M' + (1.4 * cw - 22) + ' -20 L' + (1.4 * cw) + ' 0 L' + (1.4 * cw - 22) + ' 20" style="fill:none;stroke:' + RED + ';stroke-width:9;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:18 12"/><path d="M-34 -34 L34 34 M34 -34 L-34 34" style="stroke:' + RED + ';stroke-width:12;stroke-linecap:round"/>' }, at(bx0 + 2 * cw, 170));
    P.no.appear(cNot + 0.1);
    // 4 agree: the owner places the card, owner and lead point at each other
    KIT.go(owner, cAgree - 1.0, cAgree - 0.2, 690, 1); P.c4.appear(cAgree - 0.6); owner.pose('R', cAgree - 0.6, 'hold', 0.2);
    KIT.place(owner, 'R', P.c4, cAgree, cAgree + 0.5, at(cx(0), cy), 10); P.d4.appear(cAgree + 0.7);
    owner.gaze(0, '@lead').gaze(cAgree - 0.6, [cx(0), cy, 'w']).gaze(cAgree + 0.6, '@lead'); lead.gaze(0, [cx(1), cy, 'w']).gaze(cAgree + 0.4, '@owner');
    owner.pose('R', cAgree + 0.6, 'point', 0.3).pose('R', cAdv - 0.9, 'down', 0.3); lead.pose('R', cAgree + 0.6, 'point', 0.3).pose('R', cAdv - 0.6, 'down', 0.3);
    // 5 advise: the owner places the card, then points at the lead who chooses
    KIT.go(owner, cAdv - 0.8, cAdv - 0.1, 830, 1); P.c5.appear(cAdv - 0.5); owner.pose('R', cAdv - 0.5, 'hold', 0.2);
    KIT.place(owner, 'R', P.c5, cAdv + 0.1, cAdv + 0.6, at(cx(1), cy), 10); P.d5.appear(cAdv + 1.2);
    owner.gaze(cAdv - 0.4, [cx(1), cy, 'w']).gaze(cAdv + 0.7, '@lead').pose('R', cAdv + 0.9, 'point', 0.3).pose('R', cInq - 0.8, 'down', 0.3);
    lead.gaze(cAdv, [cx(1), cy, 'w']).pose('R', cAdv + 0.9, 'chest', 0.3).pose('R', cInq - 1.6, 'down', 0.3);
    // 6 decide, report later: the lead places the card, the owner asks for the result afterwards
    KIT.go(lead, cInq - 1.4, cInq - 0.2, 1010, -1); P.c6.appear(cInq - 0.6); lead.pose('R', cInq - 0.6, 'hold', 0.2);
    KIT.place(lead, 'R', P.c6, cInq, cInq + 0.5, at(cx(2), cy), 10); P.d6.appear(cInq + 0.6);
    lead.gaze(cInq - 0.6, [cx(2), cy, 'w']).gaze(cInq + 0.6, '@owner'); owner.gaze(cInq - 0.5, [cx(2), cy, 'w']).gaze(cInq + 0.5, '@lead');
    owner.pose('L', cInq + 0.5, 'ear', 0.3).pose('L', cDel - 0.4, 'down', 0.3); lead.pose('R', cInq + 0.9, 'chest', 0.3).pose('R', cDel - 0.9, 'down', 0.3);
    // 7 full authority within the frame: the lead places the last card and points at self
    KIT.go(lead, cDel - 0.8, cDel - 0.1, 1270, 1); lead.turn(cDel - 0.2, -1, 0.3); P.c7.appear(cDel - 0.5); lead.pose('R', cDel - 0.5, 'hold', 0.2);
    KIT.place(lead, 'R', P.c7, cDel + 0.1, cDel + 0.6, at(cx(3), cy), 10); P.d7.appear(cDel + 0.8);
    lead.gaze(cDel - 0.5, [cx(3), cy, 'w']).pose('R', cDel + 1.0, 'chest', 0.3).pose('L', cDel + 1.0, 'chest', 0.3).gaze(cDel + 1.0, '@owner');
    owner.gaze(cDel, [cx(3), cy, 'w']);
    // the wide shot: four cards in four columns, not all pushed to 7
    lead.pose('LR', cNot - 0.2, 'down', 0.3).gaze(cNot, [bx0 + 2 * cw, 200, 'w']); owner.gaze(cNot, [bx0 + 2 * cw, 200, 'w']).pose('R', cNot + 0.2, 'front', 0.3);
    owner.expr(0, 'smile', 0); lead.expr(0, 'smile', 0);
    return {
      bg: SC.room() + SC.window(330, 230) + SC.plant(470) + board + SC.window(1500, 230) + SC.plant(1620),
      actors: { owner, lead }, props: P, pins: { res: show(pin('ผล?', head('owner', -12, -110), { size: 36, bg: '#BFE5CC' }), cInq + 0.6, cDel - 0.3) },
      focus: [{ t: 0, ids: [560, V ? 1400 : 1240], pad: 160, dy: -40 }, { t: cAgree - 1.1, ids: [650, 1000], pad: 200, dy: -40 }, { t: cAdv - 0.9, ids: [760, 1120], pad: 200, dy: -40 }, { t: cInq - 1.0, ids: V ? [600, 1330] : [800, 1160], pad: V ? 150 : 200, dy: -40 }, { t: cDel - 1.0, ids: V ? [600, 1330] : [960, 1320], pad: V ? 150 : 200, dy: -40 }, { t: cNot - 0.2, ids: [640, 1320], pad: 220, tr: 1.2, dy: -40 }],
      kpis: [],
    };
  });

  // =============================================================== 5 rules: tables yes, ingredients within budget, big purchases still ask
  SD.defScene('rules', ({ L, V, T }) => {
    const cTable = T('จัดโต๊ะ'), cBudget = T('อยู่ในงบ', 'ในงบ'), cBig = T('ลงทุนใหญ่', 'ใหญ่'), cApp = T('ขออนุมัติ', 'ขออนุ'), cBack = T('แจ้งกลับ', 'เมื่อไหร่'), cRisk = T('ความเสี่ยง', 'เสี่ยง'), cReady = T('ความพร้อม', 'พร้อม');
    const owner = actor('owner', 360), wa = actor('waiter_a', 1160), buyer = actor('buyer', 780, { ph: 2 });
    const P = {};
    P.nb = prop('notebook', { scale: 0.45, z: 2 }, at(340, 536)); P.pen = prop('pen', { scale: 0.8, z: 4 }, hand('owner', 'R', -6, -8, -30));
    // approval tray on the owner's desk
    P.tray = prop('custom', { z: 2, svg: '<path d="M-60 -14 H60 L52 20 H-52 Z" style="fill:#C9D3DD;stroke:' + INK + ';stroke-width:5;stroke-linejoin:round"/>' + T0(0, 12, 19, 'ขออนุมัติ') }, at(500, 528));
    P.lt = prop('sign', { label: 'โต๊ะ', fs: 20, z: 3 }, hand('wa', 'R', 0, -10)); P.lt2 = prop('sign', { label: 'โต๊ะ', fs: 20, z: 3 }, hand('wa', 'L', 0, -10));
    P.bg = prop('paper', { w: 62, h: 78, label: ['งบ'], fs: 22, z: 3 }, hand('buyer', 'L', 0, -24)); P.list = prop('paper', { w: 62, h: 78, label: ['รายการ', 'ซื้อ'], fs: 16, z: 3 }, hand('buyer', 'R', 0, -24));
    P.out = prop('custom', { z: 2, svg: '<path d="M-46 -8 H46 L40 16 H-40 Z" style="fill:#BFE5CC;stroke:' + INK + ';stroke-width:5;stroke-linejoin:round"/>' + T0(0, 44, 20, 'ส่งสั่งซื้อ') }, at(930, 534));
    P.big = prop('paper', { w: 70, h: 84, label: ['ใบซื้อ', 'เตาใหญ่'], fs: 15, fill: '#FFE680', z: 3, hidden: true }, hand('buyer', 'R', 0, -24));
    P.ok = prop('check', { z: 5, hidden: true, scale: 0.7 }, at(740, 330)); P.ok.appear(cBudget - 0.2); P.ok.vanish(cBig + 0.6);
    P.sl = prop('custom', { z: 3, svg: '<rect x="-110" y="-46" width="220" height="100" rx="10" style="fill:#fff;stroke:' + INK + ';stroke-width:5"/><text x="-96" y="-14" style="font-size:20px;font-weight:700;fill:' + RED + '">ความเสี่ยง</text><path d="M-96 6 H96" style="stroke:#B9AFA2;stroke-width:8;stroke-linecap:round"/><circle class="k1" cx="-96" cy="6" r="11" style="fill:' + RED + ';stroke:' + INK + ';stroke-width:3"/><text x="-96" y="38" style="font-size:20px;font-weight:700;fill:' + GRN + '">ความพร้อม</text><path d="M-96 46 H96" style="stroke:#B9AFA2;stroke-width:8;stroke-linecap:round"/><circle class="k2" cx="-96" cy="46" r="11" style="fill:' + GRN + ';stroke:' + INK + ';stroke-width:3"/>', hidden: true, update: (el, t) => { el.pi.querySelector('.k1').setAttribute('cx', (-96 + 150 * eo(seg(t, cRisk, cRisk + 0.8))).toFixed(1)); el.pi.querySelector('.k2').setAttribute('cx', (-96 + 120 * eo(seg(t, cReady, cReady + 0.8))).toFixed(1)); } }, at(600, 290)); P.sl.appear(cRisk - 0.3);
    owner.pose('L', 0, 'chest', 0.01).gaze(0, '#nb'); for (let k = 0; k < 10; k++) owner.pose('R', 0.2 + k * 0.5, k % 2 ? 'deskW2' : 'deskW', 0.2);
    // tables: waiter_a sets both signs, no asking
    wa.pose('LR', 0, 'hold', 0.01).gaze(0, [1220, 520, 'w']);
    P.lt.go(cTable + 0.3, cTable + 0.8, at(1200, 520), 18); P.lt2.go(cTable + 0.8, cTable + 1.3, at(1270, 520), 18); wa.pose('R', cTable + 0.1, 'give', 0.3).pose('R', cTable + 0.8, 'down', 0.3); wa.pose('L', cTable + 0.6, 'give', 0.3).pose('L', cTable + 1.3, 'down', 0.3);
    wa.expr(0, 'smile', 0);
    // buyer checks the budget, then sends the list
    buyer.pose('LR', 0, 'hold', 0.01).gaze(0, '#bg').gaze(cBudget - 0.1, '#out');
    buyer.pose('L', cBudget + 0.3, 'down', 0.3); P.bg.vanish(cBudget + 0.3, 0.2);
    KIT.place(buyer, 'R', P.list, cBudget + 0.1, cBudget + 0.6, at(930, 512), 24);
    // the big purchase card goes to the owner's approval tray
    P.big.appear(cBig + 0.4); buyer.pose('R', cBig + 0.3, 'hold', 0.3).gaze(cBig + 0.4, '@owner');
    P.pen.go(cBig + 0.4, cBig + 0.7, at(392, 522, 60), 10); KIT.go(buyer, cBig + 0.6, cBig + 1.8, 600, -1); KIT.go(owner, cBig + 0.7, cBig + 1.3, 430, 1); owner.gaze(cBig + 0.7, '@buyer');
    KIT.pass(buyer, 'R', owner, 'R', P.big, cApp + 0.4, cApp + 0.9, hand('owner', 'R', 0, -24));
    KIT.place(owner, 'R', P.big, cApp + 1.3, cApp + 1.8, at(500, 506, -6), 16); owner.gaze(cApp + 1.0, '#tray');
    owner.expr(0, 'flat', 0).expr(cApp + 1.8, 'smile', 0); buyer.expr(0, 'flat', 0).expr(cApp + 1.0, 'smile', 0);
    owner.gaze(cRisk - 0.3, [600, 290, 'w']); buyer.gaze(cRisk - 0.2, [600, 290, 'w']);
    const N = { back: show(pin('แจ้งกลับ', head('owner', -84, V ? 75 : -50), { size: 40, bg: '#BFD6F2' }), cBack, cRisk - 0.35) };
    return {
      bg: SC.room() + SC.window(560, 230) + SC.window(900, 230) + SC.table(1235, 300, 548) + SC.plant(1060) + SC.counter(930, 120, 552),
      fg: SC.counter(400, 320, 560),
      actors: { owner, wa, buyer }, props: P, pins: N,
      focus: [{ t: 0, ids: [1160, 1270], pad: 200 }, { t: cBudget - 0.7, ids: V ? [740, 960] : [800, 1020], pad: 200, tr: 1.1 }, { t: cBig + 0.2, ids: [430, 780], pad: 160, tr: 1.2 }, { t: cRisk - 0.4, ids: [400, 660], pad: 220 }],
      kpis: [],
    };
  });

  // =============================================================== 6 close: fewer approvals, yet the Saturday order sheet was never sent; who owns it?
  SD.defScene('close', ({ L, V, T }) => {
    const cLess = T('ขออนุมัติน้อยลง', 'น้อยลง'), cSat = T('วันเสาร์'), cEmpty = T('วัตถุดิบกลับไม่มา', 'ไม่มา'), cAll = T('ทุกคนตัดสินใจได้', 'ตัดสินใจ'), cWho = T('ใครต้องดู', 'ใคร'), cNext = T('ตอนหน้า'), cName = T('เข็มทิศ', 'เข็ม');
    const owner = actor('owner', 420), chef = actor('chef', 900, { face: 1 }), buyer = actor('buyer', 1030, { face: -1, ph: 1 });
    const P = {};
    P.nb = prop('notebook', { scale: 0.45, z: 2 }, at(420, 536));
    P.ph = prop('phone', { z: 2, update: (el, t) => { el.pi.querySelector('.scr').style.fill = '#E3E3E3'; } }, at(560, 515)); P.mute = prop('custom', { z: 3, svg: '<path d="M-12 -8 H-4 L8 -18 V18 L-4 8 H-12 Z" style="fill:' + INK + '"/><path d="M14 -12 L30 12 M30 -12 L14 12" style="stroke:' + RED + ';stroke-width:6;stroke-linecap:round"/>', scale: 0.8 }, at(560, 470));
    // the order sheet lies unsent on the table between the chef and the buyer
    P.list = prop('paper', { w: 70, h: 86, label: ['รายการ', 'สั่งของ'], fs: 16, z: 3 }, at(965, 515));
    P.sat = prop('sign', { label: 'เสาร์', fs: 34, fill: YEL, z: 2, hidden: true }, at(965, 330)); P.sat.appear(cSat); P.sat.vanish(cWho - 0.1, 0.2);
    owner.pose('L', 0, 'chest', 0.01).gaze(0, '#nb'); for (let k = 0; k < 3; k++) owner.pose('R', 0.2 + k * 0.5, k % 2 ? 'deskW2' : 'deskW', 0.2);
    owner.gaze(cLess + 0.3, '#ph');
    // the owner walks over and looks at the empty fridge and shelf
    owner.pose('LR', cLess + 0.7, 'down', 0.3); KIT.go(owner, cLess + 0.9, cEmpty + 0.3, 1220, 1); owner.gaze(cSat - 0.2, [1400, 470, 'w']).expr(cEmpty, 'worry', 1);
    owner.pose('R', cEmpty + 0.4, 'point', 0.3).pose('R', cAll, 'down', 0.3).turn(cWho, -1, 0.3);
    chef.gaze(0, '#list'); buyer.gaze(0, '#list');
    chef.pose('R', cWho - 0.3, 'point', 0.4).pose('R', cNext + 0.5, 'down', 0.4); buyer.pose('R', cWho - 0.1, 'point', 0.4).pose('R', cNext + 0.5, 'down', 0.4);
    chef.gaze(cWho, '@buyer').gaze(cWho + 0.8, '#list'); buyer.gaze(cWho, '@chef').gaze(cWho + 0.8, '#list');
    chef.pose('R', cAll, 'front', 0.3);
    owner.gaze(cWho + 0.2, '@buyer');
    owner.expr(0, 'smile', 0); chef.expr(0, 'flat', 1).expr(cWho, 'worry', 1); buyer.expr(0, 'flat', 1).expr(cWho, 'worry', 1);
    const N = { q1: show(pin('?', head('chef', -105), { size: 58, fg: RED }), cWho + 0.2), q2: show(pin('?', head('buyer', -72), { size: 58, fg: RED }), cWho + 0.4) };
    return {
      bg: SC.room() + SC.window(600, 230) + SC.fridge(1400, true) + SC.shelf(1560) + SC.plant(760) + SC.table(1000, 260, 548) + SC.window(1660, 230),
      fg: SC.counter(420, 260, 560),
      actors: { owner, chef, buyer }, props: P, pins: N,
      focus: [{ t: 0, ids: V ? ['owner', 560] : ['owner', 1060], pad: 200 }, { t: cSat - 0.2, ids: [880, 1440], pad: 160, tr: 1.2 }, { t: cWho - 0.4, ids: [880, 1240], pad: 200, tr: 1.0 }],
      kpis: [],
      end: { stamp: 'Delegation', next: { big: 'RACI ▶', sub: 'ใครต้องดูให้งานสำเร็จ?', icon: '<svg width="' + (V ? 210 : 190) + '" height="' + (V ? 210 : 190) + '" viewBox="0 0 200 200" style="flex:none">' + ['R', 'A', 'C', 'I'].map((l, i) => '<rect x="' + (14 + (i % 2) * 90) + '" y="' + (14 + Math.floor(i / 2) * 90) + '" width="76" height="76" rx="12" style="fill:' + ['#BFD6F2', '#F7C6BD', '#FFE680', '#BFE5CC'][i] + ';stroke:#1D2430;stroke-width:6"/><text x="' + (52 + (i % 2) * 90) + '" y="' + (66 + Math.floor(i / 2) * 90) + '" style="font-size:50px;font-weight:700;fill:#1D2430;text-anchor:middle">' + l + '</text>').join('') + '</svg>' }, origin: 'Management 3.0 · Jurgen Appelo (Delegation Poker)', tNext: cNext, tName: cName },
    };
  });
})();
