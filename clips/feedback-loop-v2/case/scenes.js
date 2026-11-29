/* Feedback Loop, episode 27, illustrated version for ContentWriter's review (EP27-production-brief.md, six scenes, word for word).
   People, props and a moving camera over one wide world (rig.js). The shop is at world x 0-2000, the office lift lobby at x 2600+.
   Story facts kept: praise chat and the blank "next Friday" slot, the receiver juggling two chats, the meeting organiser coming down to take the boxes,
   one pinned message, the questions on the back of the card with the result left blank, the new booking (only one), and the seam to episode 28:
   the broker's noon visit against the 12:15 second pickup. The new message is a trial: nothing here says it worked. No menu, no money figures.
   Every cue below is a spoken word (Whisper writes numbers as digits, so cues list the digit form first). */
(() => {
  const CF = window.CF, K = CF.K, { seg } = K, R = window.RIG, INK = '#1D2430', at = R.at, kf = R.kf;
  const HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : 0.5; };
  };
  const q = (h, c) => h.querySelector(c);
  const atp = (x, y) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
  const LOB = 2600, FLOOR = 820, LIFT_X = LOB + 900;
  const svgOpen = (W, H, body) => '<svg class="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:hidden">' + body + '</svg>';
  const put = CF.put;
  const camSet = (self, t, desk, mob) => { const c = kf(t, self.V ? mob : desk); R.camSet(self.svg, self.V, self.W, self.H, c[0], c[1], c[2]); };
  const bob = (t, k) => Math.sin(t * 2.1 + (k || 0)) * 2.5;
  const gz = (a, b) => (p) => [a + (b - a) * p];
  const setOp = (el, v) => { el.style.opacity = v.toFixed(2); };
  // glyph strokes for a hand-written 20 (drawn with a dash so the pen can stop halfway)
  const glyphs = (cls, scale) => '<g class="' + cls + '" transform="scale(' + scale + ')"><path class="' + cls + '-2" pathLength="100" d="M2 20 C2 -8 40 -10 42 16 C44 38 12 54 -2 74 H46" fill="none" stroke="' + INK + '" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="100 100" stroke-dashoffset="100"/>' +
    '<g transform="translate(58 0)"><path class="' + cls + '-0" pathLength="100" d="M22 -2 C-8 -2 -8 76 22 76 C52 76 52 -2 22 -2 Z" fill="none" stroke="' + INK + '" stroke-width="10" stroke-linecap="round" stroke-dasharray="100 100" stroke-dashoffset="100"/></g></g>';
  const board = (cls) => '<g class="' + cls + '"><rect x="-130" y="-140" width="260" height="280" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><rect x="-96" y="140" width="22" height="26" fill="#B98B5E"/><rect x="74" y="140" width="22" height="26" fill="#B98B5E"/>' +
    '<text x="0" y="-92" text-anchor="middle" font-size="32" font-weight="700" fill="' + INK + '">ตารางจอง</text><path d="M-110 -70 H110 M-110 20 H110" stroke="' + INK + '" stroke-width="3" opacity=".3"/>' +
    '<text x="-104" y="-22" font-size="30" font-weight="600" fill="#7B8696">ศุกร์นี้</text><text x="40" y="-18" font-size="40" font-weight="700" fill="#2B7A4B">20 ✓</text>' +
    '<text x="-104" y="78" font-size="32" font-weight="700" fill="' + INK + '">ศุกร์หน้า</text><rect x="26" y="34" width="92" height="84" rx="8" fill="#FFF4E3" stroke="#B9AFA2" stroke-width="5" stroke-dasharray="10 8"/>' +
    '<g transform="translate(40 50)">' + glyphs(cls + '-g', 0.5) + '</g><path class="' + cls + '-ok" pathLength="100" d="M118 36 l16 18 l34 -44" fill="none" stroke="#2B7A4B" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="100 100" stroke-dashoffset="100"/></g>';
  const writeGlyph = (host, cls, a, b) => { // a: progress of "2" 0..1, b: progress of "0" 0..1
    q(host, '.' + cls + '-2').setAttribute('stroke-dashoffset', (100 * (1 - a)).toFixed(1)); q(host, '.' + cls + '-0').setAttribute('stroke-dashoffset', (100 * (1 - b)).toFixed(1));
  };
  const pen = (cls) => '<g class="' + cls + '"><path d="M0 0 L-10 -58" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L-2 -12" stroke="#E5402F" stroke-width="9" stroke-linecap="round"/></g>';
  const ring = (cls) => '<g class="' + cls + '" fill="none" stroke="#E5402F" stroke-width="6" stroke-linecap="round"><path d="M34 -52 q20 18 0 36"/><path d="M50 -66 q34 32 0 64"/><path d="M66 -80 q48 46 0 92"/></g>';
  const sec = (self, W, H, bodyHTML) => { self.W = W; self.H = H; self.V = H > W; return svgOpen(W, H, bodyHTML); };
  const finish = (host, self) => { self.svg = q(host, 'svg.w'); };
  const siteBlock = (V) => '<p class="t red ec-h" style="font-size:' + (V ? 92 : 110) + 'px;line-height:1.05">Feedback Loop</p>' +
    '<p class="cl-name" style="position:absolute;left:0;top:0;font-weight:700;font-size:' + (V ? 80 : 76) + 'px;background:var(--ink);color:#fff;padding:10px 40px 22px;border-radius:22px;box-shadow:12px 12px 0 var(--main);white-space:nowrap;transform-origin:0 50%">เข็มทิศกรอบความคิด</p>' +
    '<p class="t mute cl-url" style="font-size:' + (V ? 32 : 30) + 'px">ppongsakorn.github.io/management-framework</p>' +
    '<p class="t mute cl-org" style="font-size:26px;font-weight:600">แนวคิดจาก: Systems Thinking · Cybernetics</p><p class="t mute cl-ai" style="font-size:24px;font-weight:600">คลิปนี้ทำด้วยเครื่องมือ AI</p>';

  // =========================================================================================== hook: praise, "20", the stopping hand, then the receiver on the phone at the lift
  CF.scenes.hook = {
    init(host, api) {
      const T = HEARD(api, 'hook'), W = api.W, H = api.H;
      this.C = { yum: T('อร่อยครับ'), write: T('เจ้าของจะจด', 'จะจด'), tw: T('20ชุด', 'ยี่สิบชุด'), fri: T('สุขหน้า', 'ศุกร์หน้า', 'สุกหน้า'), ask: T('หัวหน้าร้านถาม'), recv: T('แล้วคนลงมารับกล่อง', 'ลงมารับกล่อง'), conv: T('สะดวกเหมือนคนกิน', 'สะดวก') };
      const body = R.shopBG(0) + R.lobbyBG(LOB) + '<g class="lf" transform="translate(' + LIFT_X + ' ' + FLOOR + ')">' + R.lift('lfx').replace(/^<g class="lfx">/, '<g class="lfx">') + '</g>' +
        '<g class="bdw" transform="translate(910 520)">' + board('bd') + '</g>' +
        R.personSVG('ow', { shirt: '#245FA6', glasses: true, hair: 'short', hairColor: '#2A2A33' }) + R.personSVG('hs', { shirt: '#F4EBDD', apron: '#2B7A4B', hair: 'bun', hairColor: '#3B2A22', skin: '#E9B98F' }) +
        R.personSVG('rc', { shirt: '#C7791A', lanyard: true, hair: 'short', hairColor: '#4A3426', skin: '#D9A073' }) +
        R.phone('ph', '#BFE5CC') + pen('pn') + R.phone('rph', '#fff') + ring('rg') + R.boxes('bx', 2) +
        R.bubble('b1', 'อร่อยครับ ขอบคุณมาก', H > W ? 28 : 36, '#BFE5CC', -1) + R.bubble('b2', 'คนลงมารับกล่องล่ะ? 📦', H > W ? 28 : 36, '#FFE680', 1);
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this);
      this.ow = new R.Person(host, 'ow'); this.hs = new R.Person(host, 'hs'); this.rc = new R.Person(host, 'rc');
      Object.assign(this, { ph: q(host, '.ph'), pn: q(host, '.pn'), rph: q(host, '.rph'), rg: q(host, '.rg'), bx: q(host, '.bx'), b1: q(host, '.b1'), b2: q(host, '.b2'), host });
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, hs = this.hs, rc = this.rc, host = this.host;
      const cut = C.conv - 0.2;
      camSet(this, t, [[0, 900, 540, 1.15], [cut, 900, 540, 1.15], [cut + 0.7, LOB + 700, 540, 1.1]], [[0, 870, 564, 1.8], [cut, 870, 564, 1.8], [cut + 0.7, LOB + 740, 564, 1.8]]);
      R.liftSet(host, 'lfx', 0, false);
      // owner: left hand holds the phone and reads, right hand holds the pen over the "next Friday" cell
      ow.place(690, FLOOR, { flip: 1, bob: bob(t, 0) });
      const startW = Math.max(C.write, 1.2), pw = seg(t, startW, startW + 0.5), stop = C.ask + 0.15;
      const penT = ow.toL(965, 600); const pidle = [ow.toL(900, 640)];
      const px = 890 + 80 * pw, py = 650 - 70 * pw + (t > startW ? Math.sin(t * 14) * 3 : 0);
      const ph = ow.reach(0, 40, -205, 1), pe = ow.reach(1, ow.toL(px, py)[0], ow.toL(px, py)[1], 1);
      put(this.ph, ph[0] + 8, ph[1] - 34, 0.95, 14, t, 0.1); this.ph.style.opacity = 1;
      this.pn.setAttribute('transform', at(pe[0], pe[1]) + ' rotate(18)');
      const a = seg(t, startW + 0.1, startW + 0.7), b = Math.min(0.55, seg(t, startW + 0.7, startW + 1.4));
      writeGlyph(host, 'bd-g', a, b);
      const startled = t > stop;
      ow.look(startled ? 1 : 0.2, startled ? -0.1 : 0.7); ow.face(startled ? 'open' : 'smile', startled ? 2 : 0, startled ? -3 : 0);
      // head of shop: palm up to stop the pen, then the question
      hs.place(1090, FLOOR, { flip: -1, bob: bob(t, 1) });
      const raise = seg(t, C.ask - 0.4, C.ask + 0.1), hp = hs.reach(1, 40 + 85 * raise, -170 - 140 * raise, 1); hs.rest(0, 0);
      hs.look(1, 0.2); hs.face(t > C.ask && t < C.conv + 0.8 ? 'open' : 'flat', t > C.ask ? -1 : 0, 0);
      put(this.b1, V ? 745 : 690, V ? 280 : 300, 1, 0, t, C.yum - 0.3); this.b1.style.opacity = (+this.b1.style.opacity * (1 - seg(t, C.ask - 0.3, C.ask + 0.1))).toFixed(2);
      put(this.b2, V ? 985 : 1100, V ? 280 : 300, 1, 0, t, C.recv - 0.3);
      // lobby: receiver on the phone, boxes on one arm
      rc.place(LOB + 580, FLOOR, { flip: 1, bob: bob(t, 2) });
      const ear = rc.reach(0, 52, -300, 1), bh = rc.reach(1, 92, -118, 1);
      this.bx.setAttribute('transform', at(bh[0] + 2, bh[1] + 14)); this.bx.style.opacity = 1;
      put(this.rph, ear[0] + 6, ear[1] - 14, 0.9, 8, 99, 0); this.rph.style.opacity = 1;
      const rp = (t * 1.6) % 1; this.rg.setAttribute('transform', at(ear[0] - 4, ear[1] - 10)); this.rg.style.opacity = t > cut + 0.5 ? (0.2 + 0.8 * Math.abs(Math.sin(rp * 3.14))).toFixed(2) : 0;
      rc.look(0.8, 0.2); rc.face('worry', 1, 4);
    },
  };

  // =========================================================================================== lift: two chats, a call, the organiser comes down and takes the boxes
  CF.scenes.lift = {
    init(host, api) {
      const T = HEARD(api, 'lift'), W = api.W, H = api.H;
      this.C = { tell: T('คนรับเล่าว่า'), callq: T('ผมยังต้องโทรถาม', 'โทรถามว่า'), many: T('รับกี่กล่อง'), name: T('ชื่ออยู่อีกแชท', 'ชื่ออยู่อีก', 'ชื่อ'), time: T('เวลาก็อยู่อีกแชท', 'เวลาก็อยู่'), arrive: T('อาหารถึงห้องทัน', 'ถึงห้องทัน'), run: T('คนจัดประชุมต้องวิ่ง', 'ต้องวิ่งลงมา'), take: T('รับแทน') };
      const chat = (cls, title, sub, bg) => '<g class="' + cls + '"><rect x="-150" y="-62" width="300" height="124" rx="22" fill="' + bg + '" stroke="' + INK + '" stroke-width="6"/><text x="-122" y="-14" font-size="26" font-weight="700" fill="#5A6270">💬 ' + title + '</text><text x="-122" y="36" font-size="40" font-weight="700" fill="' + INK + '">' + sub + '</text></g>';
      const body = R.lobbyBG(LOB) + '<g transform="translate(' + LIFT_X + ' ' + FLOOR + ')">' + R.lift('lfx') + '</g>' +
        R.personSVG('rc', { shirt: '#C7791A', lanyard: true, hair: 'short', hairColor: '#4A3426', skin: '#D9A073' }) +
        R.personSVG('og', { shirt: '#6B3FA0', tie: '#FFC21A', glasses: true, hair: 'long', hairColor: '#2A2A33', skin: '#F3CFAE' }) +
        R.phone('rph', '#fff') + ring('rg') + R.boxes('bx', 2) + chat('c1', 'แชต 1', 'ชื่อคนรับ', '#E3EEFB') + chat('c2', 'แชต 2', 'เวลานัด', '#FFF4E3') + R.bubble('qb', 'รับกี่กล่อง? ❓', 36, '#F7C6BD', 1);
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this);
      this.rc = new R.Person(host, 'rc'); this.og = new R.Person(host, 'og');
      Object.assign(this, { rph: q(host, '.rph'), rg: q(host, '.rg'), bx: q(host, '.bx'), c1: q(host, '.c1'), c2: q(host, '.c2'), qb: q(host, '.qb'), host });
    },
    render(t) {
      const C = this.C, V = this.V, rc = this.rc, og = this.og, host = this.host;
      camSet(this, t, [[0, LOB + 700, 540, 1.1], [C.name - 0.6, LOB + 700, 540, 1.1], [C.name, LOB + 600, 500, 1.4], [C.arrive - 0.2, LOB + 600, 500, 1.4], [C.arrive + 0.5, LOB + 760, 540, 1.1]],
        [[0, LOB + 640, 549, 1.7], [C.arrive - 0.5, LOB + 640, 549, 1.7], [C.arrive + 0.5, LOB + 700, 549, 1.7]]);
      // lift doors: ding, then open when the organiser comes down
      const open = seg(t, C.run - 0.2, C.run + 0.6) * (1 - seg(t, C.take + 1.2, C.take + 2)); R.liftSet(host, 'lfx', open, t > C.arrive - 0.2);
      // receiver
      const hand = seg(t, C.take - 0.1, C.take + 0.7), off = seg(t, C.take, C.take + 0.9);
      rc.place(LOB + 580, FLOOR, { flip: 1, bob: bob(t, 2) });
      const call = t > C.callq - 0.1 && t < C.name - 0.1, reading = t >= C.name - 0.1 && t < C.arrive;
      const tgtA = call ? [52, -300] : reading ? [88, -250] : [20, -150];
      const ph = rc.reach(0, tgtA[0], tgtA[1], 1);
      let bw = rc.reach(1, 92, -118 + 60 * off, 1); rc.look(reading ? 0.6 : 0.9, reading ? 0.7 : 0.1); rc.face(t > C.take ? 'smile' : 'worry', t > C.take ? 0 : 1, t > C.take ? 0 : 4);
      let bx = [bw[0] + 2, bw[1] + 14];
      // organiser walks out of the lift and takes the boxes
      const gx = LIFT_X + 20 - (LIFT_X - (LOB + 770)) * seg(t, C.run + 0.5, C.take - 0.1), appear = seg(t, C.run, C.run + 0.35);
      og.place(gx, FLOOR, { flip: -1, bob: 0 }); og.show(appear); og.walk(t * 13, t > C.run + 0.45 && t < C.take - 0.1 ? 26 : 0);
      const og0 = og.reach(0, 90, -150, 1), og1 = og.reach(1, 96, -140, 1);
      if (!(t > C.run + 0.45)) { og.rest(0); og.rest(1); }
      if (t > C.take - 0.1) { const bxg = [og.toW(100, -138)[0], og.toW(100, -138)[1] + 14]; bx = [bx[0] + (bxg[0] - bx[0]) * hand, bx[1] + (bxg[1] - bx[1]) * hand]; }
      this.bx.setAttribute('transform', at(bx[0], bx[1])); og.look(-0.6, 0); og.face(t > C.take ? 'smile' : 'open', 0, 0);
      put(this.rph, ph[0] + (call ? 8 : 20), ph[1] - (call ? 14 : 30), 0.95, call ? 8 : 20, 99, 0); this.rph.style.opacity = t > C.take - 0.2 ? Math.max(0, 1 - hand) : 1;
      const rp = (t * 1.5) % 1; this.rg.setAttribute('transform', at(ph[0] - 4, ph[1] - 10)); this.rg.style.opacity = call ? (0.25 + 0.75 * Math.abs(Math.sin(rp * 3.14))).toFixed(2) : 0;
      // the two chats (a phone screen cut out beside him): the active one lifts and wiggles
      const cy = V ? 300 : 280, ccx = LOB + (V ? 610 : 590), cgap = V ? 140 : 170, cs0 = V ? 0.8 : 0.92;
      put(this.qb, LOB + 580, cy - 60, 0.9, 0, t, C.many - 0.4); this.qb.style.opacity = (+this.qb.style.opacity * (1 - seg(t, C.name - 0.1, C.name + 0.2))).toFixed(2);
      const w1 = t > C.name - 0.1 && t < C.time - 0.05, w2 = t >= C.time - 0.05 && t < C.arrive;
      put(this.c1, ccx - cgap, cy + 40 + (w1 ? -14 + Math.sin(t * 14) * 3 : 0), w1 ? cs0 * 1.12 : cs0, -2, t, C.name - 0.3); put(this.c2, ccx + cgap, cy + 40 + (w2 ? -14 + Math.sin(t * 14) * 3 : 0), w2 ? cs0 * 1.12 : cs0, 2, t, C.time - 0.3);
      if (t > C.arrive) { setOp(this.c1, 0.2 * (1 - seg(t, C.arrive, C.arrive + 0.4)) + 0); setOp(this.c2, 0.2 * (1 - seg(t, C.arrive, C.arrive + 0.4))); }
    },
  };

  // =========================================================================================== merge: put the phone down, one message with the number, the time and the receiver's name, pinned
  CF.scenes.merge = {
    init(host, api) {
      const T = HEARD(api, 'merge'), W = api.W, H = api.H;
      this.C = { try: T('หัวหน้าร้านจึงลองรวม', 'จึงลองรวม'), qty: T('จำนวน'), when: T('เวลา'), names: T('ชื่อคนรับทั้งสองรอบ', 'ชื่อคนรับ'), one: T('ข้อความเดียว'), pin: T('ปักหมุด'), find: T('เปิดเจอไหม', 'คนรับแทน') };
      const row = (cls, a, b, bg) => '<g class="' + cls + '"><rect x="-250" y="-62" width="500" height="124" rx="20" fill="' + bg + '" stroke="' + INK + '" stroke-width="6"/><text x="-224" y="-8" font-size="38" font-weight="700" fill="' + INK + '">' + a + '</text><text x="-224" y="42" font-size="34" font-weight="600" fill="#5A6270">' + b + '</text></g>';
      const body = R.shopBG(0) + R.personSVG('ow', { shirt: '#245FA6', glasses: true, hair: 'short', hairColor: '#2A2A33' }) + R.personSVG('hs', { shirt: '#F4EBDD', apron: '#2B7A4B', hair: 'bun', hairColor: '#3B2A22', skin: '#E9B98F' }) +
        R.phone('ph', '#fff') +
        '<g class="fr"><rect x="-290" y="-170" width="580" height="340" rx="34" fill="#E3F3EA" stroke="' + INK + '" stroke-width="7"/></g>' +
        row('r1', 'รอบแรก · 10 ชุด · 11:50', 'คนรับ: ____________', '#fff') + row('r2', 'รอบสอง · 10 ชุด · 12:15', 'คนรับ: ____________', '#fff') + R.pin('pn') + R.bubble('bq', 'ถ้าปักหมุดไว้… คนรับแทนจะเปิดเจอไหม?', 30, '#FFE680', 1);
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this);
      this.ow = new R.Person(host, 'ow'); this.hs = new R.Person(host, 'hs');
      Object.assign(this, { ph: q(host, '.ph'), fr: q(host, '.fr'), r1: q(host, '.r1'), r2: q(host, '.r2'), pn: q(host, '.pn'), bq: q(host, '.bq'), host });
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, hs = this.hs;
      camSet(this, t, [[0, 900, 400, 1.2], [C.pin - 0.6, 900, 400, 1.2]], [[0, 880, 523, 1.55], [C.pin - 0.6, 880, 523, 1.55]]);
      // head of shop: phone at the ear (just heard the end of the call), then lowered to the counter
      hs.place(1040, FLOOR, { flip: -1, bob: bob(t, 1) });
      const low = seg(t, C.try - 0.7, C.try + 0.1), earT = [52, -300], resT = [30, -150];
      const hh = hs.reach(0, earT[0] + (resT[0] - earT[0]) * low, earT[1] + (resT[1] - earT[1]) * low, 1);
      put(this.ph, hh[0] + 6 * (1 - low), hh[1] - 14 * (1 - low) - 30 * low, 0.95, 8 + 10 * low, 99, 0);
      const lay = seg(t, C.try + 0.2, C.try + 0.9); // phone laid on the counter
      this.ph.setAttribute('transform', at(hh[0] + (1180 - hh[0]) * lay + 6 * (1 - low), hh[1] - 14 * (1 - low) - 30 * low + (590 - (hh[1] - 30)) * lay) + ' rotate(' + (8 + 10 * low + 70 * lay) + ')'); this.ph.style.opacity = 1;
      const present = seg(t, C.pin - 0.5, C.pin + 0.2);
      const hp = hs.reach(1, 55 + 20 * present, -230 - 130 * present, 1); hs.rest(0, 0);
      hs.look(0.9, -0.2 - 0.3 * present); hs.face(t > C.pin - 0.2 ? 'open' : 'flat', 0, 0);
      ow.place(660, FLOOR, { flip: 1, bob: bob(t, 0) }); ow.rest(0); ow.rest(1); ow.look(0.8, -0.5); ow.face('flat', 1, t > C.pin ? 4 : 0);
      // two rows slide into one message
      const cx = V ? 870 : 880, cy = 260, one = seg(t, C.one - 0.4, C.one + 0.4);
      const r1x = cx - 170 * (1 - one) - 0, r1y = cy - 90 - (V ? 0 : 0) + 60 * (1 - one) * 0, r2y = cy + 80;
      put(this.r1, cx - 360 * (1 - one), cy - 70 + (-40) * (1 - one), 1, -2 * (1 - one), t, C.qty - 0.3); put(this.r2, cx + 360 * (1 - one), cy + 70 + 40 * (1 - one), 1, 2 * (1 - one), t, C.when - 0.1);
      put(this.fr, cx, cy, 1, 0, t, C.one - 0.2);
      put(this.pn, cx + 250, cy - 170, 1.2, 12, t, C.pin - 0.2);
      put(this.bq, V ? 870 : 880, 20, V ? 0.85 : 1, 0, t, C.find - 0.7);
    },
  };

  // =========================================================================================== pass: forwarded to the colleague, then the questions go on the back of the card, result left blank
  CF.scenes.pass = {
    init(host, api) {
      const T = HEARD(api, 'pass'), W = api.W, H = api.H;
      this.C = { fwd: T('แบบนี้ผมส่งต่อ', 'ส่งต่อให้น้อง'), note: T('ทีมจดไว้ว่า', 'จดไว้ว่า'), both: T('ถามคนรับทั้งคู่', 'รอบหน้า'), q1: T('ยังต้องโทรถามซ้ำไหม', 'โทรถามซ้ำ'), q2: T('ชุดสุดท้ายถึงห้อง', 'ถึงห้องกี่โมง') };
      const mini = '<g class="mm"><rect x="-160" y="-52" width="320" height="104" rx="18" fill="#E3F3EA" stroke="' + INK + '" stroke-width="6"/><text x="-136" y="-8" font-size="30" font-weight="700" fill="' + INK + '">รอบแรก 10 ชุด 11:50</text><text x="-136" y="34" font-size="30" font-weight="700" fill="' + INK + '">รอบสอง 10 ชุด 12:15</text></g>';
      const back = '<g class="tkb"><rect x="-215" y="-135" width="430" height="270" rx="16" fill="#FFF4E3" stroke="' + INK + '" stroke-width="6"/><text x="-190" y="-78" font-size="24" font-weight="700" fill="#7B8696">หลังบัตร · ถามคนรับ</text>' +
        '<text class="q1" x="-190" y="-20" font-size="34" font-weight="700" fill="' + INK + '">• โทรถามซ้ำไหม?</text><text class="q2" x="-190" y="36" font-size="32" font-weight="700" fill="' + INK + '">• ชุดสุดท้ายถึงห้องกี่โมง?</text>' +
        '<text x="-190" y="100" font-size="30" font-weight="700" fill="#5A6270">ผลตรวจ</text><rect x="-40" y="68" width="210" height="48" rx="8" fill="#fff" stroke="#B9AFA2" stroke-width="5" stroke-dasharray="10 8"/></g>';
      const body = R.lobbyBG(LOB) + R.shopBG(0).replace('<g transform="translate(0 0)">', '<g transform="translate(0 0)">') +
        R.personSVG('og', { shirt: '#6B3FA0', tie: '#FFC21A', glasses: true, hair: 'long', hairColor: '#2A2A33', skin: '#F3CFAE' }) + R.personSVG('rb', { shirt: '#2A9D8F', lanyard: true, hair: 'short', hairColor: '#2A2A33', skin: '#E9B98F' }) +
        R.personSVG('hs', { shirt: '#F4EBDD', apron: '#2B7A4B', hair: 'bun', hairColor: '#3B2A22', skin: '#E9B98F' }) + R.phone('oph', '#E3F3EA') + R.phone('bph', '#fff') + mini + R.pin('mp') + back + pen('pn') +
        R.bubble('ok', '👍 ส่งต่อได้เลย', 34, '#BFE5CC', -1);
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this);
      this.og = new R.Person(host, 'og'); this.rb = new R.Person(host, 'rb'); this.hs = new R.Person(host, 'hs');
      Object.assign(this, { oph: q(host, '.oph'), bph: q(host, '.bph'), mm: q(host, '.mm'), mp: q(host, '.mp'), tkb: q(host, '.tkb'), pn: q(host, '.pn'), ok: q(host, '.ok'), q1: q(host, '.q1'), q2: q(host, '.q2'), host });
    },
    render(t) {
      const C = this.C, V = this.V, og = this.og, rb = this.rb, hs = this.hs, host = this.host;
      const cutT = C.note - 0.3;
      camSet(this, t, [[0, LOB + 700, 540, 1.15], [cutT, LOB + 700, 540, 1.15], [cutT + 0.8, 800, 540, 1.15]], [[0, LOB + 660, 549, 1.7], [cutT, LOB + 660, 549, 1.7], [cutT + 0.8, 800, 549, 1.7]]);
      // lobby: organiser holds out his phone, the message hops to the colleague's phone
      og.place(LOB + 820, FLOOR, { flip: -1, bob: bob(t, 0) }); rb.place(LOB + 480, FLOOR, { flip: 1, bob: bob(t, 3) });
      const oh = og.reach(0, 96, -228, 1); og.rest(1); put(this.oph, oh[0] - 6, oh[1] - 30, 0.95, -12, 99, 0); this.oph.style.opacity = 1;
      const nod = Math.max(0, Math.sin((t - C.fwd - 1.1) * 7)) * (t > C.fwd + 1.0 && t < C.fwd + 2 ? 5 : 0);
      const rr = rb.reach(0, 92, -220, 1), thumb = seg(t, C.fwd + 1.5, C.fwd + 2.2); const rh = rb.reach(1, 40 + 60 * thumb, -210 - 100 * thumb, 1);
      put(this.bph, rr[0] + 6, rr[1] - 30, 0.95, 12, 99, 0); this.bph.style.opacity = 1;
      og.look(-1, 0.1); og.face(t < C.note ? 'smile' : 'flat', 0, 0); rb.look(0.4, 0.5 - 0.5 * thumb); rb.face('smile', 0, nod);
      const fly = seg(t, C.fwd + 0.6, C.fwd + 1.4), fx = oh[0] + (rr[0] - oh[0]) * fly, fy = oh[1] - 80 - 140 * Math.sin(Math.PI * fly) + (rr[1] - oh[1]) * fly;
      this.mm.setAttribute('transform', at(fx, fy) + ' scale(' + (0.9 - 0.3 * fly + 0.25 * 0).toFixed(2) + ')'); this.mm.style.opacity = seg(t, C.fwd + 0.5, C.fwd + 0.7) * (1 - seg(t, C.fwd + 1.4, C.fwd + 1.7));
      this.mp.setAttribute('transform', at(fx + 150, fy - 40)); this.mp.style.opacity = this.mm.style.opacity;
      put(this.ok, LOB + 480, V ? 330 : 250, 1, 0, t, C.fwd + 1.5); setOp(this.ok, +this.ok.style.opacity * (1 - seg(t, cutT - 0.2, cutT + 0.2)));
      // shop: the questions go on the back of the card, the result box stays empty
      hs.place(1010, FLOOR, { flip: -1, bob: bob(t, 1) });
      const wr = seg(t, C.note + 0.2, C.q2 + 1.6), pxy = [830 + 40 * Math.sin(t * 6) * (wr > 0 && wr < 1 ? 1 : 0), 575 + 6 * Math.sin(t * 9)];
      const lh = hs.toL(pxy[0], pxy[1]); const hh = hs.reach(1, lh[0], lh[1], 1); hs.rest(0); this.pn.setAttribute('transform', at(hh[0], hh[1]) + ' rotate(18)'); this.pn.style.opacity = t > C.note ? 1 : 0;
      hs.look(0.6, 0.6); hs.face(t > C.note ? 'flat' : 'smile', 0, 0);
      put(this.tkb, 680, 470, 1, -2, t, C.note + 0.1);
      setOp(this.q1, 1); this.q1.style.opacity = seg(t, C.q1 - 0.2, C.q1 + 0.4); this.q2.style.opacity = seg(t, C.q2 - 0.2, C.q2 + 0.4);
    },
  };

  // =========================================================================================== book: the bill, a quick cost check, the booking, and the loop named
  CF.scenes.book = {
    init(host, api) {
      const T = HEARD(api, 'book'), W = api.W, H = api.H;
      this.C = { check: T('ตรวจต้นทุน'), offer: T('เจ้าของจึงเสนอจอง', 'เสนอจอง'), confirm: T('ลูกค้ายืนยัน'), names: T('ส่งชื่อคนรับ', 'ชื่อคนรับ'), listen: T('ฟังคนที่เจอปัญหา', 'ฟังคน'), adjust: T('ปรับวิธี'), verify: T('กลับไปตรวจผล', 'ตรวจผล'), loop: T('วงจรป้อนกลับ', 'วงจร') };
      const tick = (cls, y, txt) => '<g class="' + cls + '"><rect x="-120" y="' + (y - 30) + '" width="60" height="60" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="6"/><path class="' + cls + '-v" pathLength="100" d="M-108 ' + y + ' l14 16 l28 -34" fill="none" stroke="#2B7A4B" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="100 100" stroke-dashoffset="100"/><text x="-40" y="' + (y + 14) + '" font-size="40" font-weight="700" fill="' + INK + '">' + txt + '</text></g>';
      const node = (cls, ang, emoji, txt, col) => '<g class="' + cls + '"><circle r="62" fill="#fff" stroke="' + col + '" stroke-width="8"/><text y="12" text-anchor="middle" font-size="58">' + emoji + '</text><text y="100" text-anchor="middle" font-size="38" font-weight="700" fill="' + INK + '">' + txt + '</text></g>';
      const loop = '<g class="lp"><rect x="-400" y="-340" width="800" height="680" rx="44" fill="#fff" stroke="' + INK + '" stroke-width="8"/><text y="-262" text-anchor="middle" font-size="76" font-weight="700" fill="#E5402F">Feedback Loop</text>' +
        '<g class="lpa" fill="none" stroke="' + INK + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".55">' + [0, 1, 2].map((i) => { const a0 = (-90 + i * 120 + 28) * Math.PI / 180, a1 = (-90 + i * 120 + 92) * Math.PI / 180, r = 150, cx = 0, cy = 20; const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1); const tx = -Math.sin(a1), ty = Math.cos(a1); return '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + '"/><path d="M' + (x1 - tx * 20 + ty * 14).toFixed(1) + ' ' + (y1 - ty * 20 - tx * 14).toFixed(1) + ' L' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L' + (x1 - tx * 20 - ty * 14).toFixed(1) + ' ' + (y1 - ty * 20 + tx * 14).toFixed(1) + '"/>'; }).join('') + '</g>' +
        node('n1', 0, '👂', 'ฟังคนที่เจอ', '#245FA6') + node('n2', 0, '✏️', 'ปรับวิธี', '#C7791A') + node('n3', 0, '✅', 'ตรวจผล', '#2B7A4B') +
        '<g class="lpt"><rect x="-330" y="250" width="660" height="60" rx="30" fill="#FFE680" stroke="' + INK + '" stroke-width="5"/><text y="292" text-anchor="middle" font-size="32" font-weight="700" fill="' + INK + '">ข้อความใหม่ · กำลังทดลอง ยังรอดูผล</text></g></g>';
      const body = R.shopBG(0) + '<g transform="translate(910 520)">' + board('bd') + '</g>' +
        R.personSVG('ow', { shirt: '#245FA6', glasses: true, hair: 'short', hairColor: '#2A2A33' }) + R.personSVG('pc', { shirt: '#F4EBDD', apron: '#8CBF9B', hair: 'short', hairColor: '#5A3A22', skin: '#D9A073' }) +
        R.phone('ph', '#BFE5CC') + pen('pn') +
        '<g class="bill"><rect x="-70" y="-120" width="140" height="190" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="5"/><path d="M-46 -84 H46 M-46 -52 H46 M-46 -20 H20 M-46 12 H46" stroke="' + INK + '" stroke-width="5" opacity=".5"/><text y="52" text-anchor="middle" font-size="34" font-weight="700" fill="#E5402F">บิล</text></g>' +
        '<g class="ck"><rect x="-160" y="-110" width="320" height="220" rx="24" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/>' + tick('k1', -50, 'วัตถุดิบ') + tick('k2', 10, 'ค่ากล่อง') + tick('k3', 70, 'ค่าแรง') + '</g>' +
        R.bubble('cb', 'จองครับ ✓', 40, '#BFE5CC', -1) + R.bubble('cn', 'ส่งชื่อคนรับล่วงหน้า', 30, '#E3EEFB', -1);
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + '<svg class="ov" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0"><rect class="dim" width="' + W + '" height="' + H + '" fill="#F3EEE4" opacity="0"/>' + '<g class="lpw">' + loop + '</g></svg>'); finish(host, this);
      this.ow = new R.Person(host, 'ow'); this.pc = new R.Person(host, 'pc');
      Object.assign(this, { ph: q(host, '.ph'), pn: q(host, '.pn'), bill: q(host, '.bill'), ck: q(host, '.ck'), cb: q(host, '.cb'), cn: q(host, '.cn'), lpw: q(host, '.lpw'), n1: q(host, '.n1'), n2: q(host, '.n2'), n3: q(host, '.n3'), lpa: q(host, '.lpa'), dim: q(host, '.dim'), lpt: q(host, '.lpt'), host });
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, pc = this.pc, host = this.host;
      camSet(this, t, [[0, 960, 540, 1.1], [C.confirm - 0.6, 960, 540, 1.1], [C.confirm, 860, 470, 1.3], [C.listen - 0.4, 860, 470, 1.3], [C.listen, 900, 520, 1.1]], [[0, 1000, 532, 1.6], [C.confirm - 0.6, 1000, 532, 1.6], [C.confirm, 820, 549, 1.7], [C.listen - 0.4, 820, 549, 1.7], [C.listen, 900, 532, 1.6]]);
      // purchasing walks in from the right and lays the bill beside the takings
      const enter = seg(t, 0.1, C.check - 0.3), px = 1700 - 410 * enter, leave = seg(t, C.offer + 0.4, C.confirm + 0.4);
      pc.place(px + 360 * leave, FLOOR, { flip: -1, bob: 0 }); pc.walk(t * 12, (enter < 1 && enter > 0) || leave > 0 && leave < 1 ? 26 : 0);
      const lay = seg(t, C.check - 0.4, C.check + 0.4); const ph = pc.reach(1, 90 + 20 * lay, -190 + 110 * lay, 1); if (!(enter >= 1)) pc.rest(1); pc.rest(0);
      pc.look(-0.8, 0.2); pc.face('smile', 0, 0);
      const bx = ph[0] + (1230 - ph[0]) * lay, by = ph[1] + (590 - ph[1]) * lay + 30 * (1 - lay);
      this.bill.setAttribute('transform', at(bx, by) + ' rotate(' + (10 * (1 - lay)) + ')'); this.bill.style.opacity = seg(t, 0.4, 0.8);
      // the cost check: three ticks, quickly
      put(this.ck, V ? 1170 : 1250, V ? 250 : 270, V ? 0.8 : 1, 1, t, C.check);
      ['k1', 'k2', 'k3'].forEach((k, i) => q(host, '.' + k + '-v').setAttribute('stroke-dashoffset', (100 * (1 - seg(t, C.check + 0.6 + i * 0.5, C.check + 1 + i * 0.5))).toFixed(1)));
      // owner: looks at the bill, then the phone, then writes the 20
      ow.place(690, FLOOR, { flip: 1, bob: bob(t, 0) });
      const reading = t > C.offer - 0.3, wr = seg(t, C.confirm + 0.5, C.confirm + 1.7);
      const phh = ow.reach(0, reading ? 40 : 20, reading ? -205 : -130, 1); put(this.ph, phh[0] + 8, phh[1] - 34, 0.95, 14, 99, 0); this.ph.style.opacity = seg(t, C.offer - 0.5, C.offer - 0.2);
      const px2 = 890 + 85 * wr, py2 = 640 - 60 * wr + (wr > 0 && wr < 1 ? Math.sin(t * 14) * 3 : 0); const pe = ow.reach(1, ow.toL(px2, py2)[0], ow.toL(px2, py2)[1], 1);
      this.pn.setAttribute('transform', at(pe[0], pe[1]) + ' rotate(18)'); this.pn.style.opacity = seg(t, C.confirm + 0.2, C.confirm + 0.5);
      writeGlyph(host, 'bd-g', seg(t, C.confirm + 0.6, C.confirm + 1.1), seg(t, C.confirm + 1.1, C.confirm + 1.6));
      q(host, '.bd-ok').setAttribute('stroke-dashoffset', (100 * (1 - seg(t, C.confirm + 1.8, C.confirm + 2.3))).toFixed(1));
      ow.look(t < C.offer ? 1.0 : 0.2, t < C.offer ? 0.5 : 0.6); ow.face(wr > 0 ? 'smile' : 'flat', 0, 0);
      put(this.cb, V ? 760 : 690, V ? 250 : 300, 1, 0, t, C.confirm - 0.2); put(this.cn, V ? 800 : 690, V ? 340 : 390, V ? 0.9 : 1, 0, t, C.names - 0.2);
      // the loop panel: the three steps light up as they are spoken; kept clear of any claim that it worked
      const W2 = this.W, H2 = this.H, pcx = V ? W2 / 2 : W2 * 0.70, pcy = V ? H2 * 0.42 : H2 * 0.5, sc = V ? 1.05 : 1.0;
      const pop = CF.K.eob(seg(t, C.listen - 0.2, C.listen + 0.4), 1.6); this.lpw.setAttribute('transform', at(pcx, pcy) + ' scale(' + (sc * (0.4 + 0.6 * pop)).toFixed(3) + ')'); setOp(this.lpw, seg(t, C.listen - 0.2, C.listen + 0.15)); this.dim.setAttribute('opacity', (0.72 * seg(t, C.listen - 0.2, C.listen + 0.3)).toFixed(2));
      const NP = [[0, -130], [130, 95], [-130, 95]]; [this.n1, this.n2, this.n3].forEach((n, i) => { const lit = [C.listen, C.adjust, C.verify][i]; const k = seg(t, lit - 0.1, lit + 0.3); n.setAttribute('transform', at(NP[i][0], NP[i][1]) + ' scale(' + (0.9 + 0.2 * k).toFixed(2) + ')'); n.style.opacity = (0.45 + 0.55 * k).toFixed(2); });
      this.lpa.setAttribute('transform', 'rotate(' + ((t - C.listen) * 25).toFixed(1) + ' 0 20)'); setOp(this.lpt, seg(t, C.loop, C.loop + 0.4));
    },
  };

  // =========================================================================================== close: the broker's call at noon against the 12:15 pickup; the site name closes it
  CF.scenes.close = {
    init(host, api) {
      const T = HEARD(api, 'close'), W = api.W, H = api.H;
      this.C = { broker: T('นายน่าโทรมา', 'นายหน้า', 'โทรมา'), sat: T('มาดูทำเล', 'ทำเล'), noon: T('ตอนเที่ยง', 'เที่ยงได้ไหม'), look: T('เจ้าของมองนัดรับรอบ', 'มองนัดรับ'), r2: T('รอบ2', 'รอบสอง'), r15: T('เที่ยง15', 'เที่ยงสิบห้า'), what: T('เขาจะไปดูอะไร', 'ดูอะไร'), nm: T('เข็มทิศ') };
      const body = R.shopBG(0) + R.personSVG('ow', { shirt: '#245FA6', glasses: true, hair: 'short', hairColor: '#2A2A33' }) + R.phone('ph', '#E3EEFB') + ring('rg') +
        '<g class="tk"><rect x="-115" y="-90" width="230" height="170" rx="14" fill="#FFF4E3" stroke="' + INK + '" stroke-width="6"/><text y="-10" text-anchor="middle" font-size="76" font-weight="700" fill="#E5402F">12:15</text><text y="44" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">รับรอบสอง</text><rect x="-60" y="80" width="120" height="14" fill="#B98B5E"/></g>' +
        R.bubble('bb', H > W ? 'ศุกร์หน้า เที่ยงตรง ดูทำเลไหม?' : '📞 นายหน้า · ศุกร์หน้า ดูทำเลเที่ยงตรง', H > W ? 30 : 32, '#E3EEFB', -1) +
        '<g class="c1"><rect x="-140" y="-62" width="280" height="124" rx="22" fill="#E3EEFB" stroke="' + INK + '" stroke-width="6"/><text y="-8" text-anchor="middle" font-size="26" font-weight="700" fill="#5A6270">นายหน้า</text><text y="44" text-anchor="middle" font-size="62" font-weight="700" fill="#245FA6">12:00</text></g>' +
        '<g class="c2"><rect x="-140" y="-62" width="280" height="124" rx="22" fill="#FFF4E3" stroke="' + INK + '" stroke-width="6"/><text y="-8" text-anchor="middle" font-size="26" font-weight="700" fill="#5A6270">รับรอบสอง</text><text y="44" text-anchor="middle" font-size="62" font-weight="700" fill="#E5402F">12:15</text></g>' +
        '<g class="spk"><text text-anchor="middle" font-size="90" font-weight="700" fill="#E5402F">?</text></g>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + '<div class="endc" style="position:absolute;inset:0;background:rgba(243,238,228,.94);opacity:0"></div>' + siteBlock(this.V));
      finish(host, this); this.ow = new R.Person(host, 'ow');
      Object.assign(this, { ph: q(host, '.ph'), rg: q(host, '.rg'), tk: q(host, '.tk'), bb: q(host, '.bb'), c1: q(host, '.c1'), c2: q(host, '.c2'), spk: q(host, '.spk'), endc: q(host, '.endc'), h: q(host, '.ec-h'), name: q(host, '.cl-name'), url: q(host, '.cl-url'), org: q(host, '.cl-org'), ai: q(host, '.cl-ai'), host });
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, host = this.host, ec = seg(t, C.nm - 0.5, C.nm - 0.1);
      camSet(this, t, [[0, 900, 540, 1.15], [C.look - 0.4, 900, 540, 1.15], [C.look + 0.2, 1010, 500, 1.4], [C.what + 0.8, 1010, 500, 1.4]], [[0, 980, 523, 1.55], [C.look - 0.4, 980, 523, 1.55], [C.look + 0.2, 990, 549, 1.7], [C.what + 0.8, 990, 549, 1.7]]);
      ow.place(780, FLOOR, { flip: 1, bob: bob(t, 0) });
      const ringing = t < C.sat - 0.3, ear = t > C.sat - 0.6 && t < C.look - 0.3;
      const ph = ow.reach(0, ear ? 52 : 40, ear ? -300 : -205, 1); put(this.ph, ph[0] + (ear ? 6 : 8), ph[1] - (ear ? 14 : 34), 0.95, ear ? 8 : 14, 99, 0); this.ph.style.opacity = 1; ow.rest(1);
      this.rg.setAttribute('transform', at(ph[0] - 4, ph[1] - 10)); this.rg.style.opacity = ringing ? (0.25 + 0.75 * Math.abs(Math.sin((t * 1.6 % 1) * 3.14))).toFixed(2) : 0;
      put(this.tk, 1180, 540, 1, 2, t, 0.2); this.tk.style.opacity = 1;
      // gaze: phone (down-left), then the ticket (right), back and forth
      const sw = t > C.look - 0.2 ? (Math.floor((t - C.look + 0.2) / 0.9) % 2 ? 0 : 1) : 0;
      ow.look(t < C.look - 0.2 ? 0.1 : (sw ? 1 : -0.3), t < C.look - 0.2 ? 0.6 : (sw ? -0.1 : 0.7)); ow.face(t > C.what - 0.2 ? 'worry' : 'smile', t > C.what - 0.2 ? 2 : 0, t > C.what ? -4 : 0);
      put(this.bb, V ? 860 : 780, V ? 270 : 300, 0.95, 0, t, C.sat - 0.5); setOp(this.bb, +this.bb.style.opacity * (1 - seg(t, C.look - 0.4, C.look)));
      // the two times meet over the counter
      const m = seg(t, C.look + 0.2, C.what + 0.5), cy = V ? 330 : 300;
      const b1 = V ? 850 : 940, b2 = V ? 1110 : 1240, dd = V ? 90 : 110, cs = V ? 0.82 : 1;
      put(this.c1, b1 + dd * m, cy, cs, -3, t, C.noon - 0.1); put(this.c2, b2 - dd * m, cy, cs, 3, t, C.r15 - 0.4);
      put(this.spk, (b1 + b2) / 2, cy - 100, 1, 0, t, C.what - 0.3);
      // end card: the world falls back, the name arrives with the spoken name
      setOp(this.endc, ec);
      const P = V ? { h: [80, 700], name: [80, 850], url: [80, 1030], org: [80, 1078], ai: [80, 1122] } : { h: [110, 330], name: [110, 500], url: [110, 680], org: [110, 740], ai: [110, 800] };
      CF.pop(this.h, t, C.nm - 0.4, undefined, atp(P.h[0], P.h[1]), -2); CF.pop(this.name, t, C.nm, undefined, atp(P.name[0], P.name[1]), -2);
      CF.pop(this.url, t, C.nm + 0.4, undefined, atp(P.url[0], P.url[1])); CF.pop(this.org, t, C.nm + 0.6, undefined, atp(P.org[0], P.org[1])); CF.pop(this.ai, t, C.nm + 0.8, undefined, atp(P.ai[0], P.ai[1]));
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
