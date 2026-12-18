/* lib27.js: shared helpers for the rig27 remakes (EP14-16): timing from the spoken words, camera, people moving, a street backdrop in the same flat
   style as shop27.js, and small props. Loaded after rig27.js, shop27.js and cast-central.js. People are only ever drawn from window.CAST (the locked central cast). */
(() => {
  const CF = window.CF, K = CF.K, { seg } = K, R = window.RIG, S = window.SHOP, INK = '#1D2430', kf = R.kf, FLOOR = S.FLOOR;
  const L = (window.L27 = { INK, FLOOR, kf, seg, R, S, CF, K, put: CF.put, at: R.at });
  const lerp = (a, b, u) => a + (b - a) * u; L.lerp = lerp; L.eio = K.eio; const sg = (t, a, b) => K.eio(seg(t, a, b)); L.sg = sg;
  L.q = (h, c) => h.querySelector(c);
  L.atp = (x, y) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
  L.bob = (t, k) => Math.sin(t * 2.1 + (k || 0)) * 2.5;
  L.HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : 0.5; };
  };
  L.camSet = (self, t, desk, mob) => { const c = kf(t, self.V ? mob : desk); R.camSet(self.svg, self.V, self.W, self.H, c[0], c[1], c[2]); return c; };
  L.camAt = (self, t, desk, mob) => kf(t, self.V ? mob : desk);
  L.svgOpen = (self, W, H, body) => { self.W = W; self.H = H; self.V = H > W; return '<svg class="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:hidden">' + body + '</svg>'; };
  L.op = (el, v) => { el.style.opacity = Math.max(0, Math.min(1, v)).toFixed(2); };
  L.G = (cls, inner) => '<g class="' + cls + '">' + inner + '</g>';
  L.P = (p, i, wx, wy, bend) => { const l = p.toL(wx, wy); return p.reach(i, l[0], l[1], bend === undefined ? 1 : bend); };           // arm i to a world point; returns the hand in world
  L.PM = (p, i, a, b, u, bend) => L.P(p, i, lerp(a[0], b[0], u), lerp(a[1], b[1], u), bend);
  L.rest = (p, sw) => { p.rest(0, sw); p.rest(1, -sw); };
  // walk from x0 to x1 between t0 and t1 (arms swing, legs step); returns x
  L.walkTo = (p, k, x0, x1, t, t0, t1, y, face) => {
    const u = sg(t, t0, t1), mv = t > t0 && t < t1, x = lerp(x0, x1, u);
    p.place(x, y === undefined ? FLOOR : y, { flip: face || (x1 >= x0 ? 1 : -1), bob: mv ? -Math.abs(Math.sin(t * 11 + k)) * 7 : L.bob(t, k) });
    if (mv) { p.walk(t * 11 + k, 26); } else p.walk(0, 0); return x;
  };
  L.moving = (t, t0, t1) => t > t0 && t < t1;
  L.swing = (p, t, k, on) => { if (on) L.rest(p, 30 * Math.sin(t * 11 + k)); else L.rest(p, 0); };

  // ---------------------------------------------------------------- street backdrop (same flat style as shop27: ink outlines, warm floor)
  const r = (x, y, w, h, f, extra) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (extra || '') + '/>';
  L.street = (o) => {
    const x0 = o.x0, x1 = o.x1, w = x1 - x0; let s = r(x0, -1500, w, 2320, '#DCEBF3') + r(x0, 520, w, 300, '#CFDCE6');
    for (let x = Math.ceil(x0 / 190) * 190, i = 0; x < x1; x += 190, i++) { const h = 180 + ((i * 53) % 160); s += r(x, 820 - h - 90, 150, h + 90, i % 2 ? '#C5D3DF' : '#D0DCE6'); s += r(x + 22, 820 - h - 60, 26, 30, '#E8F1F7') + r(x + 74, 820 - h - 60, 26, 30, '#E8F1F7'); }
    s += r(x0, 820, w, 1500, '#CDBFA6') + r(x0, 808, w, 16, '#B9A98C');
    for (let x = Math.ceil(x0 / 760) * 760 + 100; x < x1; x += 760) if (!(o.skipLamp || []).includes(x)) s += '<g transform="translate(' + x + ' 820)"><rect x="-7" y="-420" width="14" height="420" fill="#6A7482" stroke="' + INK + '" stroke-width="4"/><circle cy="-430" r="26" fill="#FFE9A8" stroke="' + INK + '" stroke-width="5"/></g>';
    return s;
  };
  // a shop front centred on x=0, base at y=0: awning in `color`, window, door, name board. dashed = an empty site (no building yet)
  L.shopF = (cls, w, color, label, dashed) => {
    const h = 470;
    if (dashed) return '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + h + '" rx="10" fill="rgba(255,255,255,.35)" stroke="#8A8F99" stroke-width="7" stroke-dasharray="22 14"/>' + (label ? '<text y="' + (-h / 2) + '" text-anchor="middle" font-size="40" font-weight="700" fill="#5A6270">' + label + '</text>' : '') + '</g>';
    let aw = ''; const n = Math.round(w / 46);
    for (let i = 0; i < n; i++) aw += '<rect x="' + (-w / 2 + i * (w / n)) + '" y="' + (-h + 54) + '" width="' + (w / n) + '" height="58" fill="' + (i % 2 ? '#FFFDF6' : color) + '" stroke="' + INK + '" stroke-width="4"/>';
    return '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + h + '" rx="10" fill="#FBF3E4" stroke="' + INK + '" stroke-width="7"/>' +
      '<rect x="' + (-w / 2 - 10) + '" y="' + (-h - 6) + '" width="' + (w + 20) + '" height="60" rx="8" fill="' + color + '" stroke="' + INK + '" stroke-width="6"/>' + (label ? '<text y="' + (-h + 40) + '" text-anchor="middle" font-size="34" font-weight="700" fill="#fff">' + label + '</text>' : '') + aw +
      '<rect x="' + (-w / 2 + 24) + '" y="' + (-h + 140) + '" width="' + w * 0.42 + '" height="200" rx="10" fill="#CFE6F2" stroke="' + INK + '" stroke-width="6"/><rect x="' + (w * 0.1) + '" y="' + (-h + 140) + '" width="' + w * 0.3 + '" height="' + (h - 140) + '" rx="8" fill="' + color + '" stroke="' + INK + '" stroke-width="6"/><circle cx="' + (w * 0.15) + '" cy="' + (-h / 2 + 90) + '" r="9" fill="#FFC21A" stroke="' + INK + '" stroke-width="3"/></g>';
  };
  L.saleTag = (cls, text) => '<g class="' + cls + '"><path d="M0 54 V110" stroke="' + INK + '" stroke-width="6"/><rect x="-82" y="-8" width="164" height="62" rx="12" fill="#FFE680" stroke="#E5402F" stroke-width="6"/><text y="36" text-anchor="middle" font-size="34" font-weight="700" fill="#E5402F">' + (text || 'ลดราคา') + '</text></g>';

  // ---------------------------------------------------------------- props (local origin = the visual centre)
  L.table = (cls, w) => '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="-24" width="' + w + '" height="24" rx="6" fill="#B98B5E" stroke="' + INK + '" stroke-width="6"/><rect x="' + (-w / 2 + 20) + '" y="0" width="14" height="150" fill="' + INK + '"/><rect x="' + (w / 2 - 34) + '" y="0" width="14" height="150" fill="' + INK + '"/></g>';
  L.book = (cls, text) => '<g class="' + cls + '"><rect x="-34" y="-46" width="68" height="92" rx="7" fill="#E5402F" stroke="' + INK + '" stroke-width="5"/><path d="M-20 -22 H20 M-20 -4 H20 M-20 14 H6" stroke="#fff" stroke-width="4" opacity=".8"/>' + (text ? '<text y="70" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + text + '</text>' : '') + '</g>';
  // the lease as EP13 leaves it: folded in half (crease along the top), the header "ใบเช่า" on the front band; never signed, no seal or dot
  // the lease as EP13 leaves it: folded in half (crease along the top), the header "ใบเช่า" on the front band; never signed, no seal or dot
  L.lease = (cls, text) => '<g class="' + cls + '"><rect x="-56" y="-36" width="112" height="72" rx="8" fill="#F7EBD7" stroke="' + INK + '" stroke-width="5"/><path d="M-56 -32 H56" stroke="' + INK + '" stroke-width="7"/><rect x="-53" y="-12" width="106" height="26" fill="#F1D9B0"/><text y="9" text-anchor="middle" font-size="23" font-weight="700" fill="' + INK + '">ใบเช่า</text>' + (text ? '<text y="62" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + text + '</text>' : '') + '</g>';
  L.emoji = (cls, ch, fs) => '<g class="' + cls + '"><text text-anchor="middle" y="' + fs * 0.35 + '" font-size="' + fs + '">' + ch + '</text></g>';
  L.crate = (cls, w, h) => '<g class="' + cls + '">' + R.box(w || 110, h || 80, '#D9A86C') + '</g>';
  L.stove = (cls) => '<g class="' + cls + '"><rect x="-70" y="-58" width="140" height="58" rx="8" fill="#8E99A8" stroke="' + INK + '" stroke-width="5"/><ellipse cx="-30" cy="-60" rx="26" ry="8" fill="#2A2F3A"/><ellipse cx="30" cy="-60" rx="26" ry="8" fill="#2A2F3A"/><circle cx="-34" cy="-24" r="8" fill="#E6EBF0"/><circle cx="34" cy="-24" r="8" fill="#E6EBF0"/></g>';
  L.hud = (cls, V, forces) => '<div class="' + cls + '" style="position:absolute;left:' + (V ? 80 : 110) + 'px;top:' + (V ? 268 : 62) + 'px;width:' + (V ? 860 : 1500) + 'px;display:flex;flex-wrap:wrap;gap:12px">' +
    forces.map((n, i) => '<p class="pill ' + cls + i + '" style="position:static;font-size:' + (V ? 30 : 34) + 'px;background:#B9AFA2;transform-origin:50% 50%">' + n + '</p>').join('') + '</div>';
  L.hudRender = (host, cls, n, t, lit, hot) => { for (let i = 0; i < n; i++) { const e = host.querySelector('.' + cls + i), tl = lit[i], on = tl !== undefined && t >= tl, age = on ? t - tl : 0;
    e.style.background = hot === i ? '#E5402F' : on ? '#1D2430' : '#B9AFA2'; e.style.transform = 'scale(' + (on ? 1 + 0.1 * Math.exp(-age * 5) * Math.abs(Math.cos(age * 9)) : 1).toFixed(3) + ')'; } };

  // ---------------------------------------------------------------- more props shared by EP15/16
  L.COIN = (cls, r) => '<g class="' + cls + '"><circle r="' + (r || 46) + '" fill="#FFC21A" stroke="' + INK + '" stroke-width="6"/><circle r="' + ((r || 46) * 0.66) + '" fill="none" stroke="' + INK + '" stroke-width="4" opacity=".5"/></g>';
  L.tagBox = (cls, w, h, fill, txt, fs) => '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + INK + '" stroke-width="6"/><text y="' + fs * 0.35 + '" text-anchor="middle" font-size="' + fs + '" font-weight="700" fill="' + INK + '">' + txt + '</text></g>';
  L.ghost = (cls, w, h, col) => '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + h + '" rx="' + w * 0.45 + '" fill="rgba(255,255,255,.3)" stroke="' + (col || '#8A8F99') + '" stroke-width="7" stroke-dasharray="20 12"/><text y="' + (-h * 0.5) + '" text-anchor="middle" font-size="70" font-weight="700" fill="' + (col || '#8A8F99') + '">?</text></g>';
  L.bag = (cls) => '<g class="' + cls + '"><path d="M-14 -34 Q0 -52 14 -34" fill="none" stroke="' + INK + '" stroke-width="6"/><rect x="-34" y="-34" width="68" height="46" rx="8" fill="#8B5E34" stroke="' + INK + '" stroke-width="5"/><rect x="-6" y="-24" width="12" height="10" fill="#FFC21A"/></g>';
  L.pan = (cls) => '<g class="' + cls + '"><ellipse rx="42" ry="12" fill="#5A6270" stroke="' + INK + '" stroke-width="5"/><path d="M40 0 H110" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/></g>';
  L.office = (cls, w, h, label) => { let win = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) win += '<rect x="' + (-w / 2 + 30 + c * (w - 60) / 3) + '" y="' + (-h + 40 + r * 90) + '" width="' + (w - 60) / 3 * 0.7 + '" height="56" fill="#CFE6F2" stroke="' + INK + '" stroke-width="4"/>'; return '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + h + '" rx="8" fill="#B9C6D6" stroke="' + INK + '" stroke-width="7"/>' + win + '<rect x="-34" y="-96" width="68" height="96" fill="#5A6270" stroke="' + INK + '" stroke-width="5"/><text y="' + (-h - 14) + '" text-anchor="middle" font-size="36" font-weight="700" fill="' + INK + '">' + (label || '') + '</text></g>'; };
  L.house = (cls, w, h) => '<g class="' + cls + '"><path d="M' + -w / 2 + ' ' + -h + ' L0 ' + (-h - 150) + ' L' + w / 2 + ' ' + -h + ' Z" fill="#B8613C" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/><rect x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + h + '" fill="#F6EBD3" stroke="' + INK + '" stroke-width="7"/><rect x="' + (-w / 2 + 40) + '" y="' + (-h + 50) + '" width="90" height="90" fill="#CFE6F2" stroke="' + INK + '" stroke-width="5"/><rect x="' + (w / 2 - 130) + '" y="-150" width="80" height="150" fill="#B8613C" stroke="' + INK + '" stroke-width="5"/></g>';
})();
