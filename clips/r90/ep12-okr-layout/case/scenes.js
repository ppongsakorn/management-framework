/* OKR, episode 12 — LAYOUT-FOCUS v1 (same voice, script and numbers as review-character-v1; only the picture is redesigned, after the EP16 layout-focus prototype).
   The two ratios are composed separately in flat screen coordinates (no camera, no shop room): one focus per beat.
   16:9  left = what is done / the table of key results, right = the one thing being spoken about.
   9:16  short title on top, one metric (or one action) large in the middle, the people acting below.
   People: the locked central cast from r90.js (owner, lead, chef, customer_b), shown only while they act with an object.
   Numbers (hypothetical example, labelled "ตัวอย่างสมมติ"): base 30 / 80 / 12 %, 3-month target 45 / 95 / 16 %, result 43 / 96 / 15 %.
   Row two is the share of food served within 15 minutes; only that row meets its target. Nothing says the branch is opened. */
(() => {
  const R = window.R90, CF = window.CF, K = CF.K, { seg, lerp, eio } = K, INK = R.INK, KIT = window.KIT;
  const RED = '#E5402F', GREEN = '#2B7A4B', GREY = '#8A8F99', MUTE = '#5A6270', BLUE = '#245FA6', ORANGE = '#C7791A', DORANGE = '#9A5A10', PAPER = '#FFF4E3';
  const FILG = '#DDF0E4', FILO = '#F8E7CC', YEL = '#FFE680';
  const sg = (t, a, b) => eio(seg(t, a, b));
  const q = (h, s) => h.querySelector(s);

  // ------------------------------------------------------------------------------------------- cue lookup (same rule as r90.js)
  const HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : (console.warn('cue not heard', id, alts), 0.5); };
  };

  // ------------------------------------------------------------------------------------------- drawing helpers (origin of every group = its visual centre)
  const G = (k, inner) => '<g data-g="' + k + '" style="opacity:0">' + inner + '</g>';
  const TX = (s, fs, fill, anchor, x, y, w) => '<text x="' + (x || 0) + '" y="' + ((y || 0) + fs * 0.35).toFixed(1) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + fs + '" font-weight="' + (w || 700) + '" fill="' + (fill || INK) + '">' + s + '</text>';
  const RC = (w, h, fill, stroke, sw, rx, x, y, ex) => '<rect x="' + ((x || 0) - w / 2) + '" y="' + ((y || 0) - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + (rx === undefined ? 20 : rx) + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="' + (sw === undefined ? 6 : sw) + '"' + (ex || '') + '/>';
  const TICK = (x, y, s, col) => '<path d="M' + (x - 18 * s) + ' ' + (y + 2 * s) + ' l' + 12 * s + ' ' + 14 * s + ' l' + 24 * s + ' -' + 30 * s + '" fill="none" stroke="' + (col || GREEN) + '" stroke-width="' + 9 * s + '" stroke-linecap="round" stroke-linejoin="round"/>';
  const CROSS = (x, y, s, col) => '<path d="M' + (x - 13 * s) + ' ' + (y - 13 * s) + ' L' + (x + 13 * s) + ' ' + (y + 13 * s) + ' M' + (x + 13 * s) + ' ' + (y - 13 * s) + ' L' + (x - 13 * s) + ' ' + (y + 13 * s) + '" stroke="' + (col || ORANGE) + '" stroke-width="' + 9 * s + '" stroke-linecap="round"/>';
  const NEQ = (x, y, s, col) => '<path d="M' + (x - 34 * s) + ' ' + (y - 14 * s) + ' H' + (x + 34 * s) + ' M' + (x - 34 * s) + ' ' + (y + 14 * s) + ' H' + (x + 34 * s) + ' M' + (x + 16 * s) + ' ' + (y - 36 * s) + ' L' + (x - 16 * s) + ' ' + (y + 36 * s) + '" stroke="' + (col || RED) + '" stroke-width="' + 10 * s + '" stroke-linecap="round"/>';
  const ARR = (x0, y0, x1, y1, col, sw) => { const a = Math.atan2(y1 - y0, x1 - x0), h = sw * 3.2, p = (d) => [x1 - h * Math.cos(a + d), y1 - h * Math.sin(a + d)], A = p(0.55), B = p(-0.55);
    return '<path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + ' M' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + ' L' + x1 + ' ' + y1 + ' L' + B[0].toFixed(1) + ' ' + B[1].toFixed(1) + '" fill="none" stroke="' + (col || INK) + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  const pl = (el, x, y, s, r) => el.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + (s === undefined ? 1 : s).toFixed(3) + ') rotate(' + (r || 0) + ')');
  const pop = (el, x, y, s, t, t0, r) => R.put(el, x, y, s === undefined ? 1 : s, r || 0, t, t0);
  const mul = (el, f) => { el.style.opacity = Math.max(0, Math.min(1, +el.style.opacity * f)).toFixed(3); };
  const win = (el, x, y, s, t, t0, t1, r) => { pop(el, x, y, s, t, t0, r); if (t1 !== undefined) mul(el, 1 - seg(t, t1, t1 + 0.3)); };
  const hold = (el, x, y, s, t, t0, tEnd) => { pop(el, x, y, s, t, t0); mul(el, 1 - seg(t, tEnd - 0.08, tEnd + 0.06)); };
  const vis = (el, v) => { el.style.opacity = Math.max(0, Math.min(1, v)).toFixed(3); };
  const PS = (k, c) => R.personSVG(k, R.CAST[c]);
  const stand = (p, x, y, s, flip, t, v) => { p.place(x, y, { s, flip, bob: R.bob(t, p.seed) }); p.walk(0, 0); p.show(v === undefined ? 1 : v); p.blink(t); return p; };
  /** move hand i from its rest pose toward a world point by u (0..1) */
  const arm = (p, i, u, wx, wy, bend) => { const r = p.toW(i ? 55 : -55, -112); return p.reachW(i, lerp(r[0], wx, u), lerp(r[1], wy, u), bend === undefined ? (i ? 1 : -1) : bend); };
  const rest = (p) => { p.rest(0, 0); p.rest(1, 0); };
  const exTag = (fs) => G('ex', RC(fs * 7.6, fs * 1.8, '#fff', GREY, 4, fs * 0.9) + TX('ตัวอย่างสมมติ', fs, MUTE, 'middle', 0, 0, 600));
  const STAT = (ok, w, h, fs) => RC(w, h, ok ? FILG : FILO, ok ? GREEN : ORANGE, 6, h / 2) + (ok ? TICK(-w / 2 + h * 0.55, 0, h / 95, GREEN) : CROSS(-w / 2 + h * 0.55, 0, h / 95, ORANGE)) + TX(ok ? 'ถึงเป้า' : 'ยังไม่ถึง', fs, ok ? GREEN : DORANGE, 'middle', h * 0.32, 0);

  // ------------------------------------------------------------------------------------------- props
  const ICON = {
    cust: '<circle cx="0" cy="-14" r="17" fill="#F3CFAE" stroke="' + INK + '" stroke-width="5"/><path d="M-30 30 Q-30 6 0 6 Q30 6 30 30 Z" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><path d="M22 -40 c-10 -10 -18 4 0 16 c18 -12 10 -26 0 -16z" fill="' + RED + '" stroke="' + INK + '" stroke-width="3"/>',
    time: '<circle r="34" fill="#fff" stroke="' + INK + '" stroke-width="6"/><path d="M0 0 V-22 M0 0 L16 8" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>',
    coin: '<circle r="34" fill="#FFC21A" stroke="' + INK + '" stroke-width="6"/><text y="15" text-anchor="middle" font-size="40" font-weight="700" fill="' + INK + '">฿</text>',
  };
  const M = [
    { k: 'cust', name: 'ลูกค้าซื้อซ้ำ', l: ['ลูกค้าซื้อซ้ำ'], b: 30, g: 45, a: 43, ok: false },
    { k: 'time', name: 'สัดส่วนได้อาหารภายใน 15 นาที', l: ['สัดส่วนได้อาหาร', 'ภายใน 15 นาที'], b: 80, g: 95, a: 96, ok: true },
    { k: 'coin', name: 'อัตรากำไร', l: ['อัตรากำไร'], b: 12, g: 16, a: 15, ok: false },
  ];
  const DONE_LBL = ['เมนูใหม่', 'สต็อก', 'ป้ายร้าน', 'ล้างครัว', 'จัดโต๊ะ', 'ตารางกะ', 'อบรม', 'ใบสั่ง'];
  const doneCard = (lbl, w, h, fs) => RC(w, h, '#BFE5CC', INK, 5, 10) + TX(lbl, fs, INK, 'start', -w / 2 + 16, 0) + TICK(w / 2 - 34, 0, 0.8);
  /** the done board: header and a 2 x 4 grid of finished cards; slot 6 (bottom left) is left empty for the card the hand brings in */
  const boardGeo = (w, h) => { const cw = (w - 60) / 2, ch = (h - 100 - 5 * 14) / 4; return { cw, ch, at: (i) => [-w / 2 + 20 + cw / 2 + (i % 2) * (cw + 20), -h / 2 + 100 + ch / 2 + Math.floor(i / 2) * (ch + 14)] }; };
  const boardSVG = (w, h, fs) => { const g = boardGeo(w, h); let s = RC(w, h, '#fff', INK, 7, 22) + '<rect x="' + (-w / 2 + 4) + '" y="' + (-h / 2 + 4) + '" width="' + (w - 8) + '" height="78" rx="18" fill="#BFE5CC"/>' + TX('งานเสร็จ', fs + 8, INK, 'middle', -20, -h / 2 + 42) + TICK(fs * 2.6, -h / 2 + 42, 1);
    DONE_LBL.forEach((l, i) => { const p = g.at(i); s += i === 6 ? '<rect x="' + (p[0] - g.cw / 2) + '" y="' + (p[1] - g.ch / 2) + '" width="' + g.cw + '" height="' + g.ch + '" rx="10" fill="none" stroke="' + GREY + '" stroke-width="4" stroke-dasharray="12 10"/>' : '<g transform="translate(' + p[0] + ' ' + p[1] + ')">' + doneCard(l, g.cw, g.ch, fs) + '</g>'; });
    return s; };
  /** an empty regular's table, origin at floor centre, table top at y -194: chair, two cups, small tent card with a heart */
  const tableSVG = (cups) => '<g transform="translate(170 0) scale(-1 1)"><rect x="-6" y="-190" width="14" height="190" rx="5" fill="#7A5A3A"/><rect x="-44" y="-112" width="86" height="16" rx="6" fill="#8F623B" stroke="' + INK + '" stroke-width="4"/><rect x="-44" y="-96" width="12" height="96" fill="#7A5A3A"/><rect x="30" y="-96" width="12" height="96" fill="#7A5A3A"/></g>' +
    '<g transform="translate(0 -180)"><rect x="-120" y="-14" width="240" height="22" rx="8" fill="#B98B5E" stroke="' + INK + '" stroke-width="6"/><rect x="-100" y="8" width="16" height="172" fill="#8F623B"/><rect x="84" y="8" width="16" height="172" fill="#8F623B"/>' +
    (cups ? '<rect x="-80" y="-44" width="34" height="30" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="46" y="-44" width="34" height="30" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' : '') +
    '<path d="M-16 -14 L0 -62 L16 -14 Z" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/><path d="M0 -32 c-8 -8 -14 4 0 12 c14 -8 8 -20 0 -12z" fill="' + RED + '"/></g><rect x="-150" y="-4" width="300" height="8" rx="4" fill="rgba(0,0,0,.12)"/>';
  /** an open notebook; kind 'flat' = profit line that does not rise, 'bars' = three result bars */
  const bookSVG = (w, h, kind, title) => { const x0 = 14, x1 = w / 2 - 22, y0 = -h / 2 + 34, y1 = h / 2 - 26;
    let s = '<path d="M0 ' + (-h / 2) + ' Q' + (-w / 4) + ' ' + (-h / 2 - 16) + ' ' + (-w / 2) + ' ' + (-h / 2) + ' V' + (h / 2) + ' Q' + (-w / 4) + ' ' + (h / 2 - 16) + ' 0 ' + (h / 2) + ' Q' + (w / 4) + ' ' + (h / 2 - 16) + ' ' + (w / 2) + ' ' + (h / 2) + ' V' + (-h / 2) + ' Q' + (w / 4) + ' ' + (-h / 2 - 16) + ' 0 ' + (-h / 2) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/><path d="M0 ' + (-h / 2) + ' V' + (h / 2) + '" stroke="' + INK + '" stroke-width="5"/>';
    s += TX(title, Math.round(h * 0.17), INK, 'middle', -w / 4, -h / 2 + h * 0.26) + [0, 1, 2].map((i) => '<rect x="' + (-w / 2 + 26) + '" y="' + (-h / 2 + h * (0.46 + i * 0.15)) + '" width="' + (w / 2 - 52 - i * 18) + '" height="9" rx="4" fill="#B9AFA2"/>').join('');
    s += '<path d="M' + x0 + ' ' + y0 + ' V' + y1 + ' H' + x1 + '" stroke="' + INK + '" stroke-width="4" fill="none"/>';
    if (kind === 'flat') s += '<path d="M' + (x0 + 10) + ' ' + (y0 + (y1 - y0) * 0.55) + ' L' + (x0 + (x1 - x0) * 0.35) + ' ' + (y0 + (y1 - y0) * 0.5) + ' L' + (x0 + (x1 - x0) * 0.6) + ' ' + (y0 + (y1 - y0) * 0.58) + ' L' + (x1 - 6) + ' ' + (y0 + (y1 - y0) * 0.55) + '" stroke="' + RED + '" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
    else { const bw = (x1 - x0 - 40) / 3; [0.55, 0.85, 0.5].forEach((v, i) => { s += '<rect x="' + (x0 + 12 + i * (bw + 8)) + '" y="' + (y1 - (y1 - y0) * v) + '" width="' + bw + '" height="' + (y1 - y0) * v + '" fill="' + ['#BFD6F2', '#BFE5CC', '#FFE680'][i] + '" stroke="' + INK + '" stroke-width="3"/>'; }); }
    return s; };
  const doneStack = (w, h, fs) => '<g transform="translate(14 -14) rotate(5)">' + doneCard('', w, h, fs) + '</g><g transform="translate(7 -7) rotate(2)">' + doneCard('', w, h, fs) + '</g>' + doneCard('งานเสร็จ', w, h, fs);
  const photoSVG = () => '<rect x="-62" y="-48" width="124" height="96" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="-54" y="-40" width="108" height="66" fill="#CFE6F2"/><rect x="-36" y="-14" width="72" height="40" fill="#E2B57A" stroke="' + INK + '" stroke-width="3"/><path d="M-42 -14 H42 L34 -28 H-34 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="3"/><rect x="-8" y="2" width="16" height="24" fill="#8F623B"/><rect x="22" y="-8" width="32" height="20" rx="3" fill="#FFE680" stroke="' + INK + '" stroke-width="2"/>' + TX('เช่า', 14, INK, 'middle', 38, 2);
  const clipSVG = () => '<rect x="-66" y="-90" width="132" height="180" rx="10" fill="#B98B5E" stroke="' + INK + '" stroke-width="5"/><rect x="-54" y="-74" width="108" height="152" rx="4" fill="' + PAPER + '"/><rect x="-28" y="-100" width="56" height="22" rx="6" fill="' + INK + '"/>' + TX('คุณภาพ', 24, INK, 'middle', 0, -48) +
    ['รสชาติ', 'เวลารอ', 'ไม่มีเจ้าของ'].map((l, i) => '<rect x="-46" y="' + (-22 + i * 32) + '" width="20" height="20" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + TX(l, 17, INK, 'start', -18, -12 + i * 32)).join('');
  const cloudSVG = (w, h) => { const c = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; return '<g fill="#fff" stroke="' + INK + '" stroke-width="6">' + c(-w * 0.3, 0, h * 0.42) + c(w * 0.3, 0, h * 0.42) + c(0, -h * 0.18, h * 0.5) + c(0, h * 0.16, h * 0.42) + '</g><g fill="#fff">' + c(-w * 0.3, 0, h * 0.42 - 3) + c(w * 0.3, 0, h * 0.42 - 3) + c(0, -h * 0.18, h * 0.5 - 3) + c(0, h * 0.16, h * 0.42 - 3) + '</g>' + c(-w * 0.42, h * 0.62, 16).replace('/>', ' fill="#fff" stroke="' + INK + '" stroke-width="5"/>') + c(-w * 0.52, h * 0.85, 9).replace('/>', ' fill="#fff" stroke="' + INK + '" stroke-width="4"/>'); };
  const doorSVG = () => '<rect x="-92" y="-372" width="184" height="372" fill="#8F623B" stroke="' + INK + '" stroke-width="6"/><rect x="-74" y="-356" width="148" height="356" fill="#CFE6F2"/><path d="M-74 -356 L-24 -330 V-26 L-74 0 Z" fill="#B98B5E" stroke="' + INK + '" stroke-width="5"/>';
  const flagSVG = () => '<path d="M0 0 V-96" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M0 -96 L58 -76 L0 -56 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>';
  const chipSVG = (k, r) => '<circle r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="6"/><g transform="scale(' + (r / 56).toFixed(2) + ')">' + ICON[k] + '</g><circle cx="' + r * 0.72 + '" cy="' + -r * 0.72 + '" r="' + r * 0.34 + '" fill="' + YEL + '" stroke="' + INK + '" stroke-width="4"/>' + TX('?', Math.round(r * 0.46), INK, 'middle', r * 0.72, -r * 0.72);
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

  /** cover only (window.__cover set by cover.mjs, never in the video): finished work on the left / above, the empty regular's table and a flat profit book on the right / below */
  function cover(E, V, S, g, bw, bh, t) {
    const { ld, ow } = S.p, all = ['tA', 'tB', 'stk', 'tlab'], s = V ? 0.74 : 0.8; all.forEach((k) => vis(E[k], 0));
    const B = V ? [540, 930] : [560, 690], sl = g.at(6);
    pl(E.board, B[0], B[1], s); vis(E.board, 1); pl(E.mv, B[0] + sl[0] * s, B[1] + sl[1] * s, s); vis(E.mv, 1); vis(q(E.mv, '.mvtk'), 1);
    if (V) {
      ld.show(0);
      pl(E.neq, 540, 1260, 1.0); vis(E.neq, 1);
      pl(E.tbl, 370, 1760, 1.05); vis(E.tbl, 1);
      stand(ow, 860, 1790, 1.0, -1, t, 1); arm(ow, 1, 1, 750, 1560); ow.rest(0, 0); ow.lookAt(370, 1560); ow.face('worry', 1, 0);
      pl(E.book, 690, 1540, 0.9); vis(E.book, 1);
    } else {
      stand(ld, 170, 1040, 1.0, 1, t, 1); arm(ld, 1, 1, B[0] + sl[0] * s - 20, B[1] + sl[1] * s + 10); ld.rest(0, 0); ld.lookAt(B[0], B[1]); ld.face('smile', 0, 0);
      pl(E.neq, 985, 700, 1.0); vis(E.neq, 1);
      pl(E.tbl, 1340, 1030, 1.2); vis(E.tbl, 1);
      stand(ow, 1790, 1040, 1.1, -1, t, 1); arm(ow, 1, 1, 1700, 840); ow.rest(0, 0); ow.lookAt(1340, 800); ow.face('worry', 1, 0);
      pl(E.book, 1580, 800, 1); vis(E.book, 1);
    }
  }

  // =========================================================================================== 1 hook: a hand closes one more card on a full "done" board, the regular's table stays empty, the profit book stays flat
  scene('hook', {
    people: { ld: 'lead', ow: 'owner' },
    cues: (T) => ({ done: T('งานเสร็จ'), full: T('เต็มกระดาน'), few: T('ลูกค้ากลับมาน้อย', 'กลับมาน้อย'), profit: T('กำไร'), lots: T('เราทำได้เยอะ', 'ทำได้เยอะ'), notyet: T('ยังไม่ได้ทำ'), goal: T('เป้าหมาย') }),
    body(V) {
      const bw = V ? 760 : 640, bh = V ? 620 : 560, fs = V ? 32 : 30;
      const sticker = V
        ? RC(820, 560, '#fff', INK, 8, 30) + TX('งานเสร็จ', 110, INK, 'middle', 0, -150) + NEQ(0, 0, 1.5) + TX('ผลถึงเป้า', 110, RED, 'middle', 0, 150)
        : RC(1180, 210, '#fff', INK, 8, 30) + TX('งานเสร็จ', 96, INK, 'end', -90, 0) + NEQ(0, 0, 1.3) + TX('ผลถึงเป้า', 96, RED, 'start', 90, 0);
      return { svg:
        G('tA', TX('งานเสร็จเต็มกระดาน', V ? 76 : 60, INK)) + G('tB', TX(V ? 'แต่ลูกค้ากลับมาน้อย' : 'ลูกค้ากลับมาน้อย', V ? 76 : 60, INK)) +
        G('board', boardSVG(bw, bh, fs)) + G('tbl', tableSVG(true)) + G('tlab', TX('โต๊ะลูกค้าประจำ', V ? 44 : 38, MUTE, 'middle', 0, 0, 600)) +
        PS('ld', 'lead') + G('mv', doneCard('อบรม', boardGeo(bw, bh).cw, boardGeo(bw, bh).ch, fs).replace(TICK(boardGeo(bw, bh).cw / 2 - 34, 0, 0.8), '') + '<g class="mvtk">' + TICK(boardGeo(bw, bh).cw / 2 - 34, 0, 0.8) + '</g>') +
        PS('ow', 'owner') + G('book', bookSVG(280, 190, 'flat', 'กำไร')) + G('stk', sticker) + G('neq', NEQ(0, 0, 2.4)) };
    },
    render(t, E, C, V, S) {
      const { ld, ow } = S.p, bw = V ? 760 : 640, bh = V ? 620 : 560, g = boardGeo(bw, bh);
      const BC = V ? [600, 860] : [640, 450], slot = g.at(6), SX = BC[0] + slot[0], SY = BC[1] + slot[1];
      const tB0 = C.few - 0.35, tC0 = C.lots - 0.3, tS = C.notyet - 0.3;
      // ---- the done board and the hand that brings in the last card
      const lx = V ? 160 : 230, ly = V ? 1300 : 1010, ls = 1.15;
      const u = sg(t, 0.05, 0.3) * (1 - sg(t, 1.4, 1.8)), mvP = sg(t, 0.15, C.full - 0.05), hold = [lerp(V ? 300 : 330, SX - g.cw / 2 + 30, mvP), lerp(V ? 1160 : 790, SY, mvP)];
      if (V) {
        win(E.tA, 540, 210, 1, t, 0.05, tB0 - 0.3); win(E.tB, 540, 210, 1, t, tB0, tC0 - 0.3);
        const vA = 1 - seg(t, tB0 - 0.3, tB0);
        win(E.board, BC[0], BC[1], 1, t, 0.0); mul(E.board, vA);
        stand(ld, lx, ly, ls, 1, t, vA); arm(ld, 1, u, hold[0] - 6, hold[1] + 10); ld.rest(0, 0); ld.lookAt(SX, SY); ld.face('smile', 0, 0);
        pop(E.mv, hold[0] + g.cw / 2 - 30, hold[1], 1, t, 0.05); mul(E.mv, vA); vis(q(E.mv, '.mvtk'), seg(t, C.full, C.full + 0.2));
        // phase B: the empty regular's table, the owner holds the profit book
        const vB = seg(t, tB0, tB0 + 0.25) * (1 - seg(t, tC0 - 0.3, tC0));
        pop(E.tbl, 420, 1150, 1.7, t, tB0); mul(E.tbl, vB); pop(E.tlab, 420, 700, 1, t, tB0 + 0.2); mul(E.tlab, vB);
        const bk = sg(t, C.profit - 0.5, C.profit);
        stand(ow, 880, 1600, 1.2, -1, t, vB); arm(ow, 1, bk, 790, 1340); ow.rest(0, 0); ow.lookAt(bk > 0.5 ? 650 : 420, bk > 0.5 ? 1330 : 900); ow.face(t > C.profit ? 'worry' : 'flat', t > C.profit ? 1 : 0, 0);
        pop(E.book, 650, 1330, 1, t, C.profit - 0.4); mul(E.book, vB);
        // phase C: the one line
        pop(E.stk, 540, 900, 1, t, tS);
        if (t > tC0) { win(E.board, 300, 1450, 0.4, t, tC0); win(E.tbl, 780, 1560, 0.75, t, tC0 + 0.1); mul(E.board, 1 - 0.2 * seg(t, tS, tS + 0.3)); mul(E.tbl, 1 - 0.2 * seg(t, tS, tS + 0.3)); }
      } else {
        // ---- desktop: left the done board, right the empty table and the profit book; the side being spoken about is bright
        const fL = 1 - 0.65 * sg(t, tB0, tB0 + 0.3) + 0.65 * sg(t, tC0, tC0 + 0.3), fR = 1 - 0.55 * sg(t, tC0, tC0 + 0.3), fS = 1 - 0.7 * sg(t, tS, tS + 0.3);
        pop(E.tA, 640, 110, 1, t, 0.05); mul(E.tA, fL * fS);
        win(E.board, BC[0], BC[1], 1, t, 0.0); mul(E.board, fL * fS);
        stand(ld, lx, ly, ls, 1, t, (1 - 0.65 * sg(t, tB0, tB0 + 0.3)) * (1 - sg(t, tC0 - 0.2, tC0 + 0.1))); arm(ld, 1, u, hold[0] - 6, hold[1] + 10); ld.rest(0, 0); ld.lookAt(SX, SY); ld.face('smile', 0, 0);
        pop(E.mv, hold[0] + g.cw / 2 - 30, hold[1], 1, t, 0.05); mul(E.mv, fL * fS); vis(q(E.mv, '.mvtk'), seg(t, C.full, C.full + 0.2));
        pop(E.tB, 1420, 110, 1, t, tB0); mul(E.tB, fR * fS);
        pop(E.tbl, 1240, 980, 1.3, t, tB0); mul(E.tbl, fR * fS); pop(E.tlab, 1240, 560, 1, t, tB0 + 0.2); mul(E.tlab, fR * fS);
        const bk = sg(t, C.profit - 0.5, C.profit);
        stand(ow, 1790, 1010, 1.2, -1, t, seg(t, tB0, tB0 + 0.25) * fR * fS); arm(ow, 1, bk, 1700, 800); ow.rest(0, 0); ow.lookAt(bk > 0.5 ? 1560 : 1240, bk > 0.5 ? 760 : 760); ow.face(t > C.profit ? 'worry' : 'flat', t > C.profit ? 1 : 0, 0);
        pop(E.book, 1560, 770, 1, t, C.profit - 0.4); mul(E.book, fR * fS);
        pop(E.stk, 960, 560, 1, t, tS);
      }
      if (window.__cover) cover(E, V, S, g, bw, bh, t);
    },
  });

  // =========================================================================================== 2 name: OKR = objective + key results; the shared goal, then the results that measure it
  scene('name', {
    people: { cu: 'customer_b' },
    cues: (T) => ({ okr: T('โอเคอาร์'), goal: T('เป้าหมาย'), cust: T('ลูกค้าอยากกลับมา', 'อยากกลับมา'), grow: T('เติบโตอย่างมีกำไร', 'เติบโต'), res: T('ผลลัพธ์'), meas: T('วัดได้'), near: T('เข้าใกล้'), how: T('แค่ไหน') }),
    body(V) {
      const cw = V ? 940 : 820, ch = V ? 380 : 360, fs = V ? 76 : 68;
      const card = RC(cw, ch, PAPER, INK, 7, 28) + RC(V ? 250 : 230, V ? 76 : 70, INK, INK, 0, 38, 0, -ch / 2 + 6) + TX('เป้าหมาย', V ? 44 : 40, '#fff', 'middle', 0, -ch / 2 + 6) +
        '<clipPath id="okw1"><rect class="w1" x="0" y="' + (-ch / 2) + '" width="0" height="' + ch + '"/></clipPath><clipPath id="okw2"><rect class="w2" x="0" y="' + (-ch / 2) + '" width="0" height="' + ch + '"/></clipPath>' +
        '<g class="gl1" clip-path="url(#okw1)">' + TX('ลูกค้าอยากกลับมา', fs, INK, 'middle', 0, -20) + '</g><g class="gl2" clip-path="url(#okw2)">' + TX('เติบโตอย่างมีกำไร', fs, GREEN, 'middle', 0, ch * 0.29) + '</g>';
      const bars = (V ? '' : '') + TX('รายรับ', 44, INK, 'start', 0, 0) + '<rect class="b1" x="190" y="-28" width="0" height="56" rx="10" fill="#BFE5CC" stroke="' + INK + '" stroke-width="5"/>' +
        TX('ต้นทุน', 44, INK, 'start', 0, 86) + '<rect class="b2" x="190" y="58" width="0" height="56" rx="10" fill="' + FILO + '" stroke="' + INK + '" stroke-width="5"/>';
      return { svg:
        G('okr', TX('OKR', V ? 140 : 150, INK, V ? 'middle' : 'start')) + G('tr', TX('เป้าหมายและผลลัพธ์สำคัญ', V ? 54 : 54, MUTE, V ? 'middle' : 'start', 0, 0, 600)) +
        G('door', doorSVG()) + PS('cu', 'customer_b') + G('tbl', tableSVG(false)) + G('plate', R.plate('plx')) + G('hrt', R.heart('hrx', 1.3)) + G('bars', bars) +
        G('card', card) + G('rl', TX('ผลลัพธ์ที่วัดได้', V ? 62 : 54, INK)) + ['cust', 'time', 'coin'].map((k, i) => G('ch' + i, chipSVG(k, V ? 80 : 64))).join('') +
        G('trk', '<path d="M0 0 H' + (V ? 760 : 600) + '" stroke="' + GREY + '" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 22"/>' + '<g transform="translate(' + (V ? 780 : 620) + ' 6)">' + flagSVG() + '</g>') +
        G('dot', '<circle r="24" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="6"/>') + G('hw', TX('เข้าใกล้แค่ไหน?', V ? 56 : 44, MUTE, 'middle', 0, 0, 600)) };
    },
    render(t, E, C, V, S) {
      const { cu } = S.p, mv = sg(t, C.res - 0.35, C.res + 0.1), fV = 1 - (V ? 1 : 0.6) * mv;
      if (V) { pop(E.okr, 540, 190, 1, t, C.okr - 0.2); pop(E.tr, 540, 300, 1, t, C.okr + 0.4); }
      else { pop(E.okr, 110, 160, 1, t, C.okr - 0.2); pop(E.tr, 116, 280, 1, t, C.okr + 0.4); }
      // goal card (mobile: moves up and shrinks when the key results come in)
      if (V) { pop(E.card, 540, 640, 1, t, C.goal - 0.1); if (mv > 0) pl(E.card, 540, lerp(640, 545, mv), lerp(1, 0.8, mv)); }
      else pop(E.card, 1400, 440, 1, t, C.goal - 0.1);
      // the goal is written in phrase by phrase while it is spoken (no empty card waiting for the words)
      [['.gl1', '.w1', C.goal + 0.35, C.cust + 1.2], ['.gl2', '.w2', C.grow - 0.2, C.grow + 0.9]].forEach(([g, w, a, b]) => {
        const bb = q(E.card, g + ' text').getBBox(), u = seg(t, a, b), r = q(E.card, w);
        r.setAttribute('x', (bb.x - 10).toFixed(1)); r.setAttribute('width', (u * (bb.width + 20)).toFixed(1));
      });
      // a customer comes back through the door to the table, the plate arrives, a heart; then income above cost
      const dx = V ? 150 : 230, tx = V ? 720 : 700, fy = V ? 1490 : 1000, cs = V ? 1.0 : 1.1, ex = V ? 470 : 500;
      pop(E.door, dx, fy, V ? 0.9 : 1, t, C.cust - 0.8); mul(E.door, fV);
      pop(E.tbl, tx, fy, 1, t, C.cust - 0.8); mul(E.tbl, fV);
      const wk = cu.move(t, [[C.cust - 0.6, dx], [C.cust + 0.9, ex]], fy, 1, { s: cs }); cu.show(seg(t, C.cust - 0.6, C.cust - 0.3) * fV);
      arm(cu, 1, sg(t, C.cust + 1.0, C.cust + 1.4), tx - 70, fy - 200); cu.rest(0, 0); cu.lookAt(tx, fy - 200); cu.face(t > C.cust + 1.3 ? 'grin' : 'smile', 0, 0);
      pop(E.plate, tx - 40, fy - 206, 1.2, t, C.cust + 0.9); mul(E.plate, fV);
      pop(E.hrt, tx + 60, fy - (V ? 310 : 330), 1, t, C.cust + 1.4); mul(E.hrt, fV);
      const bu = sg(t, C.grow - 0.1, C.grow + 0.6);
      pop(E.bars, V ? 90 : 110, V ? 950 : 430, 1, t, C.grow - 0.2); mul(E.bars, fV);
      q(E.bars, '.b1').setAttribute('width', (bu * (V ? 620 : 560)).toFixed(1)); q(E.bars, '.b2').setAttribute('width', (bu * (V ? 380 : 340)).toFixed(1));
      // key results that can be measured, and how close we are
      const rx = V ? 540 : 1400, ry = V ? 820 : 710, cy = V ? 1000 : 830, cxs = V ? [250, 540, 830] : [1180, 1400, 1620], ty = V ? 1230 : 960, tx0 = V ? 140 : 1080;
      pop(E.rl, rx, ry, 1, t, C.res - 0.1);
      [0, 1, 2].forEach((i) => pop(E['ch' + i], cxs[i], cy, 1, t, C.meas - 0.3 + i * 0.18));
      pop(E.trk, tx0, ty, 1, t, C.near - 0.4);
      const d = sg(t, C.near - 0.1, C.how + 0.5); pop(E.dot, tx0 + d * (V ? 470 : 380), ty, 1, t, C.near - 0.2);
      pop(E.hw, V ? 540 : 1400, V ? 1350 : 1030, 1, t, C.how - 0.4);
    },
  });

  // =========================================================================================== 3 numbers: base -> 3-month target, one metric at a time (all %), row two = share of food served within 15 minutes
  scene('numbers', {
    people: { ow: 'owner' },
    cues: (T) => ({ three: T('สามเดือน'), r: [T('ซื้อซ้ำ'), T('ได้อาหารใน', 'ได้อาหาร'), T('อัตรากำไร')], b: [T('สามสิบ'), T('แปดสิบ'), T('สิบสอง')], g: [T('สี่สิบห้า'), T('เก้าสิบห้า'), T('สิบหก')] }),
    body(V) {
      let s = G('ttl', TX('เป้าใน 3 เดือน', V ? 84 : 72, INK, V ? 'middle' : 'start')) + exTag(V ? 34 : 30);
      if (V) {
        M.forEach((m, i) => {
          s += G('nm' + i, '<g transform="translate(0 -120) scale(1.5)">' + ICON[m.k] + '</g>' + TX(m.name, 60, INK, 'middle', 0, 0));
          s += G('bv' + i, RC(600, 220, '#fff', INK, 7, 26) + TX('ฐานตอนนี้', 40, MUTE, 'middle', 0, -66, 600) + TX(m.b + '%', 120, INK, 'middle', 0, 24));
          s += G('gv' + i, RC(600, 220, YEL, INK, 7, 26) + TX('เป้า', 40, MUTE, 'middle', 0, -66, 600) + TX(m.g + '%', 120, BLUE, 'middle', 0, 24));
        });
        s += G('ar', ARR(0, -40, 0, 40, INK, 12));
      } else {
        s += G('hd', TX('ตัวชี้วัด', 36, MUTE, 'start', 130, 0, 600) + TX('ฐาน', 36, MUTE, 'middle', 880, 0, 600) + TX('เป้า', 36, MUTE, 'middle', 1070, 0, 600));
        M.forEach((m, i) => {
          s += G('row' + i, RC(1080, 128, '#fff', INK, 5, 20, 620, 0) + '<g transform="translate(150 0) scale(.85)">' + ICON[m.k] + '</g>' + TX(m.name, 40, INK, 'start', 205, 0) +
            '<g class="rb" style="opacity:0">' + TX(m.b + '%', 56, INK, 'middle', 880, 0) + '</g>' + '<g class="ra" style="opacity:0">' + ARR(948, 0, 990, 0, MUTE, 6) + '</g>' +
            '<g class="rg" style="opacity:0">' + RC(156, 92, YEL, INK, 5, 14, 1070, 0) + TX(m.g + '%', 56, BLUE, 'middle', 1070, 0) + '</g>');
          s += G('nm' + i, '<g transform="translate(0 ' + (m.l.length > 1 ? -150 : -110) + ') scale(1.25)">' + ICON[m.k] + '</g>' + m.l.map((l, j) => TX(l, 52, INK, 'middle', 0, (m.l.length > 1 ? -40 : 0) + j * 66)).join(''));
          s += G('bv' + i, RC(250, 200, '#fff', INK, 7, 24) + TX('ฐาน', 36, MUTE, 'middle', 0, -60, 600) + TX(m.b + '%', 92, INK, 'middle', 0, 22));
          s += G('gv' + i, RC(250, 200, YEL, INK, 7, 24) + TX('เป้า', 36, MUTE, 'middle', 0, -60, 600) + TX(m.g + '%', 92, BLUE, 'middle', 0, 22));
        });
        s += G('ar', ARR(-34, 0, 34, 0, INK, 10));
      }
      return { svg: s + PS('ow', 'owner') + G('pen', R.pen('pnx')) };
    },
    render(t, E, C, V, S) {
      const { ow } = S.p, n = C.r.filter((x) => t >= x - 0.3).length - 1, tOv = C.g[2] + 0.9;
      if (V) {
        pop(E.ttl, 540, 200, 1, t, 0.05); pop(E.ex, 540, 300, 1, t, 0.35);
        let wx = 0, wy = 0, wr = 0;
        M.forEach((m, i) => {
          const t0 = C.r[i] - 0.3, t1 = i < 2 ? C.r[i + 1] - 0.3 : 99;
          win(E['nm' + i], 540, 600, 1, t, t0, t1 - 0.3);
          win(E['bv' + i], 540, 830, 1, t, Math.max(t0 + 0.1, C.b[i] - 0.35), t1 - 0.3);
          win(E['gv' + i], 540, 1170, 1, t, C.g[i] - 0.3, t1 - 0.3);
          const w = seg(t, C.g[i] - 0.45, C.g[i] - 0.25) * (1 - seg(t, C.g[i] + 0.5, C.g[i] + 0.8)); if (w > wr) { wr = w; wx = 790 + 20 * Math.sin((t - C.g[i]) * 18); wy = 1215; }
        });
        pop(E.ar, 540, 1000, 1, t, C.b[0] + 0.2); mul(E.ar, n >= 0 ? 1 : 0);
        const v = seg(t, C.r[0] - 0.4, C.r[0] - 0.1);
        stand(ow, 935, 1590, 1.1, -1, t, v); const hw = arm(ow, 1, wr > 0 ? 1 : 0.35 * v, wr > 0 ? wx : 870, wr > 0 ? wy : 1330); ow.rest(0, 0);
        ow.lookAt(540, wr > 0 ? 1170 : 900); ow.face('smile', 0, 0);
        pop(E.pen, hw[0], hw[1], 0.9, t, C.r[0] - 0.3, 20);
      } else {
        pop(E.ttl, 110, 120, 1, t, 0.05); pop(E.ex, 690, 120, 1, t, 0.35);
        pop(E.hd, 0, 250, 1, t, C.r[0] - 0.5);
        const ys = [380, 540, 700], ov = sg(t, tOv, tOv + 0.4);
        let wx = 0, wy = 0, wr = 0;
        M.forEach((m, i) => {
          const r = E['row' + i], t0 = C.r[i] - 0.3, t1 = i < 2 ? C.r[i + 1] - 0.3 : tOv;
          pop(r, 0, ys[i], 1, t, t0); vis(q(r, '.rb'), seg(t, C.b[i] - 0.3, C.b[i])); vis(q(r, '.ra'), seg(t, C.b[i] + 0.1, C.b[i] + 0.3)); vis(q(r, '.rg'), seg(t, C.g[i] - 0.3, C.g[i]));
          if (t > t1) mul(r, lerp(0.4, 1, Math.max(ov, 1 - seg(t, t1, t1 + 0.3))));
          win(E['nm' + i], 1440, 300, 1, t, t0, t1 - 0.3);
          win(E['bv' + i], 1290, 640, 1, t, Math.max(t0 + 0.1, C.b[i] - 0.35), t1 - 0.3);
          win(E['gv' + i], 1580, 640, 1, t, C.g[i] - 0.3, t1 - 0.3);
          const w = seg(t, C.g[i] - 0.45, C.g[i] - 0.25) * (1 - seg(t, C.g[i] + 0.5, C.g[i] + 0.8)); if (w > wr) { wr = w; wx = 1690 + 10 * Math.sin((t - C.g[i]) * 18); wy = 730; }
        });
        pop(E.ar, 1435, 640, 1, t, C.b[0] + 0.2); mul(E.ar, 1 - seg(t, tOv - 0.3, tOv));
        const v = seg(t, C.r[0] - 0.4, C.r[0] - 0.1);
        const oxs = lerp(1790, 1420, ov); stand(ow, oxs, 1060, 1.2, -1, t, v);
        const hw = ov > 0 ? arm(ow, 1, ov, 1210, 560) : arm(ow, 1, wr > 0 ? 1 : 0.35 * v, wr > 0 ? wx : 1700, wr > 0 ? wy : 860); ow.rest(0, 0);
        ow.lookAt(t > tOv ? 700 : 1600, t > tOv ? 540 : 640); ow.face('smile', 0, 0);
        pop(E.pen, hw[0], hw[1], 0.95, t, C.r[0] - 0.3, 20);
      }
    },
  });

  // =========================================================================================== 4 method: training ticked, the customer still gets the same service; work done is the method, look at what the customer gets; weekly review
  scene('method', {
    people: { ld: 'lead', ch: 'chef', cu: 'customer_b', ow: 'owner' },
    cues: (T) => ({ trn: T('อบรมครบ'), same: T('เหมือนเดิม'), reach: T('ถึงเป้า'), way: T('เป็นวิธี'), res: T('ผลที่เกิดกับลูกค้า', 'ผลที่เกิด'), look: T('ต้องดู'), week: T('ทุกสัปดาห์'), rev: T('ทบทวน'), adj: T('ปรับวิธี') }),
    body(V) {
      const cw = V ? 680 : 540, card = RC(cw, V ? 210 : 200, '#fff', INK, 7, 24) + RC(84, 84, '#fff', INK, 6, 14, -cw / 2 + 74, 0) + '<g class="tk" style="opacity:0">' + TICK(-cw / 2 + 76, 0, 1.4) + '</g>' +
        TX('อบรมพนักงาน', V ? 58 : 50, INK, 'start', -cw / 2 + 140, -22) + TX('ครบแล้ว', V ? 40 : 36, MUTE, 'start', -cw / 2 + 140, 44, 600);
      return { svg:
        G('hL', TX(V ? 'อบรมครบ' : 'สิ่งที่ทำ', V ? 84 : 64, INK)) + G('hR', TX('ผลที่ลูกค้าได้รับ', V ? 76 : 64, INK)) + G('hW', TX('ทุกสัปดาห์', V ? 84 : 72, INK)) +
        G('div', '<path d="M0 -330 V330" stroke="' + GREY + '" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>') +
        G('card', card) + G('way', RC(V ? 300 : 280, 76, '#EDEAE3', MUTE, 5, 38) + TX('เป็นวิธี', V ? 44 : 40, MUTE)) +
        PS('ld', 'lead') + PS('ch', 'chef') + PS('cu', 'customer_b') + PS('ow', 'owner') + G('plate', R.plate('plx')) +
        G('clk', '<g transform="scale(1.3)">' + ICON.time.replace('M0 0 V-22 M0 0 L16 8', 'M0 0 V-22') + '<path class="hand" d="M0 0 L16 8" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/></g>') +
        G('bub', R.bubble('bbx', 'เหมือนเดิม…', V ? 46 : 42, '#fff', -1)) +
        G('link', ARR(0, 0, V ? 0 : 230, V ? 120 : 0, INK, 9)) + G('qq', TX('ถึงเป้าหรือยัง?', V ? 66 : 54, RED)) +
        G('hl', RC(V ? 980 : 760, V ? 600 : 640, 'none', GREEN, 10, 30, 0, 0, ' stroke-dasharray="26 16"')) + G('look', TX('ต้องดูตรงนี้', V ? 54 : 46, GREEN)) +
        G('book', bookSVG(V ? 460 : 420, V ? 300 : 280, 'bars', 'ผลลัพธ์')) + G('rv', TX('ทบทวนตัวเลข', V ? 72 : 60, INK)) + G('ad', ARR(-50, 0, 50, 0, GREEN, 10) + TX('ปรับวิธี', V ? 72 : 60, GREEN, 'start', 80, 0)) };
    },
    render(t, E, C, V, S) {
      const { ld, ch, cu, ow } = S.p, tB = C.way - 0.3, tC = C.week - 0.45, fA = 1 - seg(t, tC - 0.3, tC), wk = seg(t, tC, tC + 0.3);
      const tick = sg(t, C.trn - 0.45, C.trn + 0.05) * (1 - sg(t, C.trn + 0.6, C.trn + 1.0));
      const P0 = C.same - 1.4, P1 = C.same - 0.5;              // the plate goes from the chef to the customer
      if (V) {
        win(E.hL, 540, 200, 1, t, 0.05, tB - 0.3); win(E.hR, 540, 200, 1, t, tB, tC - 0.3); pop(E.hW, 540, 200, 1, t, tC);
        const cX = 590, cY = 560, fB = 1 - 0.55 * sg(t, tB, tB + 0.3);
        pop(E.card, cX, cY, 1, t, 0.1); mul(E.card, fB * fA); vis(q(E.card, '.tk'), seg(t, C.trn - 0.05, C.trn + 0.15));
        stand(ld, 160, 900, 1.15, 1, t, (1 - seg(t, C.trn + 1.0, C.trn + 1.3)) * fA); arm(ld, 1, tick, cX - 340 + 80, cY + 14); ld.rest(0, 0); ld.lookAt(cX - 260, cY); ld.face('smile', 0, 0);
        pop(E.way, cX, cY + 150, 1, t, C.way - 0.2); mul(E.way, fA);
        // the customer row
        const fy = 1580, vS = seg(t, C.trn + 0.6, C.trn + 0.9) * fA;
        stand(ch, 290, fy, 1.1, 1, t, vS); stand(cu, 800, fy, 1.1, -1, t, vS);
        // hand-over: both hands meet at the plate, the chef lets go only after the customer holds it, the customer takes it to the chest
        const hc = arm(ch, 1, sg(t, P0 - 0.3, P0) * (1 - sg(t, P1 + 0.15, P1 + 0.5)), 520, 1185); ch.rest(0, 0);
        const tk = sg(t, P1 + 0.35, P1 + 0.85), hu = arm(cu, 1, sg(t, P1 - 0.5, P1), lerp(570, 720, tk), lerp(1185, 1250, tk)); cu.rest(0, 0);
        if (t < P1) pop(E.plate, hc[0] + 25, hc[1] - 14, 1.2, t, P0 - 0.3); else pop(E.plate, hu[0] - 25, hu[1] - 14, 1.2);
        pop(E.clk, 930, 1120, 1, t, C.trn + 0.8); mul(E.clk, vS * (1 - seg(t, P1, P1 + 0.3))); q(E.clk, '.hand').setAttribute('transform', 'rotate(' + ((t - C.trn) * 240).toFixed(1) + ')');
        mul(E.plate, vS * (1 - seg(t, C.res + 2.0, C.res + 2.3) * 0));
        ch.lookAt(800, 1200); ch.face('smile', 0, 0); cu.lookAt(560, 1180); cu.face(t > C.same - 0.2 ? 'flat' : 'smile', 0, 0);
        pop(E.bub, 790, 1040, 1, t, C.same - 0.2); mul(E.bub, fA * (1 - 0.4 * seg(t, tB, tB + 0.3)));
        pop(E.link, cX - 50, 700, 1, t, C.reach - 0.5); mul(E.link, fA * (1 - seg(t, tB, tB + 0.3)));
        pop(E.qq, 540, 905, 1, t, C.reach - 0.3); mul(E.qq, fA * (1 - seg(t, tB, tB + 0.3)));
        pop(E.hl, 540, 1300, 1, t, C.res - 0.2); mul(E.hl, fA);
        // weekly: owner and lead with the results book
        pop(E.rv, 540, 620, 1, t, C.rev - 0.25); pop(E.ad, 470, 790, 1, t, C.adj - 0.25);
        pop(E.book, 540, 1180, 1, t, tC + 0.1);
        if (t > tC) {
          stand(ow, 220, 1620, 1.15, 1, t, wk); stand(ld, 860, 1620, 1.15, -1, t, wk);
          arm(ow, 1, sg(t, tC, tC + 0.5), 330, 1280); ow.rest(0, 0); arm(ld, 1, sg(t, C.adj - 0.4, C.adj) * 1, 700, 1180); ld.rest(0, 0);
          ow.lookAt(540, 1180); ld.lookAt(540, 1180); ow.face('smile', 0, 0); ld.face('smile', 0, 0);
        } else ow.show(0);
      } else {
        const fB = 1 - 0.5 * sg(t, C.res - 0.3, C.res);
        pop(E.hL, 500, 130, 1, t, 0.05); mul(E.hL, fA * fB); pop(E.hR, 1440, 130, 1, t, C.trn + 0.5); mul(E.hR, fA);
        pop(E.div, 960, 560, 1, t, 0.2); mul(E.div, fA);
        const cX = 500, cY = 600;
        pop(E.card, cX, cY, 1, t, 0.1); mul(E.card, fA * fB); vis(q(E.card, '.tk'), seg(t, C.trn - 0.05, C.trn + 0.15));
        stand(ld, 160, 1010, 1.15, 1, t, fA * fB); arm(ld, 1, tick, cX - 270 + 76, cY + 14); ld.rest(0, 0); ld.lookAt(cX - 190, cY); ld.face('smile', 0, 0);
        pop(E.way, cX, cY + 170, 1, t, C.way - 0.2); mul(E.way, fA * fB);
        const fy = 1000, vS = seg(t, C.trn + 0.3, C.trn + 0.6) * fA;
        stand(ch, 1180, fy, 1.1, 1, t, vS); stand(cu, 1690, fy, 1.1, -1, t, vS);
        const hc = arm(ch, 1, sg(t, P0 - 0.3, P0) * (1 - sg(t, P1 + 0.15, P1 + 0.5)), 1415, 645); ch.rest(0, 0);
        const tk = sg(t, P1 + 0.35, P1 + 0.85), hu = arm(cu, 1, sg(t, P1 - 0.5, P1), lerp(1465, 1610, tk), lerp(645, 705, tk)); cu.rest(0, 0);
        if (t < P1) pop(E.plate, hc[0] + 25, hc[1] - 14, 1.2, t, P0 - 0.3); else pop(E.plate, hu[0] - 25, hu[1] - 14, 1.2);
        pop(E.clk, 1830, 560, 1, t, C.trn + 0.5); mul(E.clk, vS * (1 - seg(t, P1, P1 + 0.3))); q(E.clk, '.hand').setAttribute('transform', 'rotate(' + ((t - C.trn) * 240).toFixed(1) + ')');
        mul(E.plate, vS);
        ch.lookAt(1690, 620); ch.face('smile', 0, 0); cu.lookAt(1440, 640); cu.face(t > C.same - 0.2 ? 'flat' : 'smile', 0, 0);
        pop(E.bub, 1700, 450, 1, t, C.same - 0.2); mul(E.bub, fA);
        pop(E.link, 800, 600, 1, t, C.reach - 0.5); mul(E.link, fA * (1 - seg(t, C.res - 0.3, C.res)));
        pop(E.qq, 960, 520, 0.88, t, C.reach - 0.3); mul(E.qq, fA * (1 - seg(t, C.res - 0.3, C.res)));
        pop(E.hl, 1440, 640, 1, t, C.res - 0.2); mul(E.hl, fA); pop(E.look, 1440, 1010, 1, t, C.look - 0.3); mul(E.look, fA);
        // weekly review
        pop(E.hW, 960, 130, 1, t, tC + 0.05);
        pop(E.book, 960, 640, 1, t, tC + 0.1); pop(E.rv, 960, 330, 1, t, C.rev - 0.25); pop(E.ad, 900, 900, 1, t, C.adj - 0.25);
        if (t > tC) {
          stand(ow, 600, 1040, 1.15, 1, t, wk); stand(ld, 1320, 1040, 1.15, -1, t, wk);
          arm(ow, 1, sg(t, tC, tC + 0.5), 760, 720); ow.rest(0, 0); arm(ld, 1, sg(t, C.adj - 0.4, C.adj), 1100, 640); ld.rest(0, 0);
          ow.lookAt(960, 640); ld.lookAt(960, 640); ow.face('smile', 0, 0); ld.face('smile', 0, 0);
        } else ow.show(0);
      }
    },
  });

  // =========================================================================================== 5 result: target vs result after 3 months, one metric at a time; only the on-time row meets its target
  scene('result', {
    people: { ow: 'owner' },
    cues: (T) => ({ three: T('ครบสามเดือน', 'สามเดือน'), r: [T('ซื้อซ้ำ'), T('อาหารทันเวลา', 'ทันเวลา'), T('กำไรสิบห้า', 'กำไร')], a: [T('สี่สิบสาม'), T('เก้าสิบหก'), T('สิบห้า')], notall: T('ยังไม่ถึงทุกเป้า', 'ถึงทุกเป้า'), better: T('ดีขึ้น'), next: T('ต้องทำต่อ') }),
    body(V) {
      let s = G('ttl', TX('เป้า / ผลเมื่อครบ 3 เดือน', V ? 66 : 62, INK, V ? 'middle' : 'start')) + exTag(V ? 34 : 30);
      if (V) {
        M.forEach((m, i) => {
          s += G('nm' + i, '<g transform="translate(0 -120) scale(1.5)">' + ICON[m.k] + '</g>' + TX(m.name, 58, INK, 'middle', 0, 0));
          s += G('gv' + i, RC(420, 250, '#fff', INK, 7, 26) + TX('เป้า', 42, MUTE, 'middle', 0, -76, 600) + TX(m.g + '%', 110, INK, 'middle', 0, 26));
          s += G('av' + i, RC(420, 250, PAPER, INK, 9, 26) + TX('ผลจริง', 42, MUTE, 'middle', 0, -76, 600) + TX(m.a + '%', 110, m.ok ? GREEN : DORANGE, 'middle', 0, 26));
          s += G('st' + i, STAT(m.ok, 380, 96, 48));
          s += G('sr' + i, RC(960, 200, '#fff', INK, 5, 22) + '<rect class="ol" x="-484" y="-104" width="968" height="208" rx="26" fill="none" stroke="' + (m.ok ? GREEN : ORANGE) + '" stroke-width="12" style="opacity:0"/>' +
            TX(m.name, 44, INK, 'start', -440, -46) + TX('เป้า ' + m.g + '%', 54, MUTE, 'start', -440, 40) + TX('ผล ' + m.a + '%', 54, m.ok ? GREEN : DORANGE, 'start', -150, 40) + '<g transform="translate(300 40)">' + STAT(m.ok, 270, 80, 40) + '</g>');
        });
        s += G('nb', TX('ถึงเป้า: อาหารทันเวลา', 52, GREEN)) + G('nx', TX('ยังไม่ถึงเป้า: ซื้อซ้ำ · กำไร', 52, DORANGE));
      } else {
        s += G('hd', TX('ตัวชี้วัด', 34, MUTE, 'start', 130, 0, 600) + TX('เป้า', 34, MUTE, 'middle', 900, 0, 600) + TX('ผล', 34, MUTE, 'middle', 1110, 0, 600));
        M.forEach((m, i) => {
          s += G('row' + i, RC(1140, 128, '#fff', INK, 5, 20, 660, 0) + '<rect class="ol" x="84" y="-70" width="1152" height="140" rx="26" fill="none" stroke="' + (m.ok ? GREEN : ORANGE) + '" stroke-width="10" style="opacity:0"/>' +
            '<g transform="translate(150 0) scale(.85)">' + ICON[m.k] + '</g>' + TX(m.name, 40, INK, 'start', 205, 0) + TX(m.g + '%', 72, INK, 'middle', 900, 0) +
            '<g class="ra" style="opacity:0">' + RC(190, 110, PAPER, INK, 5, 16, 1110, 0) + TX(m.a + '%', 72, m.ok ? GREEN : DORANGE, 'middle', 1110, 0) + '</g>');
          s += G('nm' + i, '<g transform="translate(0 ' + (m.l.length > 1 ? -150 : -110) + ') scale(1.25)">' + ICON[m.k] + '</g>' + m.l.map((l, j) => TX(l, 52, INK, 'middle', 0, (m.l.length > 1 ? -40 : 0) + j * 66)).join(''));
          s += G('gv' + i, RC(230, 200, '#fff', INK, 7, 24) + TX('เป้า', 36, MUTE, 'middle', 0, -60, 600) + TX(m.g + '%', 88, INK, 'middle', 0, 22));
          s += G('av' + i, RC(230, 200, PAPER, INK, 9, 24) + TX('ผลจริง', 36, MUTE, 'middle', 0, -60, 600) + TX(m.a + '%', 88, m.ok ? GREEN : DORANGE, 'middle', 0, 22));
          s += G('st' + i, STAT(m.ok, 320, 90, 44));
        });
        s += G('na', TX('ยังไม่ถึงทุกเป้า', 60, INK)) + G('nb', RC(620, 104, FILG, GREEN, 6, 52) + TX('ถึงเป้า: อาหารทันเวลา', 44, GREEN)) + G('nx', RC(620, 104, FILO, ORANGE, 6, 52) + TX('ยังไม่ถึงเป้า: ซื้อซ้ำ · กำไร', 44, DORANGE));
      }
      return { svg: s + PS('ow', 'owner') + G('book', bookSVG(200, 140, 'bars', 'ผล')) };
    },
    render(t, E, C, V, S) {
      const { ow } = S.p, tS = C.notall - 0.1, sm = sg(t, tS, tS + 0.35), n = C.r.filter((x) => t >= x - 0.3).length - 1;
      const cur = n >= 0 && t < tS ? M[n] : null, shown = cur && t > C.a[n] + 0.3;
      if (V) {
        pop(E.ttl, 540, 200, 1, t, 0.05); pop(E.ex, 540, 295, 1, t, 0.35);
        M.forEach((m, i) => {
          const t0 = C.r[i] - 0.05, t1 = i < 2 ? C.r[i + 1] - 0.05 : tS;
          hold(E['nm' + i], 540, 590, 1, t, t0, t1); hold(E['gv' + i], 290, 840, 1, t, t0 + 0.1, t1); hold(E['av' + i], 790, 840, 1, t, C.a[i] - 0.3, t1); hold(E['st' + i], 540, 1060, 1, t, C.a[i], t1);
          const y = [480, 720, 960][i]; pop(E['sr' + i], 540, y, 1, t, tS + 0.1 + i * 0.15);
          vis(q(E['sr' + i], '.ol'), i === 1 ? seg(t, C.better - 0.3, C.better) : seg(t, C.next - 0.3, C.next));
        });
        pop(E.nb, 540, 1120, 1, t, tS + 0.55); pop(E.nx, 540, 1200, 1, t, tS + 0.7);
        const fy = 1700, os = 1.1;
        stand(ow, 540, fy, os, 1, t, seg(t, 0.1, 0.4)); arm(ow, 0, 1, 450, fy - 170); arm(ow, 1, 1, 630, fy - 170);
        pop(E.book, 540, fy - 175, 1.1, t, 0.3);
        ow.lookAt(540, t < tS ? 840 : 700); ow.face(shown ? (cur.ok ? 'smile' : 'flat') : (t > C.next ? 'smile' : 'flat'), 0, 0);
      } else {
        pop(E.ttl, 110, 120, 1, t, 0.05); pop(E.ex, 1060, 120, 1, t, 0.35); pop(E.hd, 0, 250, 1, t, C.r[0] - 0.5);
        const ys = [380, 540, 700];
        M.forEach((m, i) => {
          const r = E['row' + i], t0 = C.r[i] - 0.3, t1 = i < 2 ? C.r[i + 1] - 0.3 : tS;
          pop(r, 0, ys[i], 1, t, t0); vis(q(r, '.ra'), seg(t, C.a[i] - 0.3, C.a[i]));
          if (t > t1) mul(r, lerp(0.55, 1, Math.max(sm, 1 - seg(t, t1, t1 + 0.3))));
          vis(q(r, '.ol'), i === 1 ? seg(t, C.better - 0.3, C.better) : seg(t, C.next - 0.3, C.next));
          hold(E['nm' + i], 1500, 300, 1, t, t0, t1); hold(E['gv' + i], 1375, 610, 1, t, t0 + 0.15, t1); hold(E['av' + i], 1625, 610, 1, t, C.a[i] - 0.3, t1); hold(E['st' + i], 1500, 780, 0.94, t, C.a[i], t1);
        });
        pop(E.na, 1580, 320, 1, t, C.notall - 0.2); pop(E.nb, 1580, 470, 1, t, tS + 0.2); pop(E.nx, 1580, 610, 1, t, tS + 0.35);
        const fy = 1065;
        stand(ow, 1800, fy, 1.1, -1, t, seg(t, 0.1, 0.4)); const hw = arm(ow, 1, 1, 1750, fy - 175); ow.rest(0, 0);
        pop(E.book, hw[0] - 10, hw[1] - 10, 1, t, 0.3);
        ow.lookAt(sm > 0.5 ? 700 : 1600, sm > 0.5 ? 540 : 620); ow.face(shown ? (cur.ok ? 'smile' : 'flat') : (t > C.next ? 'smile' : 'flat'), 0, 0);
      }
    },
  });

  // =========================================================================================== 6 close: measure work done or the result you want? the shop is better, the owner thinks of a second site, but is the shop ready? next: SWOT
  scene('close', {
    people: { ch: 'chef', ld: 'lead', cu: 'customer_b', ow: 'owner' },
    cues: (T) => ({ work: T('งานเสร็จ'), see: T('ผลที่อยากเห็น', 'อยากเห็น'), better: T('ร้านดีขึ้น'), grow: T('คิดขยาย'), ready: T('พร้อมจริง'), next: T('ตอนหน้า'), swot: T('สวอต'), name: T('เข็มทิศ') }),
    body(V) {
      const check = '<div class="ckc" style="position:absolute;left:0;top:0;width:' + (V ? 900 : 760) + 'px;padding:' + (V ? '18px 32px 24px' : '22px 34px 28px') + ';background:#fff;border:6px solid var(--ink);border-radius:20px;box-shadow:10px 12px 0 rgba(0,0,0,.14);opacity:0;transform-origin:50% 50%">' +
        '<p style="font-weight:700;font-size:' + (V ? 38 : 38) + 'px;color:var(--ink)">ก่อนขยาย ดูร้านเดิมก่อน</p>' +
        '<p style="font-weight:600;font-size:' + (V ? 34 : 34) + 'px;line-height:1.45;color:var(--ink2)">□ คุณภาพอาหาร&nbsp;&nbsp;□ เวลารอ' + (V ? '&nbsp;&nbsp;' : '<br>') + '□ ทำได้แม้เจ้าของไม่อยู่</p></div>';
      return { svg:
        G('qa', TX('วัดแค่งานเสร็จ?', V ? 70 : 56, GREEN)) + G('qb', TX('หรือวัดผลที่อยากเห็น?', V ? 70 : 56, BLUE)) +
        G('tb', TX('ร้านดีขึ้นแล้ว', V ? 76 : 64, INK)) + G('tg', TX('เจ้าของเริ่มคิดขยาย', V ? 76 : 64, INK)) + G('tr', TX('ร้านเดิมพร้อมจริงไหม?', V ? 80 : 76, RED)) +
        G('cloud', cloudSVG(V ? 360 : 400, V ? 250 : 260) + '<g transform="translate(0 -12) scale(' + (V ? 1.5 : 1.6) + ')">' + photoSVG() + '</g>' + TX('ทำเลใหม่?', V ? 34 : 36, MUTE, 'middle', 0, V ? 104 : 112, 600)) +
        PS('ch', 'chef') + PS('ld', 'lead') + PS('cu', 'customer_b') + PS('ow', 'owner') +
        G('stack', doneStack(240, 150, 34)) + G('book', bookSVG(300, 200, 'bars', 'ผล')) + G('plate', R.plate('plx')) + G('hrt', R.heart('hrx', 1.3)) + G('photo', photoSVG()) + G('clip', clipSVG()),
        html: veilHTML + KIT.nextCard(V, 'cl-next', 'สวอต', 'SWOT · ร้านเดิมพร้อมจริงไหม ก่อนคิดขยาย') + check + KIT.siteBlock(V, 'Goal Setting · Andy Grove') };
    },
    render(t, E, C, V, S) {
      const { ch, ld, cu, ow } = S.p, tB = C.better - 0.4, tG = C.grow - 0.35, tR = C.ready - 0.35, tE = C.next - 0.5;
      const fA = 1 - seg(t, tB - 0.3, tB), fE = 1 - seg(t, tE, tE + 0.4);
      if (V) {
        // A: owner holds a stack of done cards and the results book
        win(E.qa, 540, 560, 1, t, C.work - 0.3, tB - 0.3); win(E.qb, 540, 700, 1, t, C.see - 0.3, tB - 0.3);
        // B: the shop works (plate to the regular, heart), then the owner looks at a photo of a new site
        win(E.tb, 540, 210, 1, t, tB, tG - 0.3); win(E.tg, 540, 210, 1, t, tG, tR - 0.3); win(E.tr, 540, 230, 1, t, tR);
        const vB = seg(t, tB, tB + 0.3) * (1 - seg(t, tG - 0.3, tG)), p0 = C.better - 0.1;
        stand(ld, 330, 1300, 1.15, 1, t, vB); stand(cu, 760, 1300, 1.15, -1, t, vB);
        const hl = arm(ld, 1, sg(t, p0, p0 + 0.4) * (1 - sg(t, p0 + 1.2, p0 + 1.5)), 520, 900); ld.rest(0, 0); const hu = arm(cu, 1, sg(t, p0 + 0.5, p0 + 0.9), 570, 905); cu.rest(0, 0);
        if (t < p0 + 0.9) pop(E.plate, hl[0] + 25, hl[1] - 14, 1.3, t, p0); else pop(E.plate, hu[0] - 25, hu[1] - 14, 1.3); mul(E.plate, vB);
        ld.lookAt(760, 900); cu.lookAt(520, 900); ld.face('smile', 0, 0); cu.face(t > p0 + 1.0 ? 'grin' : 'smile', 0, 0);
        pop(E.hrt, 860, 800, 1, t, p0 + 1.1); mul(E.hrt, vB);
        // owner: A in the middle with both objects, from grow on at the left with the photo, from ready on he puts it down and turns to the chef with the quality notes
        const oA = 1 - seg(t, tB - 0.3, tB), oG = seg(t, tG, tG + 0.3);
        if (t < tB) {
          stand(ow, 540, 1620, 1.3, 1, t, seg(t, 0.1, 0.4) * oA);
          const hL = arm(ow, 0, sg(t, C.work - 0.5, C.work), 380, 1170, -1), hR = arm(ow, 1, sg(t, C.see - 0.5, C.see), 700, 1170, 1);
          pop(E.stack, hL[0] - 60, hL[1] - 70, 1, t, C.work - 0.4); mul(E.stack, oA); pop(E.book, hR[0] + 70, hR[1] - 70, 1, t, C.see - 0.4); mul(E.book, oA);
          ow.lookAt(t < C.see ? 300 : 780, 1000); ow.face('flat', 0, 0);
        } else { vis(E.stack, 0); vis(E.book, 0); }
        if (t >= tG) {
          const down = sg(t, tR, tR + 0.6), ox = 300;
          stand(ow, ox, 1560, 1.2, 1, t, oG * fE);
          const hp = arm(ow, 1, 1, lerp(530, 470, down), lerp(1070, 1330, down));
          ow.rest(0, 0); pop(E.photo, hp[0] + 40 * (1 - down), hp[1] - 60 * (1 - down), lerp(2.0, 1.1, down), t, tG + 0.1, lerp(-4, -16, down)); mul(E.photo, fE * lerp(1, 0.55, down));
          ow.lookAt(down < 0.5 ? 560 : 800, down < 0.5 ? 960 : 1000); ow.face(t < tR ? 'smile' : 'worry', t < tR ? 0 : 1, 0);
          stand(ch, 840, 1560, 1.2, -1, t, seg(t, tR, tR + 0.3) * fE); const hc = arm(ch, 1, sg(t, tR + 0.1, tR + 0.5), 720, 1300); ch.rest(0, 0); ch.lookAt(400, 1000); ch.face('flat', 0, 0);
          pop(E.clip, hc[0] - 70, hc[1] - 20, 1.25, t, tR + 0.2, -4); mul(E.clip, fE);
        }
      } else {
        win(E.qa, 700, 400, 1, t, C.work - 0.3, tB - 0.3); win(E.qb, 1220, 400, 1, t, C.see - 0.3, tB - 0.3);
        const fT = 1 - seg(t, tR - 0.3, tR);
        pop(E.tb, 640, 150, 1, t, tB); mul(E.tb, fT); pop(E.tg, 1460, 150, 1, t, tG); mul(E.tg, fT); pop(E.tr, 960, 150, 1, t, tR); mul(E.tr, fE);
        // the team (main picture): chef -> lead -> regular customer, heart
        const vB = seg(t, tB, tB + 0.3) * fE, p0 = C.better - 0.2, fy = 1010;
        stand(ch, 260, fy, 1.1, 1, t, vB); stand(ld, 600, fy, 1.1, 1, t, vB); stand(cu, 940, fy, 1.1, -1, t, vB);
        // the plate passes hand to hand: chef -> lead (hands meet), the lead carries it over, lead -> regular (hands meet), the regular takes it in
        const a1 = sg(t, p0, p0 + 0.35) * (1 - sg(t, p0 + 0.75, p0 + 1.0)), hc = arm(ch, 1, a1, 425, 650);
        const hl = arm(ld, 1, sg(t, p0 + 0.3, p0 + 0.6) * (1 - sg(t, p0 + 1.75, p0 + 2.05)), lerp(475, 765, sg(t, p0 + 0.8, p0 + 1.3)), 650);
        const ti = sg(t, p0 + 1.9, p0 + 2.4), hu = arm(cu, 1, sg(t, p0 + 1.1, p0 + 1.5), lerp(815, 880, ti), lerp(655, 700, ti));
        ld.rest(0, 0); cu.rest(0, 0);
        if (t < p0 + 0.7) pop(E.plate, hc[0] + 25, hc[1] - 14, 1.2, t, p0); else if (t < p0 + 1.55) pop(E.plate, hl[0] + 25, hl[1] - 14, 1.2); else pop(E.plate, hu[0] - 25, hu[1] - 14, 1.2);
        mul(E.plate, vB);
        // after ready: the chef lifts the quality notes, the lead looks at them
        const qn = sg(t, tR + 0.1, tR + 0.5); ch.rest(0, 0); const hq = qn > 0 ? arm(ch, 1, qn, 360, 740) : [360, 740];
        pop(E.clip, hq[0] + 70, hq[1] - 20, 1.2, t, tR + 0.2, 4); mul(E.clip, fE);
        ch.lookAt(t > tR ? 380 : 600, 600); ld.lookAt(t > tR ? 380 : 900, 600); cu.lookAt(t > tR ? 600 : 700, 620);
        ch.face(t > tR ? 'flat' : 'smile', 0, 0); ld.face(t > tR ? 'flat' : 'smile', 0, 0); cu.face(t > p0 + 1.5 ? 'grin' : 'smile', 0, 0);
        pop(E.hrt, 1020, 560, 1, t, p0 + 1.5); mul(E.hrt, vB * (1 - seg(t, tR, tR + 0.3)));
        // owner: A in the middle with both objects; B at the right, the new site is only a thought; at ready he turns back to the team
        if (t < tB) {
          stand(ow, 960, 1030, 1.3, 1, t, seg(t, 0.1, 0.4) * fA);
          const hL = arm(ow, 0, sg(t, C.work - 0.5, C.work), 790, 660, -1), hR = arm(ow, 1, sg(t, C.see - 0.5, C.see), 1130, 660, 1);
          pop(E.stack, hL[0] - 70, hL[1] - 70, 1, t, C.work - 0.4); mul(E.stack, fA); pop(E.book, hR[0] + 80, hR[1] - 70, 1, t, C.see - 0.4); mul(E.book, fA);
          ow.lookAt(t < C.see ? 700 : 1220, 560); ow.face('flat', 0, 0);
        } else {
          vis(E.stack, 0); vis(E.book, 0);
          const turn = t > tR + 0.2 ? 1 : -1;
          stand(ow, 1460, 1030, 1.15, turn, t, seg(t, tB, tB + 0.3) * fE); rest(ow);
          ow.lookAt(t < tG ? 900 : (t < tR + 0.2 ? 1640 : 600), t < tG ? 620 : (t < tR + 0.2 ? 400 : 620)); ow.face(t < tR ? 'smile' : 'worry', t < tR ? 0 : 1, 0);
        }
        pop(E.cloud, 1660, 380, 1, t, tG); mul(E.cloud, fE * (1 - 0.75 * seg(t, tR, tR + 0.4)));
      }
      // end: veil, next episode, what must be checked (said with SWOT), site block
      S.host.querySelector('.endc').style.opacity = seg(t, tE, tE + 0.4).toFixed(2);
      CF.pop(q(S.host, '.ckc'), t, C.swot - 0.1, undefined, V ? 'translate(90px,730px)' : 'translate(1010px,560px)', 0);
      KIT.endRender(S.host, t, V, C.next, C.name - 0.9, C.name);
    },
  });

  R.mount();
})();
