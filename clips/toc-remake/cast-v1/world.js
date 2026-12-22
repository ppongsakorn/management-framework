/* Theory of Constraints, EP.5 remake, central-cast version (2026-12-23): the same kitchen and simulation as ../case/world.js, but
   the people are drawn with the shared rig (rig.js = Character-Reference-v1/rig-reference.js, rig-ext.js) and the appearance of
   each central-cast id (cast-central.js, generated from cast-all.json): waiter_a / waiter_b serve, trainee / experienced_staff are
   the two new servers, chef cooks behind the stove, lead runs the ticket rail. Seated diners use diner_a, diner_b, customer_b and
   customer_c. With cfg.sinkB, waiter_b helps at the sink and only three servers serve.
   Original note: one illustrated kitchen ("the world") that every scene draws again and films with a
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
    const act = o.servers || [0, 1, 2, 3], free = [0, 1, 2, 3].map((i) => (act.includes(i) ? -1e9 : 1e12)), trips = [[], [], [], []];
    P.forEach((p) => {
      const ok = []; free.forEach((v, i) => { if (v <= p.r - 0.3) ok.push(i); });
      let si; if (ok.length) si = ok[p.k % ok.length]; else { si = act[0]; act.forEach((i) => { if (free[i] < free[si]) si = i; }); }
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
  const RIG = window.RIG, CAST = window.CENTRAL_CAST, SC = 0.56;       // one scale for every person: a head is about 25 world units
  const castSVG = (k, id) => RIG.personSVG(k, CAST[id]);
  const DINERS = [['p_d0', 'diner_a', G.TABLES[0][0] - 36], ['p_d1', 'diner_b', G.TABLES[0][0] + 36], ['p_d2', 'customer_b', G.TABLES[1][0] - 36], ['p_d3', 'customer_c', G.TABLES[1][0] + 36]];
  const SERVERS = [['p_wa', 'waiter_a'], ['p_wb', 'waiter_b'], ['p_tr', 'trainee'], ['p_ex', 'experienced_staff']];
  const SINK_X = 0;                                    // waiter_b at the sink stands left of it, clear of the dirty pile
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

  const staticSVG = (cfgId) => {
    let s = R(-900, -1200, 3900, 1840, '#DDD2BC') + R(-900, 400, 3900, 240, '#E9E0CC');
    let tl = ''; for (let x = -900; x < 3000; x += 64) tl += 'M' + x + ' 400 V640 '; for (let y = 400; y <= 640; y += 60) tl += 'M-900 ' + y + ' H3000 ';
    s += '<path d="' + tl + '" style="fill:none;stroke:#D6CAB0;stroke-width:3"/>' + R(-900, 640, 3900, 900, '#C9BB9F') + R(-900, 640, 3900, 16, '#B5A688');
    s += '@@WASHER@@';
    // sink
    s += '<g>' + R(30, 500, 200, 140, '#8D97A5', ';stroke:' + INK + ';stroke-width:6') + R(46, 488, 168, 26, '#5E6877', ';stroke:' + INK + ';stroke-width:5') +
      '<path d="M200 488 V430 Q200 410 172 410" style="fill:none;stroke:#5E6877;stroke-width:12;stroke-linecap:round"/></g>';
    // clean-plate rack
    s += R(255, 400, 12, 240, WOOD, ';stroke:' + INK + ';stroke-width:5') + R(373, 400, 12, 240, WOOD, ';stroke:' + INK + ';stroke-width:5') + R(255, 556, 130, 14, WOOD, ';stroke:' + INK + ';stroke-width:5') + R(255, 440, 130, 14, WOOD, ';stroke:' + INK + ';stroke-width:5');
    // pantry shelf with tubs
    s += R(486, 380, 12, 260, WOOD, ';stroke:' + INK + ';stroke-width:5') + R(592, 380, 12, 260, WOOD, ';stroke:' + INK + ';stroke-width:5') + R(486, 556, 118, 14, WOOD, ';stroke:' + INK + ';stroke-width:5') + R(486, 460, 118, 14, WOOD, ';stroke:' + INK + ';stroke-width:5') +
    CF.tubBox(520, 556, 44, 52, GRN) + CF.tubBox(572, 556, 40, 40, '#E8A317') + CF.tubBox(526, 460, 48, 44, RED) + CF.tubBox(578, 460, 34, 36, '#8A5A2B');
    // dining tables, with seated customers (central-cast extras) behind them, clipped at the table top
    s += '<defs><clipPath id="' + cfgId + '-dclip"><rect x="1600" y="300" width="600" height="252"/></clipPath></defs><g clip-path="url(#' + cfgId + '-dclip)">' +
      DINERS.map(([k, id, x]) => '<g transform="translate(' + x + ' ' + FLOOR + ') scale(.45)">' + castSVG(k, id) + '</g>').join('') + '</g>';
    G.TABLES.forEach(([x, y]) => {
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
    const kits = [0, 1, 2].map((i) => '<g class="kit kit' + i + '" transform="translate(' + (i - 1) * 19 + ' -6)" style="opacity:0"><rect x="-8" y="-18" width="16" height="18" rx="3" style="fill:' + ['#2B7A4B', '#E8A317', '#E5402F'][i] + ';stroke:' + INK + ';stroke-width:5"/><circle cx="-3" cy="-13" r="3" style="fill:#fff;opacity:.8"/></g>').join('');
    const signs = ['<g transform="translate(120 392)"><rect x="-70" y="-26" width="140" height="42" rx="10" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:5"/><text y="6" style="font-size:28px;font-weight:700;fill:' + INK + ';text-anchor:middle">ล้างจาน</text></g>',
      '<g transform="translate(320 380)"><rect x="-82" y="-26" width="164" height="42" rx="10" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:5"/><text y="6" style="font-size:28px;font-weight:700;fill:' + INK + ';text-anchor:middle">จานสะอาด</text></g>',
      '<g transform="translate(1240 306)"><rect x="-84" y="-26" width="168" height="42" rx="10" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:5"/><text y="6" style="font-size:28px;font-weight:700;fill:' + INK + ';text-anchor:middle">ช่องส่งอาหาร</text></g>'].join('');
    const servers = SERVERS.map(([k, id]) => castSVG(k, id)).join('');
    const tray = '<g class="tray" style="opacity:0"><rect x="-30" y="-6" width="60" height="10" rx="4" style="fill:' + WOOD + ';stroke:' + INK + ';stroke-width:4"/>' + kits + '</g>';
    const held = '<g class="held" style="opacity:0">' + [0, 1, 2].map((i) => '<rect x="' + (-14 + i * 5) + '" y="' + (-22 - i * 4) + '" width="30" height="44" rx="4" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:4"/>').join('') + '</g>';
    const ctub = '<g class="ctub" style="opacity:0"><rect x="-24" y="-30" width="48" height="32" rx="6" style="fill:' + GRN + ';stroke:' + INK + ';stroke-width:5"/></g>';
    // small side board on the stove's left end where the lead can park the ticket stack (scene 5)
    const ledge = R(650, 522, 66, 12, WOOD, ';stroke:' + INK + ';stroke-width:4') + '<path d="M660 534 L700 534 L700 560 Z" style="fill:#8F623B;stroke:' + INK + ';stroke-width:4;stroke-linejoin:round"/>';
    const washer = cfg.sinkB ? '<g class="wsh-back">' + castSVG('p_wsh', 'waiter_b') + '</g>' : '';
    const svg = '<svg width="' + vw + '" height="' + vh + '" viewBox="0 0 ' + vw + ' ' + vh + '" style="display:block"><g class="cam">' +
      staticSVG(cfg.id).replace('@@WASHER@@', washer) + signs + rack + pile +
      castSVG('p_chef', 'chef') + ctub +
      stove + (cfg.ledge ? ledge : '') + castSVG('p_lead', 'lead') + tray + held + rail + tickets + flames + plates + servers + (cfg.sinkB ? '<g class="wsh-front"></g>' : '') +
      (cfg.extra || '') + '</g></svg>';
    host.insertAdjacentHTML('beforeend', '<div class="lyr ' + cfg.id + '-vp" style="inset:auto;left:' + vp.x + 'px;top:' + vp.y + 'px;width:' + vp.w + 'px;height:' + vp.h + 'px;border:8px solid ' + INK + ';border-radius:28px;overflow:hidden;box-shadow:12px 14px 0 rgba(0,0,0,.18);background:#DDD2BC">' + svg + '</div>');
    const root = host.querySelector('.' + cfg.id + '-vp'), q = (c) => root.querySelector(c), qa = (c) => Array.from(root.querySelectorAll(c));
    const W = { root, vw, vh, sim, q, qa, cam: q('.cam'), pl: qa('.pl'), tk: qa('.tk'), fl: qa('.fl'), rp: qa('.rp'), dp: qa('.dp'), kit: qa('.kit'), hob4: q('.hob4'), hob4r: q('.hob4-r'),
      tray: q('.tray'), held: q('.held'), ctub: q('.ctub'), sinkB: !!cfg.sinkB, wshB: q('.wsh-back'), wshF: q('.wsh-front') };
    const P = (k) => new RIG.Person(root, k);
    W.sv = SERVERS.map(([k]) => P(k)); W.chef = P('p_chef'); W.lead = P('p_lead'); W.wsh = cfg.sinkB ? P('p_wsh') : null;
    W.din = DINERS.map(([k]) => P(k));
    if (cfg.sinkB) W.sv[1].show(0);
    W.din.forEach((d, i) => { d.look(i % 2 ? -1 : 1, 0.3); d.face(i === 1 ? 'flat' : 'smile', 0, 0); });
    return W;
  };

  // per-frame update. o: { cam:{cx,cy,z}, cookX, cookWalk, cookFlip, cookReach, tub, hob4, tray:{x,y,n}, lead:{...}, hopeful, newHop, washFace, washBrow }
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
        const u = eo(seg(t, p.g, p.g + 0.15)); px = lerp(G.PASS[0] - 36, sx + 52, u); py = lerp(G.PASS[1] - 12, 504, u); pOp = 1; st.style.opacity = 0;
      } else if (t >= p.T && t < p.e + 0.3) {
        px = G.TABLES[p.tb][0] + ((p.k >> 1) % 2 ? 30 : -30); py = G.TABLES[p.tb][1] - 8; pOp = 1 - clamp01((t - p.e) / 0.3); st.style.opacity = 0;
      }
      pl.setAttribute('transform', 'translate(' + f1(px) + ' ' + f1(py) + ')'); pl.style.opacity = pOp.toFixed(2); pn.style.opacity = pan; tk.style.opacity = tOp.toFixed(2);
    });
    // ---- flames
    W.fl.forEach((fl, b) => {
      const on = cooking && cooking.b === b; fl.setAttribute('transform', 'translate(' + G.BURN[b] + ' 518) scale(' + f1(0.9 + 0.12 * Math.sin(t * 17 + b)) + ')'); fl.style.opacity = on ? 1 : 0;
    });
    // ---- chef: behind the stove he steps to the burner in use and stirs it; o.cookX walks him away (scene 3)
    const ch = W.chef, burnerX = (b) => G.BURN[b] - 34;
    let cx;
    if (o.cookX !== undefined) cx = o.cookX;
    else if (cooking) {
      const prev = P[cooking.p.k - 1], pb = prev ? prev.k % nb : cooking.b;
      cx = lerp(burnerX(pb), burnerX(cooking.b), eio(seg(t, cooking.p.s, cooking.p.s + 0.3)));
    } else {
      let last = null; P.forEach((p) => { if (p.f <= t) last = p; }); cx = last ? burnerX(last.k % nb) : G.COOK;
    }
    const walking = o.cookWalk || 0, fx = o.cookFlip || 1;
    const lift = 44 * clamp01((cx - 690) / 50);         // behind the stove he stands on the raised cook's step, so his torso shows above it
    ch.place(cx, FLOOR - lift - (walking ? 6 * Math.abs(Math.sin(t * 12)) : 0), { s: SC, flip: fx }); ch.walk(t * 12, walking ? 26 : 0);
    if (cooking && o.cookX === undefined) {
      const hx = G.BURN[cooking.b] + 6 * Math.sin(t * 8), hy = 508 + 4 * Math.cos(t * 8);
      ch.reach(1, ...ch.toL(hx, hy), 1);
      if (o.tray && cooking.b === 0 && t - cooking.p.s < 0.45) ch.reach(0, ...ch.toL(o.tray.x + 10, o.tray.y - 14), -1); else ch.reach(0, ...ch.toL(cx - 30, 520), -1);
      ch.look(0.6, 0.6);
    } else if (o.tub) { const hx = cx + 52 * fx, hy = 560; ch.reach(1, ...ch.toL(hx, hy), 1); ch.rest(0); W.ctub.setAttribute('transform', 'translate(' + f1(hx) + ' ' + f1(hy + 14) + ')'); ch.look(fx, 0); }
    else if (o.cookReach) { ch.reach(1, ...ch.toL(o.cookReach[0], o.cookReach[1]), 1); ch.rest(0); ch.look(1, -0.2); }
    else { ch.rest(0); ch.rest(1); ch.look(0, 0.4); }
    W.ctub.style.opacity = o.tub ? 1 : 0;
    const queue = P.filter((p) => t >= p.a && t < p.s).length;
    ch.face(queue >= 4 ? 'worry' : queue >= 2 ? 'flat' : 'smile', queue >= 4 ? 1 : 0, 0);
    // ---- servers (waiter_a, waiter_b, trainee, experienced_staff); with sinkB waiter_b is at the sink instead
    W.sv.forEach((sv, i) => {
      if (W.sinkB && i === 1) return;
      const [x, walk] = serverX(sim, i, t), nx = serverX(sim, i, t + 0.05)[0];
      const carry = P.find((p) => p.si === i && t >= p.g && t < p.T), atPass = P.find((p) => p.si === i && t >= p.w && t < p.g + 0.15);
      const flip = nx > x + 0.3 ? 1 : nx < x - 0.3 ? -1 : (carry ? 1 : -1);
      sv.place(x, FLOOR - walk * 6 * Math.abs(Math.sin(t * 11 + i)), { s: SC, flip }); sv.walk(t * 11 + i, walk ? 24 : 0);
      if (carry) { sv.reach(1, ...sv.toL(x + 52 * flip, 512), 1); sv.reach(0, ...sv.toL(x + 24 * flip, 522), 1); sv.look(1, 0.2); sv.face('smile', 0, 0); }
      else if (atPass && t >= atPass.g - 0.25) { sv.reach(1, ...sv.toL(x - 70, 500), 1); sv.rest(0); sv.look(1, 0.3); sv.face('smile', 0, 0); }
      else {
        const hop = o.hopeful === undefined ? 0 : eo(seg(t, o.hopeful, o.hopeful + 0.4)), nh = (i >= 2 && o.newHop !== undefined) ? eo(seg(t, o.newHop, o.newHop + 0.4)) : 0, up = walk ? 0 : Math.max(hop, nh);
        if (up > 0.01) sv.reach(1, ...sv.toL(x - 40, lerp(560, 440 + 10 * Math.sin(t * 4 + i), up)), -1); else sv.rest(1, 2 * Math.sin(t * 2 + i));
        sv.rest(0, 2 * Math.sin(t * 2 + i + 1)); sv.look(walk ? 1 : 1, walk ? 0 : 0.1);
        sv.face(walk ? 'smile' : (waitAt.length ? 'smile' : 'flat'), walk ? 0 : 0.4, 0);
      }
    });
    // ---- waiter_b at the sink (scenes 5 and 6): faces the sink and scrubs
    if (W.wsh) {
      // o.washWalk = { t0, t1, from }: she leaves her serving spot and walks back to the sink first (scene 5), no plate in hand
      const w = W.wsh, ww = o.washWalk, k = ww ? seg(t, ww.t0, ww.t1) : 1;
      // while walking she is drawn in front of the stove and counters (whole body visible); at the sink she goes back behind the sink counter
      const front = k < 1; if (W.wshF && front !== W.wshFront) { (front ? W.wshF : W.wshB).appendChild(w.root); W.wshFront = front; }
      if (k < 1) {
        const mv = k > 0 ? 1 : 0, x = lerp(ww.from, SINK_X, 0.8 * k + 0.2 * eio(k));
        w.place(x, FLOOR - mv * 6 * Math.abs(Math.sin(t * 11 + 1)), { s: SC, flip: -1 }); w.walk(t * 11 + 1, mv ? 24 : 0);
        w.rest(0, 2 * Math.sin(t * 2)); w.rest(1, 2 * Math.sin(t * 2 + 1)); w.look(1, 0.1); w.face('smile', 0, 0);
      } else {
        w.place(SINK_X, FLOOR, { s: SC, flip: 1 }); w.walk(0, 0);
        w.reach(1, ...w.toL(G.SINK - 48 + 10 * Math.sin(t * 7), 500 + 4 * Math.cos(t * 7)), 1); w.reach(0, ...w.toL(G.SINK - 66 + 8 * Math.sin(t * 7 + 1.5), 506), 1);
        w.look(1, 0.6); w.face(o.washFace || 'flat', o.washBrow || 0.5, 0);
      }
    }
    // ---- lead: o.lead = { x, flip, walk, reach:[x,y], face, brow, look:[lx,ly] } (defaults: at the ticket rail, facing the stove)
    const ld = o.lead || {}, lx = ld.x === undefined ? G.TAKER : ld.x, lf = ld.flip || 1;
    W.lead.show(ld.hide ? 0 : 1);
    W.lead.place(lx, FLOOR - (ld.walk ? 6 * Math.abs(Math.sin(t * 11)) : 0), { s: SC, flip: lf }); W.lead.walk(t * 11, ld.walk ? 24 : 0);
    if (ld.reach) W.lead.reach(1, ...W.lead.toL(ld.reach[0], ld.reach[1]), 1); else W.lead.rest(1, 2 * Math.sin(t * 2));
    if (ld.reach0) W.lead.reach(0, ...W.lead.toL(ld.reach0[0], ld.reach0[1]), 1); else W.lead.rest(0, 2 * Math.sin(t * 2 + 1));
    W.lead.look(...(ld.look || [1, 0.2])); W.lead.face(ld.face || 'smile', ld.brow || 0, 0);
    W.held.style.opacity = ld.held ? 1 : 0; if (ld.held) W.held.setAttribute('transform', 'translate(' + f1(ld.held[0]) + ' ' + f1(ld.held[1]) + ')');
    // ---- tray of kits (scene 3): o.tray = { x, y, n } carried by the lead or set down beside the stove
    if (o.tray) { W.tray.style.opacity = 1; W.tray.setAttribute('transform', 'translate(' + f1(o.tray.x) + ' ' + f1(o.tray.y) + ')'); W.kit.forEach((el, i) => { el.style.opacity = i < o.tray.n ? 1 : 0; }); }
    else W.tray.style.opacity = 0;
    // ---- clean-plate rack and dirty pile
    const rc = racked(sim, t), dc = dirtied(sim, t);
    W.rp.forEach((el, i) => { el.style.opacity = i < rc ? 1 : 0; });
    W.dp.forEach((el, i) => { el.style.opacity = i < dc ? 1 : 0; });
    return { rack: rc, dirty: dc, queue };
  };
  const camAt = (t, ks) => {
    if (t <= ks[0].t) return ks[0];
    for (let i = 0; i < ks.length - 1; i++) if (t < ks[i + 1].t) {
      const p = eio(seg(t, ks[i].t, ks[i + 1].t)), a = ks[i], b = ks[i + 1];
      return { cx: lerp(a.cx, b.cx, p), cy: lerp(a.cy, b.cy, p), z: lerp(a.z, b.z, p) };
    }
    return ks[ks.length - 1];
  };

  Object.assign(CF, { world: { SC, castSVG, FLOOR, racked, G, KS, INK, CREAM, RED, YEL, GRN, BLU, WOOD, runSim, build, update, camAt, pinArt, serverX, notes } });
})();
