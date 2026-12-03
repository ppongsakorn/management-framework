/* EP.12 OKR, 90-second remake (CodeClip.4). Six scenes, narration word for word from batch-B-EP9-10-11-12.md.
   One restaurant world (r90.js): the easel board stands in front of the pass window (x 940-1440), the order desk is at 1400-1860, the dining room beyond.
   Story: the kanban board is full of finished cards but the regular's table stays empty; the owner draws the goal (customers who come back, income above cost),
   writes three key results row by row on the spoken words (30->45, 80->95, 12->16, all %, row two is the share of food served within 15 minutes),
   a training card is moved from "result" to "method", after three months the actual column is filled (43, 96, 15; only the second row meets its target),
   the owner picks up photos of a second site but goes back to look at the kitchen and the quality notes first. No branch is approved.
   Cues are spoken words from the recorded voice (Thai number words are in the aligned text; Whisper digit forms are listed as alternatives). */
(() => {
  const R = window.R90, CF = window.CF, K = CF.K, { seg, lerp, eio } = K, INK = '#1D2430', F = R.FLOOR, DESK = R.DESK, op = R.op, kf = R.kf;
  const CH = R.CAST.chef, SN = R.CAST.senior, OW = R.CAST.owner, NW = R.CAST.newbie, GU = R.CAST.customer_b;
  const BX = 1190, BY = 570, BYC = 525;                                  // easel board centre in world coordinates
  const hold = (x, y) => [[-99, x, y], [999, x, y]];          // a hand target that is always on
  const ease = (t, a, b) => eio(seg(t, a, b));
  const clampv = (v, a, b) => Math.min(b, Math.max(a, v));
  const st = (s) => ' stroke="' + INK + '" stroke-width="' + s + '"';
  const txt = (x, y, s, fs, fill, extra) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + fs + '" font-weight="700" fill="' + (fill || INK) + '"' + (extra || '') + '>' + s + '</text>';
  const poly = (pts, p) => { const L = []; let tot = 0; for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); L.push(d); tot += d; } let a = clampv(p, 0, 1) * tot; for (let i = 0; i < L.length; i++) { if (a <= L[i] || i === L.length - 1) { const u = L[i] ? a / L[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]; } a -= L[i]; } return pts[pts.length - 1]; };
  const setDash = (el, p) => el.setAttribute('stroke-dashoffset', (100 * (1 - clampv(p, 0, 1))).toFixed(1));
  const easelLegs = '<path d="M-200 150 L-232 252 M200 150 L232 252 M0 150 L0 252" stroke="#8F623B" stroke-width="14" stroke-linecap="round"/>';
  const empty = 'M0 0';

  // an empty regular's table at the window: chair, table, two cups, a small tent card
  const REG_EMPTY = '<g transform="translate(2800 ' + F + ')"><g transform="translate(170 0) scale(-1 1)"><rect x="-6" y="-190" width="14" height="190" rx="5" fill="#7A5A3A"/><rect x="-44" y="-112" width="86" height="16" rx="6" fill="#8F623B"' + st(4) + '/><rect x="-44" y="-96" width="12" height="96" fill="#7A5A3A"/><rect x="30" y="-96" width="12" height="96" fill="#7A5A3A"/></g>' +
    '<g transform="translate(0 -180)"><rect x="-120" y="-14" width="240" height="22" rx="8" fill="#B98B5E"' + st(6) + '/><rect x="-100" y="8" width="16" height="100" fill="#8F623B"/><rect x="84" y="8" width="16" height="100" fill="#8F623B"/>' +
    '<rect x="-70" y="-44" width="34" height="30" rx="6" fill="#fff"' + st(4) + '/><rect x="36" y="-44" width="34" height="30" rx="6" fill="#fff"' + st(4) + '/><path d="M-12 -14 L0 -58 L12 -14 Z" fill="#FFF4E3"' + st(3) + '/><path d="M0 -30 c-8 -8 -14 4 0 12 c14 -8 8 -20 0 -12z" fill="#E5402F"/></g></g>';

  // the kit's dining room has two faceless seated silhouettes (x 2280 and 2620); the brief wants no faceless people, so this layer paints the wall back over them and redraws the chairs
  const CHAIR = (x, flip) => '<g transform="translate(' + x + ' ' + F + ') scale(' + flip + ' 1)"><rect x="-6" y="-190" width="14" height="190" rx="5" fill="#7A5A3A"/><rect x="-44" y="-112" width="86" height="16" rx="6" fill="#8F623B"' + st(4) + '/><rect x="-44" y="-96" width="12" height="96" fill="#7A5A3A"/><rect x="30" y="-96" width="12" height="96" fill="#7A5A3A"/></g>';
  const NOSIL = [2280, 2620].map((x) => '<rect x="' + (x - 46) + '" y="' + (F - 340) + '" width="92" height="80" fill="#EFE6D6"/><rect x="' + (x - 46) + '" y="' + (F - 260) + '" width="92" height="164" fill="#E6D9C2"/>').join('') + CHAIR(2270, -1) + CHAIR(2280, 1) + CHAIR(2620, -1);

  // ----------------------------------------------------------------------------------------------- props
  const card = (cls, fill, label) => '<g class="' + cls + '"><rect x="-42" y="-28" width="84" height="56" rx="6" fill="' + fill + '"' + st(4) + '/>' + (label ? txt(0, 7, label, 22) : '<rect x="-26" y="-12" width="40" height="7" rx="3" fill="' + INK + '" opacity=".7"/><rect x="-26" y="2" width="28" height="7" rx="3" fill="' + INK + '" opacity=".35"/>') + '</g>';
  const COLORS = ['#FFE680', '#BFD6F2', '#BFE5CC', '#F7C6BD'];
  const SLOT = (i) => [-165 + 110 * (i % 4), -50 + 74 * Math.floor(i / 4)];
  const boardDone = () => { let s = '<rect x="-250" y="-160" width="500" height="320" rx="14" fill="#FFFDF6"' + st(7) + '/>' + easelLegs +
      '<rect x="-250" y="-160" width="500" height="54" rx="14" fill="#2B7A4B"' + st(7) + '/>' + txt(-8, -120, 'เสร็จ', 36, '#fff') + '<path d="M44 -134 l12 14 l24 -32" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>';
    for (let i = 0; i < 12; i++) { const [x, y] = SLOT(i); s += '<g class="bd-c bd-c' + i + '" transform="translate(' + x + ' ' + y + ')">' + card('', COLORS[i % 4]) + '<path d="M18 -14 l6 8 l12 -16" fill="none" stroke="#2B7A4B" stroke-width="6" stroke-linecap="round"/></g>'; }
    return s; };
  const notebook = (cls, w, h) => '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="8" fill="#FFF4E3"' + st(5) + '/><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="16" height="' + h + '" rx="6" fill="' + INK + '"/>' +
    [0, 1, 2].map((r) => '<rect x="' + (-w / 2 + 32) + '" y="' + (-h / 2 + 22 + r * (h - 40) / 3) + '" width="' + (w - 54) + '" height="16" rx="5" fill="#E6D9C2"/><rect class="' + cls + '-b' + r + '" x="' + (-w / 2 + 32) + '" y="' + (-h / 2 + 22 + r * (h - 40) / 3) + '" width="' + (w - 54) * [0.3, 0.8, 0.12][r] + '" height="16" rx="5" fill="#BFD6F2"/>').join('') + '</g>';

  // =========================================================================================== 1 hook: board full of finished cards, empty regular table, results notebook
  R.scene('hook', {
    people: { ch: CH, sn: SN, ow: OW },
    order: ['h:' + NOSIL, 'r:board', 'p:ch', 'p:sn', 'front', 'h:' + REG_EMPTY, 'p:ow', 'r:nb', 'r:c1', 'r:c2', 'r:q'],
    props: { board: boardDone(), nb: notebook('nbk', 112, 140), c1: card('c1i', COLORS[2], ''), c2: card('c2i', COLORS[1], ''), q: R.mark('qq', '?', 120) },
    cues: (T) => ({ full: T('เต็มกระดาน', 'กระดาน'), few: T('ลูกค้ากลับมาน้อย', 'ลูกค้ากลับ'), profit: T('กำไร'), lots: T('เราทำได้เยอะ', 'ได้เยอะ'), notyet: T('ยังไม่ได้ทำ'), goal: T('เป้าหมาย') }),
    // 9:16: two static shots joined by hard cuts (board with the team / the empty table with the owner), so nobody is ever cut by the frame edge
    cam: (C, V) => V
      ? [[0, 1160, 500, 1.3], [C.few + 0.3, 1160, 500, 1.3], [C.few + 0.301, 2550, 540, 1.7], [C.lots - 0.2, 2550, 540, 1.7], [C.lots - 0.199, 1160, 500, 1.3], [C.notyet - 0.4, 1160, 500, 1.3], [C.notyet - 0.399, 2550, 540, 1.7], [99, 2550, 540, 1.7]]
      : [[0, 1250, 560, 1.35], [C.few - 0.4, 1250, 560, 1.35], [C.few + 1.4, 1950, 560, 0.9], [99, 1950, 560, 0.9]],
    frame(t, S, C, V) {
      const { ch, sn, ow } = S.p, B = S.e.board;
      S.put('board', BX, BY, 1, 0);
      // cards: ten already stuck, the last two are stuck by the chef and the senior
      const sTick = { 10: 1.2, 11: 1.75 };
      B.querySelectorAll('.bd-c').forEach((g, i) => { const t0 = sTick[i]; g.style.opacity = t0 === undefined ? 1 : (t >= t0 ? 1 : 0); });
      // chef: walks up with a card and sticks it in slot 10
      const s10 = SLOT(10), s11 = SLOT(11), cx = lerp(870, 1040, ease(t, 0.1, 0.95));
      ch.move(t, [[0, 870], [0.1, 870], [0.95, 1040]], F, 1);
      const hit1 = ease(t, 0.8, 1.15);
      ch.hands(t, { l: null, r: [[0.0, cx + 70, 640], [0.8, BX + s10[0] - 30, BY + s10[1] + 20], [1.2, BX + s10[0], BY + s10[1]], [1.5, cx + 60, 640]] });
      const done1 = t >= sTick[10];
      if (!done1) { S.put('c1', ch.hw[1][0] + 6, ch.hw[1][1] - 6, 0.85, -5); }
      ch.lookAt(t < 1.6 ? BX + s10[0] : 1560, t < 1.6 ? BY + s10[1] : 640); ch.face(t < C.few ? 'smile' : 'flat', 0, 0);
      // senior: comes from the right with a card in her hand and sticks it in slot 11
      const SX0 = V ? 1440 : 1500; sn.move(t, [[0, SX0], [0.3, SX0], [1.15, 1350]], F, -1);
      sn.hands(t, { l: null, r: [[0.0, SX0 - 50, 640], [1.2, BX + s11[0] + 30, BY + s11[1] + 20], [1.75, BX + s11[0], BY + s11[1]], [2.05, 1360, 640]] }, [1, 1]);
      if (t < sTick[11]) { S.put('c2', sn.hw[1][0] - 4, sn.hw[1][1] - 6, 0.85, 5); }
      sn.lookAt(BX + s11[0], BY + s11[1]); sn.face(t < C.few ? 'smile' : 'flat', 0, 0);
      // owner: looks at the board, turns to the empty table, walks over, opens the notebook, looks back at the board, then at the table again
      const OWK = V ? [[0, 1620], [C.few + 0.3, 1620], [C.few + 0.301, 2400], [C.few + 3.0, 2560]] : [[0, 1740], [C.few, 1740], [C.few + 3.0, 2760]];   // 9:16: the walk is covered by the cut
      const ox = R.kl(t, OWK)[0];
      if (V) ow.show(t < C.few + 0.3 ? 0 : t < C.lots - 0.2 ? 1 : t < C.notyet - 0.4 ? 0 : 1);   // 9:16: the owner is background in the board shots, only the table shot shows him
      ow.move(t, OWK, F, [[0, -1], [C.few - 0.1, 1], [C.lots, -1], [C.notyet, 1]]);
      const nbOn = seg(t, C.profit - 0.4, C.profit + 0.2) > 0, fl = ow.st.flip;
      const nbx = ox + fl * 112, nby = 600;
      ow.hands(t, { l: nbOn ? hold(ox - fl * 45, 612 + Math.sin(t * 5) * 3) : null, r: nbOn ? hold(nbx, nby) : (t > C.lots && t < C.notyet ? [[C.lots - 0.2, ox - 70, 560], [C.lots + 0.3, ox - 125, 520], [C.notyet - 0.2, ox - 125, 520]] : null) }, [-1, 1]);
      if (nbOn) { S.put('nb', nbx + fl * 4, nby - 36, 0.9, fl * 6); const nbb = S.e.nb; [0.3, 0.8, 0.12].forEach((w, r) => nbb.querySelector('.nbk-b' + r).setAttribute('width', (112 - 54) * w * (1 + 0.0))); }
      const lookT = t < C.few ? [BX, BY] : t < C.lots - 0.2 ? [2960, 650] : t < C.notyet ? [BX, BY + 40] : [2960, 650];
      ow.lookAt(lookT[0], lookT[1]); ow.face(t < C.few ? 'smile' : 'worry', t < C.few ? 0 : 1, t < C.few ? 0 : -3);
      S.put('q', ox + 8, 360, 1, 0, C.goal + 0.1);
    },
  });

  // =========================================================================================== 2 name: the owner draws the goal (customers come back, income above cost), sticks the short goal, a measuring bar
  const bez = (p0, p1, p2, p3, n) => Array.from({ length: (n || 14) + 1 }, (_, i) => { const u = i / (n || 14), v = 1 - u; return [v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]; });
  const circ = (cx, cy, r, n) => Array.from({ length: (n || 16) + 1 }, (_, i) => [cx + r * Math.cos(i / (n || 16) * 2 * Math.PI - Math.PI / 2), cy + r * Math.sin(i / (n || 16) * 2 * Math.PI - Math.PI / 2)]);
  const D = (pts) => 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
  const HEARTP = bez([-190, -2], [-228, -30], [-160, -42], [-190, -14], 10).concat(bez([-190, -14], [-220, -42], [-152, -30], [-190, -2], 10));
  // strokes on the board (board-local coordinates), drawn by the marker in this order: [points, colour, width, duration]
  const STROKES = [
    [[[-215, 140], [-215, 10], [-165, 10], [-165, 140]], INK, 7, 0.35],                                   // door
    [circ(-100, 28, 15), INK, 7, 0.2],                                                                    // customer head
    [[[-100, 43], [-100, 86]], INK, 7, 0.12], [[[-122, 66], [-100, 56], [-78, 66]], INK, 7, 0.15], [[[-118, 132], [-100, 86], [-82, 132]], INK, 7, 0.2],
    [bez([-80, 14], [-60, -22], [-175, -20], [-198, 6], 12), '#E5402F', 6, 0.3],                          // the way back to the door
    [[[-198, 6], [-192, -8]], '#E5402F', 6, 0.05], [[[-198, 6], [-182, 8]], '#E5402F', 6, 0.05],
  ];
  const COIN = (x, y, col) => '<g transform="translate(' + x + ' ' + y + ')"><ellipse rx="30" ry="9" cy="6" fill="#B98B5E"' + st(4) + '/><ellipse rx="30" ry="9" fill="' + col + '"' + st(4) + '/></g>';
  const board2 = () => { let s = '<rect x="-250" y="-160" width="500" height="320" rx="14" fill="#FFFDF6"' + st(7) + '/>' + easelLegs + '<rect x="-250" y="-160" width="500" height="54" rx="14" fill="#245FA6"' + st(7) + '/>' + txt(70, -121, 'เป้าของร้าน', 34, '#fff');
    STROKES.forEach((a, i) => { s += '<path class="st st' + i + '" pathLength="100" d="' + D(a[0]) + '" fill="none" stroke="' + a[1] + '" stroke-width="' + a[2] + '" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="100 100" stroke-dashoffset="100"/>'; });
    s += '<path class="hrt" pathLength="100" d="' + D(HEARTP) + '" fill="#F7C6BD" stroke="#E5402F" stroke-width="5" stroke-linejoin="round" style="opacity:0"/>';
    for (let k = 0; k < 3; k++) s += '<g class="cn cnA' + k + '" style="opacity:0">' + COIN(90, 126 - k * 16, '#FFC21A') + '</g>';
    for (let k = 0; k < 7; k++) s += '<g class="cn cnB' + k + '" style="opacity:0">' + COIN(190, 126 - k * 16, '#FFC21A') + '</g>';
    s += '<path class="dsh" d="M120 78 H225" stroke="#E5402F" stroke-width="4" stroke-dasharray="10 8" fill="none" style="opacity:0"/>';
    s += '<g class="bar" style="opacity:0"><rect x="-210" y="-48" width="420" height="24" rx="10" fill="#fff"' + st(5) + '/><rect class="barf" x="-208" y="-46" width="0" height="20" rx="8" fill="#BFD6F2"/><path d="M-70 -54 V-18 M70 -54 V-18" stroke="' + INK + '" stroke-width="4" opacity=".5"/></g>';
    return s; };
  const gnote = () => '<g><rect x="-72" y="-40" width="144" height="80" rx="6" fill="#FFE680"' + st(4) + '/>' + txt(0, -4, 'ลูกค้ากลับมา', 24) + txt(0, 26, '+ มีกำไร', 24) + '</g>';
  R.scene('name', {
    people: { ch: CH, sn: SN, ow: OW },
    order: ['h:' + NOSIL, 'r:board', 'p:ch', 'p:sn', 'front', 'p:ow', 'r:pen', 'r:note'],
    props: { board: board2(), pen: R.pen('penI'), note: gnote() },
    overlay: (V) => R.tagHTML('OKR', V),
    cues: (T) => ({ okr: T('โอเคอาร์'), goal: T('เป้าหมาย'), cust: T('ลูกค้าอยากกลับมา'), grow: T('เติบโตอย่างมีกำไร', 'เติบโต'), result: T('ผลลัพธ์'), near: T('เราเข้าใกล้', 'เข้าใกล้'), how: T('แค่ไหน') }),
    cam: (C, V) => V
      ? [[0, 1190, 600, 1.1], [99, 1190, 600, 1.1]]
      : [[0, 1240, 560, 1.5], [C.cust - 0.3, 1230, 560, 1.6], [C.grow - 0.2, 1240, 560, 1.6], [C.grow + 0.3, 1320, 560, 1.6], [C.result - 0.3, 1320, 560, 1.6], [C.result + 0.3, 1250, 560, 1.6]],
    frame(t, S, C, V) {
      const { ch, sn, ow } = S.p, B = S.e.board; S.put('board', BX, BY, 1, 0); R.tagRender(S, t, C.okr - 0.1);
      const L = (p) => [BX + p[0], BY + p[1]];
      // timing of the strokes: left drawing from just before "ลูกค้าอยากกลับมา", coins on "เติบโตอย่างมีกำไร", note on "ผลลัพธ์", bar on "เข้าใกล้"
      const T0 = C.cust - 0.15; let tt = T0; const tm = STROKES.map((a) => { const r = [tt, tt + a[3]]; tt += a[3] + 0.06; return r; });
      STROKES.forEach((a, i) => setDash(B.querySelector('.st' + i), seg(t, tm[i][0], tm[i][1])));
      const heartT = tt - 0.05; B.querySelector('.hrt').style.opacity = seg(t, heartT, heartT + 0.25).toFixed(2);
      // coins: cost stack of 3, then income stack of 7 (taller), dashed line at the cost level
      const cA = C.grow - 0.2, cB = cA + 0.55;
      for (let k = 0; k < 3; k++) B.querySelector('.cnA' + k).style.opacity = seg(t, cA + k * 0.15, cA + k * 0.15 + 0.12).toFixed(2);
      for (let k = 0; k < 7; k++) B.querySelector('.cnB' + k).style.opacity = seg(t, cB + k * 0.12, cB + k * 0.12 + 0.1).toFixed(2);
      B.querySelector('.dsh').style.opacity = seg(t, cB + 0.8, cB + 1.0).toFixed(2);
      // the bar: drawn after the note, filling a little on "เข้าใกล้"
      const barT = C.near - 0.25; B.querySelector('.bar').style.opacity = seg(t, barT, barT + 0.3).toFixed(2); B.querySelector('.barf').setAttribute('width', (190 * ease(t, C.near + 0.2, C.how + 0.9)).toFixed(1));
      // marker path: [time, world point, down?]
      const pts = []; STROKES.forEach((a, i) => pts.push({ a: tm[i][0], b: tm[i][1], f: (p) => L(poly(a[0], p)) }));
      const coinTop = (x, k, a, b) => ({ a, b, f: () => L([x, 126 - k * 16]) });
      pts.push(coinTop(90, 2, cA, cA + 0.45), coinTop(190, 6, cB, cB + 0.95), { a: C.near + 0.2, b: C.how + 0.9, f: (p) => L([-208 + 190 * eio(p), -36]) });
      pts.sort((u, v) => u.a - v.a);
      let pen = null, down = false;
      for (let i = 0; i < pts.length; i++) { const p = pts[i]; if (t >= p.a && t <= p.b) { pen = p.f((t - p.a) / (p.b - p.a)); down = true; break; } const nx = pts[i + 1]; if (t > p.b && nx && t < nx.a) { const u = ease(t, p.b, nx.a), q0 = p.f(1), q1 = nx.f(0); pen = [lerp(q0[0], q1[0], u), lerp(q0[1], q1[1], u) - 22 * Math.sin(Math.PI * u)]; break; } }
      const first = pts[0], lastp = pts[pts.length - 1];
      // owner position: team chat, left drawing, coins, note, bar
      const RX = V ? 1450 : 1490;
      const OXK = [[0, 1380], [T0 - 0.5, 1380], [T0 - 0.1, 1150], [cA - 0.5, 1150], [cA - 0.2, 1400], [cB - 0.2, 1400], [cB + 0.1, RX], [C.result - 0.7, RX], [C.result - 0.2, 1190], [C.result + 0.8, 1190], [C.near + 0.2, 1100], [C.how + 0.9, 1290]];
      const ox = R.kl(t, OXK)[0];
      ow.move(t, OXK, F, [[0, 1], [T0 - 0.6, -1]]);
      const talk = t < T0 - 0.5, noteT = C.result - 0.05, nUp = seg(t, noteT, noteT + 0.7), nHold = t >= noteT - 0.5 && t < noteT + 0.7;
      let rh;
      if (nHold) { const nx = lerp(ox - 60, BX - 135, ease(t, noteT - 0.1, noteT + 0.6)), ny = lerp(600, BY - 90, ease(t, noteT - 0.1, noteT + 0.6)); rh = [nx, ny + 30]; ow.hands(t, { l: null, r: hold(rh[0], rh[1]) }, [-1, 1]); S.put('note', nx, ny, 0.75 + 0.25 * ease(t, noteT, noteT + 0.6), 0); }
      else if (t >= noteT + 0.7) { S.put('note', BX - 135, BY - 90, 1, 0); ow.hands(t, { l: null, r: pen ? hold(pen[0], pen[1]) : null }, [-1, 1]); }
      else if (talk) { const g = Math.sin(t * 3.1); ow.hands(t, { l: hold(ox + 80, 560 + g * 12), r: hold(ox - 75, 575 - g * 10) }, [-1, 1]); }
      else { const pp = pen || (t < first.a ? first.f(0) : lastp.f(1)); ow.hands(t, { l: null, r: hold(pp[0], pp[1]) }, [-1, 1]); if (pen) { S.put('pen', pen[0], pen[1], 0.9, 24); S.e.pen.style.opacity = 1; } }
      ow.lookAt(talk ? (t < T0 - 1.6 ? 880 : 1720) : (pen ? pen[0] : BX), talk ? 520 : (pen ? pen[1] : 540)); ow.face('smile', 0, 0);
      // team: watches the board, nods on the beats
      ch.move(t, [[0, V ? 880 : 860]], F, 1); ch.hands(t, { l: null, r: null }); ch.lookAt(talk ? ox : BX, talk ? 540 : 560); ch.face('smile', 0, Math.sin(Math.max(0, t - C.cust) * 3.4) * 2.2);
      sn.move(t, [[0, V ? 1560 : 1720]], F, -1); sn.hands(t, { l: null, r: null }); sn.lookAt(talk ? ox : BX + 100, 560); sn.face('smile', 0, Math.sin(Math.max(0, t - C.grow) * 3.4) * 2.2);
    },
  });

  // =========================================================================================== 3 numbers: customer / time sign / profit book appear, then three rows are written on the spoken numbers
  const ROWS = [{ y: -50, label: 'ซื้อซ้ำ', icon: 'cust', b: '30%', t: '45%', a: '43%' }, { y: 25, label: 'ทันใน 15 นาที', icon: 'time', b: '80%', t: '95%', a: '96%' }, { y: 100, label: 'กำไร', icon: 'coin', b: '12%', t: '16%', a: '15%' }];
  const COLX = { b: -14, t: 88, a: 190 };   // the three value columns; 'a' sits left of the tick circle (cx 252) so the tick never covers the %
  const ICON = {
    cust: '<circle cy="-8" r="11" fill="#F3CFAE"' + st(4) + '/><path d="M-17 16 Q0 -6 17 16 Z" fill="#6B3FA0"' + st(4) + '/><path d="M16 -20 c-12 -10 -20 6 0 16 c20 -10 12 -26 0 -16z" fill="#E5402F"' + st(2) + '/>',
    time: '<circle r="17" fill="#fff"' + st(5) + '/><path d="M0 0 V-11 M0 0 L8 5" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>',
    coin: '<ellipse cy="8" rx="17" ry="6" fill="#B98B5E"' + st(3) + '/><ellipse cy="2" rx="17" ry="6" fill="#FFC21A"' + st(3) + '/><ellipse cy="-5" rx="17" ry="6" fill="#FFC21A"' + st(3) + '/>',
  };
  // pf: unique id prefix. cols: which value columns exist in this scene
  const chart = (pf, header, showA) => {
    let s = '<rect x="-270" y="-160" width="540" height="320" rx="14" fill="#FFFDF6"' + st(7) + '/>' + easelLegs.replace(/-200/g, '-220').replace(/ 200/g, ' 220') + '<rect x="-270" y="-160" width="540" height="54" rx="14" fill="#245FA6"' + st(7) + '/>' + txt(0, -121, header, 34, '#fff');
    s += txt(COLX.b, -84, 'ฐาน', 22, '#5A6270') + txt(COLX.t, -84, 'เป้า', 22, '#E5402F') + (showA ? '<g class="ahd" style="opacity:0">' + txt(COLX.a, -84, 'ผล', 22, '#2B7A4B') + '</g>' : '');
    ROWS.forEach((r, i) => {
      s += '<line x1="-262" x2="262" y1="' + (r.y + 36) + '" y2="' + (r.y + 36) + '" stroke="#D9D2C4" stroke-width="3"/>';
      s += '<g class="rw rw' + i + '" style="opacity:0"><g transform="translate(-240 ' + r.y + ')">' + ICON[r.icon] + '</g>' + '<text x="-214" y="' + (r.y + 8) + '" font-size="22" font-weight="700" fill="' + INK + '">' + r.label + '</text></g>';
      [['b', COLX.b, r.b, INK], ['t', COLX.t, r.t, '#E5402F'], ['a', COLX.a, r.a, i === 1 ? '#2B7A4B' : INK]].forEach(([k, cx, v, col]) => {
        if (k === 'a' && !showA) return;
        s += '<clipPath id="' + pf + k + i + '"><rect class="cr cr-' + k + i + '" x="' + (cx - 46) + '" y="' + (r.y - 30) + '" width="0" height="64"/></clipPath><g clip-path="url(#' + pf + k + i + ')">' + txt(cx, r.y + 14, v, 38, col) + '</g>';
      });
      s += '<text x="' + ((COLX.b + COLX.t) / 2) + '" y="' + (r.y + 12) + '" text-anchor="middle" font-size="26" font-weight="700" fill="#5A6270" class="arw arw' + i + '" style="opacity:0">→</text>';
    });
    if (showA) s += '<g class="ok1" style="opacity:0"><circle cx="252" cy="' + (ROWS[1].y - 4) + '" r="15" fill="#2B7A4B"' + st(3) + '/><path d="M244 ' + (ROWS[1].y - 4) + ' l6 7 l11 -14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>';
    if (showA) ROWS.forEach((r, i) => { s += '<rect class="hl hl' + i + '" x="-264" y="' + (r.y - 28) + '" width="528" height="62" rx="10" fill="none"' + st(4) + ' stroke-dasharray="14 9" style="opacity:0"/>'; });   // neutral outline that marks the row being talked about (no pen on the digits)
    return s; };
  const reveal = (B, k, i, p) => B.querySelector('.cr-' + k + i).setAttribute('width', (92 * clampv(p, 0, 1)).toFixed(1));
  const signProp = () => '<g><rect x="-52" y="-62" width="104" height="124" rx="10" fill="#FFF4E3"' + st(5) + '/><circle cy="-22" r="26" fill="#fff"' + st(5) + '/><path d="M0 -22 V-40 M0 -22 L12 -14" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' + txt(0, 30, '15', 40, '#E5402F') + txt(0, 54, 'นาที', 20) + '</g>';
  const ledgerProp = () => '<g><rect x="-50" y="-62" width="100" height="124" rx="8" fill="#245FA6"' + st(5) + '/><rect x="-50" y="-62" width="14" height="124" fill="' + INK + '"/><ellipse cx="6" cy="-18" rx="24" ry="9" fill="#FFC21A"' + st(3) + '/><ellipse cx="6" cy="-28" rx="24" ry="9" fill="#FFC21A"' + st(3) + '/>' + txt(6, 28, 'กำไร', 28, '#fff') + '</g>';
  R.scene('numbers', {
    people: { sn: SN, gu: GU, ow: OW },
    order: ['h:' + NOSIL, 'r:board', 'p:sn', 'front', 'p:gu', 'p:ow', 'r:pen', 'r:sign', 'r:ledger', 'r:heart'],
    props: { board: chart('s3-', 'เป้า 3 เดือน', false), pen: R.pen('penI'), sign: signProp(), ledger: ledgerProp(), heart: R.heart('hrtI', 1.3) },
    cues: (T) => ({ three: T('สามเดือน', 'ภายใน'), r1: T('ซื้อซ้ำ'), b1: T('สามสิบ'), t1: T('สี่สิบห้า'), r2: T('ได้อาหารใน', 'อาหารในสิบ'), b2: T('แปดสิบ'), t2: T('เก้าสิบห้า'), r3: T('อัตรากำไร', 'อัตรา'), b3: T('สิบสอง'), t3: T('สิบหก') }),
    cam: (C, V) => V
      ? [[0, 1420, 600, 1.0], [99, 1420, 600, 1.0]]
      : [[0, 1310, 560, 1.35], [C.r1, 1340, 560, 1.4], [C.r2, 1340, 560, 1.4], [C.r3, 1340, 560, 1.4], [C.t3 + 1.5, 1330, 560, 1.4]],
    frame(t, S, C, V) {
      const BY = BYC, { sn, gu, ow } = S.p, B = S.e.board; S.put('board', BX, BY, 1, 0);   // the chart stands 45 higher than the other scenes so the order desk in front never hides the bottom row
      const rows = [[C.r1, C.b1, C.t1], [C.r2, C.b2, C.t2], [C.r3, C.b3, C.t3]];
      rows.forEach(([r, b, tt], i) => {
        B.querySelector('.rw' + i).style.opacity = seg(t, r, r + 0.3).toFixed(2); B.querySelector('.arw' + i).style.opacity = seg(t, tt - 0.1, tt + 0.2).toFixed(2);
        reveal(B, 'b', i, seg(t, b, b + 0.6)); reveal(B, 't', i, seg(t, tt, tt + 0.6));
      });
      // owner writes: stands to the right of the cell (his body covers only what is not written yet)
      const wr = []; rows.forEach(([r, b, tt], i) => { wr.push({ a: b, b: b + 0.6, x0: COLX.b - 36, x1: COLX.b + 36, y: ROWS[i].y, ox: BX + COLX.b + 158 }); wr.push({ a: tt, b: tt + 0.6, x0: COLX.t - 36, x1: COLX.t + 36, y: ROWS[i].y, ox: BX + COLX.t + 150 }); });
      const AWAY = BX + 262, OX = [[0, AWAY + 330], [0.7, AWAY]];
      wr.forEach((w, i) => { const pv = wr[i - 1], gap = pv ? w.a - pv.b : 99; if (pv && gap > 0.9) OX.push([pv.b + 0.1, pv.ox], [pv.b + 0.6, AWAY]); if (!pv || gap > 0.9) OX.push([w.a - 0.7, AWAY]); OX.push([w.a - 0.1, w.ox]); });
      const lw = wr[wr.length - 1]; OX.push([lw.b + 0.2, lw.ox], [lw.b + 0.8, AWAY], [99, AWAY]);
      const ox = R.kl(t, OX)[0]; ow.move(t, OX, F, -1);
      let pen = [ox - 70, 600], writing = false;
      for (let i = 0; i < wr.length; i++) { const w = wr[i]; if (t >= w.a - 0.1 && t <= w.b + 0.1) { const p = clampv((t - w.a) / (w.b - w.a), 0, 1); pen = [BX + lerp(w.x0, w.x1, p), BY + w.y + 14 - 3 * Math.sin(p * 20)]; writing = true; break; } if (i + 1 < wr.length && t > w.b + 0.1 && t < wr[i + 1].a - 0.1 && wr[i + 1].a - w.b < 0.9) { const nx = wr[i + 1], u = ease(t, w.b + 0.1, nx.a - 0.1); pen = [lerp(BX + w.x1, BX + nx.x0, u), lerp(BY + w.y + 14, BY + nx.y + 14, u) - 24 * Math.sin(Math.PI * u)]; writing = true; break; } }
      ow.hands(t, { l: null, r: writing ? hold(pen[0], pen[1]) : null }, [-1, 1]);
      S.put('pen', ow.hw[1][0], ow.hw[1][1], 0.9, 24); op(S.e.pen, 1);
      const gz = writing ? pen : (t >= C.r2 - 0.4 ? [1590, 540] : [BX + 100, BY]); ow.lookAt(gz[0], gz[1] - 10); ow.face('smile', 0, 0);
      // guest (the regular): walks to the desk on "ซื้อซ้ำ", a heart above him
      const GK = [[0, V ? 1810 : 1930], [C.r1 - 0.5, V ? 1810 : 1930], [C.r1 + 0.7, V ? 1760 : 1810]];   // starts inside the frame and fades in, so nobody walks through the edge
      const gx = R.kl(t, GK)[0];
      gu.move(t, GK, F, -1); gu.show(seg(t, C.r1 - 0.6, C.r1 - 0.3)); gu.hands(t, { l: null, r: null }); gu.lookAt(1700, 520); gu.face(t > C.r1 + 0.6 ? 'grin' : 'smile', 0, 0);
      S.put('heart', gx + 6, 360, 1, 0, C.r1 + 0.65);
      // senior behind the desk: holds up the time sign on row two, the profit book on row three
      const SNX = V ? 1640 : 1680, SHX = SNX - 90; sn.move(t, [[0, SNX]], F, -1);
      const showS = t >= C.r2 - 0.5 && t < C.r3 - 0.4, showL = t >= C.r3 - 0.5;
      sn.hands(t, { l: null, r: (showS || showL) ? [[showS ? C.r2 - 0.5 : C.r3 - 0.5, SHX, 600], [showS ? C.r2 - 0.1 : C.r3 - 0.1, SHX, 570], [999, SHX, 570]] : null }, [1, 1]);
      if (showS) { S.put('sign', sn.hw[1][0] + 4, sn.hw[1][1] - 52, 0.85, 3, C.r2 - 0.4); }
      if (showL) { S.put('ledger', sn.hw[1][0] + 4, sn.hw[1][1] - 52, 0.85, -3, C.r3 - 0.4); }
      sn.lookAt(showS || showL ? ox : 1500, 540); sn.face('smile', 0, 0);
    },
  });

  // =========================================================================================== 4 method: the training card is a method, not the result; the guest still gets the same service; weekly review and a changed method
  const SLOTM = [-125, 22], SLOTR = [125, 22], WKX = (i) => -135 + 90 * i;
  const board4 = () => { let s = '<rect x="-250" y="-160" width="500" height="320" rx="14" fill="#FFFDF6"' + st(7) + '/>' + easelLegs + '<rect x="-250" y="-160" width="250" height="54" rx="14" fill="#245FA6"' + st(7) + '/><rect x="0" y="-160" width="250" height="54" rx="14" fill="#2B7A4B"' + st(7) + '/>' + txt(-150, -121, 'วิธี (งานที่ทำ)', 26, '#fff') + txt(150, -121, 'ผลที่ลูกค้าได้', 26, '#fff') +
      '<path d="M-10 -40 H10" stroke="' + INK + '" stroke-width="5"/>' +
      '<rect x="-228" y="-60" width="206" height="150" rx="12" fill="none" stroke="#245FA6" stroke-width="4" stroke-dasharray="12 9"/><rect x="22" y="-60" width="206" height="150" rx="12" fill="none" stroke="#2B7A4B" stroke-width="4" stroke-dasharray="12 9"/>';
    s += '<g class="wkr" style="opacity:0">' + txt(-232, 122, 'ทุกสัปดาห์', 20, '#5A6270').replace('text-anchor="middle"', 'text-anchor="start"') + '</g>';
    for (let i = 0; i < 4; i++) s += '<g class="wk wk' + i + '" style="opacity:0"><rect x="' + (WKX(i) - 30 + 38) + '" y="104" width="60" height="42" rx="8" fill="#fff"' + st(4) + '/><path class="tk tk' + i + '" pathLength="100" d="M' + (WKX(i) + 12) + ' 126 l10 12 l22 -26" fill="none" stroke="#2B7A4B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="100 100" stroke-dashoffset="100"/></g>';
    return s; };
  const spoonCard = () => '<g><rect x="-42" y="-30" width="84" height="60" rx="6" fill="#FFE680"' + st(4) + '/><ellipse cx="-8" cy="-8" rx="13" ry="10" fill="#fff"' + st(4) + '/><path d="M2 -2 L26 22" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' + '</g>';
  const bubbleCard = () => '<g><rect x="-42" y="-30" width="84" height="60" rx="6" fill="#F7C6BD"' + st(4) + '/><path d="M-24 -16 H24 Q30 -16 30 -10 V8 Q30 14 24 14 H6 L-8 26 L-8 14 H-24 Q-30 14 -30 8 V-10 Q-30 -16 -24 -16Z" fill="#fff"' + st(4) + '/>' + '</g>';
  const PLATE_PROP = R.plate('plI');
  R.scene('method', {
    people: { ch: CH, sn: SN, gu: GU, ow: OW },
    order: ['h:' + NOSIL, 'r:board', 'p:ch', 'p:sn', 'front', 'r:plate', 'p:gu', 'p:ow', 'r:tr', 'r:n1', 'r:n2', 'r:nb', 'r:pen', 'r:q'],
    props: { pen: R.pen('penI'), board: board4(), plate: PLATE_PROP, tr: card('trI', '#BFE5CC', 'อบรม'), n1: spoonCard(), n2: bubbleCard(), nb: notebook('nbk', 112, 140), q: R.mark('qq', '?', 110) },
    cues: (T) => ({ trn: T('อบรมครบ'), same: T('เหมือนเดิม'), reach: T('ถึงเป้า'), way: T('เป็นวิธี'), res: T('ผลที่เกิดกับลูกค้า', 'เกิดกับ'), look: T('ต้องดู'), week: T('ทุกสัปดาห์', 'สัปดาห์'), rev: T('ทบทวน'), adj: T('ปรับวิธี', 'ปรับ') }),
    // 9:16: board shot A and desk shot B, hard cuts between them (the chef is outside shot B, the senior and the guest outside shot A)
    cam: (C, V) => V
      ? [[0, 1290, 500, 1.4], [C.same - 0.3, 1290, 500, 1.4], [C.same - 0.299, 1760, 520, 1.45], [C.reach - 0.2, 1760, 520, 1.45], [C.reach - 0.199, 1290, 500, 1.4], [C.res - 0.37, 1290, 500, 1.4], [C.res - 0.369, 1760, 520, 1.45], [C.week - 1.0, 1760, 520, 1.45], [C.week - 0.999, 1290, 500, 1.4], [99, 1290, 500, 1.4]]
      : [[0, 1380, 560, 1.3], [C.res - 0.4, 1380, 560, 1.3], [C.res + 0.1, 1450, 560, 1.4], [C.look + 0.3, 1450, 560, 1.4], [C.week - 0.1, 1330, 560, 1.4], [99, 1330, 560, 1.4]],
    frame(t, S, C, V) {
      const { ch, sn, gu, ow } = S.p, B = S.e.board; S.put('board', BX, BY, 1, 0);
      const mid = C.way + 0.1, turn = [[0, 1], [mid, -1]];
      // --- chef carries the training card: hovers over the "result" slot, then walks the card to the "method" slot
      const cxk = [[0, 1235], [C.way - 0.25, 1235], [C.way + 0.45, 1150], [99, 1150]];
      ch.move(t, cxk, F, turn);
      const CD = [[BX - 175, BY - 22], [BX - 175, BY + 28], [BX - 175, BY + 78]], hv = Math.sin(t * 2.2) * 6;
      const hand = [[0, BX + SLOTR[0] - 18, BY + SLOTR[1] + 8], [C.reach, BX + SLOTR[0] - 18, BY + SLOTR[1] + 8 + hv], [C.way - 0.25, BX + SLOTR[0] - 18, BY + SLOTR[1] + 8], [mid, BX - 5, BY + SLOTR[1] + 40], [C.way + 0.55, CD[0][0] - 4, CD[0][1] + 6], [C.way + 0.8, CD[0][0] - 4, CD[0][1] + 6]];
      const stuck = t >= C.way + 0.7, adjA = C.adj - 0.1;
      const hand2 = [[adjA, BX - 130, BY + 96], [adjA + 0.4, CD[1][0] - 4, CD[1][1] + 6], [adjA + 0.5, CD[1][0] - 4, CD[1][1] + 6], [adjA + 0.62, BX - 130, BY + 112], [adjA + 1.0, CD[2][0] - 4, CD[2][1] + 6], [adjA + 1.3, CD[2][0] - 4, CD[2][1] + 6]];
      ch.hands(t, { l: null, r: t < adjA - 0.2 ? (stuck ? null : hand) : hand2 }, [-1, 1]);
      if (!stuck) S.put('tr', ch.hw[1][0] + 4, ch.hw[1][1] - 6, 0.85, ch.st.flip * -4); else S.put('tr', CD[0][0], CD[0][1], 0.85, -2);
      const h1 = t >= adjA + 0.02 && t < adjA + 0.45, h2 = t >= adjA + 0.6 && t < adjA + 1.05;
      if (h1) S.put('n1', ch.hw[1][0] + 4, ch.hw[1][1] - 6, 0.85, 3, adjA + 0.02); else if (t >= adjA + 0.45) S.put('n1', CD[1][0], CD[1][1], 0.85, 2);
      if (h2) S.put('n2', ch.hw[1][0] + 4, ch.hw[1][1] - 6, 0.85, -3, adjA + 0.6); else if (t >= adjA + 1.05) S.put('n2', CD[2][0], CD[2][1], 0.85, -2);
      ch.lookAt(t < C.res ? (stuck ? BX + SLOTM[0] : BX + SLOTR[0]) : BX, BY + 20); ch.face(t < C.reach ? 'smile' : (t < C.way ? 'worry' : 'smile'), t < C.reach ? 0 : (t < C.way ? 1 : 0), 0);
      // --- service at the desk: the same plate handed over twice, the guest stays neutral
      const cyc = (t - 0.3) / 2.5, ph = cyc - Math.floor(cyc), serving = t > 0.3 && t < C.week;
      const SNM = V ? 1840 : 1700, SNW = V ? 1840 : 1625, GUM = V ? 1980 : 1860;
      sn.move(t, [[0, SNM], [C.week - 0.2, SNM], [C.week + 0.6, SNW], [99, SNW]], F, [[0, 1], [C.week, -1]]);
      gu.move(t, [[0, GUM]], F, -1); gu.show(1);
      const px0 = SNM + 45, py0 = DESK - 6, gx = GUM - 45, gy = DESK - 40;
      if (serving && t < C.res + 0.6) {
        const u = ease(ph, 0.1, 0.5), v = ease(ph, 0.55, 0.8);
        sn.hands(t, { l: null, r: [[0, px0 + 6, py0 - 10]].concat([[t - 0.001, lerp(px0, gx, u), lerp(py0, gy, u) - 8]]) }, [1, 1]);
        const px = lerp(px0, gx, u), py = lerp(py0, gy, u) - 8 - 14 * Math.sin(Math.PI * u); S.put('plate', px, py - 6 + 22 * v, 0.9, 0); S.e.plate.style.opacity = (ph < 0.8 ? 1 : 0);
        gu.hands(t, { l: null, r: [[t - 5, gx + 4 - 20 * (1 - u), gy + 14], [t + 5, gx + 4 - 20 * (1 - u), gy + 14]] }, [-1, 1]);
      } else { sn.hands(t, { l: null, r: null }); gu.hands(t, { l: null, r: null }); }
      gu.lookAt(t < C.res + 0.3 ? GUM - 70 : 1500, 560); gu.face('flat', 0, 0);
      sn.lookAt(t < C.week ? GUM - 60 : 1560, 600); sn.face('smile', 0, 0);
      // --- owner: raises a hand to stop the card, points at the guest, then writes the weekly ticks and reads the notebook
      const wkT = (i) => C.week + 0.1 + i * 0.4;
      const oxk = [[0, 1530], [C.week - 0.8, 1530], [C.week - 0.2, BX + WKX(0) + 138], [wkT(3) + 0.3, BX + WKX(3) + 138], [C.rev, BX + WKX(3) + 138 + 40], [99, BX + WKX(3) + 138 + 40]];
      ow.move(t, oxk, F, [[0, -1], [C.res - 0.3, 1], [C.look + 0.4, -1]]);
      const ox = R.kl(t, oxk)[0];
      if (t < C.reach - 0.3) ow.hands(t, { l: null, r: null });
      else if (t < C.res - 0.4) ow.hands(t, { l: null, r: [[C.reach - 0.3, ox - 60, 560], [C.reach + 0.1, ox - 100, 500], [C.res - 0.5, ox - 100, 500]] }, [-1, 1]);
      else if (t < C.look + 0.5) ow.hands(t, { l: null, r: [[C.res - 0.4, ox + 70, 600], [C.res, ox + 118, 548], [C.look + 0.4, ox + 118, 548]] }, [-1, 1]);
      else if (t < C.rev - 0.1) { let k = -1; for (let i = 0; i < 4; i++) if (t >= wkT(i) - 0.15) k = i; const px = BX + WKX(Math.max(0, k)) + 38, py = BY + 132; ow.hands(t, { l: null, r: hold(px, py) }, [-1, 1]); S.put('pen', ow.hw[1][0], ow.hw[1][1], 0.9, 24); op(S.e.pen, 1); }
      else ow.hands(t, { l: hold(ox - 62, 640), r: hold(ox + 62, 640) }, [-1, 1]);
      for (let i = 0; i < 4; i++) { B.querySelector('.wk' + i).style.opacity = seg(t, C.week - 0.3, C.week + 0.1).toFixed(2); setDash(B.querySelector('.tk' + i), seg(t, wkT(i) + 0.05, wkT(i) + 0.35)); }
      B.querySelector('.wkr').style.opacity = seg(t, C.week - 0.3, C.week + 0.1).toFixed(2);
      const nbOn = t >= C.rev - 0.1; if (nbOn) S.put('nb', ox, 600, 0.95, -3, C.rev - 0.1);
      ow.lookAt(t < C.res - 0.3 ? 1235 : (t < C.look + 0.4 ? GUM - 10 : (nbOn ? ox : BX + WKX(0))), t < C.res - 0.3 ? 540 : 540); ow.face(t < C.reach ? 'smile' : 'flat', 0, 0);
      S.put('q', 1235, 330, 1, 0, C.reach + 0.05); if (t > C.way - 0.1) S.e.q.style.opacity = 0;
    },
  });
  function fl(p) { return p.st.flip; }

  // =========================================================================================== 5 result: the calendar passes three months, the actual column is written (43, 96, 15), only the on-time row gets a tick
  const calendar = () => '<g><rect x="-76" y="-96" width="152" height="192" rx="10" fill="#fff"' + st(6) + '/><rect x="-76" y="-96" width="152" height="46" rx="10" fill="#E5402F"' + st(6) + '/>' + txt(0, -62, 'เดือนที่', 26, '#fff') +
    '<g class="pgB">' + txt(0, 44, '2', 92) + '</g><g class="pgA"><rect x="-70" y="-46" width="140" height="136" fill="#fff"/>' + txt(0, 44, '1', 92) + '</g><circle cx="-40" cy="-100" r="6" fill="' + INK + '"/><circle cx="40" cy="-100" r="6" fill="' + INK + '"/></g>';
  R.scene('result', {
    people: { ch: CH, sn: SN, ow: OW },
    order: ['h:' + NOSIL, 'r:board', 'p:ch', 'r:cal', 'p:sn', 'front', 'p:ow', 'r:pen'],
    props: { board: chart('s5-', 'ครบ 3 เดือน', true), cal: calendar(), pen: R.pen('penI') },
    overlay: () => '',
    cues: (T) => ({ three: T('ครบสามเดือน', 'สามเดือน'), a1: T('สี่สิบสาม'), a2: T('เก้าสิบหก'), a3: T('สิบห้า'), notall: T('ถึงทุกเป้า', 'ทุกเป้า'), better: T('ดีขึ้น'), next: T('ต้องทำต่อ', 'ทำต่อ') }),
    cam: (C, V) => V
      ? [[0, 1345, 480, 1.18], [99, 1345, 480, 1.18]]
      : [[0, 1360, 560, 1.3], [99, 1360, 560, 1.3]],
    frame(t, S, C, V) {
      const BY = BYC, { ch, sn, ow } = S.p, B = S.e.board; S.put('board', BX, BY, 1, 0);
      ROWS.forEach((r, i) => { B.querySelector('.rw' + i).style.opacity = 1; B.querySelector('.arw' + i).style.opacity = 1; reveal(B, 'b', i, 1); reveal(B, 't', i, 1); });
      B.querySelector('.ahd').style.opacity = seg(t, C.a1 - 0.5, C.a1 - 0.1).toFixed(2);
      const wr = [{ a: C.a1, i: 0 }, { a: C.a2, i: 1 }, { a: C.a3, i: 2 }];
      wr.forEach((w) => reveal(B, 'a', w.i, seg(t, w.a, w.a + 0.55)));
      B.querySelector('.ok1').style.opacity = seg(t, C.a2 + 0.6, C.a2 + 0.9).toFixed(2);
      // calendar: two pages are torn off, one after the other, by the senior
      const cal = S.e.cal, f1 = C.three + 0.35, f2 = C.three + 0.95, m = t < f1 ? 1 : t < f2 ? 2 : 3, pf = t < f2 ? seg(t, f1, f1 + 0.35) : seg(t, f2, f2 + 0.35);
      const flipping = (t >= f1 && t < f1 + 0.35) || (t >= f2 && t < f2 + 0.35), fp = t < f2 ? seg(t, f1, f1 + 0.35) : seg(t, f2, f2 + 0.35);
      S.put('cal', 1625, 380, 0.95, 0); const pgA = cal.querySelector('.pgA'), pgB = cal.querySelector('.pgB');
      pgA.querySelectorAll('text')[0].textContent = String(m); pgB.querySelectorAll('text')[0].textContent = String(Math.min(3, m + 1));
      pgA.setAttribute('transform', 'translate(0 -46) scale(1 ' + Math.max(0.02, 1 - (flipping ? eio(fp) : (t >= f2 + 0.35 ? 0 : 0))).toFixed(3) + ') translate(0 46)');
      pgA.style.opacity = (t >= f2 + 0.35) ? 1 : 1; if (t >= f2 + 0.35) { pgA.setAttribute('transform', ''); pgA.querySelectorAll('text')[0].textContent = '3'; }
      if (t >= f1 + 0.35 && t < f2) pgA.setAttribute('transform', '');
      sn.move(t, [[0, V ? 1690 : 1710]], F, -1);
      sn.hands(t, { l: null, r: [[f1 - 0.45, 1640, 600], [f1 - 0.15, 1632, 470], [f1 + 0.3, 1626, 480], [f1 + 0.5, 1650, 560], [f2 - 0.3, 1640, 520], [f2 - 0.1, 1632, 470], [f2 + 0.3, 1626, 480], [f2 + 0.6, 1660, 590], [f2 + 0.9, 1690, 620]] }, [1, 1]);
      sn.lookAt(1625, 440); sn.face('smile', 0, 0);
      // owner writes the actual column, standing in front of the desk right of the board (his body covers nothing that is written)
      const ox = BX + COLX.a + 136; ow.move(t, [[0, ox]], F, -1);
      let pen = null, writing = false;
      for (const w of wr) if (t >= w.a - 0.1 && t <= w.a + 0.65) { const p = clampv((t - w.a) / 0.55, 0, 1); pen = [BX + COLX.a + lerp(-36, 36, p), BY + ROWS[w.i].y + 14 - 3 * Math.sin(p * 20)]; writing = true; }
      const tapA = C.better - 0.1, tapB = C.next - 0.1;
      // rows talked about get an outline instead of a pen on the digits: the two rows below target on "ไม่ถึงทุกเป้า", the on-time row on "ดีขึ้น", the first and last row again on "ต้องทำต่อ"
      const pulse = 0.55 + 0.45 * Math.abs(Math.sin(t * 3.2));
      const hlv = [seg(t, C.notall, C.notall + 0.3) * (1 - seg(t, C.better - 0.2, C.better)), seg(t, C.better - 0.1, C.better + 0.2) * (1 - seg(t, C.next - 0.3, C.next - 0.1)), 0];
      hlv[0] = Math.max(hlv[0], seg(t, C.next - 0.1, C.next + 0.2)); hlv[2] = Math.max(seg(t, C.notall + 0.3, C.notall + 0.6) * (1 - seg(t, C.better - 0.2, C.better)), seg(t, C.next - 0.1, C.next + 0.2));
      hlv.forEach((v, k) => { B.querySelector('.hl' + k).style.opacity = (v * pulse).toFixed(2); });
      ow.hands(t, { l: null, r: writing && pen ? hold(pen[0], pen[1]) : null }, [-1, 1]); S.put('pen', ow.hw[1][0], ow.hw[1][1], 0.9, 24); op(S.e.pen, 1);
      const g = pen && writing ? pen : (t < C.three + 1.4 ? [1625, 440] : [BX + COLX.a, BY]); ow.lookAt(g[0], g[1]); ow.face(t > C.notall ? 'flat' : 'smile', 0, 0);
      // chef: watches the chart, nods on the good row
      ch.move(t, [[0, V ? 720 : 860]], F, 1); ch.hands(t, { l: null, r: null }); ch.lookAt(BX + 60, BY); ch.face(t > C.notall ? 'flat' : 'smile', 0, t > C.better ? Math.sin((t - C.better) * 3.4) * 2 : 0);
    },
  });

  // =========================================================================================== 6 close: measure work done or results? the shop runs, a photo of a second site, then back to the kitchen's quality notes before any money moves
  const doneCard = () => '<g><rect x="-44" y="-30" width="88" height="60" rx="6" fill="#BFE5CC"' + st(4) + '/>' + txt(-6, 8, 'เสร็จ', 26) + '<path d="M22 -6 l7 9 l14 -20" fill="none" stroke="#2B7A4B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>';
  const photoProp = () => '<g><rect x="-62" y="-48" width="124" height="96" rx="5" fill="#fff"' + st(4) + '/><rect x="-54" y="-40" width="108" height="66" fill="#CFE6F2"/><rect x="-36" y="-14" width="72" height="40" fill="#E2B57A"' + st(3) + '/><path d="M-42 -14 H42 L34 -28 H-34 Z" fill="#E5402F"' + st(3) + '/><rect x="-8" y="2" width="16" height="24" fill="#8F623B"/><rect x="26" y="-6" width="26" height="18" rx="3" fill="#FFE680"' + st(2) + '/>' + txt(39, 8, 'เช่า', 13) + '</g>';
  const envProp = () => '<g><rect x="-42" y="-26" width="84" height="52" rx="5" fill="#BFE5CC"' + st(4) + '/><path d="M-42 -26 L0 4 L42 -26" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="0" cy="4" r="9" fill="#2B7A4B"/></g>';
  const clipProp = () => '<g><rect x="-52" y="-72" width="104" height="144" rx="8" fill="#B98B5E"' + st(5) + '/><rect x="-42" y="-58" width="84" height="120" rx="3" fill="#FFF4E3"/><rect x="-24" y="-80" width="48" height="20" rx="5" fill="' + INK + '"/>' + txt(0, -36, 'คุณภาพ', 18) +
    [0, 1, 2, 3].map((i) => '<rect x="-30" y="' + (-18 + i * 24) + '" width="14" height="14" rx="3" fill="#fff"' + st(3) + '/><path d="M-27 ' + (-10 + i * 24) + ' l4 5 l8 -11" fill="none" stroke="#2B7A4B" stroke-width="3.5" stroke-linecap="round"/><rect x="-6" y="' + (-14 + i * 24) + '" width="' + (34 - i * 4) + '" height="6" rx="3" fill="#B9AFA2"/>').join('') + '</g>';
  R.scene('close', {
    people: { ch: CH, sn: SN, gu: GU, ow: OW },
    order: ['h:' + NOSIL, 'p:ch', 'p:sn', 'front', 'p:gu', 'p:ow', 'r:plate', 'r:done', 'r:nb', 'r:photo', 'r:env', 'r:clip', 'r:heart', 'r:q'],
    props: { plate: R.plate('plI'), done: doneCard(), nb: notebook('nbk', 112, 140), photo: photoProp(), env: envProp(), clip: clipProp(), heart: R.heart('hrtI', 1.3), q: R.mark('qq', '?', 120) },
    end: { title: 'สวอต', sub: 'SWOT (ฉบับใหม่)', org: 'Goal Setting · Andy Grove', next: (C) => C.next, name: (C) => C.name },
    cues: (T) => ({ work: T('งานเสร็จ'), see: T('ผลที่อยากเห็น', 'อยากเห็น'), better: T('ร้านดีขึ้น'), grow: T('คิดขยาย'), ready: T('พร้อมจริง'), next: T('ตอนหน้า'), name: T('เข็มทิศ') }),
    cam: (C, V) => V
      ? [[0, 1640, 440, 1.2], [99, 1640, 440, 1.2]]
      : [[0, 1600, 560, 1.25], [99, 1600, 560, 1.25]],
    frame(t, S, C, V) {
      const { ch, sn, gu, ow } = S.p;
      // the plate: chef passes it to the senior, who turns and hands it to the guest (the regular), who smiles with a heart
      const p0 = C.better - 0.5, pChef = [1385, 572], pHand = [1530, DESK - 38];
      const a = seg(t, p0, p0 + 0.45), b = seg(t, p0 + 0.45, p0 + 0.7), c = seg(t, p0 + 0.7, p0 + 1.3);
      ch.move(t, [[0, V ? 1300 : 1290], [C.better + 1.2, V ? 1300 : 1290], [C.ready - 0.5, V ? 1300 : 1290], [C.ready + 0.4, 1715], [99, 1715]], F, [[0, 1], [C.ready - 0.4, 1]]);
      sn.move(t, [[0, 1450]], F, [[0, -1], [p0 + 0.7, 1]]);
      gu.move(t, [[0, 1610]], F, -1);
      const idle = Math.sin(t * 4.3);
      ch.hands(t, { l: null, r: t < p0 - 0.3 ? hold(1385, 585 + idle * 6) : (t < p0 + 0.7 ? [[p0 - 0.3, 1385, 585], [p0, pChef[0], pChef[1]], [p0 + 0.6, pChef[0], pChef[1]], [p0 + 0.85, 1390, 610]] : (t < C.ready - 0.6 ? null : [[C.ready - 0.6, 1400, 620], [C.ready - 0.2, 1765, 552], [99, 1765, 552]])) }, [-1, 1]);
      sn.hands(t, { l: null, r: t < p0 - 0.2 ? hold(1360, 605 + idle * 5) : (t < p0 + 0.7 ? [[p0 - 0.2, 1370, 590], [p0 + 0.2, pChef[0] - 6, pChef[1] + 4], [p0 + 0.5, pChef[0] - 6, pChef[1] + 4], [p0 + 0.7, 1480, DESK - 30]] : [[p0 + 0.7, 1500, DESK - 30], [p0 + 1.3, pHand[0] - 6, pHand[1]], [p0 + 1.6, pHand[0] - 6, pHand[1]], [p0 + 1.9, 1470, 610]]) }, [-1, 1]);
      gu.hands(t, { l: null, r: t >= p0 + 0.7 ? [[p0 + 0.7, 1590, DESK - 60], [p0 + 1.3, pHand[0] + 6, pHand[1] + 6], [p0 + 1.7, 1590, DESK - 60], [99, 1590, DESK - 60]] : null }, [-1, 1]);
      if (t >= p0 && t < p0 + 0.7) S.put('plate', t < p0 + 0.45 ? lerp(sn.hw[1][0] + 0, ch.hw[1][0] + 6, 1) : sn.hw[1][0] + 4, (t < p0 + 0.45 ? ch.hw[1][1] : sn.hw[1][1]) - 12, 0.9, 0);
      else if (t >= p0 + 0.7 && t < p0 + 1.3) S.put('plate', sn.hw[1][0] + 4, sn.hw[1][1] - 12, 0.9, 0);
      else if (t >= p0 + 1.3 && t < p0 + 2.4) S.put('plate', gu.hw[1][0] + 2, gu.hw[1][1] - 12, 0.9, 0);
      sn.lookAt(t < p0 ? 1350 : 1560, 560); sn.face('smile', 0, 0); ch.lookAt(t < C.ready - 0.5 ? 1395 : 1790, 540); ch.face(t < C.ready ? 'smile' : 'smile', 0, 0);
      const happy = t > p0 + 1.4; gu.lookAt(t < p0 + 1.2 ? 1440 : 1700, 520); gu.face(happy ? 'grin' : 'smile', 0, 0);
      S.put('heart', 1616, 370, 1, 0, p0 + 1.5);
      // owner: asks the viewer (card of finished work in one hand, results notebook in the other), watches the shop, then the photo and the envelope, then turns to the quality notes
      const ox = 1850, face = [[0, 1], [C.better, -1]];
      ow.move(t, [[0, ox]], F, face);
      const upC = seg(t, C.work - 0.3, C.work + 0.2), upN = seg(t, C.see - 0.3, C.see + 0.2), down = seg(t, C.better - 0.4, C.better + 0.1);
      if (t < C.better + 0.2) {
        ow.hands(t, { l: [[C.work - 0.4, ox - 62, 610], [C.work + 0.15, ox - 120, 540], [C.better - 0.4, ox - 120, 540], [C.better + 0.1, ox - 70, 640]], r: [[C.see - 0.4, ox + 62, 610], [C.see + 0.15, ox + 120, 540], [C.better - 0.4, ox + 120, 540], [C.better + 0.1, ox + 70, 640]] }, [-1, 1]);
        if (t >= C.work - 0.4 && t < C.better + 0.15) S.put('done', ow.hw[0][0] - 2, ow.hw[0][1] - 34, 0.95, -5, C.work - 0.35);
        if (t >= C.see - 0.4 && t < C.better + 0.15) S.put('nb', ow.hw[1][0] + 2, ow.hw[1][1] - 52, 0.9, 5, C.see - 0.35);
      } else if (t < C.ready - 0.2) {
        // photo in the right hand, envelope in the left
        ow.hands(t, { l: [[C.grow - 0.3, ox - 60, 620], [C.grow + 0.2, ox + 50, 600], [99, ox + 50, 600]], r: [[C.grow - 0.6, ox - 70, 600], [C.grow - 0.1, ox - 98, 520], [99, ox - 98, 520]] }, [-1, 1]);
        if (t >= C.grow - 0.5) S.put('photo', ow.hw[1][0] - 4, ow.hw[1][1] - 38, 1.0, -4, C.grow - 0.5);
        if (t >= C.grow - 0.1) S.put('env', ow.hw[0][0] - 2, ow.hw[0][1] - 26, 0.9, 4, C.grow - 0.1);
      } else {
        ow.hands(t, { l: hold(ox + 50, 640), r: hold(ox - 70, 640) }, [-1, 1]);
        S.put('photo', ox - 70, 636 - 24, 0.8, -8); S.put('env', ox + 50, 640 - 14, 0.8, 4);
      }
      const clipOn = t >= C.ready - 0.4; if (clipOn) S.put('clip', ch.hw[1][0] - 2, ch.hw[1][1] - 50, 1.0, -3, C.ready - 0.35);
      ow.lookAt(t < C.better ? 1900 : (t < C.grow ? 1560 : (t < C.grow + 1.0 ? ow.hw[1][0] - 50 : (clipOn ? 1700 : 1700))), t < C.better ? 520 : 540);
      ow.face(t < C.better ? 'flat' : (t < C.ready ? 'smile' : 'worry'), 0, t < C.ready ? 0 : -3);
      S.put('q', ox - 12, 340, 1, 0, C.ready + 0.2);
    },
  });

// @@SCENES@@
  R.mount();
})();
