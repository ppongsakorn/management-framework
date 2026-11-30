/* stage.js: a small people-and-props stage for the restaurant series (remake batch).
   Everything is a pure function of scene-local time, so the parallel renderer can draw any frame in any order.
   - actors: faceless silhouettes with two-bone arms (hands reach named poses), a white eye that looks at a target,
     walking (legs and bob follow the real speed), turning (scaleX), and a held prop.
   - props: drawn in a group; a prop is either placed in the world, held by a hand, or tweened between the two (a hand-over).
   - pins: speech/label pills that pop above an actor, a prop or a point.
   - camera: keyframes of (cx, cy, zoom) over the world; floor is at y = 640.
   Authoring: S = CF.stage.scene(...) in scenes.js; see the helpers at the bottom. */
(() => {
  const CF = window.CF, K = CF.K, { clamp01, seg, eo, eio, eob, lerp } = K;
  const INK = '#1D2430', CREAM = '#FFF4E3', RED = '#E5402F', YEL = '#FFC21A', GRN = '#2B7A4B', BLU = '#245FA6', PUR = '#6B3FA0', ORG = '#C7791A', TEAL = '#1F8A8A', WOOD = '#B07A4B', STEEL = '#4A5260', GRY = '#7A8394';
  const FLOOR = 640, f1 = (v) => v.toFixed(1);
  const mix = (a, b, p) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * p) : a + (b - a) * p);

  // ---------------------------------------------------------------- channels (piecewise eased tracks)
  class Ch {
    constructor(init) { this.init = init; this.segs = []; }
    to(t0, t1, v, e) { this.segs.push({ t0, t1, v, e: e || eio }); return this; }
    at(t) {
      let from = this.init, v = this.init;
      for (const s of this.segs) {
        if (t < s.t0) break;
        const p = s.t1 <= s.t0 ? 1 : clamp01((t - s.t0) / (s.t1 - s.t0));
        v = mix(from, s.v, s.e(p)); from = s.v;
      }
      return v;
    }
    last() { return this.segs.length ? this.segs[this.segs.length - 1].v : this.init; }
  }

  // hand targets relative to the shoulder, in actor units (facing +x). y is down.
  const POSE = { down: [10, 124], hold: [62, 66], chest: [48, 52], front: [104, 34], point: [126, -16], up: [48, -112], high: [34, -136], ear: [30, -92], write: [84, 66], give: [112, 38], low: [70, 108], wave: [52, -122], hip: [-8, 84], writeNb: [-19, 34], writeNb2: [-8, 36], deskW: [16, 80], deskW2: [34, 84] };   // hand targets from the shoulder, in rig units (facing +x)
  const pv = (x) => (typeof x === 'string' ? POSE[x] : x);

  // two-bone arm: shoulder (sx,sy), hand offset (px,py) -> [elbow x, elbow y, hand x, hand y]
  const arm = (sx, sy, px, py) => {
    const U = 56, Lw = 56, R = U + Lw - 3; let d = Math.hypot(px, py);
    if (d > R) { px *= R / d; py *= R / d; d = R; }
    if (d < 24) { px = px || 1; d = Math.max(24, d); }
    const a = (U * U - Lw * Lw + d * d) / (2 * d), h = Math.sqrt(Math.max(0, U * U - a * a));
    const mx = sx + (px * a) / d, my = sy + (py * a) / d, nx = -py / d, ny = px / d;
    let ex = mx + nx * h, ey = my + ny * h; const e2x = mx - nx * h, e2y = my - ny * h;
    if (e2y > ey + 0.5 || (Math.abs(e2y - ey) <= 0.5 && e2x < ex)) { ex = e2x; ey = e2y; }
    return [ex, ey, sx + px, sy + py];
  };

  // ---------------------------------------------------------------- people (illustrated rig: faces, brows, hair, costume; two-bone arms that reach)
  const L1 = 68, L2 = 62, SHO = [[-50, -240], [50, -240]], PF = 1;
  const HAIR = {
    short: (c) => '<path d="M-47 -322 Q-52 -376 0 -376 Q52 -376 47 -322 Q30 -348 0 -348 Q-30 -348 -47 -322 Z" fill="' + c + '"/>',
    long: (c) => '<path d="M-49 -318 Q-56 -380 0 -380 Q56 -380 49 -318 L52 -268 Q40 -258 36 -282 Q34 -342 0 -346 Q-34 -342 -36 -282 Q-40 -258 -52 -268 Z" fill="' + c + '"/>',
    bun: (c) => '<circle cx="0" cy="-388" r="22" fill="' + c + '"/><path d="M-47 -322 Q-52 -376 0 -376 Q52 -376 47 -322 Q30 -348 0 -348 Q-30 -348 -47 -322 Z" fill="' + c + '"/>',
    none: () => '',
  };
  const MOUTH = { smile: 'M-13 -298 Q0 -284 13 -298', flat: 'M-10 -295 H10', worry: 'M-13 -291 Q0 -303 13 -291', open: 'M-11 -297 Q0 -276 11 -297 Z' };
  const KINDS = {
    owner: { skin: '#EBC3A0', hair: 'short', hairColor: '#33261F', shirt: '#34415E', apron: RED, stache: true },
    chef: { skin: '#F0C8A5', hair: 'none', shirt: '#FFF8EC', coat: true, hat: 'toque', hairColor: '#6B5A4A' },
    manager: { skin: '#D9A87C', hair: 'short', hairColor: '#1F1B22', shirt: BLU, hat: 'cap', capc: '#1D4F8C' },
    server: { skin: '#F3D2B5', hair: 'bun', hairColor: '#4A2E22', shirt: '#F0B820', apron: '#FFF4E3' },
    cashier: { skin: '#B98A65', hair: 'long', hairColor: '#1E1A22', shirt: PUR },
    buyer: { skin: '#F0C8A5', hair: 'short', hairColor: '#1E1A22', shirt: '#F4F1EA', apron: GRN, lanyard: true, glasses: true },
    finance: { skin: '#E7BE9B', hair: 'short', hairColor: '#7C7F88', shirt: ORG, tie: '#4A2C7A', glasses: true },
    wash: { skin: '#C79A72', hair: 'bun', hairColor: '#2A2A33', shirt: TEAL, apron: '#17696B' },
    tech: { skin: '#D9A87C', hair: 'none', shirt: ORG, coverall: true, hat: 'helmet', stache: true, hairColor: '#2A2A33' },
    newbie: { skin: '#F3D2B5', hair: 'short', hairColor: '#6A4A2E', shirt: '#7BC47F', s: 0.62 },
    vet: { skin: '#C79A72', hair: 'short', hairColor: '#8A8D96', shirt: '#8A5A2B', hat: 'band', glasses: true, stache: true },
    guest: { skin: '#C9CED8', hair: 'short', hairColor: '#7A8394', shirt: '#9AA2B2', guest: true },
  };
  const hatSVG = (k) => {
    if (k.hat === 'toque') return '<g transform="translate(0 -392) scale(1.5)"><path d="M-30 38 V2 Q-48 -8 -38 -30 Q-24 -52 0 -40 Q24 -52 38 -30 Q48 -8 30 2 V38 Z" fill="#FFF8EC" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/></g>';
    if (k.hat === 'cap') return '<path d="M-50 -332 Q0 -402 50 -332 Z" fill="' + k.capc + '"/><path d="M12 -336 H78 V-322 H12 Z" fill="' + k.capc + '"/>';
    if (k.hat === 'helmet') return '<path d="M-54 -330 Q0 -414 54 -330 Z" fill="' + YEL + '" stroke="' + INK + '" stroke-width="5"/><rect x="-58" y="-334" width="116" height="12" rx="5" fill="' + YEL + '" stroke="' + INK + '" stroke-width="5"/>';
    if (k.hat === 'band') return '<rect x="-47" y="-354" width="94" height="15" rx="4" fill="' + RED + '"/>';
    return '';
  };
  const actorSVG = (id, k) => {
    const sk = k.skin, sh = k.shirt, pa = k.guest ? '#7A8394' : '#3A4258', sl = k.coat || k.coverall ? sh : sh;
    const arm = (i) => '<g class="a' + i + '"><rect x="-14" y="-10" width="28" height="' + (L1 + 20) + '" rx="14" fill="' + sl + '"/><g class="f' + i + '" transform="translate(0 ' + L1 + ')"><rect x="-11" y="-8" width="22" height="' + (L2 + 12) + '" rx="11" fill="' + sk + '"/><circle cy="' + (L2 + 6) + '" r="15" fill="' + sk + '"/></g></g>';
    let acc = '';
    if (k.coat) acc += '<path d="M-58 -230 Q0 -180 58 -230 L58 -150 H-58 Z" fill="#fff" opacity=".35"/><circle cx="-14" cy="-210" r="6" fill="' + INK + '"/><circle cx="-14" cy="-178" r="6" fill="' + INK + '"/><circle cx="-14" cy="-146" r="6" fill="' + INK + '"/><path d="M0 -262 V-96" stroke="#D9CFC0" stroke-width="4"/>';
    if (k.coverall) acc += '<path d="M0 -262 V-96" stroke="#8A5A1E" stroke-width="6"/><rect x="-44" y="-200" width="26" height="22" rx="4" fill="none" stroke="#8A5A1E" stroke-width="4"/>';
    if (k.apron) acc += '<path d="M-46 -236 H46 L52 -96 Q0 -76 -52 -96 Z" fill="' + k.apron + '" opacity=".97"/><path d="M-26 -262 L-30 -236 M26 -262 L30 -236" stroke="' + k.apron + '" stroke-width="8"/>';
    if (k.lanyard) acc += '<path d="M-20 -262 L0 -196 L20 -262" stroke="' + RED + '" stroke-width="7" fill="none"/><rect x="-14" y="-200" width="28" height="36" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="-8" y="-192" width="16" height="6" fill="' + INK + '"/>';
    if (k.tie) acc += '<path d="M0 -262 L-11 -246 L0 -150 L11 -246 Z" fill="' + k.tie + '"/>';
    const glasses = k.glasses ? '<circle cx="-17" cy="-318" r="19" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="17" cy="-318" r="19" fill="none" stroke="' + INK + '" stroke-width="4"/><path d="M-1 -318 H1" stroke="' + INK + '" stroke-width="4"/>' : '';
    const stache = k.stache ? '<path d="M-20 -299 Q-10 -310 0 -302 Q10 -310 20 -299 Q10 -293 0 -297 Q-10 -293 -20 -299 Z" fill="' + k.hairColor + '"/>' : '';
    return '<g class="a-' + id + '"><g class="fl">' +
      '<ellipse cx="0" cy="2" rx="86" ry="14" fill="rgba(0,0,0,.14)"/>' +
      '<g class="l0"><rect x="-38" y="-114" width="32" height="112" rx="14" fill="' + pa + '"/><ellipse cx="-22" cy="-3" rx="27" ry="12" fill="#2A2F3A"/></g>' +
      '<g class="l1"><rect x="6" y="-114" width="32" height="112" rx="14" fill="' + pa + '"/><ellipse cx="22" cy="-3" rx="27" ry="12" fill="#2A2F3A"/></g>' +
      '<rect x="-58" y="-266" width="116" height="176" rx="46" fill="' + sh + '"/>' + acc +
      '<g class="ar0" transform="translate(' + SHO[0][0] + ' ' + SHO[0][1] + ')">' + arm(0) + '</g><g class="ar1" transform="translate(' + SHO[1][0] + ' ' + SHO[1][1] + ')">' + arm(1) + '</g>' +
      '<rect x="-15" y="-286" width="30" height="30" fill="' + sk + '"/>' +
      '<g class="hd"><circle cy="-318" r="45" fill="' + sk + '"/>' + HAIR[k.hair || 'short'](k.hairColor || '#2A2A33') +
      '<ellipse cx="-17" cy="-318" rx="11" ry="13" fill="#fff"/><ellipse cx="17" cy="-318" rx="11" ry="13" fill="#fff"/><circle class="p0" cx="-17" cy="-318" r="6" fill="' + INK + '"/><circle class="p1" cx="17" cy="-318" r="6" fill="' + INK + '"/>' +
      '<path class="b0" d="M-30 -342 H-6" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><path class="b1" d="M6 -342 H30" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      glasses + stache + '<path class="m" d="' + MOUTH.smile + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" fill="none"/>' + hatSVG(k) + '</g></g></g>';
  };
  // two-bone reach of arm i (container ar[i], forearm f[i]) to a point in local coordinates (facing right)
  const reach = (e, i, tx, ty, bend) => {
    const S = SHO[i], dx = tx - S[0], dy = ty - S[1]; let d = Math.hypot(dx, dy); const max = L1 + L2 - 1, min = Math.abs(L1 - L2) + 1; d = Math.min(max, Math.max(min, d));
    const base = Math.atan2(dy, dx), A = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
    const up = base + (bend === undefined ? 1 : bend) * A, E = [S[0] + L1 * Math.cos(up), S[1] + L1 * Math.sin(up)];
    const hx = S[0] + d * Math.cos(base), hy = S[1] + d * Math.sin(base), fa = Math.atan2(hy - E[1], hx - E[0]);
    const th1 = up - Math.PI / 2, th2 = fa - Math.PI / 2 - th1;
    e.ar[i].setAttribute('transform', 'translate(' + S[0] + ' ' + S[1] + ') rotate(' + (th1 * 180 / Math.PI).toFixed(2) + ')');
    e.f[i].setAttribute('transform', 'translate(0 ' + L1 + ') rotate(' + (th2 * 180 / Math.PI).toFixed(2) + ')');
    return [hx, hy];
  };

  // ---------------------------------------------------------------- props
  const T = (x, y, size, txt, fill, anchor, extra) => '<text x="' + x + '" y="' + y + '" style="font-size:' + size + 'px;font-weight:700;fill:' + (fill || INK) + ';text-anchor:' + (anchor || 'middle') + (extra || '') + '">' + txt + '</text>';
  const lines = (arr, y0, step, size, fill) => (arr || []).map((l, i) => T(0, y0 + i * step, size, l, fill)).join('');
  const PA = {
    paper: (o) => '<rect x="' + -(o.w || 70) / 2 + '" y="' + -(o.h || 92) / 2 + '" width="' + (o.w || 70) + '" height="' + (o.h || 92) + '" rx="5" style="fill:' + (o.fill || '#fff') + ';stroke:' + INK + ';stroke-width:4.5"/>' +
      (o.label ? lines([].concat(o.label), -(o.h || 92) / 2 + 30, o.fs ? o.fs * 1.15 : 22, o.fs || 19) : [0, 1, 2, 3].map((i) => '<rect x="-24" y="' + (-28 + i * 17) + '" width="' + (i === 3 ? 26 : 48) + '" height="6" rx="3" style="fill:#B9AFA2"/>').join('')),
    sticky: (o) => '<rect x="-34" y="-34" width="68" height="68" rx="5" style="fill:' + (o.fill || '#FFE680') + ';stroke:' + INK + ';stroke-width:4"/>' + (o.label ? lines([].concat(o.label), -4, 20, o.fs || 18) : '<rect x="-20" y="-14" width="40" height="6" rx="3" style="fill:' + INK + '"/><rect x="-20" y="2" width="28" height="6" rx="3" style="fill:#7B8494"/>'),
    notebook: (o) => '<path d="M0 -50 Q-56 -68 -108 -54 V54 Q-56 40 0 58 Z" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:6;stroke-linejoin:round"/><path d="M0 -50 Q56 -68 108 -54 V54 Q56 40 0 58 Z" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:6;stroke-linejoin:round"/>' +
      (o.label ? T(-52, -14, o.fs || 24, o.label, INK) : [-24, 0, 24].map((y, i) => '<rect x="-88" y="' + (y - 4) + '" width="' + (60 - i * 10) + '" height="8" rx="4" style="fill:#B9AFA2"/>').join('')),
    notebookClosed: (o) => '<rect x="-46" y="-58" width="92" height="116" rx="8" style="fill:' + (o.fill || RED) + ';stroke:' + INK + ';stroke-width:7"/><rect x="-46" y="-58" width="18" height="116" style="fill:' + INK + '"/><rect x="-14" y="-30" width="46" height="10" rx="5" style="fill:' + CREAM + '"/><rect x="-14" y="-12" width="34" height="10" rx="5" style="fill:' + CREAM + '"/>',
    phone: (o) => '<rect x="-22" y="-40" width="44" height="80" rx="9" style="fill:' + INK + '"/><rect x="-17" y="-33" width="34" height="62" rx="4" style="fill:' + (o.screen || '#CFE6FF') + '" class="scr"/><circle cy="34" r="3" style="fill:#7B8494"/>' + (o.label ? T(0, -8, 11, o.label, INK) : ''),
    pen: () => '<rect x="-4" y="-34" width="8" height="58" rx="3" style="fill:#2C3E6B;stroke:' + INK + ';stroke-width:2"/><path d="M-4 24 L0 40 L4 24 Z" style="fill:' + INK + '"/>',
    box: (o) => '<rect x="-' + (o.w || 44) + '" y="-' + (o.h || 34) + '" width="' + 2 * (o.w || 44) + '" height="' + 2 * (o.h || 34) + '" rx="4" style="fill:#C9A06B;stroke:' + INK + ';stroke-width:5"/><rect x="-8" y="-' + (o.h || 34) + '" width="16" height="' + 2 * (o.h || 34) + '" style="fill:#E3C99B"/>' + (o.label ? T(0, 6, o.fs || 18, o.label, INK) : ''),
    tub: (o) => '<rect x="-24" y="-28" width="48" height="28" rx="5" style="fill:' + (o.color || GRN) + ';stroke:' + INK + ';stroke-width:5"/><rect x="-28" y="-34" width="56" height="9" rx="4" style="fill:' + INK + '"/><circle cx="-8" cy="-18" r="5" style="fill:#fff;opacity:.8"/><circle cx="8" cy="-14" r="4" style="fill:#fff;opacity:.8"/>',
    plate: (o) => '<ellipse rx="32" ry="9" cy="4" style="fill:#fff;stroke:' + INK + ';stroke-width:4"/><ellipse rx="18" ry="6" cy="0" style="fill:' + (o.color || RED) + '"/>',
    dirty: () => '<ellipse rx="34" ry="9" cy="4" style="fill:#EFE4D0;stroke:' + INK + ';stroke-width:4"/><ellipse rx="16" ry="5" cy="1" style="fill:#9A6B3C;opacity:.8"/>',
    pan: (o) => '<ellipse rx="34" ry="9" style="fill:#171B22"/><path d="M34 0 H92" style="stroke:#171B22;stroke-width:9;stroke-linecap:round"/>' + (o.food === false ? '' : '<ellipse rx="19" ry="6" cy="-5" style="fill:' + (o.color || '#E8A317') + '"/>'),
    ticket: (o) => '<rect x="-17" y="-27" width="34" height="54" rx="4" style="fill:' + (o.fill || CREAM) + ';stroke:' + INK + ';stroke-width:4"/><rect x="-9" y="-15" width="18" height="5" rx="2" style="fill:' + INK + '"/><rect x="-9" y="-3" width="12" height="5" rx="2" style="fill:#B9AFA2"/><rect x="-9" y="8" width="15" height="5" rx="2" style="fill:#B9AFA2"/><circle cy="-27" r="5" style="fill:' + (o.pin || RED) + '"/>' + (o.x ? '<path d="M-12 -18 L12 18 M12 -18 L-12 18" style="stroke:' + RED + ';stroke-width:6;stroke-linecap:round"/>' : ''),
    cash: () => '<rect x="-34" y="-20" width="68" height="40" rx="6" style="fill:#5B6472;stroke:' + INK + ';stroke-width:5"/><circle cx="-12" cy="-4" r="9" style="fill:' + YEL + ';stroke:' + INK + ';stroke-width:3"/><circle cx="8" cy="2" r="9" style="fill:' + YEL + ';stroke:' + INK + ';stroke-width:3"/><circle cx="18" cy="-10" r="9" style="fill:' + YEL + ';stroke:' + INK + ';stroke-width:3"/>',
    sign: (o) => { const w = o.w || Math.round((o.label || '').length * (o.fs || 28) * 0.58 + 36), h = (o.fs || 28) + 22; return '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="10" style="fill:' + (o.fill || CREAM) + ';stroke:' + INK + ';stroke-width:5"/>' + T(0, (o.fs || 28) * 0.36, o.fs || 28, o.label, o.color || INK); },
    clock: (o) => '<circle r="28" style="fill:#fff;stroke:' + INK + ';stroke-width:5"/><path class="hand" d="M0 0 V-18" style="stroke:' + INK + ';stroke-width:4;stroke-linecap:round"/><path d="M0 0 H12" style="stroke:' + INK + ';stroke-width:4;stroke-linecap:round"/>',
    spark: () => '<path class="spk" d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" style="fill:' + YEL + ';stroke:' + RED + ';stroke-width:4"/>',
    toolbox: () => '<rect x="-34" y="-22" width="68" height="44" rx="6" style="fill:' + RED + ';stroke:' + INK + ';stroke-width:5"/><path d="M-16 -22 V-34 H16 V-22" style="fill:none;stroke:' + INK + ';stroke-width:6"/>',
    token: (o) => '<rect x="-30" y="-30" width="60" height="60" rx="10" style="fill:' + (o.fill || '#fff') + ';stroke:' + INK + ';stroke-width:5"/>' + (o.icon || '') + (o.label ? T(0, 52, o.fs || 20, o.label, INK) : ''),
    check: () => '<circle r="26" style="fill:' + GRN + ';stroke:' + INK + ';stroke-width:4"/><path d="M-12 0 l9 10 l16 -20" style="fill:none;stroke:#fff;stroke-width:8;stroke-linecap:round;stroke-linejoin:round"/>',
    custom: (o) => o.svg,
  };

  // ---------------------------------------------------------------- scenery helpers (strings of SVG in world units)
  const R = (x, y, w, h, fill, extra) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="fill:' + fill + (extra || '') + '"/>';
  const ST = ';stroke:' + INK + ';stroke-width:6';
  const SC = {
    room: (o) => { o = o || {}; const wall = o.wall || '#DDD2BC', tile = o.tile || '#E9E0CC';
      let s = R(-1400, -1200, 6000, 1840, wall) + R(-1400, 400, 6000, 240, tile);
      let tl = ''; for (let x = -1400; x < 4600; x += 64) tl += 'M' + x + ' 400 V640 '; for (let y = 400; y <= 640; y += 60) tl += 'M-1400 ' + y + ' H4600 ';
      return s + '<path d="' + tl + '" style="fill:none;stroke:#D6CAB0;stroke-width:3"/>' + R(-1400, 640, 6000, 900, o.floor || '#C9BB9F') + R(-1400, 640, 6000, 16, '#B5A688'); },
    window: (x, y) => R(x, y, 150, 150, '#D4E6F7', ST) + '<path d="M' + (x + 75) + ' ' + y + ' V' + (y + 150) + ' M' + x + ' ' + (y + 75) + ' H' + (x + 150) + '" style="stroke:' + INK + ';stroke-width:5"/>',
    table: (x, w, h) => { h = h || 540; return R(x - w / 2, h, w, 18, WOOD, ST) + R(x - w / 2 + 14, h + 18, 14, 640 - h - 18, '#8F623B', ';stroke:' + INK + ';stroke-width:4') + R(x + w / 2 - 28, h + 18, 14, 640 - h - 18, '#8F623B', ';stroke:' + INK + ';stroke-width:4'); },
    counter: (x, w, h) => { h = h || 548; return R(x - w / 2, h, w, 640 - h, '#A8744A', ST) + R(x - w / 2 - 10, h - 14, w + 20, 18, '#C48B5C', ST); },
    stove: (x, w, burners) => { w = w || 420; const n = burners || 3; let s = R(x - w / 2, 540, w, 100, STEEL, ST) + R(x - w / 2, 522, w, 20, '#2F343E', ';stroke:' + INK + ';stroke-width:5');
      for (let i = 0; i < n; i++) { const bx = x - w / 2 + (w / (n + 1)) * (i + 1); s += '<circle cx="' + bx + '" cy="592" r="14" style="fill:#8D97A5;stroke:' + INK + ';stroke-width:5"/><ellipse cx="' + bx + '" cy="520" rx="40" ry="9" style="fill:#171B22"/>'; } return s; },
    shelf: (x, w) => { w = w || 118; return R(x - w / 2, 380, 12, 260, WOOD, ST) + R(x + w / 2 - 12, 380, 12, 260, WOOD, ST) + R(x - w / 2, 556, w, 14, WOOD, ST) + R(x - w / 2, 460, w, 14, WOOD, ST); },
    sink: (x) => R(x - 100, 500, 200, 140, '#8D97A5', ST) + R(x - 84, 488, 168, 26, '#5E6877', ';stroke:' + INK + ';stroke-width:5') + '<path d="M' + (x + 70) + ' 488 V430 Q' + (x + 70) + ' 410 ' + (x + 42) + ' 410" style="fill:none;stroke:#5E6877;stroke-width:12;stroke-linecap:round"/>',
    rack: (x) => R(x - 65, 400, 12, 240, WOOD, ST) + R(x + 53, 400, 12, 240, WOOD, ST) + R(x - 65, 556, 130, 14, WOOD, ST) + R(x - 65, 440, 130, 14, WOOD, ST),
    fridge: (x, open) => R(x - 80, 380, 160, 260, '#C9D3DD', ST) + '<path d="M' + (x - 80) + ' 500 H' + (x + 80) + '" style="stroke:' + INK + ';stroke-width:5"/>' + (open ? R(x - 66, 392, 132, 100, '#F6FAFD', ';stroke:' + INK + ';stroke-width:4') + R(x - 66, 512, 132, 112, '#F6FAFD', ';stroke:' + INK + ';stroke-width:4') : R(x + 56, 420, 10, 50, STEEL) + R(x + 56, 530, 10, 50, STEEL)),
    rail: (x, w) => R(x, 296, w, 10, '#59606E', ';stroke:' + INK + ';stroke-width:3') + R(x + 4, 280, 8, 26, '#59606E') + R(x + w - 12, 280, 8, 26, '#59606E'),
    pass: (x) => R(x - 80, 330, 160, 260, '#7C6A55', ST) + R(x - 66, 344, 132, 230, '#FFE9C0') + R(x - 66, 354, 132, 12, '#F2A33A') + R(x - 80, 508, 160, 14, WOOD, ST),
    door: (x) => R(x - 70, 330, 140, 310, '#8F623B', ST) + R(x - 52, 350, 104, 270, '#A8744A', ';stroke:' + INK + ';stroke-width:4') + '<circle cx="' + (x + 38) + '" cy="500" r="8" style="fill:' + YEL + '"/>',
    guests: (x, y, n) => { let s = ''; for (let i = 0; i < (n || 2); i++) s += '<g transform="translate(' + (x + i * 62 - ((n || 2) - 1) * 31) + ' ' + y + ') scale(.42)"><rect x="-44" y="-120" width="88" height="120" rx="30" style="fill:#7A8394"/><circle cy="-150" r="34" style="fill:#7A8394"/></g>'; return s; },
    cust: (x) => SC.guests(x - 34, 554, 2) + '<ellipse cx="' + x + '" cy="548" rx="84" ry="16" style="fill:' + WOOD + ';stroke:' + INK + ';stroke-width:6"/>' + R(x - 9, 548, 18, 92, '#8F623B', ';stroke:' + INK + ';stroke-width:4'),
    plant: (x) => R(x - 26, 590, 52, 50, '#B5543A', ST) + '<path d="M' + x + ' 590 Q' + (x - 50) + ' 520 ' + (x - 40) + ' 470 M' + x + ' 590 Q' + x + ' 500 ' + (x + 8) + ' 440 M' + x + ' 590 Q' + (x + 50) + ' 530 ' + (x + 44) + ' 480" style="fill:none;stroke:' + GRN + ';stroke-width:14;stroke-linecap:round"/>',
    wallCal: (x, y, o) => { o = o || {}; let s = R(x, y, 190, 220, '#fff', ST) + R(x, y, 190, 44, RED, ST) + T(x + 95, y + 33, 26, o.title || '', '#fff'); for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) s += R(x + 14 + c * 33, y + 62 + r * 36, 26, 26, '#F1ECE0', ';stroke:' + INK + ';stroke-width:2'); return s; },
  };

  // ---------------------------------------------------------------- the stage
  const build = (host, L, cfg) => {
    const vp = L.vp, fr = L.full ? 0 : 16, vw = vp.w - fr, vh = vp.h - fr, id = cfg.id;
    const A = cfg.actors || {}, P = cfg.props || {}, N = cfg.pins || {};
    let svg = '<svg width="' + vw + '" height="' + vh + '" viewBox="0 0 ' + vw + ' ' + vh + '" style="display:block"><g class="cam">';
    svg += (cfg.bg || SC.room()) + '<g class="lyr-a">';
    Object.keys(A).forEach((k) => { svg += actorSVG(k, A[k].kind); });
    svg += '</g>' + (cfg.fg || '') + '<g class="lyr-p">';
    const pk = Object.keys(P).sort((a, b) => (P[a].z || 0) - (P[b].z || 0));
    pk.forEach((k) => { const p = P[k]; svg += '<g class="p-' + k + '"><g class="pi">' + (p.svg || PA[p.type](p)) + '</g></g>'; });
    svg += '</g><g class="lyr-n">';
    Object.keys(N).forEach((k) => {
      const n = N[k], w = Math.round(n.text.length * (n.size || 34) * 0.56 + 40), h = (n.size || 34) + 26;
      svg += '<g class="n-' + k + '" style="opacity:0"><path d="M-14 0 L0 22 L14 0 Z" style="fill:' + INK + '"/><rect x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + h + '" rx="16" style="fill:' + (n.bg || '#fff') + ';stroke:' + INK + ';stroke-width:6"/>' + T(0, -h / 2 + (n.size || 34) * 0.36, n.size || 34, n.text, n.fg || INK) + '</g>';
    });
    svg += '</g></g></svg>';
    host.insertAdjacentHTML('beforeend', '<div class="lyr ' + id + '-vp" style="inset:auto;left:' + vp.x + 'px;top:' + vp.y + 'px;width:' + vp.w + 'px;height:' + vp.h + 'px;' + (L.full ? '' : 'border:8px solid ' + INK + ';border-radius:28px;box-shadow:12px 14px 0 rgba(0,0,0,.18);') + 'overflow:hidden;background:#DDD2BC">' + svg + '</div>');
    const root = host.querySelector('.' + id + '-vp'), q = (c) => root.querySelector(c);
    const S = { id, root, vw, vh, cfg, cam: q('.cam'), el: {}, pel: {}, nel: {}, hand: {}, headW: {}, propW: {} };
    Object.keys(A).forEach((k) => { const g = q('.a-' + k); S.el[k] = { g, fl: g.querySelector('.fl'), l: [g.querySelector('.l0'), g.querySelector('.l1')], ar: [g.querySelector('.ar0'), g.querySelector('.ar1')], f: [g.querySelector('.f0'), g.querySelector('.f1')], hd: g.querySelector('.hd'), p: [g.querySelector('.p0'), g.querySelector('.p1')], m: g.querySelector('.m'), b: [g.querySelector('.b0'), g.querySelector('.b1')], mouth: 'smile' }; });
    Object.keys(P).forEach((k) => { S.pel[k] = { g: q('.p-' + k), pi: q('.p-' + k + ' .pi') }; });
    Object.keys(N).forEach((k) => { S.nel[k] = q('.n-' + k); });
    return S;
  };

  // world position of a spec: {x,y,r} | {a,h,dx,dy,r} hand | {a,head,dx,dy} | {p,dx,dy}
  const worldOf = (S, sp, t) => {
    if (sp.a !== undefined) {
      const A = S.cfg.actors[sp.a];
      if (sp.head) { const hw = S.headW[sp.a]; return [hw[0] + (sp.dx || 0), hw[1] + (sp.dy || 0), sp.r || 0]; }
      const hh = S.hand[sp.a][sp.h || 'R'], fc = hh[2];
      return [hh[0] + (sp.dx || 0) * (fc < 0 ? -1 : 1), hh[1] + (sp.dy || 0), (sp.r || 0) * (fc < 0 ? -1 : 1)];
    }
    if (sp.p !== undefined) { const pw = S.propW[sp.p]; return [pw[0] + (sp.dx || 0), pw[1] + (sp.dy || 0), (sp.r || 0)]; }
    return [sp.x, sp.y, sp.r || 0];
  };
  const spec = (x, y, r, o) => Object.assign({ x, y, r: r || 0 }, o || {});

  const update = (S, t, camKeys) => {
    const cfg = S.cfg, A = cfg.actors || {}, P = cfg.props || {}, N = cfg.pins || {};
    // camera: scale from the visible world width; the floor sits at a fixed fraction of the frame height
    const V = S.vh > S.vw, cm = cameraAt(S, t, camKeys), sc0 = S.vw / cm.vis, visH = S.vh / sc0, gf = cfg.gf || (V ? 0.7 : 0.8), cy = FLOOR - (gf - 0.5) * visH + (cm.dy || 0);
    S.cam.setAttribute('transform', 'translate(' + f1(S.vw / 2) + ' ' + f1(S.vh / 2) + ') scale(' + sc0.toFixed(4) + ') translate(' + f1(-cm.cx) + ' ' + f1(-cy) + ')');
    // actors
    Object.keys(A).forEach((k) => {
      const a = A[k], e = S.el[k], s = (a.kind.s || 0.68), x = a.x.at(t), fc = a.face.at(t);
      const sp = Math.abs(a.x.at(t + 0.06) - a.x.at(t - 0.06)) / 0.12, m = clamp01(sp / 90), ph = (x / 60) * Math.PI;
      const bob = Math.abs(Math.sin(ph)) * 7 * m + Math.sin(t * 2.3 + (a.ph || 0)) * 1.6 * (1 - m);
      const y = FLOOR - bob - (a.y ? a.y.at(t) : 0);
      e.g.setAttribute('transform', 'translate(' + f1(x) + ' ' + f1(y) + ')');
      e.fl.setAttribute('transform', 'scale(' + (fc * s).toFixed(3) + ' ' + s.toFixed(3) + ')');
      const swing = Math.sin(ph) * 24 * m;
      e.l[0].setAttribute('transform', 'rotate(' + swing.toFixed(1) + ' -22 -112)'); e.l[1].setAttribute('transform', 'rotate(' + (-swing).toFixed(1) + ' 22 -112)');
      // arms: i=0 the back arm, i=1 the front arm; poses (written for the old flat rig) are scaled by PF
      const hands = { L: pv(a.L.at(t)), R: pv(a.R.at(t)) }; S.hand[k] = S.hand[k] || {};
      ['L', 'R'].forEach((h, i) => {
        const p0 = hands[h], sway = (1 - m) * 3.4, tx = SHO[i][0] + p0[0] * PF + Math.sin(t * 1.7 + (a.ph || 0) + i) * sway, ty = SHO[i][1] + p0[1] * PF + Math.cos(t * 1.3 + (a.ph || 0) * 2 + i) * sway;
        const hp = reach(e, i, tx, ty, 1);
        S.hand[k][h] = [x + fc * s * hp[0], y + s * hp[1], fc];
      });
      S.headW[k] = [x, y - 318 * s];
      // face: mouth and brows follow the last expression set for this actor
      let ex = a.moods[0]; for (const mo of a.moods) if (mo.t <= t) ex = mo; else break;
      if (ex.mouth !== e.mouth) { e.mouth = ex.mouth; e.m.setAttribute('d', MOUTH[ex.mouth]); e.m.setAttribute('fill', ex.mouth === 'open' ? '#7A2E2E' : 'none'); }
      const br = ex.brow || 0; e.b[0].setAttribute('d', 'M-30 ' + (-342 + br * 3) + ' H-6'); e.b[1].setAttribute('d', 'M6 ' + (-342 + br * 3) + ' H30');
      e.b[0].setAttribute('transform', 'rotate(' + (br * -9) + ' -18 -342)'); e.b[1].setAttribute('transform', 'rotate(' + (br * 9) + ' 18 -342)');
      // gaze
      const lk = a.look.cur ? a.look.cur(t) : [1, 0], lx = lk[0], ly = lk[1];
      e.hd.setAttribute('transform', 'rotate(' + ((ex.tilt || 0) + lx * 2 + Math.max(0, ly) * 5).toFixed(1) + ' 0 -280)');
      e.p.forEach((pu) => pu.setAttribute('transform', 'translate(' + (lx * 5).toFixed(2) + ' ' + (ly * 8).toFixed(2) + ')'));
    });
    // props
    Object.keys(P).forEach((k) => {
      const p = P[k], el = S.pel[k]; const w = p.ch.at(t); const vis = p.vis.at(t);
      S.propW[k] = [w[0], w[1], w[2]];
      const sc = (p.scale || 1) * (0.55 + 0.45 * eob(clamp01(vis), 1.4));
      el.g.setAttribute('transform', 'translate(' + f1(w[0]) + ' ' + f1(w[1]) + ') rotate(' + f1(w[2]) + ') scale(' + sc.toFixed(3) + ')');
      el.g.style.opacity = clamp01(vis * 1.6).toFixed(2);
      if (p.update) p.update(el, t, S);
    });
    // pins
    Object.keys(N).forEach((k) => {
      const n = N[k], el = S.nel[k], v = n.vis.at(t);
      if (v <= 0.001) { el.style.opacity = 0; return; }
      const w = n.at ? worldOf(S, n.at, t) : [0, 0, 0], pop = 0.4 + 0.6 * eob(clamp01(v), 1.7);
      el.setAttribute('transform', 'translate(' + f1(w[0]) + ' ' + f1(w[1]) + ') rotate(' + f1((n.rot || 0) + w[2] + (1 - clamp01(v)) * -6) + ') scale(' + pop.toFixed(3) + ')'); el.style.opacity = clamp01(v * 3).toFixed(2);
    });
    if (cfg.update) cfg.update(S, t);
  };
  // framing: either fixed keyframes (cfg.cam: [t, cx, cy, z]) or a focus list (cfg.focus: [{t, ids:[actor ids or world x], pad, min, max, dy}])
  const focusTarget = (S, f, t) => {
    const A = S.cfg.actors || {}, V = S.vh > S.vw; let lo = 1e9, hi = -1e9;
    (f.ids || []).forEach((id) => { const x = typeof id === 'number' ? id : (typeof id === 'string' && id[0] === '#') ? (S.propW[id.slice(1)] ? S.propW[id.slice(1)][0] : null) : A[id] ? A[id].x.at(t) : null; if (x === null) return; lo = Math.min(lo, x); hi = Math.max(hi, x); });
    if (lo > hi) { lo = hi = 0; }
    const mn = f.min || (V ? 440 : (f.minD || 1000)), mx = f.max || (V ? 1300 : 1900), vis = Math.min(mx, Math.max(mn, hi - lo + (f.pad === undefined ? (V ? 200 : 420) : f.pad)));
    return { cx: (lo + hi) / 2 + (f.dx || 0), vis, dy: f.dy || 0 };
  };
  const cameraAt = (S, t, camKeys) => {
    const cfg = S.cfg;
    if (cfg.focus && !camKeys) {
      const F = cfg.focus; let i = 0; for (let j = 0; j < F.length; j++) if (F[j].t <= t) i = j;
      const cur = focusTarget(S, F[i], t);
      if (i > 0) { const tr = F[i].tr || 0.9, p = eio(seg(t, F[i].t, F[i].t + tr)); if (p < 1) { const pr = focusTarget(S, F[i - 1], t); return { cx: lerp(pr.cx, cur.cx, p), vis: Math.exp(lerp(Math.log(pr.vis), Math.log(cur.vis), p)), dy: lerp(pr.dy, cur.dy, p) }; } }
      return cur;
    }
    const c0 = camAt(t, camKeys || cfg.cam), ZK = cfg.zk || 1.15; return { cx: c0[0], vis: 880 / (c0[2] * ZK), dy: 0 };
  };
  const camAt = (t, ks) => {
    if (t <= ks[0][0]) return ks[0].slice(1);
    for (let i = 0; i < ks.length - 1; i++) if (t < ks[i + 1][0]) { const p = eio(seg(t, ks[i][0], ks[i + 1][0])), a = ks[i], b = ks[i + 1]; return [lerp(a[1], b[1], p), lerp(a[2], b[2], p), lerp(a[3], b[3], p)]; }
    return ks[ks.length - 1].slice(1);
  };

  // ---------------------------------------------------------------- authoring helpers
  // actor(kind, x): chainable. walk(t0,t1,x) pose(hand,t,name,dur) both(t,name,dur) face(t,dir,dur) lookAt(t, spec) y(t0,t1,v)
  const actor = (kindName, x0, o) => {
    o = o || {};
    const a = { kind: Object.assign({}, KINDS[kindName], o.kind || {}), moods: [{ t: -1e9, mouth: 'smile', brow: 0, tilt: 0 }], x: new Ch(x0), face: new Ch(o.face === undefined ? 1 : o.face), L: new Ch(POSE.down), R: new Ch(POSE.down), y: new Ch(0), ph: o.ph || 0 };
    a.looks = [{ t: -1e9, v: [1, 0] }];
    a.look = { cur: (t) => { let v = a.looks[0].v; for (const l of a.looks) if (l.t <= t) v = l.v; else break; return typeof v === 'function' ? v(t, a) : v; } };
    a.walk = (t0, t1, x) => { a.x.to(t0, t1, x); return a; };
    a.pose = (h, t, name, d) => { (h === 'L' || h === 'R' ? [h] : ['L', 'R']).forEach((hh) => a[hh].to(t, t + (d === undefined ? 0.35 : d), pv(name), eio)); return a; };
    a.both = (t, name, d) => a.pose('LR', t, name, d);
    a.turn = (t, dir, d) => { a.face.to(t, t + (d === undefined ? 0.3 : d), dir); return a; };
    a.lift = (t0, t1, v) => { a.y.to(t0, t1, v); return a; };
    // facial expression from time t on: mouth 'smile' | 'flat' | 'worry' | 'open', brow -2..2 (raised +), head tilt in degrees
    a.expr = (t, mouth, brow, tilt) => { a.moods.push({ t, mouth: mouth || 'smile', brow: brow || 0, tilt: tilt || 0 }); return a; };
    // gaze at a world point [x,y], an actor ('@id'), a prop ('#id') or a fixed local vector
    a.gaze = (t, target) => { a.looks.push({ t, v: target }); return a; };
    return a;
  };
  // prop: placed at spec; set(t,spec) jumps, go(t0,t1,spec,arc) tweens (hand-over), appear/vanish
  const prop = (type, o, at) => {
    const p = Object.assign({ type }, o || {});
    const init = at || spec(0, 0);
    p.init = init; p.segs = [];
    p.vis = new Ch(o && o.hidden ? 0 : 1);
    p.W = (t, S) => 0;
    p.set = (t, sp) => { p.segs.push({ t0: t, t1: t, spec: sp, arc: 0 }); return p; };
    p.go = (t0, t1, sp, arc) => { p.segs.push({ t0, t1, spec: sp, arc: arc || 0 }); return p; };
    p.appear = (t, d) => { p.vis.to(t, t + (d === undefined ? 0.3 : d), 1, eo); return p; };
    p.vanish = (t, d) => { p.vis.to(t, t + (d === undefined ? 0.25 : d), 0, eio); return p; };
    p.ch = { at: (t, S) => { const Sx = p.S; let i = -1; for (let j = 0; j < p.segs.length; j++) if (p.segs[j].t0 <= t) i = j; else break; if (i < 0) return worldOf(Sx, p.init, t); const sg = p.segs[i], from = i > 0 ? p.segs[i - 1].spec : p.init, wt = worldOf(Sx, sg.spec, t); if (sg.t1 <= sg.t0 || t >= sg.t1) return wt; const wf = worldOf(Sx, from, t), pr = eio(clamp01((t - sg.t0) / (sg.t1 - sg.t0))); return [lerp(wf[0], wt[0], pr), lerp(wf[1], wt[1], pr) - (sg.arc || 0) * Math.sin(Math.PI * pr), lerp(wf[2], wt[2], pr)]; } };
    return p;
  };
  // pin: shows from t0 to t1 above `at` (a spec), pops in
  const pin = (text, at, o) => Object.assign({ text, at, vis: new Ch(0) }, o || {});
  const show = (n, t0, t1) => { n.vis.to(t0, t0 + 0.3, 1, (x) => eob(x, 1.5)); if (t1 !== undefined) n.vis.to(t1, t1 + 0.25, 0, eio); return n; };
  const head = (id, dy, dx) => ({ a: id, head: true, dx: dx || 0, dy: dy === undefined ? -90 : dy });
  const hand = (id, h, dx, dy, r) => ({ a: id, h: h || 'R', dx: dx || 0, dy: dy || 0, r: r || 0 });
  const at = (x, y, r) => spec(x, y, r);

  // wire props to the stage after build (they need S for attachments); gaze targets resolved here
  const finish = (S) => {
    const P = S.cfg.props || {}, A = S.cfg.actors || {};
    Object.keys(P).forEach((k) => { P[k].S = S; });
    Object.keys(A).forEach((k) => { A[k].looks.forEach((l) => { const v = l.v; if (typeof v === 'string') {
      l.v = (t) => { const tg = v[0] === '@' ? S.headW[v.slice(1)] : (S.propW[v.slice(1)] || [0, 0]); const hw = S.headW[k] || [0, 0], fc = A[k].face.at(t), dx = tg[0] - hw[0], dy = tg[1] - hw[1], d = Math.hypot(dx, dy) || 1; return [(dx / d) * (fc < 0 ? -1 : 1), dy / d]; };
    } else if (Array.isArray(v) && v.length === 3 && v[2] === 'w') {
      l.v = (t) => { const hw = S.headW[k] || [0, 0], fc = A[k].face.at(t), dx = v[0] - hw[0], dy = v[1] - hw[1], d = Math.hypot(dx, dy) || 1; return [(dx / d) * (fc < 0 ? -1 : 1), dy / d]; };
    } }); });
    return S;
  };

  CF.stage = { build, update, finish, actor, prop, pin, show, head, hand, at, spec, SC, PA, KINDS, POSE, Ch, R, T, camAt, FLOOR, C: { INK, CREAM, RED, YEL, GRN, BLU, PUR, ORG, TEAL, WOOD, STEEL, GRY } };
})();
