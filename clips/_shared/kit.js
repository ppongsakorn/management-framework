/* kit.js: the shared visual parts of the restaurant series. Load it after cf.js and before scenes.js:
     <script src="cf.js"></script><script src="kit.js"></script><script src="scenes.js"></script>
   Every part is a pair: X.html(...) returns markup to insert in init(), X.render(host, ...) moves it from scene time t.
   Parts take a class name `cls` so one scene can hold several. Positions are frame pixels (1920×1080 or 1080×1920);
   L.V is true for the 9:16 phone size, whose safe zone is top 250, bottom 420, right 120 px (lint.mjs checks it).
   Gallery of every part: clips/_shared/kit-gallery.html (open it through render.mjs check or any static server).
   Why: the first cuts of several episodes were text cards on an empty page. Scenes built from these parts show the
   restaurant, people and numbers moving, with less code per episode. */
(() => {
  const CF = window.CF, K = CF.K, { seg, lerp, eio, eo, eob } = K;
  const KIT = (window.KIT = {});

  // ------------------------------------------------------------------------------------------- basics
  /** Spoken-word cue finder: T('word', 'alt', …) → scene-local seconds of the first one heard (then in the script), or 0.5. */
  KIT.HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : 0.5; };
  };
  KIT.LAY = (W, H) => { const V = H > W; return V ? { V, W, H, tx: 80, tapeY: 262, ty: 372, cx: 540 } : { V, W, H, tx: 110, tapeY: 120, ty: 250, cx: 960 }; };
  const at = (KIT.at = (x, y, e) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)' + (e || ''));
  const mid = (KIT.mid = (x, y, e) => at(x, y) + ' translate(-50%,-50%)' + (e || ''));
  const q = (KIT.q = (h, c) => h.querySelector(c));
  const qa = (KIT.qa = (h, c) => [...h.querySelectorAll(c)]);
  KIT.fadeOut = (el, t, t0) => { if (t > t0) el.style.opacity = (+el.style.opacity * (1 - seg(t, t0, t0 + 0.3))).toFixed(2); };
  KIT.line = (cls, text, size, color) => '<p class="t ' + (color || '') + ' ' + cls + '" style="font-size:' + size + 'px">' + text + '</p>';
  /** a box at (0,0) that render places; extra = inline style */
  const box = (KIT.box = (cls, inner, extra) => '<div class="' + cls + '" style="position:absolute;left:0;top:0;' + (extra || '') + '">' + inner + '</div>');

  // ------------------------------------------------------------------------------------------- people
  const fig = (KIT.fig = (inner, w, top) => '<svg width="' + w + '" height="' + (w * (top + 10) / 150).toFixed(0) + '" viewBox="-75 ' + -top + ' 150 ' + (top + 10) + '">' + inner + '</svg>');
  /** cast of the series, same colours in every episode */
  KIT.people = {
    owner: (w) => fig(CF.body('#1D2430'), w, 255),       // เจ้าของร้าน
    lead: (w) => fig(CF.cashier('#245FA6'), w, 275),     // หัวหน้าร้าน
    chef: (w) => fig(CF.chef('#1D2430'), w, 335),        // หัวหน้าครัว
    buyer: (w) => fig(CF.body('#6B3FA0'), w, 255),       // ฝ่ายจัดซื้อ
    waiter: (w) => fig(CF.waiter('#2B7A4B'), w, 300),    // พนักงานเสิร์ฟ
    guest: (w, c) => fig(CF.body(c || '#2B7A4B'), w, 255), // ลูกค้า
  };
  /** a person with a name label: KIT.who('x-o', 'owner', 'เจ้าของร้าน', 140, V) */
  KIT.who = (cls, role, name, w, V) => box(cls, KIT.people[role](w) + (name ? '<p style="font-weight:700;font-size:' + (V ? 28 : 30) + 'px;margin-top:-4px;text-align:center">' + name + '</p>' : ''), 'text-align:center');
  /** walking: a gentle bob and sway while moving from x0 to x1 between t0 and t1 */
  KIT.walk = (el, t, t0, t1, x0, x1, y) => { const u = eio(seg(t, t0, t1)), moving = t > t0 && t < t1; CF.pop(el, t, t0 - 0.2, undefined, mid(lerp(x0, x1, u), y - (moving ? Math.abs(Math.sin(t * 12)) * 8 : 0), ' rotate(' + (moving ? Math.sin(t * 12) * 3 : 0).toFixed(1) + 'deg)')); };
  /** speech bubble pointing down-left (side 'l') or down-right ('r') */
  KIT.bubble = (cls, text, size, side) => box(cls, '<p style="font-weight:700;font-size:' + size + 'px;line-height:1.25">' + text + '</p><span style="position:absolute;bottom:-22px;' + (side === 'r' ? 'right' : 'left') + ':40px;width:0;height:0;border-left:16px solid transparent;border-right:16px solid transparent;border-top:24px solid var(--ink)"></span>',
    'background:#fff;border:5px solid var(--ink);border-radius:22px;padding:12px 22px 16px;max-width:760px;transform-origin:50% 100%');

  // ------------------------------------------------------------------------------------------- props
  /** clock with a turning hand: html(cls, size), render(host, cls, degrees) */
  KIT.clock = {
    html: (cls, s) => box(cls, '<svg width="' + s + '" height="' + s + '" viewBox="-60 -60 120 120" style="overflow:visible"><circle r="52" fill="#fff" stroke="#1D2430" stroke-width="8"/>' +
      [0, 1, 2, 3].map((k) => '<rect x="-3" y="-48" width="6" height="12" rx="3" fill="#1D2430" transform="rotate(' + k * 90 + ')"/>').join('') +
      '<line class="' + cls + '-h" x1="0" y1="0" x2="0" y2="-38" stroke="#E5402F" stroke-width="8" stroke-linecap="round"/><circle r="7" fill="#1D2430"/></svg>', 'width:' + s + 'px;height:' + s + 'px'),
    hand: (host, cls, deg) => q(host, '.' + cls + '-h').setAttribute('transform', 'rotate(' + deg.toFixed(1) + ')'),
  };
  /** a big emoji object (🔥 stove, 💳 card, 📱 phone, 🧾 bill…) with an optional caption */
  KIT.icon = (cls, emoji, size, cap, capSize) => box(cls, '<p style="font-size:' + size + 'px;line-height:1">' + emoji + '</p>' + (cap ? '<p style="font-weight:700;font-size:' + (capSize || 28) + 'px">' + cap + '</p>' : ''), 'text-align:center');
  /** a number that counts from a to b: html(cls, label, size), render(host, cls, t, t0, t1, a, b, fmt?) */
  KIT.counter = {
    html: (cls, label, size, V) => box(cls, '<p style="font-weight:700;font-size:' + (V ? 28 : 30) + 'px;color:var(--ink2)">' + label + '</p><p class="' + cls + '-v" style="font-weight:700;font-size:' + size + 'px;line-height:1.05">0</p>',
      'background:var(--paper);border:6px solid var(--ink);border-radius:22px;box-shadow:10px 12px 0 rgba(0,0,0,.16);padding:10px 26px 14px;text-align:center;transform-origin:50% 50%'),
    render: (host, cls, t, t0, t1, a, b, fmt) => { const v = lerp(a, b, eo(seg(t, t0, t1))); q(host, '.' + cls + '-v').innerHTML = fmt ? fmt(v) : String(Math.round(v)); },
  };
  /** a shelf / tray of n items that leave one by one: html(cls, n, title, width, item?), render(host, cls, t, t0, t1, leave) */
  KIT.shelf = {
    item: (c) => '<svg width="56" height="64" viewBox="0 0 56 64"><path d="M8 18 H48 L44 60 H12 Z" fill="' + (c || '#FFC21A') + '" stroke="#1D2430" stroke-width="4"/><path d="M18 18 Q18 6 28 6 Q38 6 38 18" fill="none" stroke="#1D2430" stroke-width="4"/></svg>',
    html: (cls, n, title, w, item, cols) => { let s = '<p style="font-weight:700;font-size:30px;margin-bottom:8px">' + title + '</p><div style="display:grid;grid-template-columns:repeat(' + (cols || 10) + ',1fr);gap:6px">'; for (let i = 0; i < n; i++) s += '<span class="' + cls + '-i" style="display:block">' + (item || KIT.shelf.item()) + '</span>'; return box(cls, s + '</div>', 'width:' + w + 'px;padding:18px 20px 20px;background:#E9DFD0;border:6px solid var(--ink);border-radius:18px'); },
    render: (host, cls, t, t0, t1, leave) => { const it = qa(host, '.' + cls + '-i'), n = it.length; it.forEach((e, i) => { const k = (i * 7) % n, go = k < leave ? seg(t, lerp(t0, t1, k / Math.max(1, leave)), lerp(t0, t1, k / Math.max(1, leave)) + 0.25) : 0; e.style.opacity = (1 - go * 0.85).toFixed(2); e.style.transform = 'translateY(' + (-go * 26).toFixed(1) + 'px)'; }); },
  };

  // ------------------------------------------------------------------------------------------- charts
  /** bars: html(cls, values, {w, h, max, colors, labels, hl, lines:[{v, text, color, dash}]}), render(host, cls, t, t0, step, linesAt[]) */
  KIT.bars = {
    html: (cls, vals, o) => {
      const w = o.w, h = o.h, max = o.max || Math.max(...vals) * 1.15, bw = w / vals.length, y = (v) => h - (v / max) * h;
      let s = '';
      vals.forEach((v, i) => { s += '<div class="' + cls + '-b" style="position:absolute;bottom:0;left:' + (i * bw + bw * 0.15) + 'px;width:' + bw * 0.7 + 'px;height:0;background:' + ((o.colors && o.colors[i]) || (o.hl === i ? 'var(--main)' : '#BFD6F2')) + ';border:4px solid var(--ink);border-bottom:0;border-radius:8px 8px 0 0;transform-origin:50% 100%"></div>' +
        '<p class="' + cls + '-v" style="position:absolute;left:' + (i * bw) + 'px;width:' + bw + 'px;text-align:center;font-weight:700;font-size:26px;opacity:0">' + v + '</p>' +
        (o.labels ? '<p style="position:absolute;top:' + (h + 8) + 'px;left:' + (i * bw) + 'px;width:' + bw + 'px;text-align:center;font-weight:700;font-size:' + (o.labelSize || 30) + 'px">' + o.labels[i] + '</p>' : ''); });
      (o.lines || []).forEach((l, k) => { s += '<div class="' + cls + '-l" style="position:absolute;left:-10px;width:' + (w + 20) + 'px;top:' + y(l.v) + 'px;border-top:6px ' + (l.dash ? 'dashed' : 'solid') + ' ' + l.color + ';opacity:0"></div>' +
        '<p class="' + cls + '-lt" style="position:absolute;left:' + k * Math.min(420, w / 2) + 'px;top:-70px;font-weight:700;font-size:30px;color:' + l.color + ';opacity:0;white-space:nowrap">' + (l.dash ? '┅ ' : '━ ') + l.text + '</p>'; });
      return box(cls, s, 'width:' + w + 'px;height:' + h + 'px;border-left:6px solid var(--ink);border-bottom:6px solid var(--ink);transform-origin:0 0');
    },
    render: (host, cls, t, t0, step, linesAt, vals, o) => {
      const max = o.max || Math.max(...vals) * 1.15, bs = qa(host, '.' + cls + '-b'), vs = qa(host, '.' + cls + '-v'), ls = qa(host, '.' + cls + '-l'), lt = qa(host, '.' + cls + '-lt');
      bs.forEach((e, i) => { const u = eo(seg(t, t0 + i * step, t0 + i * step + 0.5)), hh = (vals[i] / max) * o.h * u; e.style.height = hh.toFixed(0) + 'px'; vs[i].style.top = (o.h - hh - 34).toFixed(0) + 'px'; vs[i].style.opacity = u.toFixed(2); });
      (linesAt || []).forEach((tl, k) => { if (ls[k]) ls[k].style.opacity = lt[k].style.opacity = seg(t, tl - 0.3, tl).toFixed(2); });
      return bs;
    },
  };
  /** progress rows with a target tick (KR style): html(cls, rows[[label, from, to, max]], w, V), render(host, cls, t, times[], reached[]) */
  KIT.progress = {
    html: (cls, rows, w, V) => rows.map(([a, f, to, mx], i) => box(cls + i, '<div style="display:flex;justify-content:space-between;gap:12px"><p style="font-weight:700;font-size:' + (V ? 31 : 36) + 'px;white-space:nowrap">' + a + '</p><p class="' + cls + i + '-v" style="font-weight:700;font-size:' + (V ? 32 : 40) + 'px;white-space:nowrap">' + f + ' → <span style="color:var(--main)">' + to + '</span></p></div>' +
      '<div style="position:relative;height:30px;margin-top:8px;border:5px solid var(--ink);border-radius:10px;background:var(--paper)"><div class="' + cls + i + '-f" style="position:absolute;left:0;top:0;bottom:0;width:' + (f / mx * 100).toFixed(1) + '%;background:#BFD6F2;border-radius:5px"></div><div style="position:absolute;top:-12px;bottom:-12px;left:' + (to / mx * 100).toFixed(1) + '%;width:7px;margin-left:-3px;background:var(--main)"></div></div>',
      'width:' + w + 'px;padding:14px 26px 18px;background:var(--paper);border:6px solid var(--ink);border-radius:22px;box-shadow:10px 12px 0 rgba(0,0,0,.16);transform-origin:50% 50%')).join(''),
    render: (host, cls, rows, t, times, reached, unit) => rows.forEach(([, f, to, mx], i) => { if (!reached) return; const u = eio(seg(t, times[i], times[i] + 0.8)), v = Math.round(lerp(f, reached[i], u)); const e = q(host, '.' + cls + i + '-f'); e.style.width = (v / mx * 100).toFixed(1) + '%'; e.style.background = u > 0.99 ? (reached[i] >= to ? 'var(--d)' : '#FFC21A') : '#BFD6F2'; if (u > 0) q(host, '.' + cls + i + '-v').innerHTML = f + ' → <b>' + v + (unit || '') + '</b> <span style="color:var(--ink2);font-size:.7em">(เป้า ' + to + (unit || '') + ')</span>' + (u > 0.99 && reached[i] >= to ? ' ✓' : ''); }),
  };
  /** a timeline of events (tickets) with an optional highlighted band: html(cls, {w, h, from, span, ticks, items:[[at, size, hot]], band:[a, b, text]}), render(host, cls, t, t0, step, tBand) */
  KIT.timeline = {
    html: (cls, o) => {
      const X = (m) => ((m - o.from) / o.span) * o.w; let s = '';
      if (o.band) s += '<div class="' + cls + '-band" style="position:absolute;left:' + X(o.band[0]) + 'px;width:' + (X(o.band[1]) - X(o.band[0])) + 'px;top:0;bottom:40px;background:rgba(229,64,47,.14);border:5px dashed var(--main);border-radius:14px;opacity:0"><p style="font-weight:700;font-size:26px;color:var(--main);text-align:center;margin-top:6px">' + o.band[2] + '</p></div>';
      s += '<div style="position:absolute;left:0;right:0;bottom:36px;border-top:6px solid var(--ink)"></div>';
      (o.ticks || []).forEach(([m, txt]) => { s += '<p style="position:absolute;bottom:0;left:' + (X(m) - 40) + 'px;width:80px;text-align:center;font-weight:700;font-size:26px">' + txt + '</p>'; });
      o.items.forEach(([m, size, hot]) => { s += '<div class="' + cls + '-k" style="position:absolute;left:' + X(m) + 'px;bottom:42px;width:' + (o.itemW || 40) + 'px;height:' + (size * (o.h - 140)).toFixed(0) + 'px;background:' + (hot ? 'var(--main)' : '#BFD6F2') + ';border:4px solid var(--ink);border-radius:8px;transform-origin:50% 100%"></div>'; });
      return box(cls, s, 'width:' + o.w + 'px;height:' + o.h + 'px');
    },
    render: (host, cls, t, t0, step, tBand) => { qa(host, '.' + cls + '-k').forEach((e, i) => { const a = t0 + i * step, u = eob(seg(t, a, a + 0.4), 1.6); e.style.transform = 'scaleY(' + Math.max(0, u).toFixed(3) + ')'; e.style.opacity = seg(t, a, a + 0.05).toFixed(2); }); const b = q(host, '.' + cls + '-band'); if (b && tBand !== undefined) b.style.opacity = seg(t, tBand - 0.4, tBand).toFixed(2); },
  };
  /** level meter rows (e.g. directive / supportive): html(cls, names, V), render(host, cls, t, t0, levels[]) */
  KIT.meter = {
    html: (cls, names, V) => box(cls, names.map((n, r) => '<div style="display:flex;align-items:center;gap:12px;margin:4px 0"><p style="font-weight:700;font-size:34px;width:170px">' + n + '</p>' + [0, 1, 2, 3].map((k) => '<span class="' + cls + '-b' + r + k + '" style="display:inline-block;width:' + (V ? 92 : 96) + 'px;height:34px;border:5px solid var(--ink);border-radius:10px;background:var(--paper)"></span>').join('') + '</div>').join(''),
      'background:var(--paper);border:6px solid var(--ink);border-radius:22px;padding:16px 28px 20px;transform-origin:50% 50%'),
    render: (host, cls, t, t0, lv) => lv.forEach((n, r) => [0, 1, 2, 3].forEach((k) => { const on = k < n && t > t0 + r * 0.35 + k * 0.1; q(host, '.' + cls + '-b' + r + k).style.background = on ? (r ? 'var(--p)' : 'var(--main)') : 'var(--paper)'; })),
  };

  // ------------------------------------------------------------------------------------------- diagrams
  /** two-by-two grid: html(cls, quads[[big, small, sub, colour]], w, h), render(host, cls, t, tIn[], lit, tLit) */
  KIT.grid = {
    html: (cls, quads, w, h, o) => box(cls, quads.map(([a, b, c, col], i) => '<div class="' + cls + '-q' + i + '" style="position:absolute;left:' + (i % 2) * w / 2 + 'px;top:' + Math.floor(i / 2) * h / 2 + 'px;width:' + (w / 2 - 10) + 'px;height:' + (h / 2 - 10) + 'px;background:' + col + ';border:6px solid var(--ink);border-radius:20px;padding:12px 18px">' +
      '<p style="font-weight:700;font-size:' + ((o && o.big) || 54) + 'px;line-height:1;color:var(--main)">' + a + '</p><p style="font-weight:700;font-size:' + ((o && o.mid) || 32) + 'px">' + b + '</p>' + (c ? '<p style="font-weight:700;font-size:24px;color:var(--ink2)">' + c + '</p>' : '') + '</div>').join('') +
      (o && o.x ? '<p style="position:absolute;left:0;top:' + (h + 10) + 'px;width:' + w + 'px;text-align:center;font-weight:700;font-size:30px;color:var(--ink2)">' + o.x + ' →</p>' : '') +
      (o && o.y ? '<p style="position:absolute;left:-70px;top:' + h / 2 + 'px;transform:rotate(-90deg) translate(-50%,0);transform-origin:0 0;font-weight:700;font-size:30px;color:var(--ink2);white-space:nowrap">' + o.y + ' →</p>' : ''), 'width:' + w + 'px;height:' + h + 'px;transform-origin:0 0'),
    render: (host, cls, t, tIn, lit, tLit) => qa(host, '[class^="' + cls + '-q"]').forEach((e, i) => { CF.pop(e, t, tIn[i] ?? -1, undefined, ''); if (lit !== undefined && lit >= 0) { const d = seg(t, tLit, tLit + 0.3); e.style.opacity = (+e.style.opacity * (i === lit ? 1 : 1 - 0.65 * d)).toFixed(2); e.style.boxShadow = i === lit && d > 0.5 ? '0 0 0 8px var(--main)' : ''; } }),
  };
  /** gap between now and target, with a measuring tape: html(cls, now, target, unit, V), render(host, cls, t, {tNow, tTarget, tGap}, {xa, xb, y}) */
  KIT.gap = {
    html: (cls, a, b, unit, V, labels) => {
      const cliff = (k, top, num, col) => '<div class="' + cls + '-' + k + '" style="position:absolute;left:0;top:0;width:' + (V ? 330 : 420) + 'px;height:' + (V ? 300 : 320) + 'px;background:' + col + ';border:7px solid var(--ink);border-radius:24px;padding:18px;text-align:center">' +
        '<p style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px">' + top + '</p><p style="font-weight:700;font-size:' + (V ? 110 : 130) + 'px;line-height:1">' + num + '</p><p style="font-weight:700;font-size:' + (V ? 28 : 30) + 'px;color:var(--ink2)">' + unit + '</p></div>';
      return cliff('a', (labels && labels[0]) || 'ตอนนี้', a, '#F7C6BD') + cliff('b', (labels && labels[1]) || 'เป้าหมาย', b, '#BFE5CC') +
        '<div class="' + cls + '-tape" style="position:absolute;left:0;top:0;height:16px;background:repeating-linear-gradient(90deg,#FFC21A 0 30px,#1D2430 30px 38px);border:4px solid var(--ink);border-radius:8px;transform-origin:0 50%;opacity:0"></div>';
    },
    render: (host, cls, t, c, p, V) => {
      const half = V ? 165 : 210, x0 = p.xa + half + 10, x1 = p.xb - half - 10, u = eio(seg(t, c.tGap - 0.4, c.tGap + 0.3)), tp = q(host, '.' + cls + '-tape');
      CF.pop(q(host, '.' + cls + '-a'), t, c.tNow - 0.4, undefined, mid(p.xa, p.y), -2); CF.pop(q(host, '.' + cls + '-b'), t, c.tTarget - 0.4, undefined, mid(p.xb, p.y), 2);
      tp.style.opacity = seg(t, c.tGap - 0.4, c.tGap - 0.3).toFixed(2); tp.style.width = (x1 - x0) + 'px'; tp.style.transform = at(x0, p.y - 8) + ' scaleX(' + u.toFixed(3) + ')';
      return [(x0 + x1) / 2, p.y];
    },
  };
  /** fork between two options: html(cls, [icon, title, by, tag, colour] ×2, V), render(host, cls, t, {tA, tB, tTagA, tTagB, out}, {ox, oy, ax, bx, y}) */
  KIT.fork = {
    html: (cls, A, B, V) => {
      const path = (k, [icon, a, b, c, col]) => '<div class="card ' + cls + '-' + k + '" style="width:' + (V ? 430 : 600) + 'px;padding:16px 22px 20px;background:' + col + ';text-align:center"><p style="font-size:' + (V ? 60 : 70) + 'px;line-height:1.1">' + icon + '</p><p style="font-weight:700;font-size:' + (V ? 30 : 36) + 'px">' + a + '</p><p style="font-weight:700;font-size:' + (V ? 26 : 30) + 'px;color:var(--ink2)">' + b + '</p>' +
        '<p class="' + cls + '-' + k + 't" style="display:inline-block;margin-top:8px;padding:2px 16px 6px;border-radius:999px;border:4px solid var(--ink);font-weight:700;font-size:' + (V ? 26 : 30) + 'px;background:#fff;opacity:0">' + c + '</p></div>';
      return '<svg class="' + cls + '-f" style="position:absolute;left:0;top:0;overflow:visible" width="10" height="10"><path class="' + cls + '-fp" d="" fill="none" stroke="#1D2430" stroke-width="8" stroke-dasharray="18 12"/></svg>' + path('a', A) + path('b', B);
    },
    render: (host, cls, t, c, p) => {
      q(host, '.' + cls + '-fp').setAttribute('d', 'M' + p.ox + ' ' + p.oy + ' L' + p.ox + ' ' + (p.oy + 60) + ' L' + p.ax + ' ' + (p.y - 200) + ' M' + p.ox + ' ' + (p.oy + 60) + ' L' + p.bx + ' ' + (p.y - 200));
      q(host, '.' + cls + '-f').style.opacity = (seg(t, c.tA - 0.4, c.tA) * (c.out ? 1 - seg(t, c.out, c.out + 0.3) : 1)).toFixed(2);
      CF.pop(q(host, '.' + cls + '-a'), t, c.tA - 0.4, c.out, mid(p.ax, p.y), -2); CF.pop(q(host, '.' + cls + '-b'), t, c.tB - 0.4, c.out, mid(p.bx, p.y), 2);
      q(host, '.' + cls + '-at').style.opacity = seg(t, c.tTagA - 0.3, c.tTagA).toFixed(2); q(host, '.' + cls + '-bt').style.opacity = seg(t, c.tTagB - 0.3, c.tTagB).toFixed(2);
    },
  };
  /** a flow of steps joined by arrows (left to right, or top to bottom on the phone): html(cls, steps[[label, sub, colour]], V), render(host, cls, t, times[], {x, y, gap}, hot) */
  KIT.flow = {
    html: (cls, steps, V) => steps.map(([a, b, col], i) => '<div class="card ' + cls + '-s' + i + '" style="width:' + (V ? 640 : 260) + 'px;padding:12px 16px 14px;text-align:center;background:' + (col || 'var(--paper)') + '"><p style="font-weight:700;font-size:' + (V ? 34 : 32) + 'px">' + a + '</p>' + (b ? '<p style="font-weight:700;font-size:' + (V ? 26 : 24) + 'px;color:var(--ink2)">' + b + '</p>' : '') + '</div>' +
      (i < steps.length - 1 ? '<p class="t ' + cls + '-a' + i + '" style="font-size:' + (V ? 50 : 56) + 'px">' + (V ? '↓' : '→') + '</p>' : '')).join(''),
    render: (host, cls, t, times, p, V, hot) => times.forEach((t0, i) => {
      const x = V ? p.x : p.x + i * p.gap, y = V ? p.y + i * p.gap : p.y, s = q(host, '.' + cls + '-s' + i), a = q(host, '.' + cls + '-a' + i);
      CF.pop(s, t, t0 - 0.3, undefined, mid(x, y)); s.style.boxShadow = hot === i ? '0 0 0 8px var(--main)' : '';
      if (a) CF.pop(a, t, t0, undefined, mid(V ? x : x + p.gap / 2, V ? y + p.gap / 2 : y));
    }),
  };

  // ------------------------------------------------------------------------------------------- endings
  KIT.nextCard = (V, cls, title, sub) => '<div class="' + cls + '" style="position:absolute;left:0;top:0;width:' + (V ? 810 : 800) + 'px;padding:26px 36px 32px;background:var(--accent);color:var(--ink);border-radius:20px;border:7px solid var(--ink);box-shadow:12px 14px 0 rgba(0,0,0,.25);transform-origin:50% 50%">' +
    '<p style="font-weight:700;font-size:' + (V ? 38 : 34) + 'px;color:var(--main)">ตอนหน้า</p><p style="font-weight:700;font-size:' + (V ? 50 : 48) + 'px;line-height:1.05;white-space:nowrap">' + title + ' ▶</p>' +
    '<p style="font-weight:700;font-size:' + (V ? 34 : 30) + 'px;line-height:1.35">' + sub + '</p></div>';
  KIT.siteBlock = (V, org) => KIT.line('cl-see', 'ดูวิธีเต็ม ๆ ได้ที่เว็บ', V ? 44 : 40) +
    '<p class="cl-name" style="position:absolute;left:0;top:0;font-weight:700;font-size:' + (V ? 84 : 76) + 'px;background:var(--ink);color:#fff;padding:10px 40px 22px;border-radius:22px;box-shadow:12px 12px 0 var(--main);white-space:nowrap;transform-origin:0 50%">เข็มทิศกรอบความคิด</p>' +
    '<p class="t mute cl-url" style="font-size:' + (V ? 32 : 30) + 'px">ppongsakorn.github.io/management-framework</p>' +
    '<p class="t mute cl-org" style="font-size:26px;font-weight:600">แนวคิดจาก: ' + org + '</p>' +
    '<p class="t mute cl-ai" style="font-size:24px;font-weight:600">คลิปนี้ทำด้วยเครื่องมือ AI</p>';
  /** next card + site block in their usual places: tNext when the card pops, tSee "ดูวิธี", tName "เข็มทิศ" */
  KIT.endRender = (host, t, V, tNext, tSee, tName) => {
    const P = V ? { next: [540, 560], see: [80, 960], name: [80, 1025], url: [80, 1215], org: [80, 1265], ai: [80, 1310] } : { next: [1380, 330], see: [110, 560], name: [110, 650], url: [110, 830], org: [110, 890], ai: [110, 970] };
    const nx = q(host, '.cl-next'); if (nx) CF.pop(nx, t, tNext, undefined, mid(P.next[0], P.next[1]), -2); // optional: the last episode has no next card
    CF.pop(q(host, '.cl-see'), t, tSee, undefined, at(P.see[0], P.see[1]));
    CF.pop(q(host, '.cl-name'), t, tName, undefined, at(P.name[0], P.name[1]), -2);
    CF.pop(q(host, '.cl-url'), t, tName + 0.4, undefined, at(P.url[0], P.url[1]));
    CF.pop(q(host, '.cl-org'), t, tName + 0.6, undefined, at(P.org[0], P.org[1]));
    CF.pop(q(host, '.cl-ai'), t, tName + 0.8, undefined, at(P.ai[0], P.ai[1]));
  };
  /** wire the scene modules into the runtime (call once at the end of scenes.js) */
  KIT.mount = () => {
    window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
    window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
  };
})();
