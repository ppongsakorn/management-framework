/* SWOT, episode 13 of the restaurant series: motion version, six scenes on ContentWriter's brief (EP13-production-brief).
   Built on clips/_shared/kit.js. The story is shown, not captioned: the owner pulls the branch plan toward himself and the
   chef asks who will run the new kitchen; a plate is followed through the kitchen to a regular guest (the camera pans with it);
   office workers walk past the owner and only some go into other shops; the SWOT table is used once, to gather what the viewer
   has just seen; then a trial lunch set, a trainee, the lease folded away unsigned; and the next morning a street full of rivals.
   Facts only from the original episode: repeat guests 43 %, the chef is one person, the purchasing system never ran for two
   branches, the lease is not signed. Words on screen are objects in the story or short framework names. Cues are spoken words. */
(() => {
  const CF = window.CF, KIT = window.KIT, K = CF.K, { seg, lerp, eio, eob } = K;
  const { HEARD, LAY, at, mid, q, qa, box, fadeOut } = KIT, P = KIT.people;
  const TOP = { owner: 255, lead: 275, chef: 335, waiter: 300, guest: 255, buyer: 255 };
  const ph = (role, w) => (w * (TOP[role] + 10)) / 150;             // height of a person drawn at width w
  const man = (cls, role, w, color) => box(cls, P[role](w, color), 'text-align:center');
  const feet = (x, y, role, w, dy) => mid(x, y - ph(role, w) / 2 + (dy || 0));
  const G = { green: '#2B7A4B', purple: '#6B3FA0', blue: '#245FA6', amber: '#C7791A' };
  const floor = (cls, w) => '<div class="' + cls + '" data-lint="skip" style="position:absolute;left:0;top:0;width:' + w + 'px;height:8px;background:var(--ink);border-radius:4px"></div>';
  const table = (cls, w) => box(cls, '<div style="width:' + w + 'px;height:22px;background:#C7791A;border:5px solid var(--ink);border-radius:8px"></div><div style="position:absolute;left:30px;top:22px;width:16px;height:' + (w * 0.22) + 'px;background:var(--ink)"></div><div style="position:absolute;right:30px;top:22px;width:16px;height:' + (w * 0.22) + 'px;background:var(--ink)"></div>', 'width:' + w + 'px');
  const lbl = (cls, emoji, text, size, bg) => '<div class="card ' + cls + '" style="padding:8px 20px 12px;background:' + (bg || '#fff') + ';text-align:center;white-space:nowrap"><p style="font-size:' + size * 1.5 + 'px;line-height:1.1">' + emoji + '</p><p style="font-weight:700;font-size:' + size + 'px">' + text + '</p></div>';
  const pillTag = (cls, text, size, bg) => '<p class="pill ' + cls + '" style="font-size:' + size + 'px;background:' + (bg || 'var(--ink)') + '">' + text + '</p>';
  // background so the figures stand in a place: indoors a wall with windows, outdoors a lamp post and trees; the ground tint sits under the floor line
  const decor = (kind, W, FL, V, H, noTrees) => {
    const D = (l, t, w, h, st) => '<div data-lint="skip" style="position:absolute;left:' + l + 'px;top:' + t + 'px;width:' + w + 'px;height:' + h + 'px;' + st + '"></div>';
    let s = D(0, FL + 8, W, H || 500, 'background:#E7DCC9');
    if (kind === 'in') {
      const wh = V ? 600 : 560, ww = V ? 210 : 270, wy = FL - (V ? 500 : 470); s += D(0, FL - wh, W, wh, 'background:#EFE5D4;border-top:6px solid #D9D2C4');
      for (let x = V ? 100 : 150; x < W - ww; x += V ? 430 : 600) s += D(x, wy, ww, V ? 250 : 290, 'background:#D6E8F7;border:7px solid #1D2430;border-radius:10px') + D(x + ww / 2 - 3, wy, 6, V ? 250 : 290, 'background:#1D2430') + D(x, wy + (V ? 125 : 145) - 3, ww, 6, 'background:#1D2430');
    } else {
      for (const x of [W * 0.06, W * 0.52, W * 0.94]) s += D(x - 8, FL - (V ? 330 : 400), 16, V ? 330 : 400, 'background:#5A6270;border-radius:6px') + D(x - 40, FL - (V ? 370 : 440), 80, 40, 'background:#FFC21A;border:6px solid #1D2430;border-radius:12px');
      for (const x of noTrees ? [] : [W * 0.30, W * 0.78]) s += D(x - 6, FL - (V ? 130 : 160), 12, V ? 130 : 160, 'background:#8B5E34') + D(x - (V ? 70 : 90), FL - (V ? 290 : 360), V ? 140 : 180, V ? 170 : 210, 'background:#8FC7A0;border:6px solid #1D2430;border-radius:50%');
    }
    return s;
  };
  const tbl = (el, x, fy, w) => { const top = fy - 22 - 0.22 * w - 5; el.style.opacity = 1; el.style.transform = at(x - w / 2, top); return top; };
  const shop = (cls, w, awning, o) => { o = o || {}; const st = o.dashed ? '#8A8F99' : '#1D2430', stripes = [0, 1, 2, 3, 4].map((i) => '<path d="M' + (6 + i * 37.6) + ' 66 L' + (26 + i * 29.6) + ' 18 H' + (26 + (i + 1) * 29.6) + ' L' + (6 + (i + 1) * 37.6) + ' 66 Z" fill="' + (i % 2 ? '#FFFFFF' : awning) + '"/>').join('');
    return box(cls, '<svg width="' + w + '" height="' + (w * 0.92) + '" viewBox="0 0 200 184" style="overflow:visible"><rect x="14" y="62" width="172" height="116" rx="8" fill="' + (o.dashed ? 'none' : '#FFF4E3') + '" stroke="' + st + '" stroke-width="8"' + (o.dashed ? ' stroke-dasharray="14 10"' : '') + '/>' + (o.dashed ? '' : stripes + '<path d="M6 66 L26 18 H174 L194 66 Z" fill="none" stroke="#1D2430" stroke-width="8" stroke-linejoin="round"/><rect x="82" y="108" width="40" height="70" fill="#C7791A" stroke="#1D2430" stroke-width="6"/><rect x="28" y="96" width="42" height="40" fill="#BFD6F2" stroke="#1D2430" stroke-width="6"/><rect x="134" y="96" width="42" height="40" fill="#BFD6F2" stroke="#1D2430" stroke-width="6"/>') + '</svg>' +
      (o.cap ? '<p style="font-weight:700;font-size:' + (o.size || 30) + 'px;text-align:center;margin-top:2px;' + (o.dashed ? 'color:var(--ink2)' : '') + '">' + o.cap + '</p>' : ''), 'text-align:center');
  };
  const bob = (t, a, f) => Math.sin(t * (f || 6)) * (a || 6);
  const place = (el, t, t0, base, rot) => CF.pop(el, t, t0, undefined, base, rot);
  const fadeAfter = (el, t, t0, d) => { if (t > t0) el.style.opacity = (+el.style.opacity * (1 - seg(t, t0, t0 + (d || 0.3)))).toFixed(2); };

  // =========================================================================================== 1 open: the plan, the question, the pen above the lease
  CF.scenes.open = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'open'); this.host = host;
      this.C = { plan: T('ร้านแรกดีขึ้น', 'ดีขึ้นแล้ว'), br: T('เปิดอีกสาขา'), chef: T('หัวหน้าครัวถาม', 'หัวหน้าครัว'), who: T('แล้วใครดู'), kit: T('ครัวใหม่'), pen: T('ปากกา'), stop: T('หยุด'), lease: T('ใบเช่า') };
      host.insertAdjacentHTML('beforeend', decor('in', L.W, V ? 1230 : 900, V, L.H) + floor('o-fl', L.W) + man('o-o', 'owner', V ? 190 : 210) + man('o-c', 'chef', V ? 200 : 220) + table('o-tb', V ? 330 : 440) +
        lbl('o-plan', '📄', 'แผนสาขาสอง', V ? 30 : 34) + lbl('o-lease', '📜', 'ใบเช่า', V ? 30 : 34, '#FFF4E3') + KIT.icon('o-pen', '🖊️', V ? 90 : 110) + KIT.icon('o-sp', '✨', V ? 80 : 96) + KIT.icon('o-q', '❓', V ? 110 : 130) +
        shop('o-gh', V ? 250 : 300, '#8A8F99', { dashed: true, cap: 'สาขาสอง', size: V ? 32 : 36 }));
      Object.assign(this, { fl: q(host, '.o-fl'), o: q(host, '.o-o'), c: q(host, '.o-c'), tb: q(host, '.o-tb'), plan: q(host, '.o-plan'), lease: q(host, '.o-lease'), pen: q(host, '.o-pen'), sp: q(host, '.o-sp'), q: q(host, '.o-q'), gh: q(host, '.o-gh') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, FL = V ? 1230 : 900, ow = V ? 190 : 210, cw = V ? 200 : 220;
      const Ox = V ? 240 : 470, Cx = V ? 830 : 1330, Tx = V ? 470 : 900;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      place(this.o, t, -0.25, feet(Ox, FL, 'owner', ow));
      const top = tbl(this.tb, Tx, FL, V ? 330 : 440);
      // the owner drags the plan from the middle of the table toward himself
      const sl = eio(seg(t, C.plan - 0.4, C.br + 0.2));
      place(this.plan, t, 0.15, mid(lerp(Tx - (V ? 40 : 60), Ox + (V ? 140 : 280), sl), lerp(top - 70, FL - (V ? 230 : 270), sl)), -3 * (1 - sl));
      place(this.sp, t, C.br - 0.5, mid(Ox + 10, FL - ph('owner', ow) - 75 + bob(t, 6)), 6);
      place(this.c, t, C.chef - 0.5, feet(Cx, FL, 'chef', cw));
      place(this.q, t, C.who - 0.2, mid(Cx + 10, FL - ph('chef', cw) - 85 + bob(t, 8, 5)), 5);
      place(this.gh, t, C.kit - 0.7, mid(V ? 770 : 1700, V ? 480 : 640), 2);
      place(this.lease, t, C.pen - 0.7, mid(Tx + (V ? 120 : 90), top - 70), 2);
      const hv = eio(seg(t, C.pen - 0.4, C.stop)); place(this.pen, t, C.pen - 0.4, mid(Tx + (V ? 160 : 130) + 8 * Math.sin(t * 3) * (1 - hv), top - 70 - 150 - 170 * (1 - hv) + (hv > 0.99 ? bob(t, 3, 4) : 0)), 28);
    },
  };

  // =========================================================================================== 2 system: follow a plate to a regular guest, then the one chef
  CF.scenes.system = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'system'); this.host = host;
      this.C = { sys: T('ร้านมีระบบ', 'มีระบบ'), fast: T('อาหารออกเร็ว'), back: T('ลูกค้ากลับมา'), but: T('แต่หัวหน้าครัว', 'หัวหน้าครัวยังมี'), one: T('คนเดียว'), move: T('ถ้าย้ายเขาไป', 'ย้ายเขา'), who: T('ใครจะดูร้านเดิม', 'ใครจะดู'), s: T('จุดแข็ง'), w: T('จุดอ่อน'), both: T('พร้อมกัน') };
      const tk = (i) => '<div class="s-tk' + i + '" style="position:absolute;left:0;top:0;width:70px;height:96px;background:var(--card);border:5px solid var(--ink);border-radius:6px"><p style="font-size:44px;text-align:center;line-height:1.5">' + (V ? '' : '') + '✔</p></div>';
      host.insertAdjacentHTML('beforeend', '<div class="s-wd" data-lint="skip" style="position:absolute;left:0;top:0;width:' + L.W + 'px;height:' + L.H + 'px;transform-origin:0 0">' +
        decor('in', V ? 1100 : 3800, V ? 1050 : 900, V, V ? 940 : 500) + (V ? '<div class="s-d2" data-lint="skip">' + decor('in', 1100, 2050, V, 400) + '</div>' : '') + floor('s-fl', V ? 1100 : 3800) + floor('s-fl2', V ? 1100 : 3800) +
        KIT.icon('s-stove', '🔥', V ? 130 : 150, 'เตา', V ? 30 : 32) + man('s-chef', 'chef', V ? 200 : 220) +
        box('s-rail', '<div style="width:' + (V ? 360 : 400) + 'px;height:14px;background:var(--ink);border-radius:7px"></div><div style="display:flex;gap:16px;margin:0 16px">' + tk(0) + tk(1) + tk(2) + '</div>') +
        table('s-pass', V ? 340 : 440) + KIT.icon('s-plate', '🍽️', V ? 110 : 120) + man('s-wt', 'waiter', V ? 190 : 210) + table('s-tb', V ? 360 : 440) +
        man('s-gu', 'guest', V ? 190 : 210, G.purple) + KIT.icon('s-heart', '❤️', V ? 80 : 90) + KIT.counter.html('s-n', 'ลูกค้ากลับมาซ้ำ', V ? 60 : 66, V) +
        shop('s-gh', V ? 250 : 300, '#8A8F99', { dashed: true, cap: 'สาขาสอง', size: V ? 32 : 36 }) +
        box('s-cl', P.chef(V ? 200 : 220), 'opacity:.5;filter:grayscale(1)') + KIT.icon('s-emp', '❓', V ? 120 : 140) + '</div>' +
        '<p class="sticker s-ts" style="font-size:' + (V ? 40 : 50) + 'px;background:#BFE5CC">✔ จุดแข็ง</p><p class="sticker s-tw" style="font-size:' + (V ? 40 : 50) + 'px;background:#F7C6BD">! จุดอ่อน</p>' + KIT.icon('s-bal', '⚖️', V ? 120 : 150));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { d2: g('s-d2'), wd: g('s-wd'), fl: g('s-fl'), fl2: g('s-fl2'), stove: g('s-stove'), chef: g('s-chef'), rail: g('s-rail'), pass: g('s-pass'), plate: g('s-plate'), wt: g('s-wt'), tb: g('s-tb'), gu: g('s-gu'), heart: g('s-heart'), n: g('s-n'), gh: g('s-gh'), cl: g('s-cl'), emp: g('s-emp'), ts: g('s-ts'), tw: g('s-tw'), bal: g('s-bal'), tks: [0, 1, 2].map((i) => g('s-tk' + i)) });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, cw = V ? 200 : 220, ww = V ? 190 : 210;
      // world: desktop kitchen at x 0–1920, guest table at x 2000–2700 (camera pans right); phone: kitchen top, table 1000 px lower (camera pans down)
      const FL = V ? 1050 : 900, FL2 = V ? 2050 : 900, off = V ? [0, 1000] : [1900, 0];
      const go = eio(seg(t, C.fast - 0.2, C.back - 0.1)), come = eio(seg(t, C.but - 0.3, C.but + 0.7));
      const cam = go * (1 - come);
      if (this.d2) this.d2.style.opacity = Math.min(1, cam * 4).toFixed(2);
      this.wd.style.transform = 'translate(' + (-off[0] * cam).toFixed(1) + 'px,' + (-off[1] * cam).toFixed(1) + 'px)';
      const Sx = V ? 230 : 380, Cx = V ? 560 : 800, Rx = V ? 330 : 1120, Px = V ? 700 : 1330;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL); this.fl2.style.opacity = 1; this.fl2.style.transform = V ? at(0, FL2) : at(1900, FL2);
      CF.pop(this.stove, t, -0.2, undefined, mid(Sx, FL - (V ? 100 : 110)));
      place(this.chef, t, -0.2, feet(Cx, FL, 'chef', cw));
      place(this.rail, t, C.sys - 0.4, mid(Rx, V ? 560 : 560 + 0));
      this.tks.forEach((e, i) => { const u = eob(seg(t, C.sys + i * 0.25, C.sys + i * 0.25 + 0.35), 1.6); e.style.opacity = seg(t, C.sys + i * 0.25, C.sys + i * 0.25 + 0.05).toFixed(2); e.style.transform = 'translate(' + (i * 86 + 16) + 'px,14px) scale(' + Math.max(0, u).toFixed(2) + ')'; });
      const passTop = tbl(this.pass, Px, FL, V ? 340 : 440);
      // the plate: stove → pass → carried by the waiter to the regular guest
      const a1 = eio(seg(t, C.fast - 0.2, C.fast + 0.9)), a2 = eio(seg(t, C.fast + 1.0, C.back - 0.1));
      const px = V ? lerp(lerp(Sx, Px - 40, a1), 700, a2) : lerp(lerp(Sx + 40, Px, a1), 1900 + 500, a2), py = V ? lerp(lerp(FL - 180, FL - 260, a1), FL2 - 400, a2) : lerp(lerp(FL - 190, FL - 280, a1), FL - 330, a2);
      place(this.plate, t, C.fast - 0.5, mid(px, py - (a1 > 0 && a2 < 1 ? Math.abs(Math.sin(t * 9)) * 8 : 0)));
      const wx = V ? lerp(Px - 20, 700, a2) : lerp(Px + 120, 1900 + 640, a2), wy = V ? lerp(FL, FL2, a2) : FL;
      place(this.wt, t, C.fast - 0.2, feet(wx + (V ? 120 : 0), wy, 'waiter', ww));
      tbl(this.tb, V ? 700 : 1900 + 620, V ? FL2 : FL, V ? 360 : 440);
      place(this.gu, t, C.fast + 0.6, feet(V ? 400 : 1900 + 900, V ? FL2 : FL, 'guest', V ? 190 : 210));
      place(this.heart, t, C.back - 0.2, mid(V ? 400 : 1900 + 900, (V ? FL2 : FL) - 300 + bob(t, 6)));
      place(this.n, t, C.back - 0.3, mid(V ? 540 : 1900 + 700, V ? FL2 - 650 : 330), 2);
      KIT.counter.render(this.host, 's-n', t, C.back, C.back + 1.4, 0, 43, (v) => Math.round(v) + '%');
      // one chef: a grey copy of him walks to the second kitchen and the old stove is left with a question mark
      place(this.gh, t, C.one - 0.2, mid(V ? 790 : 1650, V ? 760 : 720), 2);
      const mv = eio(seg(t, C.move - 0.2, C.who + 0.2));
      place(this.cl, t, C.move - 0.3, feet(lerp(Cx, V ? 790 : 1650, mv), FL, 'chef', cw));
      this.cl.style.opacity = (+this.cl.style.opacity * 0.6).toFixed(2);
      place(this.emp, t, C.who - 0.3, mid(Sx, FL - (V ? 330 : 360) + bob(t, 7, 5)), -5);
      this.stove.style.filter = t > C.who - 0.3 ? 'grayscale(.9)' : '';
      // the two tags together, with the scale
      const j = eio(seg(t, C.both - 0.3, C.both + 0.5));
      place(this.ts, t, C.s - 0.5, V ? mid(lerp(270, 330, j), 420) : mid(lerp(560, 760, j), 270), -3);
      place(this.tw, t, C.w - 0.5, V ? mid(lerp(740, 700, j), 420) : mid(lerp(1360, 1180, j), 270), 3);
      place(this.bal, t, C.both - 0.2, V ? mid(540, 330) : mid(960, 270 + bob(t, 4, 4)));
      [this.plate, this.wt, this.tb, this.gu, this.heart, this.n, this.fl2].forEach((e) => { e.style.opacity = (+e.style.opacity * (1 - come)).toFixed(2); });
    },
  };

  // =========================================================================================== 3 street: office workers walk past; only some go in other shops
  CF.scenes.street = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'street'); this.host = host;
      this.C = { off: T('ออฟฟิศเพิ่ม', 'ออฟฟิศ'), op: T('ดูเหมือนมีโอกาส', 'มีโอกาส'), walk: T('แต่คนเดินผ่าน', 'คนเดินผ่าน'), mine: T('ลูกค้าเราจริงไหม', 'ลูกค้าเรา'), rent: T('ค่าเช่า'), rival: T('คู่แข่ง') };
      const ws = [G.green, G.amber, G.blue, G.purple];
      host.insertAdjacentHTML('beforeend', '<div class="t-wd" data-lint="skip" style="position:absolute;left:0;top:0;width:' + L.W + 'px;height:' + L.H + 'px;transform-origin:50% 60%">' + decor('out', L.W, V ? 1280 : 900, V, L.H, true) + floor('t-fl', L.W) +
        KIT.icon('t-off', '🏢', V ? 340 : 440) + shop('t-sh1', V ? 190 : 230, '#6B3FA0', { cap: 'ร้านอื่น', size: V ? 28 : 30 }) + shop('t-sh2', V ? 190 : 230, '#E5402F', { cap: 'คู่แข่ง', size: V ? 28 : 30 }) +
        shop('t-site', V ? 250 : 300, '#8A8F99', { dashed: true, cap: 'ร้านเรา?', size: V ? 32 : 36 }) +
        man('t-o', 'owner', V ? 180 : 210) + KIT.icon('t-sp', '✨', V ? 90 : 110) + KIT.icon('t-q', '❓', V ? 110 : 130) + lbl('t-rent', '📄', 'ใบเสนอค่าเช่า', V ? 28 : 32, '#FFF4E3') + KIT.icon('t-w', '⚠️', V ? 80 : 100) +
        ws.map((c, i) => man('t-g' + i, 'guest', V ? 120 : 150, c)).join('') + '</div>');
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('t-wd'), fl: g('t-fl'), off: g('t-off'), sh1: g('t-sh1'), sh2: g('t-sh2'), site: g('t-site'), o: g('t-o'), sp: g('t-sp'), q: g('t-q'), rent: g('t-rent'), w: g('t-w'), gs: [0, 1, 2, 3].map((i) => g('t-g' + i)) });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, FL = V ? 1280 : 900, gw = V ? 120 : 150, ow = V ? 180 : 210;
      const z = 1 + 0.05 * seg(t, 0, 9.5); this.wd.style.transform = 'scale(' + z.toFixed(3) + ')';
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      const SX = V ? [150, 560, 810] : [330, 780, 1130], OX = V ? 760 : 1580, OY = V ? 700 : 600;
      place(this.o, t, -0.25, feet(V ? 330 : 530, FL, 'owner', ow));
      place(this.site, t, 0.2, mid(SX[0], FL - (V ? 118 : 140)), -1);
      place(this.off, t, C.off - 0.4, mid(OX, OY), 0);
      place(this.sh1, t, C.off + 0.2, mid(SX[2], FL - (V ? 100 : 120)), 1);
      place(this.sh2, t, C.off + 0.2, mid(SX[1], FL - (V ? 100 : 120)), -1);
      place(this.sp, t, C.op - 0.3, mid(OX + (V ? 20 : 40), OY - (V ? 230 : 290) + bob(t, 5)), 6);
      // four workers leave the office; two go into other shops, two walk past our empty site
      const tw = C.walk - 0.3, dur = V ? 3.4 : 3.6, start = V ? 930 : 1500, dest = [SX[2], SX[1], -120, -120], enter = [true, true, false, false];
      this.gs.forEach((e, i) => {
        const a = tw + i * 0.45, u = eio(seg(t, a, a + (dur - i * 0.2))), x = lerp(start, dest[i], u), moving = u > 0 && u < 1;
        place(e, t, a - 0.1, mid(x, FL - ph('guest', gw) / 2 - (moving ? Math.abs(Math.sin(t * 12)) * 8 : 0), ' rotate(' + (moving ? Math.sin(t * 12) * 3 : 0).toFixed(1) + 'deg)'));
        if (enter[i]) fadeAfter(e, t, a + dur - i * 0.2 - 0.1, 0.25);
        if (!enter[i] && x < -60) e.style.opacity = 0;
      });
      place(this.q, t, C.mine - 0.2, mid(SX[0], FL - (V ? 330 : 380) + bob(t, 7, 5)), 5);
      const u = eio(seg(t, C.rent - 0.4, C.rent + 0.5));
      place(this.rent, t, C.rent - 0.4, mid(V ? 360 : 560, FL - ph('owner', ow) - (V ? 40 : 60) - 30 * (1 - u)), -2);
      this.rent.style.transform += ' scaleY(' + lerp(0.25, 1, u).toFixed(2) + ')';
      place(this.w, t, C.rival - 0.3, mid(SX[1] + (V ? 90 : 110), FL - (V ? 290 : 340) + bob(t, 5)), 8);
    },
  };

  // =========================================================================================== 4 swot: the old shop and the new district side by side, four short cards gather it
  CF.scenes.swot = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'swot'); this.host = host;
      this.C = { help: T('สวอตช่วยจัด', 'สวอต'), s: T('จุดแข็ง'), w: T('จุดอ่อน'), inn: T('อยู่ในร้าน'), o: T('โอกาส'), t: T('ภัยคุกคาม'), out: T('อยู่ข้างนอก', 'ข้างนอก'), all: T('พอเห็นครบ'), think: T('เริ่มคิดทางเลือก', 'ทางเลือก') };
      const pw = V ? 400 : 380, ph2 = V ? 300 : 380;
      const pic = (cls, title, inner) => box(cls, '<p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px;margin-bottom:8px;text-align:center">' + title + '</p><div style="position:relative;width:' + pw + 'px;height:' + ph2 + 'px;background:#E9DFD0;border:6px solid var(--ink);border-radius:22px;overflow:hidden">' + inner + '</div>', 'width:' + pw + 'px');
      const em = (x, y, sz, e, c) => '<span class="' + c + '" style="position:absolute;left:' + x + 'px;top:' + y + 'px;font-size:' + sz + 'px;line-height:1;transform-origin:50% 50%">' + e + '</span>';
      const left = em(pw * 0.06, ph2 * 0.34, V ? 100 : 120, '🔥', 'k-stove') + em(pw * 0.38, ph2 * 0.10, V ? 110 : 130, '👨‍🍳', 'k-chef') + em(pw * 0.64, ph2 * 0.52, V ? 90 : 110, '🍽️', 'k-plate');
      const right = em(pw * 0.08, ph2 * 0.06, V ? 120 : 150, '🏢', 'k-off') + '<span class="k-shop" style="position:absolute;left:' + pw * 0.52 + 'px;top:' + ph2 * 0.42 + 'px;transform-origin:50% 50%">' + shop('', V ? 120 : 150, '#E5402F').replace('position:absolute;left:0;top:0;', '') + '</span>' + em(pw * 0.18, ph2 * 0.62, V ? 80 : 100, '🚶', 'k-walk');
      const cell = (a, b) => b + '<br><span style="font-size:' + (V ? 30 : 36) + 'px;color:var(--ink2)">' + a + '</span>';
      host.insertAdjacentHTML('beforeend', pic('k-l', 'ร้านเดิม', left) + pic('k-r', 'ย่านใหม่', right) +
        KIT.grid.html('k-g', [['S', cell('อาหารออกเร็ว · ครัวมีระบบ', 'จุดแข็ง'), '', '#BFE5CC'], ['W', cell('หัวหน้าครัวมีคนเดียว', 'จุดอ่อน'), '', '#F7C6BD'], ['O', cell('ออฟฟิศเปิดใหม่', 'โอกาส'), '', '#BFD6F2'], ['T', cell('ค่าเช่า · คู่แข่ง', 'ภัยคุกคาม'), '', '#FFE680']], V ? 830 : 960, V ? 600 : 620, { big: V ? 58 : 70, mid: V ? 40 : 46 }) +
        '<p class="pill k-pi" data-lint="skip" style="font-size:' + (V ? 30 : 34) + 'px;background:var(--d)">ในร้าน</p><p class="pill k-po" data-lint="skip" style="font-size:' + (V ? 30 : 34) + 'px;background:var(--p)">ข้างนอก</p>' + KIT.icon('k-bulb', '💡', V ? 100 : 130));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { l: g('k-l'), r: g('k-r'), g: g('k-g'), pi: g('k-pi'), po: g('k-po'), bulb: g('k-bulb'), pw, ph2 });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, h = this.host;
      const gx = V ? 130 : 480, gy = V ? 780 : 250, gw = V ? 830 : 960, gh = V ? 600 : 620;
      const slide = eio(seg(t, C.help - 0.4, C.help + 0.8));
      place(this.l, t, -0.2, V ? at(60, lerp(330, 300, slide)) : at(lerp(60, 40, slide), 360), -1);
      place(this.r, t, -0.1, V ? at(lerp(500, 520, slide), lerp(330, 300, slide)) : at(lerp(1480, 1500, slide), 360), 1);
      const pulse = (sel, t0) => { const e = q(h, sel); if (!e) return; const u = t > t0 ? 1 + 0.35 * Math.exp(-(t - t0) * 3) * Math.abs(Math.sin((t - t0) * 7)) : 1; e.style.transform = 'scale(' + u.toFixed(3) + ')'; e.style.filter = t > t0 && t < t0 + 1.2 ? 'drop-shadow(0 0 14px #E5402F)' : ''; };
      pulse('.k-stove', C.s); pulse('.k-plate', C.s + 0.2); pulse('.k-chef', C.w); pulse('.k-off', C.o); pulse('.k-shop', C.t); pulse('.k-walk', C.o + 0.3);
      KIT.grid.render(h, 'k-g', t, [C.s - 0.2, C.w - 0.2, C.o - 0.2, C.t - 0.2], undefined, 0);
      this.g.style.opacity = 1; this.g.style.transform = at(gx, gy);
      place(this.pi, t, C.inn - 0.5, mid(gx - (V ? 45 : 40), gy + gh * 0.25, ' rotate(-90deg)'), 0);
      place(this.po, t, C.out - 0.5, mid(gx - (V ? 45 : 40), gy + gh * 0.75, ' rotate(-90deg)'), 0);
      place(this.bulb, t, C.think - 0.4, V ? mid(gx + gw - 110, gy - 70 + bob(t, 5)) : mid(gx + gw / 2, gy - 70 + bob(t, 5)), 4);
    },
  };

  // =========================================================================================== 5 plan: trial lunch set, a trainee, the lease folded away unsigned
  CF.scenes.plan = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'plan'); this.host = host;
      this.C = { fast: T('อาหารเร็ว'), lunch: T('มื้อเที่ยงคนออฟฟิศ', 'มื้อเที่ยง'), try: T('ลองขายชุดกลางวัน', 'ลองขาย'), chef: T('หัวหน้าครัวมีคนเดียว', 'หัวหน้าครัว'), train: T('ฝึกคนรับเวร', 'ฝึก'), unsigned: T('ยังไม่เซ็น', 'เจ้าของจึง'), fold: T('เซ็น'), know: T('เขารู้แล้ว'), more: T('ต้องหาคำตอบ', 'คำตอบ') };
      host.insertAdjacentHTML('beforeend', (V ? '' : decor('in', L.W, 900, V, L.H)) + floor('p-fl', L.W) + table('p-tb', V ? 330 : 440) + KIT.icon('p-set', '🍱', V ? 130 : 160) + lbl('p-try', '🎫', 'ลองขายก่อน', V ? 30 : 34, '#E3F3EA') + KIT.icon('p-of', '🏢', V ? 110 : 130, 'มื้อเที่ยง', V ? 28 : 30) +
        man('p-c', 'chef', V ? 150 : 220) + man('p-tr', 'waiter', V ? 135 : 200, G.blue) + KIT.icon('p-arm', '👉', V ? 80 : 90) +
        box('p-bar', '<p style="font-weight:700;font-size:' + (V ? 28 : 32) + 'px;margin-bottom:6px">ฝึกคนรับเวร</p><div style="width:' + (V ? 340 : 380) + 'px;height:30px;border:5px solid var(--ink);border-radius:10px;background:var(--paper);position:relative"><div class="p-fill" style="position:absolute;left:0;top:0;bottom:0;width:0;background:var(--d);border-radius:5px"></div></div>', 'padding:10px 18px 14px;background:#fff;border:6px solid var(--ink);border-radius:18px;box-shadow:8px 10px 0 rgba(0,0,0,.14)') +
        man('p-o', 'owner', V ? 130 : 210) + lbl('p-lease', '📜', 'ใบเช่า', V ? 30 : 34, '#FFF4E3') + KIT.icon('p-bag', '👜', V ? 90 : 110) + '<p class="stamp green p-st" style="font-size:' + (V ? 34 : 44) + 'px">ยังไม่เซ็น</p>' + ['❓', '❓', '❓'].map((e, i) => KIT.icon('p-q' + i, e, V ? 80 : 100)).join(''));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { fl: g('p-fl'), tb: g('p-tb'), set: g('p-set'), try: g('p-try'), of: g('p-of'), c: g('p-c'), tr: g('p-tr'), arm: g('p-arm'), bar: g('p-bar'), fill: g('p-fill'), o: g('p-o'), lease: g('p-lease'), bag: g('p-bag'), st: g('p-st'), qs: [0, 1, 2].map((i) => g('p-q' + i)) });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, V ? 1490 : 900);
      // left: the trial lunch set on a table (office + lunch), 12 o'clock
      const TX = V ? 270 : 400, TY = V ? 620 : 760;
      const top = tbl(this.tb, TX, TY + (V ? 135 : 150), V ? 330 : 440);
      place(this.of, t, C.lunch - 0.5, mid(V ? 760 : 380, V ? 420 : 370), -2);
      place(this.set, t, C.try - 0.5, mid(TX, top - (V ? 65 : 80)), -3);
      place(this.try, t, C.try - 0.2, mid(V ? 700 : 400, V ? 600 : 520), 2);
      // middle: the chef is one person, so he teaches the trainee (a bar fills)
      const CX = V ? 200 : 900, TRX = V ? 470 : 1180, BY = V ? 1130 : 900;
      place(this.c, t, C.chef - 0.4, feet(CX, BY, 'chef', V ? 150 : 220));
      place(this.tr, t, C.train - 0.6, feet(TRX, BY, 'waiter', V ? 135 : 200));
      place(this.arm, t, C.train - 0.2, mid((CX + TRX) / 2, BY - (V ? 190 : 270) + bob(t, 4, 5)), 0);
      place(this.bar, t, C.train - 0.3, V ? mid(730, 960) : mid(1040, 330), -1);
      this.fill.style.width = (eio(seg(t, C.train, C.train + 2.4)) * 66).toFixed(0) + '%';
      // right: the owner folds the lease into a bag, unsigned, and three questions are left over his head
      const OX = V ? 200 : 1450, OY = V ? 1480 : 900;
      place(this.o, t, C.unsigned - 0.8, feet(OX, OY, 'owner', V ? 130 : 210));
      const f = eio(seg(t, C.unsigned, C.unsigned + 1.1));
      place(this.lease, t, C.unsigned - 0.6, mid(lerp(OX + (V ? 200 : 260), OX + (V ? 300 : 260), f), lerp(OY - (V ? 260 : 440), OY - (V ? 100 : 170), f)), lerp(-3, 22, f));
      this.lease.style.transform += ' scale(' + lerp(1, 0.55, f).toFixed(2) + ')'; this.lease.style.opacity = (+this.lease.style.opacity * (1 - seg(t, C.unsigned + 1.0, C.unsigned + 1.3))).toFixed(2);
      place(this.bag, t, C.unsigned + 0.4, mid(OX + (V ? 300 : 260), OY - (V ? 80 : 130)), 0);
      place(this.st, t, C.unsigned + 0.5, V ? mid(700, 1360) : mid(1700, 600), -4);
      this.qs.forEach((e, i) => place(e, t, C.know + i * 0.35 - 0.2, mid(OX - (V ? 60 : 70) + i * (V ? 80 : 110), OY - ph('owner', V ? 130 : 210) - (V ? 75 : 85) + bob(t + i, 5, 5)), (i - 1) * 8));
    },
  };

  // =========================================================================================== 6 close: four boxes written, next day's street of rivals, next episode
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close'); this.host = host;
      this.C = { four: T('ครบสี่ช่อง', 'สี่ช่อง', 'ครบ4ช่อง'), first: T('ทดลองอะไรเป็นอย่างแรก', 'ทดลอง'), next: T('วันรุ่งขึ้น'), look: T('ไปดูทำเล', 'ทำเล'), more: T('การแข่งขันมีมากกว่า', 'มากกว่า'), side: T('ร้านข้าง'), ep: T('ตอนหน้า'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      host.insertAdjacentHTML('beforeend', KIT.grid.html('c-g', [['S', 'จุดแข็ง', '', '#BFE5CC'], ['W', 'จุดอ่อน', '', '#F7C6BD'], ['O', 'โอกาส', '', '#BFD6F2'], ['T', 'ภัยคุกคาม', '', '#FFE680']], V ? 640 : 560, V ? 420 : 380, { big: 50, mid: 30 }) +
        KIT.icon('c-q', '❓', V ? 150 : 190) + pillTag('c-day', '🌅 วันรุ่งขึ้น', V ? 38 : 44) + '<div class="c-wd" data-lint="skip" style="position:absolute;left:0;top:0;width:' + L.W + 'px;height:' + L.H + 'px">' + decor('out', L.W, V ? 1150 : 900, V, L.H) + floor('c-fl', L.W) + man('c-o', 'owner', V ? 190 : 220) + lbl('c-lease', '📜', 'ใบเช่า', V ? 28 : 32, '#FFF4E3') +
        shop('c-s1', V ? 150 : 200, '#6B3FA0', { cap: 'ร้านข้าง ๆ', size: V ? 26 : 30 }) + shop('c-s2', V ? 190 : 250, '#245FA6', { cap: 'ร้านเชน', size: V ? 26 : 30 }) + KIT.icon('c-s3', '🛵', V ? 110 : 150, 'เดลิเวอรี่', V ? 26 : 30) + shop('c-s4', V ? 130 : 170, '#E5402F') + shop('c-s5', V ? 120 : 150, '#C7791A') + '</div>' +
        KIT.nextCard(V, 'cl-next', "Porter's 5 Forces", 'การแข่งขัน มีมากกว่าคู่แข่งที่ขายเหมือนเรา') + KIT.siteBlock(V, 'Strategic Management'));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { g: g('c-g'), q: g('c-q'), day: g('c-day'), wd: g('c-wd'), fl: g('c-fl'), o: g('c-o'), lease: g('c-lease'), ss: [1, 2, 3, 4, 5].map((i) => g('c-s' + i)) });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, h = this.host, out = C.ep - 0.5, FL = V ? 1150 : 900;
      // the filled-in table shrinks away when the next day starts
      const gOut = seg(t, C.next - 0.5, C.next - 0.1);
      this.g.style.opacity = 1; this.g.style.transform = (V ? at(130, 440) : at(150, 300));
      KIT.grid.render(h, 'c-g', t, [C.four - 1.2, C.four - 1.0, C.four - 0.8, C.four - 0.6]);
      this.g.style.opacity = (+this.g.style.opacity * (1 - gOut)).toFixed(2);
      this.q.style.opacity = 0; place(this.q, t, C.first - 0.4, V ? mid(780, 1000 + bob(t, 8, 4)) : mid(1100, 480 + bob(t, 8, 4)), 6); fadeAfter(this.q, t, C.next - 0.5, 0.3);
      place(this.day, t, C.next - 0.3, at(L.tx, L.ty - 10), -2); fadeAfter(this.day, t, out, 0.3);
      // the walk and the street of rivals
      const w = eio(seg(t, C.next, C.look + 1.2)), ox = V ? lerp(180, 360, w) : lerp(250, 620, w), moving = w > 0 && w < 1;
      this.fl.style.opacity = seg(t, C.next - 0.2, C.next + 0.2); this.fl.style.transform = at(0, FL);
      place(this.o, t, C.next - 0.2, feet(ox, FL, 'owner', V ? 190 : 220, moving ? -Math.abs(Math.sin(t * 12)) * 8 : 0));
      place(this.lease, t, C.look - 0.2, mid(ox + (V ? 130 : 170), FL - ph('owner', V ? 190 : 220) * 0.55), -4);
      const SP = V ? [[640, 130], [840, 130], [640, 360], [840, 360], [450, 360]] : [[1000, 150], [1300, 150], [1600, 170], [1830, 150], [1130, 150]];
      const SX = V ? [[640, FL - 100], [850, FL - 105], [500, FL - 360], [700, FL - 345], [360, FL - 350]] : [[1050, FL - 110], [1320, FL - 120], [1620, FL - 95], [1840, FL - 110], [1180, FL - 330]];
      const st = [C.more - 0.1, C.more + 0.5, C.more + 1.0, C.side, C.side + 0.6];
      this.ss.forEach((e, i) => place(e, t, [C.look + 0.4, C.more - 0.2, C.more + 0.5, C.more + 1.1, C.more + 1.5][i], mid(SX[i][0], SX[i][1]), (i % 2 ? 2 : -2)));
      this.wd.style.opacity = (seg(t, C.next - 0.3, C.next + 0.2) * (1 - seg(t, out, out + 0.3))).toFixed(2);
      KIT.endRender(h, t, V, C.ep - 0.1, C.see < 1 ? C.nm - 0.8 : C.see, C.nm);
    },
  };

  KIT.mount();
})();
