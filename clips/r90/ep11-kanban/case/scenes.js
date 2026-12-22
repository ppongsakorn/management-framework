/* EP.11 Kanban, 90-second remake (CodeClip.4). Six scenes, narration word for word from batch-B-EP9-10-11-12.md (EP11).
   One restaurant world (r90.js). Scene 1 is the kitchen (stock shelf, prep table, stove); scenes 2-6 are at the board on the blank wall of the staff room.
   Story facts kept: one card per job with an owner, four columns (ยังไม่เริ่ม / กำลังทำ / รอตรวจ / เสร็จ), twelve cards in "กำลังทำ" and "เสร็จ" empty,
   a limit of three doing at once (this team's agreement, not a standard), the nine other cards wait openly in "ยังไม่เริ่ม" (never counted as done),
   the stock card stays visible with a "รอข้อมูล" tag until the supplier call is made, a pile waiting at "รอตรวจ" is fixed at the check (drawn as a ghost
   pile, because it is an "if"), the training card waits in "รอตรวจ" until the new hire takes an order correctly, and at the end more cards are done but the customer
   and profit notebooks have not moved. No money figures, no menu names. Cues are spoken words from the recorded voice. */
(() => {
  const R = window.R90, CF = window.CF, K = CF.K, { seg, lerp, eio, eo } = K, INK = '#1D2430', F = R.FLOOR, kf = R.kf, kl = R.kl, op = R.op, CAST = R.CAST;
  const lerp2 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  const clamp = K.clamp01;

  // ------------------------------------------------------------------------------------------- the board (on the staff-room wall, world coordinates)
  const B = { cx: -740, cy: 560, col: [-1025, -835, -645, -455], hdr: 380 };
  const rowY = (r, p) => 478 + r * (p || 40);
  const slot12 = (k) => [B.col[1] + (k % 2 ? 45 : -45), rowY(Math.floor(k / 2))];        // twelve cards doing, two sub-columns of six
  const slot3 = (i) => slot12(i);                                                          // the three places that are allowed are the first three places of the doing column
  const slotQ = (j) => [B.col[0] + (j % 2 ? 45 : -45), rowY(Math.floor(j / 2))];         // waiting, "ยังไม่เริ่ม"
  const slotR = (i) => [B.col[2], 484 + i * 46];                                         // "รอตรวจ"
  const slotD = (i) => [B.col[3], 484 + i * 46];                                         // "เสร็จ"
  // the render, frame-dump and cover tools all open the page at the clip's own size, so orientation tells 16:9 from 9:16 for the static board props
  if (!document.getElementById('ep11-lb')) { const st = document.createElement('style'); st.id = 'ep11-lb'; st.textContent = '@media (orientation: portrait){.lbD{display:none}} @media (orientation: landscape){.lbV{display:none}}'; document.head.appendChild(st); }
  const HERO = ['สต็อก', 'อบรม', 'ซ่อมเตา'], DOT = ['#2B7A4B', '#C7791A', '#245FA6', '#6B3FA0'];
  const cardG = (cls, k, ghost) => {
    const lab = k < 3 ? HERO[k] : '', fill = ghost ? 'rgba(255,244,227,.55)' : '#FFF4E3', sdash = ghost ? ' stroke-dasharray="9 6"' : '';
    return '<g class="' + cls + '"><rect x="-42" y="-18" width="84" height="36" rx="6" fill="' + fill + '" stroke="' + INK + '" stroke-width="3.5"' + sdash + '/>' +
      '<circle' + (lab ? ' class="lbD"' : '') + ' cx="-30" cy="-6" r="7" fill="' + DOT[k % 4] + '" stroke="' + INK + '" stroke-width="2"/>' +
      (lab ? '<g class="lbD"><text x="9" y="6" text-anchor="middle" font-size="' + (lab.length > 4 ? 17 : 19) + '" font-weight="700" fill="' + INK + '">' + lab + '</text></g>' +
        // round 4, 9:16 only: the job name fills the card (dot becomes a colour strip on the left edge), about 25% larger; same card size, so nothing new overlaps
        '<g class="lbV"><rect x="-40" y="-16" width="7" height="32" rx="3" fill="' + DOT[k % 4] + '"/><text x="4" y="8" text-anchor="middle" font-size="' + (lab.length > 4 ? 21 : 24) + '" font-weight="700" fill="' + INK + '">' + lab + '</text></g>' : '<rect x="-17" y="-8" width="46" height="6" rx="3" fill="#B9AFA2"/><rect x="-17" y="4" width="30" height="6" rx="3" fill="#B9AFA2"/>') +
      (k === 3 && !ghost ? '<path d="M30 -14 l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1z" fill="#E5402F" transform="translate(-3 -2) scale(.8)"/>' : '') + '</g>';
  };
  const boardG = () => {
    const names = ['ยังไม่เริ่ม', 'กำลังทำ', 'รอตรวจ', 'เสร็จ'], fills = ['#EFE8D8', '#FFF0C2', '#DCE9F7', '#DFF1E4'];
    let s = '<rect x="-394" y="-224" width="788" height="448" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="8"/>';
    names.forEach((n, i) => {
      const cx = B.col[i] - B.cx, x = cx - 94;
      s += '<rect class="col' + i + '" x="' + x + '" y="-210" width="188" height="418" rx="8" fill="' + fills[i] + '" opacity=".55" stroke="' + INK + '" stroke-width="2"/>' +
        '<g class="hd' + i + '"><rect x="' + x + '" y="-210" width="188" height="60" rx="8" fill="' + fills[i] + '" stroke="' + INK + '" stroke-width="4"/><text x="' + cx + '" y="-168" text-anchor="middle" font-size="31" font-weight="700" fill="' + INK + '">' + n + '</text></g>';
    });
    return s + '<rect class="doneglow" x="' + (B.col[3] - B.cx - 94) + '" y="-210" width="188" height="418" rx="10" fill="none" stroke="#E5402F" stroke-width="9" stroke-dasharray="16 10" opacity="0"/>';
  };
  const badge = (cls, text, w, col) => '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="-24" width="' + w + '" height="48" rx="24" fill="' + (col || '#E5402F') + '" stroke="' + INK + '" stroke-width="4"/><text y="11" text-anchor="middle" font-size="30" font-weight="700" fill="#fff">' + text + '</text></g>';
  const slots3G = () => [0, 1, 2].map((i) => { const p = slot3(i); return '<rect x="' + (p[0] - 47) + '" y="' + (p[1] - 23) + '" width="94" height="46" rx="10" fill="rgba(255,255,255,.5)" stroke="' + INK + '" stroke-width="4" stroke-dasharray="12 8"/>'; }).join('');
  const tagG = () => '<g><path d="M0 0 H92 L104 16 L92 32 H0 Z" fill="#FFB347" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/><text x="44" y="23" text-anchor="middle" font-size="19" font-weight="700" fill="' + INK + '">รอข้อมูล</text></g>';
  const stack3G = () => [0, 1, 2].map((i) => '<g transform="translate(' + (i * 6) + ' ' + (-i * 9) + ')">' + cardG('', 4 + i).replace('<g class="">', '<g>') + '</g>').join('');
  const pointerG = () => '<g><rect x="0" y="-4" width="200" height="8" rx="4" fill="#8F623B" stroke="' + INK + '" stroke-width="3"/><circle cx="200" cy="0" r="7" fill="#E5402F"/></g>';
  // props shared by the board scenes: cards behind the people (c), the same cards in front (h, held in a hand), ghost pile, tag, badges
  const boardProps = (extra) => {
    const p = { board: boardG(), slots3: slots3G(), n12: badge('b12', '12', 74), wip: badge('bwip', 'WIP 3', 150), full: badge('bfull', 'เต็ม', 92, '#2B7A4B'), tagB: tagG(), stack3: stack3G(), pointer: pointerG() };
    for (let k = 0; k < 12; k++) { p['c' + k] = cardG('', k); p['h' + k] = cardG('', k); }
    for (let g = 0; g < 4; g++) p['g' + g] = cardG('', 4 + g, true);
    return Object.assign(p, extra || {});
  };
  const cardKeys = (pre) => Array.from({ length: 12 }, (_, k) => 'r:' + pre + k);
  const order = (people, extraBehind, extraFront) => ['r:board', 'r:slots3', 'r:n12', 'r:wip', 'r:full', ...cardKeys('c'), ...[0, 1, 2, 3].map((g) => 'r:g' + g), 'r:tagB', ...(extraBehind || []), ...people.map((k) => 'p:' + k), ...cardKeys('h'), 'r:stack3', 'r:pointer', ...(extraFront || [])];
  // a card's place at time t: pts = [[t, x, y, holder, hand]], holder 'hide' = invisible (carried inside a stack), a person key = follows that hand until the next point
  const cardPlace = (S, k, t, pts) => {
    let i = 0; while (i < pts.length - 1 && t >= pts[i + 1][0]) i++;
    const a = pts[i], b = pts[i + 1];
    if (t < pts[0][0] && pts[0][5] === 'late') return null;
    let x = a[1], y = a[2], front = false, vis = 1, rot = 0;
    if (a[3] === 'hide' && b) vis = 0;
    else if (a[3] && a[3] !== 'hide' && b && t < b[0]) { const h = S.p[a[3]].hw[a[4] === undefined ? 1 : a[4]]; x = h[0]; y = h[1] - 4; front = true; rot = Math.sin(t * 9) * 3; }
    else if (b && !a[3]) { const u = eio(clamp((t - a[0]) / Math.max(0.05, b[0] - a[0]))); if (b[0] > a[0] && (b[1] !== a[1] || b[2] !== a[2])) { x = lerp(a[1], b[1], u); y = lerp(a[2], b[2], u); } }
    return { x, y, front, vis, rot };
  };
  // round 3: with low = true a held card stays in the board layer (behind people) while it is at board height, so it never covers a face; it comes to the front once it is below the chin
  const LOW_Y = 560;
  const showCard = (S, k, t, pts, low) => { const c = cardPlace(S, k, t, pts); if (!c || !c.vis) return null; const fr = c.front && !(low && c.y < LOW_Y); S.put((fr ? 'h' : 'c') + k, c.x, c.y, 1, c.rot, pts[0][5] === 'pop' ? pts[0][0] : undefined); return c; };
  const hdrFlash = (S, t, i, t0) => { const e = S.q('.hd' + i), a = seg(t, t0 - 0.05, t0 + 0.15) * (1 - seg(t, t0 + 0.9, t0 + 1.3)), cx = B.col[i] - B.cx; e.setAttribute('transform', 'translate(' + cx + ' -180) scale(' + (1 + 0.06 * a).toFixed(3) + ') translate(' + -cx + ' 180)'); e.style.opacity = (1).toFixed(1); };
  const pointAt = (S, t, hand, tip, show) => { // a pointing stick from a hand towards a tip
    if (!show) return; const dx = tip[0] - hand[0], dy = tip[1] - hand[1], len = Math.hypot(dx, dy), ang = Math.atan2(dy, dx) * 180 / Math.PI;
    S.put('pointer', hand[0], hand[1], Math.min(1.5, len / 200), ang);
  };
  const phoneG = () => '<g><rect x="-26" y="-48" width="52" height="96" rx="11" fill="' + INK + '"/><rect x="-20" y="-40" width="40" height="80" rx="5" fill="#BFE5CC"/></g>';
  const ringG = () => '<g fill="none" stroke="#E5402F" stroke-width="6" stroke-linecap="round"><path d="M30 -40 q20 18 0 36"/><path d="M46 -54 q34 32 0 64"/></g>';

  // =========================================================================================== 1 hook: everyone is "doing", nothing is done
  R.scene('hook', {
    people: { sn: CAST.senior, vt: CAST.veteran, ch: CAST.chef, ow: CAST.owner },
    order: ['p:sn', 'p:vt', 'p:ch', 'r:tray', 'p:ow', 'r:box', 'r:clip', 'r:wrench', 'r:jk0', 'r:jk1', 'r:jk2', 'r:jk3', 'r:jk4', 'r:jk5', 'r:q'],
    props: {
      tray: '<g><rect x="-80" y="-14" width="160" height="14" rx="6" fill="#C9D1DB" stroke="' + INK + '" stroke-width="5"/><path d="M-80 -14 L-96 -34 H96 L80 -14 Z" fill="#E6EBF0" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><rect x="-64" y="-86" width="128" height="40" rx="10" fill="#DFF1E4" stroke="' + INK + '" stroke-width="4"/><text y="-57" text-anchor="middle" font-size="26" font-weight="700" fill="' + INK + '">เสร็จ</text></g>',
      box: R.box(70, 56, '#D9A86C'),
      clip: '<g><rect x="-44" y="-62" width="88" height="112" rx="9" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/><rect x="-18" y="-72" width="36" height="20" rx="5" fill="' + INK + '"/><text y="-8" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">อบรม</text><rect x="-28" y="12" width="56" height="7" rx="3" fill="#B9AFA2"/><rect x="-28" y="28" width="38" height="7" rx="3" fill="#B9AFA2"/></g>',
      wrench: '<g><path d="M0 0 L90 -70" stroke="#8D97A5" stroke-width="16" stroke-linecap="round"/><path d="M0 0 L90 -70" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" opacity=".5"/><circle cx="96" cy="-76" r="22" fill="none" stroke="#8D97A5" stroke-width="14"/></g>',
      jk0: R.ticket('', { w: 92, h: 56, title: 'สต็อก', fs: 22, ty: 36, fill: '#FFE680' }), jk1: R.ticket('', { w: 92, h: 56, title: 'อบรม', fs: 22, ty: 36, fill: '#BFD6F2' }), jk2: R.ticket('', { w: 92, h: 56, title: 'อบรม', fs: 22, ty: 36, fill: '#BFD6F2' }),
      jk3: R.ticket('', { w: 92, h: 56, title: 'ซ่อมเตา', fs: 20, ty: 36, fill: '#F7C6BD' }), jk4: R.ticket('', { w: 92, h: 56, title: 'ซ่อมเตา', fs: 20, ty: 36, fill: '#F7C6BD' }), jk5: R.ticket('', { w: 92, h: 56, title: 'สต็อก', fs: 22, ty: 36, fill: '#FFE680' }),
      q: R.mark('', '?', 120),
    },
    cues: (T) => ({ stock: T('สต็อก'), train: T('อบรม'), stove: T('ซ่อมเตา'), busy: T('ทุกคนยุ่ง'), none: T('ไม่มีอะไรเสร็จ'), resp: T('มีคนรับผิดชอบ'), cant: T('มองไม่เห็น'), where: T('ค้างตรงไหน') }),
    // round 3: one shot per question; the owner changes place on the cut, so he never walks across someone's face (ContentWriter 2026-12-18)
    cam: (C, V) => V
      ? [[0, 250, 540, 1.55], [C.train - 0.5, 250, 540, 1.55], [C.train - 0.499, 370, 540, 1.75], [C.stove - 0.1, 370, 540, 1.75], [C.stove - 0.099, 680, 540, 1.75], [C.busy - 0.4, 680, 540, 1.75], [C.busy - 0.399, 512, 520, 1.2], [C.none - 0.4, 512, 520, 1.2], [C.none - 0.399, 330, 540, 1.45], [99, 330, 540, 1.45]]
      : [[0, 262, 560, 1.62], [C.train - 0.5, 262, 560, 1.62], [C.train - 0.499, 620, 560, 1.55], [C.stove - 0.1, 620, 560, 1.55], [C.stove - 0.099, 790, 560, 1.7], [C.busy - 0.4, 790, 560, 1.7], [C.busy - 0.399, 520, 560, 1.3], [C.none - 0.4, 520, 560, 1.3], [C.none - 0.399, 275, 560, 1.7], [99, 275, 560, 1.7]],
    frame(t, S, C, V) {
      const { sn, vt, ch, ow } = S.p, SNX = V ? 175 : 150, VTX = V ? 470 : 600, CHX = V ? 850 : 980;   // 9:16: the three stand closer so nobody is cut by the narrow frame
      // owner walks from the fridge to the shelf, the prep table, the stove, then back to the empty "done" tray
      const jump = (a, b, c, d) => [[0, a], [C.train - 0.5, a], [C.train - 0.499, b], [C.stove - 0.1, b], [C.stove - 0.099, c], [C.none - 0.4, c], [C.none - 0.399, d], [99, d]];
      const wp = V ? jump(50, 340, 600, 270) : [[0, -90], [C.stock - 0.4, 5], ...jump(5, 470, 860, 420).slice(1)];
      const o = ow.move(t, wp, F, [[0, 1], [C.none - 0.399, -1]]);
      const ox = (tt) => kl(tt, wp)[0];
      const ask = [[C.stock - 0.3, ox(C.stock - 0.3) + 100, 600], [C.stock + 1.0, ox(C.stock + 1.0) + 100, 600], [C.train - 0.2, ox(C.train - 0.2) + 100, 600], [C.train + 1.1, ox(C.train + 1.1) + 100, 600], [C.stove - 0.1, ox(C.stove - 0.1) + 100, 600], [C.stove + 1.2, ox(C.stove + 1.2) + 100, 600]];
      const empty = t > C.none - 0.4 ? [[C.none - 0.3, 330, 600], [C.none + 0.6, 330, 560], [C.none + 1.3, 330, 600], [C.where + 3, 330, 600]] : null;
      ow.hands(t, { l: empty ? [[C.none - 0.2, ox(C.none) - 100, 560], [C.where + 3, ox(C.where) - 100, 560]] : null, r: t < C.none - 0.4 ? ask : null });
      ow.lookAt(t < C.train - 0.4 ? SNX : t < C.stove - 0.4 ? VTX : t < C.busy ? CHX : 330, t > C.busy ? 640 : 500); ow.face(t > C.cant ? 'worry' : t > C.busy ? 'flat' : 'smile', t > C.cant ? 2 : 0, t > C.cant ? -4 : 0);
      // three people, each busy with their own job (a tool in hand), facing the owner
      sn.move(t, [[0, SNX]], F, -1); vt.move(t, [[0, VTX]], F, -1); ch.move(t, [[0, CHX]], F, -1);
      const wob = (a) => Math.sin(t * 8 + a) * 6, busy = seg(t, C.busy - 0.1, C.busy + 0.3);
      sn.hands(t, { l: [[0, SNX - 70, 560], [99, SNX - 70 + wob(0), 560]], r: [[0, SNX - 20, 640], [99, SNX - 20, 640]] }, [-1, 1]);
      vt.hands(t, { l: [[0, VTX - 70, 650], [99, VTX - 70, 650 + wob(1)]], r: [[0, VTX - 20, 640], [99, VTX - 20, 640]] }, [-1, 1]);
      ch.hands(t, { l: [[0, CHX - 60, 620], [99, CHX - 60 + wob(2), 600]], r: [[0, CHX - 80, 640], [99, CHX - 80, 640]] }, [-1, 1]);
      // everyone is handed a second job: cards travel between neighbours
      const tl = (a, b) => eio(clamp((t - a) / (b - a)));
      const sw = (i, a, b) => ({ x: lerp(a[0], b[0], tl(C.busy - 0.1 + i * 0.25, C.busy + 0.7 + i * 0.25)), y: lerp(a[1], b[1], tl(C.busy - 0.1 + i * 0.25, C.busy + 0.7 + i * 0.25)) });
      if (busy > 0) {
        const hs = [sn.hw[1], vt.hw[1], ch.hw[1]];
        sn.hands(t, { l: [[0, SNX - 70, 560], [99, SNX - 70 + wob(0), 560]], r: [[C.busy - 0.2, SNX + 10, 620], [C.busy + 0.6, SNX - 30, 560], [C.busy + 1.2, SNX + 10, 580], [99, SNX - 20, 560 + wob(0)]] }, [-1, 1]);
        vt.hands(t, { l: [[0, VTX - 70, 650], [99, VTX - 70, 650 + wob(1)]], r: [[C.busy - 0.1, VTX + 10, 620], [C.busy + 0.7, VTX - 30, 560], [C.busy + 1.3, VTX + 10, 580], [99, VTX - 20, 560 + wob(1)]] }, [-1, 1]);
        ch.hands(t, { l: [[0, CHX - 60, 620], [99, CHX - 60 + wob(2), 600]], r: [[C.busy, CHX - 60, 620], [C.busy + 0.8, CHX - 60, 560], [C.busy + 1.4, CHX - 60, 580], [99, CHX - 50, 560 + wob(2)]] }, [-1, 1]);
        [[0, sn, 1, 0], [1, vt, 3, 1], [2, ch, 5, 2]].forEach(([i, p, jk, n]) => { const h = p.hw[1]; S.put('jk' + (jk === 1 ? 1 : jk), h[0] + 8, h[1] - 18, 1, -6 + n * 6, C.busy + n * 0.2); });
      }
      // tools: stock box, training clipboard, wrench on the stove front
      const tools = t < C.busy + 2.5 || true;
      if (true) { const h = sn.hw[0]; S.put('box', h[0] + 6, h[1] + 22, 1, 0); op(S.e.box, 1); }
      { const h = vt.hw[0]; S.put('clip', h[0] - 6, h[1] - 18, 0.9, -4); op(S.e.clip, 1); }
      { const h = ch.hw[0]; S.put('wrench', h[0] - 8, h[1] + 8, 0.9, 0); op(S.e.wrench, 1); }
      // the "done" tray stays empty
      S.put('tray', 330, 636, 1.2, 0); op(S.e.tray, seg(t, 0.2, 0.5));
      const faces = (p, mood) => { p.lookAt(o.x, 500); p.face(mood ? 'worry' : 'smile', mood ? 1 : 0, mood ? 3 : 0); };
      faces(sn, t > C.busy + 0.4); faces(vt, t > C.busy + 0.4); faces(ch, t > C.busy + 0.4);
      S.put('q', 330, 470, 1, 0, C.cant - 0.1);
    },
  });

  // small shared props for the board scenes
  const notebookG = () => '<g><rect x="-50" y="-36" width="100" height="72" rx="6" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/><path d="M0 -36 V36" stroke="' + INK + '" stroke-width="3"/><rect x="-40" y="-20" width="34" height="6" rx="3" fill="#B9AFA2"/><rect x="-40" y="-6" width="26" height="6" rx="3" fill="#B9AFA2"/><rect x="10" y="-20" width="30" height="6" rx="3" fill="#B9AFA2"/></g>';
  const ckG = () => R.mark('', '✓', 58, '#2B7A4B');
  const jointPlace = (S, k, t, pts) => showCard(S, k, t, pts);
  const showBoard = (S, t, pop) => S.put('board', B.cx, B.cy, 1, 0, pop);
  const holdBook = (cover, label, col, line) => '<g><rect x="-62" y="-44" width="124" height="88" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="5"/><text y="-10" text-anchor="middle" font-size="' + (label.length > 6 ? 19 : 24) + '" font-weight="700" fill="' + INK + '">' + label + '</text>' + line + '</g>';

  // =========================================================================================== 2 board: one card per job, four columns, twelve doing, done empty
  R.scene('board', {
    people: { sn: CAST.senior, ow: CAST.owner },
    props: boardProps({ nb: notebookG(), pen: R.pen(''), q: R.mark('', '?', 110) }),
    order: order(['sn', 'ow'], [], ['r:nb', 'r:pen', 'r:q']),
    overlay: (V) => R.tagHTML('Kanban', V),
    cues: (T) => ({ kb: T('คัมบัง'), todo: T('ยังไม่เริ่ม'), doing: T('กำลังทำ'), rev: T('รอตรวจ'), done: T('และเสร็จ'), each: T('แต่ละใบ'), real: T('วางตามจริง'), twelve: T('สิบสอง', '12'), empty: T('เสร็จยังว่าง', 'ยังว่าง') }),
    cam: (C, V) => V ? [[0, -745, 500, 1.05], [99, -745, 500, 1.05]] : [[0, -740, 565, 1.24], [C.twelve, -740, 565, 1.3], [C.empty + 1, -700, 565, 1.34]],
    frame(t, S, C, V) {
      const { sn, ow } = S.p; showBoard(S, t, C.kb - 0.15); R.tagRender(S, t, C.kb);
      [C.todo, C.doing, C.rev, C.done].forEach((t0, i) => hdrFlash(S, t, i, t0));
      // senior: writes in a notebook, then walks to the board with a stack of cards and posts one per job
      const SX0 = V ? -1185 : -1215, SXP = -985;
      sn.move(t, [[0, SX0], [C.each - 0.8, SX0], [C.each - 0.1, SXP], [99, SXP]], F, 1);
      const ta = (k) => C.each + 0.25 + k * 0.32, wk = [];
      for (let tt = 0.7, i = 0; tt < C.each - 0.7; tt += 0.12, i++) wk.push([tt, SX0 + 55 + (i % 2 ? 9 : -9), 590 + (i % 3) * 3]);
      const rk = [...wk, ...Array.from({ length: 12 }, (_, k) => [[ta(k) - 0.2, SXP - 14, 598], [ta(k), slot12(k)[0], slot12(k)[1]]]).flat()];
      sn.hands(t, { l: [[0.2, SX0 - 10, 600], [C.each - 0.8, SX0 - 10, 600], [C.each - 0.1, SXP - 10, 600], [99, SXP - 10, 600]], r: rk }, [-1, 1]);
      sn.lookAt(t < C.each - 0.6 ? SX0 + 40 : -880, t < C.each - 0.6 ? 620 : 520); sn.face('smile', 0, 0);
      if (t < C.each - 0.3) { S.put('nb', sn.hw[0][0] + 30, sn.hw[0][1] - 8, 0.8, 0); S.put('pen', sn.hw[1][0] + 4, sn.hw[1][1] + 8, 0.7, 28); }
      else if (t < ta(11) + 0.3) S.put('stack3', sn.hw[0][0] + 6, sn.hw[0][1] - 12, 0.9, 0);
      for (let k = 0; k < 12; k++) showCard(S, k, t, [[ta(k) - 0.2, 0, 0, 'sn', 1, 'late'], [ta(k), slot12(k)[0], slot12(k)[1], 0]]);
      // owner: walks along the board and points at each column in turn, then steps aside
      const oc = B.col.map((x) => x + 75), OW = [[0, V ? -400 : -330], [0.7, V ? -400 : -330], [C.todo - 0.2, oc[0]], [C.doing - 0.75, oc[0]], [C.doing - 0.25, oc[1]], [C.rev - 0.75, oc[1]], [C.rev - 0.25, oc[2]], [C.done - 0.75, oc[2]], [C.done - 0.25, oc[3]], [C.each - 0.3, oc[3]], [C.each + 0.8, V ? -400 : -330], [99, V ? -400 : -330]];
      ow.move(t, OW, F, [[0, 1]]);
      const ph = [[C.todo - 0.3, B.col[0] + 5, 545], [C.doing - 0.75, B.col[0] + 5, 545], [C.doing - 0.3, B.col[1] + 5, 545], [C.rev - 0.75, B.col[1] + 5, 545], [C.rev - 0.3, B.col[2] + 5, 545], [C.done - 0.75, B.col[2] + 5, 545], [C.done - 0.3, B.col[3] + 5, 545], [C.each - 0.1, B.col[3] + 5, 545], [C.each + 0.5, V ? -455 : -385, 650], [99, V ? -455 : -385, 650]];
      // round 3: the owner stands right of each column and points up with the near hand, so the stick runs beside the face, not across it
      ow.hands(t, { l: ph, r: [[C.empty - 0.4, -440, 540], [C.empty + 2, -440, 540]] });
      const col = t < C.doing - 0.1 ? 0 : t < C.rev - 0.1 ? 1 : t < C.done - 0.1 ? 2 : 3;
      // the stick shows only while the owner stands at a column, never while walking past the board
      pointAt(S, t, ow.hw[0], [ow.hw[0][0] - 5, B.hdr + 20], t > C.todo - 0.3 && t < C.each - 0.1 && Math.abs(ow.st.x - oc[col]) < 25);
      ow.lookAt(t < C.each ? B.col[col] : -700, 470); ow.face(t > C.empty ? 'worry' : 'smile', t > C.empty ? 1 : 0, 0);
      S.put('n12', B.col[1] + 66, 346, 1, 0, C.twelve - 0.05);
      const gl = t > C.empty - 0.2 ? 0.55 + 0.45 * Math.sin(t * 6) : 0; S.q('.doneglow').style.opacity = gl.toFixed(2);
      S.put('q', B.col[3], 312, 1, 0, C.empty + 0.1);
    },
  });

  // =========================================================================================== 3 limit: three places, the rest wait openly, close one, pull one
  R.scene('limit', {
    people: { ow: CAST.owner, sn: CAST.senior, ch: CAST.chef },
    props: boardProps({ stack3b: stack3G() }),
    order: order(['ow', 'sn', 'ch'], ['r:stack3b'], []),
    cues: (T) => ({ agree: T('ทีมตกลง'), three: T('ไม่เกินสามงาน', 'สามงาน'), full: T('เต็มแล้ว'), close: T('ปิดงานเดิม'), room: T('มีที่ว่าง'), pull: T('ดึงงานสำคัญ'), more: T('เริ่มมากขึ้น'), nodone: T('ไม่ได้แปลว่า') }),
    cam: (C, V) => V ? [[0, -760, 500, 1.05], [99, -760, 500, 1.05]] : [[0, -740, 565, 1.3], [C.close, -700, 565, 1.3], [C.nodone, -760, 565, 1.3]],
    frame(t, S, C, V) {
      const { ow, sn, ch } = S.p; showBoard(S, t);
      const QX = {}; [4, 5, 6, 7, 8, 9, 10, 11, 3].forEach((k, j) => { QX[k] = slotQ(j); });
      const batches = [[4, 5, 6], [7, 8, 9], [10, 11, 3]], tp = (i) => C.three + 0.1 + i * 0.85, td = (i) => tp(i) + 0.62;
      const SX = -985; sn.move(t, [[0, SX]], F, 1);
      const avg = (a) => [a.reduce((u, v) => u + v[0], 0) / a.length, a.reduce((u, v) => u + v[1], 0) / a.length];
      const rk = [], lk = [];
      // round 3: the stack dips below the senior's face on its way to the queue
      batches.forEach((b, i) => { const pk = avg(b.map(slot12)), dr = avg(b.map((k) => QX[k])); rk.push([tp(i) - 0.25, SX - 30, 600], [tp(i), pk[0], pk[1]], [(tp(i) + td(i)) / 2, (pk[0] + dr[0]) / 2, 665], [td(i), dr[0], dr[1]]); });
      const pullFrom = QX[3]; lk.push([C.pull - 0.5, SX - 60, 600], [C.pull - 0.15, pullFrom[0], pullFrom[1]], [C.pull + 0.8, slot12(2)[0], slot12(2)[1]], [C.pull + 1.2, SX - 60, 600]);
      sn.hands(t, { l: lk, r: rk }, [-1, 1]);
      // round 3: at board height the stack is drawn behind the senior (stack3b), so it never covers his face
      batches.forEach((b, i) => { if (t > tp(i) && t < td(i)) S.put(sn.hw[1][1] - 14 < LOW_Y ? 'stack3b' : 'stack3', sn.hw[1][0] + 4, sn.hw[1][1] - 14, 0.9, -4); });
      batches.forEach((b, i) => b.forEach((k) => {
        const from = slot12(k), q = QX[k], pts = [[0, from[0], from[1], 0], [tp(i), from[0], from[1], 'hide'], [td(i), q[0], q[1], 0]];
        if (k === 3) pts.push([C.pull - 0.15, q[0], q[1], 'sn', 0], [C.pull + 0.8, slot12(2)[0], slot12(2)[1], 0]);
        showCard(S, k, t, pts);
      }));
      [0, 1].forEach((k) => showCard(S, k, t, [[0, slot12(k)[0], slot12(k)[1], 0]]));
      // the card for the stove: the chef carries it to "เสร็จ"
      const tc0 = C.close + 0.7, tc1 = C.close + 2.0;
      const CW0 = V ? -420 : -250; ch.move(t, [[0, CW0], [C.full - 0.3, CW0], [tc0 - 0.1, -800], [tc0 + 0.15, -800], [tc1 - 0.2, -565], [99, -565]], F, [[0, -1], [tc0 + 0.1, 1]]);
      ch.hands(t, { l: [[tc0 - 0.3, -840, 560], [tc0, slot12(2)[0], slot12(2)[1]], [tc1, slotD(0)[0], slotD(0)[1]]], r: [[C.nodone - 0.3, -565 + 50, 600], [C.nodone + 0.2, -470, 570], [C.nodone + 2, -470, 570]] }, [-1, -1]);
      showCard(S, 2, t, [[0, slot12(2)[0], slot12(2)[1], 0], [tc0, slot12(2)[0], slot12(2)[1], 'ch', 0], [tc1, slotD(0)[0], slotD(0)[1], 0]], true);
      ch.lookAt(t < tc1 ? slot12(2)[0] : -455, 520); ch.face('smile', 0, 0);
      // owner on the left: the agreement (badge "WIP 3"), the pointer to the three places, then to the pile that waits
      ow.move(t, [[0, -1165], [99, -1165]], F, [[0, 1]]);   // round 3: already on the left at the cut, so he never walks across the senior
      const aim = t < C.full - 0.3 ? slot12(1) : t < C.more ? [B.col[1], 520] : [B.col[0], 470];
      ow.hands(t, { l: null, r: [[C.three - 0.4, -1062, 500], [C.more - 0.3, -1062, 500], [C.more, -1075, 470], [C.more + 1.6, -1075, 470]] });
      ow.lookAt(B.col[1], 480); ow.face(t > C.more ? 'worry' : 'smile', t > C.more ? 1 : 0, 0);
      S.put('wip', B.col[1], 330, V ? 1.2 : 1, 0, C.three - 0.05);
      S.put('full', B.col[1] + (V ? 136 : 118), 330, 1, 0, C.full - 0.05);
      const sl = seg(t, C.three, C.three + 0.4); S.e.slots3.style.opacity = sl.toFixed(2); S.put('slots3', B.cx, B.cy, 1, 0); S.e.slots3.style.opacity = sl.toFixed(2);
      sn.lookAt(t < C.pull ? -880 : -880, 520); sn.face('smile', 0, 0);
    },
  });

  // =========================================================================================== 4 blocked: the stock card stays visible with a tag; the call; no pretty numbers; the queue at the check
  R.scene('blocked', {
    people: { sn: CAST.senior, ow: CAST.owner, ch: CAST.chef },
    props: boardProps({ list: '<g><rect x="-44" y="-58" width="88" height="116" rx="7" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/><rect x="-28" y="-38" width="56" height="7" rx="3" fill="#B9AFA2"/><rect x="-28" y="-20" width="40" height="7" rx="3" fill="#B9AFA2"/><text y="38" text-anchor="middle" font-size="46" font-weight="700" fill="#E5402F">?</text></g>', phone: phoneG(), ring: ringG(), chart: '<g><rect x="-70" y="-62" width="140" height="124" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="5"/><rect x="-48" y="-6" width="22" height="48" fill="#2B7A4B"/><rect x="-14" y="-28" width="22" height="70" fill="#2B7A4B"/><rect x="20" y="-48" width="22" height="90" fill="#2B7A4B"/><path d="M-56 -50 L58 52 M58 -50 L-56 52" stroke="#E5402F" stroke-width="10" stroke-linecap="round"/></g>', ifTag: '<g><rect x="-34" y="-20" width="68" height="40" rx="20" fill="#fff" stroke="' + INK + '" stroke-width="4" stroke-dasharray="8 6"/><text y="9" text-anchor="middle" font-size="26" font-weight="700" fill="' + INK + '">ถ้า…</text></g>', ck0: ckG(), ck1: ckG(), ck2: ckG(), ck3: ckG() }),
    order: order(['sn', 'ow', 'ch'], [], ['r:list', 'r:phone', 'r:ring', 'r:chart', 'r:ifTag', 'r:ck0', 'r:ck1', 'r:ck2', 'r:ck3']),
    cues: (T) => ({ stuck: T('งานที่ติด'), supp: T('ข้อมูลผู้ขาย'), seen: T('ยังเห็น'), wait: T('รออะไร'), who: T('ใครช่วยได้'), nomove: T('ไม่ย้าย'), pretty: T('ตัวเลขสวย'), pile: T('ถ้างานกอง'), rev: T('ช่องรอตรวจ'), fix: T('ปรับขั้นตอน') }),
    cam: (C, V) => V ? [[0, -980, 550, 1.5], [C.pretty - 0.5, -980, 550, 1.5], [C.pretty - 0.499, -640, 550, 1.5], [99, -640, 550, 1.5]] : [[0, -800, 565, 1.3], [C.pile - 0.3, -740, 565, 1.3], [C.fix, -700, 565, 1.3]],
    frame(t, S, C, V) {
      const { sn, ow, ch } = S.p; showBoard(S, t);
      const heroPlace = [[0, 0], [1, 1], [3, 2]]; heroPlace.forEach(([k, s]) => showCard(S, k, t, [[0, slot12(s)[0], slot12(s)[1], 0]]));
      for (let j = 0; j < 8; j++) showCard(S, [4, 5, 6, 7, 8, 9, 10, 11][j], t, [[0, slotQ(j)[0], slotQ(j)[1], 0]]);
      showCard(S, 2, t, [[0, slotD(0)[0], slotD(0)[1], 0]]);
      S.e.slots3.style.opacity = 0; S.put('slots3', B.cx, B.cy, 1, 0); S.e.slots3.style.opacity = 1;
      S.put('wip', B.col[1], 330, V ? 1.2 : 1, 0); S.put('full', B.col[1] + (V ? 136 : 118), 330, 1, 0);
      // the tag on the stock card: pops when the supplier data is named, comes off after the call
      const call0 = C.who + 0.3, call1 = C.pretty + 1.2, tagOn = t > C.supp - 0.1 && t < call1 + 0.5;
      if (tagOn) S.put('tagB', slot12(0)[0] - 36, slot12(0)[1] - 50, 1, -4, C.supp - 0.1);
      // senior (stock owner) on the left: the supplier list, then the phone call
      sn.move(t, [[0, -1215], [99, -1215]], F, 1);
      const earP = [-1215 + 52, 520];
      sn.hands(t, { l: [[0.5, -1235, 600], [C.wait - 0.3, -1235, 600], [C.wait, -1262, 560], [C.who - 0.2, -1262, 560], [C.who + 0.2, -1255, 600], [C.who + 0.5, -1255, 600]], r: [[C.who - 0.1, -1215 + 40, 600], [C.who + 0.4, earP[0] + 8, 470], [call1, earP[0] + 8, 470], [call1 + 0.4, -1215 + 40, 600], [99, -1215 + 40, 600]] }, [-1, 1]);
      if (t < C.who + 0.1) S.put('list', sn.hw[0][0] + 6, sn.hw[0][1] - 8, 0.9, -4);   // held at the side of the body, never in front of her face
      if (t > C.who + 0.1 && t < call1 + 0.4) { S.put('phone', sn.hw[1][0] + 4, sn.hw[1][1] - 6, 0.8, 8); S.put('ring', sn.hw[1][0] - 14, sn.hw[1][1] - 18, 1, 0); S.e.ring.style.opacity = (t < call0 + 0.4 ? 0.3 + 0.7 * Math.abs(Math.sin(t * 9)) : 0).toFixed(2); }
      sn.lookAt(t < C.who ? -1215 + 40 : -1100, 560); sn.face(t > call1 ? 'smile' : 'worry', t > call1 ? 0 : 1, t > call1 ? 0 : 3);
      // owner next to the stock card: points at it, shakes his head at the pretty chart, takes the tag off after the call
      ow.move(t, V ? [[0, -745], [99, -745]] : [[0, -1080], [0.5, -1080], [C.stuck + 0.9, -745], [99, -745]], F, [[0, 1]]);   // 9:16: he is already at the board at the cut, so his head never crosses the stock card while the tag appears (ContentWriter 2026-12-03)
      ow.hands(t, { l: [[C.seen - 0.4, -790, 470], [call1 - 0.3, -790, 470], [call1 + 0.1, slot12(0)[0] + 60, slot12(0)[1] - 44], [call1 + 0.8, -800, 540], [call1 + 1.6, -760, 600]], r: null }, [-1, 1]);
      pointAt(S, t, ow.hw[0], [slot12(0)[0] + (V ? 52 : 0), slot12(0)[1] + 4], t > C.seen - 0.4 && t < call1 - 0.3);   // 9:16: the stick touches the card's right edge, not its label
      ow.lookAt(t < C.pile ? slot12(0)[0] : -645, 500); ow.face(t > C.pretty && t < call1 ? 'flat' : 'smile', t > C.pretty && t < call1 ? -1 : 0, 0);
      S.put('chart', -600, 262, 1, 0, C.pretty - 0.1); if (t > call1 - 0.2) S.e.chart.style.opacity = (1 - seg(t, call1 - 0.2, call1 + 0.1)).toFixed(2);
      // an "if": cards pile up at the check column (ghosts); the chef goes to the check and clears them
      const CB = V ? -560 : -300; if (V) ch.show(seg(t, C.fix - 0.6, C.fix - 0.3)); ch.move(t, [[0, CB], [C.fix - 0.8, CB], [C.fix, -560], [99, -560]], F, [[0, -1]]);
      const gk = [[C.pile, 0], [C.pile + 0.3, 1], [C.pile + 0.6, 2], [C.pile + 0.9, 3]];
      gk.forEach(([t0, i]) => { const tv = C.fix + 0.35 + i * 0.28; if (t > t0 && t < tv) S.put('g' + i, slotR(i)[0], slotR(i)[1], 1, 0, t0); if (t > tv - 0.05 && t < tv + 0.4) { S.put('ck' + i, slotR(i)[0], slotR(i)[1] + 6, 1, 0, tv - 0.05); } });
      if (t > C.pile && t < C.fix + 1.8) S.put('ifTag', B.col[2], 438, 1, 0, C.pile);
      ch.hands(t, { l: [[C.fix - 0.1, -640, 520], [C.fix + 0.35, slotR(0)[0], slotR(0)[1]], [C.fix + 1.3, slotR(3)[0], slotR(3)[1] + 20], [C.fix + 1.8, -620, 600]], r: null }, [-1, 1]);
      ch.lookAt(t > C.fix - 0.4 ? B.col[2] : -645, 520); ch.face('flat', 0, 0);
    },
  });

  // =========================================================================================== 5 done: training waits at the check until the new hire takes an order right
  R.scene('done', {
    people: { vt: CAST.veteran, sn: CAST.senior, nw: CAST.newbie },
    props: boardProps({ ord: R.ticket('', { w: 88, h: 112 }), xx: R.mark('', '✕', 80), vv: R.mark('', '✓', 80, '#2B7A4B'), tally: badge('', '2', 60, '#2B7A4B'), clk: '<g><circle r="40" fill="#fff" stroke="' + INK + '" stroke-width="7"/><line class="hand" x1="0" y1="0" x2="0" y2="-26" stroke="#E5402F" stroke-width="7" stroke-linecap="round"/><circle r="5" fill="' + INK + '"/></g>', hg: '<g><path d="M-26 -34 H26 L4 0 L26 34 H-26 L-4 0 Z" fill="#FFE680" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/><path d="M-14 26 H14 L0 10 Z" fill="' + INK + '"/></g>' }),
    order: order(['vt', 'sn', 'nw'], [], ['r:ord', 'r:xx', 'r:vv', 'r:tally', 'r:clk', 'r:hg']),
    cues: (T) => ({ end: T('อบรมจบ'), isit: T('เสร็จหรือยัง'), agree: T('ทีมตกลง'), right: T('รับออร์เดอร์ได้ถูก'), close: T('ปิดงาน'), follow: T('ติดตาม'), count: T('จำนวนงานเสร็จ'), time: T('เวลาที่ใช้'), wait: T('จุดที่งานต้องรอ') }),
    cam: (C, V) => V ? [[0, -480, 500, 1.25], [99, -480, 500, 1.25]] : [[0, -560, 565, 1.3], [C.agree, -480, 565, 1.3], [C.follow, -540, 565, 1.3]],
    frame(t, S, C, V) {
      const { vt, sn, nw } = S.p; showBoard(S, t);
      showCard(S, 0, t, [[0, slot12(0)[0], slot12(0)[1], 0]]); showCard(S, 3, t, [[0, slot12(2)[0], slot12(2)[1], 0]]); showCard(S, 2, t, [[0, slotD(0)[0], slotD(0)[1], 0]]);
      for (let j = 0; j < 8; j++) showCard(S, [4, 5, 6, 7, 8, 9, 10, 11][j], t, [[0, slotQ(j)[0], slotQ(j)[1], 0]]);
      S.put('slots3', B.cx, B.cy, 1, 0); S.put('wip', B.col[1], 330, V ? 1.2 : 1, 0); S.put('full', B.col[1] + (V ? 136 : 118), 330, 1, 0);
      // the veteran trains: moves the training card to the check column, later to "เสร็จ"
      const tm0 = C.end + 0.1, tm1 = C.end + 0.9, tc0 = C.close - 0.2, tc1 = C.close + 0.6;
      vt.move(t, [[0, -770], [tm1 + 0.2, -770], [tc0 - 0.9, -590], [99, -590]], F, [[0, 1]]);
      vt.hands(t, { l: [[tm0 - 0.2, -840, 540], [tm0, slot12(1)[0], slot12(1)[1]], [(tm0 + tm1) / 2, (slot12(1)[0] + slotR(0)[0]) / 2, 665], [tm1, slotR(0)[0], slotR(0)[1]], [tm1 + 0.4, -700, 600]], r: [[tc0, slotR(0)[0] + 10, slotR(0)[1]], [(tc0 + tc1) / 2, (slotR(0)[0] + slotD(1)[0]) / 2, 665], [tc1, slotD(1)[0], slotD(1)[1]], [tc1 + 0.5, -520, 600], [99, -520, 600]] }, [-1, 1]);
      showCard(S, 1, t, [[0, slot12(1)[0], slot12(1)[1], 0], [tm0, slot12(1)[0], slot12(1)[1], 'vt', 0], [tm1, slotR(0)[0], slotR(0)[1], 0], [tc0, slotR(0)[0], slotR(0)[1], 'vt', 1], [tc1, slotD(1)[0], slotD(1)[1], 0]], true);
      vt.lookAt(t < tm1 ? slot12(1)[0] : t < tc0 ? -230 : slotD(1)[0], 520); vt.face(t > C.close ? 'smile' : 'flat', 0, 0);
      // the rehearsal on the right: the senior reads an order, the new hire repeats it
      sn.move(t, [[0, -300]], F, [[0, -1]]); nw.move(t, [[0, -160]], F, [[0, -1]]);
      sn.hands(t, { l: [[0, -340, 590], [99, -340, 590]], r: [[C.isit, -330, 600], [C.right, -300, 520], [C.right + 0.8, -330, 600], [99, -330, 600]] }, [-1, 1]);
      nw.hands(t, { l: [[0, -205, 610], [99, -205, 610]], r: [[C.isit - 0.2, -215, 570], [C.isit + 0.8, -190, 600], [C.right + 0.2, -205, 570], [C.right + 1.4, -190, 600], [99, -190, 600]] }, [-1, 1]);
      const ordOn = t > C.isit - 0.3; if (ordOn) S.put('ord', nw.hw[0][0] - 36, nw.hw[0][1] - 28, 0.9, 3, C.isit - 0.3);
      if (t > C.isit + 0.3 && t < C.right + 0.6) S.put('xx', nw.hw[0][0] - 36, nw.hw[0][1] - 26, 0.8, 0, C.isit + 0.3);
      if (t > C.close - 0.5) S.put('vv', nw.hw[0][0] - 36, nw.hw[0][1] - 26, 0.8, 0, C.close - 0.5);
      nw.lookAt(sn.st.x + 20, 520); nw.face(t > C.close - 0.4 ? 'grin' : t > C.isit + 0.3 && t < C.right + 0.5 ? 'worry' : 'smile', t > C.isit + 0.3 && t < C.right + 0.5 ? 1 : 0, 0);
      sn.lookAt(nw.st.x, 500); sn.face('smile', 0, 0);
      // follow-up: how many are done, how long they took, where work waits
      S.put('tally', -520, 292, 1, 0, C.count - 0.05); S.put('clk', -380, 292, 1, 0, C.time - 0.05); S.put('hg', B.col[2], 292, 1, 0, C.wait - 0.05);
      if (t > C.time - 0.05) S.e.clk.querySelector('.hand').setAttribute('transform', 'rotate(' + ((t - C.time) * 160).toFixed(0) + ')');
      const dg = t > C.close ? 0.6 + 0.4 * Math.sin(t * 5) : 0; S.q('.doneglow').style.opacity = (t > C.count - 0.2 && t < C.time ? dg : 0).toFixed(2);
    },
  });

  // =========================================================================================== 6 close: cards flow to "เสร็จ", the customer and profit notebooks did not move
  R.scene('close', {
    people: { vt: CAST.veteran, ch: CAST.chef, sn: CAST.senior, ow: CAST.owner },
    props: boardProps({ nbC: holdBook('', 'ลูกค้ากลับมา', '#BFD6F2', '<path d="M-44 28 L-14 24 L14 26 L44 24" stroke="#E5402F" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-44 14 H44" stroke="#2B7A4B" stroke-width="3" stroke-dasharray="6 5"/>'), nbP: holdBook('', 'กำไร', '#BFE5CC', '<path d="M-44 28 L-14 26 L14 27 L44 25" stroke="#E5402F" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-44 14 H44" stroke="#2B7A4B" stroke-width="3" stroke-dasharray="6 5"/>'), q: R.mark('', '?', 110) }),
    order: order(['sn', 'vt', 'ch', 'ow'], [], ['r:nbC', 'r:nbP', 'r:q']),
    end: { title: 'โอเคอาร์', sub: 'OKR', org: 'Lean · Kanban Method', next: (C) => C.next, name: (C) => C.cmp },
    cues: (T) => ({ flow: T('งานเริ่มไหล'), open: T('เปิดยอด'), ask: T('ถาม'), why: T('ทำไมลูกค้า'), board: T('กระดานบอก'), notsay: T('ไม่ได้บอก'), next: T('ตอนหน้า'), okr: T('โอเคอาร์'), cmp: T('เข็มทิศ') }),
    cam: (C, V) => V ? [[0, -670, 540, 1.2], [C.why + 0.25, -670, 540, 1.2], [C.why + 0.251, -380, 550, 1.5], [99, -380, 550, 1.5]] : [[0, -640, 565, 1.25], [C.open, -600, 565, 1.25], [C.why, -560, 565, 1.28]],
    frame(t, S, C, V) {
      const { vt, ch, sn, ow } = S.p, dx = V ? -90 : 0; showBoard(S, t);
      S.put('slots3', B.cx, B.cy, 1, 0); S.put('wip', B.col[1], 330, V ? 1.2 : 1, 0); S.put('full', B.col[1] + (V ? 136 : 118), 330, 1, 0);
      const f0 = C.flow - 0.2, a0 = f0, a1 = f0 + 0.7, b0 = f0 + 0.9, b1 = f0 + 1.5, c0 = f0 + 1.7, c1 = f0 + 2.3;
      // training, stove and the stock card are done already; the two starred and queue cards move on during "งานเริ่มไหล"
      showCard(S, 2, t, [[0, slotD(0)[0], slotD(0)[1], 0]]); showCard(S, 1, t, [[0, slotD(1)[0], slotD(1)[1], 0]]);
      showCard(S, 3, t, [[0, slot12(2)[0], slot12(2)[1], 0], [a0, slot12(2)[0], slot12(2)[1], 'vt', 0], [a1, slotR(0)[0], slotR(0)[1], 0], [b0, slotR(0)[0], slotR(0)[1], 'ch', 0], [b1, slotD(2)[0], slotD(2)[1], 0]], true);
      showCard(S, 0, t, [[0, slot12(0)[0], slot12(0)[1], 0], [b0, slot12(0)[0], slot12(0)[1], 'vt', 0], [b1, slotR(0)[0], slotR(0)[1], 0], [c0, slotR(0)[0], slotR(0)[1], 'ch', 0], [c1, slotD(3)[0], slotD(3)[1], 0]], true);
      for (let j = 0; j < 8; j++) showCard(S, [4, 5, 6, 7, 8, 9, 10, 11][j], t, [[0, slotQ(j)[0], slotQ(j)[1], 0]]);
      vt.move(t, [[0, -740], [c1 + 0.3, -740], [c1 + 1.5, V ? -925 : -930], [99, V ? -925 : -930]], F, [[0, 1], [c1 + 0.3, -1]]); ch.move(t, [[0, -560], [c1 + 0.3, -560], [c1 + 1.8, V ? -840 : -810], [99, V ? -840 : -810]], F, [[0, -1], [c1 + 0.3, -1]]); sn.move(t, [[0, -985], [0.6, V ? -1045 : -1050], [99, V ? -1045 : -1050]], F, [[0, 1]]);
      vt.hands(t, { l: [[a0 - 0.2, -840, 540], [a0, slot12(2)[0], slot12(2)[1]], [a1, slotR(0)[0], slotR(0)[1]], [b0 - 0.1, -840, 540], [b0, slot12(0)[0], slot12(0)[1]], [(b0 + b1) / 2 + 0.1, (slot12(0)[0] + slotR(0)[0]) / 2, 665], [b1, slotR(0)[0], slotR(0)[1]], [b1 + 0.3, -700, 600]], r: null }, [-1, 1]);
      ch.hands(t, { l: [[b0 - 0.3, -640, 560], [b0, slotR(0)[0], slotR(0)[1]], [b1, slotD(2)[0], slotD(2)[1]], [c0 - 0.2, -640, 540], [c0, slotR(0)[0], slotR(0)[1]], [c1, slotD(3)[0], slotD(3)[1]], [c1 + 0.3, -600, 600]], r: null }, [-1, 1]);
      // after the notebooks are open: the owner lifts them while talking about the board, shakes them at "ไม่ได้บอก"; the team looks at the board, then at the notebooks, and nods
      const look = (p, x, k) => { p.lookAt(t < C.open ? x : t < C.board ? -280 + dx : t < C.notsay ? -640 : -280 + dx, 520); p.face(t > C.why ? 'flat' : 'smile', 0, t > C.board ? Math.sin(t * 2.6 + k) * 4 : 0); };
      look(vt, slot12(2)[0], 0); look(ch, -640, 1.3); look(sn, -880, 2.1);
      ow.move(t, [[0, -280 + dx]], F, [[0, 1]]);
      const lk = [[C.open - 0.2, -375 + dx, 620]], rk = [[C.open - 0.1, -185 + dx, 620]];
      for (let tt = C.board - 0.2, i = 0; tt < C.notsay + 2.6; tt += 0.45, i++) { lk.push([tt, -375 + dx + (i % 2 ? -6 : 6), i % 2 ? 590 : 625]); rk.push([tt + 0.2, -185 + dx + (i % 2 ? 6 : -6), i % 2 ? 625 : 590]); }
      ow.hands(t, { l: lk, r: rk }, [-1, 1]);
      const shake = seg(t, C.notsay - 0.1, C.notsay + 0.2) * (1 - seg(t, C.notsay + 1.2, C.notsay + 1.6)) * Math.sin(t * 16) * 8;
      S.put('nbC', ow.hw[0][0] - 6, ow.hw[0][1] - 44, 1, -4 + shake, C.open - 0.1); S.put('nbP', ow.hw[1][0] + 6, ow.hw[1][1] - 44, 1, 4 - shake, C.open);
      ow.lookAt(t < C.board ? -900 : t < C.notsay ? -520 : -900, t < C.notsay ? 480 : 520); ow.face(t > C.why ? 'worry' : 'smile', t > C.why ? 2 : 0, t > C.why ? -4 + Math.sin(t * 3) * 2 : 0);
      S.put('q', -280 + dx, 330, 1, 0, C.why + 0.1);
    },
  });
  R.mount();
})();
