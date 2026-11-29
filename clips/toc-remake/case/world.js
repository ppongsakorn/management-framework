/* Theory of Constraints, EP.5 remake: one illustrated kitchen ("the world") that every scene draws again and films with a
   different camera. The kitchen is a real little simulation: order tickets arrive on the rail, the stove makes one dish
   every KS / rate seconds, a dish waits at the pass until a server is free, the server walks it to a table, the plate comes
   back dirty to the sink, is washed and returns to the clean-plate rack. Everything is a pure function of scene-local time.
   World units: floor at y = 640, x runs left to right: sink, rack, pantry, order taker, stove, pass window, servers, tables. */
(() => {
  const CF = window.CF, K = CF.K, { clamp01, seg, eo, eio, eob, lerp } = K;
  const INK = '#1D2430', CREAM = '#FFF4E3', RED = '#E5402F', YEL = '#FFC21A', GRN = '#2B7A4B', BLU = '#245FA6', STEEL = '#4A5260', WOOD = '#B07A4B';
  const FLOOR = 640, KS = 72;                           // a stove at r dishes an hour makes a dish every KS / r seconds of film
  const G = {
    SINK: 120, RACK: 320, PLATER: 440, PANTRY: [490, 600], TAKER: 655, PRINT: 725, RAILY: 300, QFRONT: 1060, QSTEP: 44,
    BURN: [800, 890, 980, 1070], COOK: 935, PASS: [1230, 504], HOME: [1370, 1475, 1580, 1685], TABLES: [[1870, 548], [1990, 548]],
  };
  const f1 = (v) => v.toFixed(1);
  const FOODS = ['#E5402F', '#2B7A4B', '#E8A317', '#8A5A2B', '#C7791A'];

  // ---------------------------------------------------------------------------------------------------------- simulation
  // o: { arr:[t], limit:{n0,max,gap}, block:[[a,b]], rate:(t)=>dishes/h, rack0, wash:{w0,dw}, dirty0, origin:[x,y] }
  const runSim = (o) => {
    const P = [], W = (j) => o.wash.w0 + (j + 1) * o.wash.dw;
    let prevF = -1e9;
    const n = o.arr ? o.arr.length : o.limit.total;
    for (let k = 0; k < n; k++) {
      let a;
      if (o.arr) a = o.arr[k];
      else if (k < o.limit.n0) a = o.limit.first[k];
      else a = P[k - o.limit.max].s + o.limit.gap;                // a new ticket only when a place on the rail opens
      let s = Math.max(a + 0.5, prevF);
      (o.block || []).forEach(([b0, b1]) => { if (s >= b0 && s < b1) s = b1; });
      if (o.rack0 !== undefined && k >= o.rack0) s = Math.max(s, W(k - o.rack0));
      const f = s + KS / o.rate(s); prevF = f;
      P.push({ k, a, s, f, r: f + 0.4 });
    }
    const free = [-1e9, -1e9, -1e9, -1e9], trips = [[], [], [], []];
    P.forEach((p) => {
      const ok = []; free.forEach((v, i) => { if (v <= p.r - 0.3) ok.push(i); });
      let si; if (ok.length) si = ok[p.k % ok.length]; else { si = 0; free.forEach((v, i) => { if (v < free[si]) si = i; }); }
      const w = Math.max(p.r - 0.3, free[si]);
      p.si = si; p.w = w; p.g = w + 0.3; p.T = p.g + 0.15 + 0.9; p.e = p.T + 2.4; p.d = p.e + 0.8; p.tb = p.k % 2;
      free[si] = p.T + 0.2 + 1.0; trips[si].push(p);
    });
    return { P, trips, W, o };
  };
  const serverX = (sim, si, t) => {
    const home = G.HOME[si];
    for (const p of sim.trips[si]) {
      const tx = G.TABLES[p.tb][0] - 55, px = G.PASS[0] + 70;
      if (t < p.w) return [home, 0];
      if (t < p.g) return [lerp(home, px, eio(seg(t, p.w, p.g))), 1];
      if (t < p.g + 0.15) return [px, 0];
      if (t < p.T) return [lerp(px, tx, eio(seg(t, p.g + 0.15, p.T))), 1];
      if (t < p.T + 0.2) return [tx, 0];
      if (t < p.T + 1.2) return [lerp(tx, home, eio(seg(t, p.T + 0.2, p.T + 1.2))), 1];
    }
    return [home, 0];
  };
  // plates on the rack as the camera sees them: a washed plate that the plater takes at once is not counted, so "empty" stays empty
  const racked = (sim, t) => {
    const o = sim.o; if (o.rack0 === undefined) return 10;
    const raw = (u) => { let st = 0, w = 0; sim.P.forEach((p) => { if (p.s <= u + 1e-6) st++; }); for (let j = 0; j < 40; j++) if (sim.W(j) <= u + 1e-6) w++; return o.rack0 - st + w - 1; };
    if (sim.stall === undefined) { sim.stall = 1e9; for (let u = 0; u < 60; u += 0.05) if (raw(u) <= 0) { sim.stall = u; break; } }   // once empty it stays empty: the plater takes each washed plate at once
    return t >= sim.stall ? 0 : Math.max(0, Math.min(12, raw(t)));
  };
  const dirtied = (sim, t) => {
    const o = sim.o; if (o.pile !== undefined) return o.pile; if (!o.wash || o.rack0 === undefined) return 5;
    let back = 0; sim.P.forEach((p) => { if (p.d <= t) back++; });
    const ws = t >= o.wash.w0 ? Math.floor((t - o.wash.w0) / o.wash.dw) + 1 : 0;
    return Math.max(0, Math.min(14, (o.dirty0 === undefined ? 5 : o.dirty0) + back - ws));
  };

  // ---------------------------------------------------------------------------------------------------------- art
  const R = (x, y, w, h, fill, extra) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="fill:' + fill + (extra || '') + '"/>';
  const person = (cls, fill, apron, sc, extra) => '<g class="' + cls + '"><g transform="scale(' + sc + ')">' + CF.body(fill) +
    (apron ? '<rect x="-34" y="-150" width="68" height="84" rx="8" style="fill:' + apron + '"/>' : '') +
    '<path class="' + cls + '-a" d="M-42 -162 L-72 -130" style="fill:none;stroke:' + fill + ';stroke-width:20;stroke-linecap:round"/>' +
    '<path d="M42 -162 L56 -96" style="fill:none;stroke:' + fill + ';stroke-width:22;stroke-linecap:round"/>' + (extra || '') + '</g></g>';
  const cookArt = (cls) => '<g class="' + cls + '"><g transform="scale(.9)">' +
    '<path d="M-22 0 V-70 M22 0 V-70" style="fill:none;stroke:' + INK + ';stroke-width:22;stroke-linecap:round"/>' +
    '<path class="' + cls + '-ao" d="M-40 -160 L-70 -130" style="fill:none;stroke:' + INK + ';stroke-width:32;stroke-linecap:round"/>' +
    '<path class="' + cls + '-ai" d="M-40 -160 L-70 -130" style="fill:none;stroke:' + CREAM + ';stroke-width:20;stroke-linecap:round"/>' +
    '<path d="M-56 -62 Q-62 -160 -40 -178 H40 Q62 -160 56 -62 Z" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:7;stroke-linejoin:round"/>' +
    '<circle cy="-140" r="6" style="fill:' + INK + '"/><circle cy="-110" r="6" style="fill:' + INK + '"/><circle cy="-210" r="32" style="fill:#3A3340"/>' +
    '<g transform="translate(0 -266)">' + CF.hat() + '</g>' +
    '<g class="' + cls + '-tub" style="opacity:0"><rect x="-70" y="-156" width="52" height="34" rx="6" style="fill:' + GRN + ';stroke:' + INK + ';stroke-width:5"/></g></g></g>';
  const plateArt = (k) => '<g class="pl pl' + k + '" style="opacity:0"><g class="pn" style="opacity:0"><ellipse rx="42" ry="10" cy="7" style="fill:#222733"/><path d="M40 6 H84" style="stroke:#222733;stroke-width:9;stroke-linecap:round"/></g>' +
    '<ellipse rx="30" ry="9" style="fill:#fff;stroke:' + INK + ';stroke-width:4"/><ellipse rx="17" ry="6" cy="-3" style="fill:' + FOODS[k % FOODS.length] + '"/>' +
    '<g class="st"><circle cx="-8" cy="-22" r="6" style="fill:#fff;opacity:.8"/><circle cx="8" cy="-34" r="5" style="fill:#fff;opacity:.6"/></g></g>';
  const ticketArt = (k) => '<g class="tk tk' + k + '" style="opacity:0"><rect x="-17" y="0" width="34" height="54" rx="4" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:4"/>' +
    '<rect x="-9" y="12" width="18" height="5" rx="2" style="fill:' + INK + '"/><rect x="-9" y="24" width="12" height="5" rx="2" style="fill:#B9AFA2"/><rect x="-9" y="35" width="15" height="5" rx="2" style="fill:#B9AFA2"/><circle cy="0" r="5" style="fill:' + RED + '"/></g>';
  const flame = (b) => '<g class="fl fl' + b + '" style="opacity:0"><path d="M-17 0 Q-12 -24 0 -38 Q12 -24 17 0 Z" style="fill:' + RED + '"/><path d="M-8 0 Q-5 -14 0 -22 Q5 -14 8 0 Z" style="fill:' + YEL + '"/></g>';
  const pinArt = (cls, text, size, bg, fg, extra) => {
    const w = Math.round(text.length * size * 0.56 + 40), h = size + 26;
    return '<g class="' + cls + '" style="opacity:0"><path d="M-14 0 L0 22 L14 0 Z" style="fill:' + INK + '"/><rect x="' + (-w / 2) + '" y="' + (-h) + '" width="' + w + '" height="' + h + '" rx="16" style="fill:' + bg + ';stroke:' + INK + ';stroke-width:6"/>' +
      '<text y="' + (-h / 2 + size * 0.36) + '" style="font-size:' + size + 'px;font-weight:700;fill:' + fg + ';text-anchor:middle">' + text + '</text>' + (extra || '') + '</g>';
  };
  const notes = (k) => ['#FFE680', '#F7C6BD', '#BFD6F2', '#BFE5CC'][k % 4];

  const staticSVG = () => {
    let s = R(-900, -1200, 3900, 1840, '#DDD2BC') + R(-900, 400, 3900, 240, '#E9E0CC');
    let tl = ''; for (let x = -900; x < 3000; x += 64) tl += 'M' + x + ' 400 V640 '; for (let y = 400; y <= 640; y += 60) tl += 'M-900 ' + y + ' H3000 ';
    s += '<path d="' + tl + '" style="fill:none;stroke:#D6CAB0;stroke-width:3"/>' + R(-900, 640, 3900, 900, '#C9BB9F') + R(-900, 640, 3900, 16, '#B5A688');
    // sink
    s += '<g>' + R(30, 500, 200, 140, '#8D97A5', ';stroke:' + INK + ';stroke-width:6') + R(46, 488, 168, 26, '#5E6877', ';stroke:' + INK + ';stroke-width:5') +
      '<path d="M200 488 V430 Q200 410 172 410" style="fill:none;stroke:#5E6877;stroke-width:12;stroke-linecap:round"/></g>';
    // clean-plate rack
    s += R(255, 400, 12, 240, WOOD, ';stroke:' + INK + ';stroke-width:5') + R(373, 400, 12, 240, WOOD, ';stroke:' + INK + ';stroke-width:5') + R(255, 556, 130, 14, WOOD, ';stroke:' + INK + ';stroke-width:5') + R(255, 440, 130, 14, WOOD, ';stroke:' + INK + ';stroke-width:5');
    // pantry shelf with tubs
    s += R(486, 380, 12, 260, WOOD, ';stroke:' + INK + ';stroke-width:5') + R(592, 380, 12, 260, WOOD, ';stroke:' + INK + ';stroke-width:5') + R(486, 556, 118, 14, WOOD, ';stroke:' + INK + ';stroke-width:5') + R(486, 460, 118, 14, WOOD, ';stroke:' + INK + ';stroke-width:5') +
    CF.tubBox(520, 556, 44, 52, GRN) + CF.tubBox(572, 556, 40, 40, '#E8A317') + CF.tubBox(526, 460, 48, 44, RED) + CF.tubBox(578, 460, 34, 36, '#8A5A2B');
    // dining tables, with seated customers behind them
    G.TABLES.forEach(([x, y]) => {
      [-34, 34].forEach((dx) => { s += '<g transform="translate(' + (x + dx) + ' ' + (y + 6) + ') scale(.42)"><rect x="-44" y="-120" width="88" height="120" rx="30" style="fill:#7A8394"/><circle cy="-150" r="34" style="fill:#7A8394"/></g>'; });
      s += '<ellipse cx="' + x + '" cy="' + y + '" rx="84" ry="16" style="fill:' + WOOD + ';stroke:' + INK + ';stroke-width:6"/>' + R(x - 9, y, 18, 90, '#8F623B', ';stroke:' + INK + ';stroke-width:4') + R(x - 40, 636, 80, 10, '#8F623B', ';stroke:' + INK + ';stroke-width:4');
    });
    // pass window
    s += R(1160, 330, 160, 260, '#7C6A55', ';stroke:' + INK + ';stroke-width:6') + R(1174, 344, 132, 230, '#FFE9C0') + R(1174, 354, 132, 12, '#F2A33A') + R(1160, 508, 160, 14, WOOD, ';stroke:' + INK + ';stroke-width:5') + R(1170, 522, 10, 118, '#8F623B') + R(1300, 522, 10, 118, '#8F623B');
    return s;
  };

  // ---------------------------------------------------------------------------------------------------------- the world object
  // cfg: { id, sim, extra: svg string drawn above everything in the world }
  const build = (host, L, cfg) => {
    const vp = L.vp, vw = vp.w - 16, vh = vp.h - 16, sim = cfg.sim, n = sim.P.length;
    let plates = '', tickets = '', flames = '', rack = '', pile = '';
    for (let k = 0; k < n; k++) { plates += plateArt(k); tickets += ticketArt(k); }
    for (let b = 0; b < 4; b++) flames += flame(b);
    for (let i = 0; i < 12; i++) rack += '<ellipse class="rp rp' + i + '" cx="' + G.RACK + '" cy="' + (550 - i * 11) + '" rx="48" ry="11" style="fill:#fff;stroke:' + INK + ';stroke-width:4;opacity:0"/>';
    for (let i = 0; i < 14; i++) pile += '<g class="dp dp' + i + '" style="opacity:0"><ellipse cx="' + (G.SINK + ((i * 37) % 14) - 7) + '" cy="' + (486 - i * 10) + '" rx="46" ry="11" style="fill:#EFE4D0;stroke:' + INK + ';stroke-width:4"/><ellipse cx="' + (G.SINK + ((i * 23) % 18) - 9) + '" cy="' + (484 - i * 10) + '" rx="20" ry="5" style="fill:#9A6B3C;opacity:.75"/></g>';
    const stove = R(715, 540, 420, 100, STEEL, ';stroke:' + INK + ';stroke-width:6') + R(715, 522, 420, 20, '#2F343E', ';stroke:' + INK + ';stroke-width:5') +
      [0, 1, 2, 3].map((b) => '<circle cx="' + (G.BURN[b]) + '" cy="592" r="14" style="fill:#8D97A5;stroke:' + INK + ';stroke-width:5"/>').join('') +
      [0, 1, 2].map((b) => '<ellipse cx="' + G.BURN[b] + '" cy="520" rx="40" ry="9" style="fill:#171B22"/>').join('') +
      '<g class="hob4" style="opacity:0"><ellipse cx="' + G.BURN[3] + '" cy="520" rx="40" ry="9" style="fill:#171B22"/><circle cx="' + G.BURN[3] + '" cy="520" r="52" style="fill:none;stroke:' + YEL + ';stroke-width:6;stroke-dasharray:10 8" class="hob4-r"/></g>';
    const rail = R(700, 296, 420, 10, '#59606E', ';stroke:' + INK + ';stroke-width:3') + R(704, 280, 8, 26, '#59606E') + R(1108, 280, 8, 26, '#59606E') +
      '<g><rect x="690" y="236" width="76" height="56" rx="8" style="fill:#6B7280;stroke:' + INK + ';stroke-width:5"/><rect x="706" y="284" width="44" height="8" style="fill:' + INK + '"/></g>';
    const kits = [0, 1, 2].map((i) => '<g class="kit kit' + i + '" style="opacity:0"><rect x="-22" y="-26" width="44" height="26" rx="5" style="fill:' + ['#2B7A4B', '#E8A317', '#E5402F'][i] + ';stroke:' + INK + ';stroke-width:5"/><circle cx="-8" cy="-18" r="5" style="fill:#fff;opacity:.8"/><circle cx="8" cy="-14" r="4" style="fill:#fff;opacity:.8"/></g>').join('');
    const signs = ['<g transform="translate(120 392)"><rect x="-70" y="-26" width="140" height="42" rx="10" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:5"/><text y="6" style="font-size:28px;font-weight:700;fill:' + INK + ';text-anchor:middle">ล้างจาน</text></g>',
      '<g transform="translate(320 380)"><rect x="-82" y="-26" width="164" height="42" rx="10" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:5"/><text y="6" style="font-size:28px;font-weight:700;fill:' + INK + ';text-anchor:middle">จานสะอาด</text></g>',
      '<g transform="translate(1240 306)"><rect x="-84" y="-26" width="168" height="42" rx="10" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:5"/><text y="6" style="font-size:28px;font-weight:700;fill:' + INK + ';text-anchor:middle">ช่องส่งอาหาร</text></g>'].join('');
    const servers = [0, 1, 2, 3].map((i) => person('sv' + i, INK, i < 2 ? BLU : YEL, 0.85, i >= 2 ? '<path d="M-30 -236 Q0 -268 30 -236 Z" style="fill:' + YEL + ';stroke:' + INK + ';stroke-width:5"/>' : '<path d="M-30 -236 Q0 -268 30 -236 Z" style="fill:' + BLU + '"/>')).join('');
    const svg = '<svg width="' + vw + '" height="' + vh + '" viewBox="0 0 ' + vw + ' ' + vh + '" style="display:block"><g class="cam">' +
      staticSVG() + signs + rack + pile +
      person('wash', INK, BLU, 0.85, '') + person('plat', INK, '#6B3FA0', 0.85, '') + person('tkr', INK, RED, 0.85, '') + person('hlp', INK, GRN, 0.85, '') + cookArt('cook') +
      stove + kits + rail + tickets + flames + plates + servers +
      '<g class="xs" style="opacity:0">' + person('xs0', '#59606E', '#B9AFA2', 0.85, '') + person('xs1', '#59606E', '#B9AFA2', 0.85, '') + '</g>' +
      (cfg.extra || '') + '</g></svg>';
    host.insertAdjacentHTML('beforeend', '<div class="lyr ' + cfg.id + '-vp" style="inset:auto;left:' + vp.x + 'px;top:' + vp.y + 'px;width:' + vp.w + 'px;height:' + vp.h + 'px;border:8px solid ' + INK + ';border-radius:28px;overflow:hidden;box-shadow:12px 14px 0 rgba(0,0,0,.18);background:#DDD2BC">' + svg + '</div>');
    const root = host.querySelector('.' + cfg.id + '-vp'), q = (c) => root.querySelector(c), qa = (c) => Array.from(root.querySelectorAll(c));
    const W = { root, vw, vh, sim, q, qa, cam: q('.cam'), pl: qa('.pl'), tk: qa('.tk'), fl: qa('.fl'), rp: qa('.rp'), dp: qa('.dp'), kit: qa('.kit'), hob4: q('.hob4'), hob4r: q('.hob4-r'),
      sv: [0, 1, 2, 3].map((i) => q('.sv' + i)), cook: q('.cook'), wash: q('.wash'), plat: q('.plat'), tkr: q('.tkr'), hlp: q('.hlp'), xs: q('.xs'), xs0: q('.xs0'), xs1: q('.xs1') };
    W.ca = [q('.cook-ao'), q('.cook-ai')]; W.tub = q('.cook-tub'); W.sva = [0, 1, 2, 3].map((i) => q('.sv' + i + '-a'));
    return W;
  };

  // per-frame update. o: { cam:{cx,cy,z}, cookX, cookWalk, tub, hob4, kits:[p,p,p], taker:{x?}, helper:{x,on}, plater, extraServers }
  const update = (W, t, o) => {
    const sim = W.sim, P = sim.P, c = o.cam, sz = W.vw * c.z / 880;
    W.cam.setAttribute('transform', 'translate(' + f1(W.vw / 2) + ' ' + f1(W.vh / 2) + ') scale(' + sz.toFixed(4) + ') translate(' + f1(-c.cx) + ' ' + f1(-c.cy) + ')');
    const hob = o.hob4 === undefined ? 0 : o.hob4, nb = hob > 0.5 ? 4 : 3;
    W.hob4.style.opacity = clamp01(hob).toFixed(2); W.hob4r.style.opacity = hob > 0 && hob < 1 ? 1 : 0;
    // ---- tickets and plates
    let cooking = null; const waitAt = [];
    P.forEach((p, k) => {
      const tk = W.tk[k], pl = W.pl[k], pn = pl.querySelector('.pn'), st = pl.querySelector('.st');
      let tOp = 0, pOp = 0, px = 0, py = 0, pan = 0;
      if (t >= p.a && t < p.s) {
        let idx = 0; for (let j = 0; j < k; j++) idx += 1 - eo(seg(t, P[j].s, P[j].s + 0.3));
        const tx = G.QFRONT - G.QSTEP * Math.min(idx, 7), org = sim.o.origin || [G.PRINT, G.RAILY], u = eo(seg(t, p.a, p.a + 0.5));
        const x = lerp(org[0], tx, u), y = lerp(org[1] === G.RAILY ? G.RAILY : org[1], G.RAILY, u) - (org[1] === G.RAILY ? 0 : 60 * Math.sin(Math.PI * u)) + Math.max(0, idx - 7) * 6;
        tk.setAttribute('transform', 'translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + f1(Math.sin(t * 3 + k) * 2.5) + ')'); tOp = clamp01((t - p.a) / 0.1);
      }
      if (t >= p.s && t < p.f) {
        const b = p.k % nb, u = eo(seg(t, p.s, p.s + 0.25)); px = G.BURN[b]; py = 500 - 30 * (1 - u); pOp = 1; pan = 1; cooking = { b, p };
        st.style.opacity = 1; st.setAttribute('transform', 'translate(0 ' + f1(-6 * Math.sin(t * 7 + k)) + ')');
      } else if (t >= p.f && t < p.r) {
        const u = eio(seg(t, p.f, p.r)), b = p.k % nb;
        px = lerp(G.BURN[b], G.PASS[0] - 36, u); py = lerp(500, G.PASS[1] - 12, u) - 40 * Math.sin(Math.PI * u); pOp = 1; st.style.opacity = 0;
      } else if (t >= p.r && t < p.g) {
        let slot = 0; P.forEach((q2) => { if (q2.k < p.k && t >= q2.r && t < q2.g) slot++; });
        px = G.PASS[0] - 36 + slot * 38; py = G.PASS[1] - 12 - slot * 2; pOp = 1; st.style.opacity = 0; waitAt.push(p);
      } else if (t >= p.g && t < p.T) {
        const sx = serverX(sim, p.si, t)[0];
        const u = eo(seg(t, p.g, p.g + 0.15)); px = lerp(G.PASS[0] - 36, sx - 44, u); py = lerp(G.PASS[1] - 12, 500, u); pOp = 1; st.style.opacity = 0;
      } else if (t >= p.T && t < p.e + 0.3) {
        px = G.TABLES[p.tb][0] + ((p.k >> 1) % 2 ? 30 : -30); py = G.TABLES[p.tb][1] - 8; pOp = 1 - clamp01((t - p.e) / 0.3); st.style.opacity = 0;
      }
      pl.setAttribute('transform', 'translate(' + f1(px) + ' ' + f1(py) + ')'); pl.style.opacity = pOp.toFixed(2); pn.style.opacity = pan; tk.style.opacity = tOp.toFixed(2);
    });
    // ---- flames
    W.fl.forEach((fl, b) => {
      const on = cooking && cooking.b === b; fl.setAttribute('transform', 'translate(' + G.BURN[b] + ' 518) scale(' + f1(0.9 + 0.12 * Math.sin(t * 17 + b)) + ')'); fl.style.opacity = on ? 1 : 0;
    });
    // ---- cook (walks, stirs)
    const cx = o.cookX === undefined ? G.COOK : o.cookX, walking = o.cookWalk || 0, bob = cooking ? 2 * Math.sin(t * 9) : 0;
    W.cook.setAttribute('transform', 'translate(' + f1(cx) + ' ' + f1(FLOOR - bob - walking * 5 * Math.abs(Math.sin(t * 12))) + ')');
    let ax = -70, ay = -128;
    if (cooking) { const tx = (G.BURN[cooking.b] - cx) / 0.9, side = tx < 0 ? -1 : 1; ax = tx * 0.8 + 8 * Math.sin(t * 8); ay = -160 + 6 * Math.cos(t * 8); const sx = side * 40; W.ca.forEach((a) => a.setAttribute('d', 'M' + sx + ' -160 L' + f1(ax) + ' ' + f1(ay))); }
    else W.ca.forEach((a) => a.setAttribute('d', 'M-40 -160 L' + f1(-70) + ' ' + f1(-124 + (o.tub ? -14 : 0))));
    W.tub.style.opacity = o.tub ? 1 : 0;
    // ---- servers
    W.sv.forEach((el, i) => {
      const [x, walk] = serverX(sim, i, t), wait = waitAt.length ? 1 : 0;
      el.setAttribute('transform', 'translate(' + f1(x) + ' ' + f1(FLOOR - walk * 7 * Math.abs(Math.sin(t * 11 + i))) + ')');
      const lift = walk ? -6 : (o.hopeful ? -16 * eo(seg(t, o.hopeful, o.hopeful + 0.4)) * (0.6 + 0.4 * Math.sin(t * 4 + i)) : 0);
      W.sva[i].setAttribute('d', 'M-42 -162 L-76 ' + f1(-132 + lift));
    });
    // ---- other people
    const place = (el, x, on, dy) => { el.setAttribute('transform', 'translate(' + f1(x) + ' ' + f1(FLOOR + (dy || 0)) + ')'); el.style.opacity = on === undefined ? 1 : on; };
    place(W.wash, 190, 1, -4 * Math.sin(t * 6)); place(W.tkr, o.takerX === undefined ? G.TAKER : o.takerX, 1);
    place(W.plat, G.PLATER, 1); place(W.hlp, o.helperX === undefined ? 600 : o.helperX, o.helper === undefined ? 0 : o.helper);
    const xs = o.extraServers === undefined ? 0 : o.extraServers; W.xs.style.opacity = xs.toFixed(2);
    W.xs0.setAttribute('transform', 'translate(1745 ' + (FLOOR - (1 - xs) * 30) + ')'); W.xs1.setAttribute('transform', 'translate(1805 ' + (FLOOR - (1 - xs) * 30) + ')');
    // plater reaches for the rack; washer scrubs
    const reach = o.platerReach === undefined ? 0 : o.platerReach, pa = W.root.querySelector('.plat-a');
    pa.setAttribute('d', 'M-42 -162 L' + f1(-76 - 20 * reach) + ' ' + f1(-132 + 4 * reach));
    W.root.querySelector('.wash-a').setAttribute('d', 'M42 -162 L' + f1(40 + 28 * Math.sin(t * 7)) + ' -118');
    // ---- kits at hand
    W.kit.forEach((el, i) => {
      const p = o.kits ? o.kits[i] : 0, x0 = (G.PANTRY[0] + G.PANTRY[1]) / 2, x1 = G.BURN[i] + 45, u = clamp01(p);
      el.setAttribute('transform', 'translate(' + f1(lerp(x0, x1, eo(u))) + ' ' + f1(lerp(470, 512, u) - 90 * Math.sin(Math.PI * u)) + ')'); el.style.opacity = u > 0 ? 1 : 0;
    });
    // ---- clean-plate rack and dirty pile
    const rc = racked(sim, t), dc = dirtied(sim, t);
    W.rp.forEach((el, i) => { el.style.opacity = i < rc ? 1 : 0; });
    W.dp.forEach((el, i) => { el.style.opacity = i < dc ? 1 : 0; });
    return { rack: rc, dirty: dc, queue: P.filter((p) => t >= p.a && t < p.s).length };
  };
  const camAt = (t, ks) => {
    if (t <= ks[0].t) return ks[0];
    for (let i = 0; i < ks.length - 1; i++) if (t < ks[i + 1].t) {
      const p = eio(seg(t, ks[i].t, ks[i + 1].t)), a = ks[i], b = ks[i + 1];
      return { cx: lerp(a.cx, b.cx, p), cy: lerp(a.cy, b.cy, p), z: lerp(a.z, b.z, p) };
    }
    return ks[ks.length - 1];
  };

  Object.assign(CF, { world: { racked, G, KS, INK, CREAM, RED, YEL, GRN, BLU, WOOD, runSim, build, update, camAt, pinArt, serverX, notes } });
})();
