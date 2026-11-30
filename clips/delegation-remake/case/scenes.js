/* EP.7 Delegation Levels, remake from the short script (batch A). Same stage as EP.4/EP.6 (clips/_shared/stage*.js).
   Story: owner has delegated but the team still queues at his desk -> a pen of approval stays in his hand; the seven levels are a
   ladder with a marker from "owner decides" to "team decides" -> three short events: tell / explain / ask -> four more levels shown as
   small acts, a mini scale (1-7) over each -> the agreed bounds -> the next gap: nobody owns the Saturday delivery (next: RACI). */
(() => {
  const CF = window.CF, SD = CF.stage, KIT = CF.kit, K = CF.K, { clamp01, seg, eo, eio, lerp } = K;
  const { actor, prop, pin, show, head, hand, at, SC, C } = SD, { INK, CREAM, RED, YEL, GRN, BLU, PUR, ORG, TEAL, WOOD, GRY } = C, R = SD.R;
  const ST = ';stroke:' + INK + ';stroke-width:6';
  // seven-step scale, local origin = centre; n = highlighted step
  const scaleSvg = (n, w) => { w = w || 34; let s = ''; for (let i = 1; i <= 7; i++) s += '<rect x="' + ((i - 4) * (w + 4) - w / 2) + '" y="-20" width="' + w + '" height="40" rx="6" style="fill:' + (i === n ? YEL : i < n ? '#E3DDCF' : '#fff') + ';stroke:' + INK + ';stroke-width:4"/><text x="' + ((i - 4) * (w + 4)) + '" y="8" style="font-size:24px;font-weight:700;fill:' + INK + ';text-anchor:middle">' + i + '</text>'; return s; };
  const ladderSvg = () => { let s = '<path d="M-60 -180 V160 M60 -180 V160" style="stroke:' + INK + ';stroke-width:12;stroke-linecap:round"/>'; for (let i = 1; i <= 7; i++) { const y = 140 - (i - 1) * 50; s += '<g class="rg' + i + '"><path d="M-60 ' + y + ' H60" style="stroke:' + INK + ';stroke-width:10;stroke-linecap:round"/><circle cx="0" cy="' + y + '" r="17" style="fill:#fff;stroke:' + INK + ';stroke-width:4"/><text x="0" y="' + (y + 8) + '" style="font-size:22px;font-weight:700;fill:' + INK + ';text-anchor:middle">' + i + '</text></g>'; } return s; };
  const rungY = (ly, i) => ly + 140 - (i - 1) * 50;
  const bottle = () => '<path d="M-14 -50 H14 V-30 Q40 -10 40 20 V50 H-40 V20 Q-40 -10 -14 -30 Z" style="fill:#F7C6BD;stroke:' + RED + ';stroke-width:7;stroke-linejoin:round"/><rect x="-14" y="-62" width="28" height="14" rx="3" style="fill:' + RED + '"/>';

  // =============================================================== 1 hook: delegated, yet everyone queues at the owner's desk
  SD.defScene('hook', ({ L, V, T }) => {
    const cAll = T('คนมาถาม', 'ทั้งวัน'), c1 = T('จัดโต๊ะได้ไหม', 'จัดโต๊ะ'), c2 = T('สั่งของได้หรือยัง', 'สั่งของ'), cNeck = T('คอขวด'), cStove = T('ไม่ได้อยู่ที่เตา', 'ที่เตา'), cOwner = T('อยู่ที่เจ้าของ', 'เจ้าของร้าน');
    const owner = actor('owner', 600), cook = actor('chef', 310, { ph: 1 }), srv = actor('server', 1250, { face: -1 }), chef = actor('chef', 1350, { face: -1, ph: 1 }), buyer = actor('buyer', 1450, { face: -1 });
    const P = {};
    P.nb = prop('notebook', { scale: 0.42, z: 1 }, at(600, 530)); P.pen = prop('pen', { scale: 0.8, z: 4 }, hand('owner', 'R', -6, -8, -30));
    P.p1 = prop('paper', { w: 66, h: 80, label: ['ผัง', 'โต๊ะ'], fs: 18, z: 3 }, hand('srv', 'R', 0, -26)); P.p2 = prop('paper', { w: 66, h: 80, label: ['รายการ', 'ซื้อ'], fs: 16, z: 3 }, hand('chef', 'R', 0, -26)); P.p3 = prop('paper', { w: 70, h: 80, label: ['ใบเสนอ', 'ราคา'], fs: 15, z: 3 }, hand('buyer', 'R', 0, -26));
    P.pan = prop('pan', { scale: 0.7, z: 1 }, at(300, 508)); P.ok = prop('check', { z: 5, hidden: true, scale: 0.8 }, at(280, 400)); P.ok.appear(cStove);
    P.bottle = prop('custom', { svg: bottle(), z: 5, hidden: true, scale: 0.9 }, at(600, 330)); P.bottle.appear(cOwner - 0.2);
    P.ring = prop('custom', { z: 5, hidden: true, svg: '<ellipse class="rg" rx="150" ry="150" style="fill:none;stroke:' + RED + ';stroke-width:8;stroke-dasharray:22 14"/>', update: (el, t) => el.pi.querySelector('.rg').setAttribute('transform', 'rotate(' + (t * 40).toFixed(1) + ')') }, at(800, 480)); P.ring.appear(cOwner);
    owner.pose('L', 0, 'chest', 0.01).gaze(0, '#nb'); for (let k = 0; k < 6; k++) owner.pose('R', 0.2 + k * 0.4, k % 2 ? 'deskW2' : 'deskW', 0.18);
    srv.pose('R', 0, 'hold', 0.01); chef.pose('R', 0, 'hold', 0.01); buyer.pose('R', 0, 'hold', 0.01);
    owner.expr(0, 'flat', 0).expr(c1, 'worry', 1); [srv, chef, buyer].forEach((a) => a.expr(0, 'flat', 1)); cook.expr(0, 'smile', 0);
    KIT.go(srv, 1.0, 2.0, 760, -1); KIT.go(chef, 1.8, 2.8, 880, -1); KIT.go(buyer, 2.6, 3.6, 1000, -1);
    owner.gaze(1.4, '@srv').pose('R', 2.0, 'down', 0.3).gaze(c1, '#p1').gaze(c2, '#p2').gaze(c2 + 1.0, '#p3').pose('LR', cNeck, 'front', 0.4);
    [srv, chef, buyer].forEach((a, i) => { a.gaze(0, '@owner'); a.pose('R', [c1 - 0.6, c2 - 0.6, c2 + 0.4][i], 'front', 0.3); });
    cook.gaze(0, '#pan'); for (let k = 0; k < 12; k++) cook.pose('R', 0.3 + k * 0.5, k % 2 ? 'low' : 'front', 0.2);
    const N = { q1: show(pin('?', head('srv', -60), { size: 58, fg: RED }), c1), q2: show(pin('?', head('chef', -105), { size: 58, fg: RED }), c2), q3: show(pin('?', head('buyer', -60), { size: 58, fg: RED }), c2 + 1.0) };
    return {
      bg: SC.room() + SC.window(480, 230) + SC.window(1000, 230) + SC.stove(300, 300, 3) + SC.plant(1140),
      fg: SC.counter(600, 260, 560),
      actors: { owner, cook, srv, chef, buyer }, props: P, pins: N,
      focus: [{ t: 0, ids: ['owner', 310], pad: 160 }, { t: 1.0, ids: ['owner', 'srv'], pad: 200 }, { t: c2 - 0.4, ids: ['owner', 'buyer'], pad: 200 }, { t: cNeck, ids: ['cook'], pad: 200 }, { t: cOwner - 0.6, ids: ['owner', 'buyer'], pad: 220 }],
      kpis: [],
    };
  });

  // =============================================================== 2 idea: giving the work is not giving the authority; seven levels
  SD.defScene('idea', ({ L, V, T }) => {
    const cAuth = T('อำนาจ'), cName = T('Delegation', 'เดลิเกชัน'), c7 = T('7', 'เจ็ด'), cOwn = T('ตัดสินเอง'), cTeam = T('ทีมตัดสินใจ', 'ทีมตัด');
    const owner = actor('owner', 470), mgr = actor('manager', 640, { face: -1 }), lx = 1000, ly = 400;
    const P = {};
    P.list = prop('paper', { w: 62, h: 78, label: ['รายการ', 'ซื้อ'], fs: 16, z: 3 }, hand('owner', 'L', 0, -24));
    P.pen = prop('pen', { scale: 1.3, z: 4 }, hand('owner', 'R', -6, -8, -30));
    P.ladder = prop('custom', { svg: ladderSvg(), z: 1, update: (el, t) => { for (let i = 1; i <= 7; i++) { const g = el.pi.querySelector('.rg' + i), a = seg(t, c7 + (i - 1) * 0.16, c7 + (i - 1) * 0.16 + 0.25); g.style.opacity = (0.25 + 0.75 * a).toFixed(2); } } }, at(lx, ly));
    P.tokO = prop('custom', { z: 3, hidden: true, svg: '<circle r="22" style="fill:' + RED + ';stroke:' + INK + ';stroke-width:5"/>' }, at(lx - 110, rungY(ly, 1))); P.tokO.appear(cOwn);
    P.tokT = prop('custom', { z: 3, hidden: true, svg: '<circle cx="-16" r="16" style="fill:' + GRN + ';stroke:' + INK + ';stroke-width:4"/><circle cx="16" r="16" style="fill:' + BLU + ';stroke:' + INK + ';stroke-width:4"/><circle cy="-22" r="16" style="fill:' + YEL + ';stroke:' + INK + ';stroke-width:4"/>' }, at(lx + 110, rungY(ly, 7))); P.tokT.appear(cTeam);
    P.arrow = prop('custom', { z: 2, svg: '<path class="ar" pathLength="100" d="M-110 140 Q-190 -20 -110 -160 L-124 -140 M-110 -160 L-92 -144" style="fill:none;stroke:' + RED + ';stroke-width:8;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100 100;stroke-dashoffset:100"/>', update: (el, t) => { el.pi.querySelector('.ar').style.strokeDashoffset = (100 * (1 - eo(seg(t, cOwn, cTeam + 1.0)))).toFixed(1); } }, at(lx, ly));
    // hand the list over; the pen of approval stays in the owner's hand
    KIT.pass(owner, 'L', mgr, 'R', P.list, 0.8, 1.3, hand('mgr', 'R', 0, -24));
    owner.pose('R', 0, 'high', 0.3).gaze(0, '@mgr'); mgr.gaze(0, '@owner').gaze(1.5, '#pen'); mgr.pose('R', 1.9, 'front', 0.3).pose('R', cAuth + 1.0, 'hold', 0.3);
    owner.gaze(1.9, '#pen').gaze(cAuth + 0.8, '@mgr');
    owner.pose('R', cAuth + 1.0, 'down', 0.4); P.pen.vanish(cAuth + 1.2);
    mgr.turn(cName - 0.4, 1, 0.3).gaze(cName - 0.3, [lx, ly, 'w']); owner.gaze(cName - 0.3, [lx, ly, 'w']); owner.pose('R', cName, 'point', 0.4).pose('R', cTeam + 1.2, 'down', 0.4);
    owner.expr(0, 'flat', 0); mgr.expr(0, 'flat', 0).expr(1.8, 'worry', 1).expr(cAuth + 1.0, 'smile', 0);
    const N = { q: show(pin('?', head('mgr', -60), { size: 58, fg: RED }), 2.0, cAuth + 1.0) };
    return {
      bg: SC.room() + SC.window(280, 230) + SC.plant(780) + SC.window(1250, 230),
      actors: { owner, mgr }, props: P, pins: N,
      focus: [{ t: 0, ids: ['owner', 'mgr'], pad: 160 }, { t: cName - 0.5, ids: ['mgr', 860, 1140], pad: 140, tr: 1.2 }],
      kpis: [{ text: 'Delegation Levels', t: cName, row: 0, size: V ? 64 : 72, core: true }, { text: '7 ระดับ', color: 'red', t: c7, row: 1, core: true }],
    };
  });

  // =============================================================== 3 tell / explain / ask: three short events
  SD.defScene('tell', ({ L, V, T }) => {
    const cTell = T('บอกให้ทำ', 'บอก'), cSell = T('อธิบาย'), cAsk = T('ถามความเห็น', 'ความเห็น'), cOwnPick = T('เลือกเอง'), cShift = T('เปลี่ยนเวลา', 'เวลาทำงาน');
    const owner = actor('owner', 440, { face: -1 }), chef = actor('chef', 330, { face: -1, ph: 1 }), cook = actor('chef', 840, { ph: 2 }), mgr = actor('manager', 1250, { face: -1 }), wash = actor('wash', 1400, { face: -1 });
    const P = {};
    P.box = prop('box', { w: 38, h: 28, label: 'ผัก', fs: 16, z: 3 }, hand('chef', 'R', 0, -20));
    P.mold = prop('custom', { z: 4, svg: '<circle cx="-12" cy="-6" r="9" style="fill:#7BA05B"/><circle cx="10" cy="-12" r="7" style="fill:#7BA05B"/><circle cx="4" cy="6" r="8" style="fill:#5E8A43"/>' }, { p: 'box', dx: 0, dy: -4 });
    P.x = prop('custom', { z: 5, hidden: true, svg: '<path d="M-30 -30 L30 30 M30 -30 L-30 30" style="stroke:' + RED + ';stroke-width:9;stroke-linecap:round"/>' }, { p: 'box', dx: 0, dy: 0 }); P.x.appear(cTell + 0.6);
    for (let i = 0; i < 4; i++) P['tk' + i] = prop('ticket', { scale: 0.85, z: 2 }, at(690 + i * 40, 330));
    // the owner re-orders the tickets and explains why
    P.tk0.go(cSell + 0.2, cSell + 0.6, hand('owner', 'R', 0, -20), 0); P.tk0.go(cSell + 0.7, cSell + 1.1, at(810, 330), 30); P.tk3.go(cSell + 1.2, cSell + 1.6, at(690, 330), 20);
    // shift board
    const sbx = 1300;
    const board = '<rect x="' + (sbx - 150) + '" y="250" width="300" height="230" rx="10" style="fill:#fff;stroke:' + INK + ';stroke-width:6"/><path d="M' + (sbx - 150) + ' 305 H' + (sbx + 150) + ' M' + (sbx - 20) + ' 250 V480 M' + (sbx - 150) + ' 392 H' + (sbx + 150) + '" style="stroke:' + INK + ';stroke-width:4"/><text x="' + (sbx - 85) + '" y="287" style="font-size:22px;font-weight:700;fill:#5A6270;text-anchor:middle">ครัว</text><text x="' + (sbx + 65) + '" y="287" style="font-size:22px;font-weight:700;fill:#5A6270;text-anchor:middle">ล้างจาน</text><text x="' + (sbx - 85) + '" y="355" style="font-size:20px;font-weight:700;fill:' + INK + ';text-anchor:middle">เช้า</text><text x="' + (sbx - 85) + '" y="440" style="font-size:20px;font-weight:700;fill:' + INK + ';text-anchor:middle">บ่าย</text>';
    P.blk = prop('custom', { z: 3, svg: '<rect x="-48" y="-26" width="96" height="52" rx="8" style="fill:' + BLU + ';stroke:' + INK + ';stroke-width:4"/>' }, at(sbx + 65, 348));
    P.blk.go(cShift + 0.1, cShift + 0.9, at(sbx + 65, 435), 14);
    P.sheet = prop('paper', { w: 60, h: 74, label: ['กะ', 'ใหม่'], fs: 18, z: 4 }, hand('owner', 'L', 0, -22)); P.sheet.vanish(cOwnPick + 0.4, 0.2);
    P.sheetHeld = P.sheet;
    // A: stop at once
    chef.pose('R', 0, 'hold', 0.01).gaze(0, '#box'); owner.gaze(0, '#box').pose('R', cTell - 0.3, 'front', 0.3).pose('R', cTell + 1.2, 'down', 0.4);
    chef.pose('R', cTell + 0.6, 'low', 0.4); P.box.go(cTell + 0.7, cTell + 1.4, at(250, 600), 10); P.box.vanish(cTell + 1.4, 0.2); P.mold.vanish(cTell + 1.4, 0.2);
    // B: explain the new queue
    KIT.go(owner, cTell + 1.6, cSell - 0.2, 700, 1); owner.gaze(cTell + 1.7, '#tk1'); cook.gaze(0, '@owner'); owner.pose('R', cSell, 'point', 0.3).pose('R', cSell + 0.3, 'give', 0.3).pose('R', cSell + 1.2, 'down', 0.3);
    cook.pose('R', cSell + 1.5, 'chest', 0.3).pose('R', cSell + 2.2, 'down', 0.3);
    // C: ask first, then choose
    KIT.go(owner, cSell + 2.2, cAsk - 0.2, 1100, 1); owner.gaze(cSell + 2.3, '@wash'); owner.pose('L', cAsk - 0.4, 'give', 0.3); wash.gaze(0, '@owner'); mgr.gaze(0, '@wash');
    wash.pose('R', cAsk + 0.5, 'chest', 0.3).pose('R', cAsk + 1.1, 'down', 0.3); owner.pose('L', cOwnPick, 'chest', 0.3).pose('R', cOwnPick + 0.4, 'high', 0.3).pose('R', cShift + 1.2, 'down', 0.4);
    owner.gaze(cOwnPick, [sbx, 380, 'w']);
    chef.expr(0, 'worry', 1).expr(cTell + 1.2, 'flat', 0); owner.expr(0, 'flat', 1); cook.expr(0, 'flat', 0); wash.expr(0, 'flat', 0); mgr.expr(0, 'flat', 0);
    const N = { tell: show(pin('บอก', at(250, 400), { size: 44, bg: YEL }), cTell + 0.1, cTell + 2.0), sell: show(pin('อธิบาย', at(760, 280), { size: 44, bg: '#BFD6F2' }), cSell, cSell + 2.4), ask: show(pin('ปรึกษา', at(sbx, 220), { size: 44, bg: '#BFE5CC' }), cAsk - 0.3) };
    return {
      bg: SC.room() + SC.window(560, 230) + SC.fridge(180, true) + SC.rail(660, 260) + SC.counter(790, 220, 548) + board + SC.plant(1000),
      actors: { owner, chef, cook, mgr, wash }, props: P, pins: N,
      focus: [{ t: 0, ids: ['chef', 'owner'], pad: 150 }, { t: cSell - 0.6, ids: ['owner', 'cook'], pad: 160 }, { t: cAsk - 1.0, ids: ['owner', 'wash'], pad: 200, tr: 1.2 }],
      kpis: [],
    };
  });

  // =============================================================== 4 more levels: agree / advise / inquire / delegate, a mini scale over each
  SD.defScene('ladder', ({ L, V, T }) => {
    const cAgree = T('ตัดสินใจร่วม', 'ร่วมกัน'), cAdv = T('คำแนะนำ', 'แนะนำ'), cInq = T('แล้วค่อยถามผล', 'ถามผล'), cDel = T('มอบอำนาจ', 'เต็ม'), cNot = T('ไม่ต้องผลัก', 'ผลัก');
    const owner = actor('owner', 350), mgr1 = actor('manager', 500, { face: -1 }), chef = actor('chef', 950, { face: -1 }), mgr2 = actor('manager', 1520, { face: -1, ph: 2 }), s1 = actor('server', 1740), s2 = actor('server', 1880, { face: -1, ph: 1 });
    const P = {}, vx = [430, 880, 1340, 1810];
    // vignette 1: two cards on the table, each takes one
    P.cf = prop('sign', { label: 'หน้าร้าน', fs: 22, fill: '#FFE680', z: 3 }, at(410, 515)); P.ck = prop('sign', { label: 'ครัว', fs: 22, fill: '#BFE5CC', z: 3 }, at(450, 515));
    P.cf.go(cAgree + 0.3, cAgree + 0.8, hand('mgr1', 'R', 0, -10), 14); P.ck.go(cAgree + 0.5, cAgree + 1.0, hand('owner', 'R', 0, -10), 14);
    // vignette 2: advice, the chef moves the prep tub next to the stove himself
    P.tub = prop('tub', { z: 3, scale: 1.1 }, at(1010, 556)); P.tub.go(cAdv + 1.2, cAdv + 1.9, hand('chef', 'R', 0, -4), 12); P.tub.go(cAdv + 2.0, cAdv + 2.6, at(850, 520), 36);
    // vignette 3: shift sheet, set by the manager, reported back
    P.shift = prop('paper', { w: 60, h: 74, label: ['กะ', 'ใหม่'], fs: 18, z: 3 }, hand('mgr2', 'R', 0, -24));
    // vignette 4: servers put table signs down themselves
    P.t1 = prop('sign', { label: 'โต๊ะ 1', fs: 22, z: 3 }, hand('s1', 'R', 0, -10)); P.t2 = prop('sign', { label: 'โต๊ะ 2', fs: 22, z: 3 }, hand('s2', 'R', 0, -10));
    P.t1.go(cDel + 0.5, cDel + 1.0, at(1800, 520), 20); P.t2.go(cDel + 1.1, cDel + 1.6, at(1850, 520), 20);
    // mini scales: which level each act is
    [[vx[0], 4, cAgree - 0.3], [vx[1], 5, cAdv - 0.3], [vx[2], 6, cInq - 0.3], [vx[3], 7, cDel - 0.3]].forEach(([x, n, t], i) => { P['sc' + i] = prop('custom', { svg: scaleSvg(n, 30), z: 5, hidden: true, scale: 0.9 }, at(x, 270)); P['sc' + i].appear(t); });
    // acts
    owner.gaze(0, '@mgr1'); mgr1.gaze(0, '@owner'); owner.pose('R', cAgree, 'give', 0.3).pose('R', cAgree + 1.2, 'down', 0.3); mgr1.pose('R', cAgree, 'give', 0.3).pose('R', cAgree + 1.2, 'down', 0.3);
    KIT.go(owner, cAdv - 0.6, cAdv + 0.2, 810, 1); owner.gaze(cAdv - 0.5, '@chef').pose('R', cAdv + 0.3, 'point', 0.3).pose('R', cAdv + 1.2, 'down', 0.3);
    chef.gaze(0, '@owner').gaze(cAdv + 1.0, '#tub'); chef.pose('R', cAdv + 1.0, 'give', 0.3).pose('R', cAdv + 2.0, 'down', 0.3);
    mgr2.pose('R', 0, 'hold', 0.01).gaze(0, [1300, 480, 'w']);
    KIT.go(owner, cInq - 0.7, cInq + 0.4, 1290, 1); owner.gaze(cInq, '@mgr2');
    KIT.go(mgr2, cInq - 0.1, cInq + 0.6, 1400, -1); mgr2.gaze(cInq + 0.6, '@owner'); KIT.pass(mgr2, 'R', owner, 'L', P.shift, cInq + 1.0, cInq + 1.5, hand('owner', 'L', 0, -24));
    owner.pose('R', cDel - 0.5, 'deskW', 0.3); for (let k = 0; k < 6; k++) owner.pose('R', cDel + k * 0.45, k % 2 ? 'deskW2' : 'deskW', 0.2); owner.gaze(cDel - 0.4, [1290, 540, 'w']);
    s1.pose('R', 0, 'hold', 0.01).gaze(0, [1800, 520, 'w']); s2.pose('R', 0, 'hold', 0.01).gaze(0, [1800, 520, 'w']); s1.pose('R', cDel + 0.4, 'give', 0.3).pose('R', cDel + 1.0, 'down', 0.3); s2.pose('R', cDel + 1.0, 'give', 0.3).pose('R', cDel + 1.6, 'down', 0.3);
    [owner, mgr1, chef, mgr2, s1, s2].forEach((a) => a.expr(0, 'smile', 0));
    const N = {};
    return {
      bg: SC.room() + SC.window(300, 230) + SC.shelf(1030) + SC.stove(860, 300, 3) + SC.window(1520, 230) + SC.plant(1650) + SC.table(1810, 220, 548),
      fg: SC.counter(430, 170, 548) + SC.counter(1290, 200, 560),
      actors: { owner, mgr1, chef, mgr2, s1, s2 }, props: P, pins: N,
      focus: [{ t: 0, ids: ['owner', 'mgr1'], pad: 150 }, { t: cAdv - 0.9, ids: ['owner', 'chef'], pad: 150 }, { t: cInq - 0.9, ids: ['owner', 'mgr2'], pad: 150 }, { t: cDel - 0.7, ids: ['s1', 's2'], pad: 160 }, { t: cNot, ids: [880, 1810], pad: 300, tr: 1.4, minD: 1300 }],
      kpis: [],
    };
  });

  // =============================================================== 5 rules: tables yes, ingredients within budget, big purchases still ask
  SD.defScene('rules', ({ L, V, T }) => {
    const cTable = T('จัดโต๊ะ'), cBudget = T('อยู่ในงบ', 'ในงบ'), cBig = T('ลงทุนใหญ่', 'ใหญ่'), cApp = T('ขออนุมัติ', 'ขออนุ'), cBack = T('แจ้งกลับ', 'เมื่อไหร่'), cRisk = T('ความเสี่ยง', 'เสี่ยง'), cReady = T('ความพร้อม', 'พร้อม');
    const owner = actor('owner', 360), s1 = actor('server', 1150), s2 = actor('server', 1290, { face: -1, ph: 1 }), chef = actor('chef', 700, { ph: 2 }), buyer = actor('buyer', 840, { face: -1 });
    const P = {};
    P.nb = prop('notebook', { scale: 0.45, z: 2 }, at(360, 536)); P.pen = prop('pen', { scale: 0.8, z: 4 }, hand('owner', 'R', -6, -8, -30));
    P.lt = prop('sign', { label: 'โต๊ะ', fs: 20, z: 3 }, hand('s1', 'R', 0, -10)); P.lt2 = prop('sign', { label: 'โต๊ะ', fs: 20, z: 3 }, hand('s2', 'R', 0, -10));
    P.bg = prop('paper', { w: 62, h: 78, label: ['งบ'], fs: 22, z: 3 }, hand('chef', 'L', 0, -24)); P.list = prop('paper', { w: 62, h: 78, label: ['รายการ', 'ซื้อ'], fs: 16, z: 3 }, hand('chef', 'R', 0, -24));
    P.big = prop('paper', { w: 70, h: 84, label: ['ใบซื้อ', 'เตาใหญ่'], fs: 15, fill: '#FFE680', z: 3, hidden: true }, hand('chef', 'R', 0, -24));
    P.ok = prop('check', { z: 5, hidden: true, scale: 0.7 }, at(700, 400)); P.ok.appear(cBudget + 0.7);
    P.sl = prop('custom', { z: 3, svg: '<rect x="-110" y="-46" width="220" height="100" rx="10" style="fill:#fff;stroke:' + INK + ';stroke-width:5"/><text x="-96" y="-14" style="font-size:20px;font-weight:700;fill:' + RED + '">ความเสี่ยง</text><path d="M-96 6 H96" style="stroke:#B9AFA2;stroke-width:8;stroke-linecap:round"/><circle class="k1" cx="-96" cy="6" r="11" style="fill:' + RED + ';stroke:' + INK + ';stroke-width:3"/><text x="-96" y="38" style="font-size:20px;font-weight:700;fill:' + GRN + '">ความพร้อม</text><path d="M-96 46 H96" style="stroke:#B9AFA2;stroke-width:8;stroke-linecap:round"/><circle class="k2" cx="-96" cy="46" r="11" style="fill:' + GRN + ';stroke:' + INK + ';stroke-width:3"/>', hidden: true, update: (el, t) => { el.pi.querySelector('.k1').setAttribute('cx', (-96 + 150 * eo(seg(t, cRisk, cRisk + 0.8))).toFixed(1)); el.pi.querySelector('.k2').setAttribute('cx', (-96 + 120 * eo(seg(t, cReady, cReady + 0.8))).toFixed(1)); } }, at(520, 380)); P.sl.appear(cRisk - 0.3);
    owner.pose('L', 0, 'chest', 0.01).gaze(0, '#nb'); for (let k = 0; k < 10; k++) owner.pose('R', 0.2 + k * 0.5, k % 2 ? 'deskW2' : 'deskW', 0.2);
    // tables: done by the servers, no asking
    [s1, s2].forEach((a, i) => { a.pose('R', 0, 'hold', 0.01).gaze(0, [1190 + i * 60, 520, 'w']); });
    P.lt.go(cTable + 0.3, cTable + 0.8, at(1190, 520), 18); P.lt2.go(cTable + 0.8, cTable + 1.3, at(1250, 520), 18); s1.pose('R', cTable + 0.1, 'give', 0.3).pose('R', cTable + 0.8, 'down', 0.3); s2.pose('R', cTable + 0.6, 'give', 0.3).pose('R', cTable + 1.3, 'down', 0.3);
    // chef checks the budget before the list goes out
    chef.pose('LR', 0, 'hold', 0.01).gaze(0, '#bg').gaze(cBudget + 0.8, '@buyer'); P.list.go(cBudget + 1.0, cBudget + 1.6, hand('buyer', 'R', 0, -24), 20); chef.pose('R', cBudget + 0.8, 'give', 0.3).pose('R', cBudget + 1.6, 'down', 0.3); buyer.pose('R', cBudget + 1.1, 'give', 0.3).pose('R', cBudget + 1.6, 'hold', 0.3); buyer.gaze(0, '@chef');
    // the big purchase order comes back to the owner
    P.big.appear(cBig - 0.2); P.big.set(cBig - 0.2, hand('chef', 'R', 0, -24)); chef.pose('R', cBig - 0.4, 'hold', 0.3);
    KIT.go(chef, cBig, cBig + 2.0, 520, -1); KIT.go(owner, cBig + 1.0, cBig + 1.5, 400, 1); owner.gaze(cBig + 1.0, '@chef');
    KIT.pass(chef, 'R', owner, 'R', P.big, cBig + 2.4, cBig + 2.9, hand('owner', 'R', 0, -24));
    owner.expr(0, 'flat', 0).expr(cBig + 2.6, 'smile', 0); chef.expr(0, 'flat', 0);
    const N = { back: show(pin('แจ้งกลับ', at(360, 400), { size: 40, bg: '#BFD6F2' }), cBack, cBack + 1.8) };
    return {
      bg: SC.room() + SC.window(560, 230) + SC.window(900, 230) + SC.table(1220, 300, 548) + SC.plant(1040),
      fg: SC.counter(360, 280, 560),
      actors: { owner, s1, s2, chef, buyer }, props: P, pins: N,
      focus: [{ t: 0, ids: ['s1', 's2'], pad: 150 }, { t: cBudget - 0.7, ids: ['chef', 'buyer'], pad: 170, tr: 1.1 }, { t: cBig + 0.2, ids: ['chef', 'owner'], pad: 160, tr: 1.2 }, { t: cRisk - 0.4, ids: ['owner', 520], pad: 200 }],
      kpis: [],
    };
  });

  // =============================================================== 6 close: everybody can decide, yet Saturday's delivery does not come, who owns it?
  SD.defScene('close', ({ L, V, T }) => {
    const cLess = T('ขออนุมัติน้อยลง', 'น้อยลง'), cSat = T('วันเสาร์'), cEmpty = T('วัตถุดิบกลับไม่มา', 'ไม่มา'), cAll = T('ทุกคนตัดสินใจได้', 'ตัดสินใจ'), cWho = T('ใครต้องดู', 'ใคร'), cNext = T('ตอนหน้า'), cName = T('เข็มทิศ', 'เข็ม');
    const owner = actor('owner', 420), chef = actor('chef', 900, { face: 1 }), buyer = actor('buyer', 1020, { face: -1, ph: 1 });
    const P = {};
    P.nb = prop('notebook', { scale: 0.45, z: 2 }, at(420, 536));
    P.ph = prop('phone', { z: 2, update: (el, t) => { el.pi.querySelector('.scr').style.fill = '#E3E3E3'; } }, at(560, 515)); P.mute = prop('custom', { z: 3, svg: '<path d="M-12 -8 H-4 L8 -18 V18 L-4 8 H-12 Z" style="fill:' + INK + '"/><path d="M14 -12 L30 12 M30 -12 L14 12" style="stroke:' + RED + ';stroke-width:6;stroke-linecap:round"/>', scale: 0.8 }, at(560, 470));
    P.list = prop('paper', { w: 70, h: 86, label: ['รายการ', 'สั่งของ'], fs: 16, z: 3 }, at(960, 515));
    P.sat = prop('sign', { label: 'เสาร์', fs: 34, fill: YEL, z: 2 }, at(960, 300));
    owner.pose('L', 0, 'chest', 0.01).gaze(0, '#nb'); for (let k = 0; k < 8; k++) owner.pose('R', 0.2 + k * 0.5, k % 2 ? 'deskW2' : 'deskW', 0.2);
    owner.gaze(cLess + 0.5, '#ph').gaze(cSat + 0.5, '#nb');
    chef.gaze(0, '#list'); buyer.gaze(0, '#list');
    chef.pose('R', cWho - 0.3, 'point', 0.4).pose('R', cNext + 0.5, 'down', 0.4); buyer.pose('R', cWho - 0.1, 'point', 0.4).pose('R', cNext + 0.5, 'down', 0.4);
    chef.gaze(cWho, '@buyer').gaze(cWho + 0.8, '#list'); buyer.gaze(cWho, '@chef').gaze(cWho + 0.8, '#list');
    chef.pose('R', cAll, 'front', 0.3);
    owner.expr(0, 'smile', 0); chef.expr(0, 'flat', 1).expr(cWho, 'worry', 1); buyer.expr(0, 'flat', 1).expr(cWho, 'worry', 1);
    const N = { q1: show(pin('?', head('chef', -105), { size: 58, fg: RED }), cWho + 0.2), q2: show(pin('?', head('buyer', -60), { size: 58, fg: RED }), cWho + 0.4) };
    return {
      bg: SC.room() + SC.window(600, 230) + SC.fridge(1300, true) + SC.plant(760) + SC.table(1000, 260, 548) + SC.window(1500, 230),
      fg: SC.counter(420, 260, 560),
      actors: { owner, chef, buyer }, props: P, pins: N,
      focus: [{ t: 0, ids: ['owner', 560], pad: 200 }, { t: cSat - 0.2, ids: ['chef', 'buyer', 1300], pad: 140, tr: 1.2 }],
      kpis: [],
      end: { stamp: 'Delegation', next: { big: 'RACI ▶', sub: 'ใครต้องดูให้งานสำเร็จ?', icon: '<svg width="' + (V ? 210 : 190) + '" height="' + (V ? 210 : 190) + '" viewBox="0 0 200 200" style="flex:none">' + ['R', 'A', 'C', 'I'].map((l, i) => '<rect x="' + (14 + (i % 2) * 90) + '" y="' + (14 + Math.floor(i / 2) * 90) + '" width="76" height="76" rx="12" style="fill:' + ['#BFD6F2', '#F7C6BD', '#FFE680', '#BFE5CC'][i] + ';stroke:#1D2430;stroke-width:6"/><text x="' + (52 + (i % 2) * 90) + '" y="' + (66 + Math.floor(i / 2) * 90) + '" style="font-size:50px;font-weight:700;fill:#1D2430;text-anchor:middle">' + l + '</text>').join('') + '</svg>' }, origin: 'Management 3.0 · Jurgen Appelo (Delegation Poker)', tNext: cNext, tName: cName },
    };
  });
})();
