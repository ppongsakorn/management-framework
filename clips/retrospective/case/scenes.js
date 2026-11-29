/* Retrospective, episode 23 of the restaurant series (docs/videos/series.md). Scenes per ContentWriter's production script v1.
   Opens on the chef lifting the first card off the new rail, everyone writes quietly (better / stuck / wondering), two servers each
   thought the other had taken it, ONE change is chosen (whoever takes the food to serve flips the card), the head of front of house
   tracks the time from ready to table after the next lunch. No claim of success. The last scene is one office customer's message
   (twenty sets next Friday), cut before the owner answers: not table six, no order taken, no sales figure. Cues are spoken words. */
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
  const card = (cls, w, bg, inner) => '<div class="card ' + cls + '" style="width:' + w + 'px;padding:12px 22px 16px;background:' + bg + '">' + inner + '</div>';
  const quote = (cls, who, txt, bg, V, w) => card(cls, w || (V ? 880 : 560), bg, '<p style="font-weight:700;font-size:24px;color:var(--ink2)">' + who + '</p><p style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px;line-height:1.3">' + txt + '</p>');
  // =========================================================================================== hook: the chef lifts the first card off the new rail
  CF.scenes.hook = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'hook');
      this.C = { q: T('ถึงโต๊ะเร็วขึ้นไหม', 'อาหารถึงโต๊ะ'), card: T('หยิบบัตรใบแรก', 'หลังเก็บร้าน'), see: T('ทุกคนหันมาเห็น'), look: T('มองหน้ากัน'), yes: T('เห็นทั้งคู่', 'เห็นค่ะพี่') };
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'hk-tape') +
        '<p class="sticker hk-q" style="font-size:' + (V ? 40 : 54) + 'px;white-space:normal;width:' + (V ? 900 : 1600) + 'px;text-align:center">บัตรผมไปเร็วขึ้น แล้วอาหารถึงโต๊ะเร็วขึ้นไหม?</p>' +
        card('hk-c', V ? 480 : 520, '#E3F3EA', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">หัวหน้าครัว · หลังเก็บร้าน</p><p style="font-weight:700;font-size:' + (V ? 34 : 40) + 'px">🟢 หยิบบัตรใบแรก ออกจากรางใหม่</p>') +
        '<p class="note blue hk-s" style="font-size:' + (V ? 32 : 38) + 'px">“ตอนผมวาง ทุกคนหันมาเห็นเลยนะ”</p>' +
        '<p class="note pink hk-y" style="font-size:' + (V ? 32 : 38) + 'px">🙂🙂 คนเสิร์ฟสองคนมองหน้ากัน: “เห็นค่ะพี่ เห็นทั้งคู่เลย”</p>');
      Object.assign(this, { tape: q(host, '.hk-tape'), qq: q(host, '.hk-q'), c: q(host, '.hk-c'), s: q(host, '.hk-s'), y: q(host, '.hk-y') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.slam(this.qq, t, 0.2, V ? mid(540, 480) : mid(960, 330), -2, 1.6);
      CF.pop(this.c, t, C.card - 0.5, undefined, V ? mid(540, 720) : mid(520, 600), -1);
      CF.pop(this.s, t, C.see - 0.5, undefined, V ? mid(540, 940) : mid(1380, 560), 2);
      CF.pop(this.y, t, C.look - 0.4, undefined, V ? mid(540, 1120) : mid(1250, 760), -1);
    },
  };

  // =========================================================================================== write: three headings, the owner writes too
  CF.scenes.write = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'write');
      this.C = { sit: T('เลื่อนเก้าอี้'), ppl: T('คนรับออเดอร์'), h: [T('อะไรดีขึ้น'), T('อะไรยังติด'), T('ยังสงสัย', 'ที่ยังสงสัย')], me: T('ขอให้ผมเขียนด้วย'), own: T('เสียงตัวเอง') };
      const H3 = [['😊 ดีขึ้น', '#E3F3EA'], ['🧱 ยังติด', '#FBE6E1'], ['❓ ยังสงสัย', '#FFF4E3']];
      host.insertAdjacentHTML('beforeend', '<p class="pill wr-n" style="font-size:36px">ทบทวนมื้อเที่ยง · เขียนก่อน</p><p class="note wr-p" style="font-size:' + (V ? 32 : 40) + 'px">🧑‍💼 คนรับออเดอร์ · 🧑‍🍳 คนครัว · 🙋 คนเสิร์ฟ</p>' +
        H3.map((h, i) => card('wr-h' + i, V ? 880 : 520, h[1], '<p style="font-weight:700;font-size:' + (V ? 34 : 40) + 'px">' + h[0] + '</p><p style="font-weight:600;font-size:26px;color:var(--ink2)">…</p>')).join('') +
        '<p class="sticker wr-m" style="font-size:' + (V ? 32 : 40) + 'px;white-space:normal;width:' + (V ? 880 : 1300) + 'px;text-align:center">เจ้าของร้านขอเขียนด้วย — ไม่งั้นพูดคนแรกแล้วได้ยินแต่เสียงตัวเอง</p>');
      Object.assign(this, { n: q(host, '.wr-n'), p: q(host, '.wr-p'), hs: [0, 1, 2].map((i) => q(host, '.wr-h' + i)), m: q(host, '.wr-m') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, C.sit - 0.4, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.p, t, C.ppl - 0.4, undefined, V ? mid(540, 560) : mid(960, 430), -1);
      this.hs.forEach((e, i) => CF.pop(e, t, C.h[i] - 0.5, undefined, V ? mid(540, 740 + i * 150) : mid(330 + i * 630, 640), [-1, 1, -1][i]));
      CF.slam(this.m, t, C.me - 0.5, V ? mid(540, 1260) : mid(960, 900), -2, 1.5);
    },
  };

  // =========================================================================================== read: the card is still face up
  CF.scenes.read = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'read');
      this.C = { k: T('ดีขึ้นตรง'), s: T('เห็นบัตรแล้วค่ะ'), o: T('ผมกำลังเอาของไปให้', 'ยกมือ'), look: T('หันไปมองบัตร'), face: T('วางหงาย', 'ท่าเดิม') };
      host.insertAdjacentHTML('beforeend', '<p class="pill rd-n" style="font-size:36px">ผลัดกันอ่านทีละใบ</p>' +
        quote('rd-a', '😊 หัวหน้าครัว', '“ดีขึ้นตรงไม่ต้องเดินออกมาโบกบัตร”', '#E3F3EA', V, V ? 880 : 760) +
        quote('rd-b', '🧱 คนเสิร์ฟ คนที่ 1', '“เห็นบัตรแล้วค่ะ แต่เห็นพี่อีกคนเดินผ่านราง เลยนึกว่าพี่รับแล้ว”', '#FBE6E1', V, V ? 880 : 760) +
        quote('rd-c', '🧱 คนเสิร์ฟ คนที่ 2', '“ผมกำลังเอาของไปให้ลูกค้าที่จองครับ ก็เห็นเรายืนอยู่ เลยนึกว่าเรารับ”', '#FBE6E1', V, V ? 880 : 760) +
        card('rd-f', V ? 560 : 560, '#fff', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">บัตรบนราง</p><p style="font-weight:700;font-size:' + (V ? 34 : 40) + 'px">🟢 พร้อมเสิร์ฟ (หงายท่าเดิม)</p>'));
      Object.assign(this, { n: q(host, '.rd-n'), a: q(host, '.rd-a'), b: q(host, '.rd-b'), c: q(host, '.rd-c'), f: q(host, '.rd-f') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.k - 0.5, undefined, V ? mid(540, 570) : mid(520, 470), -1);
      CF.pop(this.b, t, C.s - 0.5, undefined, V ? mid(540, 770) : mid(1400, 470), 1);
      CF.pop(this.c, t, C.o - 0.6, undefined, V ? mid(540, 990) : mid(520, 740), -1);
      CF.pop(this.f, t, C.look - 0.5, undefined, V ? mid(540, 1210) : mid(1400, 760), 2);
    },
  };

  // =========================================================================================== vote: the group with the most votes
  CF.scenes.vote = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'vote');
      this.C = { log: T('บันทึกเวลา'), stick: T('แปะโน้ต'), vote: T('โหวต'), most: T('ได้เสียงมาก', 'กลุ่มที่ได้'), q: T('ตั้งคำถามได้แคบ', 'แคบพอ'), one: T('มื้อเดียว') };
      host.insertAdjacentHTML('beforeend', '<p class="pill vt-n" style="font-size:36px">จัดกลุ่ม แล้วโหวต</p>' +
        card('vt-l', V ? 880 : 760, '#fff', '<p style="font-weight:700;font-size:' + (V ? 28 : 34) + 'px">📒 บันทึกเวลา: บางใบคนเห็นทันที แต่อาหารยังรออยู่ที่จุดส่ง</p>') +
        card('vt-a', V ? 880 : 760, '#FBE6E1', '<p style="font-weight:700;font-size:' + (V ? 34 : 42) + 'px">“เห็นแล้ว แต่ไม่รู้ว่าใครรับ” <span class="vt-d" style="opacity:0">🔴🔴🔴🔴</span></p>') +
        card('vt-b', V ? 880 : 760, '#E3F3EA', '<p style="font-weight:700;font-size:' + (V ? 30 : 36) + 'px">“ไม่ต้องเดินมาโบกบัตรแล้ว” <span class="vt-e" style="opacity:0">🔴</span></p>') +
        '<p class="stamp green vt-s" style="font-size:' + (V ? 34 : 44) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center">คำถามแคบพอ ที่จะลองตอบในมื้อเดียว</p>');
      Object.assign(this, { n: q(host, '.vt-n'), l: q(host, '.vt-l'), a: q(host, '.vt-a'), b: q(host, '.vt-b'), d: q(host, '.vt-d'), e: q(host, '.vt-e'), s: q(host, '.vt-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.l, t, C.log - 0.5, undefined, V ? mid(540, 580) : mid(520, 470), -1);
      CF.pop(this.a, t, C.stick - 0.5, undefined, V ? mid(540, 790) : mid(1400, 470), 1);
      CF.pop(this.b, t, C.stick + 0.1, undefined, V ? mid(540, 960) : mid(520, 700), -1);
      this.e.style.opacity = seg(t, C.vote, C.vote + 0.2).toFixed(2); this.d.style.opacity = seg(t, C.most - 0.2, C.most + 0.3).toFixed(2);
      CF.slam(this.s, t, C.q - 0.5, V ? mid(540, 1200) : mid(1400, 880), -2, 1.5);
    },
  };

  // =========================================================================================== pick: one change, an owner, a review day, no result yet
  CF.scenes.pick = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'pick');
      this.C = { flip: T('พลิกบัตรให้ดู', 'พรุ่งนี้ใครรับ'), one: T('เปลี่ยนอย่างเดียว'), rail: T('คงรางเดิมไว้'), log: T('จดเวลา'), after: T('หลังมื้อเที่ยงพรุ่งนี้', 'พรุ่งนี้จะกลับมา'), shorter: T('สั้นลงจริงไหม', 'สั้นลง') };
      const row = (a, b, c, bg) => card('pk-' + c, V ? 880 : 760, bg, '<p style="font-weight:700;font-size:24px;color:var(--ink2)">' + a + '</p><p style="font-weight:700;font-size:' + (V ? 28 : 34) + 'px;line-height:1.3">' + b + '</p>');
      host.insertAdjacentHTML('beforeend', '<p class="pill pk-n" style="font-size:36px">เปลี่ยนเรื่องเดียว</p>' +
        row('👀 สิ่งที่เห็น', 'เห็นบัตร แต่ต่างคนต่างคิดว่าอีกคนรับ', 'a', '#FBE6E1') + row('🧪 เปลี่ยนหนึ่งอย่าง', 'ใครรับงานยกไปเสิร์ฟ คนนั้นพลิกบัตร (พร้อมเสิร์ฟ → มีคนรับแล้ว) · คงรางเดิม', 'b', '#E3F3EA') + row('👩‍💼 คนติดตาม', 'หัวหน้าร้านจดเวลาอาหารพร้อม → ถึงมือลูกค้า เหมือนเดิม', 'c', '#E3EEFB') + row('📅 วันทบทวน', 'หลังมื้อเที่ยงพรุ่งนี้ ดูว่าอาหารรอที่จุดส่งสั้นลงจริงไหม', 'd', '#FFF4E3') +
        '<p class="stamp pk-s" style="font-size:' + (V ? 32 : 42) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center">ยังไม่มีผล · ยังไม่พูดว่าได้ผล</p>');
      Object.assign(this, { n: q(host, '.pk-n'), a: q(host, '.pk-a'), b: q(host, '.pk-b'), c: q(host, '.pk-c'), d: q(host, '.pk-d'), s: q(host, '.pk-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      const P = V ? [[540, 540], [540, 720], [540, 900], [540, 1070]] : [[520, 450], [1400, 450], [520, 680], [1400, 680]], T0 = [0.3, C.flip - 0.3, C.log - 0.4, C.after - 0.4];
      [this.a, this.b, this.c, this.d].forEach((e, i) => CF.pop(e, t, T0[i], undefined, mid(P[i][0], P[i][1]), [-1, 1, -1, 1][i]));
      CF.slam(this.s, t, C.shorter - 0.5, V ? mid(540, 1250) : mid(960, 900), -2, 1.5);
    },
  };

  // =========================================================================================== close: a message from an office, cut before the answer
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close');
      this.C = { name: T('เรโทรสเปกทีฟ', 'นี่คือ'), tell: T('เล่าว่าเกิดอะไรขึ้น'), one: T('สิ่งเดียวที่จะเปลี่ยน', 'สิ่งเดียว'), back: T('นัดกลับมาดูผล'), phone: T('โทรศัพท์ก็สว่าง', 'สว่างขึ้น'), msg: T('ข้อความจากลูกค้า'), twenty: T('ยี่สิบชุด'), site: T('ดูวิธี'), nm: T('เข็มทิศ') };
      host.insertAdjacentHTML('beforeend', '<p class="t red cl-h" style="font-size:' + (V ? 84 : 112) + 'px;line-height:1.05">Retrospective</p>' +
        '<p class="note cl-s" style="font-size:' + (V ? 32 : 38) + 'px">เล่าว่าเกิดอะไรขึ้น → เลือกสิ่งเดียวที่จะเปลี่ยน → นัดกลับมาดูผล</p>' +
        card('cl-m', V ? 760 : 900, '#fff', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">📱 ข้อความจากลูกค้าที่ออฟฟิศ (ลูกค้ารายหนึ่ง)</p><p style="font-weight:700;font-size:' + (V ? 34 : 42) + 'px;line-height:1.3">“ศุกร์หน้าที่ออฟฟิศมีประชุม ถ้าสั่งยี่สิบชุด ร้านรับไหวไหมครับ?”</p>') +
        '<p class="t cl-d" style="font-size:' + (V ? 70 : 90) + 'px">…</p>' + siteBlock(V, 'Agile'));
      Object.assign(this, { h: q(host, '.cl-h'), s: q(host, '.cl-s'), m: q(host, '.cl-m'), d: q(host, '.cl-d') }, siteEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.site - 0.3;
      CF.slam(this.h, t, C.name - 0.2, out, V ? at(L.tx, L.ty - 20) : at(L.tx, L.ty - 60), -2, 1.5);
      CF.pop(this.s, t, C.tell - 0.5, out, V ? mid(540, 660) : mid(960, 470), -1);
      CF.pop(this.m, t, C.msg - 0.5, out, V ? mid(540, 920) : mid(620, 700), 1);
      CF.pop(this.d, t, C.twenty + 1.2, out, V ? mid(540, 1170) : mid(1500, 860), 0);
      siteRender(this, t, V, C.site, C.nm);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
