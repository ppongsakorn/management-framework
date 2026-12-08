/* Cost of Delay, episode 22 — LAYOUT-FOCUS v1 (same voice and script as review-character-v1; only the picture is redesigned, after the EP12 OKR / EP23 layout-focus).
   Plain warm ground, no shop room. Objects only: people, plates, tickets, the lunch calendar, a phone, the rail.
   16:9  the two options side by side, the action on one side and the calculation on the other.
   9:16  one action or one calculation step in the middle at a time; the earlier step stays as one small row.
   Option 1 "ย้ายบัตร" = circle mark + solid border; option 2 "ปรับนัด" = triangle mark + dashed border (never colour alone).
   Numbers: 6 and 4 are AVERAGE orders per meal of two different groups from the 2 extra meals (never meal 1 = 6, meal 2 = 4).
   6x2=12, 12x5=60 and 4x2=8, 8x5=40 are ESTIMATES of total waiting minutes over 5 meals (never one person, never 60+40).
   The end (s6) is the start picture of EP23: chef -> waiter_a -> waiter_b, the plate on the pass, nobody takes it. */
(() => {
  const R = window.R90, CF = window.CF, K = CF.K, { seg, lerp, eio } = K, INK = R.INK, KIT = window.KIT;
  const RED = '#E5402F', GREEN = '#2B7A4B', GREY = '#8A8F99', MUTE = '#5A6270', BLUE = '#245FA6', ORANGE = '#C7791A', PAPER = '#FFF4E3';
  const FILG = '#BFE5CC', FILO = '#F8D9A8', YEL = '#FFE680', FILB = '#BFD6F2';
  const sg = (t, a, b) => eio(seg(t, a, b));
  const q = (h, s) => h.querySelector(s);
  const DASH = ' stroke-dasharray="16 10"';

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
  /** place without the pop (for things that slide), with an opacity */
  const at = (el, x, y, s, v, r) => { pl(el, x, y, s, r); vis(el, v); };
  const fadeIn = (E, cls, t, a) => q(E, cls).setAttribute('fill-opacity', seg(t, a, a + 0.3).toFixed(3));
  const PS = (k, c) => R.personSVG(k, R.CAST[c]);
  const stand = (p, x, y, s, flip, t, v) => { p.place(x, y, { s, flip, bob: R.bob(t, p.seed) }); p.walk(0, 0); p.show(v === undefined ? 1 : v); p.blink(t); return p; };
  /** move hand i from its rest pose toward a world point by u (0..1); returns the world position of the hand */
  const arm = (p, i, u, wx, wy, bend) => { const r = p.toW(i ? 55 : -55, -112); return p.reachW(i, lerp(r[0], wx, u), lerp(r[1], wy, u), bend === undefined ? (i ? 1 : -1) : bend); };
  const rest = (p) => { p.rest(0, 0); p.rest(1, 0); };
  const head = (p, dx) => p.toW(dx || 0, -318);
  const LN = (cls, col) => '<path class="' + cls + '" d="M0 0" fill="none" stroke="' + (col || BLUE) + '" stroke-width="7" stroke-dasharray="2 18" stroke-linecap="round"/>';
  const setL = (el, cls, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, s = [a[0] + dx / d * 70, a[1] + dy / d * 70], e = [b[0] - dx / d * 40, b[1] - dy / d * 40];
    q(el, '.' + cls).setAttribute('d', 'M' + s[0].toFixed(0) + ' ' + s[1].toFixed(0) + ' L' + e[0].toFixed(0) + ' ' + e[1].toFixed(0)); };
  const W5 = (s, fs) => Math.round([...s].filter((c) => !/[ัิ-ฺ็-๎]/.test(c)).length * fs * 0.56 + fs * 1.5);
  const PILL = (s, fs, bg, fg, ex) => { const w = W5(s, fs), h = Math.round(fs * 1.75); return RC(w, h, bg || INK, INK, ex ? 5 : 0, h / 2, 0, 0, ex || '') + TX(s, fs, fg || '#fff'); };
  const TAG = (s, fs, bg, stroke, ex) => { const w = W5(s, fs), h = Math.round(fs * 1.8); return RC(w, h, bg || YEL, stroke || INK, 5, 14, 0, 0, ex || '') + TX(s, fs, INK); };
  /** the "estimate" label: orange, dashed border */
  const EST = (s, fs) => TAG(s || 'คาดการณ์', fs, FILO, ORANGE, ' stroke-dasharray="12 8"');
  /** the option marks: 1 = circle, 2 = triangle */
  const MK = (k, r) => k === 1 ? '<circle r="' + r + '" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="4"/>'
    : '<path d="M0 ' + (-r * 1.15).toFixed(1) + ' L' + (r * 1.12).toFixed(1) + ' ' + (r * 0.85).toFixed(1) + ' L' + (-r * 1.12).toFixed(1) + ' ' + (r * 0.85).toFixed(1) + ' Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
  /** an option card with mark + one or two lines; solid border (1) or dashed border (2) */
  const OPT = (k, lines, w, h, fs, fill) => RC(w, h, fill || '#fff', INK, 7, 24, 0, 0, k === 2 ? DASH : '') + '<g transform="translate(' + (-w / 2 + fs * 1.05) + ' 0)">' + MK(k, fs * 0.42) + '</g>' +
    lines.map((l, i) => TX(l, fs, INK, 'middle', fs * 0.75, (i - (lines.length - 1) / 2) * fs * 1.2)).join('');
  /** an order ticket of group k (centre origin), with a hidden ".bd" badge below: a small clock with the 2-minute wedge */
  const CLK = (r, min) => { const a = (min || 0) / 60 * 2 * Math.PI, rr = r * 0.86, x = Math.sin(a) * rr, y = -Math.cos(a) * rr;
    return '<circle r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="' + Math.max(3, r * 0.09).toFixed(1) + '"/>' +
      (min ? '<path d="M0 0 L0 ' + (-rr).toFixed(1) + ' A' + rr.toFixed(1) + ' ' + rr.toFixed(1) + ' 0 0 1 ' + x.toFixed(1) + ' ' + y.toFixed(1) + ' Z" fill="' + RED + '"/>' : '') +
      [0, 1, 2, 3].map((i) => '<rect x="' + (-r * 0.05).toFixed(1) + '" y="' + (-r * 0.92).toFixed(1) + '" width="' + (r * 0.1).toFixed(1) + '" height="' + (r * 0.2).toFixed(1) + '" fill="' + INK + '" transform="rotate(' + i * 90 + ')"/>').join('') +
      '<line class="hm" x1="0" y1="0" x2="0" y2="' + (-r * 0.66).toFixed(1) + '" stroke="' + INK + '" stroke-width="' + Math.max(3, r * 0.08).toFixed(1) + '" stroke-linecap="round"/><circle r="' + Math.max(3, r * 0.09).toFixed(1) + '" fill="' + INK + '"/>'; };
  const ORD = (k, w, h, cr) => RC(w, h, k === 1 ? PAPER : '#fff', INK, 5, 8, 0, 0, k === 2 ? ' stroke-dasharray="12 8"' : '') + '<g transform="translate(0 ' + (-h * 0.2).toFixed(1) + ')">' + MK(k, w * 0.17) + '</g>' +
    '<rect x="' + (-w * 0.3) + '" y="' + (h * 0.1) + '" width="' + (w * 0.6) + '" height="' + Math.max(6, h * 0.06) + '" rx="3" fill="#B9AFA2"/><rect x="' + (-w * 0.3) + '" y="' + (h * 0.26) + '" width="' + (w * 0.4) + '" height="' + Math.max(6, h * 0.06) + '" rx="3" fill="#B9AFA2"/>' +
    (cr ? '<g class="bd" style="opacity:0" transform="translate(' + (w * 0.42) + ' ' + (h * 0.42) + ')">' + CLK(cr, 2) + '</g>' : '');
  /** the lunch calendar: 5 slots in a row (or a column when vert); hidden parts per slot: .n<i> number, .v<i> value, .x<i> "waiting" hatch */
  const CAL = (w, h, fs, val, vert, lbl) => { let s = ''; const n = 5;
    for (let i = 0; i < n; i++) {
      const x = vert ? 0 : -w / 2 + w / n * (i + 0.5), y = vert ? -h / 2 + h / n * (i + 0.5) : 0, sw = vert ? w : w / n - 14, sh = vert ? h / n - 14 : h;
      s += RC(sw, sh, '#fff', INK, 5, 14, x, y);
      s += '<g class="x' + i + '" style="opacity:0">' + RC(sw - 12, sh - 12, '#E4DED3', 'none', 0, 10, x, y) + TX('รอ', fs * 0.7, MUTE, 'middle', vert ? x + sw * 0.28 : x, vert ? y : y + sh * 0.16, 700) + '</g>';
      s += '<g class="n' + i + '" style="opacity:0">' + TX((lbl || 'มื้อ ') + (i + 1), fs * 0.6, MUTE, vert ? 'start' : 'middle', vert ? x - sw / 2 + 24 : x, vert ? y : y - sh / 2 + fs * 0.5, 600) + '</g>';
      if (val) s += '<g class="v' + i + '" style="opacity:0">' + TX(val, fs, INK, 'middle', x, y + (vert ? 0 : sh * 0.1)) + '</g>';
    }
    return s; };
  const calSet = (el, i, part, v) => vis(q(el, '.' + part + i), v);
  /** a long arm with a hand, origin = palm; the sleeve goes "down" in local space, rotate to aim it */
  const HAND = (sl, sk) => '<rect x="-46" y="36" width="92" height="980" rx="30" fill="' + sl + '" stroke="' + INK + '" stroke-width="6"/><rect x="-52" y="34" width="104" height="36" rx="12" fill="' + sl + '" stroke="' + INK + '" stroke-width="6"/>' +
    '<path d="M-40 30 Q-50 -40 -18 -52 Q18 -62 38 -38 Q52 -12 40 30 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/><path d="M-40 4 Q-70 -6 -66 -30 Q-62 -44 -44 -32" fill="' + sk + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
  const SK = (c) => R.CAST[c].skin, SL = (c) => R.CAST[c].shirt;
  /** the pass: wall shelf with the ticket rail above it; origin = shelf top centre; the rail clip line is at y -254 (same as EP23) */
  const passSVG = (w, lbl, lx) => '<rect x="' + (-w / 2 + 22) + '" y="-262" width="10" height="262" fill="#9AA0AA"/><rect x="' + (w / 2 - 32) + '" y="-262" width="10" height="262" fill="#9AA0AA"/>' +
    '<rect x="' + (-w / 2 + 8) + '" y="-270" width="' + (w - 16) + '" height="16" rx="8" fill="' + MUTE + '" stroke="' + INK + '" stroke-width="4"/>' +
    RC(w, 30, '#C9A27A', INK, 6, 8, 0, 15) + '<path d="M' + (-w / 2 + 40) + ' 30 l0 34 l40 -34 Z M' + (w / 2 - 40) + ' 30 l0 34 l-40 -34 Z" fill="#B48A5E" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
    (lbl ? TX(lbl, 34, MUTE, 'middle', lx || 0, 64, 600) : '');
  const TKTOP = -254;
  /** the main ticket (same as EP23: plate + "โต๊ะ 4"), origin at the top centre (clip), 200 x 180 */
  const TKSVG = () => '<rect x="-100" y="0" width="200" height="180" rx="10" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="6"/>' +
    '<g transform="translate(0 64) scale(1.25)">' + R.plate('tpl') + '</g>' + TX('โต๊ะ 4', 40, INK, 'middle', 0, 128) + '<rect x="-18" y="-12" width="36" height="24" rx="5" fill="' + INK + '"/>';
  /** the new rail on its own (a bar with three clips), origin = centre */
  const RAIL = (w) => '<rect x="' + (-w / 2) + '" y="-11" width="' + w + '" height="22" rx="11" fill="' + MUTE + '" stroke="' + INK + '" stroke-width="5"/>' +
    [-0.3, 0, 0.3].map((f) => '<rect x="' + (w * f - 14) + '" y="8" width="28" height="22" rx="5" fill="' + INK + '"/>').join('');
  const STAMP = '<ellipse cx="0" cy="-96" rx="34" ry="20" fill="#8B5E34" stroke="' + INK + '" stroke-width="5"/><rect x="-13" y="-86" width="26" height="62" fill="#8B5E34" stroke="' + INK + '" stroke-width="5"/>' + RC(120, 34, RED, INK, 5, 8, 0, -12);
  const DUN = (fs) => RC(W5('ด่วน?', fs) + 10, fs * 1.6, 'rgba(255,255,255,.75)', RED, 6, 12, 0, 0, ' stroke-dasharray="14 9"') + TX('ด่วน?', fs, RED);
  /** a stack of record slips */
  const SLIPS = (w, h) => [2, 1, 0].map((i) => '<g transform="translate(' + (i * 14 - 14) + ' ' + (-i * 12 + 12) + ') rotate(' + (i - 1) * 4 + ')">' + RC(w, h, i ? '#fff' : PAPER, INK, 5, 6) + '</g>').join('') +
    '<rect x="' + (-w * 0.3) + '" y="' + (-h * 0.2) + '" width="' + (w * 0.6) + '" height="9" rx="4" fill="#B9AFA2"/><rect x="' + (-w * 0.3) + '" y="' + (h * 0.05) + '" width="' + (w * 0.45) + '" height="9" rx="4" fill="#B9AFA2"/>';
  /** the log of s6: two columns "อาหารพร้อม" and "ถึงมือ"; m0 = a written mark, m1 = the empty line still waiting (no clock times) */
  const LOG = () => RC(390, 340, '#B98B5E', INK, 5, 10) + RC(356, 292, PAPER, INK, 0, 4, 0, 12) + '<rect x="-36" y="-182" width="72" height="26" rx="6" fill="' + INK + '"/>' +
    TX('อาหารพร้อม', 34, INK, 'middle', -90, -96) + TX('ถึงมือ', 36, INK, 'middle', 90, -96) + '<path d="M0 -122 V140" stroke="' + GREY + '" stroke-width="3"/>' +
    '<path class="m0" d="M-118 -20 q 15 -15 30 0 t 30 0 t 30 0" fill="none" stroke="' + BLUE + '" stroke-width="7" stroke-linecap="round" style="opacity:0"/>' +
    '<g class="m1" style="opacity:0"><path d="M32 -10 H120" stroke="' + GREY + '" stroke-width="5" stroke-dasharray="8 10" stroke-linecap="round"/></g>';
  /** the phone with the screen text; sc = phone scale */
  const PHONE = (sc, fs, lines, sub) => '<g transform="scale(' + sc + ')">' + R.phone('phx', '#fff') + '</g>' + RC(40 * sc, 8 * sc, FILB, INK, 3, 4 * sc, 0, -30 * sc) +
    lines.map((l, i) => TX(l, fs, INK, 'middle', 0, (i - 0.5) * fs * 1.2)).join('') + (sub ? TX(sub, Math.max(32, fs * 0.62), MUTE, 'middle', 0, fs * 1.55, 600) : '');
  const veilHTML = '<div class="endc" style="position:absolute;inset:0;background:rgba(243,238,228,.97);opacity:0"></div>';

  // ------------------------------------------------------------------------------------------- the calculation of one option (s3 option 1, s4 option 2), both sizes
  /** groups: est, o0..o(n-1) tickets, lb2 "−2 นาที" label, e1 (n x 2 = per), e1s (small row, 9:16), cal (5 x per), e2 (per x 5 = tot), nt (total over orders and meals), pan (16:9 panel) */
  const formSVG = (V, k, n, per, tot) => {
    const tw = V ? 150 : 84, th = V ? 170 : 100;
    let s = (V ? '' : G('pan', RC(960, 860, '#fff', INK, 6, 30))) + G('est', EST('คาดการณ์', V ? 46 : 46));
    for (let i = 0; i < n; i++) s += G('o' + i, ORD(k, tw, th, V ? 34 : 22));
    s += G('lb2', TX('ใบละ ' + TSP('l1', '−2 นาที', RED), V ? 56 : 52));
    s += V ? G('e1', TX(TSP('p1', n + ' × ') + TSP('p2', '2') + TSP('p3', ' = ') + TSP('p4', per, RED), 130) + TX(TSP('p5', 'นาที/มื้อ'), 64, INK, 'middle', 0, 120))
      : G('e1', TX(TSP('p1', n + ' × ') + TSP('p2', '2') + TSP('p3', ' = ') + TSP('p4', per, RED) + TSP('p5', ' นาที/มื้อ'), 76));
    if (V) s += G('e1s', TX(n + ' × 2 = ' + per + ' นาที/มื้อ', 54, MUTE));
    s += G('cal', CAL(V ? 800 : 760, V ? 150 : 110, V ? 66 : 50, per));
    s += V ? G('e2', TX(TSP('p1', per + ' × ') + TSP('p2', '5') + TSP('p3', ' = ') + TSP('p4', tot, RED), 130) + TX(TSP('p5', 'นาทีรวม'), 72, INK, 'middle', 0, 125))
      : G('e2', TX(TSP('p1', per + ' × ') + TSP('p2', '5') + TSP('p3', ' = ') + TSP('p4', tot, RED) + TSP('p5', ' นาทีรวม'), 80));
    s += G('nt', TX('เวลารอรวมหลายออร์เดอร์ ตลอด 5 มื้อ', V ? 40 : 42, MUTE, 'middle', 0, 0, 600));
    return s;
  };
  /** c: { calc (estimate label + n), two, per, perw, delay, five, tot, bB, bC (9:16 beat starts), end (fade all, optional) } */
  const formRender = (t, E, V, n, c) => {
    const fEnd = c.end === undefined ? 1 : 1 - seg(t, c.end - 0.3, c.end);
    const ones = (el, a) => { fadeIn(el, '.p1', t, a[0]); fadeIn(el, '.p2', t, a[1]); fadeIn(el, '.p3', t, a[2]); fadeIn(el, '.p4', t, a[2]); fadeIn(el, '.p5', t, a[3]); };
    if (!V) {
      const X = 1360;
      pop(E.pan, X, 560, 1, t, c.calc - 0.5); mul(E.pan, fEnd);
      pop(E.est, 1700, 200, 1, t, c.calc - 0.1); mul(E.est, fEnd);
      for (let i = 0; i < n; i++) { pop(E['o' + i], X + (i - (n - 1) / 2) * 112, 280, 1, t, c.calc + i * 0.08); mul(E['o' + i], fEnd); vis(q(E['o' + i], '.bd'), seg(t, c.two + i * 0.05, c.two + i * 0.05 + 0.25)); }
      pop(E.lb2, X, 410, 1, t, c.two - 0.1); fadeIn(E.lb2, '.l1', t, c.two - 0.1); mul(E.lb2, fEnd);
      pop(E.e1, X, 510, 1, t, c.calc - 0.05); ones(E.e1, [c.calc - 0.05, c.two - 0.05, c.per - 0.1, c.perw - 0.05]); mul(E.e1, fEnd);
      pop(E.cal, X, 650, 1, t, c.delay - 0.2); mul(E.cal, fEnd);
      for (let i = 0; i < 5; i++) { const a = c.delay + (c.five - c.delay) * i / 4; calSet(E.cal, i, 'v', seg(t, a, a + 0.2)); calSet(E.cal, i, 'n', seg(t, a, a + 0.2)); }
      pop(E.e2, X, 850, 1, t, c.delay); ones(E.e2, [c.delay, c.five - 0.05, c.tot - 0.1, c.tot + 0.1]); mul(E.e2, fEnd);
      pop(E.nt, X, 935, 1, t, c.tot + 0.15); mul(E.nt, fEnd);
      if (E.e1s) vis(E.e1s, 0);
      return;
    }
    // 9:16  B: tickets + n x 2 = per;  C: small row + calendar + per x 5 = tot
    const vB = seg(t, c.bB - 0.05, c.bB + 0.25) * (1 - seg(t, c.bC - 0.3, c.bC)), vC = seg(t, c.bC, c.bC + 0.3) * fEnd;
    pop(E.est, 540, 430, 1, t, c.calc - 0.1); mul(E.est, fEnd);
    const cols = n > 4 ? 3 : 2, cw = 210, rh = 230;
    for (let i = 0; i < n; i++) { const cx = 540 + ((i % cols) - (cols - 1) / 2) * cw, cy = 700 + Math.floor(i / cols) * rh;
      pop(E['o' + i], cx, cy, 1, t, c.bB + i * 0.06); mul(E['o' + i], vB); vis(q(E['o' + i], '.bd'), seg(t, Math.max(c.two, c.bB) + i * 0.05, Math.max(c.two, c.bB) + i * 0.05 + 0.25)); }
    const rows = Math.ceil(n / cols);
    pop(E.lb2, 540, 700 + rows * rh - 70, 1, t, Math.max(c.two, c.bB) - 0.1); fadeIn(E.lb2, '.l1', t, Math.max(c.two, c.bB) - 0.1); mul(E.lb2, vB);
    pop(E.e1, 540, 1180, 1, t, c.bB); ones(E.e1, [c.bB, c.bB, c.per - 0.1, c.per - 0.1]); mul(E.e1, vB);
    pop(E.e1s, 540, 540, 1, t, c.bC); mul(E.e1s, vC);
    pop(E.cal, 540, 730, 1, t, c.bC); mul(E.cal, vC);
    for (let i = 0; i < 5; i++) { const a = Math.max(c.delay, c.bC) + (c.five - Math.max(c.delay, c.bC)) * i / 4; calSet(E.cal, i, 'v', seg(t, a, a + 0.2)); calSet(E.cal, i, 'n', seg(t, a, a + 0.2)); }
    pop(E.e2, 540, 960, 1, t, c.bC); ones(E.e2, [c.bC, c.five - 0.05, c.tot - 0.1, c.tot + 0.05]); mul(E.e2, vC);
    pop(E.nt, 540, 1300, 1, t, c.tot + 0.15); mul(E.nt, vC);
    if (E.pan) vis(E.pan, 0);
  };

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

  // =========================================================================================== 1 two tasks both "urgent"; if one waits 5 lunches, the customer waits
  scene('s1', {
    people: { ow: 'owner', cu: 'customer_a' },
    cues: (T) => ({ a: T('ย้ายบัตรพร้อมเสิร์ฟ', 'ย้ายบัตร'), b: T('ปรับช่วงนัดรับ', 'ปรับช่วง'), urg: T('ด่วน'), both: T('ได้ทั้งคู่', 'ทั้งคู่'), wait: T('ต้องรอ'), five: T('5มื้อ', '5'), cust: T('ลูกค้าจะเสีย', 'ลูกค้า'), loss: T('เสียโอกาส'), fast: T('กินเร็วขึ้น'), how: T('เท่าไหร่') }),
    body(V) {
      const cw = V ? 780 : 380, ch = V ? 230 : 210, fs = V ? 62 : 46;
      return { svg:
        G('tA', TX('ด่วนทั้งคู่?', V ? 76 : 64)) + G('tB', TX(TSP('b1', 'ถ้าต้องรออีก ') + TSP('b2', '5 มื้อ?', RED), V ? 76 : 64)) +
        G('cal', CAL(V ? 940 : 800, V ? 190 : 150, V ? 72 : 64, '', false)) + G('calh', PILL('มื้อเที่ยง', V ? 46 : 40, INK, '#fff')) +
        G('ca', OPT(1, ['ย้ายบัตร', 'พร้อมเสิร์ฟ'], cw, ch, fs)) + G('cb', OPT(2, ['ปรับช่วง', 'นัดรับ'], cw, ch, fs)) +
        G('da', DUN(V ? 46 : 42)) + G('db', DUN(V ? 46 : 42)) +
        G('clk', CLK(V ? 120 : 84, 0)) + G('spot', '<ellipse rx="' + (V ? 120 : 90) + '" ry="' + (V ? 30 : 22) + '" fill="none" stroke="' + GREY + '" stroke-width="6" stroke-dasharray="12 10"/>' + TX('ยังไม่ได้จาน', V ? 44 : 40, MUTE, 'middle', 0, V ? 66 : 56, 600)) +
        PS('cu', 'customer_a') + PS('ow', 'owner') + G('chip', OPT(2, ['ปรับนัด'], V ? 300 : 230, V ? 130 : 100, V ? 58 : 44, FILO)) + G('stamp', STAMP) + (V ? G('hand', HAND(SL('owner'), SK('owner'))) : '') +
        G('q1', TX(TSP('c1', 'โอกาสได้กินเร็วขึ้น'), V ? 60 : 54)) + G('q2', TX(TSP('c2', 'หายไปเท่าไหร่?', RED), V ? 66 : 60)) };
    },
    render(t, E, C, V, S) {
      const { ow, cu } = S.p, tB0 = C.wait - 0.25, push0 = C.wait + 0.1, push1 = C.five + 0.45;
      const su = sg(t, C.urg - 0.5, C.urg) * (1 - sg(t, C.both + 0.25, C.both + 0.7));   // the stamp is lifted, then put down unused
      const dunV = (1 - 0.6 * seg(t, C.both + 0.3, C.both + 0.6)) * (1 - seg(t, tB0 - 0.2, tB0 + 0.1));
      const fa = sg(t, C.a, C.a + 0.5), fb = sg(t, C.b, C.b + 0.5);
      if (!V) {
        // 16:9  the two options on top; then card B becomes a chip that the owner pushes past 5 lunch slots; the waiting customer on the right
        win(E.tA, 960, 100, 1, t, C.urg - 0.25, tB0 - 0.3); win(E.tB, 960, 100, 1, t, tB0); fadeIn(E.tB, '.b1', t, tB0); fadeIn(E.tB, '.b2', t, C.five - 0.1);
        const CA = [560, 300], CB = [960, 300], CY = 860, c0 = 400, c1 = 1320, chipX = lerp(c0, c1, sg(t, push0, push1));
        const ox = t < tB0 ? 300 : lerp(300, chipX - 175, sg(t, tB0, push0 + 0.2));
        stand(ow, ox, 1040, 1.15, 1, t, seg(t, 0, 0.25)); if (t > tB0 && t < push1) ow.walk(t * 13, 22);
        // the cards: from the owner's hands up to their places
        const hA = arm(ow, 0, 1 - fa, 240, 800), hB = arm(ow, 1, t < C.b + 0.5 ? 1 - fb : su, t < C.b + 0.5 ? 380 : 470, t < C.b + 0.5 ? 800 : 650);
        at(E.ca, lerp(hA[0], CA[0], fa), lerp(hA[1] - 40, CA[1], fa), lerp(0.3, 1, fa), seg(t, 0, 0.2), lerp(-8, 0, fa));
        const dn = sg(t, tB0, push0);
        if (t < tB0) at(E.cb, lerp(hB[0], CB[0], fb), lerp(hB[1] - 40, CB[1], fb), lerp(0.3, 1, fb), seg(t, 0, 0.2), lerp(6, 0, fb));
        else at(E.cb, lerp(CB[0], c0, dn), lerp(CB[1], CY, dn), lerp(1, 0.6, dn), 1 - dn);
        at(E.chip, chipX, CY, 1, seg(t, push0 - 0.15, push0 + 0.05));
        if (t > C.b + 0.5 && t < tB0) { pop(E.stamp, hB[0], hB[1] + 10, 0.9, t, C.urg - 0.5); mul(E.stamp, su > 0.02 ? 1 : 0); } else vis(E.stamp, 0);
        if (t >= tB0) arm(ow, 1, sg(t, tB0, push0), chipX - 118, CY + 10);
        pop(E.da, CA[0] + 90, CA[1] + 150, 1, t, C.urg + 0.05); mul(E.da, dunV);
        pop(E.db, CB[0] + 90, CB[1] + 150, 1, t, C.both - 0.2); mul(E.db, dunV);
        ow.lookAt(t < C.both + 0.3 ? 760 : (t < tB0 ? 1650 : chipX), t < tB0 ? 360 : CY); ow.face(t < C.both + 0.2 ? 'smile' : 'flat', t > C.both + 0.2 ? 1 : 0, 0);
        // the lunch calendar: 5 slots; each turns to "รอ" when the pushed chip passes it
        pop(E.cal, 720, CY, 1, t, tB0 - 0.2); pop(E.calh, 520, 752, 1, t, tB0 - 0.2);
        for (let i = 0; i < 5; i++) { const u = (160 * i + 100) / (c1 - c0), a = push0 + (push1 - push0) * u; calSet(E.cal, i, 'x', seg(t, a - 0.1, a + 0.1)); calSet(E.cal, i, 'n', seg(t, tB0, tB0 + 0.3)); }
        // the customer waits for a plate next to the clock
        stand(cu, 1690, 1040, 1.1, -1, t, seg(t, 0.1, 0.4)); rest(cu); cu.lookAt(1500, 760); cu.face(t > C.cust ? 'worry' : 'flat', t > C.cust ? 1 : 0, 0);
        pop(E.clk, 1480, 500, 1, t, 0.2); q(E.clk, '.hm').setAttribute('transform', 'rotate(' + (t * (t > C.cust ? 120 : 30)).toFixed(1) + ')');
        pop(E.spot, 1590, 830, 1, t, 0.3);
        pop(E.q1, 1560, 230, 1, t, C.loss - 0.1); fadeIn(E.q1, '.c1', t, C.loss - 0.1); pop(E.q2, 1560, 310, 1, t, C.how - 0.15); fadeIn(E.q2, '.c2', t, C.how - 0.15);
      } else {
        // 9:16  A: two big cards + the stamp that stops; B: a hand pushes the chip past the 5 lunch slots; C: the customer waits
        const tC0 = C.loss - 0.25, vA = 1 - seg(t, tB0 - 0.3, tB0), vB = seg(t, tB0, tB0 + 0.2) * (1 - seg(t, tC0 - 0.3, tC0)), vC = seg(t, tC0, tC0 + 0.3);
        win(E.tA, 540, 330, 1, t, C.urg - 0.25, tB0 - 0.3); win(E.tB, 540, 330, 1, t, tB0); fadeIn(E.tB, '.b1', t, tB0); fadeIn(E.tB, '.b2', t, C.five - 0.1);
        stand(ow, 540, 1590, 1.25, 1, t, seg(t, 0, 0.25) * vA);
        const hL = arm(ow, 0, 1 - fa, 420, 1330), hR = arm(ow, 1, t < C.b + 0.5 ? 1 - fb : su, t < C.b + 0.5 ? 660 : 690, t < C.b + 0.5 ? 1330 : 1130);
        at(E.ca, lerp(hL[0], 540, fa), lerp(hL[1] - 50, 600, fa), lerp(0.25, 1, fa), seg(t, 0, 0.2) * vA, lerp(-8, 0, fa));
        at(E.cb, lerp(hR[0], 540, fb), lerp(hR[1] - 50, 880, fb), lerp(0.25, 1, fb), seg(t, 0, 0.2) * vA, lerp(6, 0, fb));
        if (t > C.b + 0.5 && t < tB0) { pop(E.stamp, hR[0], hR[1] + 12, 1.05, t, C.urg - 0.5); mul(E.stamp, su > 0.02 ? vA : 0); } else vis(E.stamp, 0);
        pop(E.da, 872, 600 + 70, 1, t, C.urg + 0.05); mul(E.da, vA * dunV);
        pop(E.db, 872, 880 + 70, 1, t, C.both - 0.2); mul(E.db, vA * dunV);
        ow.lookAt(540, t < C.both + 0.3 ? 700 : 900); ow.face(t < C.both + 0.2 ? 'smile' : 'flat', t > C.both + 0.2 ? 1 : 0, 0);
        // B: the calendar row; the chip slides above it, pushed by a hand coming in from the left edge
        const CY = 900, KY = 690, c0 = 190, c1 = 930, chipX = lerp(c0, c1, sg(t, push0, push1));
        pop(E.cal, 520, CY, 1, t, tB0); mul(E.cal, vB); pop(E.calh, 540, 530, 1, t, tB0); mul(E.calh, vB);
        for (let i = 0; i < 5; i++) { const cx = 520 - 470 + 188 * (i + 0.5), u = (cx - c0) / (c1 - c0), a = push0 + (push1 - push0) * u; calSet(E.cal, i, 'x', seg(t, a - 0.1, a + 0.1)); calSet(E.cal, i, 'n', seg(t, tB0, tB0 + 0.3)); }
        at(E.chip, chipX, KY, 1, vB * seg(t, tB0, tB0 + 0.2));
        const hu = sg(t, tB0, push0);
        at(E.hand, chipX - 150 - 48 - (1 - hu) * 300, KY + 6, 0.85, vB, 90);
        // C: the customer waits next to the clock; the empty plate spot
        stand(cu, 540, 1590, 1.3, 1, t, vC); rest(cu); cu.lookAt(300, 1120); cu.face('worry', 1, 0);
        pop(E.clk, 790, 880, 1, t, tC0); mul(E.clk, vC); q(E.clk, '.hm').setAttribute('transform', 'rotate(' + (t * 120).toFixed(1) + ')');
        pop(E.spot, 290, 1110, 1, t, tC0 + 0.1); mul(E.spot, vC);
        pop(E.q1, 540, 560, 1, t, C.loss - 0.1); fadeIn(E.q1, '.c1', t, C.loss - 0.1); pop(E.q2, 540, 660, 1, t, C.how - 0.15); fadeIn(E.q2, '.c2', t, C.how - 0.15);
      }
      // cover only (window.__cover, never in the video): no captions; 9:16 puts the pushed lunch row, the task card and the waiting customer in one frame
      if (window.__cover) {
        ['tA', 'tB', 'q1', 'q2', 'da', 'db', 'stamp'].forEach((k) => vis(E[k], 0));
        if (V) {
          const KY = 700, cx = 900; vis(E.calh, 0); vis(E.cb, 0);
          pl(E.cal, 520, 910, 1); vis(E.cal, 1); at(E.chip, cx, KY, 1, 1); at(E.hand, cx - 198, KY + 6, 0.85, 1, 90);
          at(E.ca, 300, 1130, 0.5, 1, -4);
          stand(cu, 600, 1640, 1.25, -1, t, 1); rest(cu); cu.lookAt(300, 1400); cu.face('worry', 1, 0);
          pl(E.clk, 880, 1180, 0.9); vis(E.clk, 1); pl(E.spot, 290, 1480, 1); vis(E.spot, 1);
        } else {
          // 16:9: title top-left; the pushed row on the left with the owner's hand on the chip, card A top-right, the waiting customer by the spot on the right
          const CY = 860, cx = 1240; vis(E.cb, 0);
          pl(E.cal, 540, CY, 1); vis(E.cal, 1); pl(E.calh, 340, 752, 1); vis(E.calh, 1); at(E.chip, cx, CY, 1, 1);
          stand(ow, 1050, 1040, 1.15, 1, t, 1); arm(ow, 1, 1, cx - 118, CY + 10); arm(ow, 0, 0, 0, 0); ow.lookAt(cx, CY); ow.face('flat', 1, 0);
          at(E.ca, 1130, 260, 0.75, 1, -3);
          stand(cu, 1780, 1040, 1.1, -1, t, 1); rest(cu); cu.lookAt(1520, 760); cu.face('worry', 1, 0);
          pl(E.clk, 1560, 470, 1); vis(E.clk, 1); pl(E.spot, 1530, 840, 1); vis(E.spot, 1);
        }
      }
    },
  });

  // =========================================================================================== 2 the 2 extra meals: two separate groups (averages), each order counted once
  scene('s2', {
    people: { ld: 'lead', ow: 'owner' },
    cues: (T) => ({ src: T('สองมือ', 'สองมื้อ'), avg: T('เฉลี่ย'), six: T('6'), seen: T('รอคนเห็นบัตร', 'เห็นบัตร'), four: T('4'), clash: T('คิวรับจองชน', 'รับจองชน'), sep: T('แยกคนละ', 'แยก'), one: T('คนละออเดอร์', 'คนละ'), dup: T('ไม่คิดเวลา', 'ไม่คิด'), same: T('ซ้ำ') }),
    body(V) {
      const tw = V ? 140 : 120, th = V ? 140 : 140, hf = V ? 50 : 46;
      const HDR = (k, name) => (k === 1 ? RC(W5(name, hf) + hf * 1.3, hf * 1.9, '#fff', INK, 6, 16) : RC(W5(name, hf) + hf * 1.3, hf * 1.9, '#fff', INK, 6, 16, 0, 0, DASH)) +
        '<g transform="translate(' + (-(W5(name, hf) + hf * 1.3) / 2 + hf * 0.85) + ' 0)">' + MK(k, hf * 0.36) + '</g>' + TX(name, hf, INK, 'middle', hf * 0.4, 0);
      const AVG = (n) => V ? TX(TSP('a1', 'เฉลี่ย ') + TSP('a2', String(n), RED), 76, INK, 'middle', 0, 0) + TX(TSP('a3', 'ออร์เดอร์/มื้อ'), 40, INK, 'middle', 0, 72)
        : TX(TSP('a1', 'เฉลี่ย ') + TSP('a2', n + ' ออร์เดอร์', RED) + TSP('a3', '/มื้อ'), 58);
      let s = G('tA', TX('จากที่เก็บเพิ่ม 2 มื้อ', V ? 70 : 62)) + G('tB', TX(TSP('b1', 'แยกคนละออร์เดอร์') + TSP('b2', ' ไม่นับซ้ำ', RED), V ? 66 : 62)) + G('rep', TX('บัตรในภาพ = ค่าเฉลี่ยต่อมื้อ', V ? 44 : 50, MUTE, 'middle', 0, 0, 600)) +
        G('h1', HDR(1, 'รอเห็นบัตร')) + G('h2', HDR(2, 'คิวรับจองชน')) + G('g1', AVG(6)) + G('g2', AVG(4));
      for (let i = 0; i < 6; i++) s += G('a' + i, ORD(1, tw, th));
      for (let i = 0; i < 4; i++) s += G('b' + i, ORD(2, tw, th));
      s += PS('ld', 'lead') + PS('ow', 'owner') + G('src', SLIPS(V ? 300 : 200, V ? 190 : 130) + '<g transform="translate(0 ' + (V ? 150 : 110) + ')">' + TAG('ใบบันทึก', V ? 40 : 34, '#fff') + '</g>') +
        G('dp', RC(tw, th, '#fff', INK, 5, 8) + '<g transform="translate(' + (-tw * 0.2) + ' ' + (-th * 0.18) + ')">' + MK(1, tw * 0.13) + '</g><g transform="translate(' + (tw * 0.2) + ' ' + (-th * 0.18) + ')">' + MK(2, tw * 0.13) + '</g>' +
          TX('ซ้ำ?', 40, RED, 'middle', 0, th * 0.22) + '<g class="xx" style="opacity:0"><path d="M' + (-tw * 0.4) + ' ' + (-th * 0.4) + ' L' + (tw * 0.4) + ' ' + (th * 0.4) + '" stroke="' + GREY + '" stroke-width="8" stroke-linecap="round"/></g>') +
        G('nn', TAG('ไม่นับซ้ำ', V ? 46 : 52, '#fff')) + G('one', PILL('คนละออร์เดอร์', V ? 46 : 40, INK, '#fff')) + (V ? G('hand', HAND(SL('lead'), SK('lead'))) : '');
      return { svg: s };
    },
    render(t, E, C, V, S) {
      const { ld, ow } = S.p, tB0 = C.sep - 0.3;
      const TP = V ? [540, 330] : [960, 100];
      win(E.tA, TP[0], TP[1], 1, t, C.src - 0.2, tB0 - 0.3); win(E.tB, TP[0], TP[1], 1, t, tB0); fadeIn(E.tB, '.b1', t, tB0); fadeIn(E.tB, '.b2', t, C.dup - 0.1);
      const fly = (el, from, to, t0, s) => { const u = sg(t, t0, t0 + 0.45); at(el, lerp(from[0], to[0], u), lerp(from[1], to[1], u), (s || 1) * lerp(0.5, 1, u), seg(t, t0, t0 + 0.1), (1 - u) * 12); };
      if (!V) {
        // 16:9  the owner hands over the slips (right); two piles side by side; the lead in the middle takes out the doubtful ticket
        stand(ow, 1740, 1040, 1.1, -1, t, seg(t, 0, 0.3)); const SRC = [1560, 880];
        arm(ow, 0, 1, SRC[0] - 60, SRC[1] + 50); arm(ow, 1, 1, SRC[0] + 70, SRC[1] + 50); pop(E.src, SRC[0], SRC[1], 1, t, C.src - 0.3);
        ow.lookAt(t < C.sep ? 900 : 880, 560); ow.face('smile', 0, 0);
        pop(E.rep, 960, 178, 1, t, C.avg); mul(E.rep, 1 - seg(t, tB0 - 0.3, tB0));
        const X1 = 520, X2 = 1180;
        pop(E.h1, X1, 270, 1, t, C.seen - 0.1); pop(E.g1, X1, 372, 1, t, C.avg - 0.1); fadeIn(E.g1, '.a1', t, C.avg - 0.1); fadeIn(E.g1, '.a2', t, C.six - 0.05); fadeIn(E.g1, '.a3', t, C.six + 0.2);
        pop(E.h2, X2, 270, 1, t, C.clash - 0.1); pop(E.g2, X2, 372, 1, t, C.four - 0.1); fadeIn(E.g2, '.a1', t, C.four - 0.1); fadeIn(E.g2, '.a2', t, C.four - 0.05); fadeIn(E.g2, '.a3', t, C.four + 0.2);
        for (let i = 0; i < 6; i++) fly(E['a' + i], SRC, [X1 + ((i % 3) - 1) * 150, 520 + Math.floor(i / 3) * 175], C.six + i * 0.12);
        for (let i = 0; i < 4; i++) fly(E['b' + i], SRC, [X2 + ((i % 2) - 0.5) * 150, 520 + Math.floor(i / 2) * 175], C.four + i * 0.12);
        // the doubtful ticket (both marks) sits between the piles; the lead's hand takes it out of the count
        stand(ld, 850, 1040, 1.1, 1, t, seg(t, 0, 0.3));
        const DP0 = [850 + 0, 600], take = sg(t, C.dup - 0.2, C.dup + 0.5), DP1 = [880, 840];
        const g = sg(t, C.one - 0.3, C.one + 0.1);
        const dpp = [lerp(DP0[0], DP1[0], take), lerp(DP0[1] - 20, DP1[1], take)];
        if (t > C.sep) fly(E.dp, SRC, DP0, C.sep); else vis(E.dp, 0);
        if (t > C.dup - 0.2) at(E.dp, dpp[0], dpp[1], 1, 1, 0);
        vis(q(E.dp, '.xx'), seg(t, C.same - 0.1, C.same + 0.2));
        const hp = arm(ld, 1, g, dpp[0] - 10, dpp[1] + 62); ld.rest(0, 0); void hp;
        pop(E.nn, 1070, 900, 1, t, C.same - 0.05);
        pop(E.one, 850, 470, 1, t, C.one - 0.1); mul(E.one, 1 - seg(t, C.dup - 0.5, C.dup - 0.2));
        ld.lookAt(t < C.sep ? X1 : dpp[0], t < C.sep ? 520 : dpp[1]); ld.face(t > C.same ? 'smile' : 'flat', 0, 0);
      } else {
        // 9:16  A: the source "2 extra meals" (the owner holds the slips); B: two piles side by side; C: "คนละออร์เดอร์", the doubtful ticket goes out
        const tBv = C.six - 0.2, vA = 1 - seg(t, tBv - 0.3, tBv);
        stand(ow, 540, 1620, 1.3, 1, t, seg(t, 0, 0.3) * vA);
        const SRC = [540, 960]; arm(ow, 0, 1, SRC[0] - 120, SRC[1] + 150); arm(ow, 1, 1, SRC[0] + 120, SRC[1] + 150);
        pop(E.src, SRC[0], SRC[1], 1, t, C.src - 0.3); mul(E.src, vA); ow.lookAt(540, 900); ow.face('smile', 0, 0);
        pop(E.rep, 540, 1430, 1, t, C.six); mul(E.rep, 1 - seg(t, tB0 - 0.3, tB0));
        const X1 = 290, X2 = 760;
        pop(E.h1, X1, 470, 1, t, C.seen - 0.1); pop(E.g1, X1, 575, 1, t, C.avg + 0.1 > C.six - 0.1 ? C.six - 0.1 : C.avg + 0.1); fadeIn(E.g1, '.a1', t, C.six - 0.1); fadeIn(E.g1, '.a2', t, C.six - 0.05); fadeIn(E.g1, '.a3', t, C.six + 0.2);
        pop(E.h2, X2, 470, 1, t, C.clash - 0.1); pop(E.g2, X2, 575, 1, t, C.four - 0.1); fadeIn(E.g2, '.a1', t, C.four - 0.1); fadeIn(E.g2, '.a2', t, C.four - 0.05); fadeIn(E.g2, '.a3', t, C.four + 0.2);
        const from = [540, 1000];
        for (let i = 0; i < 6; i++) fly(E['a' + i], from, [X1 + ((i % 2) - 0.5) * 170, 880 + Math.floor(i / 2) * 170], C.six + i * 0.1);
        for (let i = 0; i < 4; i++) fly(E['b' + i], from, [X2 + ((i % 2) - 0.5) * 170, 880 + Math.floor(i / 2) * 170], C.four + i * 0.1);
        pop(E.one, 540, 760, 1, t, C.one - 0.1);
        const DP0 = [760, 1220], DP1 = [800, 1200], take = sg(t, C.dup - 0.2, C.dup + 0.5);
        if (t > C.sep) fly(E.dp, [540, 1400], DP0, C.sep); else vis(E.dp, 0);
        const dpp = [lerp(DP0[0], DP1[0], take), lerp(DP0[1], DP1[1], take)];
        if (t > C.dup - 0.2) at(E.dp, dpp[0], dpp[1], 1, 1, 0);
        vis(q(E.dp, '.xx'), seg(t, C.same - 0.1, C.same + 0.2));
        const hu = sg(t, C.dup - 0.6, C.dup - 0.2) * (1 - sg(t, C.same + 0.2, C.same + 0.7));
        at(E.hand, dpp[0] + 70 + (1 - hu) * 300, dpp[1] + 60 + (1 - hu) * 300, 0.85, hu > 0.01 ? 1 : 0, -35);
        pop(E.nn, 800, 1340, 1, t, C.same - 0.05);
      }
    },
  });

  // =========================================================================================== 3 option 1 (move the ticket): 6 x 2 = 12 per meal, x 5 = 60 total minutes, an estimate
  scene('s3', {
    people: { wa: 'waiter_a' },
    cues: (T) => ({ if: T('ถ้าย้ายบัตร'), six: T('6คน', '6'), less: T('รอน้อยลง'), two: T('2นาที'), twelve: T('12'), per: T('ต่อมื้อ'), delay: T('เลื่อนไป'), five: T('5มื้อ'), miss: T('พลาดโอกาส'), sixty: T('60'), num: T('ตัวเลขนี้'), est: T('ยังคาดไว้') }),
    body(V) {
      return { svg:
        G('tag', PILL('ถ้าย้ายบัตร…', V ? 46 : 42, '#fff', INK, DASH)) + G('tagm', MK(1, V ? 18 : 16)) +
        G('pass', passSVG(V ? 640 : 560, '', 0)) + G('tk', TKSVG()) + G('plate', R.plate('pp')) + G('sl', LN('a')) + PS('wa', 'waiter_a') +
        G('clk', CLK(V ? 80 : 62, 2)) + G('ct', TX('รอน้อยลง ' + TSP('k1', '2 นาที', RED), V ? 50 : 46)) + G('six', TAG('6 ออร์เดอร์', V ? 56 : 44, '#fff')) +
        formSVG(V, 1, 6, '12', '60') +
        G('miss', TX('พลาดโอกาสลดเวลารอรวม', V ? 54 : 48, RED)) + G('estb', EST('คาดการณ์โอกาสลดเวลารอรวม', V ? 52 : 46)) };
    },
    render(t, E, C, V, S) {
      const { wa } = S.p;
      if (!V) {
        // 16:9  left = the hypothetical action (waiter_a sees the ticket sooner and heads for the plate); right = the calculation
        const tagW = W5('ถ้าย้ายบัตร…', 42);
        pop(E.tag, 470, 120, 1, t, 0.1); pop(E.tagm, 470 - tagW / 2 - 30, 120, 1, t, 0.1);
        const P = { x: 470, y: 760, s: 0.95 }, top = P.y + TKTOP * P.s, TKX = 390, PX = 600;
        pl(E.pass, P.x, P.y, P.s); vis(E.pass, seg(t, 0, 0.3)); pop(E.tk, TKX, top, P.s, t, 0.1); pop(E.plate, PX, P.y - 12, 1.4, t, 0.1);
        const wx = wa.move(t, [[0, 130], [C.less - 0.2, 130], [C.less + 0.9, 300]], 1040, 1, { s: 1.1 }).x; wa.show(seg(t, 0, 0.3)); wa.blink(t); rest(wa);
        wa.lookAt(t < C.less ? TKX : PX, t < C.less ? top + 90 : P.y - 20); wa.face('smile', 0, 0); void wx;
        setL(E.sl, 'a', head(wa, 20), [TKX, top + 90]); vis(E.sl, seg(t, C.if + 0.2, C.if + 0.5) * (1 - seg(t, C.less + 0.4, C.less + 0.7)) * 0.9);
        pop(E.clk, PX + 30, P.y - 190, 1, t, C.two - 0.15); pop(E.ct, PX - 60, P.y + 130, 1, t, C.two - 0.15); fadeIn(E.ct, '.k1', t, C.two - 0.15);
        vis(E.six, 0);
        formRender(t, E, V, 6, { calc: C.six, two: C.two, per: C.twelve, perw: C.per, delay: C.delay, five: C.five, tot: C.sixty });
        pop(E.miss, 1360, 760, 1, t, C.miss - 0.1); mul(E.miss, 1 - seg(t, C.est - 0.4, C.est - 0.1));
        pop(E.estb, 1360, 760, 1, t, C.est - 0.15);
        if (t > C.est - 0.15) { const k = 1 + 0.06 * Math.sin(seg(t, C.est - 0.15, C.est + 0.5) * Math.PI); pl(E.est, 1700, 200, k); }
      } else {
        // 9:16  A: the action (+ "6 ออร์เดอร์", the 2-minute clock); B: 6 x 2 = 12; C: the calendar, 12 x 5 = 60
        const bB = C.twelve - 0.55, bC = C.delay - 0.1, vA = 1 - seg(t, bB - 0.3, bB);
        const tagW = W5('ถ้าย้ายบัตร…', 46);
        pop(E.tag, 540, 320, 1, t, 0.1); pop(E.tagm, 540 - tagW / 2 - 32, 320, 1, t, 0.1);
        const P = { x: 540, y: 960, s: 1.15 }, top = P.y + TKTOP * P.s, TKX = 430, PX = 760;
        pl(E.pass, P.x, P.y, P.s); vis(E.pass, seg(t, 0, 0.3) * vA); pop(E.tk, TKX, top, P.s, t, 0.1); mul(E.tk, vA); pop(E.plate, PX, P.y - 14, 1.7, t, 0.1); mul(E.plate, vA);
        wa.move(t, [[0, 150], [C.less - 0.2, 150], [C.less + 0.9, 330]], 1620, 1, { s: 1.25 }); wa.show(seg(t, 0, 0.3) * vA); wa.blink(t); rest(wa);
        wa.lookAt(t < C.less ? TKX : PX, t < C.less ? top + 100 : P.y - 20); wa.face('smile', 0, 0);
        setL(E.sl, 'a', head(wa, 20), [TKX, top + 100]); vis(E.sl, vA * seg(t, C.if + 0.2, C.if + 0.5) * (1 - seg(t, C.less + 0.4, C.less + 0.7)) * 0.9);
        pop(E.six, 380, 560, 1, t, C.six - 0.1); mul(E.six, vA);
        pop(E.clk, 850, 560, 1, t, C.two - 0.15); mul(E.clk, vA); pop(E.ct, 540, 1110, 1, t, C.two - 0.15); fadeIn(E.ct, '.k1', t, C.two - 0.15); mul(E.ct, vA);
        formRender(t, E, V, 6, { calc: C.six, two: C.two, per: C.twelve, perw: C.per, delay: C.delay, five: C.five, tot: C.sixty, bB, bC });
        vis(E.est, +E.est.style.opacity * (1 - seg(t, bB - 0.3, bB) + seg(t, bB, bB + 0.3)));
        pop(E.miss, 540, 1200, 1, t, C.miss - 0.1); mul(E.miss, 1 - seg(t, C.est - 0.4, C.est - 0.1));
        pop(E.estb, 540, 1200, 1, t, C.est - 0.15);
      }
    },
  });

  // =========================================================================================== 4 option 2 (separate pickup slots): 4 x 2 = 8, x 5 = 40; then both side by side with the same assumption
  scene('s4', {
    people: { ld: 'lead', cb: 'customer_b', cc: 'customer_c' },
    cues: (T) => ({ other: T('อีกทาง'), four: T('4คน', '4'), less: T('รอน้อยลง'), two: T('2นาที'), eight: T('8'), per: T('ต่อมือ', 'ต่อมื้อ'), five: T('5มือ', '5มื้อ'), forty: T('40'), both: T('ทั้ง2ตัวเลข', 'ทั้ง2'), assume: T('สมมุติฐาน', 'สมมติฐาน'), next: T('คิวถัดไป'), meas: T('เพิ่งวัด') }),
    body(V) {
      const cw = V ? 840 : 700, ch = V ? 250 : 400;
      const CMP = (k, name, num) => (k === 1 ? RC(cw, ch, '#fff', INK, 7, 26) : RC(cw, ch, '#fff', INK, 7, 26, 0, 0, DASH)) +
        (V ? '<g transform="translate(' + (-cw / 2 + 60) + ' -40)">' + MK(k, 22) + '</g>' + TX(name, 54, INK, 'start', -cw / 2 + 100, -40) + TX(num, 150, RED, 'end', cw / 2 - 210, 10) + TX('นาทีรวม', 46, INK, 'start', cw / 2 - 196, 30)
          + TX('คาดการณ์ · 5 มื้อ', 42, ORANGE, 'start', -cw / 2 + 60, 66, 600)
          : '<g transform="translate(' + (-cw / 2 + 70) + ' ' + (-ch / 2 + 70) + ')">' + MK(k, 22) + '</g>' + TX(name, 60, INK, 'start', -cw / 2 + 112, -ch / 2 + 70) + TX(num, 170, RED, 'middle', -80, 30) + TX('นาทีรวม', 60, INK, 'start', 30, 50)
          + TX('คาดการณ์ · 5 มื้อ', 50, ORANGE, 'middle', 0, ch / 2 - 60, 600));
      return { svg:
        G('tag', PILL('ถ้าปรับช่วงนัดรับ…', V ? 46 : 42, '#fff', INK, DASH)) + G('tagm', MK(2, V ? 18 : 16)) +
        G('jb', TAG('มารับของจอง', V ? 40 : 36, '#fff')) + G('jc', TAG('ลูกค้าในร้าน', V ? 40 : 36, '#fff')) + G('bang', TX('ชน!', V ? 84 : 72, RED)) +
        PS('cb', 'customer_b') + PS('ld', 'lead') + PS('cc', 'customer_c') + G('box', R.box(100, 76, '#D9A86C')) +
        G('bar', RC(V ? 820 : 720, V ? 120 : 110, '#fff', INK, 5, 18)) + G('s1', RC(V ? 330 : 290, V ? 84 : 76, FILB, INK, 4, 14, 0, 0, DASH) + TX('นัดรับ', V ? 42 : 38, INK)) + G('s2', RC(V ? 330 : 290, V ? 84 : 76, FILG, INK, 4, 14) + TX('ในร้าน', V ? 42 : 38, INK)) +
        G('idea', TAG('แนวคิด · ยังไม่ยืนยัน', V ? 40 : 42, '#fff', ORANGE, ' stroke-dasharray="12 8"')) +
        G('clk', CLK(V ? 70 : 56, 2)) + G('ct', TX('รอน้อยลง ' + TSP('k1', '2 นาที', RED), V ? 50 : 46)) + G('fourt', TAG('4 ออร์เดอร์', V ? 56 : 44, '#fff')) +
        formSVG(V, 2, 4, '8', '40') +
        G('tC', TX('เทียบสองทาง ใต้เงื่อนไขเดียวกัน', V ? 58 : 60)) + G('m1', CMP(1, 'ย้ายบัตร', '60')) + G('m2', CMP(2, 'ปรับนัด', '40')) +
        G('as', TX('คนละ 2 นาที/ออร์เดอร์ เป็นสมมติฐาน', V ? 44 : 44, INK, 'middle', 0, 0, 600)) + G('cond', EST('ถ้าคิวถัดไปใกล้เคียงที่วัด', V ? 52 : 50)) };
    },
    render(t, E, C, V, S) {
      const { ld, cb, cc } = S.p, tD = C.both + 0.05, fAll = 1 - seg(t, tD - 0.3, tD);
      const fc = { calc: C.four, two: C.two, per: C.eight, perw: C.per, delay: C.per + 0.25, five: C.five, tot: C.forty, end: tD };
      if (!V) {
        const tagW = W5('ถ้าปรับช่วงนัดรับ…', 42);
        pop(E.tag, 480, 120, 1, t, 0.1); pop(E.tagm, 480 - tagW / 2 - 30, 120, 1, t, 0.1); mul(E.tag, fAll); mul(E.tagm, fAll);
        // left: the pickup queue collides with the customers in the shop; the lead has two jobs at once
        stand(cb, 170, 1040, 1.05, 1, t, seg(t, 0, 0.3) * fAll); stand(ld, 470, 1040, 1.1, t < C.four ? (Math.sin(t * 3) > 0 ? 1 : -1) : 1, t, seg(t, 0, 0.3) * fAll); stand(cc, 770, 1040, 1.05, -1, t, seg(t, 0, 0.3) * fAll);
        const bx = 170 + 70, by = 1040 - 150 * 1.05; arm(cb, 1, 1, bx + 40, by - 30); cb.rest(0, 0); pop(E.box, bx, by, 1, t, 0.2); mul(E.box, fAll);
        rest(ld); rest(cc); cb.lookAt(470, 680); cc.lookAt(470, 680); cb.face('flat', 0, 0); cc.face('flat', 0, 0);
        ld.lookAt(t < C.four ? (Math.sin(t * 3) > 0 ? 770 : 170) : 480, t < C.four ? 680 : 330); ld.face(t < C.less ? 'worry' : 'flat', t < C.less ? 1 : 0, 0);
        pop(E.jb, 170, 560, 1, t, 0.3); mul(E.jb, fAll * (1 - seg(t, C.four, C.four + 0.3))); pop(E.jc, 770, 560, 1, t, 0.45); mul(E.jc, fAll * (1 - seg(t, C.four, C.four + 0.3)));
        pop(E.bang, 470, 520, 1, t, C.other + 0.1); mul(E.bang, 1 - seg(t, C.four - 0.2, C.four + 0.1));
        // the idea: the pickup slot moves apart from the shop rush (not a confirmed appointment)
        const sp = sg(t, C.less, C.less + 0.8);
        pop(E.bar, 480, 330, 1, t, C.four - 0.2); mul(E.bar, fAll);
        at(E.s1, lerp(420, 300, sp), 330, 1, seg(t, C.four - 0.2, C.four) * fAll); at(E.s2, lerp(540, 660, sp), 330, 1, seg(t, C.four - 0.2, C.four) * fAll);
        pop(E.idea, 480, 440, 1, t, C.less + 0.6); mul(E.idea, fAll);
        pop(E.clk, 800, 540, 1, t, C.two - 0.15); mul(E.clk, fAll); vis(E.ct, 0); vis(E.fourt, 0);
        formRender(t, E, V, 4, fc);
        // the comparison, only after option two is told: same unit, same 5 meals, same assumption, side by side (never added)
        win(E.tC, 960, 100, 1, t, tD + 0.1); pop(E.m1, 540, 440, 1, t, tD + 0.15); pop(E.m2, 1380, 440, 1, t, tD + 0.3);
        pop(E.as, 960, 730, 1, t, C.assume - 0.2); pop(E.cond, 960, 860, 1, t, C.next - 0.15);
      } else {
        // 9:16  A: the clash, then the idea + "4 ออร์เดอร์" + the 2-minute clock; B: 4 x 2 = 8; C: 8 x 5 = 40; D: stacked comparison
        const bB = C.two - 0.3, bC = C.five - 0.35, vA = 1 - seg(t, bB - 0.3, bB);
        const tagW = W5('ถ้าปรับช่วงนัดรับ…', 46);
        pop(E.tag, 540, 320, 1, t, 0.1); pop(E.tagm, 540 - tagW / 2 - 32, 320, 1, t, 0.1); mul(E.tag, fAll); mul(E.tagm, fAll);
        stand(cb, 190, 1620, 1.15, 1, t, seg(t, 0, 0.3) * vA); stand(ld, 540, 1620, 1.2, t < C.four ? (Math.sin(t * 3) > 0 ? 1 : -1) : 1, t, seg(t, 0, 0.3) * vA); stand(cc, 870, 1620, 1.15, -1, t, seg(t, 0, 0.3) * vA);
        const bx = 190 + 75, by = 1620 - 150 * 1.15; arm(cb, 1, 1, bx + 44, by - 34); cb.rest(0, 0); pop(E.box, bx, by, 1.1, t, 0.2); mul(E.box, vA);
        rest(ld); rest(cc); cb.lookAt(540, 1200); cc.lookAt(540, 1200); cb.face('flat', 0, 0); cc.face('flat', 0, 0);
        ld.lookAt(t < C.four ? (Math.sin(t * 3) > 0 ? 870 : 190) : 540, t < C.four ? 1200 : 760); ld.face(t < C.less ? 'worry' : 'flat', t < C.less ? 1 : 0, 0);
        pop(E.jb, 220, 1060, 1, t, 0.3); mul(E.jb, vA * (1 - seg(t, C.four - 0.2, C.four + 0.1))); pop(E.jc, 860, 1060, 1, t, 0.45); mul(E.jc, vA * (1 - seg(t, C.four - 0.2, C.four + 0.1)));
        pop(E.bang, 540, 980, 1, t, C.other + 0.1); mul(E.bang, 1 - seg(t, C.four - 0.3, C.four));
        const sp = sg(t, C.less, C.less + 0.8);
        pop(E.bar, 540, 760, 1, t, C.four - 0.2); mul(E.bar, vA);
        at(E.s1, lerp(470, 330, sp), 760, 1, seg(t, C.four - 0.2, C.four) * vA); at(E.s2, lerp(610, 750, sp), 760, 1, seg(t, C.four - 0.2, C.four) * vA);
        pop(E.idea, 540, 870, 1, t, C.less + 0.6); mul(E.idea, vA);
        pop(E.fourt, 540, 580, 1, t, C.four - 0.1); mul(E.fourt, vA);
        pop(E.clk, 300, 1010, 1, t, C.two - 0.15); mul(E.clk, vA); pop(E.ct, 640, 1010, 1, t, C.two - 0.15); fadeIn(E.ct, '.k1', t, C.two - 0.15); mul(E.ct, vA);
        formRender(t, E, V, 4, Object.assign(fc, { bB, bC }));
        vis(E.est, +E.est.style.opacity);
        win(E.tC, 540, 330, 1, t, tD + 0.1); pop(E.m1, 540, 620, 1, t, tD + 0.15); pop(E.m2, 540, 900, 1, t, tD + 0.3);
        pop(E.as, 540, 1090, 1, t, C.assume - 0.2); pop(E.cond, 540, 1220, 1, t, C.next - 0.15);
      }
    },
  });

  // =========================================================================================== 5 Cost of Delay, but also: when can it start? the rail before opening vs talking to customers
  scene('s5', {
    people: { ld: 'lead', ow: 'owner' },
    cues: (T) => ({ cost: T('ต้นทุน'), start: T('เริ่มได้'), rail: T('ย้ายบัตรทำได้', 'ทำได้'), open: T('ก่อนเปิด'), appt: T('ส่วนเปลี่ยนนัด', 'เปลี่ยนนัด'), talk: T('คุยกับลูกค้า'), try: T('ร้านจึงลอง', 'ลองย้าย'), meas: T('วัดผลจริง', 'วัดผล') }),
    body(V) {
      const cw = V ? 800 : 700, ch = V ? 210 : 290;
      const CARD = (k, name, num, ok, okc) => (k === 1 ? RC(cw, ch, '#fff', INK, 7, 26) : RC(cw, ch, '#fff', INK, 7, 26, 0, 0, DASH)) +
        '<g transform="translate(' + (-cw / 2 + 64) + ' ' + (-ch / 2 + 62) + ')">' + MK(k, 22) + '</g>' + TX(name, V ? 58 : 58, INK, 'start', -cw / 2 + 108, -ch / 2 + 62) +
        (V ? TX('คาดการณ์ ' + num + ' นาทีรวม', 34, GREY, 'end', cw / 2 - 40, -ch / 2 + 62, 600) : TX('คาดการณ์ ' + num + ' นาทีรวม', 42, MUTE, 'start', -cw / 2 + 64, -ch / 2 + 136, 600)) +
        '<g class="ok" style="opacity:0">' + TX(ok, V ? 54 : 52, okc, 'middle', 0, ch / 2 - (V ? 62 : 72)) + '</g>';
      return { svg:
        G('nm', TX('Cost of Delay', V ? 100 : 104)) + G('nms', TX('ต้นทุนของการเลื่อนงาน', V ? 58 : 52, MUTE, 'middle', 0, 0, 600)) + G('tW', TX('แต่เริ่มได้เมื่อไหร่?', V ? 64 : 62, RED)) +
        G('c1', CARD(1, 'ย้ายบัตร', '60', 'ก่อนเปิด เริ่มทดลองได้', GREEN)) + G('c2', CARD(2, 'ปรับนัด', '40', 'ต้องคุยลูกค้าก่อน', ORANGE)) +
        G('tgt', '<rect x="-200" y="-24" width="400" height="48" rx="14" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-dasharray="12 9"/>') +
        PS('ld', 'lead') + G('rail', RAIL(V ? 640 : 340)) + PS('ow', 'owner') + G('ph', PHONE(V ? 5.2 : 4.0, V ? 50 : 42, ['ต้องคุย', 'นัดลูกค้า'], 'ยังไม่ยืนยัน')) +
        (V ? G('hR', HAND(SL('lead'), SK('lead'))) + G('hP', HAND(SL('owner'), SK('owner'))) : '') +
        G('ring', RC(V ? 860 : 760, V ? 270 : 330, 'none', GREEN, 9, 34)) + G('try', PILL('ลองก่อน', V ? 52 : 46, GREEN, '#fff')) + G('mz', TX('เริ่มได้ แล้ววัดผล', V ? 64 : 54, GREEN)) };
    },
    render(t, E, C, V, S) {
      const { ld, ow } = S.p, tB = C.start - 0.25;
      if (!V) {
        // the name when the voice names the cost, then it moves to a corner
        const mv = sg(t, tB - 0.2, tB + 0.3);
        pop(E.nm, lerp(960, 260, mv), lerp(110, 80, mv), lerp(1, 0.5, mv), t, C.cost - 0.25); pop(E.nms, 960, 205, 1, t, C.cost); mul(E.nms, 1 - seg(t, tB - 0.3, tB));
        pop(E.tW, 1100, 100, 1, t, tB + 0.1);
        pop(E.c1, 520, 380, 1, t, 0.25); pop(E.c2, 1400, 380, 1, t, 0.4); vis(q(E.c1, '.ok'), seg(t, C.open - 0.15, C.open + 0.15)); vis(q(E.c2, '.ok'), seg(t, C.talk - 0.15, C.talk + 0.15));
        mul(E.c2, 1 - 0.45 * seg(t, C.try, C.try + 0.4));
        // left: the lead lifts the new rail into place before opening (the action of option 1)
        stand(ld, 330, 1040, 1.1, 1, t, seg(t, 0, 0.3));
        const ry = lerp(820, 720, sg(t, C.rail, C.open + 0.4));
        const ru = sg(t, C.rail - 0.5, C.rail);
        arm(ld, 1, ru, 468, ry + 8); ld.rest(0, 0);
        pop(E.rail, 640, ry, 1, t, C.rail - 0.3); pop(E.tgt, 640, 720, 1, t, C.rail - 0.3); mul(E.tgt, 1 - seg(t, C.open + 0.3, C.open + 0.6));
        ld.lookAt(t < C.rail - 0.5 ? 520 : 640, t < C.rail - 0.5 ? 380 : ry); ld.face('smile', 0, 0);
        // right: the owner looks at both options, then the phone: "ต้องคุยนัดลูกค้า" (nothing is confirmed)
        stand(ow, 1560, 1040, 1.1, -1, t, seg(t, 0, 0.3));
        const pu = sg(t, C.appt - 0.4, C.appt);
        const hp = arm(ow, 1, pu, 1375, 860); ow.rest(0, 0);
        pop(E.ph, 1360, 790, 1, t, C.appt - 0.1, 0); void hp;
        const lk = t < C.appt ? (Math.sin(t * 1.6) > 0 ? 520 : 1400) : 1360;
        ow.lookAt(lk, t < C.appt ? 380 : 760); ow.face(t < C.try ? 'flat' : 'smile', t > C.start && t < C.appt ? 1 : 0, 0);
        // the choice: try option 1 first, then measure (no win/lose sticker)
        pop(E.ring, 520, 380, 1, t, C.try - 0.1); pop(E.try, 820, 230, 1, t, C.try);
        pop(E.mz, 560, 602, 1, t, C.meas - 0.15);
      } else {
        // 9:16  A: the name + the two numbers receding + "แต่เริ่มได้เมื่อไหร่?"; B: the hand fits the rail; C: the phone; D: the circled option
        const tBb = C.rail - 0.15, tCc = C.appt - 0.15, tDd = C.try - 0.15;
        const vA = 1 - seg(t, tBb - 0.3, tBb), vB = seg(t, tBb, tBb + 0.3) * (1 - seg(t, tCc - 0.3, tCc)), vC = seg(t, tCc, tCc + 0.3) * (1 - seg(t, tDd - 0.3, tDd)), vD = seg(t, tDd, tDd + 0.3);
        pop(E.nm, 540, 330, 1, t, C.cost - 0.25); mul(E.nm, vA); pop(E.nms, 540, 430, 1, t, C.cost); mul(E.nms, vA);
        const cY1 = t < tDd ? 640 : 640, cY2 = t < tDd ? 880 : 900;
        pop(E.c1, 540, cY1, 1, t, 0.25); pop(E.c2, 540, cY2, 1, t, 0.4);
        mul(E.c1, vA + vD); mul(E.c2, (vA + vD) * (1 - 0.55 * seg(t, C.try, C.try + 0.4)));
        vis(q(E.c1, '.ok'), seg(t, C.open - 0.15, C.open + 0.15)); vis(q(E.c2, '.ok'), seg(t, C.talk - 0.15, C.talk + 0.15));
        pop(E.tW, 540, 1080, 1, t, tB + 0.1); mul(E.tW, vA);
        stand(ow, 540, 1620, 1.25, 1, t, seg(t, 0, 0.3) * vA); rest(ow); ow.lookAt(540, t < tB ? 640 : 880); ow.face('flat', t > tB ? 1 : 0, 0);
        // B: the lead's hand lifts the rail into its new place (before opening)
        const ry = lerp(960, 820, sg(t, tBb + 0.1, C.open + 0.3));
        pop(E.tgt, 540, 820, 1.6, t, tBb); mul(E.tgt, vB * (1 - seg(t, C.open + 0.2, C.open + 0.5)));
        pop(E.rail, 540, ry, 1, t, tBb); mul(E.rail, vB);
        at(E.hR, 330, ry + 56, 0.9, vB, 25);
        // C: the phone: "ต้องคุยนัดลูกค้า", held by the owner's hand (no appointment confirmed)
        pop(E.ph, 540, 830, 1, t, tCc); mul(E.ph, vC); at(E.hP, 610, 1120, 0.95, vC, -25);
        // big captions for B and C (the same text as the cards' status lines, shown once at a time)
        // D: the circled option, the lead holds the rail at the bottom
        pop(E.ring, 540, cY1, 1, t, C.try - 0.1); mul(E.ring, vD); pop(E.try, 540, cY1 - 165, 1, t, C.try); mul(E.try, vD);
        pop(E.mz, 540, 1080, 1, t, C.meas - 0.15); mul(E.mz, vD);
        stand(ld, 540, 1620, 1.25, 1, t, vD); const rh = 1620 - 290; arm(ld, 0, 1, 440, rh); arm(ld, 1, 1, 640, rh); ld.lookAt(540, 700); ld.face('smile', 0, 0);
        if (t > tDd) { pl(E.rail, 540, rh - 6, 0.36); vis(E.rail, vD); }
        // in B and C the status line of the card is the caption: show the card alone, small, at the top
        if (t > tBb && t < tCc) { pl(E.c1, 540, 380, 0.85); vis(E.c1, vB); }
        if (t > tCc && t < tDd) { pl(E.c2, 540, 380, 0.85); vis(E.c2, vC); }
      }
    },
  });

  // =========================================================================================== 6 the log, the first ticket on the new rail, both waiters see it — nobody takes the plate (EP23 starts here)
  scene('s6', {
    people: { ch: 'chef', ld: 'lead', wa: 'waiter_a', wb: 'waiter_b' },
    cues: (T) => ({ log: T('ทีมจด'), ready: T('อาหารพร้อม'), hand: T('ถึงมือ'), card: T('บัตรใบแรก'), rail: T('เข้าราง'), newr: T('รางใหม่'), two: T('คนเสิร์ฟสองคน', 'คนเสิร์ฟ'), turn: T('หันมา'), see: T('เห็นพร้อมกัน'), seen: T('เห็นแล้ว'), who: T('มีคนรับ'), yet: T('หรือยัง'), name: T('เข็มทิศ') }),
    body(V) {
      return { svg:
        G('tA', TX('จดเวลา: อาหารพร้อม → ถึงมือ', V ? 58 : 60)) + G('tB', TX('บัตรใบแรก เข้ารางใหม่', V ? 70 : 62)) + G('tC', TX('หันมาเห็นพร้อมกัน', V ? 72 : 62)) +
        G('tD', TX(TSP('d1', 'เห็นแล้ว ') + TSP('d2', 'ใครรับ?', RED), V ? 80 : 70)) +
        PS('ch', 'chef') + G('pass', passSVG(V ? 600 : 760, 'จุดส่งอาหาร', V ? 0 : -170)) + G('plate', R.plate('pp')) + G('tk', TKSVG()) + G('nr', TAG('รางใหม่', V ? 44 : 38, FILG)) +
        G('sl', LN('a') + LN('b')) + PS('wa', 'waiter_a') + PS('wb', 'waiter_b') + PS('ld', 'lead') + G('log', LOG()) + G('pen', R.pen('px')) +
        (V ? G('hC', HAND(SL('chef'), SK('chef'))) : '') + G('qa', TX('?', 84, RED)) + G('qb', TX('?', 84, RED)),
        html: veilHTML + KIT.nextCard(V, 'cl-next', 'Retrospective', 'เห็นบัตรทั้งคู่ แล้วใครยกจาน?') + KIT.siteBlock(V, 'Lean Product Development · Don Reinertsen') };
    },
    render(t, E, C, V, S) {
      const { ch, ld, wa, wb } = S.p, tE = C.name - 0.55, tB0 = C.card - 0.2, tC0 = C.turn - 0.1, tD0 = C.seen - 0.1;
      const TP = V ? [540, 330] : [960, 110];
      win(E.tA, TP[0], TP[1], 1, t, C.log - 0.2, tB0 - 0.3); win(E.tB, TP[0], TP[1], 1, t, tB0, tC0 - 0.3); win(E.tC, TP[0], TP[1], 1, t, tC0, tD0 - 0.3);
      win(E.tD, TP[0], TP[1], 1, t, tD0); fadeIn(E.tD, '.d1', t, tD0); fadeIn(E.tD, '.d2', t, C.who - 0.15);
      const put = C.rail;   // the ticket clips onto the rail on "เข้าราง"
      const lk = t >= C.seen - 0.05 && t < C.who + 0.2;
      if (!V) {
        // 16:9  final positions = EP23 s1: pass (820, 760), ticket x 720, plate x 1060; chef 470; waiter_a 1300; waiter_b 1580
        const P = { x: 820, y: 760, s: 1 }, top = P.y + TKTOP, TKX = 720, PX = 1060;
        pl(E.pass, P.x, P.y, 1); vis(E.pass, seg(t, 0, 0.3));
        // the chef: brings the ready plate to the pass on "อาหารพร้อม", walks back left, clips the first ticket
        const cx = ch.move(t, [[0, 960], [C.ready + 0.6, 960], [C.ready + 1.9, 470]], 900, [[0, 1], [C.ready + 0.6, -1], [C.ready + 1.95, 1]], { s: 1.05 }).x; ch.show(seg(t, 0, 0.3)); ch.blink(t);
        const pp = sg(t, C.ready - 0.4, C.ready);
        if (t < C.ready + 0.6) { const hp = arm(ch, 1, 1, lerp(1020, PX - 20, pp), lerp(760, P.y - 10, pp)); arm(ch, 0, 1 - pp, 990, 770); pop(E.plate, t < C.ready ? hp[0] + 30 : PX, t < C.ready ? hp[1] - 12 : P.y - 12, 1.5, t, 0.05); }
        else { pop(E.plate, PX, P.y - 12, 1.5); }
        const hp = sg(t, put - 0.55, put), tkx = lerp(TKX - 30, TKX, hp), tky = lerp(top + 46, top, hp);
        const u = sg(t, put - 0.95, put - 0.55) * (1 - sg(t, put + 0.35, put + 0.75));
        if (t > C.ready + 0.6) { arm(ch, 1, u, tkx - 90, tky + 92); ch.rest(0, 0); }
        pop(E.tk, tkx, tky, 1, t, put - 0.58);
        pop(E.nr, P.x + 180, top - 60, 1, t, C.newr - 0.1); mul(E.nr, 1 - seg(t, C.two - 0.3, C.two));
        ch.lookAt(t < C.ready + 0.6 ? PX : (t < C.who ? TKX : PX), t < C.ready + 0.6 ? P.y : (t < C.who ? top + 90 : P.y)); ch.face(t > C.who ? 'worry' : 'flat', t > C.who ? 1 : 0, 0); void cx;
        // the lead writes the two events (no clock times): ready = written, "ถึงมือ" = still empty; then walks off right
        const lx = ld.move(t, [[0, 1650], [tB0 - 0.1, 1650], [tB0 + 0.9, 1740]], 1040, [[0, -1], [tB0 - 0.1, 1]], { s: 1.05 }).x, ldOut = 1 - seg(t, tB0 + 0.05, tB0 + 0.45); ld.show(seg(t, 0, 0.3) * ldOut); ld.blink(t);   // fades out well before the right edge
        const LP = [lx - 210 * (t < tB0 ? 1 : -1) * (t < tB0 ? 1 : 0) + (t < tB0 ? 0 : 160), 700];
        if (t < tB0 - 0.1) { arm(ld, 0, 1, LP[0] + 90, LP[1] + 150); const hpen = arm(ld, 1, 1, LP[0] + lerp(-90, 40, sg(t, C.ready, C.hand)) + Math.sin(t * 16) * 6, LP[1] + lerp(-10, 10, sg(t, C.ready, C.hand))); pop(E.pen, hpen[0], hpen[1], 1, t, 0.3); }
        else { arm(ld, 1, 1, lx + 60, 880); ld.rest(0, 0); vis(E.pen, 0); }
        pop(E.log, t < tB0 - 0.1 ? LP[0] : lx + 70, t < tB0 - 0.1 ? LP[1] : 870, t < tB0 - 0.1 ? 1 : 0.55, t, 0.2); mul(E.log, ldOut); mul(E.pen, ldOut);
        vis(q(E.log, '.m0'), seg(t, C.ready + 0.1, C.ready + 0.4)); vis(q(E.log, '.m1'), seg(t, C.hand + 0.1, C.hand + 0.4));
        ld.lookAt(LP[0], LP[1]); ld.face('flat', 0, 0);
        // the two waiters: busy facing right, turn together on "หันมา", look at each other on "เห็นแล้ว", nobody takes the plate
        const WA = [1300, 1050, 1.15], WB = [1580, 930, 1.05], vW = seg(t, tB0 + 1.0, tB0 + 1.4), turned = t >= C.turn;
        stand(wa, WA[0], WA[1], WA[2], turned ? (lk ? 1 : -1) : 1, t, vW); stand(wb, WB[0], WB[1], WB[2], turned ? -1 : 1, t, vW); rest(wa); rest(wb);
        const tc = [TKX, top + 90];
        if (!turned) { wa.lookAt(1900, 760); wb.lookAt(1900, 700); } else if (lk) { wa.lookAt(...head(wb)); wb.lookAt(...head(wa)); } else if (t < C.who + 0.2) { wa.lookAt(...tc); wb.lookAt(...tc); } else { wa.lookAt(PX, P.y); wb.lookAt(PX, P.y); }
        const fW = t > C.who ? 'worry' : (lk ? 'flat' : 'smile'); wa.face(fW, lk || t > C.who ? 1 : 0, 0); wb.face(fW, lk || t > C.who ? 1 : 0, 0);
        setL(E.sl, 'a', head(wa, -20), tc); setL(E.sl, 'b', head(wb, -20), tc); vis(E.sl, (turned && !lk && t < C.who + 0.2 ? seg(t, C.see - 0.2, C.see + 0.1) : 0) * 0.9);
        const ha = head(wa), hb = head(wb);
        pop(E.qa, ha[0], ha[1] - 120 * WA[2], 1, t, C.seen); mul(E.qa, 1 - seg(t, C.who + 0.1, C.who + 0.3));
        pop(E.qb, hb[0], hb[1] - 120 * WB[2], 1, t, C.seen + 0.15); mul(E.qb, 1 - seg(t, C.who + 0.1, C.who + 0.3));
      } else {
        // 9:16  A: the log held up by the lead; B: close-up, the chef's hand clips the ticket (plate already on the pass); C: EP23 s1 layout, three people
        const tBv = tB0 - 0.1, tCv = C.two - 0.15, vA = 1 - seg(t, tBv - 0.3, tBv), inB = t >= tBv && t < tCv, vC = t >= tCv ? 1 : 0;
        stand(ld, 540, 1600, 1.3, 1, t, seg(t, 0, 0.3) * vA);
        const LG = [540, 760]; rest(ld);
        pop(E.log, LG[0], LG[1], 1.6, t, 0.2); mul(E.log, vA); vis(q(E.log, '.m0'), seg(t, C.ready + 0.1, C.ready + 0.4)); vis(q(E.log, '.m1'), seg(t, C.hand + 0.1, C.hand + 0.4));
        ld.lookAt(540, 800); ld.face('flat', 0, 0); vis(E.pen, 0);
        // the shared geometry of the pass (wide) and its close-up (zoom around x 545, y 700, factor 1.6) = EP23 s1: ticket x 370, plate x 720 (between the chef and waiter_a)
        const PW = { x: 540, y: 880, s: 1.25 }, topW = PW.y + TKTOP * PW.s, TKX = 370, PX = 720, zk = 1.6;
        const Z = (x, y) => inB ? [540 + (x - 545) * zk, 820 + (y - 700) * zk] : [x, y], zs = inB ? zk : 1;
        const pz = Z(PW.x, PW.y); pl(E.pass, pz[0], pz[1], PW.s * zs); vis(E.pass, inB || vC ? 1 : 0);
        const plz = Z(PX, PW.y - 12 * PW.s); pop(E.plate, plz[0], plz[1], 1.5 * PW.s * zs); vis(E.plate, inB || vC ? 1 : 0);
        const hp = sg(t, put - 0.55, put), tk = Z(lerp(TKX - 30, TKX, hp), lerp(topW + 46 * PW.s, topW, hp));
        pl(E.tk, tk[0], tk[1], PW.s * zs); vis(E.tk, inB ? seg(t, put - 0.6, put - 0.5) : vC);
        const hu = sg(t, put - 0.75, put - 0.45) * (1 - sg(t, put + 0.3, put + 0.8));
        at(E.hC, tk[0] - 40 - (1 - hu) * 260, tk[1] + 180 * PW.s * zs + 40 + (1 - hu) * 200, 1, inB && hu > 0.01 ? 1 : 0, 28);
        const nrz = Z(PW.x + 190, topW - 62); pop(E.nr, nrz[0], nrz[1], 1, t, C.newr - 0.1); mul(E.nr, inB ? 1 : 0);
        // C: EP23 s1 positions (chef 165/1050, waiter_a 720/1590, waiter_b 935/1500); the plate stays between the chef and waiter_a
        stand(ch, 165, 1050, 1.15, 1, t, vC); rest(ch); ch.lookAt(t < C.who ? TKX : PX, t < C.who ? topW + 90 * PW.s : PW.y); ch.face(t > C.who ? 'worry' : 'flat', t > C.who ? 1 : 0, 0);
        const turned = t >= C.turn, WA = [720, 1590, 1.2], WB = [935, 1500, 1.1];
        stand(wa, WA[0], WA[1], WA[2], turned ? (lk ? 1 : -1) : 1, t, vC); stand(wb, WB[0], WB[1], WB[2], turned ? -1 : 1, t, vC); rest(wa); rest(wb);
        const tc = [TKX, topW + 90 * PW.s];
        if (!turned) { wa.lookAt(1200, 1350); wb.lookAt(1200, 1250); } else if (lk) { wa.lookAt(...head(wb)); wb.lookAt(...head(wa)); } else if (t < C.who + 0.2) { wa.lookAt(...tc); wb.lookAt(...tc); } else { wa.lookAt(PX, PW.y); wb.lookAt(PX, PW.y); }
        const fW = t > C.who ? 'worry' : (lk ? 'flat' : 'smile'); wa.face(fW, lk || t > C.who ? 1 : 0, 0); wb.face(fW, lk || t > C.who ? 1 : 0, 0);
        setL(E.sl, 'a', head(wa, -20), tc); setL(E.sl, 'b', head(wb, -20), tc); vis(E.sl, vC * (turned && !lk && t < C.who + 0.2 ? seg(t, C.see - 0.2, C.see + 0.1) : 0) * 0.9);
        const ha = head(wa), hb = head(wb);
        pop(E.qa, ha[0], ha[1] - 120 * WA[2], 1, t, C.seen); mul(E.qa, vC * (1 - seg(t, C.who + 0.1, C.who + 0.3)));
        pop(E.qb, hb[0], hb[1] - 120 * WB[2], 1, t, C.seen + 0.15); mul(E.qb, vC * (1 - seg(t, C.who + 0.1, C.who + 0.3)));
      }
      // end: veil, next episode (EP23), site block — only after the voice has told the action
      S.host.querySelector('.endc').style.opacity = seg(t, tE, tE + 0.4).toFixed(2);
      KIT.endRender(S.host, t, V, tE + 0.05, C.name - 0.3, C.name);
    },
  });

  R.mount();
})();
