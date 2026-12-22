/* EP.8 RACI, character v1 (2026-12-23): batch A v2 story, script, voice and timing unchanged; the people are the central cast
   (Shared/Character-Reference-v1/cast-all.json through _shared/cast-kinds.js): chef, buyer, lead, owner, supplier_rep, trainee, experienced_staff.
   Story: Saturday, full house, the shelf is empty; the chef and the buyer each hold a list and each thought the other ordered ->
   the lead brings the purchase path with R / A / C / I and each holder points at their letter (one A: the chef) -> the buyer (R) phones
   supplier_rep and sends the order, the chef (A) checks the quantities and the receiving time -> the buyer consults the lead on bookings and
   the budget sheet in the finance slot, the owner only gets "ready" -> the team fills a missing A; next Saturday supplier_rep delivers, the
   buyer receives, the chef checks, the lead compares bookings -> a trainee errs and looks for guidance, experienced_staff puts the extra sheet
   down and steps back (next: Skill/Will). Letters are objects here (badges); no new numbers. */
(() => {
  const CF = window.CF, SD = CF.stage, KIT = CF.kit, K = CF.K, { clamp01, seg, eo, eio, lerp } = K;
  const { actor, prop, pin, show, head, hand, at, SC, C } = SD, { INK, CREAM, RED, YEL, GRN, BLU, PUR, ORG, TEAL, WOOD, GRY } = C, R = SD.R;
  const ST = ';stroke:' + INK + ';stroke-width:6';
  const BC = { R: '#8EB8E8', A: '#F4A79B', C: '#FFE680', I: '#A9DDB8' };
  // the cast's own colours, so tokens read as people: owner shirt, lead apron, buyer shirt, chef apron
  const COL = { owner: '#245FA6', lead: '#2B7A4B', buyer: '#2A9D8F', chef: '#5A6270' };
  const badge = (l) => '<circle r="24" style="fill:' + BC[l] + ';stroke:' + INK + ';stroke-width:5"/><text y="10" style="font-size:30px;font-weight:700;fill:' + INK + ';text-anchor:middle">' + l + '</text>';
  const truck = () => '<rect x="-120" y="-78" width="170" height="104" rx="8" style="fill:#fff;stroke:' + INK + ';stroke-width:6"/><path d="M50 -50 H100 L124 -14 V26 H50 Z" style="fill:' + BLU + ';stroke:' + INK + ';stroke-width:6;stroke-linejoin:round"/><rect x="66" y="-38" width="30" height="22" style="fill:#D4E6F7;stroke:' + INK + ';stroke-width:4"/><circle cx="-70" cy="30" r="20" style="fill:' + INK + '"/><circle cx="80" cy="30" r="20" style="fill:' + INK + '"/><circle cx="-70" cy="30" r="8" style="fill:#fff"/><circle cx="80" cy="30" r="8" style="fill:#fff"/>';
  const personTok = (col) => '<circle cy="-14" r="13" style="fill:' + INK + '"/><path d="M-20 22 Q-20 0 0 0 Q20 0 20 22 Z" style="fill:' + col + ';stroke:' + INK + ';stroke-width:4"/>';
  // a document token (the finance consult is a budget sheet, not a person)
  const docTok = () => '<path d="M-15 -22 H8 L16 -14 V22 H-15 Z" style="fill:#fff;stroke:' + INK + ';stroke-width:4;stroke-linejoin:round"/><path d="M-9 -8 H9 M-9 1 H9 M-9 10 H3" style="stroke:' + INK + ';stroke-width:3"/>';
  const thought = (inner) => '<ellipse rx="52" ry="38" style="fill:#fff;stroke:' + INK + ';stroke-width:5"/><circle cx="-34" cy="46" r="8" style="fill:#fff;stroke:' + INK + ';stroke-width:4"/><circle cx="-46" cy="62" r="5" style="fill:#fff;stroke:' + INK + ';stroke-width:3"/>' + inner;
  const phoneIcon = '<rect x="-12" y="-24" width="24" height="42" rx="5" style="fill:' + INK + '"/><rect x="-8" y="-19" width="16" height="30" rx="2" style="fill:#CFE6FF"/>';
  const hatIcon = '<path d="M-22 12 H22 M-18 12 Q-16 -14 0 -14 Q16 -14 18 12" style="fill:none;stroke:' + INK + ';stroke-width:6;stroke-linecap:round"/>';
  const tick = '<path d="M14 -2 l8 10 l15 -20" style="fill:none;stroke:' + GRN + ';stroke-width:7;stroke-linecap:round;stroke-linejoin:round"/>';
  const ring = () => prop('custom', { svg: '<ellipse class="bg" rx="52" ry="52" style="fill:none;stroke:' + RED + ';stroke-width:7;stroke-dasharray:18 12"/>', z: 6, hidden: true, update: (el, t) => el.pi.querySelector('.bg').setAttribute('transform', 'rotate(' + (t * 50).toFixed(1) + ')') }, at(0, 0));

  // =============================================================== 1 hook: full house, empty shelf between the chef and the buyer, each thought the other ordered
  SD.defScene('hook', ({ L, V, T }) => {
    const cSat = T('วันเสาร์'), cFull = T('เต็มร้าน'), cNo = T('ยังไม่มา', 'ไม่มา'), cK = T('ครัวนึกว่า', 'ครัว'), cB = T('จัดซื้อนึกว่า', 'ครัวสั่ง'), cAuth = T('มีอำนาจ'), cWho = T('ใครต้อง', 'รับผิดชอบ');
    const chef = actor('chef', 380), buyer = actor('buyer', 880, { face: -1, ph: 1 });
    const P = {}, shx = 630;
    P.listK = prop('paper', { w: 66, h: 84, label: ['รายการ', 'สั่งของ'], fs: 16, z: 3 }, hand('chef', 'R', 0, -26));
    P.listB = prop('paper', { w: 66, h: 84, label: ['รายการ', 'สั่งของ'], fs: 16, z: 3 }, hand('buyer', 'R', 0, -26));
    P.sat = prop('sign', { label: 'เสาร์', fs: 36, fill: YEL, z: 2 }, at(1460, 300));
    // each one's thought: the chef pictures the buyer's phone order done, the buyer pictures the chef's hat with the order done
    P.thK = prop('custom', { svg: thought(phoneIcon + tick), z: 5, hidden: true }, head('chef', -150, 30));
    P.thC = prop('custom', { svg: thought(hatIcon + tick), z: 5, hidden: true }, head('buyer', -150, -30));
    P.thK.appear(cK + 0.6); P.thK.vanish(cWho - 0.3); P.thC.appear(cB + 0.2); P.thC.vanish(cWho - 0.3);
    P.none = prop('sign', { label: 'ไม่มีคำสั่งซื้อ', fs: 22, fill: '#F7C6BD', z: 5, hidden: true }, at(shx, 330)); P.none.appear(cB + 0.9); P.none.vanish(cWho - 0.3);
    // customers arrive table by table
    [[1260, 0], [1460, 1], [1660, 2]].forEach(([x, i]) => { P['g' + i] = prop('custom', { z: 1, hidden: true, svg: SC.guests(0, 0, 2) }, at(x - 34, 554)); P['g' + i].appear(cFull - 0.4 + i * 0.5); });
    // the chef opens the fridge (empty), both turn to the empty shelf, then to each other
    chef.pose('R', 0, 'hold', 0.01).gaze(0, [190, 480, 'w']); chef.pose('L', cNo - 0.3, 'front', 0.3).pose('L', cNo + 1.4, 'down', 0.3); chef.gaze(cNo + 0.6, [shx, 500, 'w']).gaze(cK + 0.4, '@buyer');
    chef.pose('L', cK + 0.2, 'point', 0.3).pose('L', cB, 'down', 0.3);
    buyer.pose('R', 0, 'hold', 0.01).gaze(0, [1300, 480, 'w']).gaze(cNo + 0.4, [shx, 500, 'w']); buyer.gaze(cB - 0.2, '@chef').pose('L', cB + 0.1, 'point', 0.3).pose('L', cB + 1.2, 'down', 0.3);
    chef.gaze(cAuth, [shx, 500, 'w']).gaze(cWho, '@buyer'); buyer.gaze(cAuth, [shx, 500, 'w']).gaze(cWho + 0.2, '@chef');
    chef.pose('L', cWho, 'chest', 0.3); buyer.pose('L', cWho + 0.2, 'chest', 0.3);
    chef.expr(0, 'flat', 0).expr(cNo, 'worry', 1); buyer.expr(0, 'smile', 0).expr(cB + 0.8, 'worry', 1);
    const N = { q1: show(pin('?', head('chef', -105), { size: 58, fg: RED }), cWho), q2: show(pin('?', head('buyer', -52), { size: 58, fg: RED }), cWho + 0.2) };
    return {
      bg: SC.room() + SC.window(1160, 200) + SC.fridge(190, true) + SC.shelf(shx, 170) + SC.cust(1260) + SC.cust(1460) + SC.cust(1660) + SC.plant(1060),
      actors: { chef, buyer }, props: P, pins: N,
      focus: [{ t: 0, ids: [1260, 1660], pad: 160 }, (V ? { t: cNo - 0.3, ids: [190, 'chef'], pad: 200 } : { t: cNo - 0.3, ids: [190, 'buyer'], pad: 160 }), { t: cK - 0.2, ids: ['chef', 'buyer'], pad: 160 }, { t: cWho - 0.3, ids: ['chef', 'buyer'], pad: 130 }],
      kpis: [],
    };
  });

  // =============================================================== 2 idea: the lead brings the purchase path; R / A / C / I land beside the people who hold them
  SD.defScene('idea', ({ L, V, T }) => {
    const cName = T('ราซี', 'ราศี'), cRole = T('บทบาท'), cR = T('อาร์', 'อา'), cA = T('เอคือ', 'เอ'), cCc = T('ซีคือ', 'ซี'), cI = T('ไอคือ', 'ไอ');
    const lead = actor('lead', 380), buyer = actor('buyer', 650, { face: -1 }), owner = actor('owner', 1080, { face: -1 }), chef = actor('chef', 1270, { face: -1, ph: 1 });
    const P = {}, steps = ['ตรวจรายการ', 'ติดต่อผู้ขาย', 'ส่งคำสั่ง', 'ของมาส่ง', 'ตรวจรับ'], sx = [560, 740, 920, 1100, 1280], by = 270;
    let svg = '<rect x="470" y="160" width="900" height="210" rx="12" style="fill:#fff;stroke:' + INK + ';stroke-width:6"/>';
    steps.forEach((s, i) => { svg += '<rect x="' + (sx[i] - 70) + '" y="' + (by - 36) + '" width="140" height="72" rx="10" style="fill:' + (i === 4 ? '#fff' : CREAM) + ';stroke:' + (i === 4 ? RED : INK) + ';stroke-width:' + (i === 4 ? 5 : 4) + ';' + (i === 4 ? 'stroke-dasharray:12 8' : '') + '"/><text x="' + sx[i] + '" y="' + (by + 8) + '" style="font-size:22px;font-weight:700;fill:' + INK + ';text-anchor:middle">' + s + '</text>'; if (i < 4) svg += '<path d="M' + (sx[i] + 72) + ' ' + by + ' H' + (sx[i + 1] - 74) + ' M' + (sx[i + 1] - 86) + ' ' + (by - 8) + ' L' + (sx[i + 1] - 74) + ' ' + by + ' L' + (sx[i + 1] - 86) + ' ' + (by + 8) + '" style="fill:none;stroke:' + INK + ';stroke-width:5;stroke-linecap:round;stroke-linejoin:round"/>'; });
    P.board = prop('custom', { svg, z: 0 }, at(0, 0));
    P.gap = prop('custom', { z: 3, hidden: true, svg: '<path d="M-10 -14 Q-10 -26 0 -26 Q10 -26 10 -14 Q10 -6 0 -2 V6 M0 16 V18" style="fill:none;stroke:' + RED + ';stroke-width:8;stroke-linecap:round"/>', scale: 1.4 }, at(1280, 330)); P.gap.appear(1.6); P.gap.vanish(cA - 0.1);
    P.name = prop('sign', { label: 'RACI', fs: 30, fill: YEL, z: 4, hidden: true }, at(940, 200)); P.name.appear(cName);
    // the lead's own RACI sheet in the left hand; the letters fly from the lead's right hand to the steps, a token in the holder's colour beneath
    P.sheet = prop('paper', { w: 74, h: 60, label: ['RACI'], fs: 20, z: 3 }, hand('lead', 'L', 0, -22));
    [['R', 560, cR], ['R', 740, cR + 0.35], ['R', 920, cR + 0.7]].forEach(([l, x, t], i) => { P['b' + i] = prop('custom', { svg: badge(l), z: 4, hidden: true }, hand('lead', 'R', 0, -10)); P['b' + i].appear(t); P['b' + i].go(t + 0.05, t + 0.5, at(x, by + 70), 40); P['tk' + i] = prop('custom', { svg: personTok(COL.buyer), z: 3, hidden: true, scale: 0.8 }, at(x, by + 118)); P['tk' + i].appear(t + 0.4); });
    P.bA = prop('custom', { svg: badge('A'), z: 4, hidden: true }, hand('lead', 'R', 0, -10)); P.bA.appear(cA); P.bA.go(cA + 0.05, cA + 0.55, at(1280, by + 70), 40); P.tA = prop('custom', { svg: personTok(COL.chef), z: 3, hidden: true, scale: 0.8 }, at(1280, by + 118)); P.tA.appear(cA + 0.45);
    // C twice on the supplier step: the lead (bookings) and a budget sheet (finance), above the step
    [0, 1].forEach((i) => { const t = cCc + i * 0.35, x = 740 - 44 + i * 88; P['bC' + i] = prop('custom', { svg: badge('C'), z: 4, hidden: true }, hand('lead', 'R', 0, -10)); P['bC' + i].appear(t); P['bC' + i].go(t + 0.05, t + 0.5, at(x, by - 70), 40); });
    P.tC0 = prop('custom', { svg: personTok(COL.lead), z: 3, hidden: true, scale: 0.7 }, at(740 - 44 - 40, by - 70)); P.tC0.appear(cCc + 0.45);
    P.tC1 = prop('custom', { svg: docTok(), z: 3, hidden: true, scale: 0.8 }, at(740 + 44 + 40, by - 70)); P.tC1.appear(cCc + 0.8);
    P.bI = prop('custom', { svg: badge('I'), z: 4, hidden: true }, hand('lead', 'R', 0, -10)); P.bI.appear(cI); P.bI.go(cI + 0.05, cI + 0.55, at(1100, by - 70), 40); P.tI = prop('custom', { svg: personTok(COL.owner), z: 3, hidden: true, scale: 0.7 }, at(1100 + 44, by - 70)); P.tI.appear(cI + 0.5);
    // the team traces the path; the lead hands out the letters and each holder points up at their own
    lead.pose('L', 0, 'hold', 0.01).gaze(0, [sx[0], by, 'w']); buyer.gaze(0, [sx[0], by, 'w']).gaze(1.0, [sx[2], by, 'w']).gaze(1.7, [1280, by, 'w']); chef.gaze(0, [sx[3], by, 'w']).gaze(1.7, [1280, by, 'w']); owner.gaze(0, [sx[2], by, 'w']).gaze(1.7, [1280, by, 'w']);
    buyer.pose('R', 0.2, 'point', 0.3).pose('R', 1.6, 'down', 0.3);
    [cR, cA, cCc, cI].forEach((t) => { lead.pose('R', t - 0.3, 'high', 0.3).pose('R', t + 0.5, 'down', 0.3); lead.gaze(t - 0.3, [940, by, 'w']); });
    buyer.gaze(cR + 0.2, [740, by + 70, 'w']).pose('L', cR + 0.6, 'up', 0.3).pose('L', cA - 0.2, 'down', 0.3);
    chef.gaze(cA + 0.2, [1280, by + 70, 'w']).pose('R', cA + 0.6, 'up', 0.3).pose('R', cCc - 0.2, 'down', 0.3);
    lead.gaze(cCc + 0.6, [740, by - 70, 'w']).pose('L', cCc + 0.6, 'chest', 0.3).pose('L', cI - 0.4, 'hold', 0.3);
    owner.gaze(cI + 0.2, [1100, by - 70, 'w']).pose('R', cI + 0.6, 'up', 0.3).pose('R', cI + 1.8, 'down', 0.3);
    [lead, buyer, chef, owner].forEach((a) => a.expr(0, 'smile', 0)); chef.expr(0, 'flat', 0).expr(cName, 'smile', 0);
    const N = { q: show(pin('?', head('chef', -105), { size: 58, fg: RED }), 1.9, cName) };
    return {
      bg: SC.room() + SC.window(250, 190) + SC.plant(1450),
      actors: { lead, buyer, owner, chef }, props: P, pins: N,
      focus: [{ t: 0, ids: ['lead', 920], pad: 160, minD: 1100 }, (V ? { t: cA - 0.6, ids: [920, 'chef'], pad: 200 } : { t: cA - 0.6, ids: ['lead', 'chef'], pad: 120, minD: 1100 }), { t: cCc - 0.6, ids: ['lead', 'chef'], pad: 120, minD: 1100 }, { t: cI - 0.6, ids: ['lead', 'chef'], pad: 120, minD: 1100 }],
      kpis: [{ text: 'RACI', t: cName, row: 0, size: V ? 56 : 64, color: 'mute', core: true }, { text: 'R', t: cR, row: 1, x: 0, size: V ? 100 : 110, css: 'color:#3F78C0', core: true }, { text: 'A', t: cA, row: 1, x: V ? 140 : 150, size: V ? 100 : 110, css: 'color:#D9503C', core: true }, { text: 'C', t: cCc, row: 1, x: V ? 280 : 300, size: V ? 100 : 110, css: 'color:#C79300', core: true }, { text: 'I', t: cI, row: 1, x: V ? 420 : 450, size: V ? 100 : 110, css: 'color:#2B7A4B', core: true }],
    };
  });

  // =============================================================== 3 order: R (buyer) phones supplier_rep and sends the order; A (chef) checks quantities and the receiving time
  SD.defScene('order', ({ L, V, T }) => {
    const cR = T('จัดซื้อเป็น', 'จัดซื้อ'), cCall = T('ติดต่อผู้ขาย', 'ติดต่อ'), cA = T('หัวหน้าครัวเป็น', 'เป็นเอ'), cCheck = T('ครบและทัน', 'ดูให้'), cMany = T('หลายคน'), cOne = T('คนเดียว', 'ควรชัด');
    const buyer = actor('buyer', 320), chef = actor('chef', 1400, { ph: 1 }), rep = actor('supplier_rep', 820, { face: -1, ph: 2 });
    const P = {};
    P.list = prop('paper', { w: 66, h: 84, label: ['รายการ', 'สั่งของ'], fs: 16, z: 3 }, at(260, 520)); P.phone = prop('phone', { z: 3 }, at(340, 515));
    P.phoneR = prop('phone', { z: 3 }, hand('rep', 'R', 0, -16));
    P.truck = prop('custom', { svg: truck(), z: 1 }, at(950, 590));
    // the order copy on the chef's table: three lines ticked one by one, then the receiving time
    P.copy = prop('paper', { w: 86, h: 100, label: ['คำสั่ง', 'ซื้อ'], fs: 18, z: 2 }, at(1500, 500));
    [0, 1, 2].forEach((i) => { P['ck' + i] = prop('check', { z: 5, scale: 0.45, hidden: true }, at(1565, 470 + i * 30)); });
    P.clk = prop('clock', { z: 4, scale: 0.8, hidden: true, update: KIT.clockUpdate }, at(1640, 380));
    P.pR = prop('custom', { svg: badge('R'), z: 6, hidden: true }, head('buyer', -100)); P.pA = prop('custom', { svg: badge('A'), z: 6, hidden: true }, head('chef', -120));
    P.pR.appear(cR); P.pA.appear(cA);
    // many can do: two more R tokens join the buyer's R on the table; one is accountable: the ring on the chef's A
    [0, 1].forEach((i) => { const x = 1680 + i * 70; P['tk' + i] = prop('custom', { svg: personTok('#B9C0CC'), z: 3, hidden: true, scale: 0.9 }, at(x, 520)); P['tR' + i] = prop('custom', { svg: badge('R'), z: 4, hidden: true, scale: 0.8 }, at(x, 470)); P['tk' + i].appear(cMany + i * 0.3); P['tR' + i].appear(cMany + 0.1 + i * 0.3); });
    P.big = ring(); P.big.set(0, head('chef', -120)); P.big.appear(cOne);
    // R: phone call, the list goes into the phone, supplier_rep gets the order on his phone
    buyer.gaze(0, '#list'); P.phone.set(cCall - 0.5, hand('buyer', 'R', 0, -30)); buyer.pose('R', cCall - 0.5, 'ear', 0.3).gaze(cCall - 0.4, [820, 440, 'w']);
    rep.pose('R', 0, 'hold', 0.01).gaze(0, '#phoneR').pose('R', cCall - 0.2, 'ear', 0.3).gaze(cCall, [320, 440, 'w']);
    buyer.pose('L', cCall + 0.9, 'give', 0.3); P.list.go(cCall + 1.1, cCall + 1.6, hand('buyer', 'L', 0, -26), 30);
    P.list.go(cCall + 1.7, cCall + 2.1, hand('buyer', 'R', 0, -30), 10); P.list.vanish(cCall + 2.0, 0.2); buyer.pose('L', cCall + 2.0, 'down', 0.3);
    P.ordR = prop('paper', { w: 56, h: 66, label: ['คำสั่ง'], fs: 15, z: 3, hidden: true }, hand('rep', 'L', 0, -22)); rep.pose('L', cCall + 2.0, 'hold', 0.3); P.ordR.appear(cCall + 2.2); rep.gaze(cCall + 2.2, '#ordR').expr(0, 'smile', 0);
    buyer.pose('R', cA - 0.6, 'down', 0.3); P.phone.go(cA - 0.6, cA - 0.2, at(340, 515), 10); rep.pose('R', cA - 0.4, 'hold', 0.3);
    // A: the chef checks the copy line by line and points at the receiving time
    chef.gaze(0, '#copy').gaze(cA - 0.2, '#copy'); chef.pose('R', cCheck - 0.2, 'point', 0.3);
    [0, 1, 2].forEach((i) => { P['ck' + i].appear(cCheck + 0.3 + i * 0.45); });
    P.clk.appear(cCheck + 1.8); chef.gaze(cCheck + 1.8, '#clk').pose('R', cCheck + 2.6, 'down', 0.3);
    chef.gaze(cMany, [1715, 500, 'w']).gaze(cOne - 0.2, [1400, 300, 'w']).pose('R', cOne, 'up', 0.4);
    buyer.expr(0, 'smile', 0); chef.expr(0, 'flat', 0).expr(cCheck + 1.6, 'smile', 0);
    const N = {};
    const tell = V ? [{ t: cCall - 0.7, ids: ['buyer'], pad: 240 }, { t: cCall + 0.3, ids: ['rep'], pad: 240, tr: 1.0 }, { t: cCall + 1.5, ids: ['buyer'], pad: 240, tr: 0.8 }] : [{ t: cCall - 0.7, ids: ['buyer', 'rep'], pad: 160, tr: 1.2 }];
    return {
      bg: SC.room() + SC.window(560, 230) + SC.plant(590) + SC.table(1590, 380, 548) + SC.window(1700, 230),
      fg: SC.counter(300, 200, 560),
      actors: { buyer, chef, rep }, props: P, pins: N,
      focus: [{ t: 0, ids: ['buyer', 'rep'], pad: 200 }].concat(tell, [{ t: cA - 0.8, ids: ['chef', 1800], pad: 100, tr: 1.2 }]),
      kpis: [],
    };
  });

  // =============================================================== 4 consult first, inform after: bookings with the lead, the budget sheet in the finance slot, "ready" to the owner
  SD.defScene('ci', ({ L, V, T }) => {
    const cBefore = T('ก่อนสั่ง'), cFront = T('หน้าร้านเรื่องยอดจอง', 'หน้าร้าน'), cFin = T('การเงินเรื่องงบ', 'การเงิน'), cOwn = T('เจ้าของรับรู้', 'เจ้าของ'), cReady = T('พร้อมหรือยัง', 'พร้อม'), cNo = T('ไม่ต้อง');
    const lead = actor('lead', 360), buyer = actor('buyer', 740, { face: -1 }), owner = actor('owner', 980, { face: -1 });
    const P = {}, fx = 555;
    // the finance slot: a small wall rack holding the budget sheet (no person)
    const slot = R(fx - 62, 330, 124, 150, '#fff', ST) + R(fx - 62, 330, 124, 34, '#E6B93D', ST) + '<text x="' + fx + '" y="356" style="font-size:20px;font-weight:700;fill:' + INK + ';text-anchor:middle">การเงิน</text>';
    P.book = prop('notebook', { scale: 0.4, z: 3, label: 'ยอดจอง', fs: 20 }, hand('lead', 'R', 0, -26));
    P.bud = prop('paper', { w: 66, h: 80, label: ['งบ'], fs: 24, z: 3 }, at(fx, 430));
    P.phone = prop('phone', { z: 3 }, at(800, 520)); P.rep = prop('paper', { w: 64, h: 70, label: ['ของ', 'พร้อม'], fs: 17, fill: '#BFE5CC', z: 3, hidden: true }, hand('buyer', 'L', 0, -22));
    P.nb = prop('notebook', { scale: 0.42, z: 2 }, at(980, 536));
    lead.expr(0, 'smile', 0); buyer.expr(0, 'flat', 0); owner.expr(0, 'flat', 0).expr(cReady + 0.6, 'smile', 0);
    P.ok1 = prop('check', { z: 5, scale: 0.6, hidden: true }, at(670, 330)); P.ok2 = prop('check', { z: 5, scale: 0.6, hidden: true }, at(810, 330)); P.ok1.appear(cFront + 1.4); P.ok2.appear(cFin + 1.4);
    // bookings: the lead shows the notebook; budget: the buyer turns to the finance slot and points at the sheet
    lead.pose('R', 0, 'hold', 0.01).gaze(0, '@buyer'); buyer.gaze(0, '@lead');
    lead.pose('R', cFront - 0.3, 'front', 0.3).pose('R', cFront + 1.6, 'hold', 0.3); buyer.pose('R', cBefore + 0.0, 'chest', 0.3).pose('R', cFront + 0.4, 'down', 0.3);
    buyer.gaze(cFin - 0.4, '#bud').pose('L', cFin - 0.2, 'point', 0.3).pose('L', cFin + 1.4, 'down', 0.3); lead.gaze(cFin, '#bud');
    // inform: the buyer gets "ready" on the phone, turns and hands the note to the owner, who waves off any approval step
    buyer.pose('R', cOwn - 1.0, 'ear', 0.3).gaze(cOwn - 1.0, [900, 440, 'w']).pose('R', cOwn + 0.2, 'down', 0.3);
    P.phone.set(cOwn - 1.0, hand('buyer', 'R', 0, -30)); P.phone.vanish(cOwn + 0.3, 0.2);
    P.rep.appear(cOwn + 0.2); buyer.turn(cOwn + 0.3, 1, 0.3).gaze(cOwn + 0.4, '@owner'); KIT.pass(buyer, 'L', owner, 'R', P.rep, cReady - 0.1, cReady + 0.5, hand('owner', 'R', 0, -24));
    owner.gaze(0, '#nb').gaze(cOwn + 0.3, '@buyer').gaze(cReady + 0.6, '#rep').pose('L', 0, 'chest', 0.01); for (let k = 0; k < 8; k++) owner.pose('R', cNo + k * 0.35, k % 2 ? 'chest' : 'give', 0.2);
    P.rep.go(cNo + 1.0, cNo + 1.5, at(980, 520), 14); owner.pose('R', cNo + 1.5, 'down', 0.3);
    const N = { c1: show(pin('C', head('lead', -95), { size: 50, bg: BC.C }), cFront + 0.2), c2: show(pin('C', at(fx, 300), { size: 50, bg: BC.C }), cFin + 0.2), i: show(pin('I', head('owner', -52), { size: 50, bg: BC.I }), cOwn + 0.4) };
    return {
      bg: SC.room() + SC.window(200, 230) + slot + SC.plant(660) + SC.window(1180, 230),
      fg: SC.counter(980, 220, 560),
      actors: { lead, buyer, owner }, props: P, pins: N,
      focus: [{ t: 0, ids: ['lead', 'buyer'], pad: 120 }, V ? { t: cOwn - 1.2, ids: ['buyer', 'owner'], pad: 160, tr: 1.1 } : { t: cOwn - 1.2, ids: ['lead', 'owner'], pad: 200, tr: 1.1 }],
      kpis: [],
    };
  });

  // =============================================================== 5 week: the sheet without an A gets one; next Saturday supplier_rep delivers, buyer receives, chef checks, lead compares bookings
  SD.defScene('week', ({ L, V, T }) => {
    const cReview = T('ไล่งานสำคัญ', 'ทีมไล่'), cGap = T('ไม่มีคนดูผล', 'ไม่มีคน'), cAgree = T('ตกลงบทบาท', 'ตกลง'), cSat = T('วันเสาร์'), cFull = T('ครบ'), cCheck = T('มีคนตรวจ', 'ตรวจ'), cNoAsk = T('ไม่ต้องรอ', 'เจ้าของเดิน');
    const lead = actor('lead', 420), chef = actor('chef', 820, { face: -1 }), buyer = actor('buyer', 960, { face: -1, ph: 1 }), rep = actor('supplier_rep', 2150, { face: -1, ph: 2 });
    const P = {}, sx = [520, 640, 760], tx = 1330;
    // three work sheets with a tiny R/A/C/I grid; the middle one has no A
    const sheet = (a) => '<rect x="-50" y="-60" width="100" height="120" rx="6" style="fill:#fff;stroke:' + INK + ';stroke-width:4"/>' + ['R', 'A', 'C', 'I'].map((l, i) => '<rect x="' + (-40 + (i % 2) * 44) + '" y="' + (-44 + Math.floor(i / 2) * 50) + '" width="38" height="40" rx="5" style="fill:' + (l === 'A' && !a ? '#fff' : BC[l]) + ';stroke:' + (l === 'A' && !a ? RED : INK) + ';stroke-width:3;' + (l === 'A' && !a ? 'stroke-dasharray:6 4' : '') + '"/><text x="' + (-21 + (i % 2) * 44) + '" y="' + (-18 + Math.floor(i / 2) * 50) + '" style="font-size:22px;font-weight:700;fill:' + INK + ';text-anchor:middle;opacity:' + (l === 'A' && !a ? 0.3 : 1) + '">' + l + '</text>').join('');
    [true, false, true].forEach((a, i) => { P['sh' + i] = prop('custom', { svg: sheet(a), z: 2 }, at(sx[i], 505)); P['sh' + i].vanish(cSat - 0.2, 0.3); });
    P.fill = prop('custom', { svg: personTok(COL.chef), z: 4, hidden: true, scale: 0.7 }, hand('lead', 'R', 0, -10)); P.fill.appear(cAgree + 0.8); P.fill.go(cAgree + 0.85, cAgree + 1.4, at(sx[1] + 22, 499), 30); P.fill.vanish(cSat - 0.2, 0.3);
    P.gapMark = prop('custom', { svg: '<path d="M-10 -14 Q-10 -26 0 -26 Q10 -26 10 -14 Q10 -6 0 -2 V6" style="fill:none;stroke:' + RED + ';stroke-width:8;stroke-linecap:round"/>', z: 5, hidden: true }, at(sx[1], 420)); P.gapMark.appear(cGap); P.gapMark.vanish(cAgree + 1.2);
    // next Saturday: the truck pulls in, supplier_rep carries the crates to the receiving table one by one
    P.sat = prop('sign', { label: 'เสาร์ถัดมา', fs: 30, fill: YEL, z: 5, hidden: true }, at(tx, 300)); P.sat.appear(cSat);
    P.truck = prop('custom', { svg: truck(), z: 1 }, at(2300, 590)); P.truck.go(cSat + 0.1, cSat + 1.3, at(1740, 590), 0);
    const tw = cSat + 1.2, tFull = Math.max(cFull - 0.3, tw + 0.9);
    rep.walk(tw, tw + 0.9, 1520);
    P.crate = prop('box', { w: 44, h: 32, z: 4, hidden: true }, hand('rep', 'R', 0, -6)); P.crate.appear(tw);
    for (let i = 0; i < 3; i++) { P['bx' + i] = prop('box', { w: 34, h: 24, z: 3, hidden: true }, at(tx - 40 + i * 40, 527)); P['bx' + i].appear(tFull + 0.2 + i * 0.35); }
    rep.pose('R', tw, 'hold', 0.2); P.crate.go(tFull, tFull + 0.3, at(tx + 40, 527), 16); P.crate.vanish(tFull + 0.3, 0.1); rep.pose('R', tFull, 'give', 0.3).pose('R', tFull + 1.0, 'down', 0.3);
    // the team moves to the receiving table: buyer receives with the receipt, chef checks the crates, lead holds the bookings notebook
    KIT.go(buyer, cSat + 0.2, cSat + 1.3, 1200, 1); KIT.go(chef, cSat + 0.3, cSat + 1.4, 1070, 1); KIT.go(lead, cSat + 0.2, cSat + 1.5, 930, 1);
    P.rcpt = prop('paper', { w: 58, h: 72, label: ['ใบรับ'], fs: 17, z: 3, hidden: true }, hand('buyer', 'L', 0, -22)); P.rcpt.appear(cSat + 1.3); buyer.pose('L', cSat + 1.3, 'hold', 0.3);
    P.book = prop('notebook', { scale: 0.38, z: 3, label: 'ยอดจอง', fs: 20, hidden: true }, hand('lead', 'R', 0, -26)); P.book.appear(cSat + 1.5); lead.pose('R', cSat + 1.5, 'hold', 0.3);
    buyer.gaze(cSat + 1.4, '@rep').pose('R', tFull - 0.2, 'give', 0.3).pose('R', tFull + 0.9, 'down', 0.3); rep.gaze(tw + 0.9, '@buyer');
    [0, 1, 2].forEach((i) => { P['ok' + i] = prop('check', { z: 5, scale: 0.45, hidden: true }, at(tx - 40 + i * 40, 490)); P['ok' + i].appear(cCheck + 0.3 + i * 0.4); });
    chef.gaze(cSat + 1.5, [tx, 520, 'w']).pose('R', cCheck - 0.1, 'point', 0.3).pose('R', cCheck + 1.6, 'down', 0.3);
    lead.gaze(cSat + 1.6, '#book').pose('R', cCheck + 1.6, 'front', 0.3).gaze(cCheck + 1.8, [tx, 520, 'w']).pose('R', cCheck + 3.2, 'hold', 0.3);
    P.sig = prop('check', { z: 5, hidden: true, scale: 0.55 }, head('buyer', -110)); P.sig.appear(cNoAsk - 0.2); buyer.gaze(cCheck + 0.8, '#rcpt');
    // review acts
    lead.gaze(0, '#sh0').gaze(cGap - 0.3, '#sh1'); chef.gaze(0, '#sh2').gaze(cGap - 0.3, '#sh1'); buyer.gaze(0, '#sh2').gaze(cGap - 0.3, '#sh1');
    [chef, buyer].forEach((a, i) => { a.pose('R', cGap + i * 0.15, 'point', 0.3).pose('R', cAgree + 1.2, 'down', 0.3); });
    lead.pose('R', cAgree + 0.5, 'give', 0.3).pose('R', cAgree + 1.5, 'down', 0.3);
    [lead, chef, buyer, rep].forEach((a) => a.expr(0, 'flat', 0).expr(cAgree + 1.2, 'smile', 0)); rep.expr(0, 'smile', 0);
    return {
      bg: SC.room() + SC.window(300, 230) + SC.window(880, 230) + SC.plant(1010) + SC.table(640, 380, 548) + SC.table(tx, 220, 548) + SC.window(1560, 230),
      actors: { lead, chef, buyer, rep }, props: P, pins: {},
      focus: [{ t: 0, ids: ['lead', 'buyer'], pad: 130 }].concat(V ? [{ t: cSat - 0.2, ids: ['lead', 1540], pad: 100, tr: 1.3 }, { t: cCheck + 1.2, ids: [900, 1380], pad: 120, tr: 1.0 }] : [{ t: cSat - 0.2, ids: ['lead', 1870], pad: 140, tr: 1.3 }]),
      kpis: [],
    };
  });

  // =============================================================== 6 close: roles are clear, but the trainee errs and looks for guidance, experienced_staff puts the extra sheet down
  SD.defScene('close', ({ L, V, T }) => {
    const cNew = T('คนใหม่'), cVet = T('คนเก่ง'), cBoth = T('ทั้งคู่'), cNext = T('ตอนหน้า'), cName = T('เข็มทิศ', 'เข็ม');
    const newb = actor('trainee', 420), owner = actor('owner', 720, { face: -1 }), vet = actor('experienced_staff', 1050, { face: 1, ph: 1 });
    const P = {};
    P.ord = prop('ticket', { z: 3 }, hand('newb', 'R', 0, -20)); P.wrong = prop('ticket', { z: 4, x: true, hidden: true, fill: '#F7C6BD' }, hand('newb', 'R', 0, -20));
    P.stack = prop('paper', { w: 70, h: 86, label: ['งานใหม่'], fs: 17, z: 2 }, at(1180, 505));
    P.extra = prop('paper', { w: 70, h: 86, label: ['งานใหม่'], fs: 17, z: 3 }, hand('vet', 'R', 0, -24));
    // the trainee's order comes out wrong; no quick fix: the trainee holds it and looks to the owner for guidance
    newb.pose('R', 0, 'hold', 0.01).gaze(0, '#ord'); P.ord.vanish(cNew, 0.15); P.wrong.appear(cNew, 0.15);
    newb.expr(0, 'smile', 0).expr(cNew, 'worry', 1); newb.gaze(cNew, '#wrong').gaze(cNew + 0.9, '@owner').pose('L', cNew + 1.0, 'chest', 0.3);
    // experienced_staff puts the extra sheet back on the pile and steps back, hands on hips
    vet.expr(0, 'flat', 1); vet.pose('R', 0, 'hold', 0.01).gaze(0, '#extra');
    KIT.place(vet, 'R', P.extra, cVet - 0.1, cVet + 0.4, at(1190, 498), 16); vet.walk(cVet + 0.6, cVet + 1.3, 980); vet.pose('LR', cVet + 1.4, 'hip', 0.5).gaze(cVet + 1.0, '#stack');
    // the owner goes to each and sees they need different help
    owner.expr(0, 'smile', 0);
    KIT.go(owner, cNew + 0.8, cNew + 1.6, 570, -1); owner.gaze(cNew + 0.9, '@newb'); owner.pose('R', cNew + 1.8, 'give', 0.3).pose('R', cVet - 0.4, 'down', 0.3);
    KIT.go(owner, cVet - 0.2, cVet + 0.8, 820, 1); owner.gaze(cVet - 0.1, '@vet'); owner.pose('R', cVet + 1.6, 'give', 0.3).pose('R', cBoth - 0.2, 'down', 0.3);
    owner.gaze(cBoth, '@newb').gaze(cBoth + 0.8, '@vet');
    const N = { q1: show(pin('?', head('newb', -52), { size: 58, fg: RED }), cBoth), q2: show(pin('?', head('vet', -52), { size: 58, fg: RED }), cBoth + 0.2) };
    return {
      bg: SC.room() + SC.window(560, 230) + SC.plant(700) + SC.table(1190, 230, 548) + SC.window(1420, 230),
      fg: SC.counter(420, 200, 560),
      actors: { newb, owner, vet }, props: P, pins: N,
      focus: V ? [{ t: 0, ids: ['newb', 'owner'], pad: 200 }, { t: cVet - 0.5, ids: ['owner', 'vet', 1190], pad: 160 }, { t: cBoth - 0.3, ids: ['newb', 'vet'], pad: 140 }] : [{ t: 0, ids: ['newb', 1310], pad: 160 }],
      kpis: [],
      end: { stamp: 'RACI', next: { big: 'Skill / Will<br>Matrix ▶', sub: 'ช่วยคนสองแบบเหมือนกันไหม?', icon: '<svg width="' + (V ? 210 : 190) + '" height="' + (V ? 210 : 190) + '" viewBox="0 0 200 200" style="flex:none"><rect x="6" y="6" width="188" height="188" rx="14" style="fill:#fff;stroke:#1D2430;stroke-width:7"/><path d="M100 10 V190 M10 100 H190" style="stroke:#1D2430;stroke-width:6"/><rect x="108" y="14" width="80" height="80" style="fill:#BFE5CC"/><rect x="14" y="14" width="80" height="80" style="fill:#FFE680"/><rect x="108" y="106" width="80" height="80" style="fill:#BFD6F2"/><rect x="14" y="106" width="80" height="80" style="fill:#F7C6BD"/></svg>' }, origin: 'Project Management', tNext: cNext, tName: cName },
    };
  });
})();
