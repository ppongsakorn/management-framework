/* EP.9 Skill / Will Matrix, 90-second remake (CodeClip.4). Six scenes, narration word for word from batch-B-EP9-10-11-12.md.
   One restaurant world (r90.js); people with arms, eyes and props that follow the hands; a camera that follows the action.
   Story facts kept: the new hire is keen but writes the order wrong, the veteran is fast but steps back from the new task, the owner talks to each
   one separately, a notebook with two axes (can do this? want to do this?), a trainer demonstrates and the new hire repeats, a tight rota is changed together,
   the grid is never used to label a person. No scores, no menu names, no new numbers. Cues are spoken words from the recorded voice. */
(() => {
  const R = window.R90, CF = window.CF, K = CF.K, { seg, lerp, eio } = K, INK = '#1D2430', F = R.FLOOR, kf = R.kf, kl = R.kl, op = R.op;
  const DESK = R.DESK;                        // top surface of the order desk
  const OWN = R.CAST.owner, NEW = R.CAST.trainee, VET = R.CAST.experienced_staff, SEN = R.CAST.lead, CHEF = R.CAST.chef;   // central codes (Character-Reference-v1)
  const tickets = (cls) => R.ticket(cls, { w: 96, h: 120 });
  const lerp2 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

  // =========================================================================================== 1 hook: keen but wrong / fast but backing off
  R.scene('hook', {
    people: { vt: VET, nw: NEW, ow: OWN }, front: false,
    order: ['p:vt', 'p:nw', 'front', 'p:ow', 'r:tkW', 'r:tkV1', 'r:tkV2', 'r:pad', 'r:cb', 'r:q', 'r:xx'],
    props: {
      tkW: tickets('tkW-i'), tkV1: tickets('tkV1-i'), tkV2: tickets('tkV2-i'), pad: R.pen('pad-i'),
      cb: '<g><rect x="-52" y="-70" width="104" height="140" rx="10" fill="#FFF4E3" stroke="' + INK + '" stroke-width="6"/><rect x="-22" y="-82" width="44" height="22" rx="6" fill="' + INK + '"/><rect x="-36" y="-34" width="72" height="30" rx="6" fill="#FFC21A" stroke="' + INK + '" stroke-width="4"/><text y="-12" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">งานใหม่</text><rect x="-34" y="18" width="60" height="8" rx="4" fill="#B9AFA2"/><rect x="-34" y="38" width="44" height="8" rx="4" fill="#B9AFA2"/></g>',
      q: R.mark('q-i', '?', 110), xx: R.mark('xx-i', '✕', 90),
    },
    cues: (T) => ({ nw: T('คนใหม่'), keen: T('ตั้งใจ'), wrong: T('ผิด'), vt: T('คนเก่า'), fast: T('ทำคล่อง'), no: T('ไม่อยากรับงานเพิ่ม'), duty: T('หน้าที่'), why: T('ทำไม'), same: T('วิธีเดียวกัน') }),
    cam: (C, V) => V
      ? [[0, 1490, 620, 1.4], [C.nw - 0.3, 1700, 620, 1.9], [C.vt - 0.3, 1700, 620, 1.9], [C.vt + 0.4, 1490, 620, 1.4], [C.why, 1490, 620, 1.4]]
      : [[0, 1540, 540, 1.45], [C.nw - 0.3, 1620, 520, 1.6], [C.vt - 0.5, 1620, 520, 1.6], [C.vt + 0.2, 1500, 520, 1.6], [C.no, 1400, 520, 1.45], [C.duty, 1500, 540, 1.45], [C.why, 1500, 540, 1.45]],
    frame(t, S, C, V) {
      const { nw, vt, ow } = S.p;
      // new hire: smiles, takes the order, writes quickly, then the wrong ticket gets a red cross
      nw.move(t, [[0, 1780]], F, -1); const wr = seg(t, C.nw, C.nw + 0.6);
      const hx = 1712 + Math.sin(t * 14) * 7 * wr, hy = DESK - 118 + Math.sin(t * 19) * 3 * wr;
      nw.hands(t, { l: [[0.1, 1700, DESK - 70], [C.wrong + 4, 1700, DESK - 70]], r: [[0.1, 1730, DESK - 100], [C.nw, hx, hy], [C.wrong + 0.6, hx, hy], [C.wrong + 0.8, 1740, DESK - 110]] });
      nw.lookAt(1700, DESK - 80); nw.face(t > C.wrong ? 'smile' : 'grin', 0, 0);
      S.put('tkW', nw.hw[0][0], nw.hw[0][1] - 112, 1, -4, 0); op(S.e.tkW, 1);
      S.put('pad', nw.hw[1][0] + 4, nw.hw[1][1] + 6, 0.8, 24); op(S.e.pad, 1);
      S.put('xx', nw.hw[0][0], nw.hw[0][1] - 50, 1, 0, C.wrong - 0.05);
      // veteran: takes tickets off the rail one after another without looking; backs off from the new task
      const away = seg(t, C.no - 0.2, C.no + 0.6), vx = lerp(1480, 1570, eio(away));
      vt.move(t, [[0, vx]], F, -1);
      const cyc = (t * 0.8) % 1, take = Math.min(1, cyc * 2), put = Math.max(0, cyc * 2 - 1), busy = t < C.no - 0.3 ? 1 : 0;
      vt.hands(t, { l: null, r: busy ? [[0, 1560, DESK - 150], [0.4, 1540, DESK - 60], [0.8, 1590, DESK - 24], [1.2, 1560, DESK - 150], [1.6, 1540, DESK - 60], [2.0, 1590, DESK - 24], [2.4, 1560, DESK - 150], [2.8, 1540, DESK - 60], [3.2, 1590, DESK - 24], [3.6, 1560, DESK - 150], [4.0, 1540, DESK - 60], [C.no - 0.3, 1590, DESK - 24]] : [[C.no - 0.1, 1650, DESK - 210], [C.no + 0.5, 1660, DESK - 230], [C.no + 9, 1660, DESK - 230]] }, [-1, 1]);
      const slide = (a, b, u) => lerp2(a, b, eio(u));
      const p1 = slide([1500, DESK - 118], [1590, DESK - 6], take);
      if (busy) { S.put('tkV1', p1[0], p1[1], 1, 3); op(S.e.tkV1, 1 - put * 0); }
      vt.lookAt(busy ? 1560 : 1250, busy ? DESK - 30 : 540); vt.face(busy ? 'smile' : 'flat', busy ? 0 : -1, busy ? 0 : -4);
      // owner: holds the "new task" board towards the veteran, looks from one to the other
      ow.move(t, [[0, 1240]], F, 1);
      const ext = seg(t, C.no - 0.8, C.no - 0.1);
      ow.hands(t, { l: null, r: [[C.fast - 0.2, 1330, 560], [C.no + 0.1, 1360, 540], [C.no + 0.4, 1330, 560], [C.no + 4, 1330, 600]] });
      const hnd = ow.hand[1], wh = ow.toW(hnd[0], hnd[1]);
      if (ext > 0 || t > C.fast - 0.2) { S.put('cb', wh[0] + 22, wh[1] - 12, 0.9, 4, 0); op(S.e.cb, seg(t, C.fast - 0.2, C.fast + 0.2)); }
      const look = t < C.nw ? [1500, 500] : t < C.vt ? [1700, 540] : t < C.no + 0.4 ? [1480, 520] : [1700, 540];
      ow.lookAt(t > C.why ? 1560 : look[0], t > C.why ? 540 : look[1]); ow.face(t > C.why ? 'worry' : 'flat', t > C.why ? 2 : 0, t > C.why ? -4 : 0);
      if (t > C.why) ow.hands(t, { l: [[C.why - 0.2, 1230, 470], [C.why + 4, 1230, 470]], r: [[C.why - 0.2, 1330, 560], [C.why + 4, 1330, 560]] });
      S.put('q', 1240, 300, 1, 0, C.why + 0.1);
    },
  });

  // the notebook with two axes, drawn on in scene 2, with two linked dots (one person, two tasks) in scene 5
  const NB = (o) => {
    o = o || {}; const sw = 'stroke="' + INK + '" stroke-width="6"';
    return '<g><rect x="-150" y="-105" width="300" height="210" rx="12" fill="#FFFDF6" ' + sw + '/><rect x="-150" y="-105" width="28" height="210" rx="10" fill="#E5402F" ' + sw + '/>' +
      '<text x="14" y="-68" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">งานนี้</text>' +
      '<path d="M-60 -2 H112 M26 -50 V60" stroke="#B9AFA2" stroke-width="3" stroke-dasharray="6 6"/>' +
      '<path class="nb-ay" pathLength="100" d="M-76 66 V-48" stroke="' + INK + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="100 100" stroke-dashoffset="100" fill="none"/><path class="nb-hy" d="M-90 -34 L-76 -52 L-62 -34" stroke="' + INK + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0"/>' +
      '<path class="nb-ax" pathLength="100" d="M-76 66 H116" stroke="' + INK + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="100 100" stroke-dashoffset="100" fill="none"/><path class="nb-hx" d="M100 52 L120 66 L100 80" stroke="' + INK + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0"/>' +
      '<text class="nb-ly" transform="translate(-100 10) rotate(-90)" text-anchor="middle" font-size="24" font-weight="700" fill="' + INK + '" opacity="0">ทำเป็นไหม</text>' +
      '<text class="nb-lx" x="20" y="96" text-anchor="middle" font-size="24" font-weight="700" fill="' + INK + '" opacity="0">อยากทำไหม</text>' +
      (o.dots ? '<path class="nb-lk" d="M0 0" stroke="#5A6270" stroke-width="4" stroke-dasharray="8 7" fill="none"/><g class="nb-d1"><circle r="17" fill="#FFC21A" stroke="' + INK + '" stroke-width="5"/><path d="M-11 -4 Q0 -22 11 -4 Z" fill="#fff"/></g><g class="nb-d2"><circle r="17" fill="#FFC21A" stroke="' + INK + '" stroke-width="5"/><path d="M-11 -4 Q0 -22 11 -4 Z" fill="#fff"/></g>' +
        '<text class="nb-t1" font-size="22" font-weight="700" fill="' + INK + '" opacity="0">รับออร์เดอร์</text><text class="nb-t2" font-size="22" font-weight="700" fill="' + INK + '" opacity="0">เครื่องใหม่</text>' : '') + '</g>';
  };
  const nbq = (S, c) => S.e.nb.querySelector(c);
  const person = (el, x, y, s, r) => { el.setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + s + ') rotate(' + (r || 0) + ')'); };

  // =========================================================================================== 2 name: the notebook with two questions, talking one by one
  R.scene('name', {
    people: { nw: NEW, vt: VET, ow: OWN }, order: ['p:nw', 'p:vt', 'p:ow', 'r:tkBad', 'r:tkOk', 'r:nb', 'r:pen', 'r:bb'],
    props: { nb: NB(), pen: R.pen('pen-i'), tkBad: R.ticket('b', { w: 96, h: 120, x: true }), tkOk: R.ticket('k', { w: 96, h: 120, title: '✓', tc: '#2B7A4B', fs: 70, ty: 82 }), bb: R.bubble('bb-i', '💬', 40, '#fff', -1) },
    overlay: (V) => R.tagHTML('Skill / Will Matrix', V),
    cues: (T) => ({ name: T('สกิล'), two: T('สองเรื่อง'), can: T('ทำเป็นไหม'), want: T('อยากทำไหม'), real: T('งานจริง'), tell: T('สิ่งที่เขาเล่า'), help: T('ความช่วยเหลือ'), judge: T('ตัดสิน'), kind: T('คนแบบไหน') }),
    cam: (C, V) => V
      ? [[0, 230, 640, 1.55], [C.help - 0.5, 230, 640, 1.55], [C.help + 0.6, 600, 640, 1.5], [C.kind + 1, 600, 640, 1.5]]
      : [[0, 330, 520, 1.3], [C.can - 0.4, 330, 520, 1.3], [C.can + 0.4, 330, 510, 1.5], [C.help - 0.4, 330, 510, 1.5], [C.help + 0.6, 600, 520, 1.4], [C.kind + 1, 600, 520, 1.4]],
    frame(t, S, C, V) {
      const { ow, nw, vt } = S.p, over = t >= C.help;                          // owner turns to the veteran at "ความช่วยเหลือ"
      const kx = [[0, 390], [C.help - 0.4, 390], [C.help + 0.5, 520]], ox = kl(t, kx)[0], fl = over ? 1 : -1;
      ow.move(t, kx, F, fl);
      const dir = fl;                                                          // the notebook is on the side the owner faces
      const nbx = ox + dir * 140, nby = F - 232;
      S.put('nb', nbx, nby, 0.75, 0, 0.1);
      // axes drawn by the pen: the right hand follows the tip
      const ay = seg(t, C.can - 0.9, C.can - 0.1), ax = seg(t, C.want - 0.9, C.want - 0.1);
      const tip = ay < 1 && t > C.can - 1 ? [-76, lerp(66, -48, ay)] : (ax < 1 && t > C.want - 1 ? [lerp(-76, 116, ax), 66] : [-60, 60]);
      const px = nbx + dir * tip[0] * 0.75 - dir * 36, py = nby + tip[1] * 0.75 + 8; const penUse = t > C.can - 1 && t < C.want;
      ow.hands(t, { l: [[0.2, ox + dir * 72, F - 205], [C.kind + 3, ox + dir * 72, F - 205]], r: penUse || (t > C.want - 1 && t < C.want + 0.2) ? [[C.can - 1.1, px, py], [C.want + 0.3, px, py]] : [[0.2, ox + dir * 90, F - 215], [C.kind + 3, ox + dir * 90, F - 215]] });
      if (t > C.can - 1.0 && t < C.want + 0.4) { S.put('pen', ow.hw[1][0] + dir * 8, ow.hw[1][1] + 6, 0.8, dir * 62); }
      nbq(S, '.nb-ay').setAttribute('stroke-dashoffset', (100 * (1 - ay)).toFixed(1)); nbq(S, '.nb-ax').setAttribute('stroke-dashoffset', (100 * (1 - ax)).toFixed(1));
      nbq(S, '.nb-hy').style.opacity = ay > 0.98 ? 1 : 0; nbq(S, '.nb-hx').style.opacity = ax > 0.98 ? 1 : 0;
      const ly = nbq(S, '.nb-ly'), lx = nbq(S, '.nb-lx'); ly.style.opacity = seg(t, C.can - 0.1, C.can + 0.2).toFixed(2); lx.style.opacity = seg(t, C.want - 0.1, C.want + 0.2).toFixed(2);
      ly.setAttribute('fill', t > C.can - 0.1 && t < C.can + 1.0 ? '#E5402F' : INK); lx.setAttribute('fill', t > C.want - 0.1 && t < C.want + 1.0 ? '#E5402F' : INK);
      // gaze: the page, then the ticket, then the person speaking
      const gz = t < C.real ? [nbx, nby] : t < C.tell ? [90, F - 300] : t < C.help ? [60, F - 340] : t < C.judge ? [820, F - 340] : [450, F - 340];
      ow.lookAt(gz[0], gz[1]); ow.face(t > C.judge ? 'smile' : 'flat', 0, over && t > C.judge ? Math.sin(t * 6) * 3 : 0);
      // new hire: shows the wrong ticket, then tells (bubble)
      nw.move(t, [[0, 60]], F, 1); const show = seg(t, C.real - 0.4, C.real + 0.2);
      nw.hands(t, { l: null, r: [[C.real - 0.4, 140, F - 270], [C.real + 0.2, 150, F - 360], [C.help + 0.3, 150, F - 360], [C.help + 0.8, 110, F - 250]] });
      if (t > C.real - 0.6) { S.put('tkBad', nw.hw[1][0] + 6, nw.hw[1][1] - 100, 0.9, 5); }
      nw.lookAt(t < C.real ? 250 : 300, F - 330); nw.face(t > C.tell && t < C.help ? 'open' : 'smile', 0, 0);
      S.put('bb', 70, F - 520, 1, 0, C.tell); if (t > C.help) S.e.bb.style.opacity = 0;
      // veteran: waits, holding finished tickets, then shows them
      vt.move(t, [[0, 820]], F, -1);
      vt.hands(t, { l: null, r: [[0.2, 750, F - 250], [C.help, 750, F - 250], [C.help + 0.5, 740, F - 330], [C.kind + 3, 740, F - 330]] });
      if (t > C.help - 1) S.put('tkOk', vt.hw[1][0] - 4, vt.hw[1][1] - 100, 0.9, -4, C.help - 0.2);
      vt.lookAt(t < C.help ? 620 : 540, F - 330); vt.face('smile', 0, 0);
      R.tagRender(S, t, C.name - 0.1, C.can + 1.5);
    },
  });

  const held = (S, name, p, i, dx, dy, sc, r) => S.put(name, p.hw[i][0] + p.st.flip * dx, p.hw[i][1] + dy, sc || 1, (r || 0) * p.st.flip);
  const HP = R.CAST.waiter_b;                 // the waiter who meets a new task (ContentWriter 2026-12-03)
  const slip = (cls, txt) => '<g class="' + cls + '"><rect x="-40" y="-30" width="80" height="60" rx="5" fill="#FFE680" stroke="' + INK + '" stroke-width="4"/><rect x="-26" y="-14" width="14" height="14" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="3"/><rect x="-6" y="-12" width="36" height="7" rx="3" fill="' + INK + '" opacity=".7"/><rect x="-26" y="8" width="52" height="7" rx="3" fill="#B9AFA2"/></g>';
  const pose = (S, p, name, x, y, sc, r, t0) => S.put(name, x, y, sc, r, t0);

  // =========================================================================================== 3 help: train and help / listen first
  R.scene('help', {
    people: { ow: OWN, vt: VET, sn: SEN, nw: NEW }, order: ['p:sn', 'p:nw', 'front', 'r:rota', 'p:ow', 'p:vt', 'r:padS', 'r:pen', 'r:blk', 'r:ok', 'r:bb'],
    props: {
      padS: R.ticket('pd', { w: 96, h: 120 }), pen: R.pen('pen-i'), ok: R.mark('ok-i', '✓', 90, '#2B7A4B'), bb: R.bubble('bb-i', '💬', 40, '#fff', 1),
      rota: '<g><path d="M-110 100 L-150 330 M110 100 L150 330" stroke="#8F623B" stroke-width="12" stroke-linecap="round"/><rect x="-160" y="-108" width="320" height="216" rx="12" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/>' +
        '<text y="-70" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">ตารางงาน</text><path d="M-150 -46 H150 M-100 -46 V100 M-50 -46 V100 M0 -46 V100 M50 -46 V100 M100 -46 V100" stroke="#D9D2C4" stroke-width="3"/>' +
        [[-100, [0]], [-50, [0, 1, 2]], [0, [0, 1, 2]], [50, [0, 1, 2]], [100, [0]]].map(([x, rows], ci) => rows.map((r) => (ci === 1 && r === 2) ? '' : '<rect x="' + (x - 21) + '" y="' + (-38 + r * 46) + '" width="42" height="38" rx="6" fill="' + ['#BFD6F2', '#F7C6BD', '#BFE5CC', '#FFE680', '#DCC6F0'][(ci + r) % 5] + '" stroke="' + INK + '" stroke-width="3"/>').join('')).join('') + '</g>',
      blk: '<g><rect x="-21" y="-19" width="42" height="38" rx="6" fill="#F7C6BD" stroke="' + INK + '" stroke-width="3"/></g>',
    },
    overlay: () => '',
    cues: (T) => ({ want: T('อยากทำแต่'), train: T('ฝึก'), help: T('มีคนช่วย'), skilled: T('ส่วนคนที่ทำเป็น'), tired: T('หมดแรง'), listen: T('ลองฟัง'), heavy: T('งานหนัก'), meaning: T('ไม่เห็นความหมาย'), not: T('ไม่ได้ต้องการ'), train2: T('อบรมเพิ่ม') }),
    cam: (C, V) => V
      ? [[0, 1800, 620, 1.7], [C.skilled - 0.3, 1800, 620, 1.7], [C.skilled + 0.9, 790, 620, 1.5], [C.train2 + 2, 790, 620, 1.5]]
      : [[0, 1660, 540, 1.7], [C.skilled - 0.3, 1660, 540, 1.7], [C.skilled + 0.9, 790, 540, 1.4], [C.train2 + 2, 790, 540, 1.4]],
    frame(t, S, C, V) {
      const { ow, vt, sn, nw } = S.p, tail = 6;
      // --- A: the desk. The senior writes an order, then hands pad and pen to the new hire who repeats it back
      sn.move(t, [[0, 1690]], F, 1); nw.move(t, [[0, 1800]], F, -1);
      const hand = seg(t, C.train - 0.2, C.train + 0.8), wig = Math.sin(t * 15) * 6, wr = (t > C.want + 0.4 && t < C.train - 0.3) ? 1 : 0;
      const padX = lerp(1730, 1770, eio(hand)), padY = DESK - 64;
      sn.hands(t, { l: [[0.1, 1726, DESK - 70], [C.train - 0.3, 1740, DESK - 70], [C.train + 0.5, 1760, DESK - 70], [C.train + 0.9, 1672, DESK - 120]], r: [[0.1, 1740, DESK - 96], [C.want + 0.4, 1744 + wig, DESK - 96 + wig / 2], [C.train - 0.3, 1744 + wig, DESK - 96], [C.train + 0.3, 1770, DESK - 70], [C.train + 0.8, 1672, DESK - 150], [C.help + 2.2, 1650, DESK - 160], [C.skilled - 0.4, 1650, DESK - 160]] });
      nw.hands(t, { l: [[C.train - 0.3, 1810, DESK - 70], [C.train + 0.6, 1780, DESK - 70], [C.skilled, 1780, DESK - 70]], r: [[C.train + 0.5, 1790, DESK - 100], [C.train + 1.0, 1778 + wig, DESK - 100 + wig / 2], [C.skilled - 0.2, 1778 + wig, DESK - 100], [C.skilled, 1800, DESK - 80]] });
      const hasPad = t < C.train + 0.6 ? sn : nw, hi = t < C.train + 0.6 ? 0 : 0;
      held(S, 'padS', hasPad, 0, 6, -30, 0.85, -4);   // pad held low (was 108 px above the hand and covered the mouths of both people, 26.5–30.5 s): faces stay visible (ContentWriter 2026-12-03)
      held(S, 'pen', t < C.train + 0.5 ? sn : nw, 1, 8, 6, 0.8, 60);
      sn.lookAt(t < C.train ? 1744 : 1790, DESK - 90); sn.face('smile', 0, 0);
      nw.lookAt(t < C.train ? 1744 : 1778, DESK - 90); nw.face(t > C.train + 0.5 && t < C.skilled ? 'open' : 'smile', 0, 0);
      S.put('bb', 1800, F - 520, 1, 0, C.train + 0.8); if (t > C.skilled - 0.2) S.e.bb.style.opacity = 0;
      S.put('ok', 1700, F - 470, 1, 0, C.help + 0.3); if (t > C.skilled - 0.2) S.e.ok.style.opacity = 0;
      // --- B: the easel with the rota; the veteran, tired; the owner listens, then moves a block together with her
      ow.move(t, [[0, 560]], F, 1); vt.move(t, [[0, 1000]], F, -1);
      const pick = seg(t, C.not - 0.9, C.not - 0.1), drop = seg(t, C.not + 0.2, C.not + 0.9), mv = eio(Math.min(1, Math.max(0, (t - (C.not - 0.1)) / 0.7)));
      const bx = lerp(730, 680, mv), by = 500 + 62 - Math.sin(Math.PI * mv) * 28;
      const own = (t < C.not - 0.1);
      ow.hands(t, { l: null, r: [[C.heavy - 0.3, 695, 575], [C.heavy + 0.3, 695, 575], [C.not - 0.9, 715, 570], [C.not - 0.1, 730, 562], [C.not + 0.7, 680, 562], [C.not + 1.0, 670, 566], [C.not + 1.4, 590, 650]] });
      vt.hands(t, { l: null, r: [[C.tired - 0.5, 940, 600], [C.tired, 920, 585], [C.heavy, 890, 545], [C.heavy + 1.0, 890, 545], [C.meaning, 910, 640], [C.meaning + 0.4, 925, 590], [C.meaning + 1.2, 925, 590], [C.meaning + 1.6, 950, 650]] });
      if (t > C.skilled) { S.put('blk', t < C.not - 0.1 ? 730 : bx, t < C.not - 0.1 ? 562 : by, 1.0, 0); }
      ow.lookAt(t < C.heavy - 0.2 ? 1000 : t < C.not - 0.8 ? 890 : bx, t < C.heavy - 0.2 ? F - 330 : t < C.not - 0.8 ? 500 : by); ow.face(t < C.not ? 'flat' : 'smile', 0, t < C.not ? Math.sin(t * 2.4) * 3 + 2 : 0);
      vt.lookAt(t < C.meaning ? 670 : 580, t < C.meaning ? 520 : F - 330); vt.face(t < C.not ? (t > C.tired - 0.2 ? 'flat' : 'smile') : 'smile', t > C.tired - 0.2 && t < C.not ? -1 : 0, t > C.tired - 0.2 && t < C.not ? -5 : 0);
      S.put('rota', 780, 500, 1, 0);
    },
  });

  // =========================================================================================== 4 trust: break it down and follow up / clear goal, own authority, step back
  R.scene('trust', {
    people: { sn: SEN, hp: HP, ow: OWN, ch: CHEF },
    order: ['r:cal', 'p:sn', 'p:hp', 'r:big', 'r:s1', 'r:s2', 'r:s3', 'r:pencil', 'p:ow', 'p:ch', 'r:goal', 'r:pan', 'r:steam', 'r:q'],
    props: {
      big: '<g><rect x="-60" y="-44" width="120" height="88" rx="6" fill="#F7C6BD" stroke="' + INK + '" stroke-width="5"/><rect x="-42" y="-24" width="84" height="9" rx="4" fill="' + INK + '"/><rect x="-42" y="-4" width="64" height="9" rx="4" fill="#B9AFA2"/><rect x="-42" y="16" width="74" height="9" rx="4" fill="#B9AFA2"/></g>',
      s1: slip('s1-i'), s2: slip('s2-i'), s3: slip('s3-i'), pencil: R.pen('pc-i'),
      cal: '<g><rect x="-100" y="-80" width="200" height="160" rx="10" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><rect x="-100" y="-80" width="200" height="34" rx="10" fill="#E5402F" stroke="' + INK + '" stroke-width="5"/><path d="M-70 -30 V70 M-30 -30 V70 M10 -30 V70 M50 -30 V70 M-90 0 H90 M-90 36 H90" stroke="#D9D2C4" stroke-width="3"/><circle class="cal-r" cx="30" cy="18" r="22" fill="none" stroke="#E5402F" stroke-width="6" pathLength="100" stroke-dasharray="100 100" stroke-dashoffset="100"/><text x="0" y="-52" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">นัดติดตาม</text></g>',
      goal: '<g><rect x="-62" y="-80" width="124" height="160" rx="10" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><rect x="-62" y="-80" width="20" height="160" rx="8" fill="#E5402F" stroke="' + INK + '" stroke-width="5"/><circle cx="8" cy="-8" r="38" fill="none" stroke="' + INK + '" stroke-width="6"/><circle cx="8" cy="-8" r="22" fill="none" stroke="#E5402F" stroke-width="6"/><circle cx="8" cy="-8" r="7" fill="#E5402F"/><text x="8" y="62" text-anchor="middle" font-size="26" font-weight="700" fill="' + INK + '">เป้าหมาย</text><g class="gl-ok"><circle cx="56" cy="-70" r="22" fill="#2B7A4B" stroke="' + INK + '" stroke-width="4"/><path d="M45 -70 l8 9 l14 -17" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>',
      pan: '<g><path d="M-8 0 H70" stroke="#59606E" stroke-width="12" stroke-linecap="round"/><ellipse cx="-50" cy="0" rx="54" ry="16" fill="#3A3F4A" stroke="' + INK + '" stroke-width="4"/><g class="pn-f"><circle cx="-66" cy="-8" r="9" fill="#E5402F"/><circle cx="-44" cy="-12" r="8" fill="#2B7A4B"/><circle cx="-30" cy="-6" r="8" fill="#FFC21A"/></g></g>',
      steam: '<g fill="none" stroke="#B9AFA2" stroke-width="6" stroke-linecap="round"><path d="M-30 0 q-10 -24 0 -48"/><path d="M0 0 q-10 -24 0 -48"/><path d="M30 0 q-10 -24 0 -48"/></g>', q: R.mark('q-i', '?', 90),
    },
    cues: (T) => ({ neither: T('ถ้ายังทำไม่เป็น'), obst: T('คุยอุปสรรค'), split: T('แบ่งงานเล็ก'), follow: T('นัดติดตาม'), both: T('ส่วนคนที่ทั้ง'), goal: T('เป้าหมายชัด'), auth: T('อำนาจ'), back: T('ไม่ต้องยืนคุม') }),
    cam: (C, V) => V
      ? [[0, 470, 620, 1.7], [C.both - 0.4, 470, 620, 1.7], [C.both + 0.8, 1010, 620, 1.7], [C.back + 3, 1010, 620, 1.7]]
      : [[0, 560, 540, 1.3], [C.both - 0.4, 560, 540, 1.3], [C.both + 0.8, 1100, 540, 1.45], [C.back + 3, 1100, 540, 1.45]],
    frame(t, S, C, V) {
      const { sn, hp, ow, ch } = S.p, TOP = 636;
      // --- A: the prep table. A big task is split into three small slips; the helper takes the first; a follow-up date is circled
      sn.move(t, [[0, 330]], F, 1); hp.move(t, [[0, 570]], F, -1);
      const bigIn = seg(t, C.neither + 0.3, C.neither + 0.9), splitT = seg(t, C.split - 0.2, C.split + 0.5);
      sn.hands(t, { l: [[C.neither, 400, TOP - 20], [C.obst + 1.2, 405, TOP - 40], [C.follow + 4, 405, TOP - 40]], r: [[C.split - 0.3, 410, TOP - 60], [C.split + 0.2, 470, TOP - 10], [C.split + 0.9, 450, TOP - 60], [C.follow - 0.2, 430, TOP - 80], [C.follow + 0.2, 380, 520], [C.follow + 1.6, 405, 490], [C.follow + 2.0, 405, 480], [C.follow + 2.6, 360, 620]] });
      hp.hands(t, { l: [[C.split + 0.5, 570, TOP - 50], [C.split + 1.0, 545, 590], [C.split + 1.6, 545, 590], [C.split + 2.0, 590, 640]], r: [[C.neither - 0.2, 590, 600], [C.neither, 545, 560], [C.obst + 1.3, 545, 560], [C.obst + 1.6, 585, 640]] });
      S.put('big', 500, TOP - 46, 1, -3); S.e.big.style.opacity = (bigIn * (1 - splitT)).toFixed(2);
      [0, 1, 2].forEach((i) => { const a = seg(t, C.split + 0.1 + i * 0.28, C.split + 0.5 + i * 0.28), take = i === 0 ? seg(t, C.split + 1.0, C.split + 1.6) : 0; const x = lerp(500, 440 + i * 62, eio(a)), y = TOP - 32 - Math.sin(Math.PI * a) * 40; const p = i === 0 && take > 0 ? [hp.hw[0][0] - 10, hp.hw[0][1] - 20] : [x, y]; if (a > 0) S.put('s' + (i + 1), p[0], p[1], 0.8, i === 0 && take > 0 ? 0 : (i - 1) * 4); });
      S.put('cal', 200, 440, 1, 0);
      const ring = seg(t, C.follow + 0.8, C.follow + 1.6); S.e.cal.querySelector('.cal-r').setAttribute('stroke-dashoffset', (100 * (1 - ring)).toFixed(1));
      if (t > C.follow + 0.4 && t < C.follow + 2.4) { S.put('pencil', sn.hw[0 + 0][0] * 0 + sn.hw[0][0], sn.hw[0][1] + 6, 0.8, 30); }
      sn.lookAt(t < C.split ? 545 : t < C.follow ? 440 : 230, t < C.follow ? TOP - 50 : 470); sn.face('smile', 0, 0);
      hp.lookAt(t < C.neither + 1.0 ? 500 : t < C.split + 1.0 ? 470 : 440, TOP - 60); hp.face(t < C.split + 1.6 ? 'worry' : 'smile', t < C.split + 1.0 ? 1 : 0, 0);
      S.put('q', 600, F - 520, 1, 0, C.neither + 0.1); if (t > C.split) S.e.q.style.opacity = 0;
      // --- B: the stove. The owner hands over the goal notebook (with an "OK" badge for the right to decide), steps back; the chef cooks his own way
      const step = seg(t, C.back - 0.3, C.back + 0.7);
      ow.move(t, [[0, 900], [C.back, 900], [C.back + 0.8, 790]], F, 1); ch.move(t, [[0, 1090]], F, -1);
      const hnd = seg(t, C.goal - 0.2, C.goal + 0.7), take2 = seg(t, C.goal + 0.3, C.goal + 1.0);
      ow.hands(t, { l: null, r: [[C.both + 0.2, 960, 600], [C.goal, 985, 565], [C.goal + 0.5, 1000, 568], [C.goal + 0.9, 1000, 568], [C.back - 0.2, 950, 640], [C.back + 0.5, 880, 660]] });
      ch.hands(t, { l: null, r: [[C.goal + 0.2, 1040, 590], [C.goal + 0.6, 1004, 570], [C.goal + 1.2, 1030, 580], [C.goal + 1.6, 1050, 640], [C.back + 0.1, 1040, 640], [C.back + 0.5, 1020 + Math.sin(t * 9) * 12, 610 + Math.cos(t * 9) * 8], [C.back + 4, 1020 + Math.sin(t * 9) * 12, 610 + Math.cos(t * 9) * 8]] });
      if (t > C.both + 0.2) { if (t < C.goal + 0.3) held(S, 'goal', ow, 1, 26, -36, 0.8, 4); else if (t < C.goal + 1.3) held(S, 'goal', ch, 1, 26, -36, 0.8, -4); else S.put('goal', 1010, 560, 0.7, 0); }
      S.e.goal && S.e.goal.querySelector('.gl-ok') && (S.e.goal.querySelector('.gl-ok').style.opacity = seg(t, C.auth - 0.1, C.auth + 0.3).toFixed(2));
      if (t > C.back + 0.3) { S.put('pan', ch.hw[1][0] + 4, ch.hw[1][1] + 4, 1, 0); const hop = Math.abs(Math.sin(t * 9)); S.e.pan.querySelector('.pn-f').setAttribute('transform', 'translate(0 ' + (-hop * 14).toFixed(1) + ')'); S.put('steam', ch.hw[1][0] - 50, ch.hw[1][1] - 24, 1, 0); S.e.steam.style.opacity = (0.4 + 0.4 * Math.sin(t * 5)).toFixed(2); }
      ow.lookAt(t < C.goal ? 1000 : t < C.back ? 1050 : 1060, F - 330); ow.face('smile', 0, step * 3);
      ch.lookAt(t < C.goal ? 940 : t < C.back + 0.3 ? 1004 : 1000, t < C.back + 0.3 ? 540 : 640); ch.face(t > C.back + 0.5 ? 'grin' : 'flat', 0, 0);
      const gone = t > C.both + 0.8 ? 0 : 1; sn.show(gone); hp.show(gone);       // A has left the frame after the pan: no half people at the edge
    },
  });

  // =========================================================================================== 5 change: same person, different task; readiness moves
  const MACHINE = '<g><rect x="-52" y="-150" width="104" height="150" rx="10" fill="#8D97A5" stroke="' + INK + '" stroke-width="6"/><rect x="-38" y="-132" width="76" height="62" rx="6" fill="#1D2430"/><rect class="mc-scr" x="-34" y="-128" width="68" height="54" rx="4" fill="#245FA6"/><path class="mc-ok" d="M-18 -100 l12 14 l24 -28" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/><circle cx="-24" cy="-48" r="8" fill="#FFC21A"/><circle cx="0" cy="-48" r="8" fill="#E5402F"/><circle cx="24" cy="-48" r="8" fill="#2B7A4B"/><rect x="-30" y="-28" width="60" height="14" rx="4" fill="#59606E"/><rect x="-28" y="-170" width="56" height="26" rx="8" fill="#FFC21A" stroke="' + INK + '" stroke-width="4" transform="rotate(-6)"/><text x="0" y="-150" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '" transform="rotate(-6)">ใหม่</text></g>';
  const STEPS = '<g><rect x="-44" y="-58" width="88" height="116" rx="6" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/>' + [0, 1, 2].map((i) => '<circle cx="-22" cy="' + (-30 + i * 34) + '" r="12" fill="#E5402F"/><text x="-22" y="' + (-24 + i * 34) + '" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">' + (i + 1) + '</text><rect x="-4" y="' + (-34 + i * 34) + '" width="38" height="8" rx="4" fill="#B9AFA2"/>').join('') + '</g>';
  R.scene('change', {
    people: { nw: NEW, sn: SEN, vt: VET, ow: OWN }, order: ['r:mach', 'p:nw', 'p:sn', 'p:vt', 'p:ow', 'r:plate', 'r:stps', 'r:ok', 'r:q', 'r:nb'],
    props: { mach: MACHINE, plate: R.plate('pl-i', '#E5402F'), stps: STEPS, ok: R.mark('ok-i', '✓', 100, '#2B7A4B'), q: R.mark('q-i', '?', 100), nb: NB({ dots: true }) },
    cues: (T) => ({ same: T('คนเดียวกัน'), good1: T('คล่องงานหนึ่ง'), learn: T('ต้องฝึกอีกงาน'), ready: T('ความพร้อมเปลี่ยนได้'), back: T('กลับมาคุย'), result: T('ดูผล'), notuse: T('ไม่ใช้ตาราง'), good: T('เก่ง'), lazy: T('ขี้เกียจ') }),
    cam: (C, V) => V
      ? [[0, 580, 600, 1.9], [C.learn - 0.2, 580, 600, 1.9], [C.learn + 0.5, 570, 600, 1.9], [C.ready - 0.3, 570, 600, 1.9], [C.ready + 0.5, 1150, 590, 2.0], [C.back - 0.4, 1150, 590, 2.0], [C.back + 0.5, 570, 600, 1.9], [C.result + 1.0, 570, 600, 1.9], [C.result + 1.7, 1150, 590, 2.0], [C.notuse + 0.6, 1150, 590, 2.0], [C.notuse + 1.6, 790, 600, 1.2], [C.notuse + 5, 790, 600, 1.2]]
      : [[0, 600, 540, 1.45], [C.ready - 0.3, 600, 540, 1.45], [C.ready + 0.6, 700, 540, 1.4], [C.notuse + 3, 700, 540, 1.4]],
    frame(t, S, C, V) {
      const { nw, sn, vt, ow } = S.p, TOP = 636, MX = 665;
      S.put('mach', MX, TOP, 1, 0);
      // nw: plates the dish he knows (✓), then stops at the new machine; later presses it with help
      const turn = t > C.learn - 0.1;
      nw.move(t, [[0, 545]], F, turn ? 1 : -1);
      const plating = t < C.learn - 0.3, wig = Math.sin(t * 11) * 10;
      nw.hands(t, { l: [[0.1, 500, TOP - 60], [C.learn - 0.4, 500, TOP - 60]], r: plating ? [[0.1, 480, TOP - 70], [C.same + 0.2, 470 + wig, TOP - 55 - Math.abs(wig) * 0.5], [C.learn - 0.5, 470 + wig, TOP - 55]] : [[C.learn - 0.2, 600, TOP - 120], [C.learn + 0.5, 620, 575], [C.ready + 1.5, 620, 575], [C.back + 1.0, 618, 572], [C.back + 1.4, 625, 560], [C.back + 1.7, 618, 572], [C.result + 1.4, 618, 572], [C.result + 1.8, 580, 650]] });
      S.put('plate', 478, TOP - 8, 0.9, 0);
      const gather = t > C.notuse + 0.3; nw.lookAt(gather ? 1100 : (plating ? 478 : 665), gather ? F - 200 : (plating ? TOP - 20 : 560)); nw.face(t < C.learn ? 'smile' : (t < C.back + 1.0 ? 'worry' : (t > C.result ? 'grin' : 'smile')), t > C.learn && t < C.back + 1.0 ? 1 : 0, 0);
      S.put('ok', 478, F - 520, 1, 0, C.good1 + 0.1); if (t > C.learn - 0.3) S.e.ok.style.opacity = 0;
      S.put('q', MX, F - 520, 1, 0, C.learn + 0.4); if (t > C.back + 0.4) S.e.q.style.opacity = 0;
      // machine screen: idle, then pressed correctly
      const scr = S.e.mach.querySelector('.mc-scr'), mok = S.e.mach.querySelector('.mc-ok'); const pass = t > C.result + 0.2; scr.setAttribute('fill', pass ? '#2B7A4B' : '#245FA6'); mok.style.opacity = pass ? 1 : 0;
      // sn: walks in from the left and guides the hand
      const sx = kl(t, [[0, 200], [C.back - 0.2, 200], [C.back + 1.0, 430]])[0];
      sn.move(t, [[0, 200], [C.back - 0.2, 200], [C.back + 1.0, 430]], F, 1); sn.show(seg(t, C.back - 0.3, C.back - 0.1) * 1);
      sn.hands(t, { l: null, r: [[C.back + 1.0, 500, 600], [C.back + 1.5, 560, 575], [C.result - 0.2, 560, 575], [C.result + 1.2, 440, 640]] });
      sn.lookAt(gather ? 1100 : (t < C.back + 1.2 ? 545 : 610), gather ? F - 200 : 560); sn.face('smile', 0, 0);
      // vt: shows a steps card for the machine and sticks it on
      vt.move(t, [[0, 775]], F, -1); const stick = seg(t, C.back + 0.3, C.back + 1.2);
      vt.hands(t, { l: null, r: [[C.back - 0.2, 760, 640], [C.back + 0.3, 740, 620], [C.back + 1.0, 705, 590], [C.back + 2.0, 700, 580], [C.back + 2.6, 760, 640]] });
      if (t > C.back - 0.5) { if (t < C.back + 1.1) held(S, 'stps', vt, 1, -10, -30, 0.9, -4); else S.put('stps', 706, 560, 0.7, -3); }
      vt.lookAt(gather ? 1100 : (t < C.back + 1.2 ? 700 : 620), gather ? F - 200 : 560); vt.face('smile', 0, 0);
      // owner: notebook with two dots, one person two tasks; the second dot moves up when it works
      ow.move(t, [[0, 1075]], F, 1);
      ow.hands(t, { l: [[C.ready - 0.4, 980, F - 120], [C.notuse + 4, 980, F - 120]], r: [[C.ready - 0.4, 1225, F - 120], [C.notuse + 4, 1225, F - 120]] });
      if (t > C.ready - 0.4) { S.put('nb', 1100, F - 150, 0.9, 0, C.ready - 0.3); const u = eio(seg(t, C.result + 1.5, C.result + 2.5));
        const d1 = S.e.nb.querySelector('.nb-d1'), d2 = S.e.nb.querySelector('.nb-d2'), lk = S.e.nb.querySelector('.nb-lk'), t1 = S.e.nb.querySelector('.nb-t1'), t2 = S.e.nb.querySelector('.nb-t2');
        ['.nb-ay', '.nb-ax'].forEach((c) => S.e.nb.querySelector(c).setAttribute('stroke-dashoffset', 0)); S.e.nb.querySelector('.nb-hy').style.opacity = 1; S.e.nb.querySelector('.nb-hx').style.opacity = 1; S.e.nb.querySelector('.nb-ly').style.opacity = 1; S.e.nb.querySelector('.nb-lx').style.opacity = 1;
        const y2 = lerp(36, 4, u), a1 = seg(t, C.ready, C.ready + 0.4), a2 = seg(t, C.ready + 0.5, C.ready + 0.9);
        d1.setAttribute('transform', 'translate(18 -26) scale(' + a1.toFixed(2) + ')'); d2.setAttribute('transform', 'translate(18 ' + y2.toFixed(1) + ') scale(' + a2.toFixed(2) + ')'); lk.setAttribute('d', 'M18 -9 V' + (y2 - 17).toFixed(1)); lk.style.opacity = a2;
        [[t1, -20, a1], [t2, y2 + 6, a2]].forEach(([e, y, a]) => { e.setAttribute('x', 42); e.setAttribute('y', y); e.setAttribute('font-size', 19); e.style.opacity = a; }); }
      const glance = Math.floor(t * 0.9) % 2 && t > C.result; ow.lookAt(t < C.ready - 0.4 ? 700 : (glance ? 620 : 1100), t < C.ready - 0.4 ? 560 : (glance ? 560 : F - 200)); ow.face('smile', 0, 0);
    },
  });

  // =========================================================================================== 6 close: the question for the viewer; the owner lowers the pointing hand and listens
  R.scene('close', {
    people: { vt: VET, nw: NEW, ow: OWN }, order: ['p:vt', 'p:nw', 'front', 'p:ow', 'r:tray', 'r:pl1', 'r:pl2', 'r:padC', 'r:pen', 'r:i1', 'r:i2', 'r:i3'],
    props: { tray: '<g><rect x="-60" y="-14" width="120" height="14" rx="5" fill="#B9AFA2" stroke="' + INK + '" stroke-width="4"/></g>', pl1: R.plate('p1-i', '#E5402F'), pl2: R.plate('p2-i', '#2B7A4B'), padC: R.ticket('pc', { w: 96, h: 120 }), pen: R.pen('pen-i'),
      i1: R.bubble('i1-i', '📖', 44, '#BFD6F2', 1), i2: R.bubble('i2-i', '👂', 44, '#FFE680', 1), i3: R.bubble('i3-i', '🤝', 44, '#BFE5CC', -1) },
    end: { title: 'ภาวะผู้นำตามสถานการณ์', sub: 'Situational Leadership', org: 'Paul Hersey · Ken Blanchard', next: (C) => C.next, name: (C) => C.nm },
    cues: (T) => ({ ask: T('ลองถาม'), teach: T('การสอน'), listen: T('การรับฟัง'), trust: T('ความไว้ใจ'), help: T('หัวหน้าควรช่วย'), back: T('เมื่อไหร่ควรถอย'), next: T('ตอนหน้า'), nm: T('เข็มทิศ') }),
    cam: (C, V) => V
      ? [[0, 1560, 620, 1.3], [C.next + 3, 1560, 620, 1.3]]
      : [[0, 1500, 540, 1.4], [C.back, 1500, 540, 1.4], [C.back + 1.0, 1500, 540, 1.45], [C.next + 3, 1500, 540, 1.45]],
    frame(t, S, C, V) {
      const { vt, nw, ow } = S.p;
      // veteran: works on her own the whole time, plates and tickets, never looks up
      vt.move(t, [[0, 1500]], F, -1);
      const cyc = (t * 0.55) % 1, a = eio(Math.min(1, cyc * 2)), b = Math.max(0, cyc * 2 - 1);
      vt.hands(t, { l: null, r: [[0, 1440, DESK - 40], [0.9, 1425, DESK - 90], [1.8, 1440, DESK - 40], [2.7, 1425, DESK - 90], [3.6, 1440, DESK - 40], [4.5, 1425, DESK - 90], [5.4, 1440, DESK - 40], [6.3, 1425, DESK - 90], [7.2, 1440, DESK - 40], [8.1, 1425, DESK - 90], [9.0, 1440, DESK - 40], [9.9, 1425, DESK - 90], [10.8, 1440, DESK - 40], [11.7, 1425, DESK - 90], [12.6, 1440, DESK - 40], [13.5, 1425, DESK - 90], [14.4, 1440, DESK - 40], [15.3, 1425, DESK - 90], [16.2, 1440, DESK - 40], [17.1, 1425, DESK - 90]] });
      S.put('tray', 1400, DESK + 2, 1, 0); S.put('pl1', 1400, DESK - 6, 0.8, 0); S.put('pl2', 1445, DESK - 6, 0.8, 0);
      held(S, 'pl1', vt, 1, -8, 4, 0.8, 0);
      vt.lookAt(1420, DESK - 20); vt.face('smile', 0, 0);
      // new hire: looks at the owner for advice, then writes the next ticket himself
      nw.move(t, [[0, 1780]], F, -1); const own = t > C.back + 0.8, wig = Math.sin(t * 15) * 6;
      nw.hands(t, { l: [[0.2, 1740, DESK - 60], [C.next + 4, 1740, DESK - 60]], r: own ? [[C.back + 0.4, 1730, DESK - 90], [C.back + 1.0, 1722 + wig, DESK - 100 + wig / 2], [C.next + 4, 1722 + wig, DESK - 100]] : [[0.2, 1750, DESK - 100], [C.back, 1745, DESK - 96]] });
      held(S, 'padC', nw, 0, 4, -108, 0.85, -4); held(S, 'pen', nw, 1, 6, 6, 0.8, 55);
      nw.lookAt(own ? 1730 : 1250, own ? DESK - 90 : F - 330); nw.face(own ? 'smile' : 'open', own ? 0 : 1, 0);
      // owner: steps forward with the hand raised to point at each step, hesitates, lowers it, steps back and listens
      const fwd = seg(t, 0.2, C.teach), x = lerp(1230, 1290, eio(fwd)) - 40 * eio(seg(t, C.back, C.back + 0.8));
      ow.move(t, [[0, 1230], [C.teach, 1290], [C.back, 1290], [C.back + 0.8, 1250]], F, 1);
      const ptr = [[C.ask, 1360, 560], [C.teach, 1390, 540], [C.help, 1380 + Math.sin(t * 7) * 14, 548 + Math.cos(t * 7) * 8], [C.back - 0.3, 1385, 548]];
      const ear = [[C.back + 0.5, ow.st.x + 62, 520], [C.back + 4, ow.st.x + 62, 520]];
      ow.hands(t, { l: null, r: t < C.back - 0.2 ? ptr : (t < C.back + 1.0 ? [[C.back - 0.2, 1385, 548], [C.back + 0.7, ow.st.x + 62, 520], [C.back + 4, ow.st.x + 62, 520]] : ear) });
      ow.lookAt(1700, F - 330); ow.face(t > C.back ? 'flat' : 'open', t > C.back ? 1 : 0, t > C.back ? 5 : 0);
      // three small icons: teach / listen / trust
      S.put('i1', 1780, F - 520, 1, 0, C.teach - 0.1); S.put('i2', ow.st.x + 10, F - 520, 1, 0, C.listen - 0.1); S.put('i3', 1500, F - 520, 1, 0, C.trust - 0.1);
      S.e.i1.style.opacity = (+S.e.i1.style.opacity * (1 - seg(t, C.back - 0.3, C.back))).toFixed(2); S.e.i2.style.opacity = (+S.e.i2.style.opacity * (1 - seg(t, C.back - 0.3, C.back))).toFixed(2); S.e.i3.style.opacity = (+S.e.i3.style.opacity * (1 - seg(t, C.back - 0.3, C.back))).toFixed(2);
    },
  });

  R.mount();
})();
