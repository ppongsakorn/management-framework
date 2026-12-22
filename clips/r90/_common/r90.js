/* r90.js: drawing and choreography kit for the 90-second remake of the restaurant episodes (batch B: EP9-12, CodeClip.4).
   Built on the EP27 illustrated look (EP27-v2 rig.js): people with arms that reach (two-bone), eyes that look, props that follow the hands,
   one wide restaurant world filmed by a moving camera. Load order: cf.js, kit.js, r90.js, scenes.js, runtime.js.
   World (x runs left to right, floor y = 820): staff room with a blank wall -1250..-250, kitchen -250..1050 (stock shelf, prep table, stove),
   order desk + pass window 1050..1850, dining room 1850..3100 (three tables, the regular's table at the window).
   Every frame is a pure function of scene time t. */
(() => {
  const CF = window.CF, K = CF.K, { seg, lerp, eio, eo, eob } = K, clamp = K.clamp01;
  const INK = '#1D2430';
  const R = (window.R90 = {});
  R.INK = INK; R.FLOOR = 820;

  // ---------------------------------------------------------------------------------------------- tiny helpers
  /** keyframes: R.kf(t, [[t0, a, b..], [t1, a, b..]]) -> [a, b..] eased between neighbours, held outside */
  R.kf = (t, p) => {
    if (t <= p[0][0]) return p[0].slice(1);
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1];
      if (t < b[0]) { const e = eio(clamp((t - a[0]) / (b[0] - a[0]))); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * e); }
    }
    return p[p.length - 1].slice(1);
  };
  /** like kf but linear (for constant-speed walks) */
  R.kl = (t, p) => {
    if (t <= p[0][0]) return p[0].slice(1);
    for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; if (t < b[0]) { const e = clamp((t - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * e); } }
    return p[p.length - 1].slice(1);
  };
  /** step lookup: R.step(t, [[t0, v], [t1, v]], default) -> v of the last entry with t >= its time */
  R.step = (t, p, d) => { let v = d; for (const [a, x] of p) if (t >= a) v = x; return v; };
  R.at = (x, y) => 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')';
  const at = R.at;
  R.op = (el, v) => { el.style.opacity = clamp(v).toFixed(2); };
  /** place an SVG group: translate, scale, rotate; pops from its origin when t0 is given (like CF.put) */
  R.put = (el, x, y, s, r, t, t0) => {
    let sc = s === undefined ? 1 : s, op = 1;
    if (t0 !== undefined) { const a = clamp((t - t0) / 0.36); sc = sc * (0.35 + 0.65 * eob(a, 1.8)); op = clamp((t - t0) / 0.1); }
    el.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + sc.toFixed(3) + ') rotate(' + (r || 0).toFixed(1) + ')');
    el.style.opacity = op.toFixed(2);
  };
  /** fade a group in from t0 over d seconds and out from t1 */
  R.fade = (t, t0, t1, d) => clamp((t - t0) / (d || 0.25)) * (t1 === undefined ? 1 : 1 - clamp((t - t1) / (d || 0.25)));
  /** a gentle idle sway */
  R.bob = (t, k) => Math.sin(t * 2.1 + (k || 0)) * 2.5;

  // ---------------------------------------------------------------------------------------------- people
  const L1 = 68, L2 = 62, SHO = [[-50, -240], [50, -240]];
  const hair = {
    short: (c) => '<path d="M-47 -322 Q-52 -376 0 -376 Q52 -376 47 -322 Q30 -348 0 -348 Q-30 -348 -47 -322 Z" fill="' + c + '"/>',
    long: (c) => '<path d="M-49 -318 Q-56 -380 0 -380 Q56 -380 49 -318 L52 -268 Q40 -258 36 -282 Q34 -342 0 -346 Q-34 -342 -36 -282 Q-40 -258 -52 -268 Z" fill="' + c + '"/>',
    bun: (c) => '<circle cx="0" cy="-388" r="22" fill="' + c + '"/><path d="M-47 -322 Q-52 -376 0 -376 Q52 -376 47 -322 Q30 -348 0 -348 Q-30 -348 -47 -322 Z" fill="' + c + '"/>',
    none: () => '',
  };
  // hats follow rig-reference.js (chef, cap); 'band' is the EP8 red headband (experienced_staff)
  const hats = {
    chef: '<path d="M-42 -352 Q-62 -366 -46 -392 Q-32 -420 0 -406 Q32 -420 46 -392 Q62 -366 42 -352 Z" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="-44" y="-358" width="88" height="14" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="4"/>',
    band: '<rect x="-47" y="-354" width="94" height="15" rx="4" fill="#E5402F"/>',
  };
  const hatOf = (o) => o.hat === 'cap' ? '<path d="M-48 -330 Q-50 -380 0 -380 Q50 -380 48 -330 Z" fill="' + (o.hatColor || '#245FA6') + '"/><path d="M20 -334 H74 Q70 -322 46 -322 H20 Z" fill="' + (o.hatColor || '#245FA6') + '"/>' : (o.hat ? hats[o.hat] : '');

  const MOUTH = { smile: 'M-13 -298 Q0 -284 13 -298', flat: 'M-10 -295 H10', worry: 'M-13 -291 Q0 -303 13 -291', open: 'M-11 -297 Q0 -276 11 -297 Z', grin: 'M-16 -300 Q0 -274 16 -300 Z' };

  R.personSVG = (k, o) => {
    const sk = o.skin || '#F3CFAE', sh = o.shirt, pa = o.pants || '#3A4258';
    const arm = (i) => '<g class="' + k + '-a' + i + '"><rect x="-14" y="-10" width="28" height="' + (L1 + 20) + '" rx="14" fill="' + sh + '"/>' +
      '<g class="' + k + '-f' + i + '" transform="translate(0 ' + L1 + ')"><rect x="-11" y="-8" width="22" height="' + (L2 + 12) + '" rx="11" fill="' + sk + '"/><circle cy="' + (L2 + 6) + '" r="15" fill="' + sk + '"/></g></g>';
    let acc = '';
    if (o.apron) acc += '<path d="M-46 -236 H46 L52 -96 Q0 -76 -52 -96 Z" fill="' + o.apron + '" opacity=".95"/><path d="M-26 -262 L-30 -236 M26 -262 L30 -236" stroke="' + o.apron + '" stroke-width="8"/>';
    if (o.lanyard) acc += '<path d="M-20 -262 L0 -196 L20 -262" stroke="#E5402F" stroke-width="7" fill="none"/><rect x="-14" y="-200" width="28" height="36" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="-8" y="-192" width="16" height="6" fill="' + INK + '"/>';
    if (o.tie) acc += '<path d="M0 -262 L-11 -246 L0 -150 L11 -246 Z" fill="' + o.tie + '"/>';
    if (o.buttons) acc += '<circle cx="0" cy="-210" r="6" fill="' + INK + '" opacity=".55"/><circle cx="0" cy="-176" r="6" fill="' + INK + '" opacity=".55"/><circle cx="0" cy="-142" r="6" fill="' + INK + '" opacity=".55"/>';
    const glasses = o.glasses ? '<circle cx="-17" cy="-318" r="19" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="17" cy="-318" r="19" fill="none" stroke="' + INK + '" stroke-width="4"/><path d="M-1 -318 H1" stroke="' + INK + '" stroke-width="4"/>' : '';
    return '<g class="' + k + '">' +
      '<ellipse cx="0" cy="2" rx="86" ry="14" fill="rgba(0,0,0,.14)"/>' +
      '<g class="' + k + '-l0"><rect x="-38" y="-114" width="32" height="112" rx="14" fill="' + pa + '"/><ellipse cx="-22" cy="-3" rx="27" ry="12" fill="#2A2F3A"/></g>' +
      '<g class="' + k + '-l1"><rect x="6" y="-114" width="32" height="112" rx="14" fill="' + pa + '"/><ellipse cx="22" cy="-3" rx="27" ry="12" fill="#2A2F3A"/></g>' +
      '<rect x="-58" y="-266" width="116" height="176" rx="46" fill="' + sh + '"/>' + acc +
      '<g class="' + k + '-ar0" transform="translate(' + SHO[0][0] + ' ' + SHO[0][1] + ')">' + arm(0) + '</g>' +
      '<g class="' + k + '-ar1" transform="translate(' + SHO[1][0] + ' ' + SHO[1][1] + ')">' + arm(1) + '</g>' +
      '<rect x="-15" y="-286" width="30" height="30" fill="' + sk + '"/>' +
      '<g class="' + k + '-hd"><circle cy="-318" r="45" fill="' + sk + '"/>' + (hair[o.hair || 'short'](o.hairColor || '#2A2A33')) + (o.hat === 'band' ? hats.band : '') +
      '<ellipse class="' + k + '-e0" cx="-17" cy="-318" rx="11" ry="13" fill="#fff"/><ellipse class="' + k + '-e1" cx="17" cy="-318" rx="11" ry="13" fill="#fff"/>' +
      '<circle class="' + k + '-p0" cx="-17" cy="-318" r="6" fill="' + INK + '"/><circle class="' + k + '-p1" cx="17" cy="-318" r="6" fill="' + INK + '"/>' +
      '<path class="' + k + '-b0" d="M-30 -342 H-6" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><path class="' + k + '-b1" d="M6 -342 H30" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      (o.hat && o.hat !== 'band' ? hatOf(o) : '') + glasses + (o.stache ? '<path d="M-20 -299 Q-10 -310 0 -302 Q10 -310 20 -299 Q10 -293 0 -297 Q-10 -293 -20 -299 Z" fill="' + (o.hairColor || '#2A2A33') + '"/>' : '') + '<path class="' + k + '-m" d="' + MOUTH.smile + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" fill="none"/></g></g>';
  };

  R.Person = class {
    constructor(host, k) {
      this.k = k; const q = (c) => host.querySelector('.' + k + c);
      this.root = q(''); this.ar = [q('-ar0'), q('-ar1')]; this.f = [q('-f0'), q('-f1')]; this.l = [q('-l0'), q('-l1')];
      this.hd = q('-hd'); this.p = [q('-p0'), q('-p1')]; this.e = [q('-e0'), q('-e1')]; this.m = q('-m'); this.b = [q('-b0'), q('-b1')];
      this.st = { x: 0, y: 0, s: 1, flip: 1, bob: 0 }; this.hand = [[0, 0], [0, 0]]; this.hw = [[0, 0], [0, 0]]; this.mouthType = 'smile'; this.seed = k.length * 1.7 + k.charCodeAt(0);
    }
    place(x, y, o) { o = o || {}; Object.assign(this.st, { x, y, s: o.s || 1, flip: o.flip || 1, bob: o.bob || 0 }); const s = this.st;
      this.root.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + (y + s.bob).toFixed(1) + ') scale(' + (s.flip * s.s).toFixed(3) + ' ' + s.s.toFixed(3) + ')'); }
    show(v) { this.root.style.opacity = clamp(v).toFixed(2); }
    toW(lx, ly) { const s = this.st; return [s.x + s.flip * s.s * lx, s.y + s.bob + s.s * ly]; }
    toL(wx, wy) { const s = this.st; return [(wx - s.x) * s.flip / s.s, (wy - s.y - s.bob) / s.s]; }
    reach(i, tx, ty, bend) {
      const S = SHO[i], dx = tx - S[0], dy = ty - S[1]; let d = Math.hypot(dx, dy); const max = L1 + L2 - 1, min = Math.abs(L1 - L2) + 1; d = Math.min(max, Math.max(min, d));
      const base = Math.atan2(dy, dx), A = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
      const up = base + (bend === undefined ? 1 : bend) * A, E = [S[0] + L1 * Math.cos(up), S[1] + L1 * Math.sin(up)];
      const hx = S[0] + d * Math.cos(base), hy = S[1] + d * Math.sin(base), fa = Math.atan2(hy - E[1], hx - E[0]);
      const th1 = up - Math.PI / 2, th2 = fa - Math.PI / 2 - th1;
      this.ar[i].setAttribute('transform', 'translate(' + S[0] + ' ' + S[1] + ') rotate(' + (th1 * 180 / Math.PI).toFixed(2) + ')');
      this.f[i].setAttribute('transform', 'translate(0 ' + L1 + ') rotate(' + (th2 * 180 / Math.PI).toFixed(2) + ')');
      this.hand[i] = [hx, hy]; const w = this.toW(hx, hy); this.hw[i] = w; return w;
    }
    /** reach to a WORLD point; returns the world position of the hand */
    reachW(i, wx, wy, bend) { const l = this.toL(wx, wy); return this.reach(i, l[0], l[1], bend); }
    rest(i, sway) { return this.reach(i, SHO[i][0] * 1.1 + (sway || 0), SHO[i][1] + 128, i ? 1 : -1); }
    look(lx, ly) { for (let i = 0; i < 2; i++) this.p[i].setAttribute('transform', 'translate(' + (lx * 5).toFixed(2) + ' ' + (ly * 5).toFixed(2) + ')'); }
    /** look at a WORLD point (the head turns a little toward it) */
    lookAt(wx, wy) { const h = this.toW(0, -318), s = this.st, dx = (wx - h[0]) * s.flip, dy = wy - h[1], d = Math.hypot(dx, dy) || 1; this.look(clamp(dx / 120) * 2 - 1 > 1 ? 1 : Math.max(-1, Math.min(1, dx / Math.max(90, d))), Math.max(-1, Math.min(1, dy / Math.max(90, d)))); }
    face(mouth, brow, tilt) {
      if (mouth !== this.mouthType) { this.mouthType = mouth; this.m.setAttribute('d', MOUTH[mouth] || MOUTH.smile); this.m.setAttribute('fill', mouth === 'open' || mouth === 'grin' ? '#7A2E2E' : 'none'); }
      const b = brow || 0; this.b[0].setAttribute('d', 'M-30 ' + (-342 + b * 3) + ' H-6'); this.b[1].setAttribute('d', 'M6 ' + (-342 + b * 3) + ' H30');
      this.b[0].setAttribute('transform', 'rotate(' + (b * -9) + ' -18 -342)'); this.b[1].setAttribute('transform', 'rotate(' + (b * 9) + ' 18 -342)');
      this.hd.setAttribute('transform', 'rotate(' + ((tilt || 0)).toFixed(1) + ' 0 -280)');
    }
    /** blink: call every frame with scene time (a quick blink about every 3.4 s, offset per person) */
    blink(t) { const ph = ((t + this.seed) % 3.4); const c = ph < 0.14 ? Math.sin(ph / 0.14 * Math.PI) : 0; this.e.forEach((e) => e.setAttribute('transform', 'translate(0 -318) scale(1 ' + (1 - 0.9 * c).toFixed(2) + ') translate(0 318)')); }
    walk(ph, amp) { const a = Math.sin(ph) * (amp === undefined ? 24 : amp); this.l[0].setAttribute('transform', 'rotate(' + a.toFixed(1) + ' -22 -112)'); this.l[1].setAttribute('transform', 'rotate(' + (-a).toFixed(1) + ' 22 -112)'); }
    /** x from keyframes [[t,x],...] (linear walk), with the walk cycle and a small bounce while moving; flip: 1 right, -1 left, or [[t,flip],..] steps */
    move(t, kx, y, flip, o) {
      o = o || {};
      const x = R.kl(t, kx)[0], x2 = R.kl(t + 0.06, kx)[0], v = Math.abs(x2 - x) / 0.06, moving = v > 30, fl = Array.isArray(flip) ? R.step(t, flip, flip[0][1]) : (flip || 1);
      this.place(x, y === undefined ? R.FLOOR : y, { flip: fl, s: o.s || 1, bob: moving ? -Math.abs(Math.sin(t * 13 + this.seed)) * 9 : R.bob(t, this.seed) });
      this.walk(moving ? t * 13 + this.seed : 0, moving ? 26 : 0); return { x, moving, flip: fl };
    }
    /** both hands from world keyframes: spec = { l: [[t,x,y]..] | null, r: [[t,x,y]..] | null }; outside the keyframes the hand returns to rest over 0.3 s */
    hands(t, spec, bends) {
      [0, 1].forEach((i) => {
        const kf = spec[i ? 'r' : 'l'], b = bends ? bends[i] : (i ? 1 : -1); if (!kf || !kf.length) { this.rest(i, 0); return; }
        const t0 = kf[0][0], t1 = kf[kf.length - 1][0], rl = this.toW(SHO[i][0] * 1.1, SHO[i][1] + 128), a = clamp((t - (t0 - 0.35)) / 0.35), z = 1 - clamp((t - t1) / 0.35), w = eio(Math.min(a, z));
        const k = R.kf(t, kf), tx = lerp(rl[0], k[0], w), ty = lerp(rl[1], k[1], w); this.reachW(i, tx, ty, b);
      });
    }
  };

  // ---------------------------------------------------------------------------------------------- props (SVG groups, origin at the natural hold point)
  R.bubble = (cls, text, fs, fill, tail) => {
    const lines = String(text).split('\n'), w = Math.round(Math.max(...lines.map((l) => l.length)) * fs * 0.52 + fs * 1.5), h = fs * (0.9 + lines.length * 1.05);
    return '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="' + fs * 0.7 + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="5"/>' +
      (tail ? '<path d="M' + (tail > 0 ? 14 : -14) + ' ' + (h / 2 - 3) + ' l' + (tail > 0 ? 14 : -14) + ' ' + fs * 0.8 + ' l' + (tail > 0 ? -38 : 38) + ' -' + fs * 0.8 + ' z" fill="' + fill + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><rect x="' + (tail > 0 ? 4 : -34) + '" y="' + (h / 2 - 8) + '" width="30" height="10" fill="' + fill + '"/>' : '') +
      lines.map((l, i) => '<text text-anchor="middle" y="' + (-h / 2 + fs * (1.05 + i * 1.05)) + '" font-size="' + fs + '" font-weight="700" fill="' + INK + '">' + l + '</text>').join('') + '</g>';
  };
  R.mark = (cls, ch, size, col) => '<g class="' + cls + '"><text text-anchor="middle" font-size="' + size + '" font-weight="700" fill="' + (col || '#E5402F') + '" stroke="#fff" stroke-width="10" paint-order="stroke">' + ch + '</text></g>';
  R.pen = (cls) => '<g class="' + cls + '"><path d="M0 0 L-10 -58" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L-2 -12" stroke="#E5402F" stroke-width="9" stroke-linecap="round"/></g>';
  R.phone = (cls, screen) => '<g class="' + cls + '"><rect x="-30" y="-56" width="60" height="112" rx="12" fill="' + INK + '"/><rect x="-24" y="-48" width="48" height="94" rx="6" fill="' + (screen || '#fff') + '"/></g>';
  /** an order ticket (paper slip), origin at its top centre */
  R.ticket = (cls, o) => { o = o || {}; const w = o.w || 120, h = o.h || 150;
    return '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="0" width="' + w + '" height="' + h + '" rx="6" fill="' + (o.fill || '#FFF4E3') + '" stroke="' + INK + '" stroke-width="5"/>' +
      (o.title ? '<text text-anchor="middle" y="' + (o.ty || h * 0.38) + '" font-size="' + (o.fs || 30) + '" font-weight="700" fill="' + (o.tc || INK) + '">' + o.title + '</text>' : '<rect x="' + (-w / 2 + 16) + '" y="26" width="' + w * 0.5 + '" height="9" rx="4" fill="' + INK + '"/>') +
      (o.sub ? '<text text-anchor="middle" y="' + (o.sy || h * 0.68) + '" font-size="' + (o.sfs || 24) + '" font-weight="600" fill="' + (o.sc || '#5A6270') + '">' + o.sub + '</text>' : '<rect x="' + (-w / 2 + 16) + '" y="52" width="' + w * 0.6 + '" height="9" rx="4" fill="#B9AFA2"/><rect x="' + (-w / 2 + 16) + '" y="76" width="' + w * 0.4 + '" height="9" rx="4" fill="#B9AFA2"/>') +
      (o.x ? '<g stroke="#E5402F" stroke-width="9" stroke-linecap="round"><path d="M' + -w * 0.3 + ' ' + h * 0.15 + ' L' + w * 0.3 + ' ' + h * 0.85 + ' M' + w * 0.3 + ' ' + h * 0.15 + ' L' + -w * 0.3 + ' ' + h * 0.85 + '"/></g>' : '') + '</g>'; };
  /** a plate with food, origin at the plate centre */
  R.plate = (cls, food) => '<g class="' + cls + '"><ellipse rx="52" ry="13" cy="6" fill="#222733" opacity=".25"/><ellipse rx="48" ry="12" fill="#fff" stroke="' + INK + '" stroke-width="4"/><ellipse rx="28" ry="8" cy="-3" fill="' + (food || '#E5402F') + '"/><circle cx="-8" cy="-9" r="6" fill="#2B7A4B"/><circle cx="10" cy="-8" r="5" fill="#FFC21A"/></g>';
  /** a stack of cardboard boxes (origin bottom centre) */
  R.box = (w, h, c) => '<rect x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + h + '" rx="7" fill="' + (c || '#D9A86C') + '" stroke="' + INK + '" stroke-width="5"/><rect x="-14" y="' + -h + '" width="28" height="' + h + '" fill="#F1D9B0" opacity=".8"/>';
  R.pin = (cls) => '<g class="' + cls + '"><circle cx="0" cy="-8" r="17" fill="#E5402F" stroke="' + INK + '" stroke-width="5"/><circle cx="-5" cy="-13" r="5" fill="#FFB3A8"/></g>';
  R.heart = (cls, s) => '<g class="' + cls + '"><path d="M0 ' + 22 * (s || 1) + ' C-' + 44 * (s || 1) + ' -6 -' + 26 * (s || 1) + ' -34 0 -16 C' + 26 * (s || 1) + ' -34 ' + 44 * (s || 1) + ' -6 0 ' + 22 * (s || 1) + ' Z" fill="#E5402F" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/></g>';


  /** the series cast, same look in every scene: R.CAST.owner etc. as the options of a person */
  R.CAST = {
    // CENTRAL CAST: generated from cast-all.json (Character-Reference-v1) by sync_cast.py; do not hand-edit. Checked by check_cast.mjs.
    owner: {"skin": "#F3CFAE", "pants": "#3A4258", "hair": "short", "hairColor": "#2A2A33", "shirt": "#245FA6", "glasses": true},
    lead: {"shirt": "#F4EBDD", "apron": "#2B7A4B", "hair": "bun", "hairColor": "#3B2A22", "skin": "#E9B98F", "pants": "#3A4258"},
    chef: {"shirt": "#FFFFFF", "apron": "#5A6270", "hat": "chef", "hair": "short", "hairColor": "#4A3426", "skin": "#D9A073", "pants": "#3A4258"},
    buyer: {"shirt": "#2A9D8F", "lanyard": true, "hair": "short", "hairColor": "#2A2A33", "skin": "#E9B98F", "pants": "#3A4258"},
    waiter_a: {"shirt": "#F4EBDD", "apron": "#8CBF9B", "hair": "short", "hairColor": "#5A3A22", "skin": "#D9A073", "pants": "#3A4258"},
    waiter_b: {"shirt": "#F4EBDD", "apron": "#4E89C4", "hair": "long", "hairColor": "#2A2A33", "skin": "#F3CFAE", "pants": "#3A4258"},
    receiver: {"shirt": "#C7791A", "lanyard": true, "hair": "short", "hairColor": "#4A3426", "skin": "#D9A073", "pants": "#3A4258"},
    organizer: {"shirt": "#6B3FA0", "tie": "#FFC21A", "glasses": true, "hair": "long", "hairColor": "#2A2A33", "skin": "#F3CFAE", "pants": "#3A4258"},
    customer_a: {"shirt": "#D8574A", "hat": "cap", "hatColor": "#3A4258", "hair": "short", "hairColor": "#2A2A33", "skin": "#F3CFAE", "pants": "#3A4258"},
    customer_b: {"shirt": "#E6B93D", "hair": "long", "hairColor": "#7A4A2A", "skin": "#D9A073", "pants": "#3A4258"},
    customer_c: {"shirt": "#E88FB0", "hair": "short", "hairColor": "#8A6A4A", "skin": "#E9B98F", "pants": "#3A4258"},
    diner_a: {"shirt": "#B5D99C", "hair": "short", "hairColor": "#3B2A22", "skin": "#E9B98F", "pants": "#3A4258"},
    diner_b: {"shirt": "#C9CED6", "hair": "long", "hairColor": "#B58A5A", "skin": "#F3CFAE", "pants": "#3A4258"},
    supplier_rep: {"shirt": "#F4EBDD", "apron": "#8B5E34", "hat": "cap", "hatColor": "#8B5E34", "hair": "short", "hairColor": "#2A2A33", "skin": "#D9A073", "pants": "#3A4258"},
    rival_worker: {"shirt": "#9E2A2B", "hat": "cap", "hatColor": "#9E2A2B", "hair": "short", "hairColor": "#2A2A33", "skin": "#E9B98F", "pants": "#3A4258"},
    cust_t6: {"shirt": "#C0527A", "hair": "short", "hairColor": "#2A2A33", "skin": "#E9B98F", "glasses": true, "pants": "#3A4258"},
    trainee: {"shirt": "#7BC47F", "hair": "short", "hairColor": "#6A4A2E", "skin": "#F3D2B5", "pants": "#3A4258"},
    experienced_staff: {"shirt": "#8A5A2B", "hat": "band", "hatColor": "#E5402F", "glasses": true, "stache": true, "hair": "short", "hairColor": "#8A8D96", "skin": "#C79A72", "pants": "#3A4258"},
    office_backup: {"shirt": "#7FA3C0", "lanyard": true, "hair": "short", "hairColor": "#B08A5C", "skin": "#E9B98F", "pants": "#3A4258"},
  };
  // legacy names used by older scene files (same people, central codes)
  R.CAST.senior = R.CAST.lead; R.CAST.newbie = R.CAST.trainee; R.CAST.veteran = R.CAST.experienced_staff;
  R.CAST.guest = { shirt: '#6B3FA0', hair: 'long', hairColor: '#2A2A33', skin: '#F3CFAE' };  // LEGACY purple guest: do not use, replace by customer_a/b/c


  // ---------------------------------------------------------------------------------------------- the restaurant world
  const rect = (x, y, w, h, f, ex) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (ex || '') + '/>';
  const stroke = ' stroke="' + INK + '" stroke-width="6"';
  const chair = (x, y, flip) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip || 1) + ' 1)"><rect x="-6" y="-190" width="14" height="190" rx="5" fill="#7A5A3A"/><rect x="-44" y="-112" width="86" height="16" rx="6" fill="#8F623B"' + stroke.replace('6', '4') + '/><rect x="-44" y="-96" width="12" height="96" fill="#7A5A3A"/><rect x="30" y="-96" width="12" height="96" fill="#7A5A3A"/></g>';
  const table = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-120" y="-14" width="240" height="22" rx="8" fill="#B98B5E"' + stroke + '/><rect x="-100" y="8" width="16" height="100" fill="#8F623B"/><rect x="84" y="8" width="16" height="100" fill="#8F623B"/><rect x="-150" y="104" width="300" height="8" rx="4" fill="rgba(0,0,0,.12)"/></g>';
  const seated = (x, y, col, flip) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip || 1) + ' 1)"><rect x="-34" y="-150" width="68" height="150" rx="30" fill="' + col + '"/><circle cy="-186" r="32" fill="#F0C9A4"/><path d="M-32 -192 Q-34 -226 0 -226 Q34 -226 32 -192 Q18 -208 0 -208 Q-18 -208 -32 -192Z" fill="#3A2A22"/></g>';
  const pot = (x, y, s, c) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-30" y="-44" width="60" height="44" rx="8" fill="' + (c || '#8D97A5') + '"' + stroke.replace('6', '4') + '/><rect x="-36" y="-52" width="72" height="12" rx="5" fill="#59606E"' + stroke.replace('6', '4') + '/></g>';
  const plant = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-40" y="-70" width="80" height="70" rx="10" fill="#B8613C"' + stroke.replace('6', '5') + '/><path d="M0 -70 Q-70 -170 -40 -250 Q-10 -190 0 -70 Q10 -200 60 -260 Q70 -160 0 -70 Q40 -150 100 -170 Q80 -90 0 -70" fill="#4C9A5F"' + stroke.replace('6', '4') + ' stroke-linejoin="round"/></g>';
  /** the whole room, drawn behind the people. */
  R.worldBack = () => {
    const F = R.FLOOR; let s = '';
    s += rect(-1500, -1500, 5400, F + 1500, '#EFE6D6');                                  // wall
    s += rect(-1500, F - 260, 5400, 260, '#E6D9C2');                                     // lower wall
    s += rect(-250, 230, 1300, F - 230 - 260, '#E4ECEE');                                // kitchen tile wall
    let tl = ''; for (let x = -250; x <= 1050; x += 70) tl += 'M' + x + ' 230 V' + (F - 260) + ' '; for (let y = 230; y <= F - 260; y += 70) tl += 'M-250 ' + y + ' H1050 ';
    s += '<path d="' + tl + '" fill="none" stroke="#CBD6DA" stroke-width="3"/>';
    s += rect(-1500, F, 5400, 1500, '#CDBFA6') + rect(-1500, F - 12, 5400, 16, '#B9A98C');   // floor
    s += rect(-250, F + 2, 1300, 130, '#BFC6CB', ' opacity=".55"');                          // kitchen floor tiles
    s += rect(1850, F + 2, 1250, 6, '#B9A98C');
    // staff room: a big blank wall (painted panel with four corner brackets) and a bench
    s += rect(-1130, 250, 780, 400, '#F7F2E7', stroke.replace('6', '4')) + '<g fill="' + INK + '"><rect x="-1146" y="238" width="30" height="8"/><rect x="-1146" y="238" width="8" height="30"/><rect x="-364" y="238" width="30" height="8"/><rect x="-342" y="238" width="8" height="30"/><rect x="-1146" y="652" width="30" height="8"/><rect x="-1146" y="630" width="8" height="30"/><rect x="-364" y="652" width="30" height="8"/><rect x="-342" y="630" width="8" height="30"/></g>';
    s += '<g transform="translate(-1180 ' + F + ')"><rect x="-6" y="-300" width="12" height="300" fill="#8F623B"/><rect x="-6" y="-300" width="140" height="12" fill="#8F623B"/><circle cx="40" cy="-270" r="10" fill="#E5402F"/><circle cx="90" cy="-270" r="10" fill="#245FA6"/></g>';
    s += '<g transform="translate(-520 ' + F + ')"><rect x="-120" y="-70" width="240" height="22" rx="8" fill="#B98B5E"' + stroke.replace('6', '5') + '/><rect x="-100" y="-48" width="16" height="48" fill="#8F623B"/><rect x="84" y="-48" width="16" height="48" fill="#8F623B"/></g>';
    // kitchen: stock shelf, door to the back, hood and stove, prep table
    s += '<g transform="translate(60 ' + F + ')">' + rect(-10, -520, 14, 520, '#8F623B') + rect(250, -520, 14, 520, '#8F623B') +
      [0, 1, 2].map((r) => rect(-10, -150 - r * 150, 274, 14, '#B98B5E', stroke.replace('6', '4'))).join('') +
      '<g transform="translate(70 -164)">' + R.box(84, 70, '#D9A86C') + '</g><g transform="translate(170 -164)">' + R.box(100, 56, '#E2B57A') + '</g>' +
      '<g transform="translate(60 -314)">' + R.box(90, 80, '#E2B57A') + '</g><g transform="translate(180 -314)">' + R.box(70, 60, '#D9A86C') + '</g>' + pot(110, -464, 1.1) + pot(200, -464, 0.9, '#B07A4B') + '</g>';
    s += rect(660, 150, 390, 130, '#8D97A5', stroke) + rect(700, 100, 310, 60, '#59606E', stroke) + rect(690, 280, 330, 12, '#2F343E');   // hood
    s += '<g transform="translate(850 ' + (F - 170) + ')">' + rect(-190, 0, 380, 170, '#4A5260', stroke) + rect(-200, -16, 400, 20, '#2F343E', stroke.replace('6', '5')) + '<circle cx="-110" cy="86" r="14" fill="#8D97A5"' + stroke.replace('6', '5') + '/><circle cx="-40" cy="86" r="14" fill="#8D97A5"' + stroke.replace('6', '5') + '/><circle cx="40" cy="86" r="14" fill="#8D97A5"' + stroke.replace('6', '5') + '/><circle cx="110" cy="86" r="14" fill="#8D97A5"' + stroke.replace('6', '5') + '/>' + pot(-110, -16, 1.2, '#59606E') + pot(110, -16, 1.2, '#7B8696') + '</g>';
    s += '<g transform="translate(470 ' + (F - 170) + ')">' + rect(-190, 0, 380, 170, '#8D97A5', stroke) + rect(-200, -14, 400, 20, '#C9D1DB', stroke.replace('6', '5')) + '</g>';
    s += '<g transform="translate(-120 ' + F + ')">' + rect(-80, -420, 160, 420, '#C9D1DB', stroke) + rect(-62, -390, 124, 170, '#B3BDC9') + rect(-62, -204, 124, 170, '#B3BDC9') + rect(54, -330, 10, 60, INK) + '</g>';       // fridge
    // pass window and order desk
    s += rect(1090, 300, 330, 250, '#7C6A55', stroke) + rect(1110, 320, 290, 210, '#FFE9C0') + rect(1110, 320, 290, 16, '#F2A33A') + rect(1070, 540, 370, 18, '#B98B5E', stroke);
    s += '<g transform="translate(1520 ' + F + ')">' + plant(150, 0) + '</g>';
    // dining room: window, plant, tables with chairs and diners, door
    s += '<g transform="translate(2850 330)"><rect x="-190" y="-170" width="380" height="340" rx="16" fill="#CFE6F2"' + stroke.replace('6', '7') + '/><path d="M0 -170 V170 M-190 0 H190" stroke="' + INK + '" stroke-width="6"/><path d="M-170 -150 L-60 -40 M-170 -90 L-110 -30" stroke="#fff" stroke-width="10" opacity=".6"/></g>';
    s += '<g transform="translate(2100 ' + F + ')">' + chair(-170, 0) + chair(170, 0, -1) + '</g><g transform="translate(2450 ' + F + ')">' + chair(-170, 0) + chair(170, 0, -1) + '</g>';
    s += seated(2450 - 170, F - 100, '#7A8394') + seated(2450 + 170, F - 100, '#B8613C', -1);
    s += '<g transform="translate(3140 ' + F + ')"><rect x="-120" y="-540" width="180" height="540" rx="12" fill="#8F623B"' + stroke + '/><rect x="-96" y="-500" width="132" height="240" rx="8" fill="#CFE6F2"/><circle cx="20" cy="-250" r="10" fill="#FFC21A"/></g>';
    return s;
  };
  /** things drawn in front of people standing behind them: prep table front, order desk, table tops */
  R.worldFront = () => {
    const F = R.FLOOR; let s = '';
    s += '<g transform="translate(1630 ' + F + ')">' + rect(-230, -112, 460, 112, '#B98B5E', stroke) + rect(-250, -140, 500, 30, '#D9AC7A', stroke) + '<path d="M-150 -92 V-10 M0 -92 V-10 M150 -92 V-10" stroke="' + INK + '" stroke-width="3" opacity=".22"/></g>';   // order desk front
    s += '<g transform="translate(2100 ' + F + ')">' + table(0, -180) + '</g><g transform="translate(2450 ' + F + ')">' + table(0, -180) + '</g>';
    return s;
  };
  R.DESK = R.FLOOR - 140; R.tableTop = (cx) => ({ x: cx, y: R.FLOOR - 194 });    // y of the tabletop surface line for the dining tables at 2100 and 2450 (and 2800 regular)
  R.regularTable = () => '<g transform="translate(2800 ' + R.FLOOR + ')">' + chair(-170, 0) + '</g>' + seated(2800 - 170, R.FLOOR - 100, '#245FA6') + '<g transform="translate(2800 ' + R.FLOOR + ')">' + table(0, -180) + '</g>';


  // ---------------------------------------------------------------------------------------------- framework name tag (frame-pixel overlay, same look as the tape in earlier episodes)
  /** html for the short framework name; put it in spec.overlay (as a string), then call R.tagRender(S, t, t0, t1) from frame(): pops at t0, leaves at t1 (optional) */
  R.tagHTML = (text, V) => '<p class="tape r90tag" style="font-size:' + (V ? 50 : 46) + 'px;opacity:0;padding:8px 44px 14px;border:6px solid ' + INK + ';border-radius:16px">' + text + '</p>';
  R.tagRender = (S, t, t0, t1) => { const V = S.V, el = S.q('.r90tag'); CF.pop(el, t, t0, t1, 'translate(' + (V ? 80 : 110) + 'px,' + (V ? 280 : 90) + 'px)', -2); };

  R.camSet = (svg, W, H, cx, cy, z) => { const vw = W / z, vh = H / z; svg.setAttribute('viewBox', (cx - vw / 2).toFixed(1) + ' ' + (cy - vh / 2).toFixed(1) + ' ' + vw.toFixed(1) + ' ' + vh.toFixed(1)); };

  // ---------------------------------------------------------------------------------------------- scene scaffold
  const HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : (console.warn('cue not heard', id, alts), 0.5); };
  };
  /** R.scene(id, spec):
        people: { k: {shirt, ...} } drawn in this order     props: { name: '<g>…</g>' } drawn after the people (put them in `order` to interleave)
        order: optional array of 'p:k' / 'r:name' / 'front' to set drawing order      front: true draws the order desk and table tops over the people
        cues(T, V) -> C (scene seconds)     cam(C, V) -> [[t, cx, cy, z], …] or a function t -> [cx, cy, z]     frame(t, S, C, V)      overlay: html string (frame-pixel pieces)
        end: { sub: 'English name', title: 'ภาวะผู้นำตามสถานการณ์', org: '…', next(C), name(C) }   → cream veil, "ตอนหน้า" card and the site block */
  R.scene = (id, spec) => {
    CF.scenes[id] = {
      init(host, api) {
        const W = api.W, H = api.H, V = H > W, T = HEARD(api, id); Object.assign(this, { W, H, V, host, id });
        this.C = spec.cues(T, V);
        const parts = { back: R.worldBack() + (spec.regular ? R.regularTable() : '') };
        const order = spec.order || [...Object.keys(spec.people || {}).map((k) => 'p:' + k), ...(spec.front ? ['front'] : []), ...Object.keys(spec.props || {}).map((k) => 'r:' + k)];
        let body = parts.back;
        for (const o of order) {
          if (o === 'front') body += R.worldFront();
          else if (o[0] === 'p') body += R.personSVG(o.slice(2), spec.people[o.slice(2)]);
          else if (o[0] === 'r') body += '<g class="pr pr-' + o.slice(2) + '" style="opacity:0">' + spec.props[o.slice(2)] + '</g>';
          else if (o[0] === 'h') body += o.slice(2);
        }
        host.insertAdjacentHTML('beforeend', '<svg class="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:hidden">' + body + '</svg>' +
          (spec.overlay ? spec.overlay(V) : '') + (spec.end ? '<div class="endc" style="position:absolute;inset:0;background:rgba(243,238,228,.95);opacity:0"></div>' + KIT.nextCard(V, 'cl-next', spec.end.title, spec.end.sub) + KIT.siteBlock(V, spec.end.org) : ''));
        this.svg = host.querySelector('svg.w'); this.p = {}; this.e = {};
        for (const k of Object.keys(spec.people || {})) this.p[k] = new R.Person(host, k);
        for (const k of Object.keys(spec.props || {})) this.e[k] = host.querySelector('.pr-' + k);
        this.cam = spec.cam(this.C, V);
      },
      render(t) {
        const S = this, C = this.C, V = this.V, c = typeof this.cam === 'function' ? this.cam(t) : R.kf(t, this.cam); R.camSet(this.svg, this.W, this.H, c[0], c[1], c[2]);
        S.hide = () => Object.values(S.e).forEach((el) => { el.style.opacity = 0; });
        S.put = (k, x, y, s, r, t0) => R.put(S.e[k], x, y, s, r, t, t0); S.q = (sel) => S.host.querySelector(sel); S.t = t;
        // props default to hidden each frame, the frame function shows what it needs
        S.hide(); Object.values(S.p).forEach((p) => p.blink(t));
        spec.frame(t, S, C, V);
        if (spec.end) {
          const E = spec.end, tn = E.next(C), tname = E.name(C), tsee = tname - 0.9; S.q('.endc').style.opacity = clamp((t - (tn - 0.5)) / 0.4).toFixed(2);
          KIT.endRender(S.host, t, V, tn, tsee, tname);
        }
      },
    };
  };
  R.mount = () => KIT.mount();
})();
