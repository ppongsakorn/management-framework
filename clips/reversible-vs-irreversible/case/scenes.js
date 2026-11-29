/* Reversible vs Irreversible Decisions, episode 19 of the restaurant series (docs/videos/series.md). One scene module per id,
   drawn from scene-local time only, same look and helpers (cf.js) as episodes 4–18. A trial for tomorrow (pickup windows,
   easy to undo) is set against a stove bought today (shipping and installation cannot be undone); nothing is bought, the
   old 10-minute rule stays, and the plan is to time two things at once. No specific menu. Cues are spoken words. */
(() => {
  const CF = window.CF, K = CF.K, { seg } = K;
  const HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : 0.5; };
  };
  const LAY = (W, H) => { const V = H > W; return V ? { V, W, H, tx: 80, tapeY: 262, ty: 372 } : { V, W, H, tx: 110, tapeY: 120, ty: 250 }; };
  const at = (x, y, e) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)' + (e || '');
  const mid = (x, y, e) => at(x, y) + ' translate(-50%,-50%)' + (e || '');
  const q = (h, c) => h.querySelector(c);
  const fade = (el, k) => { el.style.opacity = (+el.style.opacity * (1 - k)).toFixed(2); };
  const slamO = (el, t, t0, out, base, rot, from) => { CF.slam(el, t, t0, base, rot, from); fade(el, seg(t, out, out + 0.25)); };
  const line = (cls, text, size, color) => '<p class="t ' + (color || '') + ' ' + cls + '" style="font-size:' + size + 'px">' + text + '</p>';
  const nextCard = (V, cls, title, sub) => '<div class="' + cls + '" style="position:absolute;left:0;top:0;width:' + (V ? 880 : 860) + 'px;padding:26px 36px 32px;background:var(--accent);color:var(--ink);border-radius:20px;border:7px solid var(--ink);box-shadow:12px 14px 0 rgba(0,0,0,.25);transform-origin:50% 50%">' +
    '<p style="font-weight:700;font-size:' + (V ? 38 : 34) + 'px;color:var(--main)">ตอนหน้า</p><p style="font-weight:700;font-size:' + (V ? 54 : 50) + 'px;line-height:1.05;white-space:nowrap">' + title + ' ▶</p>' +
    '<p style="font-weight:700;font-size:' + (V ? 36 : 32) + 'px;line-height:1.35">' + sub + '</p></div>';
  const siteBlock = (V, org) => line('cl-see', 'ดูวิธีเต็ม ๆ ได้ที่เว็บ', V ? 44 : 40) +
    '<p class="cl-name" style="position:absolute;left:0;top:0;font-weight:700;font-size:' + (V ? 84 : 76) + 'px;background:var(--ink);color:#fff;padding:10px 40px 22px;border-radius:22px;box-shadow:12px 12px 0 var(--main);white-space:nowrap;transform-origin:0 50%">เข็มทิศกรอบความคิด</p>' +
    '<p class="t mute cl-url" style="font-size:' + (V ? 32 : 30) + 'px">ppongsakorn.github.io/management-framework</p>' +
    '<p class="t mute cl-org" style="font-size:26px;font-weight:600">แนวคิดจาก: ' + org + '</p>' +
    '<p class="t mute cl-ai" style="font-size:24px;font-weight:600">คลิปนี้ทำด้วยเครื่องมือ AI</p>';
  // the closing site block, shared by every episode: pops from the spoken "ดูวิธี" / "เข็มทิศ"
  const siteRender = (self, t, V, tSee, tName) => {
    const Pp = V ? { see: [80, 960], name: [80, 1025], url: [80, 1215], org: [80, 1265], ai: [80, 1310] } : { see: [110, 560], name: [110, 650], url: [110, 830], org: [110, 890], ai: [110, 970] };
    CF.pop(self.see, t, tSee, undefined, at(Pp.see[0], Pp.see[1]));
    CF.pop(self.name, t, tName, undefined, at(Pp.name[0], Pp.name[1]), -2);
    CF.pop(self.url, t, tName + 0.4, undefined, at(Pp.url[0], Pp.url[1]));
    CF.pop(self.org, t, tName + 0.6, undefined, at(Pp.org[0], Pp.org[1]));
    CF.pop(self.ai, t, tName + 0.8, undefined, at(Pp.ai[0], Pp.ai[1]));
  };
  const siteEls = (host) => ({ see: q(host, '.cl-see'), name: q(host, '.cl-name'), url: q(host, '.cl-url'), org: q(host, '.cl-org'), ai: q(host, '.cl-ai') });
  const OPT = [
    { h: 'แบ่งรอบรับ (ลองสองมื้อเที่ยง)', c: '#E3F3EA', wrong: 'ปิดรอบ กลับไปรับจองแบบเดิม มื้อถัดไปก็เริ่มใหม่ได้ · รักษานัดที่รับไว้แล้ว', who: 'หัวหน้าร้าน (คนใกล้งาน)', proof: 'ดูผลหลังมื้อที่สอง', tag: 'ย้อนได้' },
    { h: 'ซื้อเตาอีกใบ', c: '#FBE6E1', wrong: 'ค่าขนและค่าติดตั้งจ่ายไปแล้ว ถอยยาก', who: 'เจ้าของร้าน', proof: 'จดเวลางานรอเตา + เวลาอาหารเสร็จแต่รอส่ง', tag: 'ถอยยาก' },
  ];
  // =========================================================================================== hook: a trial for tomorrow vs a stove bought today
  CF.scenes.hook = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'hook');
      this.C = { try: T('ลองแบ่งรอบ'), tmr: T('พรุ่งนี้ก็เปลี่ยนได้', 'เปลี่ยนได้'), stove: T('เตาที่ซื้อแล้ว', 'ซื้อแล้วล่ะ'), quote: T('ใบเสนอราคา'), cards: T('บัตรนัดรับ'), more: T('ข้อมูลเพิ่ม', 'อีกวัน'), clash: T('ชนกันอีกจริง', 'คิวมาชน'), s: T('ตรงเตา'), pay: T('จ่ายเงิน'), ship: T('ส่งของ') };
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'hk-tape') +
        '<p class="sticker hk-q" style="font-size:' + (V ? 38 : 54) + 'px;white-space:normal;width:' + (V ? 900 : 1500) + 'px;text-align:center">ลองแบ่งรอบ พรุ่งนี้ก็เปลี่ยนได้… แต่เตาที่ซื้อแล้วล่ะ?</p>' +
        '<div class="card hk-a" style="width:' + (V ? 400 : 480) + 'px;padding:12px 18px 16px;background:#FBE6E1;text-align:center"><p style="font-weight:600;font-size:24px;color:var(--ink2)">ฝ่ายจัดซื้อ</p><p style="font-weight:700;font-size:' + (V ? 34 : 40) + 'px">📋 ใบเสนอราคา</p></div>' +
        '<div class="card hk-b" style="width:' + (V ? 400 : 480) + 'px;padding:12px 18px 16px;background:#E3F3EA;text-align:center"><p style="font-weight:600;font-size:24px;color:var(--ink2)">หัวหน้าร้าน</p><p style="font-weight:700;font-size:' + (V ? 34 : 40) + 'px">🎫 บัตรนัดรับ 2 สี</p></div>' +
        '<p class="note hk-m" style="font-size:' + (V ? 32 : 38) + 'px">มื้อเที่ยงอีกวัน: คิวมาชนกันอีกจริง</p>' +
        ['🔥 ติดตรงเตา?', '💳 ติดตรงจ่ายเงิน?', '📦 ติดตรงส่งของ?'].map((s, i) => '<p class="sticker hk-c' + i + '" style="font-size:' + (V ? 32 : 40) + 'px">' + s + '</p>').join('') +
        '<p class="stamp hk-x" style="font-size:' + (V ? 34 : 44) + 'px">บัตรพวกนี้ยังบอกไม่ได้</p>');
      Object.assign(this, { tape: q(host, '.hk-tape'), qq: q(host, '.hk-q'), a: q(host, '.hk-a'), b: q(host, '.hk-b'), m: q(host, '.hk-m'), cs: [0, 1, 2].map((i) => q(host, '.hk-c' + i)), x: q(host, '.hk-x') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.slam(this.qq, t, 0.2, V ? mid(540, 480) : mid(960, 330), -2, 1.6);
      CF.pop(this.a, t, C.quote - 0.4, undefined, V ? mid(290, 680) : mid(520, 540), -2);
      CF.pop(this.b, t, C.cards - 0.4, undefined, V ? mid(790, 680) : mid(1400, 540), 2);
      CF.pop(this.m, t, C.clash - 0.5, undefined, V ? mid(540, 850) : mid(960, 700), -1);
      const P = V ? [[540, 980], [540, 1080], [540, 1180]] : [[520, 830], [960, 830], [1400, 830]], T0 = [C.s, C.pay, C.ship];
      this.cs.forEach((e, i) => CF.pop(e, t, T0[i] - 0.4, undefined, mid(P[i][0], P[i][1]), [-2, 2, -1][i]));
      CF.slam(this.x, t, C.ship + 0.4, V ? mid(540, 1340) : mid(960, 960), -2, 1.5);
    },
  };

  // =========================================================================================== game: if we guess wrong both ways, what do we do tomorrow?
  CF.scenes.game = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'game');
      this.C = { game: T('เกมสั้น'), wrong: T('เดาผิด'), close: T('ปิดรอบ'), back: T('กลับไปรับจอง', 'แบบเดิม'), kept: T('นัดไปแล้ว'), next: T('มื้อถัดไป') };
      const st = (cls, n, t, c) => '<div class="card ' + cls + '" style="width:' + (V ? 880 : 520) + 'px;padding:12px 22px 16px;background:' + c + '"><p style="font-weight:700;font-size:26px;color:var(--ink2)">' + n + '</p><p style="font-weight:700;font-size:' + (V ? 34 : 38) + 'px;line-height:1.25">' + t + '</p></div>';
      host.insertAdjacentHTML('beforeend', '<p class="pill gm-n" style="font-size:36px">เกมสั้น ๆ · ถ้าเดาผิด</p>' +
        '<p class="sticker gm-q" style="font-size:' + (V ? 34 : 42) + 'px;white-space:normal;width:' + (V ? 880 : 1300) + 'px;text-align:center">“สมมติว่าผมเดาผิดทั้งสองทาง พรุ่งนี้เช้าเราต้องทำอะไรบ้าง?”</p>' +
        st('gm-a', 'ถ้าแบ่งรอบแล้วลูกค้าไม่สะดวก', '🔁 ปิดรอบใหม่ → กลับไปรับจองแบบเดิม', '#E3F3EA') + st('gm-b', 'คนที่นัดไปแล้ว', '🤝 ร้านยังต้องรักษาเวลาให้เขา', '#FFF4E3') + st('gm-c', 'พอถึงมื้อถัดไป', '▶️ เริ่มใหม่ได้', '#E3EEFB'));
      Object.assign(this, { n: q(host, '.gm-n'), qq: q(host, '.gm-q'), a: q(host, '.gm-a'), b: q(host, '.gm-b'), c: q(host, '.gm-c') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.slam(this.qq, t, C.game - 0.4, V ? mid(540, 560) : mid(960, 440), -2, 1.5);
      const P = V ? [[540, 780], [540, 960], [540, 1130]] : [[420, 700], [960, 760], [1500, 700]], T0 = [C.close, C.kept, C.next];
      [this.a, this.b, this.c].forEach((e, i) => CF.pop(e, t, T0[i] - 0.5, undefined, mid(P[i][0], P[i][1]), [-1, 1, -1][i]));
    },
  };

  // =========================================================================================== cost: what you pay if the stove does not help
  CF.scenes.cost = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'cost');
      this.C = { quote: T('ใบเสนอราคา'), room: T('เผื่อที่'), inst: T('ติดตั้ง'), ret: T('ยกกลับไปคืน', 'คืน'), fee: T('ค่าขน'), nod: T('พยักหน้า'), full: T('ทำงานเต็ม', 'เตากำลัง') };
      host.insertAdjacentHTML('beforeend', '<p class="pill cs-n" style="font-size:36px">ใบเสนอราคาเตา</p>' +
        ['📐 ต้องเผื่อที่', '🔧 ต้องติดตั้ง', '↩️ ใช้แล้วคิวไม่สั้นลง → ยกกลับไปคืน'].map((s, i) => '<p class="note ' + ['', 'blue', 'pink'][i] + ' cs-i' + i + '" style="font-size:' + (V ? 34 : 40) + 'px">' + s + '</p>').join('') +
        '<p class="stamp cs-f" style="font-size:' + (V ? 36 : 46) + 'px;white-space:normal;width:' + (V ? 900 : 1100) + 'px;text-align:center">ค่าขน + ค่าติดตั้ง จ่ายไปแล้ว ขอคืนไม่ได้</p>' +
        '<p class="sticker cs-q" style="font-size:' + (V ? 34 : 42) + 'px;white-space:normal;width:' + (V ? 880 : 1300) + 'px;text-align:center">เจ้าของร้านอยากรู้ก่อน: ตอนคิวยาว เตากำลังทำงานเต็มจริงไหม?</p>');
      Object.assign(this, { n: q(host, '.cs-n'), is: [0, 1, 2].map((i) => q(host, '.cs-i' + i)), f: q(host, '.cs-f'), qq: q(host, '.cs-q') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, C.quote - 0.4, undefined, at(L.tx, L.ty - 10), -2);
      const P = V ? [[540, 560], [540, 690], [540, 820]] : [[620, 450], [1160, 450], [1500, 600]], T0 = [C.room, C.inst, C.ret];
      this.is.forEach((e, i) => CF.pop(e, t, T0[i] - 0.4, undefined, mid(P[i][0], P[i][1]), [-2, 2, -1][i]));
      CF.slam(this.f, t, C.fee - 0.5, V ? mid(540, 1010) : mid(960, 760), -2, 1.5);
      CF.slam(this.qq, t, C.full - 0.6, V ? mid(540, 1250) : mid(960, 930), -2, 1.5);
    },
  };

  // =========================================================================================== rule: how fast can we undo, and who pays?
  CF.scenes.rule = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'rule');
      this.C = { ask: T('ย้อนกลับได้เร็วแค่ไหน', 'ถ้าเลือกผิด'), who: T('ใครต้องจ่าย', 'ต้องจ่ายอะไร'), small: T('ในวงเล็ก', 'ลองได้'), near: T('คนใกล้งาน'), hard: T('ถอยยาก'), proof: T('ขอหลักฐาน'), log: T('จดทั้งเวลา', 'ทีมครัว') };
      const row = (a, b) => '<p style="margin-top:4px;font-weight:600;font-size:' + (V ? 24 : 28) + 'px;line-height:1.3"><span style="color:var(--ink2)">' + a + '</span> ' + b + '</p>';
      host.insertAdjacentHTML('beforeend', '<p class="pill ru-n" style="font-size:36px">Reversible vs Irreversible</p>' +
        '<p class="sticker ru-q" style="font-size:' + (V ? 32 : 40) + 'px;white-space:normal;width:' + (V ? 880 : 1300) + 'px;text-align:center">ถ้าเลือกผิด ย้อนกลับได้เร็วแค่ไหน? ใครต้องจ่ายอะไร?</p>' +
        OPT.map((o, i) => '<div class="card ru-o' + i + '" style="width:' + (V ? 880 : 760) + 'px;padding:10px 22px 14px;background:' + o.c + '"><p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px">' + o.h + ' <span style="font-size:' + (V ? 24 : 28) + 'px;color:var(--main)">· ' + o.tag + '</span></p>' + row('ถ้าเลือกผิด:', o.wrong) + row('ใครตัดสินใจ:', o.who) + row('หลักฐาน/วันทบทวน:', o.proof) + '</div>').join(''));
      Object.assign(this, { n: q(host, '.ru-n'), qq: q(host, '.ru-q'), os: [0, 1].map((i) => q(host, '.ru-o' + i)) });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.slam(this.qq, t, C.ask - 0.4, V ? mid(540, 540) : mid(960, 420), -2, 1.5);
      CF.pop(this.os[0], t, C.small - 0.5, undefined, V ? mid(540, 820) : mid(520, 680), -1);
      CF.pop(this.os[1], t, C.hard - 0.5, undefined, V ? mid(540, 1170) : mid(1400, 680), 1);
    },
  };

  // =========================================================================================== trial: two volunteer pickup windows over two lunches
  CF.scenes.trial = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'trial');
      this.C = { two: T('รอบรับสองช่วง', 'สองช่วง'), vol: T('สมัครใจ'), days: T('สองวัน'), look: T('หลังมื้อที่สอง', 'ดูผล'), over: T('เกินเป้า'), stop: T('หยุดเพิ่มยอด'), keep: T('รักษานัด'), ten: T('สิบนาที') };
      host.insertAdjacentHTML('beforeend', '<p class="pill tr-n" style="font-size:36px">ทดลองก่อน · วงเล็ก</p>' +
        '<p class="note green tr-a" style="font-size:' + (V ? 34 : 40) + 'px">🕐🕑 รอบรับสองช่วง</p><p class="note blue tr-b" style="font-size:' + (V ? 34 : 40) + 'px">🙋 เฉพาะคนที่สมัครใจ</p><p class="note tr-c" style="font-size:' + (V ? 34 : 40) + 'px">🍽️ มื้อเที่ยง 2 วัน</p>' +
        '<p class="sticker tr-d" style="font-size:' + (V ? 34 : 42) + 'px">ดูผลหลังมื้อที่สอง</p>' +
        '<div class="card tr-r" style="width:' + (V ? 880 : 1100) + 'px;padding:12px 24px 16px;background:#FBE6E1"><p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px">ถ้าคนหน้าร้านรอเกินเป้า</p><p style="font-weight:600;font-size:' + (V ? 28 : 34) + 'px;line-height:1.35">→ หยุดเพิ่มยอดในรอบที่เต็ม · รักษานัดที่รับไว้แล้ว</p></div>' +
        '<p class="stamp green tr-t" style="font-size:' + (V ? 34 : 44) + 'px">เกณฑ์เดิมยังอยู่: 10 นาที จากเริ่มเข้าคิวถึงได้รับอาหาร</p>');
      Object.assign(this, { n: q(host, '.tr-n'), a: q(host, '.tr-a'), b: q(host, '.tr-b'), c: q(host, '.tr-c'), d: q(host, '.tr-d'), r: q(host, '.tr-r'), t: q(host, '.tr-t') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.two - 0.4, undefined, V ? mid(300, 560) : mid(420, 430), -2);
      CF.pop(this.b, t, C.vol - 0.4, undefined, V ? mid(760, 660) : mid(960, 430), 2);
      CF.pop(this.c, t, C.days - 0.4, undefined, V ? mid(330, 780) : mid(1450, 430), -1);
      CF.pop(this.d, t, C.look - 0.4, undefined, V ? mid(700, 900) : mid(960, 580), 2);
      CF.pop(this.r, t, C.over - 0.5, undefined, V ? mid(540, 1090) : mid(960, 740), -1);
      slamO(this.t, t, C.ten - 0.6, 1e9, V ? mid(540, 1320) : mid(960, 930), -2, 1.5);
      if (V) { this.t.style.whiteSpace = 'normal'; this.t.style.width = '900px'; this.t.style.textAlign = 'center'; }
    },
  };

  // =========================================================================================== close: the screen has a time for every order
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close');
      this.C = { scr: T('ชี้หน้าจอ', 'มีเวลาทุกออเดอร์'), six: T('โต๊ะหก'), btn: T('ปุ่มรับออเดอร์', 'กดปุ่ม'), where: T('นาทีนั้นไปอยู่ไหน', 'ไปอยู่ไหน'), two: T('สองแบบพร้อมกัน', 'จับเวลา'), see: T('ดูวิธี'), name: T('เข็มทิศ') };
      host.insertAdjacentHTML('beforeend', '<p class="pill cl-t" style="font-size:' + (V ? 34 : 36) + 'px">ก่อนลอง</p>' +
        '<div class="card cl-s" style="width:' + (V ? 560 : 560) + 'px;padding:12px 20px 16px;background:#fff"><p style="font-weight:600;font-size:24px;color:var(--ink2)">🖥️ จอรับออเดอร์</p><p style="font-weight:700;font-size:' + (V ? 34 : 38) + 'px">มีเวลาทุกออเดอร์</p></div>' +
        '<p class="note pink cl-6" style="font-size:' + (V ? 38 : 44) + 'px">🪑 โต๊ะ 6 ยืนรอ…</p>' +
        '<p class="sticker cl-b" style="font-size:' + (V ? 34 : 42) + 'px">🔘 กดปุ่มรับออเดอร์</p>' +
        '<p class="note cl-w" style="font-size:' + (V ? 34 : 40) + 'px;white-space:normal;width:' + (V ? 880 : 1200) + 'px;text-align:center">ถ้าเขายืนรอก่อนหนูกดปุ่ม… นาทีนั้นไปอยู่ไหน?</p>' +
        '<p class="stamp green cl-x" style="font-size:' + (V ? 36 : 46) + 'px">พรุ่งนี้: จับเวลาสองแบบพร้อมกัน</p>' +
        nextCard(V, 'cl-next', 'Goodhart\'s Law', 'เลขบนจอสวยขึ้น แต่คนยังรอเท่าเดิม?') + siteBlock(V, 'Decision Making · Jeff Bezos (Type 1 / Type 2)'));
      Object.assign(this, { t: q(host, '.cl-t'), s: q(host, '.cl-s'), six: q(host, '.cl-6'), b: q(host, '.cl-b'), w: q(host, '.cl-w'), x: q(host, '.cl-x'), next: q(host, '.cl-next') }, siteEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.see - 0.3;
      CF.pop(this.t, t, 0.1, out, at(L.tx, L.ty - 10), -2);
      CF.pop(this.s, t, C.scr - 0.5, out, V ? mid(540, 560) : mid(620, 450), -2);
      CF.pop(this.six, t, C.six - 0.4, out, V ? mid(540, 740) : mid(1400, 450), 2);
      CF.pop(this.b, t, C.btn - 0.4, out, V ? mid(540, 890) : mid(620, 640), -1);
      CF.slam(this.w, t, C.where - 0.6, V ? mid(540, 1080) : mid(960, 800), -2, 1.5); fade(this.w, seg(t, out, out + 0.25));
      slamO(this.x, t, C.two - 0.6, out, V ? mid(540, 1260) : mid(960, 960), -2, 1.5);
      if (V) { this.x.style.whiteSpace = 'normal'; this.x.style.width = '900px'; this.x.style.textAlign = 'center'; }
      CF.pop(this.next, t, C.see - 0.1, undefined, V ? mid(540, 560) : mid(1380, 330), -2);
      siteRender(this, t, V, C.see, C.name);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
