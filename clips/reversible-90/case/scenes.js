/* Reversible vs Irreversible, episode 19 of the restaurant series: 90-second remake on ContentWriter's batch-D script (word for word).
   People with arms that reach, eyes that look and props that follow the hands (rig.js, the same drawing kit as the illustrated EP27), in the shop.
   Story facts only from the brief: the next meal's queue collides again but the place is unknown (stove, till, pick-up point); a trial split of pickup rounds
   can be stopped and the old way resumed while the accepted appointments are kept; a wrongly bought stove still leaves moving and fitting costs in the book;
   options sorted by how hard they are to undo; two pickup rounds for volunteers over two lunches with the old target (average 10 minutes from joining
   the queue to getting the food) and a stop rule; and the order screen's clock that has not started while the customer already stands in line.
   No menu, no price, no refund figure. Every cue below is a spoken word (the words come from the script itself, so they match exactly). */
(() => {
  const CF = window.CF, K = CF.K, { seg } = K, R = window.RIG, INK = '#1D2430', at = R.at, kf = R.kf, put = CF.put;
  const HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : 0.5; };
  };
  const q = (h, c) => h.querySelector(c);
  const atp = (x, y) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
  const FLOOR = 820, TOPY = 622;                                    // floor line and counter top of the shop backdrop
  const lerp = (a, b, p) => a + (b - a) * p, clamp = K.clamp01, eio = K.eio;
  const bob = (t, k) => Math.sin(t * 2.1 + (k || 0)) * 2.5;
  const pulse = (t, a, b) => seg(t, a, a + 0.35) * (1 - seg(t, b - 0.35, b));
  const setOp = (el, v) => { el.style.opacity = clamp(v).toFixed(2); };
  // central character reference (Shared/Character-Reference-v1, cast-all.json) via cast-central.js; local ids map to central ids
  const CC = window.CENTRAL_CAST;
  const cast = { owner: CC.owner, lead: CC.lead, chef: CC.chef, buyer: CC.buyer, recv: CC.customer_a, guest: CC.customer_c };

  const P = (k, id) => R.personSVG(k, cast[id]);
  const svgOpen = (W, H, body) => '<svg class="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:hidden">' + body + '</svg>';
  const sec = (self, W, H, body) => { self.W = W; self.H = H; self.V = H > W; return svgOpen(W, H, body); };
  const finish = (host, self) => { self.svg = q(host, 'svg.w'); };
  const camSet = (self, t, desk, mob) => { const c = kf(t, self.V ? mob : desk); R.camSet(self.svg, self.V, self.W, self.H, c[0], c[1], c[2]); };
  // a hand of person p (arm i) to a world point
  const hand = (p, i, wx, wy, bend) => { const l = p.toL(wx, wy); return p.reach(i, l[0], l[1], bend === undefined ? (i ? 1 : -1) : bend); };
  // a hand to a point given in the person's own coordinates
  const handL = (p, i, lx, ly, bend) => p.reach(i, lx, ly, bend === undefined ? (i ? 1 : -1) : bend);
  const show = (el, x, y, s, r) => put(el, x, y, s || 1, r || 0, 99, 0);

  // ---------------------------------------------------------------- props
  const card = (cls, w, h, fill, label, sub) => '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + INK + '" stroke-width="5"/>' +
    '<text y="' + (sub ? -h * 0.02 : h * 0.14) + '" text-anchor="middle" font-size="' + h * 0.34 + '" font-weight="700" fill="' + INK + '">' + label + '</text>' +
    (sub ? '<text y="' + h * 0.3 + '" text-anchor="middle" font-size="' + h * 0.19 + '" font-weight="600" fill="#5A6270">' + sub + '</text>' : '') + '</g>';
  const qm = (cls) => '<g class="' + cls + '"><circle r="24" fill="#E5402F" stroke="' + INK + '" stroke-width="5"/><text y="12" text-anchor="middle" font-size="36" font-weight="700" fill="#fff">?</text></g>';
  const bang = (cls) => '<g class="' + cls + '"><circle r="24" fill="#FFC21A" stroke="' + INK + '" stroke-width="5"/><text y="12" text-anchor="middle" font-size="36" font-weight="700" fill="' + INK + '">!</text></g>';
  const panel = (cls, w, h, inner) => '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="16" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/>' + inner + '</g>';
  const stoveIcon = (cx, cy, s) => '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')"><rect x="-48" y="-4" width="96" height="48" rx="8" fill="#8E99A8" stroke="' + INK + '" stroke-width="5"/>' +
    '<ellipse cx="-22" cy="-4" rx="20" ry="7" fill="#2B3240"/><ellipse cx="22" cy="-4" rx="20" ry="7" fill="#2B3240"/><path d="M-22 -10 Q-34 -34 -22 -52 Q-10 -34 -22 -10 Z" fill="#FF9F1C" stroke="' + INK + '" stroke-width="3"/>' +
    '<circle cx="-24" cy="26" r="6" fill="#E6EBF0"/><circle cx="24" cy="26" r="6" fill="#E6EBF0"/></g>';
  const tillIcon = (cx, cy, s) => '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')"><rect x="-46" y="-2" width="92" height="46" rx="8" fill="#7B8696" stroke="' + INK + '" stroke-width="5"/>' +
    '<rect x="-34" y="-46" width="68" height="40" rx="6" fill="#BFE5CC" stroke="' + INK + '" stroke-width="4"/><path d="M-22 -26 H22" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
    '<rect x="-34" y="10" width="68" height="8" rx="3" fill="#E6EBF0"/><rect x="-34" y="26" width="30" height="8" rx="3" fill="#E6EBF0"/></g>';
  const pickIcon = (cx, cy, s) => '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')"><rect x="-50" y="14" width="100" height="10" rx="3" fill="#B98B5E" stroke="' + INK + '" stroke-width="4"/>' +
    '<g transform="translate(-20 14)"><path d="M-16 0 L-12 -40 H12 L16 0 Z" fill="#FFC21A" stroke="' + INK + '" stroke-width="4"/><path d="M-8 -40 Q-8 -54 0 -54 Q8 -54 8 -40" fill="none" stroke="' + INK + '" stroke-width="4"/></g>' +
    '<g transform="translate(22 14)"><path d="M-14 0 L-10 -32 H10 L14 0 Z" fill="#7FD1AE" stroke="' + INK + '" stroke-width="4"/><path d="M-6 -32 Q-6 -44 0 -44 Q6 -44 6 -32" fill="none" stroke="' + INK + '" stroke-width="4"/></g></g>';
  const ledger = (cls, rows) => '<g class="' + cls + '"><rect x="-120" y="-150" width="240" height="150" rx="10" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><rect x="-6" y="-150" width="12" height="150" fill="#E6D9C2"/>' + rows + '</g>';
  const board = (cls, w, h, hdr) => '<g class="' + cls + '"><rect x="' + (-w / 2 + 20) + '" y="-14" width="14" height="14" fill="#B98B5E"/><rect x="' + (w / 2 - 34) + '" y="-14" width="14" height="14" fill="#B98B5E"/>' +
    '<rect x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + (h - 12) + '" rx="12" fill="#E6D9C2" stroke="' + INK + '" stroke-width="6"/>' + hdr + '</g>';
  const clock = (cls, r) => '<g class="' + cls + '"><circle r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="7"/>' + [0, 1, 2, 3].map((k) => '<rect x="-3" y="' + (-r + 8) + '" width="6" height="12" rx="3" fill="' + INK + '" transform="rotate(' + k * 90 + ')"/>').join('') +
    '<line class="' + cls + '-h" x1="0" y1="0" x2="0" y2="' + (-r + 20) + '" stroke="#E5402F" stroke-width="7" stroke-linecap="round"/><circle r="6" fill="' + INK + '"/></g>';
  const clockHand = (host, cls, deg) => q(host, '.' + cls + '-h').setAttribute('transform', 'rotate(' + deg.toFixed(1) + ')');
  const siteBlock = (V) => '<p class="t red ec-h" style="font-size:' + (V ? 70 : 100) + 'px;line-height:1.05">Reversible<br>vs Irreversible</p>' +
    '<p class="cl-name" style="position:absolute;left:0;top:0;font-weight:700;font-size:' + (V ? 80 : 76) + 'px;background:var(--ink);color:#fff;padding:10px 40px 22px;border-radius:22px;box-shadow:12px 12px 0 var(--main);white-space:nowrap;transform-origin:0 50%">เข็มทิศกรอบความคิด</p>' +
    '<p class="t mute cl-url" style="font-size:' + (V ? 32 : 30) + 'px">ppongsakorn.github.io/management-framework</p>' +
    '<p class="t mute cl-org" style="font-size:' + (V ? 24 : 26) + 'px;font-weight:600">แนวคิดจาก: Decision Making · Jeff Bezos (Type 1 / Type 2)</p><p class="t mute cl-ai" style="font-size:24px;font-weight:600">คลิปนี้ทำด้วยเครื่องมือ AI</p>';
  const tag = (cls, text, fill) => '<g class="' + cls + '"><rect x="-96" y="-26" width="192" height="52" rx="26" fill="' + fill + '" stroke="' + INK + '" stroke-width="5"/><text y="9" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">' + text + '</text></g>';
  const mk = (self, host, ids) => { const o = {}; ids.forEach((k) => { o[k] = new R.Person(host, k); }); Object.assign(self, o); };

  // =========================================================================================== hook: two cards in two hands, the collision in the book, three places nobody can name
  CF.scenes.hook = {
    init(host, api) {
      const T = HEARD(api, 'hook'), W = api.W, H = api.H;
      this.C = { a: T('ลองแบ่งรอบ'), b: T('พรุ่งนี้เปลี่ยนได้'), c: T('แล้วเตาที่ซื้อไปแล้วล่ะ', 'เตาที่ซื้อไปแล้ว'), d: T('คิวชนกันอีกจริง', 'คิวชนกัน'), e: T('แต่เรายังไม่รู้'), f: T('ติดหน้าเตา'), g: T('จุดจ่ายเงิน'), h: T('จุดส่งของ'), end: T('หรือจุดส่งของ') };
      const rows = '<text x="-104" y="-118" font-size="22" font-weight="700" fill="#5A6270">มื้อถัดไป</text>' +
        '<rect x="-104" y="-100" width="120" height="22" rx="6" fill="#BFD6F2" stroke="' + INK + '" stroke-width="3"/><rect x="-4" y="-100" width="70" height="22" rx="6" fill="#BFD6F2" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="-104" y="-68" width="90" height="22" rx="6" fill="#BFD6F2" stroke="' + INK + '" stroke-width="3"/><rect x="-24" y="-68" width="120" height="22" rx="6" fill="#BFD6F2" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="-104" y="-36" width="150" height="22" rx="6" fill="#BFD6F2" stroke="' + INK + '" stroke-width="3"/><rect x="62" y="-36" width="40" height="22" rx="6" fill="#FFF4E3" stroke="#B9AFA2" stroke-width="3" stroke-dasharray="6 5"/>' +
        '<g class="hit"><path d="M-6 -106 H70 V-62 H-26 V-74" fill="none" stroke="#E5402F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>';
      const body = R.shopBG(0) +
        panel('s0', 150, 150, stoveIcon(0, -4, 1.1)) + panel('s1', 150, 150, tillIcon(0, 0, 1.1)) + panel('s2', 150, 150, pickIcon(0, 10, 1.1)) + qm('q0') + qm('q1') + qm('q2') +
        ledger('nb', rows) + P('ow', 'owner') + P('ld', 'lead') + card('ca', 150, 96, '#BFE5CC', 'แบ่งรอบ') + card('cb', 150, 96, '#FFE680', 'ราคาเตา');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); mk(this, host, ['ow', 'ld']);
      Object.assign(this, { host, g: (c) => q(host, '.' + c) });
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, ld = this.ld, g = this.g;
      camSet(this, t, [[0, 900, 500, 1.3]], [[0, 880, 600, 1.45]]);
      ow.place(V ? 790 : 700, FLOOR, { flip: 1, bob: bob(t, 0) }); ld.place(V ? 1070 : 1110, FLOOR, { flip: -1, bob: bob(t, 1) });
      // owner: the two cards, one in each hand, lifted as they are spoken
      const upA = pulse(t, C.a - 0.1, C.b + 0.9), upB = pulse(t, C.c - 0.15, C.d + 0.5);
      const ha = handL(ow, 0, lerp(-96, -112, upA), lerp(-186, -298, upA), -1), hb = handL(ow, 1, lerp(96, 112, upB), lerp(-186, -298, upB), 1);
      put(g('ca'), ha[0] - 8, ha[1] - 56 - 20 * upA, 1, -4 * (1 - upA) - 3, 99, 0); put(g('cb'), hb[0] + 8, hb[1] - 56 - 20 * upB, 1, 4 * (1 - upB) + 3, 99, 0);
      const gz = t < C.a - 0.2 ? [0.3, 0.5] : upB > 0.2 ? [0.9, 0.1] : upA > 0.2 ? [-0.9, 0.1] : t > C.f - 0.3 ? [(t < C.g - 0.2 ? -0.8 : t < C.h - 0.2 ? 0.2 : 0.9), -0.9] : [0.6, 0.2];
      ow.look(gz[0], gz[1]); ow.face(t > C.c - 0.2 ? 'worry' : 'flat', t > C.c - 0.2 ? 1 : 0, t > C.e ? -3 : 0);
      // lead: points into the book at the collision, then looks where each unknown is
      const tap = pulse(t, C.d - 0.1, C.e + 0.8);
      ld.rest(0, 0); hand(ld, 1, lerp(1060, 975, tap), lerp(690, 560, tap) + Math.sin(t * 9) * 3 * tap, 1);
      const lg = t > C.f - 0.3 ? [(t < C.g - 0.2 ? -0.9 : t < C.h - 0.2 ? 0.1 : 0.9), -0.9] : tap > 0.2 ? [-0.8, 0.8] : [-0.5, 0.2];
      ld.look(lg[0], lg[1]); ld.face(t > C.d - 0.2 ? 'worry' : 'flat', t > C.d ? 1 : 0, 0);
      // the book: the collision is marked when it is said
      put(g('nb'), 905, TOPY - 40, 1.1, 0, 99, 0); setOp(g('hit'), seg(t, C.d - 0.1, C.d + 0.3));
      // three places: each panel with its question mark when named
      [['s0', 'q0', 700, C.f], ['s1', 'q1', 900, C.g], ['s2', 'q2', 1100, C.h]].forEach(([s, qq, x, tt]) => { put(g(s), x, 330, 1, 0, t, tt - 0.25); put(g(qq), x + 60, 262 + Math.sin(t * 5 + x) * 3, 1, 8, t, tt + 0.1); });
    },
  };

  // =========================================================================================== swap: the new round is closed, the accepted appointments stay
  CF.scenes.swap = {
    init(host, api) {
      const T = HEARD(api, 'swap'), W = api.W, H = api.H;
      this.C = { no: T('ถ้าแบ่งรอบแล้วไม่สะดวก', 'แบ่งรอบแล้วไม่สะดวก'), stop: T('ร้านหยุดเปิดรอบใหม่', 'หยุดเปิดรอบใหม่'), back: T('แล้วกลับวิธีเดิมได้', 'กลับวิธีเดิม'), keep: T('แต่นัดที่รับไว้', 'นัดที่รับไว้'), hold: T('ต้องรักษาไว้ก่อน', 'รักษาไว้ก่อน'), rev: T('การย้อนกลับได้'), hurt: T('ไม่ได้แปลว่าไม่มีใครได้รับผลกระทบ', 'ไม่มีใครได้รับผลกระทบ') };
      const hdr = (cls, txt, fill) => '<g class="' + cls + '"><rect x="-110" y="-250" width="220" height="54" rx="12" fill="' + fill + '" stroke="' + INK + '" stroke-width="5"/><text y="-212" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">' + txt + '</text></g>';
      const body = R.shopBG(0) + board('bd', 300, 230, hdr('h1', 'รอบแบ่งใหม่', '#BFE5CC') + hdr('h2', 'วิธีเดิม', '#FFF4E3')) +
        '<g class="crate"><rect x="-44" y="-58" width="88" height="58" rx="8" fill="#C9B38E" stroke="' + INK + '" stroke-width="5"/><text y="-22" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">เก็บไว้</text></g>' +
        card('t0', 84, 100, '#BFE5CC', 'รอบ', 'ใหม่') + card('t1', 84, 100, '#FFF4E3', 'นัด', 'รับแล้ว') + card('t2', 84, 100, '#FFF4E3', 'นัด', 'รับแล้ว') +
        P('ld', 'lead') + P('rc', 'recv') + R.phone('ph', '#E3EEFB') + bang('bg') + '<g class="glow" fill="none" stroke="#2B7A4B" stroke-width="7" stroke-linecap="round"><rect x="-54" y="-62" width="108" height="124" rx="14"/></g><g class="glow2" fill="none" stroke="#2B7A4B" stroke-width="7"><rect x="-54" y="-62" width="108" height="124" rx="14"/></g>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); mk(this, host, ['ld', 'rc']);
      Object.assign(this, { host, g: (c) => q(host, '.' + c) });
    },
    render(t) {
      const C = this.C, V = this.V, ld = this.ld, rc = this.rc, g = this.g;
      camSet(this, t, [[0, 870, 500, 1.25], [C.rev - 0.2, 870, 500, 1.25], [C.rev + 0.8, 990, 540, 1.5]], [[0, 880, 520, 1.5], [C.rev - 0.2, 880, 520, 1.5], [C.rev + 0.8, 870, 540, 1.6]]);   // 9:16: keep the lead (x 640) and the customer (x 1100) both inside
      ld.place(640, FLOOR, { flip: 1, bob: bob(t, 0) }); rc.place(1100, FLOOR, { flip: -1, bob: bob(t, 1) });
      put(g('crate'), 705, TOPY, 1, 0, 99, 0); put(g('bd'), 870, TOPY, 1, 0, 99, 0);
      const flip = seg(t, C.back - 0.2, C.back + 0.4); setOp(g('h1'), 1 - flip); setOp(g('h2'), flip);
      // the receiver on the phone: cannot take a new round
      const worry = seg(t, C.no - 0.3, C.no + 0.2);
      const rp = handL(rc, 0, 62, -250, 1); rc.rest(1, 0); put(g('ph'), rp[0] + 4, rp[1] - 30, 0.9, 8, 99, 0);
      rc.look(-0.9, 0.2); rc.face(t > C.hurt - 0.2 ? 'worry' : t > C.no - 0.3 ? 'worry' : 'flat', t > C.no - 0.3 ? 1 : 0, t > C.no - 0.3 ? 4 : 0);
      put(g('bg'), 1100 + 4, FLOOR - 470 + Math.sin(t * 5) * 3, 1, 6, t, C.hurt - 0.2);
      // the lead: takes the new round card off the board, puts it away, rests a hand on the accepted ones
      const take = seg(t, C.stop - 0.2, C.stop + 0.5), put2 = seg(t, C.stop + 0.5, C.stop + 1.2), rest = seg(t, C.keep - 0.1, C.keep + 0.5);
      const tx = lerp(lerp(800, 800, take), 705, put2), ty = lerp(lerp(510, 470, take), 585, put2);
      const hh = hand(ld, 1, take < 1 || put2 < 1 ? tx + 10 : 880, take < 1 || put2 < 1 ? ty + 40 : 520, 1);
      const handHold = pulse(t, C.keep, C.hold + 1.6);
      if (put2 >= 1 && handHold > 0) hand(ld, 1, 880 + handHold * 0, 540, 1);
      ld.rest(0, 0); ld.look(t < C.stop ? 1 : -0.1, t < C.stop ? 0.1 : 0.4); ld.face(t > C.keep - 0.2 ? 'smile' : 'flat', 0, 0);
      const inCrate = put2 >= 1;
      put(g('t0'), inCrate ? 705 : tx, inCrate ? TOPY - 30 : ty, inCrate ? 0.6 : 1, inCrate ? 6 : -4 * take, 99, 0);
      setOp(g('t0'), t < 0.4 ? seg(t, 0, 0.3) : 1 - 0.0);
      put(g('t1'), 870, 500, 1, 0, 99, 0); put(g('t2'), 940, 500, 1, 0, 99, 0);
      put(g('glow'), 870, 500, 1.02 + 0.03 * Math.sin(t * 6), 0, 99, 0); put(g('glow2'), 940, 500, 1.02 + 0.03 * Math.sin(t * 6), 0, 99, 0);
      setOp(g('glow'), handHold); setOp(g('glow2'), handHold);
    },
  };

  // =========================================================================================== stove: moving it away, the costs stay in the book, a question for the chef
  CF.scenes.stove = {
    init(host, api) {
      const T = HEARD(api, 'stove'), W = api.W, H = api.H;
      this.C = { wrong: T('ถ้าซื้อเตาผิด'), move: T('ต้องย้ายของ'), fit: T('ติดตั้ง'), cost: T('แล้วอาจมีค่าขน', 'อาจมีค่าขน'), inst: T('กับค่าติดตั้ง', 'ค่าติดตั้ง'), paid: T('ที่จ่ายไปแล้ว', 'จ่ายไปแล้ว'), keep: T('เจ้าของยังไม่ตัดเรื่องเตาออก', 'ยังไม่ตัดเรื่องเตา'), ask: T('แค่ขอหลักฐาน'), long: T('ตอนคิวยาว'), full: T('เตาทำงานเต็มจริงไหม', 'เตาทำงานเต็ม'), end: T('เต็มจริงไหม') };
      const rows = '<text x="-104" y="-120" font-size="22" font-weight="700" fill="#5A6270">สมุดค่าใช้จ่าย</text>' +
        '<text x="-104" y="-80" font-size="30" font-weight="700" fill="' + INK + '">ค่าขน</text><g class="p1"><rect x="20" y="-106" width="92" height="34" rx="6" fill="none" stroke="#2B7A4B" stroke-width="5"/><text x="66" y="-80" text-anchor="middle" font-size="24" font-weight="700" fill="#2B7A4B">จ่ายแล้ว</text></g>' +
        '<text x="-104" y="-30" font-size="30" font-weight="700" fill="' + INK + '">ค่าติดตั้ง</text><g class="p2"><rect x="20" y="-56" width="92" height="34" rx="6" fill="none" stroke="#2B7A4B" stroke-width="5"/><text x="66" y="-30" text-anchor="middle" font-size="24" font-weight="700" fill="#2B7A4B">จ่ายแล้ว</text></g>';
      const bigStove = '<g class="stv"><rect x="-130" y="-150" width="260" height="150" rx="12" fill="#8E99A8" stroke="' + INK + '" stroke-width="7"/><rect x="-130" y="-150" width="260" height="30" rx="10" fill="#6C7787" stroke="' + INK + '" stroke-width="7"/>' +
        [-88, -30, 30, 88].map((x) => '<ellipse cx="' + x + '" cy="-150" rx="24" ry="8" fill="#2B3240"/><circle cx="' + x + '" cy="-60" r="11" fill="#E6EBF0" stroke="' + INK + '" stroke-width="4"/>').join('') + '<g class="flm" fill="#FF9F1C" stroke="' + INK + '" stroke-width="3">' + [-88, -30, 30, 88].map((x) => '<path d="M' + x + ' -158 Q' + (x - 14) + ' -186 ' + x + ' -208 Q' + (x + 14) + ' -186 ' + x + ' -158 Z"/>').join('') + '</g>' +
        '<rect x="-110" y="0" width="30" height="16" fill="#3A4258"/><rect x="80" y="0" width="30" height="16" fill="#3A4258"/></g>';
      const body = R.shopBG(0) + '<rect x="1690" y="520" width="26" height="300" fill="#8E99A8" stroke="' + INK + '" stroke-width="5"/><path class="pipe" d="M1690 760 H1640" stroke="' + INK + '" stroke-width="12" fill="none" stroke-linecap="round"/>' +
        '<g class="pad"><rect x="-150" y="-8" width="300" height="12" rx="6" fill="none" stroke="#8A8F99" stroke-width="5" stroke-dasharray="14 10"/></g>' + ledger('nb', rows) + bigStove +
        card('pq', 130, 88, '#FFE680', 'ราคาเตา') + '<g class="clip"><rect x="-44" y="-62" width="88" height="124" rx="10" fill="#E6D9C2" stroke="' + INK + '" stroke-width="5"/>' +
        [-34, 0, 34].map((y) => '<rect x="-30" y="' + (y - 10) + '" width="22" height="20" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="3" stroke-dasharray="5 4"/><rect x="0" y="' + (y - 3) + '" width="30" height="6" rx="3" fill="#B9AFA2"/>').join('') + '</g>' +
        P('ow', 'owner') + P('by', 'buyer') + P('ch', 'chef') + R.phone('x', '#fff').replace('<g class="x">', '<g class="x" opacity="0">') + qm('qs') + '<g class="pen"><path d="M0 0 L-10 -58" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L-2 -12" stroke="#E5402F" stroke-width="9" stroke-linecap="round"/></g>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); mk(this, host, ['ow', 'by', 'ch']);
      Object.assign(this, { host, g: (c) => q(host, '.' + c) });
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, by = this.by, ch = this.ch, g = this.g;
      // 9:16 'asks for evidence' (last key): wide enough for the owner (face, pen, price card), the stove with its '?' and the chef's sheet in one shot
      // 9:16: follow the carry so the chef's hands and the stove stay in frame (stove ends at x 1720, chef at 1935), then pan to the book with the owner and the buyer for the cost lines
      camSet(this, t, [[0, 1330, 500, 1.2]], [[0, 1485, 520, 1.5], [C.move - 0.2, 1485, 520, 1.5], [C.move + 0.7, 1640, 520, 1.5], [C.fit + 0.4, 1640, 520, 1.5], [C.cost + 0.0, 1250, 520, 1.5], [C.ask - 0.3, 1250, 520, 1.5], [C.ask + 0.8, 1520, 600, 1.02]]);
      // the stove is carried away from its pad by the buyer (left end) and the chef (right end)
      const mv = eio(seg(t, C.move - 0.2, C.fit + 0.3)), SX = lerp(1560, 1720, mv), lift = Math.sin(clamp(mv) * Math.PI) * 22;
      put(g('stv'), SX, FLOOR - 20 - lift, 1, 0, 99, 0); put(g('pad'), 1560, FLOOR + 6, 1, 0, 99, 0);
      const walk = mv > 0 && mv < 1;
      by.place(SX - 215, FLOOR, { flip: 1, bob: bob(t, 0) }); ch.place(SX + 215, FLOOR, { flip: -1, bob: bob(t, 1) });
      if (walk) { by.walk(t * 9, 12); ch.walk(t * 9 + 1, 12); } else { by.walk(0, 0); ch.walk(0, 0); }
      const carried = t < C.fit + 0.4;
      if (carried) { hand(by, 1, SX - 130, FLOOR - 80 - lift, 1); hand(by, 0, SX - 130, FLOOR - 70 - lift, -1); hand(ch, 1, SX + 130, FLOOR - 80 - lift, 1); hand(ch, 0, SX + 130, FLOOR - 70 - lift, -1); }
      else { by.rest(0, 0); by.rest(1, 0); ch.rest(0, 0); ch.rest(1, 0); }   // both let go once the stove is down (the chef's clip-sheet hand is set again at 'ask')
      by.look(0.9, 0.3); by.face(carried ? 'flat' : 'smile', 0, 0); ch.look(-0.9, 0.3);
      // the pipe stays where it was, its end left loose
      const loose = seg(t, C.move, C.move + 0.8); g('pipe').setAttribute('d', 'M1690 760 H' + (1640 - 26 * loose) + ' q-24 ' + (30 * loose) + ' -14 ' + (64 * loose));
      // the book: the owner taps the two lines, the stamps stay
      const tapb = pulse(t, C.cost - 0.2, C.paid + 0.5);
      // the book hangs on the wall above the owner's head, so his head, arm and the price card never cover the two 'paid' stamps
      const NBY = TOPY - 165; put(g('nb'), 1030, NBY, 1, 0, 99, 0); setOp(g('p1'), seg(t, C.cost + 0.2, C.cost + 0.5)); setOp(g('p2'), seg(t, C.inst + 0.2, C.inst + 0.5));
      ow.place(V ? 1200 : 1190, FLOOR, { flip: -1, bob: bob(t, 2) });   // 9:16: owner whole in the opening frame (was 42% cut at the left edge 23.6-25.0 s); 30 further from the buyer at the start (shoulders touched at 125 apart)
      const keepP = pulse(t, C.keep - 0.1, C.full + 2);
      if (keepP > 0.01) {
        // owner holds the stove price card and the pen stops short of crossing it out
        // the card is held clear of his head so the whole 'ราคาเตา' label reads
        const hc = handL(ow, 0, -135, lerp(-190, -250, keepP), -1); put(g('pq'), hc[0] - 14, hc[1] - 50, 1, -4, 99, 0);
        const pc = handL(ow, 1, lerp(60, -20, Math.sin(t * 4) * 0.5 + 0.5) * keepP + 60 * (1 - keepP), lerp(-190, -265, keepP), 1);
        put(g('pen'), pc[0], pc[1], 1, 20, 99, 0); setOp(g('pen'), keepP);
      } else {
        g('pen').style.opacity = 0; ow.rest(0, 0);
        const ht = tapb > 0.01 ? hand(ow, 1, 1095, NBY + 34 - 14 * Math.abs(Math.sin(t * 5)), 1) : ow.rest(1, 0); put(g('pq'), 1205, 540, 1, -5, t, 99);
        g('pq').style.opacity = t > C.keep - 0.5 ? 1 : 0;
      }
      if (t < C.keep - 0.5) g('pq').style.opacity = 0;
      ow.look(tapb > 0.1 ? 0.8 : t > C.ask - 0.2 ? 1 : 0.2, tapb > 0.1 ? 0.6 : 0.1); ow.face(t > C.keep - 0.2 ? 'flat' : 'worry', t > C.keep ? 1 : 0, 0);
      // the chef answers with an empty tick sheet and the stove with its question mark
      const cl = pulse(t, C.ask, 99);
      if (t > C.ask - 0.6) { const hp = handL(ch, 1, lerp(60, 100, cl), lerp(-170, -270, cl), 1); put(g('clip'), hp[0] + 6 * -1, hp[1] - 40, 1, -6, 99, 0); } else { put(g('clip'), SX + 215, FLOOR - 300, 1, 0, 99, 0); g('clip').style.opacity = 0; }
      if (t > C.ask - 0.6) g('clip').style.opacity = seg(t, C.ask - 0.6, C.ask - 0.2);
      put(g('qs'), SX, FLOOR - 270 + Math.sin(t * 5) * 4, 1, 6, t, C.full - 0.1);
      const fl = seg(t, C.long - 0.2, C.long + 0.3); g('flm').style.opacity = (0.25 + 0.75 * fl * (0.7 + 0.3 * Math.sin(t * 14))).toFixed(2);
      g('flm').style.display = t > C.wrong ? 'block' : 'none';
    },
  };

  // =========================================================================================== sort: cards on a line from easy to undo to hard to undo
  CF.scenes.sort = {
    init(host, api) {
      const T = HEARD(api, 'sort'), W = api.W, H = api.H;
      this.C = { ask: T('ลองถามว่า'), fast: T('กลับได้เร็วแค่ไหน'), pay: T('ใครต้องจ่ายอะไร'), small: T('เรื่องที่ลองวงเล็กได้', 'ลองวงเล็กได้'), near: T('ให้คนใกล้งานลงมือ', 'คนใกล้งาน'), hard: T('ส่วนเรื่องถอยยาก', 'เรื่องถอยยาก'), ev: T('เก็บหลักฐานเพิ่ม'), sign: T('ก่อนเซ็น') };
      const scale = '<defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stop-color="#7FD1AE"/><stop offset="1" stop-color="#E5402F"/></linearGradient></defs><rect x="-120" y="-92" width="240" height="16" rx="8" fill="url(#sg)" stroke="' + INK + '" stroke-width="4"/>' +
        '<text x="-128" y="-122" font-size="24" font-weight="700" fill="#2B7A4B">กลับง่าย</text><text x="128" y="-122" text-anchor="end" font-size="24" font-weight="700" fill="#E5402F">ถอยยาก</text>';
      const body = R.shopBG(0) + board('bd', 300, 230, '') + '<g class="sc" transform="translate(960 ' + (TOPY - 40) + ')">' + scale + '</g>' +
        '<g class="tray"><rect x="-54" y="-30" width="108" height="30" rx="8" fill="#C9B38E" stroke="' + INK + '" stroke-width="5"/><text y="-8" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">พักไว้</text></g>' +
        '<g class="fld"><rect x="-60" y="-80" width="120" height="160" rx="8" fill="#B8613C" stroke="' + INK + '" stroke-width="5"/><rect x="-46" y="-52" width="92" height="46" rx="6" fill="#F1D9B0"/><text y="-18" text-anchor="middle" font-size="26" font-weight="700" fill="' + INK + '">ใบลงทุน</text></g>' +
        card('ca', 120, 84, '#BFE5CC', 'แบ่งรอบ') + card('cb', 120, 84, '#FFE680', 'ราคาเตา') + P('ld', 'lead') + P('ow', 'owner') + qm('qa') + qm('qb');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); mk(this, host, ['ld', 'ow']);
      Object.assign(this, { host, g: (c) => q(host, '.' + c) });
    },
    render(t) {
      const C = this.C, V = this.V, ld = this.ld, ow = this.ow, g = this.g;
      camSet(this, t, [[0, 990, 500, 1.2]], [[0, 1000, 520, 1.35]]);
      ld.place(720, FLOOR, { flip: 1, bob: bob(t, 0) }); ow.place(1200, FLOOR, { flip: -1, bob: bob(t, 1) });
      put(g('bd'), 960, TOPY, 1, 0, 99, 0); put(g('tray'), 1320, TOPY, 1, 0, 99, 0);
      const sc = seg(t, C.ask - 0.2, C.ask + 0.4); setOp(g('sc'), sc); g('sc').setAttribute('transform', 'translate(960 ' + (TOPY - 40 - 10 * (1 - sc)) + ')');
      // "who pays what": two question marks over the line's ends while the question is asked
      put(g('qa'), 840, 395, 0.8, -6, t, C.fast - 0.1); put(g('qb'), 1080, 395, 0.8, 6, t, C.pay - 0.1); setOp(g('qa'), pulse(t, C.fast - 0.1, C.small - 0.2)); setOp(g('qb'), pulse(t, C.pay - 0.1, C.small - 0.2));
      // lead: puts the small-trial card at the easy end, later picks it up again (the owner hands the trial to her)
      const place1 = seg(t, C.small - 0.2, C.small + 0.7), pick = seg(t, C.near + 0.2, C.near + 1.0);
      const cax = lerp(lerp(790, 860, place1), 790, pick), cay = lerp(lerp(520, TOPY - 76, place1), 470, pick);
      const hlp = place1 < 1 || pick > 0 ? hand(ld, 1, cax - 6, cay + 4, 1) : hand(ld, 1, 840, 600, 1);
      ld.rest(0, 0); ld.look(1, 0.2); ld.face(pick > 0.5 ? 'smile' : 'flat', 0, 0);
      const carry = t < C.small - 0.3 || pick >= 1;
      if (t < C.small - 0.3) { const h0 = handL(ld, 1, 96, -190, 1); put(g('ca'), h0[0] + 10, h0[1] - 48, 1, 4, t, 0.1); setOp(g('ca'), seg(t, 0.1, 0.4)); }
      else if (pick >= 1) { const h1 = handL(ld, 1, 92, -230, 1); put(g('ca'), h1[0] + 8, h1[1] - 50, 1, 4, 99, 0); setOp(g('ca'), 1); }
      else { put(g('ca'), cax, cay, 1, 0, 99, 0); setOp(g('ca'), 1); }
      // owner: points at the card, then puts the stove card at the hard end and sets the big form aside
      const hardP = seg(t, C.hard + 0.2, C.hard + 1.0), form = seg(t, C.ev + 0.1, C.ev + 1.1);
      ow.look(t < C.small ? -0.5 : t < C.hard ? -0.9 : 0.1, 0.3); ow.face(t > C.hard ? 'flat' : 'smile', t > C.hard ? 1 : 0, 0);
      const hold = handL(ow, 1, 96, -196, 1);
      const cbx = lerp(1235, 1060, hardP), cby = lerp(hold[1] - 50, TOPY - 76, hardP);
      if (hardP < 1) { const hs = hardP > 0 ? hand(ow, 1, cbx + 6, cby + 4, 1) : hold; put(g('cb'), hardP > 0 ? cbx : hs[0] - 8, hardP > 0 ? cby : hs[1] - 50, 1, -4, 99, 0); }
      else { hand(ow, 1, 1080, 600, 1); put(g('cb'), 1060, TOPY - 76, 1, 0, 99, 0); }
      setOp(g('cb'), seg(t, 0.2, 0.5));
      // the big investment form: from the other hand into the tray, pen cap stays on
      const fx = lerp(1262, 1320, form), fy = lerp(hold[1] - 50, TOPY - 70, form);
      if (t > C.ev - 0.4) { const hf = handL(ow, 0, lerp(-96, -150, form), lerp(-190, -120, form), -1); put(g('fld'), form > 0 ? fx : hf[0] - 24, form > 0 ? fy : hf[1] - 56, 0.5 + 0.12 * (1 - form), 6 * (1 - form), 99, 0); setOp(g('fld'), seg(t, C.ev - 0.4, C.ev)); }
      else { ow.rest(0, 0); put(g('fld'), 1300, FLOOR - 400, 0.5, 0, 99, 0); setOp(g('fld'), 0); }
    },
  };

  // =========================================================================================== trial: two rounds for volunteers, two lunches, the old target, a stop rule
  CF.scenes.trial = {
    init(host, api) {
      const T = HEARD(api, 'trial'), W = api.W, H = api.H;
      this.C = { two: T('ร้านลองสองรอบรับ', 'ลองสองรอบรับ'), vol: T('กับคนสมัครใจ', 'คนสมัครใจ'), meals: T('มื้อเที่ยงสองวัน', 'มื้อเที่ยง'), rev: T('แล้วนัดดูผล', 'นัดดูผล'), goal: T('เก็บเป้าเดิม', 'เป้าเดิม'), avg: T('เฉลี่ยสิบนาที'), from: T('ตั้งแต่เข้าคิวจนได้อาหาร', 'ตั้งแต่เข้าคิว'), over: T('ถ้ารอเกินเป้า', 'รอเกินเป้า'), stop: T('หยุดเพิ่มยอดรอบที่เต็ม', 'หยุดเพิ่มยอด') };
      const cal = '<g class="cal"><rect x="-120" y="-100" width="240" height="200" rx="12" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><rect x="-120" y="-100" width="240" height="40" rx="12" fill="#E5402F" stroke="' + INK + '" stroke-width="6"/>' +
        [0, 1, 2].map((i) => '<rect class="cd' + i + '" x="' + (-96 + i * 66) + '" y="-34" width="52" height="52" rx="8" fill="' + ['#BFE5CC', '#FFD9A0', '#FFFDF6'][i] + '" stroke="' + INK + '" stroke-width="4" opacity="0"/><text class="ce' + i + '" x="' + (-70 + i * 66) + '" y="2" text-anchor="middle" font-size="34" opacity="0">' + ['🍽️', '🍽️', ''][i] + '</text>').join('') +
        '<path class="cr" pathLength="100" d="M60 -42 q40 4 40 40 q-4 40 -44 36 q-40 -4 -36 -44 q8 -34 44 -32" fill="none" stroke="#E5402F" stroke-width="6" stroke-linecap="round" stroke-dasharray="100 100" stroke-dashoffset="100"/></g>';
      const goal = '<g class="goal"><rect x="-150" y="-52" width="300" height="104" rx="14" fill="#FFF4E3" stroke="' + INK + '" stroke-width="6"/><text y="-8" text-anchor="middle" font-size="26" font-weight="700" fill="#5A6270">เป้าเดิม · เฉลี่ย</text><text y="38" text-anchor="middle" font-size="46" font-weight="700" fill="#E5402F">10 นาที</text></g>';
      const flow = '<g class="flow"><text x="-60" y="44" text-anchor="middle" font-size="24" font-weight="700" fill="' + INK + '">เข้าคิว</text><text x="76" y="44" text-anchor="middle" font-size="24" font-weight="700" fill="' + INK + '">ได้อาหาร</text><circle cx="-60" cy="0" r="16" fill="#BFD6F2" stroke="' + INK + '" stroke-width="4"/><path d="M-40 0 H34" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" stroke-dasharray="3 12"/><path d="M34 -10 L52 0 L34 10" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="58" y="-14" width="32" height="28" rx="6" fill="#BFE5CC" stroke="' + INK + '" stroke-width="4"/></g>';
      const gauge = '<g class="gg"><rect x="-26" y="-190" width="52" height="190" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="6"/><rect class="gb" x="-18" y="-6" width="36" height="0" rx="6" fill="#7FD1AE"/><path d="M-40 -110 H40" stroke="#E5402F" stroke-width="6" stroke-dasharray="10 7"/></g>';
      const paddle = '<g class="pad"><path d="M0 0 V-70" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><rect x="-62" y="-130" width="124" height="64" rx="12" fill="#E5402F" stroke="' + INK + '" stroke-width="6"/><text y="-86" text-anchor="middle" font-size="30" font-weight="700" fill="#fff">หยุดเพิ่ม</text></g>';
      const body = R.shopBG(0) + cal + goal + flow + gauge + card('r1', 100, 74, '#BFE5CC', 'รอบ 1') + card('r2', 100, 74, '#FFD9A0', 'รอบ 2') +
        '<g class="oldt"><rect x="-60" y="-70" width="120" height="70" rx="8" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/><text y="-30" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">นัดเดิม</text><text y="-6" text-anchor="middle" font-size="18" font-weight="600" fill="#5A6270">ยังอยู่</text></g>' + paddle + P('ld', 'lead') + P('gu', 'guest') + qm('qx');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); mk(this, host, ['ld', 'gu']);
      Object.assign(this, { host, g: (c) => q(host, '.' + c) });
    },
    render(t) {
      const C = this.C, V = this.V, ld = this.ld, gu = this.gu, g = this.g, host = this.host;
      const zs = V ? 1.3 : 1;
      camSet(this, t, [[0, 1000, 500, 1.2]], [[0, 930, 600, 2.0], [C.meals - 0.1, 930, 600, 2.0], [C.meals + 0.5, 1040, 560, 1.8], [C.rev + 1.2, 1040, 560, 1.8], [C.goal + 0.3, 960, 520, 1.8], [C.over - 0.8, 960, 520, 1.8], [C.over - 0.1, 900, 600, 1.9]]);
      ld.place(830, FLOOR, { flip: 1, bob: bob(t, 0) }); gu.place(1050, FLOOR, { flip: -1, bob: bob(t, 1) });
      // two round cards: the lead hands one to the volunteer, who raised a hand
      const raise = pulse(t, C.vol - 0.3, C.vol + 1.3), give = seg(t, C.vol + 0.3, C.vol + 1.0);
      ld.look(0.9, 0.2); ld.face('smile', 0, 0); gu.look(-0.9, 0.2); gu.face('smile', 0, 0);
      const hl = handL(ld, 1, lerp(96, 110, give), lerp(-190, -230, give), 1); ld.rest(0, 0);
      const h2 = handL(gu, 1, lerp(96, 110, give), lerp(-190, -230, give), 1);
      const up = handL(gu, 0, -90, lerp(-150, -330, raise), -1);
      if (give < 1) { put(g('r1'), hl[0] + 24 + 6, hl[1] - 36 - 8 * (zs - 1), zs, 4, t, C.two - 0.3); put(g('r2'), hl[0] + 10, hl[1] - 90 - 24 * (zs - 1), zs, -5, t, C.two - 0.1); }
      else { put(g('r1'), h2[0] - 22, h2[1] - 36, 0.9 * zs, -4, 99, 0); put(g('r2'), hl[0] + 10, hl[1] - 90 - 24 * (zs - 1), zs, -5, 99, 0); }
      setOp(g('r1'), seg(t, C.two - 0.3, C.two)); setOp(g('r2'), seg(t, C.two - 0.1, C.two + 0.2));
      // calendar: two lunches light up, the review day is ringed
      put(g('cal'), 1240, 420, 1, 0, 99, 0);
      [0, 1].forEach((i) => { const a = seg(t, C.meals + 0.1 + i * 0.7, C.meals + 0.4 + i * 0.7); setOp(q(host, '.cd' + i), a); setOp(q(host, '.ce' + i), a); });
      setOp(q(host, '.cd2'), seg(t, C.rev - 0.1, C.rev + 0.2)); q(host, '.cr').setAttribute('stroke-dashoffset', (100 * (1 - seg(t, C.rev, C.rev + 0.9))).toFixed(1));
      // the old target on a plate with the way it is measured, from joining the queue to the food
      put(g('goal'), 930, V ? 238 : 285, V ? 1.3 : 1, 0, t, C.goal - 0.2); put(g('flow'), 930, V ? 342 : 372, V ? 1.45 : 1, 0, t, C.from - 0.2);
      // queue gauge climbs past the target line; the lead flips the stop paddle; the old appointments stay
      const rise = seg(t, C.over - 0.4, C.over + 1.2), gb = q(host, '.gb'); gb.setAttribute('height', (rise * 150).toFixed(0)); gb.setAttribute('y', (-6 - rise * 150).toFixed(0)); gb.setAttribute('fill', rise > 0.75 ? '#E5402F' : '#7FD1AE');
      put(g('gg'), 960, TOPY, V ? 1.05 : 0.8, 0, t, C.over - 0.5);
      const sp = pulse(t, C.stop - 0.1, 99);
      const hp0 = handL(ld, 0, lerp(-70, -98, sp), lerp(-150, -300, sp), -1);
      put(g('pad'), hp0[0] - 4, hp0[1] + 70 * (V ? 1.05 : 0.8) - 12, V ? 1.05 : 0.8, -6, t, C.stop - 0.2);
      put(g('oldt'), 1085, TOPY, V ? 1.15 : 0.85, 3, t, C.stop + 0.2);
    },
  };

  // =========================================================================================== close: the order screen has not started counting while the customer is already in line
  CF.scenes.close = {
    init(host, api) {
      const T = HEARD(api, 'close'), W = api.W, H = api.H;
      this.C = { point: T('เจ้าของชี้จอ'), time: T('ใช้เวลาตรงนี้ดูผลได้ไหม', 'ดูผลได้ไหม'), ask: T('หัวหน้าร้านถาม'), wait: T('ถ้าลูกค้ายืนรอก่อนกดรับ', 'ลูกค้ายืนรอ'), where: T('นาทีนั้นไปไหน'), tried: T('ทดลองได้แล้ว'), real: T('ต้องวัดให้เห็นเวลาจริง', 'เวลาจริง'), nm: T('เข็มทิศ') };
      const screen = '<g class="scr"><rect x="-130" y="-100" width="260" height="190" rx="16" fill="' + INK + '"/><rect x="-114" y="-84" width="228" height="158" rx="8" fill="#E3F0E8"/><text y="-52" text-anchor="middle" font-size="26" font-weight="700" fill="#5A6270">ออร์เดอร์</text>' +
        '<text class="tm" y="30" text-anchor="middle" font-size="82" font-weight="700" fill="#2B7A4B">0:00</text><rect x="-34" y="84" width="68" height="14" fill="#8E99A8"/></g>';
      const body = R.shopBG(0) + '<g class="line"><path d="M620 828 H760" stroke="#8A8F99" stroke-width="8" stroke-dasharray="16 12"/></g>' + clock('cl', 62) + screen + tag('t1', 'ยืนรออยู่', '#FFE680') + tag('t2', 'ยังไม่กดรับ', '#BFE5CC') + P('ow', 'owner') + P('ld', 'lead') + P('gu', 'guest') + qm('qw') +
        '<g class="spk"><text text-anchor="middle" font-size="90" font-weight="700" fill="#E5402F">?</text></g>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + '<div class="endc" style="position:absolute;inset:0;background:rgba(243,238,228,.95);opacity:0"></div>' + siteBlock(this.V));
      finish(host, this); mk(this, host, ['ow', 'ld', 'gu']);
      Object.assign(this, { host, g: (c) => q(host, '.' + c), h: q(host, '.ec-h'), name: q(host, '.cl-name'), url: q(host, '.cl-url'), org: q(host, '.cl-org'), ai: q(host, '.cl-ai'), endc: q(host, '.endc') });
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, ld = this.ld, gu = this.gu, g = this.g, host = this.host, ec = seg(t, C.nm - 0.5, C.nm - 0.1);
      camSet(this, t, [[0, 900, 500, 1.2]], [[0, 990, 640, 1.9], [C.wait - 0.3, 990, 640, 1.9], [C.wait + 0.5, 880, 620, 1.4]]);
      const OW = V ? 800 : 800, LD = V ? 1160 : 1130, GU = V ? 640 : 610, SX = V ? 975 : 960, SS = V ? 1.3 : 1;
      ow.place(OW, FLOOR, { flip: 1, bob: bob(t, 0) }); ld.place(LD, FLOOR, { flip: -1, bob: bob(t, 1) }); gu.place(GU, FLOOR, { flip: 1, bob: bob(t, 2) });
      put(g('scr'), SX, TOPY, SS, 0, 99, 0); put(g('line'), 0, 0, 1, 0, 99, 0);
      put(g('t1'), GU + (V ? 30 : 20), 222, V ? 1.1 : 1, -3, t, C.wait - 0.1); put(g('t2'), SX, TOPY - 150 * SS - 40, V ? 1.1 : 1, 2, t, C.wait + 0.3);
      // the screen: owner points at it; it stays at 0:00 the whole time
      const pt = pulse(t, C.point - 0.1, C.ask + 0.2);
      if (pt > 0.01) hand(ow, 1, lerp(OW + 50, SX - 40 * SS, pt), lerp(640, 528, pt), 1); else ow.rest(1, 0); ow.rest(0, 0);
      ow.look(pt > 0.2 ? 0.9 : t > C.wait ? -0.9 : 0.4, 0.3); ow.face(t > C.where ? 'worry' : 'smile', t > C.where ? 1 : 0, 0);
      // lead: points toward the customer standing before the line
      const pl = pulse(t, C.wait - 0.2, C.where + 0.8);
      if (pl > 0.01) handL(ld, 1, lerp(96, 250, pl), lerp(-190, -250, pl), 1); else ld.rest(1, 0); ld.rest(0, 0);
      ld.look(pl > 0.2 ? 1 : 0.2, 0.2); ld.face(t > C.ask - 0.2 ? 'open' : 'smile', 0, 0);
      // the customer waits: arms down, shifts weight, looks at the clock; the clock hand keeps turning
      gu.rest(0, 0); gu.rest(1, 0); gu.look(-0.2, -0.7); gu.face('flat', 0, 0);
      put(g('cl'), GU, V ? 350 : 380, V ? 1.25 : 1, 0, 99, 0); clockHand(host, 'cl', t * 70);
      put(g('qw'), GU + (V ? 105 : 90), V ? 350 : 380, V ? 1.1 : 0.9, 6, t, C.where - 0.1);
      q(host, '.tm').textContent = '0:00';
      put(g('spk'), SX, 340, 1, 0, t, C.tried - 0.6); setOp(g('spk'), pulse(t, C.where - 0.2, C.tried));
      // end card
      setOp(this.endc, ec);
      const Pp = V ? { h: [80, 640], name: [80, 900], url: [80, 1075], org: [80, 1125], ai: [80, 1175] } : { h: [110, 280], name: [110, 560], url: [110, 740], org: [110, 800], ai: [110, 860] };
      CF.pop(this.h, t, C.nm - 0.4, undefined, atp(Pp.h[0], Pp.h[1]), -2); CF.pop(this.name, t, C.nm, undefined, atp(Pp.name[0], Pp.name[1]), -2);
      CF.pop(this.url, t, C.nm + 0.4, undefined, atp(Pp.url[0], Pp.url[1])); CF.pop(this.org, t, C.nm + 0.6, undefined, atp(Pp.org[0], Pp.org[1])); CF.pop(this.ai, t, C.nm + 0.8, undefined, atp(Pp.ai[0], Pp.ai[1]));
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
