/* Feedback Loop, episode 27 of the restaurant series (docs/videos/series.md). Scenes per ContentWriter's production script v1 (EP27).
   Numbers are the story's own: 10 + 10 = 20 sets in two pickups, second pickup leaves 12:14 and reaches the room at 12:24 (told by the
   meeting organiser, kept apart from the shop clock). The new message is only tried, its result is not known yet; the repeat booking is
   one booking, no profit figure, no conclusion about a new branch. Cues are spoken words. */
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

  const note = (cls, text, size, tone) => '<p class="note ' + (tone || '') + ' ' + cls + '" style="font-size:' + size + 'px;max-width:' + (size < 35 && size >= 30 ? 880 : 920) + 'px;width:max-content">' + text + '</p>';
  const hd = (a, b, bg, w) => card('', w, bg, '<p style="font-weight:700;font-size:24px;color:var(--ink2)">' + a + '</p><p style="font-weight:700;font-size:30px;line-height:1.3">' + b + '</p>');
  // =========================================================================================== hook: "tasty" is not yet "will order again"
  CF.scenes.hook = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'hook');
      this.C = { msg: T('อร่อยครับ', 'ขอบคุณมาก'), next: T('ศุกร์หน้า'), twenty: T('ยี่สิบกล่อง', 'ยี่สิบ'), wait: T('เดี๋ยวก่อน'), who: T('คนที่พิมพ์', 'พิมพ์คำว่าอร่อย'), box: T('รับกล่อง', 'ลงมารับ') };
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'hk-tape') +
        card('hk-m', V ? 760 : 700, '#fff', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">📱 แชตหลังประชุม (ลูกค้ารายหนึ่ง)</p><p style="font-weight:700;font-size:' + (V ? 40 : 48) + 'px;line-height:1.25">“อร่อยครับ ขอบคุณมาก”</p>') +
        card('hk-s', V ? 600 : 560, '#FFF4E3', '<p style="font-weight:700;font-size:26px;color:var(--ink2)">ตารางจอง</p><p style="font-weight:700;font-size:' + (V ? 36 : 40) + 'px">ศุกร์หน้า · ____</p>') +
        note('hk-n', '✋ “เดี๋ยวก่อนพี่ คนที่พิมพ์คำว่าอร่อย เป็นคนลงมารับกล่องด้วยหรือเปล่า?”', V ? 32 : 38, 'blue') +
        '<p class="sticker hk-q" style="font-size:' + (V ? 38 : 50) + 'px;white-space:normal;width:' + (V ? 900 : 1500) + 'px;text-align:center">เขาบอกว่าอร่อย แล้วศุกร์หน้าจะสั่งไหม?</p>');
      Object.assign(this, { tape: q(host, '.hk-tape'), m: q(host, '.hk-m'), s: q(host, '.hk-s'), n: q(host, '.hk-n'), qq: q(host, '.hk-q') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.pop(this.m, t, 0.1, undefined, V ? mid(540, 520) : mid(560, 450), -1);
      CF.pop(this.s, t, C.next - 0.4, undefined, V ? mid(540, 800) : mid(1400, 450), 2);
      CF.pop(this.n, t, C.wait - 0.3, undefined, V ? mid(540, 1060) : mid(1180, 720), 1);
      CF.slam(this.qq, t, C.who - 0.5, V ? mid(540, 1290) : mid(960, 900), -2, 1.5);
    },
  };

  // =========================================================================================== card: what the ticket can tell (and the customer's own answer)
  CF.scenes.card = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'card');
      this.C = { ok: T('ยืนยันยี่สิบชุด', 'ยี่สิบชุด'), t1: T('สิบเอ็ดโมงห้าสิบ'), t2: T('เที่ยงสิบสี่'), ask: T('ชุดสุดท้ายขึ้นถึงห้อง', 'ถึงห้องทันไหม'), ans: T('เที่ยงยี่สิบสี่'), why: T('อะไรทำให้พี่', 'วิ่งลงมา') };
      host.insertAdjacentHTML('beforeend', '<p class="pill cd-n" style="font-size:36px">สิ่งที่บัตรบอกได้</p>' +
        hd('🎫 รอบแรก · นาฬิการ้าน', '10 ชุด · ออก 11:50', '#E3EEFB', V ? 760 : 700).replace('class="card ', 'class="card cd-a ') +
        hd('🎫 รอบสอง · นาฬิการ้าน', '10 ชุด · ออก 12:14', '#E3EEFB', V ? 760 : 700).replace('class="card ', 'class="card cd-b ') +
        hd('📞 คำตอบจากคนจัดประชุม (ไม่ใช่นาฬิการ้าน)', 'ถึงห้อง 12:24 · คนจัดประชุมแจ้ง', '#E3F3EA', V ? 840 : 820).replace('class="card ', 'class="card cd-c ') +
        '<p class="sticker cd-q" style="font-size:' + (V ? 34 : 44) + 'px;white-space:normal;width:' + (V ? 900 : 1500) + 'px;text-align:center">อะไรทำให้พี่ต้องวิ่งลงมาข้างล่างเองล่ะ?</p>');
      Object.assign(this, { n: q(host, '.cd-n'), a: q(host, '.cd-a'), b: q(host, '.cd-b'), c: q(host, '.cd-c'), qq: q(host, '.cd-q') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.t1 - 0.5, undefined, V ? mid(540, 620) : mid(520, 470), -1);
      CF.pop(this.b, t, C.t2 - 0.5, undefined, V ? mid(540, 830) : mid(1400, 470), 1);
      CF.pop(this.c, t, C.ans - 0.5, undefined, V ? mid(540, 1060) : mid(960, 720), -1);
      CF.slam(this.qq, t, C.why - 0.4, V ? mid(540, 1290) : mid(960, 900), -2, 1.5);
    },
  };

  // =========================================================================================== walk: listen to the person who has to walk
  CF.scenes.walk = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'walk');
      this.C = { me: T('ผมลงไปรับรอบสอง', 'ลงไปรับ'), lift: T('ตอนลงลิฟต์', 'ลงลิฟต์'), chat1: T('ชื่อคนรับอยู่ในแชตหนึ่ง', 'แชตหนึ่ง'), chat2: T('เวลานัดอยู่อีกแชตหนึ่ง', 'อีกแชต'), count: T('นับกล่อง'), call: T('โทรถามใคร') };
      host.insertAdjacentHTML('beforeend', '<p class="pill wk-n" style="font-size:36px">ฟังคนที่ต้องเดิน</p>' +
        card('wk-l', V ? 840 : 700, '#E3F3EA', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">ฝั่งร้าน</p><p style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px;line-height:1.3">✅ รายการเรียงถูกแล้ว<br>รอบ 1 · 10 ชุด · รอบ 2 · 10 ชุด</p>') +
        card('wk-p', V ? 840 : 700, '#fff', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">📱 มือถือคนรับ (เพื่อนของคนจัดประชุม)</p><p class="wk-c1" style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px;margin-top:6px">💬 แชต 1 · ชื่อคนรับ</p><p class="wk-c2" style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px;margin-top:6px;opacity:0">💬 แชต 2 · เวลานัด</p>') +
        note('wk-q', '🛗 “ผมรับกี่กล่อง?” — ต้องสลับแชตหาเวลา', V ? 32 : 38, 'pink') +
        note('wk-r', '🧮 ตอนนั้นหัวหน้าร้านมัวนับกล่องให้ครบสิบ เลยไม่ได้ยินว่าอีกฝ่ายต้องโทรถามใคร', V ? 30 : 36, ''));
      Object.assign(this, { n: q(host, '.wk-n'), l: q(host, '.wk-l'), p: q(host, '.wk-p'), c2: q(host, '.wk-c2'), qq: q(host, '.wk-q'), r: q(host, '.wk-r') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.l, t, C.me - 0.3, undefined, V ? mid(540, 600) : mid(520, 470), -1);
      CF.pop(this.p, t, C.lift - 0.4, undefined, V ? mid(540, 830) : mid(1400, 470), 1);
      this.c2.style.opacity = seg(t, C.chat2 - 0.2, C.chat2 + 0.15).toFixed(2);
      CF.pop(this.qq, t, C.lift + 0.2, undefined, V ? mid(540, 1050) : mid(1400, 700), -1);
      CF.pop(this.r, t, C.count - 0.5, undefined, V ? mid(540, 1250) : mid(960, 880), 1);
    },
  };

  // =========================================================================================== msg: change one thing that can be followed
  CF.scenes.msg = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'msg');
      this.C = { type: T('ลองพิมพ์ข้อความใหม่', 'ข้อความใหม่'), pin: T('ปักหมุด'), reply: T('แบบนี้ผมส่งต่อ', 'ส่งต่อให้น้อง'), jot: T('จดข้างบัตร', 'หัวหน้าร้านจด'), next: T('รอบหน้า'), stamp: T('เปิดดูจากข้อความนี้', 'ได้เลยไหม') };
      host.insertAdjacentHTML('beforeend', '<p class="pill mg-n" style="font-size:36px">เปลี่ยนสิ่งเดียวที่ตามผลได้</p>' +
        card('mg-m', V ? 880 : 820, '#fff', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">✍️ ข้อความใหม่ (ร่างของหัวหน้าร้าน) <span class="mg-pin" style="opacity:0">📌 ปักหมุด</span></p><p style="font-weight:700;font-size:' + (V ? 30 : 36) + 'px;line-height:1.35">รอบแรก · 10 ชุด · 11:50 · คนรับชื่ออะไร<br>รอบสอง · 10 ชุด · 12:15 · คนรับชื่ออะไร</p>') +
        note('mg-r', '💬 “แบบนี้ผมส่งต่อให้น้องได้เลยครับ”', V ? 34 : 40, 'blue') +
        card('mg-t', V ? 880 : 760, '#FFF4E3', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">🎫 จดข้างบัตร · รอบหน้า</p><p style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px;line-height:1.3">ถามคนรับทั้งสองคนว่า เปิดดูจากข้อความนี้ได้เลยไหม?</p>') +
        '<p class="stamp mg-s" style="font-size:' + (V ? 34 : 44) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center">ยังไม่รู้ผล · ต้องถามหลังใช้จริง</p>');
      Object.assign(this, { n: q(host, '.mg-n'), m: q(host, '.mg-m'), pin: q(host, '.mg-pin'), r: q(host, '.mg-r'), t: q(host, '.mg-t'), s: q(host, '.mg-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.m, t, C.type - 0.4, undefined, V ? mid(540, 600) : mid(520, 500), -1);
      this.pin.style.opacity = seg(t, C.pin - 0.2, C.pin + 0.2).toFixed(2);
      CF.pop(this.r, t, C.reply - 0.5, undefined, V ? mid(540, 830) : mid(1400, 500), 1);
      CF.pop(this.t, t, C.jot - 0.4, undefined, V ? mid(540, 1030) : mid(960, 720), -1);
      CF.slam(this.s, t, C.stamp - 0.6, V ? mid(540, 1250) : mid(960, 900), -2, 1.5);
    },
  };

  // =========================================================================================== book: bring the price and terms back to the table
  CF.scenes.book = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'book');
      this.C = { bill: T('วางบิลกล่อง', 'บิลกล่อง'), cost: T('ต้นทุนวัตถุดิบ'), box: T('ค่ากล่อง'), labor: T('ค่าแรงเพิ่ม', 'ค่าแรง'), ask: T('สะดวกจองไหม', 'ศุกร์หน้า ยี่สิบชุด'), yes: T('จองครับ'), write: T('เขียนยี่สิบ', 'ช่องศุกร์หน้า') };
      host.insertAdjacentHTML('beforeend', '<p class="pill bk-n" style="font-size:36px">เอาราคาและเงื่อนไขกลับมาคุย</p>' +
        card('bk-b', V ? 840 : 700, '#fff', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">🧾 บิลกล่องของมื้อนี้ (ไม่แสดงจำนวนเงิน)</p><p class="bk-r1" style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px;margin-top:6px;opacity:0">▫️ ต้นทุนวัตถุดิบ</p><p class="bk-r2" style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px;opacity:0">▫️ ค่ากล่อง</p><p class="bk-r3" style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px;opacity:0">▫️ ค่าแรงเพิ่ม</p>') +
        note('bk-a', '❓ “ศุกร์หน้า ยี่สิบชุด ราคาเดิม รับสองรอบตามนี้ สะดวกจองไหมครับ?”', V ? 32 : 38, 'pink') +
        note('bk-y', '💬 “จองครับ รอบนี้ผมขอส่งชื่อคนรับทั้งคู่ให้วันพฤหัสฯ”', V ? 32 : 38, 'green') +
        card('bk-c', V ? 640 : 560, '#FFF4E3', '<p style="font-weight:700;font-size:26px;color:var(--ink2)">ตารางจอง · ศุกร์หน้า</p><p class="bk-w" style="font-weight:700;font-size:' + (V ? 44 : 50) + 'px;opacity:0">20 ชุด</p>') +
        '<p class="stamp green bk-s" style="font-size:' + (V ? 34 : 44) + 'px;white-space:normal;width:' + (V ? 700 : 900) + 'px;text-align:center">จองรอบถัดไป 1 ครั้ง</p>');
      Object.assign(this, { n: q(host, '.bk-n'), b: q(host, '.bk-b'), r1: q(host, '.bk-r1'), r2: q(host, '.bk-r2'), r3: q(host, '.bk-r3'), a: q(host, '.bk-a'), y: q(host, '.bk-y'), c: q(host, '.bk-c'), w: q(host, '.bk-w'), s: q(host, '.bk-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.b, t, C.bill - 0.4, undefined, V ? mid(540, 590) : mid(520, 500), -1);
      this.r1.style.opacity = seg(t, C.cost - 0.2, C.cost + 0.15).toFixed(2); this.r2.style.opacity = seg(t, C.box - 0.2, C.box + 0.15).toFixed(2); this.r3.style.opacity = seg(t, C.labor - 0.2, C.labor + 0.15).toFixed(2);
      CF.pop(this.a, t, C.ask - 0.5, undefined, V ? mid(540, 830) : mid(1400, 470), 1);
      CF.pop(this.y, t, C.yes - 0.3, undefined, V ? mid(540, 1030) : mid(1400, 700), -1);
      CF.pop(this.c, t, C.write - 0.5, undefined, V ? mid(540, 1230) : mid(520, 760), 1);
      this.w.style.opacity = seg(t, C.write, C.write + 0.2).toFixed(2);
      CF.slam(this.s, t, C.write - 0.1, V ? mid(540, 1430) : mid(960, 920), -2, 1.5);
    },
  };

  // =========================================================================================== close: the loop, then the next question (opportunity cost)
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close');
      this.C = { flip: T('พลิกบัตรใหม่', 'พลิกบัตร'), q1: T('คนรับต้องโทรถามซ้ำไหม', 'โทรถามซ้ำ'), q2: T('ชุดสุดท้ายถึงห้องกี่โมง', 'ถึงห้องกี่โมง'), loop: T('วงจรป้อนกลับ'), see: T('ดูวิธี'), nm: T('เข็มทิศ'), phone: T('โทรศัพท์เจ้าของ', 'สว่างขึ้นอีกครั้ง'), msg: T('ศุกร์หน้า ถ้าอยากเห็น', 'อยากเห็นคนเดิน'), noon: T('มาเที่ยงตรง'), look: T('เขามองตาราง', 'ตารางนัดรับ') };
      host.insertAdjacentHTML('beforeend', '<p class="t red cl-h" style="font-size:' + (V ? 84 : 112) + 'px;line-height:1.05">Feedback Loop</p>' +
        card('cl-k', V ? 840 : 760, '#fff', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">🎫 บัตรใหม่ · ด้านหลัง</p><p class="cl-q1" style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px;line-height:1.3;opacity:0">• คนรับต้องโทรถามซ้ำไหม?</p><p class="cl-q2" style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px;line-height:1.3;opacity:0">• ชุดสุดท้ายถึงห้องกี่โมง?</p>') +
        note('cl-s', 'ฟัง → ปรับ → ลองใช้ → กลับไปถามคนที่เจอ', V ? 32 : 38) +
        card('cl-m', V ? 840 : 760, '#fff', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">📱 ข้อความจากนายหน้าที่เคยพาไปดูย่านสำนักงาน</p><p style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px;line-height:1.3">“ศุกร์หน้า ถ้าอยากเห็นคนเดินช่วงพักเที่ยง มาเที่ยงตรงได้ไหมครับ?”</p>') +
        card('cl-c', V ? 840 : 760, '#FFF4E3', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">📅 ศุกร์หน้า · ตารางนัดรับ</p><p style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px;line-height:1.3">รอบ 1 · 11:50 &nbsp; รอบ 2 · 12:15<br>เที่ยงตรง = ช่วงของรอบสอง</p>') + siteBlock(V, 'Systems Thinking · Cybernetics'));
      Object.assign(this, { h: q(host, '.cl-h'), k: q(host, '.cl-k'), q1: q(host, '.cl-q1'), q2: q(host, '.cl-q2'), s: q(host, '.cl-s'), m: q(host, '.cl-m'), c: q(host, '.cl-c') }, siteEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.phone - 0.3;
      CF.slam(this.h, t, C.loop - 0.2, V ? at(L.tx, L.ty - 20) : at(L.tx, L.ty - 60), -2, 1.5);
      CF.pop(this.k, t, C.flip - 0.3, out, V ? mid(540, 560) : mid(1400, 380), -1);
      this.q1.style.opacity = seg(t, C.q1 - 0.2, C.q1 + 0.15).toFixed(2); this.q2.style.opacity = seg(t, C.q2 - 0.2, C.q2 + 0.15).toFixed(2);
      CF.pop(this.s, t, C.loop - 0.5, out, V ? mid(540, 770) : mid(1400, 640), 1);
      siteRender(this, t, V, C.see, C.nm);
      CF.pop(this.m, t, C.msg - 0.5, undefined, V ? mid(540, 560) : mid(1400, 380), 1);
      CF.pop(this.c, t, C.look - 0.4, undefined, V ? mid(540, 770) : mid(1400, 640), -1);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
