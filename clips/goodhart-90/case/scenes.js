/* Goodhart's Law, episode 20 of the restaurant series, 90-second remake (batch D, ContentWriter's brief "ชุด D · EP20"), narration word for word.
   People with arms and eyes, props that follow hands, one wide shop world and a camera (rig.js, same kit as the illustrated EP27).
   Story kept: one table, three clocks (queue 12:00, order accepted 12:07, plate on the table 12:15); the screen reads 8, the guest waited 15, seven
   minutes sit before the tap; the staff tap only when the kitchen is ready (nobody cheats, nobody is shown cheating); a slower tap would make the
   screen number shorter while the guest and the plate keep their times; the notebook keeps the two stretches together (7 + 8 = 15); ten tickets
   from two days are read together with what the guests met; the contest banner comes down and table six's ticket keeps its start and finish
   with the back left blank; the seam to episode 21 is following one order. The head of the shop is the one who taps (same as the web example).
   Numbers on screen: 8, 15, 7, 12:00, 12:07, 12:15, 10 tickets, 2 days. No menu, no money. Every cue is a spoken word (words.json holds the
   script's own characters, so cues are the script's spellings). */
(() => {
  const CF = window.CF, K = CF.K, { seg, lerp } = K, R = window.RIG, INK = '#1D2430', at = R.at, kf = R.kf, put = CF.put;
  const HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : 0.5; };
  };
  const q = (h, c) => h.querySelector(c);
  const atp = (x, y) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
  const FLOOR = 820, COUNTER_TOP = 622;
  const svgOpen = (W, H, body) => '<svg class="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:hidden">' + body + '</svg>';
  const camSet = (self, t, desk, mob) => { const c = kf(t, self.V ? mob : desk); R.camSet(self.svg, self.V, self.W, self.H, c[0], c[1], c[2]); };
  const sec = (self, W, H, body) => { self.W = W; self.H = H; self.V = H > W; return svgOpen(W, H, body); };
  const bob = (t, k) => Math.sin(t * 2.1 + (k || 0)) * 2.5;
  const setOp = (el, v) => { el.style.opacity = Math.max(0, Math.min(1, v)).toFixed(2); };
  const hide = (el) => { el.style.opacity = 0; };
  // idle life for everyone, so a held pose never freezes: heads tilt a little, eyes drift, resting arms sway (all of it driven by the global time)
  let NOW = 0; const P0 = R.Person.prototype, f0 = P0.face, r0 = P0.rest, l0 = P0.look;
  P0.face = function (m, b, tl) { return f0.call(this, m, b, (tl || 0) + Math.sin(NOW * 1.5 + this.k.charCodeAt(0)) * 2.4); };
  P0.rest = function (i, sw) { return r0.call(this, i, (sw || 0) + Math.sin(NOW * 1.9 + i * 2 + this.k.charCodeAt(1)) * 7); };
  P0.look = function (x, y) { return l0.call(this, x + Math.sin(NOW * 0.9 + this.k.charCodeAt(0)) * 0.18, y + Math.sin(NOW * 1.3 + this.k.charCodeAt(1)) * 0.12); };
  // central character reference (Shared/Character-Reference-v1, cast-all.json) via cast-central.js; local ids map to central ids
  const CC = window.CENTRAL_CAST;
  const cast = { ow: CC.owner, hs: CC.lead, ch: CC.chef, wt: CC.waiter_a, cu: CC.cust_t6, cq: CC.customer_a, c2: CC.diner_b };

  const people = (ks) => ks.map((k) => R.personSVG(k, cast[k])).join('');
  const mkP = (host, ks) => Object.fromEntries(ks.map((k) => [k, new R.Person(host, k)]));
  const hand = (p, i, wx, wy, bend) => { const l = p.toL(wx, wy); return p.reach(i, l[0], l[1], bend === undefined ? 1 : bend); };

  // ---- props (SVG groups at the origin; scenes place them with put / transform)
  const clockSign = (cls, txt) => '<g class="' + cls + '"><rect x="-100" y="-52" width="200" height="104" rx="16" fill="' + INK + '"/><rect class="' + cls + '-r" x="-110" y="-62" width="220" height="124" rx="22" fill="none" stroke="#E5402F" stroke-width="8" opacity="0"/>' +
    '<text text-anchor="middle" y="24" font-size="68" font-weight="700" fill="#FFC21A">' + txt + '</text></g>';
  const posProp = (cls) => '<g class="' + cls + '"><rect x="-26" y="-20" width="52" height="20" rx="6" fill="#5A6270"/><rect x="-92" y="-146" width="184" height="130" rx="14" fill="' + INK + '"/><rect x="-80" y="-134" width="160" height="104" rx="8" fill="#F3F7FA"/>' +
    '<text class="' + cls + '-t" text-anchor="middle" y="-70" font-size="64" font-weight="700" fill="' + INK + '">8</text><text class="' + cls + '-u" text-anchor="middle" y="-42" font-size="24" font-weight="700" fill="#5A6270">นาที</text>' +
    '<rect class="' + cls + '-bar" x="-70" y="-24" width="0" height="7" rx="3" fill="#2B7A4B"/><rect class="' + cls + '-rg" x="-100" y="-154" width="200" height="146" rx="18" fill="none" stroke="#E5402F" stroke-width="7" opacity="0"/></g>';
  const plateProp = (cls) => '<g class="' + cls + '"><ellipse cx="0" cy="0" rx="64" ry="15" fill="#fff" stroke="' + INK + '" stroke-width="5"/><ellipse cx="0" cy="-4" rx="42" ry="9" fill="#F1E7D8"/><path d="M-30 -6 Q-22 -34 0 -30 Q24 -34 30 -6 Z" fill="#C9894A" stroke="' + INK + '" stroke-width="4"/>' +
    '<path class="' + cls + '-st" d="M-14 -40 q8 -12 0 -24 M6 -42 q8 -12 0 -24" fill="none" stroke="#B9AFA2" stroke-width="5" stroke-linecap="round"/></g>';
  const tableProp = (cls, w) => '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="-124" width="' + w + '" height="24" rx="8" fill="#B98B5E" stroke="' + INK + '" stroke-width="5"/><rect x="' + (-w / 2 + 24) + '" y="-100" width="18" height="100" fill="' + INK + '"/><rect x="' + (w / 2 - 42) + '" y="-100" width="18" height="100" fill="' + INK + '"/>' +
    '<rect x="-34" y="-186" width="68" height="56" rx="8" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/><text text-anchor="middle" x="0" y="-146" font-size="34" font-weight="700" fill="#E5402F">6</text></g>';
  const chip = (cls, big, small, fill) => '<g class="' + cls + '"><rect x="-96" y="-62" width="192" height="124" rx="22" fill="' + (fill || '#FFF4E3') + '" stroke="' + INK + '" stroke-width="6"/><text text-anchor="middle" y="14" font-size="76" font-weight="700" fill="#E5402F">' + big + '</text>' +
    '<text text-anchor="middle" y="48" font-size="26" font-weight="700" fill="' + INK + '">' + small + '</text></g>';
  const ticket = (cls, a, b, back) => '<g class="' + cls + '"><rect x="-84" y="-60" width="168" height="120" rx="12" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/>' + (back ? '<path d="M-52 -26 H52 M-52 0 H52 M-52 26 H20" stroke="#D9D2C4" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 10"/><text class="' + cls + '-q" text-anchor="middle" y="14" font-size="64" font-weight="700" fill="#B9AFA2" opacity="0">?</text>' : '<text text-anchor="middle" y="-14" font-size="30" font-weight="700" fill="#5A6270">' + a + '</text><text text-anchor="middle" y="38" font-size="46" font-weight="700" fill="#E5402F">' + b + '</text>') + '</g>';
  const pointer = (cls) => '<g class="' + cls + '" fill="none" stroke="#E5402F" stroke-width="7" stroke-linecap="round"><path d="M0 0 q14 14 0 30 M14 -10 q26 26 0 52"/></g>';

  // =========================================================================================== hook: the screen says 8, the table waited 15, seven minutes are missing
  CF.scenes.hook = {
    init(host, api) {
      const T = HEARD(api, 'hook'), W = api.W, H = api.H;
      this.C = { scr: T('จอบอก'), tbl: T('แต่โต๊ะหก', 'โต๊ะหก'), w15: T('รอสิบห้า', 'สิบห้า'), seven: T('เจ็ดนาที'), gone: T('หายไปไหน'), t15: T('อาหารถึงเที่ยงสิบห้า', 'อาหารถึง'), t07: T('กดรับเที่ยงเจ็ด', 'กดรับ'), t00: T('เที่ยงตรง') };
      const body = R.shopBG(0) + '<rect x="330" y="808" width="260" height="12" rx="4" fill="#FFC21A"/>' +
        '<g class="cq0">' + clockSign('k00', '12:00') + '</g><g class="cq1">' + clockSign('k07', '12:07') + '</g><g class="cq2">' + clockSign('k15', '12:15') + '</g>' +
        '<g class="pos0">' + posProp('pos') + '</g><g class="tb0">' + tableProp('tb', 230) + '</g><g class="pl0">' + plateProp('pl') + '</g>' +
        people(['c2', 'cq', 'ow', 'hs', 'wt', 'cu']) + chip('c15', '15', 'นาที', '#FBE6E1') + chip('c07', '7', 'นาที ?', '#FFE680') + pointer('pt');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); this.svg = q(host, 'svg.w'); this.P = mkP(host, ['c2', 'cq', 'ow', 'hs', 'wt', 'cu']);
      Object.assign(this, { host, k00: q(host, '.k00'), k07: q(host, '.k07'), k15: q(host, '.k15'), pos: q(host, '.pos'), tb: q(host, '.tb'), pl: q(host, '.pl'), c15: q(host, '.c15'), c07: q(host, '.c07'), pt: q(host, '.pt') });
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, host = this.host, { ow, hs, wt, cu, cq, c2 } = P;
      const toTbl = C.tbl - 0.5, back = C.t07 - 0.6, toQ = C.t00 - 0.6;
      camSet(this, t, [[0, 960, 540, 1.3], [toTbl - 0.1, 960, 540, 1.3], [toTbl + 0.9, 1620, 540, 1.4], [C.t07 - 0.9, 1620, 540, 1.4], [C.t07 - 0.1, 960, 540, 1.3], [toQ, 960, 540, 1.3], [toQ + 0.8, 600, 540, 1.3]],
        [[0, 985, 585, 1.7], [toTbl - 0.1, 985, 585, 1.7], [toTbl + 0.9, 1660, 585, 1.7], [C.t07 - 0.9, 1660, 585, 1.7], [C.t07 - 0.1, 985, 585, 1.7], [toQ, 985, 585, 1.7], [toQ + 0.8, 600, 585, 1.7]]);
      // the three clocks: queue, screen, table
      put(this.k00, 470, 330, 1, 0, 99, 0); put(this.k07, 880, 370, 1, 0, 99, 0); put(this.k15, 1700, 400, 1, 0, 99, 0);
      const lit = (el, t0) => { const u = seg(t, t0 - 0.1, t0 + 0.3); setOp(el, 0.28 + 0.72 * u); const r = q(el, '[class$="-r"]'); r.setAttribute('opacity', (u > 0 && t < t0 + 1.4 ? 0.9 * Math.abs(Math.sin((t - t0) * 5)) : 0).toFixed(2)); };
      lit(this.k15, C.t15); lit(this.k07, C.t07); lit(this.k00, C.t00);
      // screen: the number the owner reads
      put(this.pos, 880, COUNTER_TOP + 10, 1, 0, 99, 0); this.pos.style.opacity = 1;
      // table six and the plate
      put(this.tb, 1700, FLOOR, 1, 0, 99, 0); this.tb.style.opacity = 1;
      // owner at the screen, left arm out to it; he reads the 8
      const step = seg(t, C.w15 - 0.2, C.t15), owx = lerp(1030, 1230, step); ow.place(owx, FLOOR, { flip: -1, bob: bob(t, 0) });
      const read = seg(t, C.scr - 0.4, C.scr + 0.1);
      if (step < 0.05) hand(ow, 1, 880 + 60, 560, 1); else ow.rest(1); ow.rest(0); ow.look(t < C.scr ? -0.3 : -1, 0.1); ow.face(t < C.gone ? 'smile' : 'worry', t < C.gone ? 0 : 1, 0);
      // lead: beside the owner, walks to the table, then back along the shop to the queue, pointing at each clock in turn
      const goT = seg(t, C.tbl - 0.4, C.w15 + 0.6), goB = seg(t, C.t15 + 0.6, C.t07 - 0.1), goQ = seg(t, C.t07 + (V ? 1.4 : 0.5), C.t00 - 0.1);   // 9:16: she leaves the screen only after "กดรับเที่ยงเจ็ด" ends, so the 8 stays readable through the comparison
      // 9:16: she stands right of the screen so the 8 stays readable and the 12:07 sign clears her head
      let hx = lerp(1190, 1440, goT); hx = lerp(hx, V ? 1075 : 960, goB); hx = lerp(hx, 770, goQ);   // stops 170 from the queue (was 700: shoulders overlapped the customer)
      const face = (t < C.tbl ? 1 : -1) * 1; const moving = (goT > 0 && goT < 1) || (goB > 0 && goB < 1) || (goQ > 0 && goQ < 1);
      hs.place(hx, FLOOR + 22, { flip: (t < C.tbl ? -1 : (goT < 1 ? 1 : -1)), bob: moving ? 0 : bob(t, 1) });   // lead stands/walks one step nearer the camera, so passing the owner/waiter reads as in front hs.walk(t * 13, moving ? 24 : 0);
      if (t > C.t15 - 0.2 && t < C.t07 - 0.2) hand(hs, 1, 1700 - 10, 480, 1); else if (t > C.t07 - 0.2 && t < C.t00 - 0.2) hand(hs, 1, 880 + 20, 470, 1); else if (t >= C.t00 - 0.2) hand(hs, 1, 470 + 10, 430, 1); else hs.rest(1);
      hs.rest(0); hs.look(t < C.tbl ? -1 : (goT < 1 ? 1 : (t < C.t07 ? 1 : -1)), 0); hs.face(t > C.seven - 0.2 && t < C.t15 ? 'worry' : 'flat', t > C.seven ? 1 : 0, t > C.seven && t < C.t15 ? -3 : 0);
      // waiter has just put the plate on the table and walks off
      const arrive = seg(t, C.t15 - 0.3, C.t15 + 0.3);
      const walkIn = seg(t, C.t15 - 1.3, C.t15 - 0.2);
      const leave = seg(t, C.t15 + 0.5, C.t15 + 1.6);
      const wx = t < C.t15 - 1.3 ? 1560 : lerp(lerp(1560, 1610, walkIn), 1530, leave);
      wt.place(wx, FLOOR, { flip: leave > 0 ? -1 : 1, bob: 0 }); wt.walk(t * 13, (walkIn > 0 && walkIn < 1) || (leave > 0 && leave < 1) ? 24 : 0);
      hide(wt.root); if (t > C.tbl - 1 || t > 0) wt.show((t > C.t15 - 1.4 && t < C.t15 + 1.8) ? 1 : 0);
      const plateOnTable = seg(t, C.t15 - 0.2, C.t15 + 0.3), pHand = hand(wt, 1, wx + 80, 640, 1); wt.rest(0);
      const plx = lerp(pHand[0], 1680, plateOnTable), ply = lerp(pHand[1] + 4, 696, plateOnTable);
      put(this.pl, plx, ply, 1, 0, 99, 0); setOp(this.pl, t > C.t15 - 1.3 && t < 9999 ? (t < C.t15 - 0.2 ? (walkIn > 0 ? 1 : 0) : 1) : 0);
      // table guest looks at a watch
      cu.place(1830, FLOOR, { flip: -1, bob: bob(t, 2) }); cu.rest(0); const wr = hand(cu, 1, 1830 - 82, 640, 1); cu.look(-0.6, 0.5); cu.face('worry', 1, 3);
      // queue
      cq.place(600, FLOOR, { flip: 1, bob: bob(t, 3) }); c2.place(430, FLOOR, { flip: 1, bob: bob(t, 4) }); cq.rest(0); cq.rest(1); c2.rest(0); c2.rest(1); cq.look(0.7, 0); c2.look(0.7, 0); cq.face('flat', 0, 0); c2.face('flat', 0, 0);
      // chips: 15 beside the guest, 7 over the gap between queue and screen
      put(this.c15, 1760, 300, 1, -3, t, C.w15 - 0.3); setOp(this.c15, +this.c15.style.opacity * (1 - seg(t, C.t15 - 0.5, C.t15 - 0.2)));
      if (V) {   // 9:16: the frame only reaches the 12:07 sign after the pan back, so the 7 sits above it inside the safe area and comes in once the camera has stopped
        put(this.c07, 930, 215, 1, 3, t, C.t07 - 0.55); setOp(this.c07, +this.c07.style.opacity * (1 - seg(t, toQ - 0.3, toQ)));
      } else { put(this.c07, 690, 280, 1, 3, t, C.seven - 0.3); setOp(this.c07, +this.c07.style.opacity * (1 - seg(t, C.t07 + 0.8, C.t07 + 1.2))); }
      this.pt.style.opacity = 0;
      // the screen number: 8
      q(host, '.pos-t').textContent = '8';
    },
  };

  // =========================================================================================== stamp: the staff tap when the kitchen is ready, the guest's wait before the tap is outside the measure
  CF.scenes.stamp = {
    init(host, api) {
      const T = HEARD(api, 'stamp'), W = api.W, H = api.H;
      this.C = { race: T('พอร้านแข่งกัน', 'แข่งกัน'), ready: T('เมื่อครัวพร้อม', 'ครัวพร้อม'), tap: T('เริ่มกดรับ', 'กดรับ'), nice: T('ตัวเลขหลังรับดูดีขึ้น', 'ดูดีขึ้น'), stand: T('เวลาที่ลูกค้ายืนก่อนกด', 'ลูกค้ายืน'), gone: T('ไม่ได้หายไปไหน'), out: T('นอกตัววัด') };
      const body = R.shopBG(0) + '<g class="bn"><rect x="-220" y="-56" width="440" height="112" rx="16" fill="#FFE680" stroke="' + INK + '" stroke-width="6"/><text text-anchor="middle" y="16" font-size="54" font-weight="700" fill="#E5402F">🏆 แข่งเวลาบนจอ</text><path d="M-150 56 V90 M150 56 V90" stroke="' + INK + '" stroke-width="6"/></g>' +
        '<g class="pos0">' + posProp('pos') + '</g><g class="pl0">' + plateProp('pl') + '</g>' +
        people(['ch', 'hs', 'cq', 'c2']) +
        '<g class="dots" opacity="0"><circle cx="600" cy="395" r="12" fill="#E5402F" stroke="' + INK + '" stroke-width="4"/><circle cx="900" cy="395" r="12" fill="#2B7A4B" stroke="' + INK + '" stroke-width="4"/></g><g class="tape"><path class="tape-d" d="M0 0 H0" stroke="#E5402F" stroke-width="9" stroke-dasharray="16 12" fill="none" stroke-linecap="round"/><path class="tape-s" d="M0 0 H0" stroke="#2B7A4B" stroke-width="9" fill="none" stroke-linecap="round"/><text class="tape-t" text-anchor="middle" font-size="34" font-weight="700" fill="#E5402F" opacity="0">นอกตัววัด</text></g>' + pointer('pt');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); this.svg = q(host, 'svg.w'); this.P = mkP(host, ['ch', 'hs', 'cq', 'c2']);
      Object.assign(this, { host, bn: q(host, '.bn'), pos: q(host, '.pos'), pl: q(host, '.pl'), dots: q(host, '.dots'), tapeD: q(host, '.tape-d'), tapeS: q(host, '.tape-s'), tapeT: q(host, '.tape-t') });
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, host = this.host, { ch, hs, cq, c2 } = P;
      camSet(this, t, [[0, 840, 540, 1.35]], [[0, 810, 585, 1.2]]);   // 9:16: wide enough for the queue (left) and the chef at the pass (right) without cutting anyone
      put(this.bn, V ? 810 : 1250, V ? 215 : 300, 1, -1, t, 0.1); this.bn.style.opacity = 1;
      put(this.pos, 900, COUNTER_TOP + 10, 1, 0, 99, 0); this.pos.style.opacity = 1;
      // chef at the pass (right of the screen): slides the plate toward the head of shop once the kitchen is ready
      ch.place(V ? 1150 : 1190, FLOOR, { flip: -1, bob: bob(t, 0) });
      const slide = seg(t, C.ready + 0.2, C.ready + 1.1);
      ch.look(-0.8, 0.2); ch.face('flat', 0, 0);
      const plx = lerp(V ? 1090 : 1130, 1020, slide);
      hand(ch, 1, plx + 70, COUNTER_TOP - 6, 1); ch.rest(0);
      put(this.pl, plx, COUNTER_TOP - 10, 1, 0, 99, 0); setOp(this.pl, seg(t, C.ready, C.ready + 0.25));
      // head of shop: finger over the screen, eyes on the kitchen, taps once the plate is out
      hs.place(800, FLOOR, { flip: 1, bob: bob(t, 1) });
      const tapT = Math.max(C.tap, C.ready + 1.2), down = seg(t, tapT - 0.15, tapT) * (1 - seg(t, tapT + 0.1, tapT + 0.3));
      hand(hs, 1, 872, 520 + 50 * down, 1); hs.rest(0); hs.look(t < tapT ? 0.9 : 0.3, t < tapT ? -0.1 : 0.6); hs.face(t < tapT ? 'flat' : 'smile', 0, 0);
      // screen: nothing counts until the tap, then the bar runs
      const run = seg(t, tapT, tapT + 4);
      q(host, '.pos-t').textContent = t < tapT ? '–' : '8';
      q(host, '.pos-bar').setAttribute('width', (140 * run).toFixed(1));
      const pr = q(host, '.pos-rg'); pr.setAttribute('opacity', (t > C.nice - 0.1 && t < C.nice + 1.2 ? 0.9 * Math.abs(Math.sin((t - C.nice) * 5)) : 0).toFixed(2));
      // the customers in the queue stand and wait, facing the counter
      cq.place(600, FLOOR, { flip: 1, bob: bob(t, 2) }); c2.place(430, FLOOR, { flip: 1, bob: bob(t, 3) });   // 170 apart (was 120: shoulders touched)
      cq.rest(0); cq.rest(1); c2.rest(0); c2.rest(1); cq.look(0.8, 0.2); c2.look(0.8, 0.2); cq.face(t < tapT ? 'worry' : 'flat', t < tapT ? 1 : 0, 0); c2.face('flat', 0, 0);
      // the strip above their heads: dashed from the queue to the tap (outside the measure), solid after the tap
      const sx = 600, x1 = 900, d = seg(t, C.stand - 0.2, C.stand + 1.2), s2 = seg(t, C.nice - 0.2, C.nice + 0.8), ty = 395;
      this.tapeD.setAttribute('d', 'M' + sx + ' ' + ty + ' H' + (sx + (x1 - sx) * d).toFixed(1));
      this.tapeS.setAttribute('d', 'M' + x1 + ' ' + ty + ' H' + (x1 + 330 * s2).toFixed(1));
      this.tapeT.setAttribute('x', ((sx + x1) / 2).toFixed(1)); this.tapeT.setAttribute('y', ty - 24); this.tapeT.style.opacity = seg(t, C.out - 0.3, C.out + 0.1).toFixed(2);
      this.dots.setAttribute('opacity', seg(t, C.stand - 0.3, C.stand).toFixed(2));
      q(host, '.pt').style.opacity = 0;
    },
  };

  // =========================================================================================== law: a slower tap makes the number shorter, the guest and the plate stay at the same time
  CF.scenes.law = {
    init(host, api) {
      const T = HEARD(api, 'law'), W = api.W, H = api.H;
      this.C = { slow: T('ถ้ากดช้าลงอีกนาที', 'กดช้าลง'), ask: T('ลูกค้าได้กินเร็วขึ้นไหม', 'ได้กินเร็วขึ้น'), name: T('กู๊ดฮาร์ตส์ ลอว์', 'กู๊ดฮาร์ตส์'), warn: T('เตือนว่า'), goal: T('กลายเป็นเป้า', 'เป้า'), pretty: T('ทำให้สวย', 'สวย'), stop: T('เลิกบอก') };
      const body = R.shopBG(0) + '<g class="pos0">' + posProp('pos') + '</g><g class="tb0">' + tableProp('tb', 230) + '</g><g class="pl0">' + plateProp('pl') + '</g>' + '<g class="k15">' + clockSign('k15c', '12:15') + '</g>' +
        people(['hs', 'ch', 'cu', 'wt']) + chip('ch1', '+1', 'นาที', '#FFE680') + '<g class="tgt"><circle r="46" fill="#fff" stroke="#E5402F" stroke-width="8"/><circle r="28" fill="none" stroke="#E5402F" stroke-width="8"/><circle r="9" fill="#E5402F"/></g>' +
        '<g class="spk"><path d="M0 -36 L8 -10 L34 -4 L12 12 L18 38 L0 24 L-18 38 L-12 12 L-34 -4 L-8 -10 Z" fill="#FFC21A" stroke="' + INK + '" stroke-width="4"/></g><g class="qq"><text text-anchor="middle" font-size="90" font-weight="700" fill="#E5402F">?</text></g>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + '<p class="sticker law-n" style="font-size:' + (H > W ? 44 : 54) + 'px;opacity:0">Goodhart’s Law</p>');
      this.svg = q(host, 'svg.w'); this.P = mkP(host, ['hs', 'ch', 'cu', 'wt']);
      Object.assign(this, { host, pos: q(host, '.pos'), tb: q(host, '.tb'), pl: q(host, '.pl'), k15: q(host, '.k15'), ch1: q(host, '.ch1'), tgt: q(host, '.tgt'), spk: q(host, '.spk'), qq: q(host, '.qq'), nm: q(host, '.law-n') });
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, host = this.host, { hs, ch, cu, wt } = P;
      const toT = C.ask - 0.2;
      camSet(this, t, [[0, 860, 540, 1.3], [toT, 860, 540, 1.3], [toT + 1.0, 1830, 540, 1.3], [C.name - 0.8, 1830, 540, 1.3], [C.name, 1280, 540, 1.15]], [[0, 910, 585, 1.7], [toT, 910, 585, 1.7], [toT + 1.0, 1790, 585, 1.7], [C.name - 0.8, 1790, 585, 1.7], [C.name, 915, 585, 1.7]]);
      put(this.pos, 880, COUNTER_TOP + 10, 1, 0, 99, 0); this.pos.style.opacity = 1; put(this.tb, 1830, FLOOR, 1, 0, 99, 0); this.tb.style.opacity = 1; put(this.k15, 1830, 470, 1, 0, 99, 0); this.k15.style.opacity = 1;
      put(this.pl, 1810, 696, 1, 0, 99, 0); this.pl.style.opacity = 1;
      // head of shop holds her finger back over the screen for one more minute
      hs.place(790, FLOOR, { flip: 1, bob: bob(t, 0) });
      const wait = seg(t, C.slow, C.ask), tap = seg(t, C.ask - 0.2, C.ask);
      hand(hs, 1, 872 + Math.sin(t * 9) * 4 * wait, 520 - 30 * wait + 70 * tap, 1); hs.rest(0); hs.look(0.9, 0.5); hs.face(t < C.ask ? 'flat' : 'open', 0, 0);
      put(this.ch1, 790, 380, 1, -3, t, C.slow - 0.2); setOp(this.ch1, +this.ch1.style.opacity * (1 - seg(t, C.ask + 0.3, C.ask + 0.7)));
      // the screen number gets shorter, the clock at the table stays at 12:15 and the guest stays put
      const short = seg(t, C.ask - 0.1, C.ask + 0.8);
      q(host, '.pos-t').textContent = short > 0.5 ? '7' : '8'; q(host, '.pos-bar').setAttribute('width', (140 * (1 - 0.12 * short)).toFixed(1));
      ch.place(520, FLOOR, { flip: 1, bob: bob(t, 1) }); ch.rest(0); ch.rest(1); ch.look(0.7, 0.1); ch.face('flat', 0, 0);
      cu.place(1960, FLOOR, { flip: -1, bob: bob(t, 2) }); cu.rest(0); hand(cu, 1, 1960 - 82, 640, 1); cu.look(-0.5, 0.4); cu.face('worry', 1, 3);
      wt.place(1700, FLOOR, { flip: 1, bob: bob(t, 3) }); wt.rest(0); wt.rest(1); wt.look(0.4, 0.1); wt.face('flat', 0, 0);
      // name, then the target and the shine on the number, then the number goes pale and unsure
      this.nm.style.opacity = seg(t, C.name - 0.3, C.name + 0.1).toFixed(2); this.nm.style.transform = 'translate(' + (V ? 80 : 110) + 'px,' + (V ? 300 : 150) + 'px) rotate(-2deg)';
      put(this.tgt, 1010, 400, 1, 0, t, C.goal - 0.2); put(this.spk, 760, 420, 1, 8, t, C.pretty - 0.2);
      const fade = seg(t, C.stop, C.stop + 0.6); this.pos.style.opacity = (1 - 0.55 * fade).toFixed(2); put(this.qq, 880, 400, 1, 0, t, C.stop - 0.1);
      setOp(this.tgt, +this.tgt.style.opacity * (1 - fade)); setOp(this.spk, +this.spk.style.opacity * (1 - fade));
    },
  };

  // =========================================================================================== pair: one notebook keeps the two stretches together
  CF.scenes.pair = {
    init(host, api) {
      const T = HEARD(api, 'pair'), W = api.W, H = api.H;
      this.C = { keep: T('ร้านเก็บเวลาบนจอ'), kitchen: T('ดูงานครัว'), both: T('เวลาเข้าคิวจนได้อาหาร', 'เข้าคิวจนได้อาหาร'), pair: T('คู่กัน'), seven: T('เจ็ดนาทีก่อนรับ', 'เจ็ดนาที'), eight: T('แปดนาทีหลังรับ', 'แปดนาที'), fifteen: T('ยังเป็นสิบห้า', 'สิบห้า'), moved: T('ถ้าเลขลด'), same: T('คนรอเท่าเดิม'), find: T('ต้องตามเวลาที่หายไป', 'ตามเวลา') };
      const nb = '<g class="nb"><rect x="-300" y="-190" width="600" height="400" rx="22" fill="#FFFDF6" stroke="' + INK + '" stroke-width="7"/><path d="M0 -190 V210" stroke="#D9D2C4" stroke-width="4"/>' +
        '<text x="-270" y="-135" font-size="34" font-weight="700" fill="#5A6270">เข้าคิว</text><text x="150" y="-135" font-size="34" font-weight="700" fill="#5A6270">ได้อาหาร</text>' +
        '<g transform="translate(-270 -60)"><rect class="nb-b1" x="0" y="-34" width="0" height="68" rx="10" fill="#F7C6BD" stroke="' + INK + '" stroke-width="5"/><text class="nb-t1" y="16" font-size="46" font-weight="700" fill="' + INK + '" opacity="0">7</text>' +
        '<rect class="nb-b2" x="0" y="-34" width="0" height="68" rx="10" fill="#BFE5CC" stroke="' + INK + '" stroke-width="5"/><text class="nb-t2" y="16" font-size="46" font-weight="700" fill="' + INK + '" opacity="0">8</text></g>' +
        '<g transform="translate(-270 40)"><path class="nb-br" d="M0 0 H0" stroke="#E5402F" stroke-width="9" stroke-linecap="round" fill="none"/><text class="nb-t3" x="270" y="66" text-anchor="middle" font-size="64" font-weight="700" fill="#E5402F" opacity="0">15</text></g>' +
        '<text class="nb-q" x="0" y="190" text-anchor="middle" font-size="60" font-weight="700" fill="#E5402F" opacity="0">?</text>' +
        '<g class="nb-if" opacity="0"><rect x="-280" y="-276" width="560" height="70" rx="16" fill="#FFE680" stroke="' + INK + '" stroke-width="5"/><text x="0" y="-226" text-anchor="middle" font-size="42" font-weight="700" fill="' + INK + '">สมมติ: กดรับช้าลง 1 นาที</text></g></g>';
      const body = R.shopBG(0) + '<g class="pos0">' + posProp('pos') + '</g><g class="nbw">' + nb + '</g>' + people(['hs', 'ch', 'ow']);
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); this.svg = q(host, 'svg.w'); this.P = mkP(host, ['hs', 'ch', 'ow']);
      Object.assign(this, { host, pos: q(host, '.pos'), nbw: q(host, '.nbw') });
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, host = this.host, { hs, ch, ow } = P;
      camSet(this, t, [[0, 930, 500, 1.15], [C.both - 0.4, 930, 500, 1.15]], [[0, 975, 560, 1.5], [C.both - 0.4, 975, 560, 1.5]]);
      const scrX = V ? 760 : 640;   // 9:16: the screen moves into frame so its number can be read when it changes
      put(this.pos, scrX, COUNTER_TOP + 10, 1, 0, 99, 0); this.pos.style.opacity = 1;
      // the notebook hangs on the wall above the counter, behind the people
      const sc = V ? 0.8 : 0.85, nbx = V ? 1020 : 1190, nby = V ? 300 : 290;
      put(this.nbw, nbx, nby, sc, -1, t, C.both - 0.6);
      // chef reads the screen: the kitchen keeps looking at it
      // 9:16: chef stays out of frame (no sliver at the edge)
      ch.place(V ? 420 : 520, FLOOR, { flip: 1, bob: bob(t, 0) }); ch.rest(1); if (V) ch.rest(0); else hand(ch, 0, 600, 560, 1); ch.look(0.9, -0.2); ch.face('flat', 0, 0);
      // the stretches grow as they are spoken, then the bracket, then seconds move between them (the total stays 15)
      const g7 = seg(t, C.seven - 0.4, C.seven + 0.9), g8 = seg(t, C.eight - 0.4, C.eight + 0.9), br = seg(t, C.fifteen - 0.5, C.fifteen + 0.6), mv = seg(t, C.moved + 0.3, C.same + 0.4) * (1 - seg(t, C.find, C.find + 0.5));
      const ifOn = seg(t, C.moved - 0.4, C.moved - 0.1) * (1 - seg(t, C.find + 0.15, C.find + 0.35));
      const u = 34, w7 = 7 * u * g7, w8 = 8 * u * g8, shift = u * mv;
      const b1 = q(host, '.nb-b1'), b2 = q(host, '.nb-b2');
      b1.setAttribute('width', (w7 + shift * g7).toFixed(1)); b2.setAttribute('x', (w7 + shift).toFixed(1)); b2.setAttribute('width', Math.max(0, w8 - shift * g8).toFixed(1));
      const t1 = q(host, '.nb-t1'), t2 = q(host, '.nb-t2'); t1.setAttribute('x', ((w7 + shift) / 2).toFixed(1)); t2.setAttribute('x', ((w7 + shift) + (w8 - shift) / 2).toFixed(1));
      t1.setAttribute('opacity', g7.toFixed(2)); t2.setAttribute('opacity', g8.toFixed(2)); const swapped = shift > u / 2; t1.textContent = swapped ? '8' : '7'; t2.textContent = swapped ? '7' : '8';
      q(host, '.pos-t').textContent = swapped ? '7' : '8'; q(host, '.pos-rg').setAttribute('opacity', (0.9 * ifOn).toFixed(2));   // the screen shows the after-tap stretch, so it reads 7 while the bar does
      q(host, '.nb-if').setAttribute('opacity', ifOn.toFixed(2));
      q(host, '.nb-br').setAttribute('d', 'M0 0 H' + (15 * u * br).toFixed(1)); q(host, '.nb-t3').setAttribute('x', (15 * u / 2).toFixed(1)); q(host, '.nb-t3').setAttribute('opacity', br.toFixed(2));
      q(host, '.nb-q').setAttribute('opacity', seg(t, C.find + 0.3, C.find + 0.7).toFixed(2));   // after the what-if label has gone
      // lead points up at the stretch being spoken, owner scratches his chin and then points at the question mark
      hs.place(V ? 910 : 930, FLOOR, { flip: 1, bob: bob(t, 1) });
      const bx = (V ? 1020 : 1190) - 300 * sc, tx = t < C.eight - 0.4 ? bx + 3.5 * u * sc : t < C.fifteen - 0.4 ? bx + 11 * u * sc : bx + 7.5 * u * sc;
      hand(hs, 1, Math.max(hs.st.x + 20, Math.min(hs.st.x + 110, tx)), 470, 1); hs.rest(0); hs.look(0.5, -0.9); hs.face('smile', 0, 0);
      ow.place(V ? 1150 : 1330, FLOOR, { flip: -1, bob: bob(t, 2) }); ow.rest(0);
      if (t < C.find - 0.4) hand(ow, 1, ow.st.x - 20, 520, 1); else hand(ow, 1, (V ? 1020 : 1190) + 20, 470, 1);
      ow.look(-0.5, -0.8); ow.face(t < C.find ? 'flat' : 'worry', t < C.find ? 0 : 1, 0);
    },
  };

  // =========================================================================================== ask: ten tickets, a guest in a hurry, and the owner listens
  CF.scenes.ask = {
    init(host, api) {
      const T = HEARD(api, 'ask'), W = api.W, H = api.H;
      this.C = { pick: T('สุ่มบัตรสิบใบ', 'สุ่มบัตร'), days: T('จากสองวัน', 'สองวัน'), ask: T('แล้วถามลูกค้าว่า', 'ถามลูกค้า'), time: T('ได้กินทันพักไหม', 'ทันพัก'), some: T('บางคน'), eat: T('แทบไม่มีเวลานั่งกิน', 'นั่งกิน'), read: T('ตัวเลขจึงต้องอ่านพร้อม', 'อ่านพร้อม'), met: T('สิ่งที่ลูกค้าเจอ', 'ลูกค้าเจอ') };
      const stack = (cls, label) => '<g class="' + cls + '"><rect x="-70" y="-14" width="140" height="22" rx="6" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/><rect x="-62" y="-30" width="140" height="22" rx="6" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/><rect x="-72" y="-46" width="140" height="22" rx="6" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/><text y="40" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">' + label + '</text></g>';
      const body = R.shopBG(0) + '<g class="st1">' + stack('s1', 'วันที่ 1') + '</g><g class="st2">' + stack('s2', 'วันที่ 2') + '</g><g class="pl0">' + plateProp('pl') + '</g>' +
        people(['hs', 'ow', 'cu']) + '<g class="tk10">' + ticket('tkp', 'ใบจากจอ', '8', false) + '</g><g class="tks"><g class="tkb">' + ticket('tkb', 'บัตร', '10 ใบ', false) + '</g></g>' +
        '<g class="mdl"><circle r="30" fill="#FFC21A" stroke="' + INK + '" stroke-width="5"/><path d="M-12 26 L-18 58 L0 46 L18 58 L12 26" fill="#E5402F" stroke="' + INK + '" stroke-width="4"/><text y="10" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">1</text></g>' +
        '<g class="clk"><circle r="34" fill="#fff" stroke="' + INK + '" stroke-width="6"/><path d="M0 0 V-22 M0 0 L16 8" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/></g><g class="qq"><text text-anchor="middle" font-size="84" font-weight="700" fill="#E5402F">?</text></g>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); this.svg = q(host, 'svg.w'); this.P = mkP(host, ['hs', 'ow', 'cu']);
      Object.assign(this, { host, st1: q(host, '.st1'), st2: q(host, '.st2'), tkp: q(host, '.tkp'), tkb: q(host, '.tkb'), mdl: q(host, '.mdl'), clk: q(host, '.clk'), qq: q(host, '.qq'), pl: q(host, '.pl') });
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, host = this.host, { hs, ow, cu } = P;
      const toG = C.ask - 0.5;
      camSet(this, t, [[0, 780, 540, 1.3], [toG, 780, 540, 1.3], [toG + 1.0, 1200, 540, 1.3]], [[0, 760, 585, 1.7], [toG, 760, 585, 1.7], [toG + 1.0, 1370, 585, 1.7]]);
      put(this.st1, 520, COUNTER_TOP, 1, 0, 99, 0); this.st1.style.opacity = 1; put(this.st2, 700, COUNTER_TOP, 1, 0, 99, 0); this.st2.style.opacity = 1;
      // lead takes tickets from the two stacks (one is the ticket with the nice number), then walks to a guest in a hurry
      const gather = seg(t, C.pick, C.days + 0.9), walk = seg(t, C.days + 0.7, C.ask + 0.4), atS = t < C.days + 0.6;
      const hx = lerp(610, 1290, walk); hs.place(hx, FLOOR, { flip: 1, bob: walk > 0 && walk < 1 ? 0 : bob(t, 0) }); hs.walk(t * 13, walk > 0 && walk < 1 ? 24 : 0);
      const hh = atS ? hand(hs, 1, hs.st.x + 90, COUNTER_TOP - 30 - 20 * Math.sin(gather * 3.14), 1) : hand(hs, 1, hs.st.x + 85, 590, 1); hs.rest(0); hs.look(atS ? 0.7 : 0.9, atS ? 0.7 : 0.1); hs.face(t > C.ask - 0.2 && t < C.time + 1 ? 'open' : 'smile', 0, 0);
      put(this.tkb, hh[0] + 6, hh[1] - 26, 0.55, -4, t, C.pick - 0.2); put(this.tkp, hh[0] + 6, hh[1] - 78, 0.45, 6, t, C.days - 0.2);
      // guest in a hurry: plate in the near hand, eyes on the wrist
      cu.place(1500, FLOOR, { flip: -1, bob: bob(t, 1) }); const wr = hand(cu, 1, 1500 - 78, 640, 1); const ph = hand(cu, 0, 1500 + 70, 640, 1); cu.look(t > C.time ? -0.4 : -0.6, 0.5); cu.face(t > C.some ? 'worry' : 'flat', t > C.some ? 1 : 0, 2);
      put(this.pl, ph[0] - 6, ph[1] + 4, 0.55, 0, 99, 0); setOp(this.pl, seg(t, C.ask - 0.6, C.ask - 0.3)); put(this.clk, 1500 - 120, 450, 1, 0, t, C.some - 0.2);
      // owner listens beside her: the medal for the number stays in his hand, he turns his head to the guest
      ow.place(1150, FLOOR, { flip: 1, bob: bob(t, 2) }); const oh = hand(ow, 1, 1150 + 70, 640, 1); ow.rest(0);
      put(this.mdl, oh[0] + 6, oh[1] + 4, 0.8, -8, t, C.pick + 0.4); setOp(this.mdl, +this.mdl.style.opacity * (1 - seg(t, C.read, C.read + 0.6)));
      ow.look(t < C.ask - 0.4 ? 0.1 : 0.9, t < C.ask ? 0.4 : 0.1); ow.face('smile', 0, t > C.time ? -4 : 0);
      put(this.qq, 1290 + 30, 380, 1, 0, t, C.read - 0.1); setOp(this.qq, +this.qq.style.opacity * (1 - seg(t, C.met + 0.5, C.met + 1)));
    },
  };

  // =========================================================================================== close: the contest banner comes down, table six's ticket, then follow one order
  CF.scenes.close = {
    init(host, api) {
      const T = HEARD(api, 'close'), W = api.W, H = api.H;
      this.C = { newq: T('คำถามใหม่คือ', 'คำถามใหม่'), eat: T('ได้กินกี่โมง'), where: T('อาหารอยู่ตรงไหนบ้าง', 'อยู่ตรงไหน'), follow: T('ทีมจะเดินตามออร์เดอร์', 'เดินตาม'), make: T('ช่วงทำ'), wait: T('ช่วงรอ'), next: T('ตอนหน้า'), map: T('แผนที่สายธารคุณค่า', 'แผนที่'), nm: T('เข็มทิศ') };
      const body = R.shopBG(0) + '<g class="pos0">' + posProp('pos') + '</g><g class="tb0">' + tableProp('tb', 230) + '</g><g class="pass"><rect x="980" y="-6" width="150" height="14" rx="5" fill="#8E99A8" stroke="' + INK + '" stroke-width="4"/></g>' +
        '<g class="bn"><rect x="-220" y="-56" width="440" height="112" rx="16" fill="#FFE680" stroke="' + INK + '" stroke-width="6"/><text text-anchor="middle" y="16" font-size="54" font-weight="700" fill="#E5402F">🏆 แข่งเวลาบนจอ</text></g>' +
        '<g class="seg1"><path class="seg1-p" d="M0 0" stroke="#2B7A4B" stroke-width="12" stroke-linecap="round" fill="none"/></g><g class="seg2"><path class="seg2-p" d="M0 0" stroke="#E5902F" stroke-width="12" stroke-linecap="round" stroke-dasharray="2 16" fill="none"/></g>' +
        '<g class="cm"><rect x="-44" y="-26" width="88" height="52" rx="12" fill="#BFE5CC" stroke="' + INK + '" stroke-width="5"/><text y="12" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">ทำ</text></g><g class="cw"><rect x="-44" y="-26" width="88" height="52" rx="12" fill="#FBE6E1" stroke="' + INK + '" stroke-width="5"/><text y="12" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">รอ</text></g>' +
        people(['ch', 'wt', 'ow', 'hs']) + '<g class="t6"><g class="t6f"><rect x="-110" y="-60" width="220" height="120" rx="12" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/><text text-anchor="middle" y="-16" font-size="30" font-weight="700" fill="#5A6270">โต๊ะ 6</text><text text-anchor="middle" y="34" font-size="27" font-weight="700" fill="#E5402F">12:00 → 12:15</text></g><g class="t6b"><rect x="-110" y="-60" width="220" height="120" rx="12" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/><path d="M-70 -26 H70 M-70 0 H70 M-70 26 H30" stroke="#D9D2C4" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 10"/><text class="t6b-q" text-anchor="middle" y="18" font-size="78" font-weight="700" fill="#B9AFA2" opacity="0">?</text></g></g>' +
        '<g class="ord"><rect x="-44" y="-30" width="88" height="60" rx="10" fill="#FFE680" stroke="' + INK + '" stroke-width="5"/><text y="12" text-anchor="middle" font-size="30" font-weight="700" fill="#E5402F">1</text></g>';
      const next = '<div class="nx" style="position:absolute;left:0;top:0;width:' + (H > W ? 860 : 800) + 'px;padding:26px 36px 32px;background:var(--accent);color:var(--ink);border-radius:20px;border:7px solid var(--ink);box-shadow:12px 14px 0 rgba(0,0,0,.25);transform-origin:50% 50%;opacity:0">' +
        '<p style="font-weight:700;font-size:' + (H > W ? 38 : 34) + 'px;color:var(--main)">ตอนหน้า</p><p style="font-weight:700;font-size:' + (H > W ? 50 : 48) + 'px;line-height:1.05;white-space:nowrap">Value Stream Mapping ▶</p><p style="font-weight:700;font-size:' + (H > W ? 34 : 30) + 'px;line-height:1.35">สิบห้านาที อาหารรอตรงไหน?</p></div>';
      const site = '<p class="cl-name" style="position:absolute;left:0;top:0;font-weight:700;font-size:' + (H > W ? 80 : 76) + 'px;background:var(--ink);color:#fff;padding:10px 40px 22px;border-radius:22px;box-shadow:12px 12px 0 var(--main);white-space:nowrap;transform-origin:0 50%;opacity:0">เข็มทิศกรอบความคิด</p>' +
        '<p class="t mute cl-url" style="font-size:' + (H > W ? 32 : 30) + 'px;opacity:0">ppongsakorn.github.io/management-framework</p><p class="t mute cl-org" style="font-size:26px;font-weight:600;opacity:0">แนวคิดจาก: Charles Goodhart, Donald Campbell</p><p class="t mute cl-ai" style="font-size:24px;font-weight:600;opacity:0">คลิปนี้ทำด้วยเครื่องมือ AI</p>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + '<div class="endc" data-lint="skip" style="position:absolute;inset:0;background:rgba(243,238,228,.95);opacity:0"></div>' + next + site);
      this.svg = q(host, 'svg.w'); this.P = mkP(host, ['ch', 'wt', 'ow', 'hs']);
      Object.assign(this, { host, bn: q(host, '.bn'), pos: q(host, '.pos'), tb: q(host, '.tb'), t6: q(host, '.t6'), ord: q(host, '.ord'), cm: q(host, '.cm'), cw: q(host, '.cw'), endc: q(host, '.endc'), nx: q(host, '.nx'), name: q(host, '.cl-name'), url: q(host, '.cl-url'), org: q(host, '.cl-org'), ai: q(host, '.cl-ai') });
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, host = this.host, { ow, ch, wt, hs } = P;
      const fol = C.follow - 0.3, run = seg(t, fol + 0.4, C.next - 0.3), hx = lerp(480, 1560, run);
      // camera: owner and the banner, then it leaves with the lead as she walks one order through the shop
      camSet(this, t, [[0, 880, 520, 1.3], [fol - 0.2, 880, 520, 1.3], [fol + 0.8, 600, 520, 1.3], [C.next - 0.3, 1340, 520, 1.3]], [[0, 850, 585, 1.7], [fol - 0.2, 850, 585, 1.7], [fol + 0.8, 640, 585, 1.7], [C.next - 0.3, 1330, 585, 1.7]]);
      put(this.pos, 880, COUNTER_TOP + 10, 1, 0, 99, 0); this.pos.style.opacity = 1; put(this.tb, 1700, FLOOR, 1, 0, 99, 0); this.tb.style.opacity = 1;
      // owner lifts the contest banner off the wall and leans it against the counter, then holds table six's ticket up and turns it over
      const lift = seg(t, C.newq - 0.2, C.newq + 1.0), rel = seg(t, C.newq + 1.0, C.newq + 1.5), show = seg(t, C.eat - 0.5, C.eat + 0.2), flip = seg(t, C.where - 0.4, C.where + 0.4);
      const owx = lerp(780, 1500, seg(t, C.where + 0.9, C.follow + 0.3)), owm = owx > 781 && owx < 1499; ow.place(owx, FLOOR, { flip: owx > 790 ? -1 : 1, bob: owm ? 0 : bob(t, 0) }); ow.walk(t * 13, owm ? 22 : 0);
      const hxy = t < C.newq + 1.0 ? [lerp(730, 700, lift) + 40, lerp(450, 650, lift)] : null;
      const hh = t < C.newq + 1.2 ? hand(ow, 1, hxy ? hxy[0] : 740, hxy ? hxy[1] : 650, 1) : hand(ow, 1, ow.st.x + 78, 560 - 10 * flip, 1); ow.rest(0);
      const bx = t < C.newq + 1.2 ? [hh[0] + 170, hh[1] - 56] : [520, 765], brot = t < C.newq + 1.2 ? lerp(-1, 3, lift) : 9;
      put(this.bn, bx[0], bx[1], 1, brot, 99, 0); this.bn.style.opacity = 1;
      const fx = flip > 0 && flip < 1 ? Math.abs(Math.cos(flip * 3.14)) : 1, tk = [hh[0] + 30, hh[1] - 30], tsc = 0.62 + 0.18 * show;
      this.t6.setAttribute('transform', 'translate(' + tk[0].toFixed(1) + ' ' + tk[1].toFixed(1) + ') scale(' + (tsc * fx).toFixed(3) + ' ' + tsc.toFixed(3) + ')'); setOp(this.t6, show * (t < C.newq + 1.2 ? 0 : 1));
      q(host, '.t6f').style.opacity = flip < 0.5 ? 1 : 0; q(host, '.t6b').style.opacity = flip < 0.5 ? 0 : 1; q(host, '.t6b-q').setAttribute('opacity', seg(t, C.where + 0.2, C.where + 0.7).toFixed(2));
      ow.look(t < C.newq + 1.2 ? 0.3 : 0.9, t < C.newq + 1.2 ? -0.7 : -0.1); ow.face('flat', 0, t > C.where ? -4 : 0);
      // chef at the pass, waiter near table six
      ch.place(V ? 1280 : 1190, FLOOR, { flip: -1, bob: bob(t, 1) }); ch.rest(0); ch.rest(1); ch.look(-0.8, 0.1); ch.face('flat', 0, 0);
      wt.place(1700, FLOOR, { flip: -1, bob: bob(t, 2) }); wt.rest(0); wt.rest(1); wt.look(-0.8, 0.1); wt.face('flat', 0, 0);
      // the lead walks with one order (ticket in her hand): queue, screen, the pass where it is made, the wait at the pass, the table
      const moving = run > 0 && run < 1; hs.place(hx, FLOOR + 22, { flip: 1, s: 1.04, bob: moving ? 0 : bob(t, 3) }); hs.walk(t * 13, moving ? 24 : 0); hs.show(seg(t, fol - 0.1, fol + 0.2));
      const oh = hand(hs, 1, hx + 80, 600, 1); hs.rest(0); hs.look(0.9, 0.1); hs.face('smile', 0, 0);
      put(this.ord, oh[0] + 6, oh[1] - 26, 0.7, -4, 99, 0); setOp(this.ord, seg(t, fol, fol + 0.3) * (1 - seg(t, C.next - 0.4, C.next - 0.1)));
      // two coloured stretches under her path: made (green) and waiting (orange)
      const s1 = seg(t, C.make - 0.3, C.make + 1.0), s2 = seg(t, C.wait - 0.3, C.wait + 1.0);
      q(host, '.seg1-p').setAttribute('d', 'M900 796 H' + (900 + 250 * s1).toFixed(1)); q(host, '.seg2-p').setAttribute('d', 'M1150 796 H' + (1150 + 330 * s2).toFixed(1));
      put(this.cm, 1025, 740, 1, 0, t, C.make - 0.2); put(this.cw, 1315, 740, 1, 0, t, C.wait - 0.2);
      // end card
      const ec = seg(t, C.next - 0.4, C.next); this.endc.style.opacity = ec.toFixed(2);
      const P2 = V ? { nx: [60, 560], name: [80, 1010], url: [80, 1200], org: [80, 1250], ai: [80, 1300] } : { nx: [1010, 250], name: [110, 600], url: [110, 790], org: [110, 850], ai: [110, 910] };
      CF.pop(this.nx, t, C.next - 0.1, undefined, atp(P2.nx[0], P2.nx[1]), -2); CF.pop(this.name, t, C.nm, undefined, atp(P2.name[0], P2.name[1]), -2);
      CF.pop(this.url, t, C.nm + 0.4, undefined, atp(P2.url[0], P2.url[1])); CF.pop(this.org, t, C.nm + 0.6, undefined, atp(P2.org[0], P2.org[1])); CF.pop(this.ai, t, C.nm + 0.8, undefined, atp(P2.ai[0], P2.ai[1]));
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { NOW = t; for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
