/* Second-Order Thinking, episode 24 of the restaurant series (docs/videos/series.md). Scenes per ContentWriter's production
   script v1. Opens on the office customer's chat from the end of episode 23 with the title up from the first frame; the owner's hand
   has not tapped reply. Twenty sets is the number asked about, not an order; seventeen is a count interrupted in a what-if; no
   meeting time is shown (12:30 is for episode 25). Ends on the question before the answer; the closing card names Backcasting.
   No specific menu, no table number. Cues are spoken words. */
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
  const chat = (cls, V) => card(cls, V ? 760 : 900, '#fff', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">📱 แชตจากลูกค้าที่ออฟฟิศ (ลูกค้ารายหนึ่ง)</p><p style="font-weight:700;font-size:' + (V ? 34 : 42) + 'px;line-height:1.3">“ศุกร์หน้าที่ออฟฟิศมีประชุม ถ้าสั่งยี่สิบชุด ร้านรับไหวไหมครับ?”</p>');
  // =========================================================================================== hook: the title is up from the first frame; the answer is not typed
  CF.scenes.hook = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'hook');
      this.C = { first: T('ยี่สิบชุดเหรอ'), stop: T('ชะงัก'), card: T('บัตรพร้อมเสิร์ฟ', 'ดึงบัตร'), who: T('ใครจะยกจานนี้', 'ใครจะยก') };
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'hk-tape') +
        '<p class="sticker hk-q" style="font-size:' + (V ? 60 : 84) + 'px">ยี่สิบชุด รับไหวไหม?</p>' + chat('hk-c', V) +
        '<p class="t hk-h" style="font-size:' + (V ? 90 : 110) + 'px">✋</p><p class="note blue hk-t" style="font-size:' + (V ? 32 : 40) + 'px">“ได้ครั…” — เจ้าของร้านชะงัก มือยังไม่กดตอบ</p>' +
        card('hk-p', V ? 520 : 560, '#E3F3EA', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">หัวหน้าครัว</p><p style="font-weight:700;font-size:' + (V ? 34 : 40) + 'px">🟢 บัตรพร้อมเสิร์ฟ</p>') +
        '<p class="stamp hk-s" style="font-size:' + (V ? 36 : 46) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center">เขามารับตอนเที่ยงพอดี… ใครจะยกจานนี้?</p>');
      Object.assign(this, { tape: q(host, '.hk-tape'), qq: q(host, '.hk-q'), c: q(host, '.hk-c'), h: q(host, '.hk-h'), t: q(host, '.hk-t'), p: q(host, '.hk-p'), s: q(host, '.hk-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.slam(this.qq, t, 0.0, V ? mid(540, 480) : mid(960, 330), -2, 1.6);
      CF.pop(this.c, t, 0.5, undefined, V ? mid(540, 700) : mid(620, 580), -1);
      CF.pop(this.h, t, C.stop - 0.6, undefined, V ? mid(900, 800) : mid(1500, 600), 0);
      CF.pop(this.t, t, C.stop - 0.4, undefined, V ? mid(540, 900) : mid(620, 770), 2);
      CF.pop(this.p, t, C.card - 0.5, undefined, V ? mid(540, 1060) : mid(1400, 770), -1);
      CF.slam(this.s, t, C.who - 0.5, V ? mid(540, 1280) : mid(960, 950), -2, 1.5);
    },
  };

  // =========================================================================================== solo: one person, two jobs (a team what-if)
  CF.scenes.solo = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'solo');
      this.C = { box: T('กล่องเปล่า'), all: T('พร้อมกันหมด'), call: T('ครัวเรียกให้ยกจาน', 'ครัวเรียก'), stand: T('ยืนตรงจุดรับ'), rail: T('รางบัตร'), count: T('นับถึงสิบเจ็ด', 'สิบเจ็ด') };
      host.insertAdjacentHTML('beforeend', '<p class="pill so-n" style="font-size:36px">ทีมลองสมมติ</p>' +
        card('so-a', V ? 880 : 520, '#FFF4E3', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">📦 จุดรับของ · หัวหน้าร้านนับก่อนส่ง</p><p style="font-weight:700;font-size:' + (V ? 34 : 40) + 'px">กล่องเปล่า × 20 ชุด</p>') +
        card('so-b', V ? 880 : 520, '#E3F3EA', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">🔔 ครัวเรียก</p><p style="font-weight:700;font-size:' + (V ? 34 : 40) + 'px">“ยกจานให้ลูกค้าหน้าร้านด้วย”</p>') +
        '<p class="sticker so-c" style="font-size:' + (V ? 40 : 50) + 'px">… 15 … 16 … 17 …</p>' +
        card('so-d', V ? 880 : 760, '#FBE6E1', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">🙋 คนเสิร์ฟ</p><p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px;line-height:1.3">“ผมได้ยินครัวนะพี่ แต่ถ้ากำลังนับถึงสิบเจ็ด ผมคงนับให้จบก่อน”</p>'));
      Object.assign(this, { n: q(host, '.so-n'), a: q(host, '.so-a'), b: q(host, '.so-b'), c: q(host, '.so-c'), d: q(host, '.so-d') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.box - 0.5, undefined, V ? mid(540, 580) : mid(420, 480), -1);
      CF.pop(this.b, t, C.call - 0.5, undefined, V ? mid(540, 790) : mid(1500, 480), 1);
      CF.slam(this.c, t, C.count - 0.6, V ? mid(540, 980) : mid(960, 700), -2, 1.5);
      CF.pop(this.d, t, C.stand - 0.2, undefined, V ? mid(540, 1170) : mid(960, 900), 1);
    },
  };

  // =========================================================================================== who: the chain of effects, ending at the customer's chair
  CF.scenes.who = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'who');
      this.C = { move: T('เลื่อนบัตร'), done: T('จานทำเสร็จแล้ว'), wait: T('นั่งรอ'), back: T('พรุ่งนี้เขาจะยัง', 'กล้าแวะ'), sale: T('โอกาสขายเพิ่ม'), chair: T('เก้าอี้ตัวนั้น', 'เก้าอี้'), inside: T('คนที่กินอยู่ในร้าน', 'กินอยู่ในร้าน') };
      const st = (cls, t, bg) => '<p class="card ' + cls + '" style="width:' + (V ? 880 : 520) + 'px;padding:10px 20px 14px;background:' + bg + ';font-weight:700;font-size:' + (V ? 30 : 34) + 'px;text-align:center">' + t + '</p>';
      host.insertAdjacentHTML('beforeend', '<p class="pill wh-n" style="font-size:36px">ลองไล่ผลที่ตามมา</p>' +
        st('wh-a', 'ถ้ารับพร้อมกัน', '#FFF4E3') + st('wh-b', '→ คนเสิร์ฟติดตรวจกล่อง', '#FBE6E1') + st('wh-c', '→ จานพร้อมอาจถึงโต๊ะช้า', '#FBE6E1') +
        '<p class="sticker wh-ch" style="font-size:' + (V ? 40 : 50) + 'px">💺 เก้าอี้ลูกค้า · จานเสร็จแล้ว แต่คนสั่งยังนั่งรอ</p>' +
        '<p class="note blue wh-q" style="font-size:' + (V ? 30 : 36) + 'px;white-space:normal;width:' + (V ? 880 : 1100) + 'px">พรุ่งนี้เขาจะยังกล้าแวะมากินที่เราไหม?</p>' +
        '<p class="stamp wh-s" style="font-size:' + (V ? 32 : 40) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center">คำตอบที่พิมพ์ให้ออฟฟิศ อาจกระทบคนที่กินอยู่ในร้านด้วย</p>');
      Object.assign(this, { n: q(host, '.wh-n'), a: q(host, '.wh-a'), b: q(host, '.wh-b'), c: q(host, '.wh-c'), ch: q(host, '.wh-ch'), q: q(host, '.wh-q'), s: q(host, '.wh-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, C.move - 0.4, undefined, at(L.tx, L.ty - 10), -2);
      const P = V ? [[540, 560], [540, 680], [540, 800]] : [[420, 480], [960, 480], [1500, 480]], T0 = [C.move, C.done - 0.5, C.done];
      [this.a, this.b, this.c].forEach((e, i) => CF.pop(e, t, T0[i], undefined, mid(P[i][0], P[i][1]), [-1, 1, -1][i]));
      CF.slam(this.ch, t, C.wait - 0.5, V ? mid(540, 960) : mid(960, 690), -2, 1.5);
      CF.pop(this.q, t, C.back - 0.5, undefined, V ? mid(540, 1120) : mid(960, 840), 1);
      CF.slam(this.s, t, C.inside - 0.7, V ? mid(540, 1300) : mid(960, 960), -2, 1.5);
    },
  };

  // =========================================================================================== trips: staggered pickup moves the load to the customer
  CF.scenes.trips = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'trips');
      this.C = { stag: T('ทยอยให้เขารับ', 'ทยอย'), split: T('แยกกล่อง'), kit: T('มือยกจานทัน', 'คนละช่วง'), off: T('คนที่ออฟฟิศ'), again: T('อีกรอบ'), ok: T('สะดวกจริงหรือเปล่า', 'สะดวกจริง') };
      host.insertAdjacentHTML('beforeend', '<p class="pill tr-n" style="font-size:36px">ทยอยรับ → ใครต้องเดินสองเที่ยง?</p>' +
        card('tr-a', V ? 880 : 520, '#E3F3EA', '<p style="font-weight:700;font-size:' + (V ? 30 : 36) + 'px">📦 + 📦 แยกกล่อง นัดคนละช่วงกับคิวเที่ยง</p><p style="font-weight:600;font-size:26px">ร้านอาจมีมือยกจานทัน</p>') +
        '<div class="card tr-m" style="width:' + (V ? 880 : 900) + 'px;padding:14px 22px 18px;background:#fff"><div style="display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:' + (V ? 34 : 40) + 'px"><span>🏪 ร้าน</span><span class="tr-r1" style="font-size:' + (V ? 28 : 34) + 'px;color:var(--ink2)">→ ไป</span><span>🏢 ออฟฟิศ</span></div><p class="tr-r2" style="text-align:center;font-weight:700;font-size:' + (V ? 34 : 40) + 'px;color:var(--main);margin-top:8px;opacity:0">↩️ เดินกลับมาร้านอีกรอบ</p></div>' +
        '<p class="note pink tr-q" style="font-size:' + (V ? 32 : 40) + 'px;white-space:normal;width:' + (V ? 880 : 1100) + 'px">ภาระอาจย้ายไปอยู่ที่คนรับของ — เขาสะดวกจริงหรือเปล่า?</p>');
      Object.assign(this, { n: q(host, '.tr-n'), a: q(host, '.tr-a'), m: q(host, '.tr-m'), r2: q(host, '.tr-r2'), q: q(host, '.tr-q') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.split - 0.5, undefined, V ? mid(540, 600) : mid(520, 480), -1);
      CF.pop(this.m, t, C.off - 0.5, undefined, V ? mid(540, 850) : mid(1400, 480), 1);
      this.r2.style.opacity = seg(t, C.again - 0.3, C.again + 0.1).toFixed(2);
      CF.slam(this.q, t, C.ok - 0.6, V ? mid(540, 1100) : mid(960, 800), -2, 1.5);
    },
  };

  // =========================================================================================== ask: phone call to the person who receives the food
  CF.scenes.ask = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'ask');
      this.C = { del: T('ลบคำว่า', 'ได้ครับ'), call: T('กดโทรออก'), ask: T('ขอถามก่อน'), together: T('ออกจากร้านพร้อมกัน'), ans: T('ทยอยรับได้'), friend: T('เพื่อนที่ลงมา', 'ซื้อกาแฟ'), only: T('ขออย่างเดียว'), room: T('ถึงห้องประชุม'), under: T('ขีดเส้นใต้') };
      host.insertAdjacentHTML('beforeend', '<p class="pill as-n" style="font-size:36px">โทรถามคนที่ต้องรับของ</p>' +
        '<p class="note as-d" style="font-size:' + (V ? 34 : 42) + 'px;text-decoration:line-through">“ได้ครับ”</p>' +
        card('as-q', V ? 880 : 760, '#E3EEFB', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">📞 เจ้าของร้านถาม</p><p style="font-weight:700;font-size:' + (V ? 30 : 36) + 'px;line-height:1.3">ทั้งยี่สิบชุดต้องออกจากร้านพร้อมกัน หรือบางคนลงมารับก่อนได้?</p>') +
        card('as-a', V ? 880 : 760, '#E3F3EA', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">📞 ปลายสาย</p><p style="font-weight:700;font-size:' + (V ? 30 : 36) + 'px;line-height:1.3">ทยอยรับได้ · เพื่อนที่ลงมาซื้อกาแฟช่วยถือรอบแรกได้</p>') +
        '<p class="stamp as-r" style="font-size:' + (V ? 40 : 52) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center">ทยอยรับได้ / ชุดสุดท้ายต้องถึงห้องก่อนเริ่มประชุม</p>' +
        '<p class="t as-u" style="font-size:' + (V ? 54 : 72) + 'px;text-decoration:underline;text-decoration-thickness:8px;text-decoration-color:var(--main)">ถึงห้องประชุม</p>');
      Object.assign(this, { n: q(host, '.as-n'), d: q(host, '.as-d'), q: q(host, '.as-q'), a: q(host, '.as-a'), r: q(host, '.as-r'), u: q(host, '.as-u') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, C.call - 0.5, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.d, t, C.del - 0.4, undefined, V ? mid(540, 560) : mid(520, 440), -2);
      CF.pop(this.q, t, C.ask - 0.4, undefined, V ? mid(540, 740) : mid(520, 640), -1);
      CF.pop(this.a, t, C.ans - 0.5, undefined, V ? mid(540, 950) : mid(1400, 640), 1);
      CF.slam(this.r, t, C.only - 0.6, V ? mid(540, 1170) : mid(960, 860), -2, 1.5);
      CF.slam(this.u, t, C.room - 0.5, V ? mid(540, 1340) : mid(960, 980), 0, 1.5);
    },
  };

  // =========================================================================================== close: the name, the blank page, the question
  CF.scenes.close = {
    init(host, api) {
      const L = this.L, V = (this.L = LAY(api.W, api.H)).V, T = HEARD(api, 'close');
      this.C = { name: T('การคิดถึงผลที่ตามมา', 'วิธีคิดแบบนี้'), chain: T('ไล่จากสิ่งที่เราจะทำ', 'ไล่จาก'), reg: T('งานประจำ'), page: T('สมุดหน้าว่าง'), q: T('ประชุมเริ่มกี่โมง'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      host.insertAdjacentHTML('beforeend', '<p class="t red cl-h" style="font-size:' + (V ? 70 : 96) + 'px;line-height:1.05">Second-Order<br>Thinking</p><p class="t mute cl-t" style="font-size:' + (V ? 34 : 42) + 'px">คิดถึงผลที่ตามมา</p>' +
        '<p class="note cl-c" style="font-size:' + (V ? 30 : 38) + 'px;white-space:normal;width:' + (V ? 880 : 1100) + 'px">สิ่งที่เราจะทำ → งานของคนถัดไป → ลูกค้าจะเจออะไร?</p>' +
        '<p class="note green cl-r" style="font-size:' + (V ? 30 : 38) + 'px">ถ้าจัดรอบได้ และออฟฟิศรับสะดวก → มีโอกาสเป็นงานประจำ</p>' +
        card('cl-p', V ? 520 : 560, '#fff', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">📓 สมุดหน้าว่าง</p><p style="font-weight:700;font-size:' + (V ? 30 : 36) + 'px;color:#B9AFA2">ประชุมเริ่มกี่โมง?</p>') +
        nextCard(V, 'cl-next', 'Backcasting', 'นับถอยหลังจากเวลาเข้าประชุม') + siteBlock(V, 'Systems Thinking / Economics'));
      Object.assign(this, { h: q(host, '.cl-h'), t: q(host, '.cl-t'), c: q(host, '.cl-c'), r: q(host, '.cl-r'), p: q(host, '.cl-p'), next: q(host, '.cl-next') }, siteEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.see - 0.3;
      CF.slam(this.h, t, C.name - 0.3, out, V ? at(L.tx, L.ty - 20) : at(L.tx, L.ty - 60), -2, 1.5);
      CF.pop(this.t, t, C.name + 0.3, out, V ? at(L.tx, 560) : at(L.tx, 520));
      CF.pop(this.c, t, C.chain - 0.4, out, V ? mid(540, 760) : mid(620, 700), -1);
      CF.pop(this.r, t, C.reg - 0.7, out, V ? mid(540, 920) : mid(620, 830), 1);
      CF.pop(this.p, t, C.page - 0.5, out, V ? mid(540, 1100) : mid(620, 950), -1);
      CF.pop(this.next, t, C.see - 0.1, undefined, V ? mid(540, 560) : mid(1380, 330), -2);
      siteRender(this, t, V, C.see, C.nm);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
