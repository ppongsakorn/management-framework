/* Retrospective, episode 23 — LAYOUT-FOCUS v1 (same voice and script as review-character-v1; only the picture is redesigned, after the EP12 OKR layout-focus).
   The two ratios are composed separately in flat screen coordinates on a plain warm ground (no camera, no shop room).
   16:9  cause and effect side by side (the ticket both people see / the plate that waits; the sheet / the merged note; the flip / the hand-over).
   9:16  one main event at a time; short title on top, the object large in the middle, the people acting below (never all in one row).
   People: the locked central cast from r90.js (chef, waiter_a, waiter_b, lead, owner, customer_a). No coordinator plays a customer.
   The ticket: front = plate + "โต๊ะ 4"; back = "รับแล้ว · ก" (no tick mark, so it never reads as "already served"). It is a trial plan:
   nothing claims that the wait became shorter; no result numbers, no calendar, no clock. */
(() => {
  const R = window.R90, CF = window.CF, K = CF.K, { seg, lerp, eio } = K, INK = R.INK, KIT = window.KIT;
  const RED = '#E5402F', GREEN = '#2B7A4B', GREY = '#8A8F99', MUTE = '#5A6270', BLUE = '#245FA6', ORANGE = '#C7791A', PAPER = '#FFF4E3';
  const FILG = '#BFE5CC', FILO = '#F8D9A8', YEL = '#FFE680', FILB = '#BFD6F2', PINK = '#F7C6BD';
  const sg = (t, a, b) => eio(seg(t, a, b));
  const q = (h, s) => h.querySelector(s);

  // ------------------------------------------------------------------------------------------- cue lookup (same rule as r90.js)
  const HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : (console.warn('cue not heard', id, alts), 0.5); };
  };

  // ------------------------------------------------------------------------------------------- drawing helpers (origin of every group = its visual centre unless noted)
  const G = (k, inner) => '<g data-g="' + k + '" style="opacity:0">' + inner + '</g>';
  const TX = (s, fs, fill, anchor, x, y, w) => '<text x="' + (x || 0) + '" y="' + ((y || 0) + fs * 0.35).toFixed(1) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + fs + '" font-weight="' + (w || 700) + '" fill="' + (fill || INK) + '">' + s + '</text>';
  const TSP = (cls, s, fill) => '<tspan class="' + cls + '" fill-opacity="0"' + (fill ? ' fill="' + fill + '"' : '') + '>' + s + '</tspan>';
  const RC = (w, h, fill, stroke, sw, rx, x, y, ex) => '<rect x="' + ((x || 0) - w / 2) + '" y="' + ((y || 0) - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + (rx === undefined ? 20 : rx) + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="' + (sw === undefined ? 6 : sw) + '"' + (ex || '') + '/>';
  const ARR = (x0, y0, x1, y1, col, sw) => { const a = Math.atan2(y1 - y0, x1 - x0), h = sw * 3.2, p = (d) => [x1 - h * Math.cos(a + d), y1 - h * Math.sin(a + d)], A = p(0.55), B = p(-0.55);
    return '<path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + ' M' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + ' L' + x1 + ' ' + y1 + ' L' + B[0].toFixed(1) + ' ' + B[1].toFixed(1) + '" fill="none" stroke="' + (col || INK) + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  const pl = (el, x, y, s, r) => el.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + (s === undefined ? 1 : s).toFixed(3) + ') rotate(' + (r || 0) + ')');
  const pop = (el, x, y, s, t, t0, r) => R.put(el, x, y, s === undefined ? 1 : s, r || 0, t, t0);
  const mul = (el, f) => { el.style.opacity = Math.max(0, Math.min(1, +el.style.opacity * f)).toFixed(3); };
  const win = (el, x, y, s, t, t0, t1, r) => { pop(el, x, y, s, t, t0, r); if (t1 !== undefined) mul(el, 1 - seg(t, t1, t1 + 0.3)); };
  const vis = (el, v) => { el.style.opacity = Math.max(0, Math.min(1, v)).toFixed(3); };
  const fadeIn = (E, cls, t, a) => q(E, cls).setAttribute('fill-opacity', seg(t, a, a + 0.3).toFixed(3));
  const PS = (k, c) => R.personSVG(k, R.CAST[c]);
  const stand = (p, x, y, s, flip, t, v) => { p.place(x, y, { s, flip, bob: R.bob(t, p.seed) }); p.walk(0, 0); p.show(v === undefined ? 1 : v); p.blink(t); return p; };
  /** move hand i from its rest pose toward a world point by u (0..1); returns the world position of the hand */
  const arm = (p, i, u, wx, wy, bend) => { const r = p.toW(i ? 55 : -55, -112); return p.reachW(i, lerp(r[0], wx, u), lerp(r[1], wy, u), bend === undefined ? (i ? 1 : -1) : bend); };
  const rest = (p) => { p.rest(0, 0); p.rest(1, 0); };
  const head = (p, dx) => p.toW(dx || 0, -318);
  /** a dashed sight line from a person's eyes to a point (the group holds two paths .a and .b) */
  const LN = (cls, col) => '<path class="' + cls + '" d="M0 0" fill="none" stroke="' + (col || BLUE) + '" stroke-width="7" stroke-dasharray="2 18" stroke-linecap="round"/>';
  const setL = (el, cls, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, s = [a[0] + dx / d * 70, a[1] + dy / d * 70], e = [b[0] - dx / d * 40, b[1] - dy / d * 40];
    q(el, '.' + cls).setAttribute('d', 'M' + s[0].toFixed(0) + ' ' + s[1].toFixed(0) + ' L' + e[0].toFixed(0) + ' ' + e[1].toFixed(0)); };
  const W5 = (s, fs) => Math.round([...s].filter((c) => !/[ัิ-ฺ็-๎]/.test(c)).length * fs * 0.56 + fs * 1.5);
  const PILL = (s, fs, bg, fg, sw) => { const w = W5(s, fs), h = Math.round(fs * 1.75); return RC(w, h, bg || INK, INK, sw === undefined ? 0 : sw, h / 2) + TX(s, fs, fg || '#fff'); };
  const TAG = (s, fs, bg) => { const w = W5(s, fs), h = Math.round(fs * 1.8); return RC(w, h, bg || YEL, INK, 5, 14) + TX(s, fs, INK); };
  const THINK = (s, fs, side) => { const w = W5(s, fs) + fs * 0.4, h = Math.round(fs * 2.1), sd = side || -1;
    return RC(w, h, '#fff', INK, 6, h / 2) + '<circle cx="' + (sd * w * 0.2).toFixed(0) + '" cy="' + (h / 2 + 22) + '" r="14" fill="#fff" stroke="' + INK + '" stroke-width="5"/><circle cx="' + (sd * w * 0.26).toFixed(0) + '" cy="' + (h / 2 + 50) + '" r="8" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + TX(s, fs, INK); };
  const NOTE = (lines, fill, w, h, fs) => '<rect x="' + (-w / 2 + 8) + '" y="' + (-h / 2 + 10) + '" width="' + w + '" height="' + h + '" fill="rgba(0,0,0,.14)"/>' + RC(w, h, fill, INK, 5, 4) +
    lines.map((l, i) => TX(l, fs, INK, 'middle', 0, (i - (lines.length - 1) / 2) * fs * 1.25)).join('');
  const SCRIB = (w, h, fill) => RC(w, h, fill, INK, 4, 3) + '<path d="M' + (-w * 0.32) + ' ' + (-h * 0.15) + ' H' + (w * 0.3) + ' M' + (-w * 0.32) + ' ' + (h * 0.18) + ' H' + (w * 0.12) + '" stroke="' + MUTE + '" stroke-width="5" stroke-linecap="round"/>';

  // ------------------------------------------------------------------------------------------- props
  /** the pass: wall shelf with the ticket rail above it; origin = shelf top centre; the rail clip line is at y -254 */
  const passSVG = (w, lbl, lx) => '<rect x="' + (-w / 2 + 22) + '" y="-262" width="10" height="262" fill="#9AA0AA"/><rect x="' + (w / 2 - 32) + '" y="-262" width="10" height="262" fill="#9AA0AA"/>' +
    '<rect x="' + (-w / 2 + 8) + '" y="-270" width="' + (w - 16) + '" height="16" rx="8" fill="' + MUTE + '" stroke="' + INK + '" stroke-width="4"/>' +
    RC(w, 30, '#C9A27A', INK, 6, 8, 0, 15) + '<path d="M' + (-w / 2 + 40) + ' 30 l0 34 l40 -34 Z M' + (w / 2 - 40) + ' 30 l0 34 l-40 -34 Z" fill="#B48A5E" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
    (lbl ? TX(lbl, 34, MUTE, 'middle', lx || 0, 64, 600) : '');
  const TKTOP = -254;
  /** the main ticket, origin at the top centre (clip), 200 x 180; .tkf front, .tkb back */
  const TKSVG = () => '<g class="tki"><g class="tkf"><rect x="-100" y="0" width="200" height="180" rx="10" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="6"/>' +
    '<g transform="translate(0 64) scale(1.25)">' + R.plate('tpl') + '</g>' + TX('โต๊ะ 4', 40, INK, 'middle', 0, 128) + '</g>' +
    '<g class="tkb" style="opacity:0"><rect x="-100" y="0" width="200" height="180" rx="10" fill="' + YEL + '" stroke="' + INK + '" stroke-width="6"/>' + TX('รับแล้ว · ก', 36, INK, 'middle', 0, 90) + '</g></g>' +
    '<rect x="-18" y="-12" width="36" height="24" rx="5" fill="' + INK + '"/>';
  const flipTK = (el, f) => { const c = Math.cos(Math.PI * Math.max(0, Math.min(1, f))); q(el, '.tki').setAttribute('transform', 'scale(' + Math.max(0.03, Math.abs(c)).toFixed(3) + ' 1)');
    vis(q(el, '.tkf'), c >= 0 ? 1 : 0); vis(q(el, '.tkb'), c < 0 ? 1 : 0); };
  const RINGTK = '<rect x="-122" y="-22" width="244" height="224" rx="20" fill="none" stroke="' + RED + '" stroke-width="8" stroke-dasharray="22 12"/>';
  /** a desk seen from the front, origin at the top centre; the panel hides the legs of the people seated behind it */
  const deskSVG = (w) => '<rect x="' + -w / 2 + '" y="0" width="' + w + '" height="190" fill="#D9AC7A" stroke="' + INK + '" stroke-width="6"/>' + RC(w + 24, 26, '#E6BC8C', INK, 6, 8, 0, 0);
  /** the "real times" sheet: two columns, no numbers (marks only); the stuck row is highlighted */
  const sheetSVG = (w, h, fs) => { const top = -h / 2, rows = 4, hd = fs * 1.6, lb = fs * 3.05, rh = (h - lb - 20) / rows, cx = [-w / 4, w / 4];
    let s = RC(w, h, '#fff', INK, 7, 18) + '<rect x="' + (-w / 2 + 4) + '" y="' + (top + 4) + '" width="' + (w - 8) + '" height="' + (hd - 4) + '" rx="14" fill="' + FILB + '"/>' + TX('เวลาจริง', fs, INK, 'middle', 0, top + hd / 2) +
      TX('อาหารพร้อม', fs, INK, 'middle', cx[0], top + hd + fs * 0.72) + TX('ถึงมือ', fs, INK, 'middle', cx[1], top + hd + fs * 0.72) + '<path d="M0 ' + (top + hd + 10) + ' V' + (h / 2 - 20) + '" stroke="' + GREY + '" stroke-width="4"/>';
    for (let i = 0; i < rows; i++) { const y = top + lb + i * rh + rh / 2;
      if (i === 2) s += '<rect class="hl" x="' + (-w / 2 + 14) + '" y="' + (y - rh / 2 + 6) + '" width="' + (w - 28) + '" height="' + (rh - 12) + '" rx="10" fill="' + FILO + '" stroke="' + ORANGE + '" stroke-width="5" style="opacity:0"/>';
      s += cx.map((x) => '<path d="M' + (x - 70) + ' ' + y + ' q 18 -16 36 0 t 36 0 t 36 0" fill="none" stroke="' + MUTE + '" stroke-width="6" stroke-linecap="round"/>').join('');
      s += '<path d="M' + (cx[0] + 90) + ' ' + y + ' H' + (cx[1] - 90) + '" stroke="' + (i === 2 ? ORANGE : '#CFC7B8') + '" stroke-width="' + (i === 2 ? 8 : 5) + '" stroke-dasharray="' + (i === 2 ? '4 14' : '0') + '" stroke-linecap="round"/>'; }
    return s; };
  /** the three-column board of the retrospective: frame only (headers are separate groups) */
  const boardSVG = (w, h) => RC(w, h, '#fff', INK, 7, 22) + [-1, 1].map((k) => '<path d="M' + (k * w / 6) + ' ' + (-h / 2 + 120) + ' V' + (h / 2 - 24) + '" stroke="#D9D2C4" stroke-width="5"/>').join('');
  const HEADS = [['ดีขึ้น', FILG], ['ยังติด', FILO], ['สงสัย', FILB]];
  const HEADSVG = (i, w, fs) => RC(w, fs * 1.9, HEADS[i][1], INK, 5, 14) + TX(HEADS[i][0], fs, INK);
  /** a little clip board with two columns that get one mark each (no numbers) */
  const padSVG = () => RC(240, 290, '#B98B5E', INK, 5, 10) + RC(206, 246, PAPER, INK, 0, 4, 0, 10) + '<rect x="-34" y="-158" width="68" height="24" rx="6" fill="' + INK + '"/>' +
    TX('พร้อม', 30, INK, 'middle', -52, -82) + TX('ถึงมือ', 30, INK, 'middle', 52, -82) + '<path d="M0 -104 V120" stroke="' + GREY + '" stroke-width="3"/>' +
    '<path class="m0" d="M-90 -20 q 14 -14 28 0 t 28 0 t 28 0" fill="none" stroke="' + BLUE + '" stroke-width="7" stroke-linecap="round" style="opacity:0"/>' +
    '<path class="m1" d="M14 -20 q 14 -14 28 0 t 28 0 t 28 0" fill="none" stroke="' + BLUE + '" stroke-width="7" stroke-linecap="round" style="opacity:0"/>';
  const bookSVG = (open) => open
    ? '<path d="M0 -70 Q-60 -84 -120 -70 V70 Q-60 56 0 70 Q60 56 120 70 V-70 Q60 -84 0 -70 Z" fill="#fff" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/><path d="M0 -70 V70" stroke="' + INK + '" stroke-width="5"/>' +
      [0, 1, 2].map((i) => '<circle cx="-92" cy="' + (-36 + i * 36) + '" r="9" fill="' + [FILB, FILO, FILG][i] + '" stroke="' + INK + '" stroke-width="3"/><rect x="-74" y="' + (-40 + i * 36) + '" width="' + (56 - i * 6) + '" height="9" rx="4" fill="#B9AFA2"/>').join('') +
      '<rect x="22" y="-40" width="74" height="9" rx="4" fill="#B9AFA2"/><rect x="22" y="-4" width="60" height="9" rx="4" fill="#B9AFA2"/>'
    : RC(130, 150, BLUE, INK, 6, 10) + '<rect x="-52" y="-62" width="10" height="124" fill="#1B4A82"/>' + RC(70, 30, '#fff', INK, 3, 6, 10, -20);
  const STEPS = ['เล่าเหตุการณ์', 'เลือกเปลี่ยน', 'นัดดูผล'];
  const STEPSVG = (i, w, h, fs) => RC(w, h, [FILB, FILO, FILG][i], INK, 6, 22) + '<circle cx="' + (-w / 2 + h * 0.5) + '" cy="0" r="' + (h * 0.3) + '" fill="' + INK + '"/>' + TX(String(i + 1), fs * 0.9, '#fff', 'middle', -w / 2 + h * 0.5, 0) + TX(STEPS[i], fs, INK, 'middle', h * 0.3, 0);
  const MSG = (V) => { const w = V ? 900 : 760, h = V ? 400 : 330, fs = V ? 78 : 66;
    return RC(w, h, '#fff', INK, 7, 30) + '<path d="M' + (V ? -40 : -w / 2 + 60) + ' ' + (h / 2 - 3) + ' l' + (V ? -40 : -30) + ' 56 l' + (V ? 90 : 80) + ' -56 Z" fill="#fff" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/><rect x="' + (V ? -84 : -w / 2 + 26) + '" y="' + (h / 2 - 12) + '" width="' + (V ? 140 : 120) + '" height="16" fill="#fff"/>' +
      RC(V ? 360 : 320, V ? 64 : 58, INK, INK, 0, 32, 0, -h / 2 + 2) + TX('ลูกค้าออฟฟิศ', V ? 38 : 34, '#fff', 'middle', 0, -h / 2 + 2, 600) +
      TX(TSP('m1', 'ศุกร์หน้า ') + TSP('m2', '20 ชุด', RED), fs, INK, 'middle', 0, -h * 0.08) + TX(TSP('m3', 'ไหวไหม?'), fs, INK, 'middle', 0, h * 0.27); };
  const veilHTML = '<div class="endc" style="position:absolute;inset:0;background:rgba(243,238,228,.97);opacity:0"></div>';

  // ------------------------------------------------------------------------------------------- scene scaffold: body(V, C) -> { svg, html }, people { key: cast }, render(t, E, C, V, S)
  const scene = (id, def) => {
    CF.scenes[id] = {
      init(host, api) {
        const W = api.W, H = api.H, V = H > W, T = HEARD(api, id); Object.assign(this, { W, H, V, host });
        this.C = def.cues(T); const b = def.body(V, this.C);
        host.insertAdjacentHTML('beforeend', '<svg class="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:hidden">' + b.svg + '</svg>' + (b.html || ''));
        this.e = {}; host.querySelectorAll('[data-g]').forEach((el) => (this.e[el.getAttribute('data-g')] = el));
        this.p = {}; for (const k of Object.keys(def.people || {})) { this.p[k] = new R.Person(host, k); this.p[k].show(0); }
      },
      render(t) { def.render(t, this.e, this.C, this.V, this); },
    };
  };

  // =========================================================================================== 1 both waiters see the ticket, nobody takes it; the plate waits
  scene('s1', {
    people: { ch: 'chef', wa: 'waiter_a', wb: 'waiter_b' },
    cues: (T) => ({ fast: T('บัตรไปเร็วขึ้น'), food: T('แล้วอาหาร', 'อาหารถึงโต๊ะ'), chef: T('หัวหน้าครัว'), put: T('วางปุ๊บ'), all: T('ทุกคนเห็น'), two: T('คนเสิร์ฟสองคน'), look: T('มองหน้ากัน'), both: T('เห็นทั้งคู่'), who: T('ใครรับไป') }),
    body(V) {
      return { svg:
        (V ? G('tA', TX(TSP('a1', 'บัตรไปเร็วขึ้น'), 70)) + G('tA2', TX(TSP('a2', 'อาหารถึงโต๊ะเร็วขึ้นไหม?', RED), 62))
           : G('tA', TX(TSP('a1', 'บัตรไปเร็วขึ้น ') + TSP('a2', 'แล้วอาหารถึงโต๊ะเร็วขึ้นไหม?', RED), 58))) +
        G('tB', TX('วางปุ๊บ ทุกคนเห็น', V ? 74 : 66)) + G('tC', TX(TSP('c1', 'เห็นทั้งคู่ ') + TSP('c2', 'แล้วใครรับ?', RED), V ? 76 : 66)) +
        PS('ch', 'chef') + G('pass', passSVG(V ? 600 : 760, 'จุดส่งอาหาร', V ? -110 : -170)) + G('zip', TAG('รางใหม่', V ? 44 : 38, FILG)) + G('plate', R.plate('pp')) + G('tk', TKSVG()) + G('ring', RINGTK) +
        G('wait', TAG('จานยังรอ', V ? 46 : 42, YEL)) + G('sl', LN('a') + LN('b')) + PS('wa', 'waiter_a') + PS('wb', 'waiter_b') +
        G('qa', TX('?', 84, RED)) + G('qb', TX('?', 84, RED)) };
    },
    render(t, E, C, V, S) {
      // opens exactly where EP22 ends: chef -> ticket "โต๊ะ 4" (already hung) -> plate -> waiter_a -> waiter_b, the same left-to-right order in both ratios.
      // nobody fades in or out and the ticket is not hung again; the voice re-tells the situation over the standing picture.
      const { ch, wa, wb } = S.p, P = V ? { x: 540, y: 880, s: 1.25 } : { x: 820, y: 760, s: 1 }, ts = P.s, top = P.y + TKTOP * ts, TKX = V ? 370 : 720, PX = V ? 720 : 1060;
      pl(E.pass, P.x, P.y, P.s); vis(E.pass, 1);
      const tB0 = C.put - 0.35, tC0 = C.both - 0.15;
      // titles: one idea at a time, whole phrases fade in
      if (V) { win(E.tA, 540, 300, 1, t, 0.1, tB0 - 0.3); fadeIn(E.tA, '.a1', t, C.fast - 0.1); win(E.tA2, 540, 395, 1, t, C.food - 0.15, tB0 - 0.3); fadeIn(E.tA2, '.a2', t, C.food - 0.1); }
      else { win(E.tA, 960, 110, 1, t, 0.1, tB0 - 0.3); fadeIn(E.tA, '.a1', t, C.fast - 0.1); fadeIn(E.tA, '.a2', t, C.food - 0.1); }
      win(E.tB, V ? 540 : 960, V ? 330 : 110, 1, t, tB0, tC0 - 0.3); win(E.tC, V ? 540 : 960, V ? 330 : 110, 1, t, tC0); fadeIn(E.tC, '.c1', t, tC0); fadeIn(E.tC, '.c2', t, C.who - 0.15);
      // A: the new rail (the tag EP22 showed) on "บัตรไปเร็วขึ้น"; the plate is on the pass from the first frame
      pop(E.zip, V ? P.x + 190 : P.x + 180, top - (V ? 62 : 60), 1, t, C.fast - 0.1); mul(E.zip, 1 - seg(t, C.chef - 0.4, C.chef - 0.1));
      pop(E.plate, PX, P.y - 12 * ts, 1.5 * ts);
      pl(E.tk, TKX, top, ts); vis(E.tk, 1); flipTK(E.tk, 0);
      // B: the chef (already there) points at the hung ticket on "หัวหน้าครัวบอกว่า วางปุ๊บ"
      const CX = V ? 165 : 470, CY = V ? 1050 : 900, CS = V ? 1.15 : 1.05;
      stand(ch, CX, CY, CS, 1, t, 1);
      const u = sg(t, C.chef - 0.1, C.chef + 0.35) * (1 - sg(t, C.all + 0.2, C.all + 0.6));
      arm(ch, 1, u, TKX - 112 * ts, top + 120 * ts); ch.rest(0, 0);
      const chT = t >= C.fast - 0.1 && t < C.who;
      ch.lookAt(chT ? TKX : PX, chT ? top + 90 * ts : P.y); ch.face(chT ? 'flat' : 'worry', chT ? 0 : 1, 0);
      // C: both waiters see the same ticket, look at each other, nobody takes it
      const WA = V ? [720, 1590, 1.2] : [1300, 1050, 1.15], WB = V ? [935, 1500, 1.1] : [1580, 930, 1.05];
      const CV = window.__cover, lk = CV ? true : t >= C.look - 0.1 && t < C.both - 0.1;   // __cover: cover still only (both waiters look at each other, plate + ticket ringed); never set in the video
      stand(wa, WA[0], WA[1], WA[2], lk ? 1 : -1, t, 1); stand(wb, WB[0], WB[1], WB[2], -1, t, 1); rest(wa); rest(wb);
      const tc = [TKX, top + 90 * ts], start = t < C.fast - 0.1, onPlate = start || (t >= C.food - 0.1 && t < C.chef - 0.1) || t >= C.who;
      if (lk) { wa.lookAt(...head(wb)); wb.lookAt(...head(wa)); } else if (onPlate) { wa.lookAt(PX, P.y); wb.lookAt(PX, P.y); } else { wa.lookAt(...tc); wb.lookAt(...tc); }
      const fW = start || t > C.who ? 'worry' : (lk ? 'flat' : 'smile'), fb = start || lk || t > C.who ? 1 : 0; wa.face(fW, fb, 0); wb.face(fW, fb, 0);
      setL(E.sl, 'a', head(wa, -20), tc); setL(E.sl, 'b', head(wb, -20), tc);
      vis(E.sl, (t < C.look - 0.1 ? seg(t, C.all, C.all + 0.3) : seg(t, C.both, C.both + 0.3)) * 0.9);
      const ha = head(wa), hb = head(wb);
      pop(E.qa, ha[0], ha[1] - 120 * WA[2], 1, t, C.look); mul(E.qa, 1 - seg(t, C.both - 0.1, C.both + 0.1));
      pop(E.qb, hb[0], hb[1] - 120 * WB[2], 1, t, C.look + 0.15); mul(E.qb, 1 - seg(t, C.both - 0.1, C.both + 0.1));
      // the cause (ticket seen by both) and the effect (the plate waits)
      pop(E.ring, TKX, top, ts, t, C.who - 0.1); pop(E.wait, V ? PX : PX + 20, V ? P.y - 150 : P.y + 100, 1, t, C.who + 0.2);
      if (CV) { ['tA', 'tA2', 'tB', 'tC', 'sl', 'qa', 'qb', 'zip'].forEach((k) => E[k] && vis(E[k], 0)); ch.show(0); stand(wa, WA[0], WA[1], WA[2], 1, t, 1); stand(wb, WB[0], WB[1], WB[2], -1, t, 1); rest(wa); rest(wb); wa.lookAt(...head(wb)); wb.lookAt(...head(wa)); wa.face('worry', 1, 7); wb.face('worry', 1, 7); }
    },
  });

  // =========================================================================================== 2 the team sits level, writes before talking; the owner writes too
  scene('s2', {
    people: { wa: 'waiter_a', wb: 'waiter_b', ow: 'owner' },
    cues: (T) => ({ after: T('หลังมื้อ'), better: T('อะไรดีขึ้น', 'ดีขึ้น'), stuck: T('อะไรยังติด', 'ยังติด'), wonder: T('สงสัยอะไร', 'สงสัย'), write: T('ทุกคนเขียนก่อนคุย', 'เขียนก่อนคุย'), owner: T('เจ้าของเขียนด้วย'), first: T('ถ้าพูดคนแรก'), self: T('เสียงตัวเอง') }),
    body(V) {
      const bw = V ? 960 : 820, bh = V ? 400 : 560, hw = (bw - 60) / 3, fs = V ? 56 : 62;
      return { svg:
        G('tA', TX('หลังมื้อ ทีมมาทบทวน', V ? 70 : 60)) + G('tB', TX('ทุกคนเขียนก่อนคุย', V ? 74 : 62)) + G('tC', TX('ถ้าเจ้าของพูดก่อน…', V ? 70 : 60, RED)) + G('tD', TX('ได้ยินแต่เสียงตัวเอง', V ? 70 : 60, RED)) +
        G('board', boardSVG(bw, bh)) + [0, 1, 2].map((i) => G('h' + i, HEADSVG(i, hw, fs))).join('') +
        PS('wa', 'waiter_a') + PS('wb', 'waiter_b') + PS('ow', 'owner') + G('desk', deskSVG(V ? 960 : 860)) +
        ['na', 'nb', 'no'].map((k, i) => G(k, SCRIB(V ? 130 : 120, V ? 100 : 92, [YEL, FILB, PINK][i]))).join('') + ['pa', 'pb', 'po'].map((k) => G(k, R.pen(k + 'x'))).join('') +
        G('bub', R.bubble('bx', 'ผมว่า…', V ? 56 : 50, '#fff', -1)) + G('echo', '<path d="M0 0 Q90 70 -60 130" fill="none" stroke="' + RED + '" stroke-width="8" stroke-linecap="round"/>' + ARR(-30, 122, -60, 130, RED, 8)) };
    },
    render(t, E, C, V, S) {
      const { wa, wb, ow } = S.p, bw = V ? 960 : 820, bh = V ? 400 : 560, hw = (bw - 60) / 3;
      const tB0 = C.write - 0.3, tC0 = C.first - 0.25, tD0 = C.self - 0.4;
      const TP = V ? [540, 310] : [960, 100];
      win(E.tA, TP[0], TP[1], 1, t, C.after - 0.2, tB0 - 0.3); win(E.tB, TP[0], TP[1], 1, t, tB0, tC0 - 0.3); win(E.tC, TP[0], TP[1], 1, t, tC0, tD0 - 0.3); win(E.tD, TP[0], TP[1], 1, t, tD0);
      // the board with three columns (each header comes with its word)
      const B = V ? [540, 720] : [470, 590];
      pop(E.board, B[0], B[1], 1, t, C.after + 0.3); mul(E.board, 1 - 0.55 * seg(t, tC0, tC0 + 0.3));
      [C.better, C.stuck, C.wonder].forEach((a, i) => { pop(E['h' + i], B[0] + (i - 1) * (hw + 20), B[1] - bh / 2 + (V ? 70 : 80), 1, t, a - 0.1); mul(E['h' + i], 1 - 0.55 * seg(t, tC0, tC0 + 0.3)); });
      // the people at one level, each writes a note before talking
      const DK = V ? [540, 1330] : [1330, 830], dkTop = DK[1];
      pop(E.desk, DK[0], DK[1], 1, t, C.after); vis(E.desk, seg(t, C.after - 0.1, C.after + 0.2));
      const L = V ? [[wa, 235, 1, 'na', 'pa'], [wb, 540, 1, 'nb', 'pb'], [ow, 845, -1, 'no', 'po']] : [[wa, 1060, 1, 'na', 'pa'], [wb, 1330, 1, 'nb', 'pb'], [ow, 1600, -1, 'no', 'po']];
      const vP = seg(t, C.after, C.after + 0.3);
      L.forEach(([p, x, f, nk, pk], i) => {
        const own = p === ow, s = V ? 1.25 : 1.3, fy = dkTop + (V ? 225 : 235);
        stand(p, x, fy, s, f, t, vP);
        if (E[nk].parentNode !== p.root) p.root.insertBefore(E[nk], p.ar[0]);
        const w0 = C.write - 0.1 + i * 0.25 + (own ? 0.9 : 0), w1 = own ? C.first - 0.2 : C.first + 0.1;   // the owner starts last, on "เจ้าของเขียนด้วย"
        const u = sg(t, w0 - 0.4, w0) * (own ? 1 : (1 - sg(t, w1, w1 + 0.4)));
        const ny = dkTop - 58, nx = x + f * 8;
        const scrib = Math.sin(t * 17 + i) * 14 * (t > w0 && t < w1 ? 1 : 0);
        const h0 = arm(p, 0, u, nx - f * 50, ny + 30), h1 = arm(p, 1, u, nx + f * 22 + scrib, ny + 16);
        if (own && t > C.first - 0.2) { p.reachW(0, nx - f * 50, ny + 30, -1); }
        // the note lives inside the person (between the body and the arms): local frame, unflipped, world size
        const nl = p.toL(nx, ny), ns = p.st.s, na = seg(t, w0 - 0.3, w0), nz = 0.7 + 0.3 * na;
        E[nk].setAttribute('transform', 'translate(' + nl[0].toFixed(1) + ' ' + nl[1].toFixed(1) + ') scale(' + (p.st.flip / ns * nz).toFixed(3) + ' ' + (nz / ns).toFixed(3) + ')');
        vis(E[nk], na);
        pop(E[pk], h1[0] - f * 6, h1[1] + 14, 1.1, t, w0 - 0.3, f > 0 ? 60 : -60); mul(E[pk], u > 0.5 ? 1 : 0);
        p.lookAt(t > C.first && !own ? head(ow)[0] : nx, t > C.first && !own ? head(ow)[1] : ny);
        p.face(own && t > C.first ? 'open' : (t > C.self && !own ? 'flat' : 'smile'), 0, 0);
        void h0;
      });
      // the owner writes too; the "what if he spoke first" beat is marked as a condition
      const ho = head(ow);
      pop(E.bub, ho[0] + 30, ho[1] - (V ? 165 : 150), 1, t, C.first);
      pop(E.echo, ho[0] + 150, ho[1] - 150, 1, t, C.self - 0.2);
    },
  });

  // =========================================================================================== 3 two sides told without blame; both saw it, nobody knew whose it was
  scene('s3', {
    people: { cu: 'customer_a', wa: 'waiter_a', wb: 'waiter_b' },
    cues: (T) => ({ one: T('คนหนึ่ง'), think: T('นึกว่าเพื่อนรับแล้ว'), pass: T('เห็นเดินผ่านราง', 'ผ่านราง'), other: T('อีกคน'), send: T('กำลังส่งของจอง', 'ส่งของจอง'), watch: T('ก็คิดว่าเพื่อนดูอยู่', 'เพื่อนดูอยู่'), both: T('ทั้งคู่เห็นจริง'), none: T('แต่ไม่มีใครรู้', 'ไม่มีใครรู้'), whose: T('ใบนี้เป็นงานของใคร', 'งานของใคร') }),
    body(V) {
      const fs = V ? 54 : 52;
      return { svg:
        G('tag', PILL('ย้อนดูเหตุการณ์', V ? 42 : 42, INK, '#fff')) + G('m1', TAG('มุมคนที่ 1', V ? 54 : 52, '#fff')) + G('m2', TAG('มุมคนที่ 2', V ? 54 : 52, '#fff')) + G('tC', TX('ทั้งคู่เห็นจริง', V ? 76 : 64)) +
        G('pass', passSVG(V ? 560 : 680, 'จุดส่งอาหาร', V ? 0 : -150)) + G('plate', R.plate('pp')) + G('tk', TKSVG()) + G('ring', RINGTK) +
        PS('wb', 'waiter_b') + G('box', R.box(120, 86, '#D9A86C') + TX('ของจอง', 28, INK, 'middle', 0, -50)) + PS('cu', 'customer_a') + PS('wa', 'waiter_a') + G('pad', RC(70, 90, '#fff', INK, 4, 6)) +
        G('th1', THINK('เพื่อนรับแล้ว?', fs, -1)) + G('th2', THINK('เพื่อนดูอยู่?', fs, 1)) + G('sl', LN('a') + LN('b')) + G('whose', TAG('ใบนี้งานของใคร?', V ? 50 : 54, '#fff')) };
    },
    render(t, E, C, V, S) {
      const { cu, wa, wb } = S.p, tB0 = C.other - 0.3, tC0 = C.both - 0.3;
      pop(E.tag, V ? 540 : 250, V ? 280 : 70, 1, t, 0.05); mul(E.tag, 1 - seg(t, tC0 - 0.3, tC0));
      if (!V) {
        // 16:9  the same order as the opening (s1): pass with ticket -> plate on its right end -> waiter_a -> customer -> waiter_b.
        // waiter_a takes the order next to the plate; waiter_b walks on the back line right of the customer (drawn behind, no face crosses a face)
        const P = { x: 680, y: 700, s: 0.9 }, top = P.y + TKTOP * P.s, TKX = 590, tc = [TKX, top + 81], PX = 900;
        pl(E.pass, P.x, P.y, P.s); vis(E.pass, 1); pop(E.plate, PX, P.y - 11, 1.35, t, 0.05); pop(E.tk, TKX, top, P.s, t, 0.05); flipTK(E.tk, 0);
        const WA = [1140, 1070, 1.2], CU = [1440, 1070, 1.1], BY = 840, BS = 0.78, BX0 = 1570, BX1 = 1750;
        win(E.m1, WA[0], 200, 1, t, C.one - 0.2, tC0 - 0.3); win(E.m2, BX1 - 40, 200, 1, t, C.other - 0.2, tC0 - 0.3);
        win(E.tC, 960, 110, 1, t, tC0);
        const turned = t >= tC0 - 0.15;
        stand(cu, CU[0], CU[1], CU[2], -1, t, seg(t, 0, 0.3)); rest(cu); cu.lookAt(WA[0], 760); cu.face('smile', 0, 0);
        stand(wa, WA[0], WA[1], WA[2], turned ? -1 : 1, t, seg(t, 0, 0.3));
        const hp = arm(wa, 1, sg(t, 0.1, 0.5) * (1 - sg(t, tC0 - 0.3, tC0)), WA[0] + 74, 815); wa.rest(0, 0); pop(E.pad, hp[0] + 20, hp[1] - 20, 1, t, 0.3); mul(E.pad, 1 - seg(t, tC0 - 0.3, tC0));
        // person 2 leaves the rail's end with the booking box and works at the back right
        const wk = wb.move(t, [[C.think - 0.1, BX0], [C.pass + 0.9, BX1]], BY, 1, { s: BS }); wb.show(seg(t, C.think - 0.3, C.think)); wb.blink(t);
        const bx = wk.x + 22, by = BY - 150 * BS, hold = 1 - sg(t, tC0 - 0.3, tC0 + 0.1);
        arm(wb, 0, hold, bx - 40, by - 30); arm(wb, 1, hold, bx + 40, by - 30); pop(E.box, bx, by, 0.68, t, C.think - 0.2); mul(E.box, hold * +wb.root.style.opacity);
        const lookB = t > C.watch - 0.2 && t < tC0;
        wa.lookAt(t > C.pass - 0.5 && t < tC0 ? head(wb)[0] : (t >= tC0 ? tc[0] : CU[0]), t >= tC0 ? tc[1] : (t > C.pass - 0.5 ? head(wb)[1] : 760)); wb.lookAt(lookB || t >= tC0 ? tc[0] : 1900, lookB || t >= tC0 ? tc[1] : 600);
        wa.face(t > C.none ? 'worry' : 'smile', t > C.none ? 1 : 0, 0); wb.face(t > C.none ? 'worry' : 'smile', t > C.none ? 1 : 0, 0);
        win(E.th1, WA[0] - 20, 440, 1, t, C.think - 0.1, tC0 - 0.3); win(E.th2, BX1 - 120, 360, 1, t, C.watch - 0.1, tC0 - 0.3);
        setL(E.sl, 'a', head(wa, -20), tc); setL(E.sl, 'b', head(wb, -20), tc); vis(E.sl, seg(t, C.both, C.both + 0.3) * 0.9);
        pop(E.ring, TKX, top, P.s, t, C.none - 0.1); pop(E.whose, 600, 930, 1, t, C.whose - 0.2);
        if (t >= tC0) wb.place(BX1, BY, { s: BS, flip: -1, bob: R.bob(t, wb.seed) });
      } else {
        // 9:16  A: person 1 with a customer, the pass above, person 2 small far behind; B: person 2 close; C: both and the ticket
        const P = { x: 540, y: 700, s: 0.8 }, top = P.y + TKTOP * P.s, TKX = 470, tc = [TKX, top + 72];
        pl(E.pass, P.x, P.y, P.s); vis(E.pass, 1); pop(E.plate, 675, P.y - 10, 1.25, t, 0.05); pop(E.tk, TKX, top, P.s, t, 0.05); flipTK(E.tk, 0);
        const vA = 1 - seg(t, tB0 - 0.3, tB0), vB = seg(t, tB0, tB0 + 0.3) * (1 - seg(t, tC0 - 0.3, tC0)), vC = seg(t, tC0, tC0 + 0.3);
        win(E.m1, 540, 380, 1, t, C.one - 0.2, tB0 - 0.3); win(E.m2, 540, 380, 1, t, tB0, tC0 - 0.3); win(E.tC, 540, 330, 1, t, tC0);
        stand(cu, 260, 1560, 1.2, 1, t, vA); rest(cu); cu.lookAt(700, 1180); cu.face('smile', 0, 0);
        if (t < tB0) {
          stand(wa, 760, 1560, 1.25, -1, t, vA); const hp = arm(wa, 1, sg(t, 0.1, 0.5), 650, 1320); wa.rest(0, 0); pop(E.pad, hp[0] - 20, hp[1] - 20, 1, t, 0.3); mul(E.pad, vA);
          wa.lookAt(t > C.pass - 0.5 ? head(wb)[0] : 260, t > C.pass - 0.5 ? head(wb)[1] : 1180); wa.face('smile', 0, 0);
          // person 2, small and far, walks past the rail carrying the box
          // scale 0.58 keeps the head below the "จุดส่งอาหาร" label (y ~765) while the feet stay on the same line above the thought bubble
          const ws = 0.58, wk = wb.move(t, [[C.pass - 0.9, 150], [C.pass + 0.9, 930]], 1000, 1, { s: ws }); wb.show(seg(t, C.pass - 0.9, C.pass - 0.6) * (1 - seg(t, C.pass + 0.7, C.pass + 1.0))); wb.blink(t);
          const bx = wk.x + 22 * ws / 0.75, by = 1000 - 150 * ws; arm(wb, 0, 1, bx - 40 * ws / 0.75, by - 28 * ws / 0.75); arm(wb, 1, 1, bx + 40 * ws / 0.75, by - 28 * ws / 0.75); pop(E.box, bx, by, 0.7 * ws / 0.75); mul(E.box, +wb.root.style.opacity);
          wb.lookAt(1080, 760); wb.face('smile', 0, 0);
        } else if (t < tC0) {
          wa.show(0); vis(E.pad, 0);
          const wk = wb.move(t, [[tB0, 330], [tB0 + 1.6, 470]], 1560, 1, { s: 1.25 }); wb.show(vB); wb.blink(t);
          const bx = wk.x + 34, by = 1560 - 150 * 1.25; arm(wb, 0, 1, bx - 64, by - 46); arm(wb, 1, 1, bx + 64, by - 46); pop(E.box, bx, by, 1.1); mul(E.box, vB);
          wb.lookAt(t > C.watch - 0.3 ? tc[0] : 1080, t > C.watch - 0.3 ? tc[1] : 1200); wb.face('smile', 0, 0);
        } else {
          vis(E.box, 0); vis(E.pad, 0);
          stand(wa, 600, 1560, 1.15, -1, t, vC); stand(wb, 880, 1500, 1.08, -1, t, vC); rest(wa); rest(wb);   // as in s1: plate -> waiter_a -> waiter_b, both turned to the ticket
          wa.lookAt(...tc); wb.lookAt(...tc); const f = t > C.none ? 'worry' : 'flat'; wa.face(f, 1, 0); wb.face(f, 1, 0);
        }
        win(E.th1, 640, 1030, 1, t, C.think - 0.1, tB0 - 0.3); win(E.th2, 580, 1060, 1, t, C.watch - 0.1, tC0 - 0.3);
        setL(E.sl, 'a', head(wa, -20), tc); setL(E.sl, 'b', head(wb, -20), tc); vis(E.sl, vC * seg(t, C.both, C.both + 0.3) * 0.9);
        pop(E.ring, TKX, top, P.s, t, C.none - 0.1); pop(E.whose, 290, 1290, 1, t, C.whose - 0.2);   // left of waiter_a, off the sight lines
      }
    },
  });

  // =========================================================================================== 4 the real times, merge similar notes, pick one small question
  scene('s4', {
    people: { ld: 'lead', wb: 'waiter_b' },
    cues: (T) => ({ real: T('ทีมดูเวลาจริง', 'ดูเวลาจริง'), some: T('อาหารบางจาน'), stuck: T('ค้าง'), merge: T('จึงรวม', 'รวม'), pick: T('แล้วเลือกแก้', 'เลือกแก้'), seen: T('เห็นแล้ว'), who: T('แต่ไม่รู้ว่าใครรับ', 'ไม่รู้ว่าใครรับ'), now: T('คราวนี้'), small: T('คำถามเล็กพอ'), one: T('ลองในมื้อเดียว', 'มื้อเดียว') }),
    body(V) {
      const nw = V ? 300 : 270, nh = V ? 170 : 150, nf = V ? 40 : 36;
      return { svg:
        G('tA', TX('ทีมดูเวลาจริง', V ? 74 : 62)) + G('tB', TX('รวมเรื่องที่คล้ายกัน', V ? 72 : 62)) + G('tC', TX(TSP('c1', 'คำถามเล็ก ') + TSP('c2', 'ลองได้ในมื้อเดียว', GREEN), V ? 64 : 62)) +
        G('sheet', sheetSVG(V ? 900 : 840, V ? 640 : 600, V ? 62 : 60)) + G('stk', TAG('ค้างที่จุดส่ง', V ? 48 : 42, FILO)) + PS('ld', 'lead') +
        G('n0', NOTE(['จานรอ', 'ที่จุดส่ง'], FILO, nw, nh, nf)) + G('n1', NOTE(['นึกว่า', 'เพื่อนรับ'], YEL, nw, nh, nf)) + G('n2', NOTE(['ไม่รู้', 'ใครรับ'], FILB, nw, nh, nf)) + G('n3', NOTE(['บัตรเห็น', 'ง่ายขึ้น'], FILG, nw, nh, nf)) +
        G('mg', NOTE(['เห็นแล้ว', 'แต่ไม่รู้ใครรับ'], '#fff', V ? 620 : 520, V ? 260 : 220, V ? 64 : 54)) + G('mring', RC(V ? 680 : 576, V ? 320 : 276, 'none', RED, 9, 30)) +
        G('one', PILL('เลือกแก้เรื่องเดียว', V ? 46 : 40, RED, '#fff')) + PS('wb', 'waiter_b') };
    },
    render(t, E, C, V, S) {
      const { ld, wb } = S.p, tB0 = C.merge - 0.35, tC0 = C.now - 0.2, TP = V ? [540, 310] : [960, 100];
      win(E.tA, TP[0], TP[1], 1, t, C.real - 0.2, tB0 - 0.3); win(E.tB, TP[0], TP[1], 1, t, tB0, tC0 - 0.3); win(E.tC, TP[0], TP[1], 1, t, tC0); fadeIn(E.tC, '.c1', t, C.small - 0.2); fadeIn(E.tC, '.c2', t, C.one - 0.2);
      const SH = V ? [540, 750] : [520, 600], shH = V ? 640 : 600, lb = (V ? 62 : 60) * 3.05, rowY = SH[1] - shH / 2 + lb + 2.5 * ((shH - lb - 20) / 4);
      const vSh = V ? 1 - seg(t, tB0 - 0.3, tB0) : 1 - 0.5 * seg(t, tB0, tB0 + 0.3);
      pop(E.sheet, SH[0], SH[1], 1, t, C.real - 0.1); mul(E.sheet, vSh); vis(q(E.sheet, '.hl'), seg(t, C.stuck - 0.3, C.stuck));
      pop(E.stk, V ? 540 : SH[0], V ? SH[1] + shH / 2 + 60 : rowY + 160, 1, t, C.stuck - 0.1); mul(E.stk, vSh);
      // the lead points at the stuck row
      const LD = V ? [850, 1640, 1.2, -1] : [1030, 1010, 1.15, -1];
      stand(ld, LD[0], LD[1], LD[2], LD[3], t, seg(t, C.real - 0.3, C.real) * (V ? vSh : 1));
      const pu = sg(t, C.some - 0.3, C.some + 0.1) * (1 - sg(t, tB0, tB0 + 0.4)); arm(ld, 1, pu, SH[0] + (V ? 260 : 330), rowY + (V ? 40 : 0)); ld.rest(0, 0);
      ld.lookAt(t < tB0 ? SH[0] + 200 : (V ? 540 : 1450), t < tB0 ? rowY : 560); ld.face('flat', 0, 0);
      // the notes come together; the similar ones merge into one question
      const NC = V ? [540, 820] : [1390, 560], sp = V ? [[-250, -170], [250, -170], [-250, 150], [250, 150]] : [[-170, -150], [170, -150], [0, 120], [-110, 300]];
      const mv = sg(t, C.merge + 0.45, C.merge + 1.35), vN = V ? seg(t, tB0, tB0 + 0.3) : seg(t, C.some, C.some + 0.3);
      [0, 1, 2, 3].forEach((i) => { const st = sp[i], k = i < 3 ? mv : 0, x = NC[0] + lerp(st[0], (i - 1) * 16, k), y = NC[1] + lerp(st[1], (i - 1) * 12, k);
        const ix = i === 3 ? NC[0] + st[0] : x, iy = i === 3 ? NC[1] + (V ? lerp(st[1], 330, mv) : st[1]) : y;
        pop(E['n' + i], ix, iy, i === 3 ? (V ? lerp(1, 0.75, mv) : 0.8) : 1, t, (V ? tB0 : C.some) + i * 0.12, (i % 2 ? 3 : -3) * (1 - k)); mul(E['n' + i], vN * (i < 3 ? 1 - seg(t, C.seen - 0.3, C.seen) : 1 - 0.5 * mv));
      });
      pop(E.mg, NC[0], NC[1], 1, t, C.seen - 0.25); pop(E.mring, NC[0], NC[1], 1, t, C.pick + 0.15);
      vis(E.mring, +E.mring.style.opacity * (C.seen - 0.25 < t ? 1 : 0)); if (t < C.seen) vis(E.mring, 0);
      pop(E.one, NC[0], NC[1] - (V ? 220 : 190), 1, t, C.seen + 0.2); mul(E.one, 1 - seg(t, tC0 - 0.3, tC0));
      // waiter_b moves the notes together
      const back = sg(t, C.merge + 1.5, C.seen - 0.2), WB = V ? [250, 1560, 1.2, 1] : [lerp(1680, 1800, back), 1010, 1.15, -1];
      stand(wb, WB[0], WB[1], WB[2], WB[3], t, vN); if (!V) wb.walk(t * 9, back > 0 && back < 1 ? 1 : 0);
      const hn = [NC[0] + 140, NC[1] + 80], hu = V ? 0 : sg(t, C.merge, C.merge + 0.45) * (1 - sg(t, C.merge + 1.4, C.merge + 1.8));
      arm(wb, V ? 1 : 1, hu, hn[0], hn[1]); wb.rest(0, 0); wb.lookAt(NC[0], NC[1]); wb.face(t > C.seen ? 'smile' : 'flat', 0, 0);
    },
  });

  // =========================================================================================== 5 the plan for tomorrow: whoever takes the dish flips the ticket first; record both times; meet after lunch
  scene('s5', {
    people: { wa: 'waiter_a', wb: 'waiter_b', ld: 'lead', cu: 'customer_a' },
    cues: (T) => ({ tom: T('พรุ่งนี้'), whoserve: T('ใครรับไปเสิร์ฟ'), flip: T('คนนั้นพลิกบัตร', 'พลิกบัตร'), keep: T('คงรางเดิม'), one: T('เปลี่ยนอย่างเดียว'), note: T('จดเวลาอาหารพร้อม', 'จดเวลา'), hand: T('กับถึงมือ', 'ถึงมือ'), same: T('เหมือนเดิม'), lunch: T('หลังมื้อเที่ยง'), back: T('ค่อยกลับมาดู', 'กลับมาดู'), shorter: T('รอสั้นลงจริงไหม', 'สั้นลงจริงไหม') }),
    body(V) {
      return { svg:
        (V ? G('tA', TX('พรุ่งนี้ลอง', 70)) + G('tA2', TX('ใครรับ คนนั้นพลิกบัตร', 64, RED)) : G('tA', TX(TSP('a1', 'พรุ่งนี้ลอง: ') + TSP('a2', 'ใครรับ คนนั้นพลิกบัตร', RED), 60))) +
        G('tB', TX('คงรางเดิม เปลี่ยนอย่างเดียว', V ? 64 : 60)) + G('tC', TX('จดเวลา: อาหารพร้อม → ถึงมือ', V ? 58 : 60)) +
        G('pass', passSVG(V ? 640 : 760, 'จุดส่งอาหาร', V ? -150 : -200)) + (V ? G('tk', TKSVG()) + PS('wa', 'waiter_a') : '') + G('pass2', RC(640, 30, '#C9A27A', INK, 6, 8, 0, 15)) +
        G('plate', R.plate('pp')) + (V ? '' : G('tk', TKSVG())) + G('call', TAG('รับแล้ว · ก', V ? 66 : 54, YEL)) + G('cl', '<path d="M0 0 L0 0" stroke="' + INK + '" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round"/>') +
        (V ? '' : PS('wa', 'waiter_a')) + PS('wb', 'waiter_b') + G('box', R.box(110, 80, '#D9A86C')) + PS('cu', 'customer_a') + PS('ld', 'lead') + G('pad', padSVG()) + G('pen', R.pen('px')) +
        G('apt', RC(V ? 820 : 760, V ? 300 : 250, '#fff', INK, 7, 26) + RC(V ? 300 : 260, V ? 70 : 62, BLUE, INK, 0, 35, 0, -(V ? 150 : 125)) + TX('นัดดูผล', V ? 44 : 38, '#fff', 'middle', 0, -(V ? 150 : 125)) +
          TX('หลังมื้อเที่ยง', V ? 84 : 72, INK, 'middle', 0, V ? 6 : 4)) + G('q', TX('รอที่จุดส่งสั้นลงจริงไหม?', V ? 58 : 54, RED)) };
    },
    render(t, E, C, V, S) {
      const { wa, wb, ld, cu } = S.p;
      const F0 = C.flip + 0.35, F1 = F0 + 0.55, A0 = F1 + 0.15, LA = A0 + 0.35, LB = LA + 0.4, tC0 = C.note - 0.3, tD0 = C.lunch - 0.3;
      if (V) { win(E.tA, 540, 300, 1, t, C.tom - 0.2, C.keep - 0.5); win(E.tA2, 540, 392, 1, t, C.whoserve, C.keep - 0.5); }
      else { win(E.tA, 960, 100, 1, t, C.tom - 0.2, C.keep - 0.5); fadeIn(E.tA, '.a1', t, C.tom - 0.2); fadeIn(E.tA, '.a2', t, C.whoserve); }
      win(E.tB, V ? 540 : 960, V ? 330 : 100, 1, t, C.keep - 0.2, tC0 - 0.3); win(E.tC, V ? 540 : 960, V ? 330 : 100, 1, t, tC0, tD0 - 0.3);
      const fl = sg(t, F0, F1);
      if (!V) {
        // 16:9  left = the pass where the flip happens; right = the hand-over and the two times
        const P = { x: 620, y: 760, s: 1 }, top = P.y + TKTOP, TKX = 540, PX = 920, WX = 720;
        pl(E.pass, P.x, P.y, 1); vis(E.pass, 1); vis(E.pass2, 0);
        pop(E.tk, TKX, top, 1, t, 0.05); flipTK(E.tk, fl);
        // waiter_a: right hand pinches the ticket at its bottom centre and turns it, then the left hand lifts the plate
        const ax = wa.move(t, [[0, WX], [LB + 0.1, WX], [LB + 1.3, 1180]], 1010, -1, { s: 1.15 }).x; wa.show(seg(t, 0, 0.3)); wa.blink(t);
        if (t > LB + 0.1) wa.place(ax, 1010 - Math.abs(Math.sin(t * 13)) * (t < LB + 1.3 ? 9 : 0), { s: 1.15, flip: 1 });
        const pinch = [TKX, top + 168], uF = sg(t, F0 - 0.5, F0 - 0.05) * (1 - sg(t, F1 + 0.15, F1 + 0.5));
        arm(wa, 1, uF, pinch[0], pinch[1]);
        const uP = sg(t, A0, LA), lift = sg(t, LA, LB);
        let hp;
        if (t < LB + 0.1) hp = arm(wa, 0, uP, PX - 36, P.y - 14 - 60 * lift);
        else { const give = sg(t, C.hand - 0.6, C.hand - 0.2); hp = wa.reachW(0, lerp(ax + 80, 1290, give), lerp(820, 790, give), -1); }
        const handed = t > C.hand - 0.1;
        // customer_a takes the plate hand to hand
        stand(cu, 1450, 1010, 1.1, -1, t, seg(t, LB + 0.3, LB + 0.7)); const hc = arm(cu, 1, sg(t, C.hand - 0.7, C.hand - 0.25), 1340, 790); cu.rest(0, 0);
        if (handed) { wa.rest(0, 0); pop(E.plate, hc[0] - 40, hc[1] - 14, 1.5); } else pop(E.plate, t < LA ? PX : hp[0] + 36, t < LA ? P.y - 12 : hp[1] - 14, 1.5, t, 0.05);
        if (t > LB + 0.1 && handed) wa.rest(0, 0);
        cu.lookAt(1290, 780); cu.face(handed ? 'grin' : 'smile', 0, 0);
        wa.lookAt(t < A0 ? TKX : (t < LB + 0.1 ? PX : 1400), t < A0 ? top + 90 : 700); wa.face('smile', 0, 0);
        // the status is readable: a callout repeats the back of the ticket
        pop(E.call, TKX, top - 110, 1, t, F1); mul(E.call, 1 - seg(t, tD0 - 0.3, tD0)); q(E.cl, 'path').setAttribute('d', 'M' + (TKX - 100) + ' ' + (top + 90) + ' L' + 350 + ' ' + (top + 90)); vis(E.cl, 0);
        // waiter_b sees the status and turns to another job (left)
        const sw = t > F1 + 0.5; stand(wb, 160, 1010, 1.15, sw ? -1 : 1, t, seg(t, 0, 0.3)); const bu = sg(t, F1 + 0.6, F1 + 1.0);
        if (bu > 0) { const bx = 160 - 40, by = 1010 - 150 * 1.15; arm(wb, 0, bu, bx + 58, by - 40); arm(wb, 1, bu, bx - 58, by - 40); pop(E.box, bx, by, 1, t, F1 + 0.6); } else { rest(wb); vis(E.box, 0); }
        wb.lookAt(sw ? 0 : TKX, sw ? 800 : top + 90); wb.face(t > F1 ? 'smile' : 'flat', 0, 0);
        mul(E.call, 1 - 0.0); if (t < F1) vis(E.call, 0);
        // the lead writes the two times (marks, no numbers)
        stand(ld, 1810, 900, 0.95, -1, t, seg(t, tC0, tC0 + 0.3)); arm(ld, 0, 1, 1745, 800); const hpen = arm(ld, 1, 1, lerp(1640, 1700, sg(t, C.note, C.hand)) + Math.sin(t * 16) * 6, 790);
        pop(E.pad, 1680, 770, 0.8, t, tC0); pop(E.pen, hpen[0], hpen[1], 1, t, tC0);
        vis(q(E.pad, '.m0'), seg(t, C.note + 0.2, C.note + 0.5)); vis(q(E.pad, '.m1'), seg(t, C.hand + 0.1, C.hand + 0.4));
        ld.lookAt(1670, 760); ld.face('flat', 0, 0);
        // after lunch: meet and look at the result (an appointment, not a result)
        pop(E.apt, 1150, 260, 1, t, tD0); pop(E.q, 1150, 440, 1, t, C.shorter - 0.2);
      } else {
        // 9:16  A: the flip close up (the waiter at the pass, the other waiter in front); B: lift and leave; C: hand-over and two times; D: the appointment
        const vA = 1 - seg(t, tC0 - 0.3, tC0), vC = seg(t, tC0, tC0 + 0.3);
        const P = { x: 540, y: 1100, s: 1.2 }, top = P.y + TKTOP * P.s, TKX = 370, PX = 780;
        pl(E.pass, P.x, P.y, P.s); vis(E.pass, vA); pl(E.pass2, P.x, P.y, P.s); vis(E.pass2, vA);
        pop(E.tk, TKX, top, P.s, t, 0.05); flipTK(E.tk, fl); mul(E.tk, vA);
        const WX = 565, WY = 1300, WS = 1.2;
        if (t < tC0) {
          stand(wa, WX, WY, WS, -1, t, seg(t, 0, 0.3) * vA);
          const pinch = [TKX, top + 168 * P.s], uF = sg(t, F0 - 0.5, F0 - 0.05) * (1 - sg(t, F1 + 0.15, F1 + 0.5));
          arm(wa, 1, uF, pinch[0], pinch[1]);
          const hp = arm(wa, 0, sg(t, A0, LA), PX - 40, P.y - 16 - 90 * sg(t, LA, LB));
          pop(E.plate, t < LA ? PX : hp[0] + 40, t < LA ? P.y - 14 : hp[1] - 16, 1.7, t, 0.05); mul(E.plate, vA);
          wa.lookAt(t < A0 ? TKX : PX, t < A0 ? top + 100 : P.y - 60); wa.face('smile', 0, 0);
        } else {
          // C: the hand-over in the open; customer_a receives with her own hand
          stand(wa, 440, 1560, 1.2, 1, t, vC); stand(cu, 860, 1560, 1.15, -1, t, vC);
          const give = sg(t, tC0 + 0.1, C.hand - 0.3), hp = wa.reachW(1, lerp(520, 640, give), lerp(1300, 1280, give), 1); wa.rest(0, 0);
          const hc = arm(cu, 1, sg(t, C.hand - 0.8, C.hand - 0.25), 720, 1285); cu.rest(0, 0); const handed = t > C.hand - 0.15;
          pop(E.plate, handed ? hc[0] - 44 : hp[0] + 44, handed ? hc[1] - 16 : hp[1] - 16, 1.5); mul(E.plate, vC);
          wa.lookAt(860, 1200); cu.lookAt(560, 1200); wa.face('smile', 0, 0); cu.face(handed ? 'grin' : 'smile', 0, 0);
        }
        pop(E.call, 590, 700, 1, t, F1); mul(E.call, vA); if (t < F1) vis(E.call, 0);
        q(E.cl, 'path').setAttribute('d', 'M' + TKX + ' ' + (top - 6) + ' L' + 520 + ' 760'); vis(E.cl, +E.call.style.opacity);
        // waiter_b in front: reads the status, then turns to the boxes
        const sw = t > F1 + 0.5; stand(wb, 200, 1700, 1.25, sw ? -1 : 1, t, seg(t, 0, 0.3) * vA);
        const bu = sg(t, F1 + 0.6, F1 + 1.0); if (bu > 0) { const bx = 220, by = 1700 - 150 * 1.25; arm(wb, 0, bu, bx + 64, by - 44); arm(wb, 1, bu, bx - 64, by - 44); pop(E.box, bx, by, 1.1, t, F1 + 0.6); mul(E.box, vA); } else { rest(wb); vis(E.box, 0); }
        wb.lookAt(sw ? 0 : TKX, sw ? 1300 : top + 100); wb.face(t > F1 ? 'smile' : 'flat', 0, 0);
        // the lead, further back, writes the two times
        const vL = vC * (1 - seg(t, tD0 - 0.3, tD0)); stand(ld, 200, 1110, 0.9, 1, t, vL); arm(ld, 0, 1, 300, 960); const hpen = arm(ld, 1, 1, 335 + Math.sin(t * 16) * 6, 900 + 40 * sg(t, C.note, C.hand));
        pop(E.pad, 470, 800, 1.5, t, tC0); mul(E.pad, vL); pop(E.pen, hpen[0], hpen[1], 1.2, t, tC0); mul(E.pen, vL);
        vis(q(E.pad, '.m0'), seg(t, C.note + 0.2, C.note + 0.5)); vis(q(E.pad, '.m1'), seg(t, C.hand + 0.1, C.hand + 0.4));
        ld.lookAt(420, 820); ld.face('flat', 0, 0);
        pop(E.apt, 540, 620, 1, t, tD0); pop(E.q, 540, 860, 1, t, C.shorter - 0.2);
        if (t > tD0) { mul(E.pad, 1 - 0.0); }
      }
    },
  });

  // =========================================================================================== 6 the name, the three steps, then the office asks for 20 sets (seam to EP24)
  scene('s6', {
    people: { ow: 'owner', ch: 'chef' },
    cues: (T) => ({ retro: T('retrospective', 'เรโทรสเปกทีฟ'), tell: T('เล่าเหตุการณ์'), change: T('เลือกสิ่งที่จะเปลี่ยน'), date: T('แล้วนัดดูผล', 'นัดดูผล'), sudden: T('ทันใดนั้น'), office: T('ลูกค้าออฟฟิศถาม', 'ออฟฟิศ'), fri: T('ศุกร์หน้า'), twenty: T('ยี่สิบชุด', '20ชุด', 'ยี่สิบ'), ok: T('ไหวไหม'), yes: T('ตอบรับแล้ว'), who: T('จะกระทบใครบ้าง', 'กระทบใครบ้าง'), name: T('เข็มทิศ') }),
    body(V) {
      const sw = V ? 760 : 470, sh = V ? 130 : 120, fs = V ? 56 : 48;
      return { svg:
        G('ttl', TX('Retrospective', V ? 104 : 112)) + [0, 1, 2].map((i) => G('st' + i, STEPSVG(i, sw, sh, fs))).join('') + G('ar0', ARR(V ? 0 : -30, V ? -24 : 0, V ? 0 : 30, V ? 24 : 0, INK, 9)) + G('ar1', ARR(V ? 0 : -30, V ? -24 : 0, V ? 0 : 30, V ? 24 : 0, INK, 9)) +
        PS('ch', 'chef') + G('pass', passSVG(440, '', 0)) + G('plate', R.plate('pp')) + G('tk', TKSVG()) +
        PS('ow', 'owner') + G('bko', bookSVG(true)) + G('bkc', bookSVG(false)) + G('ph', '<g transform="scale(1.5)">' + R.phone('phx', FILB) + '</g><rect x="-30" y="-50" width="60" height="16" rx="6" fill="' + RED + '"/>') +
        G('ring', '<circle r="80" fill="none" stroke="' + YEL + '" stroke-width="10"/><circle r="112" fill="none" stroke="' + YEL + '" stroke-width="7" opacity=".6"/>') + G('msg', MSG(V)),
        html: veilHTML + KIT.nextCard(V, 'cl-next', 'Second-order Thinking', 'ตอบรับแล้ว กระทบใคร?') + KIT.siteBlock(V, 'Agile') };
    },
    render(t, E, C, V, S) {
      const { ow, ch } = S.p, tB0 = C.sudden - 0.2, tE = C.yes - 0.35, fA = 1 - seg(t, tB0 - 0.3, tB0);
      const closed = t > C.date + 0.7;
      if (!V) {
        pop(E.ttl, 960, 140, 1, t, C.retro - 0.1); mul(E.ttl, fA);
        [C.tell, C.change, C.date].forEach((a, i) => { pop(E['st' + i], 400 + i * 560, 380, 1, t, a - 0.15); mul(E['st' + i], fA); });
        pop(E.ar0, 680, 380, 1, t, C.change - 0.3); mul(E.ar0, fA); pop(E.ar1, 1240, 380, 1, t, C.date - 0.3); mul(E.ar1, fA);
        // A: the owner holds the notebook with the three steps, closes it; B: the phone at chest height, the message large
        const ox = lerp(960, 640, sg(t, tB0, tB0 + 0.6));
        stand(ow, ox, 1010, 1.15, 1, t, seg(t, 0, 0.3));
        const hb = [ox + 10, 760], u = sg(t, 0.1, 0.5) * (1 - sg(t, tB0 - 0.4, tB0));
        arm(ow, 0, u, hb[0] - 110, hb[1] + 20); arm(ow, 1, u, hb[0] + 110, hb[1] + 20);
        if (t < tB0) { pop(E.bko, hb[0], hb[1], 1, t, 0.3); vis(E.bko, closed ? 0 : fA); pop(E.bkc, hb[0], hb[1], 1); vis(E.bkc, closed ? fA : 0); vis(E.ph, 0); }
        else { vis(E.bko, 0); vis(E.bkc, 0);
          const up = sg(t, C.sudden, C.sudden + 0.45), hp = arm(ow, 1, up, ox + 70, 760); ow.rest(0, 0); pop(E.ph, hp[0], hp[1] - 40, 1, t, C.sudden + 0.05, 8); }
        pop(E.ring, ox + 70, 720, 1, t, C.sudden); mul(E.ring, 1 - seg(t, C.office, C.office + 0.4));
        pop(E.msg, 1120, 420, 1, t, C.fri - 0.4);
        ow.lookAt(t < tB0 ? hb[0] : ox + 70, t < tB0 ? hb[1] : 720); ow.face(t < C.sudden ? 'smile' : (t < C.twenty ? 'open' : 'worry'), t > C.twenty ? 1 : 0, 0);
        // the chef at the pass looks at the plate and the ticket
        pl(E.pass, 1660, 860, 0.8); vis(E.pass, seg(t, tB0, tB0 + 0.3)); pop(E.plate, 1760, 850, 1.2, t, tB0 + 0.1); pop(E.tk, 1590, 860 + TKTOP * 0.8, 0.7, t, tB0 + 0.1); flipTK(E.tk, 0);
        stand(ch, 1440, 1010, 1.1, 1, t, seg(t, tB0 + 0.2, tB0 + 0.5)); rest(ch); ch.lookAt(t < C.twenty ? 1760 : 1590, t < C.twenty ? 840 : 720); ch.face(t > C.twenty ? 'worry' : 'flat', t > C.twenty ? 1 : 0, 0);
      } else {
        pop(E.ttl, 540, 330, 1, t, C.retro - 0.1); mul(E.ttl, fA);
        [C.tell, C.change, C.date].forEach((a, i) => { pop(E['st' + i], 540, 520 + i * 200, 1, t, a - 0.15); mul(E['st' + i], fA); });
        pop(E.ar0, 540, 620, 1, t, C.change - 0.3); mul(E.ar0, fA); pop(E.ar1, 540, 820, 1, t, C.date - 0.3); mul(E.ar1, fA);
        const ox = lerp(540, 380, sg(t, tB0, tB0 + 0.6));
        stand(ow, ox, 1580, 1.25, 1, t, seg(t, 0, 0.3));
        const hb = [ox + 10, 1300], u = sg(t, 0.1, 0.5) * (1 - sg(t, tB0 - 0.4, tB0));
        arm(ow, 0, u, hb[0] - 115, hb[1] + 20); arm(ow, 1, u, hb[0] + 115, hb[1] + 20);
        if (t < tB0) { pop(E.bko, hb[0], hb[1], 1.1, t, 0.3); vis(E.bko, closed ? 0 : fA); pop(E.bkc, hb[0], hb[1], 1.1); vis(E.bkc, closed ? fA : 0); vis(E.ph, 0); }
        else { vis(E.bko, 0); vis(E.bkc, 0);
          const up = sg(t, C.sudden, C.sudden + 0.45), hp = arm(ow, 1, up, ox + 80, 1300); ow.rest(0, 0); pop(E.ph, hp[0], hp[1] - 44, 1.1, t, C.sudden + 0.05, 8); }
        pop(E.ring, ox + 80, 1255, 1, t, C.sudden); mul(E.ring, 1 - seg(t, C.office, C.office + 0.4));
        pop(E.msg, 540, 720, 1, t, C.fri - 0.4);
        ow.lookAt(t < tB0 ? hb[0] : ox + 80, t < tB0 ? hb[1] : 1250); ow.face(t < C.sudden ? 'smile' : (t < C.twenty ? 'open' : 'worry'), t > C.twenty ? 1 : 0, 0);
        const vK = seg(t, C.fri - 0.2, C.fri + 0.2), PS6 = { x: 870, y: 1330, s: 0.9 };
        pl(E.pass, PS6.x, PS6.y, PS6.s); vis(E.pass, vK); pop(E.plate, 960, PS6.y - 10, 1.2, t, C.fri - 0.1); mul(E.plate, vK / Math.max(0.001, vK) * (vK > 0 ? 1 : 0)); vis(E.plate, Math.min(+E.plate.style.opacity, vK));
        pop(E.tk, 790, PS6.y + TKTOP * PS6.s, 0.75, t, C.fri - 0.1); vis(E.tk, Math.min(+E.tk.style.opacity, vK)); flipTK(E.tk, 0);
        stand(ch, 620, 1500, 1.0, 1, t, vK); rest(ch); ch.lookAt(t < C.twenty ? 960 : 790, t < C.twenty ? PS6.y - 10 : PS6.y - 150); ch.face(t > C.twenty ? 'worry' : 'flat', t > C.twenty ? 1 : 0, 0);
      }
      fadeIn(E.msg, '.m1', t, C.fri - 0.15); fadeIn(E.msg, '.m2', t, C.twenty - 0.15); fadeIn(E.msg, '.m3', t, C.ok - 0.15);
      // end: veil, next episode, site block
      S.host.querySelector('.endc').style.opacity = seg(t, tE, tE + 0.4).toFixed(2);
      S.host.querySelector('svg.w').style.opacity = (1 - seg(t, tE, tE + 0.4)).toFixed(2);   // the whole scene (people, phone, pass, bubble) leaves together under the veil: no object without its hand, no ghosts behind the end card
      KIT.endRender(S.host, t, V, C.yes, C.name - 0.9, C.name);
    },
  });

  R.mount();
})();
