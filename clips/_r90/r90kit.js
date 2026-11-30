/* r90kit.js: parts for the 90-second remakes (EP14-17), on top of cf.js + kit.js (same restaurant, same cast, same look as EP13).
   What it adds over kit.js: people with two-segment arms, legs that walk, and eyes that look somewhere, so the story is told by
   gestures (point, hand over, hold up a paper, reach for a button); objects that are held follow the real hand position; and a
   camera that follows the person or object that matters, with its own path for 16:9 and for 9:16.
   World space: the floor is at y=900, x runs along the street/shop. The 16:9 frame shows 1920 px of it; the 9:16 frame shows
   1080 px, its floor sits at y=1130 so the action stays between the safe-zone top (250) and bottom (420). */
(() => {
  const CF = window.CF, KIT = window.KIT, K = CF.K, { seg, lerp, eio, eo, eob } = K;
  const { at, mid, q, qa, box } = KIT;
  const R = (window.R90 = {});
  R.FLOOR = 900;
  R.VZ = 1.28; // 9:16 zoom: the world is shown 1.28x larger so the people fill the safe band
  R.G = { green: '#2B7A4B', purple: '#6B3FA0', blue: '#245FA6', amber: '#C7791A', red: '#E5402F', ink: '#1D2430' };

  // ------------------------------------------------------------------------------------------- small helpers shared by the scenes
  R.bob = (t, a, f) => Math.sin(t * (f || 6)) * (a || 6);
  R.place = (el, t, t0, base, rot) => CF.pop(el, t, t0, undefined, base, rot);
  R.fadeAfter = (el, t, t0, d) => { if (t > t0) el.style.opacity = (+el.style.opacity * (1 - seg(t, t0, t0 + (d || 0.3)))).toFixed(2); };
  R.on = (el, t, t0, t1) => { el.style.opacity = (t >= t0 && (t1 === undefined || t < t1) ? 1 : 0); };
  R.clampT = (t, a, b) => Math.min(b, Math.max(a, t));
  R.floor = (cls, w) => '<div class="' + cls + '" data-lint="skip" style="position:absolute;left:0;top:0;width:' + w + 'px;height:8px;background:var(--ink);border-radius:4px"></div>';
  R.lbl = (cls, emoji, text, size, bg) => '<div class="card ' + cls + '" style="padding:8px 20px 12px;background:' + (bg || '#fff') + ';text-align:center;white-space:nowrap"><p style="font-size:' + size * 1.5 + 'px;line-height:1.1">' + emoji + '</p><p style="font-weight:700;font-size:' + size + 'px">' + text + '</p></div>';
  R.pill = (cls, text, size, bg) => '<p class="pill ' + cls + '" style="font-size:' + size + 'px;background:' + (bg || 'var(--ink)') + '">' + text + '</p>';
  /** a paper / sign with only text on it (no emoji row) */
  R.paper = (cls, text, size, bg, extra) => '<div class="card ' + cls + '" style="padding:8px 22px 12px;background:' + (bg || '#fff') + ';text-align:center;white-space:nowrap;' + (extra || '') + '"><p style="font-weight:700;font-size:' + size + 'px;line-height:1.2">' + text + '</p></div>';
  R.legs = (w) => Math.min(w * 0.22, 112); // wide tables keep a normal height
  R.table = (cls, w) => box(cls, '<div style="width:' + w + 'px;height:22px;background:#C7791A;border:5px solid var(--ink);border-radius:8px"></div><div style="position:absolute;left:30px;top:22px;width:16px;height:' + R.legs(w) + 'px;background:var(--ink)"></div><div style="position:absolute;right:30px;top:22px;width:16px;height:' + R.legs(w) + 'px;background:var(--ink)"></div>', 'width:' + w + 'px');
  /** put a table so that its legs stand on floor y=fy, centred on x; returns the y of its top surface */
  R.tbl = (el, x, fy, w) => { const top = fy - 22 - R.legs(w) - 5; el.style.opacity = 1; el.style.transform = at(x - w / 2, top); return top; };
  R.shop = (cls, w, awning, o) => {
    o = o || {}; const st = o.dashed ? '#8A8F99' : '#1D2430', stripes = [0, 1, 2, 3, 4].map((i) => '<path d="M' + (6 + i * 37.6) + ' 66 L' + (26 + i * 29.6) + ' 18 H' + (26 + (i + 1) * 29.6) + ' L' + (6 + (i + 1) * 37.6) + ' 66 Z" fill="' + (i % 2 ? '#FFFFFF' : awning) + '"/>').join('');
    return box(cls, '<svg width="' + w + '" height="' + (w * 0.92) + '" viewBox="0 0 200 184" style="overflow:visible"><rect x="14" y="62" width="172" height="116" rx="8" fill="' + (o.dashed ? 'none' : '#FFF4E3') + '" stroke="' + st + '" stroke-width="8"' + (o.dashed ? ' stroke-dasharray="14 10"' : '') + '/>' + (o.dashed ? '' : stripes + '<path d="M6 66 L26 18 H174 L194 66 Z" fill="none" stroke="#1D2430" stroke-width="8" stroke-linejoin="round"/><rect x="82" y="108" width="40" height="70" fill="#C7791A" stroke="#1D2430" stroke-width="6"/><rect x="28" y="96" width="42" height="40" fill="#BFD6F2" stroke="#1D2430" stroke-width="6"/><rect x="134" y="96" width="42" height="40" fill="#BFD6F2" stroke="#1D2430" stroke-width="6"/>') + '</svg>' +
      (o.cap ? '<p style="font-weight:700;font-size:' + (o.size || 30) + 'px;text-align:center;margin-top:2px;' + (o.dashed ? 'color:var(--ink2)' : '') + '">' + o.cap + '</p>' : ''), 'text-align:center');
  };
  /** back wall + ground tint for the world. kind 'in': wall with windows; 'out': lamp posts (and trees). W = world width. */
  R.decor = (kind, W, o) => {
    o = o || {}; const FL = R.FLOOR, D = (l, t, w, h, st) => '<div data-lint="skip" style="position:absolute;left:' + l + 'px;top:' + t + 'px;width:' + w + 'px;height:' + h + 'px;' + st + '"></div>';
    let s = D(0, FL + 8, W, 1100, 'background:#E7DCC9') + D(0, -300, W, 700, 'background:var(--ground)');
    if (kind === 'in') {
      s += D(0, FL - 560, W, 560, 'background:#EFE5D4;border-top:6px solid #D9D2C4');
      for (let x = o.x0 || 150; x < W - 270; x += o.gap || 600) s += D(x, FL - 470, 270, 290, 'background:#D6E8F7;border:7px solid #1D2430;border-radius:10px') + D(x + 132, FL - 470, 6, 290, 'background:#1D2430') + D(x, FL - 470 + 142, 270, 6, 'background:#1D2430');
    } else {
      const g = o.gap || 620;
      if (!o.noOffice) for (let x = 20, i = 0; x < W; x += 300 + (i % 3) * 40, i++) { const bw = 230 + ((i * 97) % 110), bh = 300 + ((i * 131) % 190); s += D(x, FL - 40 - bh, bw, bh, 'border:6px solid #B9C2CC;background-color:#DCE3EA;background-image:repeating-linear-gradient(180deg,#DCE3EA 0 20px,transparent 20px 52px),repeating-linear-gradient(90deg,#BFD6F2 0 24px,#DCE3EA 24px 48px)'); }
      for (let x = o.x0 || 120; x < W; x += g) s += D(x - 8, FL - 400, 16, 400, 'background:#5A6270;border-radius:6px') + D(x - 40, FL - 440, 80, 40, 'background:#FFC21A;border:6px solid #1D2430;border-radius:12px');
      if (!o.noTrees) for (let x = (o.x0 || 120) + g / 2; x < W; x += g * 1.5) s += D(x - 6, FL - 160, 12, 160, 'background:#8B5E34') + D(x - 90, FL - 360, 180, 210, 'background:#8FC7A0;border:6px solid #1D2430;border-radius:50%');
    }
    return s;
  };
  /** the world: one div that the camera moves. html = everything inside. */
  R.world = (cls, W, html) => '<div class="' + cls + '" data-lint="skip" style="position:absolute;left:0;top:0;width:' + W + 'px;height:2200px;transform-origin:0 0">' + html + '</div>';
  /** camera: put the world point (cx, cy) at the middle of the picture; z = zoom. 9:16 keeps the floor at y≈1130. */
  R.cam = (el, V, cx, z, cy) => {
    z = (z || 1) * (V ? R.VZ : 1); cy = cy === undefined ? 720 : cy; const sx = V ? 540 : 960, sy = V ? 950 : 720;
    el.style.transform = 'translate(' + (sx - z * cx).toFixed(1) + 'px,' + (sy - z * cy).toFixed(1) + 'px) scale(' + z.toFixed(3) + ')';
  };
  /** camera path: keys [[t, cx, z?], …] eased between keys */
  R.path = (t, keys) => {
    if (t <= keys[0][0]) return { cx: keys[0][1], z: keys[0][2] || 1 };
    for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const a = keys[i - 1], b = keys[i], u = eio(seg(t, a[0], b[0])); return { cx: lerp(a[1], b[1], u), z: lerp(a[2] || 1, b[2] || 1, u) }; }
    const l = keys[keys.length - 1]; return { cx: l[1], z: l[2] || 1 };
  };
  /** screen-space helper: world point → frame pixels for the current camera (for HUD that must sit on a world object) */
  R.toScreen = (V, cx, z, x, y) => { z = z * (V ? R.VZ : 1); const sx = V ? 540 : 960, sy = V ? 950 : 720; return [sx + z * (x - cx), sy + z * (y - 720)]; };

  // ------------------------------------------------------------------------------------------- people with arms, legs and eyes
  // Geometry in "figure units" (150 wide, feet at y=0, y up is negative): shoulders at (±44,-160), upper arm 58, forearm 54, hips at (±24,-70).
  const ROLE = { owner: { top: 255, col: '#1D2430' }, lead: { top: 275, col: '#245FA6' }, chef: { top: 335, col: '#1D2430' }, buyer: { top: 255, col: '#6B3FA0' }, waiter: { top: 300, col: '#2B7A4B' }, guest: { top: 255, col: '#2B7A4B' } };
  const U = 58, F = 54, SX = 44, SY = -160;
  R.height = (role, w) => (w * (ROLE[role].top + 10)) / 150;
  R.person = (cls, role, w, col) => {
    const r = ROLE[role], c = col || r.col, top = r.top, arm = (k) => '<g class="' + cls + '-' + k + '"><g class="' + cls + '-' + k + 'u"><path d="M0 0 V' + U + '" style="fill:none;stroke:' + c + ';stroke-width:22;stroke-linecap:round"/><g class="' + cls + '-' + k + 'f" transform="translate(0 ' + U + ')"><path d="M0 0 V' + F + '" style="fill:none;stroke:' + c + ';stroke-width:19;stroke-linecap:round"/><circle cy="' + (F + 4) + '" r="14" style="fill:' + c + '"/></g></g></g>';
    const extra = role === 'chef' ? '<path d="M-32 -234 V-272 Q-52 -282 -42 -306 Q-26 -330 0 -316 Q26 -330 42 -306 Q52 -282 32 -272 V-234 Z" style="fill:' + c + '"/>'
      : role === 'lead' ? '<path d="M-36 -236 Q0 -268 36 -236 Z M30 -238 H70 V-229 H30 Z" style="fill:' + c + '"/>'
      : role === 'waiter' ? '<rect x="-34" y="-150" width="68" height="84" rx="8" style="fill:#fff;opacity:.9"/><rect x="-34" y="-150" width="68" height="10" style="fill:' + c + ';opacity:.5"/>'
      : role === 'buyer' ? '<path d="M-36 -236 Q0 -262 36 -236 Z" style="fill:' + c + '"/><rect x="-6" y="-176" width="12" height="52" rx="5" style="fill:#FFC21A"/>' : '';
    const legs = '<g class="' + cls + '-l1" transform="translate(-24 -70)"><path d="M0 0 V70" style="fill:none;stroke:' + c + ';stroke-width:22;stroke-linecap:round"/></g><g class="' + cls + '-l2" transform="translate(24 -70)"><path d="M0 0 V70" style="fill:none;stroke:' + c + ';stroke-width:22;stroke-linecap:round"/></g>';
    return '<div class="' + cls + '" style="position:absolute;left:0;top:0;transform-origin:50% 100%;width:' + w + 'px"><svg width="' + w + '" height="' + (w * top / 150).toFixed(0) + '" viewBox="-75 ' + -top + ' 150 ' + top + '" style="overflow:visible;display:block">' +
      '<g class="' + cls + '-ba" transform="translate(' + -SX + ' ' + SY + ')">' + arm('b') + '</g>' + legs +
      '<path d="M-58 -62 Q-64 -160 -40 -178 H40 Q64 -160 58 -62 Z" style="fill:' + c + '"/>' + extra + '<circle cy="-210" r="34" style="fill:' + c + '"/>' +
      '<g class="' + cls + '-eye" transform="translate(18 -214)"><circle r="11" style="fill:#fff"/><circle class="' + cls + '-pu" r="6" cx="3" style="fill:#1D2430"/></g>' +
      '<g class="' + cls + '-fa" transform="translate(' + SX + ' ' + SY + ')">' + arm('f') + '</g></svg></div>';
  };
  /** pose a person: o = { f:[upper,fore], b:[upper,fore], walk:phase|undefined, look:[dx,dy] }. Angles in degrees, 0 = hanging, 90 = straight ahead, 180 = straight up. */
  R.pose = (host, cls, o) => {
    const g = (k) => q(host, '.' + cls + '-' + k), set = (k, deg) => { const e = g(k); if (e) e.setAttribute('transform', 'rotate(' + (-deg).toFixed(1) + ')'); };
    let f = o.f || [8, 6], b = o.b || [-8, 4];
    if (o.walk === undefined && o.still !== true) { let h = 0; for (let i = 0; i < cls.length; i++) h = (h * 31 + cls.charCodeAt(i)) % 97; const n = R.now || 0; f = [f[0] + 3.5 * Math.sin(n * 1.9 + h), f[1] + 2 * Math.sin(n * 1.3 + h)]; b = [b[0] + 3 * Math.sin(n * 1.6 + h * 0.7), b[1]]; }
    set('fu', f[0]); set('ff', f[1]); set('bu', b[0]); set('bf', b[1]);
    const ff = g('ff'), bf = g('bf'); if (ff) ff.setAttribute('transform', 'translate(0 ' + U + ') rotate(' + (-f[1]).toFixed(1) + ')'); if (bf) bf.setAttribute('transform', 'translate(0 ' + U + ') rotate(' + (-b[1]).toFixed(1) + ')');
    const sw = o.walk === undefined ? 0 : Math.sin(o.walk) * 24;
    const l1 = g('l1'), l2 = g('l2'); if (l1) l1.setAttribute('transform', 'translate(-24 -70) rotate(' + sw.toFixed(1) + ')'); if (l2) l2.setAttribute('transform', 'translate(24 -70) rotate(' + (-sw).toFixed(1) + ')');
    const pu = g('pu'); if (pu) { const L = o.look || [3, 0]; pu.setAttribute('cx', L[0]); pu.setAttribute('cy', L[1]); }
  };
  /** place a person with feet at (x,y); face = 1 looks right, -1 looks left; lift raises the body (a step) */
  R.stand = (el, t, t0, x, y, face, lift, rot) => R.place(el, t, t0, at(x, y - (lift || 0) - 2.5 * (0.5 + 0.5 * Math.sin(t * 2.3 + x * 0.013))) + ' translate(-50%,-100%)' + (face < 0 ? ' scaleX(-1)' : ''), rot);
  /** world position of a hand: P = {x, y, w, face}; side 'f' (front arm) or 'b'; pose arm [upper, fore] */
  R.hand = (P, side, arm) => {
    const s = P.w / 150, d = arm[0] * Math.PI / 180, e = (arm[0] + arm[1]) * Math.PI / 180, sx = side === 'b' ? -SX : SX;
    const hx = sx + U * Math.sin(d) + (F + 6) * Math.sin(e), hy = SY + U * Math.cos(d) + (F + 6) * Math.cos(e);
    // body drawn with the svg bottom at the feet (viewBox ends at y=0)
    return [P.x + (P.face < 0 ? -1 : 1) * hx * s, P.y + hy * s];
  };
  /** arm angles [upper, fore] so that the hand of person P reaches the world point (tx, ty) (two-bone solve; clamped to the arm's length) */
  R.reach = (P, tx, ty) => {
    const s = P.w / 150, f = P.face < 0 ? -1 : 1, FF = F + 6, sx = P.x + f * SX * s, sy = P.y + SY * s;
    const dx = f * (tx - sx) / s, dy = (ty - sy) / s, r = Math.max(1, Math.hypot(dx, dy)), rr = Math.min(r, U + FF - 0.5), k = rr / r;
    const alpha = Math.atan2(dx, dy), phi = Math.acos(Math.max(-1, Math.min(1, (U * U + rr * rr - FF * FF) / (2 * U * rr)))), d = alpha - phi;
    const fa = Math.atan2(dx * k - U * Math.sin(d), dy * k - U * Math.cos(d));
    return [d * 180 / Math.PI, (fa - d) * 180 / Math.PI];
  };
  /** blend two arm poses */
  R.mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  R.look = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  /** a walking step offset (px) for a body that moves between t0 and t1 */
  R.step = (t, t0, t1, a) => (t > t0 && t < t1 ? Math.abs(Math.sin(t * 11)) * (a || 7) : 0);
  R.phase = (t, t0, t1) => (t > t0 && t < t1 ? t * 11 : undefined);

  // ------------------------------------------------------------------------------------------- small icon props
  R.icon = (cls, emoji, size, cap, capSize) => KIT.icon(cls, emoji, size, cap, capSize);
  /** put an element centred at a world point, upright, with a pop at t0 */
  R.at = (el, t, t0, x, y, rot) => R.place(el, t, t0, mid(x, y), rot);
  /** a held item follows a hand */
  R.held = (el, t, t0, P, side, arm, dx, dy, rot) => { const h = R.hand(P, side, arm); R.place(el, t, t0, mid(h[0] + (dx || 0) * (P.face < 0 ? -1 : 1), h[1] + (dy || 0)), rot); };
  /** a thought/question mark that floats above a head */
  R.mark = (el, t, t0, x, y, rot) => R.place(el, t, t0, mid(x, y + R.bob(t, 7, 5)), rot === undefined ? 5 : rot);
  R.now = 0;
  /** mount the scene modules; each render also sets R.now (scene time) so idle sway and breathing can follow it */
  R.mount = () => { for (const sc of Object.values(CF.scenes)) { const r = sc.render; if (!sc.__r90) { sc.__r90 = 1; sc.render = function (t) { R.now = t; return r.call(this, t); }; } } KIT.mount(); };
  R.QKIT = KIT;
  R.HEARD = KIT.HEARD; R.LAY = KIT.LAY;
})();
