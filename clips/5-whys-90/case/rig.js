/* Drawing kit for the illustrated EP27: faceless-style people with arms that reach, eyes that look, props that follow the hands,
   two backdrops (the shop, the office lift lobby) and a camera that moves over one wide world. Shared by both sizes (scenes.js decides what each
   size shows). No company names, no menu, no money figures. */
(() => {
  const K = CF.K, clamp = K.clamp01, ease = K.eio;
  const INK = '#1D2430';
  const R = (window.RIG = {});

  // keyframes: R.kf(t, [[t0, a, b..], [t1, a, b..]]) -> [a, b..] eased between neighbours
  R.kf = (t, p) => {
    if (t <= p[0][0]) return p[0].slice(1);
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1];
      if (t < b[0]) { const e = ease(clamp((t - a[0]) / (b[0] - a[0]))); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * e); }
    }
    return p[p.length - 1].slice(1);
  };
  R.at = (x, y) => 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')';

  // ------------------------------------------------------------------ people
  const L1 = 68, L2 = 62, SHO = [[-50, -240], [50, -240]];
  const hair = {
    short: (c) => '<path d="M-47 -322 Q-52 -376 0 -376 Q52 -376 47 -322 Q30 -348 0 -348 Q-30 -348 -47 -322 Z" fill="' + c + '"/>',
    long: (c) => '<path d="M-49 -318 Q-56 -380 0 -380 Q56 -380 49 -318 L52 -268 Q40 -258 36 -282 Q34 -342 0 -346 Q-34 -342 -36 -282 Q-40 -258 -52 -268 Z" fill="' + c + '"/>',
    bun: (c) => '<circle cx="0" cy="-388" r="22" fill="' + c + '"/><path d="M-47 -322 Q-52 -376 0 -376 Q52 -376 47 -322 Q30 -348 0 -348 Q-30 -348 -47 -322 Z" fill="' + c + '"/>',
  };
  const MOUTH = { smile: 'M-13 -298 Q0 -284 13 -298', flat: 'M-10 -295 H10', worry: 'M-13 -291 Q0 -303 13 -291', open: 'M-11 -297 Q0 -276 11 -297 Z' };

  R.personSVG = (k, o) => {
    const sk = o.skin || '#F3CFAE', sh = o.shirt, pa = o.pants || '#3A4258';
    const arm = (i) => '<g class="' + k + '-a' + i + '"><rect x="-14" y="-10" width="28" height="' + (L1 + 20) + '" rx="14" fill="' + sh + '"/>' +
      '<g class="' + k + '-f' + i + '" transform="translate(0 ' + L1 + ')"><rect x="-11" y="-8" width="22" height="' + (L2 + 12) + '" rx="11" fill="' + sk + '"/><circle cy="' + (L2 + 6) + '" r="15" fill="' + sk + '"/></g></g>';
    let acc = '';
    if (o.apron) acc += '<path d="M-46 -236 H46 L52 -96 Q0 -76 -52 -96 Z" fill="' + o.apron + '" opacity=".95"/><path d="M-26 -262 L-30 -236 M26 -262 L30 -236" stroke="' + o.apron + '" stroke-width="8"/>';
    if (o.lanyard) acc += '<path d="M-20 -262 L0 -196 L20 -262" stroke="#E5402F" stroke-width="7" fill="none"/><rect x="-14" y="-200" width="28" height="36" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="-8" y="-192" width="16" height="6" fill="' + INK + '"/>';
    if (o.tie) acc += '<path d="M0 -262 L-11 -246 L0 -150 L11 -246 Z" fill="' + o.tie + '"/>';
    const hatSvg = o.hat === 'chef' ? '<path d="M-42 -352 Q-62 -366 -46 -392 Q-32 -420 0 -406 Q32 -420 46 -392 Q62 -366 42 -352 Z" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="-44" y="-358" width="88" height="14" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' : o.hat === 'cap' ? '<path d="M-48 -330 Q-50 -380 0 -380 Q50 -380 48 -330 Z" fill="' + (o.hatColor || '#245FA6') + '"/><path d="M20 -334 H74 Q70 -322 46 -322 H20 Z" fill="' + (o.hatColor || '#245FA6') + '"/>' : '';
    const glasses = o.glasses ? '<circle cx="-17" cy="-318" r="19" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="17" cy="-318" r="19" fill="none" stroke="' + INK + '" stroke-width="4"/><path d="M-1 -318 H1" stroke="' + INK + '" stroke-width="4"/>' : '';
    return '<g class="' + k + '">' +
      '<ellipse cx="0" cy="2" rx="86" ry="14" fill="rgba(0,0,0,.14)"/>' +
      '<g class="' + k + '-l0"><rect x="-38" y="-114" width="32" height="112" rx="14" fill="' + pa + '"/><ellipse cx="-22" cy="-3" rx="27" ry="12" fill="#2A2F3A"/></g>' +
      '<g class="' + k + '-l1"><rect x="6" y="-114" width="32" height="112" rx="14" fill="' + pa + '"/><ellipse cx="22" cy="-3" rx="27" ry="12" fill="#2A2F3A"/></g>' +
      '<rect x="-58" y="-266" width="116" height="176" rx="46" fill="' + sh + '"/>' + acc +
      '<g class="' + k + '-ar0" transform="translate(' + SHO[0][0] + ' ' + SHO[0][1] + ')">' + arm(0) + '</g>' +
      '<g class="' + k + '-ar1" transform="translate(' + SHO[1][0] + ' ' + SHO[1][1] + ')">' + arm(1) + '</g>' +
      '<rect x="-15" y="-286" width="30" height="30" fill="' + sk + '"/>' +
      '<g class="' + k + '-hd"><circle cy="-318" r="45" fill="' + sk + '"/>' + (hair[o.hair || 'short'](o.hairColor || '#2A2A33')) +
      '<ellipse cx="-17" cy="-318" rx="11" ry="13" fill="#fff"/><ellipse cx="17" cy="-318" rx="11" ry="13" fill="#fff"/>' +
      '<circle class="' + k + '-p0" cx="-17" cy="-318" r="6" fill="' + INK + '"/><circle class="' + k + '-p1" cx="17" cy="-318" r="6" fill="' + INK + '"/>' +
      '<path class="' + k + '-b0" d="M-30 -342 H-6" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><path class="' + k + '-b1" d="M6 -342 H30" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      hatSvg + glasses + '<path class="' + k + '-m" d="' + MOUTH.smile + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" fill="none"/></g></g>';
  };

  R.Person = class {
    constructor(host, k) {
      this.k = k; const q = (c) => host.querySelector('.' + k + c);
      this.root = q(''); this.ar = [q('-ar0'), q('-ar1')]; this.f = [q('-f0'), q('-f1')]; this.l = [q('-l0'), q('-l1')];
      this.hd = q('-hd'); this.p = [q('-p0'), q('-p1')]; this.m = q('-m'); this.b = [q('-b0'), q('-b1')];
      this.st = { x: 0, y: 0, s: 1, flip: 1, bob: 0 }; this.hand = [[0, 0], [0, 0]];
      this.mouthType = 'smile';
    }
    // place the feet at (x, y); flip -1 faces left
    place(x, y, o) { o = o || {}; Object.assign(this.st, { x, y, s: o.s || 1, flip: o.flip || 1, bob: o.bob || 0 }); const s = this.st;
      this.root.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + (y + s.bob).toFixed(1) + ') scale(' + (s.flip * s.s).toFixed(3) + ' ' + s.s.toFixed(3) + ')'); }
    show(v) { this.root.style.opacity = v; }
    toW(lx, ly) { const s = this.st; return [s.x + s.flip * s.s * lx, s.y + s.bob + s.s * ly]; }
    toL(wx, wy) { const s = this.st; return [(wx - s.x) * s.flip / s.s, (wy - s.y - s.bob) / s.s]; }
    // two-bone reach of arm i to a point in local coordinates (facing right); bend picks which way the elbow goes
    reach(i, tx, ty, bend) {
      const S = SHO[i], dx = tx - S[0], dy = ty - S[1]; let d = Math.hypot(dx, dy); const max = L1 + L2 - 1, min = Math.abs(L1 - L2) + 1; d = Math.min(max, Math.max(min, d));
      const base = Math.atan2(dy, dx), A = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
      const up = base + (bend === undefined ? 1 : bend) * A, E = [S[0] + L1 * Math.cos(up), S[1] + L1 * Math.sin(up)];
      const hx = S[0] + d * Math.cos(base), hy = S[1] + d * Math.sin(base), fa = Math.atan2(hy - E[1], hx - E[0]);
      const th1 = up - Math.PI / 2, th2 = fa - Math.PI / 2 - th1;
      this.ar[i].setAttribute('transform', 'translate(' + S[0] + ' ' + S[1] + ') rotate(' + (th1 * 180 / Math.PI).toFixed(2) + ')');
      this.f[i].setAttribute('transform', 'translate(0 ' + L1 + ') rotate(' + (th2 * 180 / Math.PI).toFixed(2) + ')');
      this.hand[i] = [hx, hy]; return this.toW(hx, hy);
    }
    rest(i, sway) { return this.reach(i, SHO[i][0] * 1.1 + (sway || 0), SHO[i][1] + 128, i ? 1 : -1); }
    look(lx, ly) { for (let i = 0; i < 2; i++) this.p[i].setAttribute('transform', 'translate(' + (lx * 5).toFixed(2) + ' ' + (ly * 5).toFixed(2) + ')'); }
    face(mouth, brow, tilt) {
      if (mouth !== this.mouthType) { this.mouthType = mouth; this.m.setAttribute('d', MOUTH[mouth]); this.m.setAttribute('fill', mouth === 'open' ? '#7A2E2E' : 'none'); }
      const b = brow || 0; this.b[0].setAttribute('d', 'M-30 ' + (-342 + b * 3) + ' H-6'); this.b[1].setAttribute('d', 'M6 ' + (-342 + b * 3) + ' H30');
      this.b[0].setAttribute('transform', 'rotate(' + (b * -9) + ' -18 -342)'); this.b[1].setAttribute('transform', 'rotate(' + (b * 9) + ' 18 -342)');
      this.hd.setAttribute('transform', 'rotate(' + ((tilt || 0)).toFixed(1) + ' 0 -280)');
    }
    walk(ph, amp) { const a = Math.sin(ph) * (amp === undefined ? 24 : amp); this.l[0].setAttribute('transform', 'rotate(' + a.toFixed(1) + ' -22 -112)'); this.l[1].setAttribute('transform', 'rotate(' + (-a).toFixed(1) + ' 22 -112)'); }
  };

  // ------------------------------------------------------------------ props
  R.box = (w, h, c) => '<rect x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + h + '" rx="7" fill="' + (c || '#D9A86C') + '" stroke="' + INK + '" stroke-width="5"/>' +
    '<rect x="-14" y="' + -h + '" width="28" height="' + h + '" fill="#F1D9B0" opacity=".8"/><path d="M' + -w / 2 + ' ' + (-h * 0.72) + ' H' + w / 2 + '" stroke="' + INK + '" stroke-width="3" opacity=".35"/>';
  R.boxes = (cls, n) => { let h = '<g class="' + cls + '">'; for (let i = 0; i < n; i++) h += '<g transform="translate(' + (i % 2 ? 5 : -3) + ' ' + (-i * 66) + ') rotate(' + (i % 2 ? 1.5 : -1) + ')">' + R.box(132, 66, i % 2 ? '#E2B57A' : '#D9A86C') + '</g>'; return h + '</g>'; };
  R.phone = (cls, screen) => '<g class="' + cls + '"><rect x="-30" y="-56" width="60" height="112" rx="12" fill="' + INK + '"/><rect x="-24" y="-48" width="48" height="94" rx="6" fill="' + (screen || '#fff') + '"/></g>';
  R.bubble = (cls, text, fs, fill, tail) => {
    const w = Math.round(text.length * fs * 0.5 + fs * 1.4);
    return '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="' + -fs * 0.95 + '" width="' + w + '" height="' + fs * 1.9 + '" rx="' + fs * 0.7 + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="5"/>' +
      (tail ? '<path d="M' + (tail > 0 ? 18 : -18) + ' ' + fs * 0.9 + ' l' + (tail > 0 ? 10 : -10) + ' ' + fs * 0.7 + ' l' + (tail > 0 ? -34 : 34) + ' -' + fs * 0.7 + ' z" fill="' + fill + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><rect x="-14" y="' + (fs * 0.9 - 6) + '" width="28" height="9" fill="' + fill + '" transform="translate(' + (tail > 0 ? 24 : -24) + ' 0)"/>' : '') +
      '<text text-anchor="middle" y="' + fs * 0.32 + '" font-size="' + fs + '" font-weight="700" fill="' + INK + '">' + text + '</text></g>';
  };
  R.pin = (cls) => '<g class="' + cls + '"><circle cx="0" cy="-8" r="17" fill="#E5402F" stroke="' + INK + '" stroke-width="5"/><circle cx="-5" cy="-13" r="5" fill="#FFB3A8"/><path d="M0 8 L0 34" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/></g>';
  R.ticket = (cls, w, h, front, sub) => '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="10" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/>' +
    '<text text-anchor="middle" y="' + (-h * 0.02) + '" font-size="' + h * 0.38 + '" font-weight="700" fill="#E5402F">' + front + '</text><text text-anchor="middle" y="' + h * 0.3 + '" font-size="' + h * 0.17 + '" font-weight="700" fill="' + INK + '">' + sub + '</text></g>';

  // ------------------------------------------------------------------ backdrops (world x runs wide so a whip pan and the tall phone crop both stay filled)
  const X0 = -1600, WW = 9000, SHOP_END = 2300;
  R.shopBG = (ox) => '<g transform="translate(' + ox + ' 0)">' + (() => { const w = SHOP_END - X0; return '<rect x="' + X0 + '" y="-1500" width="' + w + '" height="2320" fill="#EFE6D6"/><rect x="' + X0 + '" y="560" width="' + w + '" height="260" fill="#E6D9C2"/>' +
    '<rect x="' + X0 + '" y="820" width="' + w + '" height="1500" fill="#CDBFA6"/><rect x="' + X0 + '" y="808" width="' + w + '" height="16" fill="#B9A98C"/><rect x="2270" y="-1500" width="40" height="2320" fill="#8E99A8"/>'; })() +
    '<g transform="translate(1530 330)"><rect x="-190" y="-170" width="380" height="340" rx="16" fill="#CFE6F2" stroke="' + INK + '" stroke-width="7"/><path d="M0 -170 V170 M-190 0 H190" stroke="' + INK + '" stroke-width="6"/><path d="M-170 -150 L-60 -40 M-170 -90 L-110 -30" stroke="#fff" stroke-width="10" opacity=".6"/></g>' +
    '<g transform="translate(250 820)"><rect x="-44" y="-70" width="88" height="70" rx="10" fill="#B8613C" stroke="' + INK + '" stroke-width="5"/><path d="M0 -70 Q-70 -170 -40 -250 Q-10 -190 0 -70 Q10 -200 60 -260 Q70 -160 0 -70 Q40 -150 100 -170 Q80 -90 0 -70" fill="#4C9A5F" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/></g>' +
    '<rect x="340" y="640" width="1180" height="180" rx="10" fill="#B98B5E" stroke="' + INK + '" stroke-width="6"/><rect x="326" y="622" width="1208" height="30" rx="8" fill="#D9AC7A" stroke="' + INK + '" stroke-width="6"/>' +
    '<path d="M420 668 V800 M700 668 V800 M980 668 V800 M1260 668 V800" stroke="' + INK + '" stroke-width="3" opacity=".25"/></g>';
  R.lobbyBG = (ox) => '<g transform="translate(' + ox + ' 0)">' +
    '<rect x="-200" y="-1500" width="9000" height="2320" fill="#DDE4EB"/><rect x="-200" y="540" width="9000" height="280" fill="#CCD6E0"/>' +
    '<rect x="-200" y="820" width="9000" height="1500" fill="#B4BEC9"/><rect x="-200" y="808" width="9000" height="16" fill="#9AA6B3"/>' +
    '<path d="M-200 1010 H7400 M-200 1210 H7400 M-200 1410 H7400" stroke="#A3AEBB" stroke-width="4"/>' +
    '<g transform="translate(250 820)"><rect x="-44" y="-70" width="88" height="70" rx="10" fill="#7F8CA0" stroke="' + INK + '" stroke-width="5"/><path d="M0 -70 Q-70 -170 -40 -250 Q-10 -190 0 -70 Q10 -200 60 -260 Q70 -160 0 -70 Q40 -150 100 -170 Q80 -90 0 -70" fill="#4C9A5F" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/></g>' +
    '</g>';
  // the lift: doors slide by `open` (0..1); returns markup, placed by R.liftSet
  R.lift = (cls) => '<g class="' + cls + '"><rect x="-190" y="-700" width="380" height="700" rx="10" fill="#8E99A8" stroke="' + INK + '" stroke-width="8"/>' +
    '<rect x="-160" y="-640" width="320" height="640" fill="#2B3240"/><rect class="' + cls + '-in" x="-160" y="-640" width="320" height="640" fill="#FFE9A8" opacity="0"/>' +
    '<g class="' + cls + '-d0"><rect x="-160" y="-640" width="160" height="640" fill="#C9D1DB" stroke="' + INK + '" stroke-width="6"/><rect x="-140" y="-560" width="28" height="360" fill="#E6EBF0" opacity=".7"/></g>' +
    '<g class="' + cls + '-d1"><rect x="0" y="-640" width="160" height="640" fill="#B8C2CE" stroke="' + INK + '" stroke-width="6"/><rect x="112" y="-560" width="28" height="360" fill="#E6EBF0" opacity=".7"/></g>' +
    '<rect x="-80" y="-696" width="160" height="42" rx="8" fill="#1D2430"/><path class="' + cls + '-ar" d="M-22 -666 L0 -684 L22 -666 Z" fill="#7B8696"/>' +
    '<rect x="220" y="-360" width="38" height="78" rx="9" fill="#1D2430"/><circle class="' + cls + '-btn" cx="239" cy="-340" r="9" fill="#7B8696"/><circle cx="239" cy="-306" r="9" fill="#7B8696"/></g>';
  R.liftSet = (host, cls, open, lit) => {
    const q = (c) => host.querySelector('.' + cls + c);
    q('-d0').setAttribute('transform', 'translate(' + (-150 * open).toFixed(1) + ' 0)'); q('-d1').setAttribute('transform', 'translate(' + (150 * open).toFixed(1) + ' 0)');
    q('-in').style.opacity = (0.55 * clamp(open * 3)).toFixed(2); q('-ar').setAttribute('fill', lit ? '#FFC21A' : '#7B8696'); q('-btn').setAttribute('fill', lit ? '#FFC21A' : '#7B8696');
  };
  R.camSet = (svg, V, W, H, cx, cy, z) => { const vw = W / z, vh = H / z; svg.setAttribute('viewBox', (cx - vw / 2).toFixed(1) + ' ' + (cy - vh / 2).toFixed(1) + ' ' + vw.toFixed(1) + ' ' + vh.toFixed(1)); };
})();
