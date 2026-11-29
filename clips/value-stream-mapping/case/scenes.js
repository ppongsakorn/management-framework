/* Value Stream Mapping, episode 21 of the restaurant series (docs/videos/series.md). Scenes per ContentWriter's production
   script v1: the old table-six card only opens the question (front 12:07 / 12:15, back blank); the next lunch ONE new order is
   followed (4 wait, 1 take, 2 kitchen wait, 4 cook, 3 wait at the hand-off, 1 deliver = 15; working 6, waiting 9). The new order
   card is labelled as a different card from table six; both end at 15 min by coincidence. No specific menu. Cues are spoken words. */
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
  // the followed order (minutes): [label, minutes, kind]; clock after each stretch from 12:00
  const SEGS = [['รอคิว', 4, 'wait'], ['รับออเดอร์', 1, 'work'], ['รอครัว', 2, 'wait'], ['ทำอาหาร', 4, 'work'], ['รอส่ง', 3, 'wait'], ['ส่งถึงมือ', 1, 'work']];
  const barHtml = (cls, V, W) => '<div class="card ' + cls + '-b" style="width:' + W + 'px;padding:12px 12px 14px;background:#fff"><div style="display:flex;gap:4px">' + SEGS.map((s, i) => '<div class="' + cls + '-g' + i + '" style="width:' + (s[1] / 15 * 100) + '%;opacity:0;text-align:center;border-radius:10px;padding:6px 0 8px;background:' + (s[2] === 'work' ? '#BFE5CC' : '#F7C6BD') + '"><p style="font-weight:600;font-size:' + (V ? 14 : 20) + 'px;color:var(--ink2);white-space:nowrap">' + s[0] + '</p><p style="font-weight:700;font-size:' + (V ? 28 : 40) + 'px">' + s[1] + '</p></div>').join('') + '</div><div style="display:flex;justify-content:space-between;margin-top:6px;font-weight:700;font-size:' + (V ? 22 : 28) + 'px;color:var(--ink2)"><span>12:00</span><span class="' + cls + '-k1" style="opacity:0">12:11</span><span class="' + cls + '-k2" style="opacity:0">12:15</span></div></div>';
  const barEls = (host, cls) => ({ b: q(host, '.' + cls + '-b'), gs: SEGS.map((_, i) => q(host, '.' + cls + '-g' + i)), k1: q(host, '.' + cls + '-k1'), k2: q(host, '.' + cls + '-k2') });
  const barShow = (E, t, times) => E.gs.forEach((e, i) => { e.style.opacity = seg(t, times[i] - 0.25, times[i] + 0.1).toFixed(2); });

  // =========================================================================================== hook: the old card has a blank back
  CF.scenes.hook = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'hook');
      this.C = { q: T('กี่นาที'), flip: T('พลิกบัตรโต๊ะหก', 'พลิกบัตร'), t7: T('เที่ยงเจ็ด'), t15: T('เที่ยงสิบห้า'), back: T('ด้านหลัง', 'พลิกไป'), blank: T('ว่าง'), keep: T('เก็บบัตร'), empty: T('บัตรเปล่า'), tmr: T('เดินตามสักออเดอร์', 'พรุ่งนี้') };
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'hk-tape') +
        '<p class="sticker hk-q" style="font-size:' + (V ? 40 : 56) + 'px;white-space:normal;width:' + (V ? 900 : 1500) + 'px;text-align:center">แปดนาทีนี้ อาหารอยู่ในครัวกี่นาที?</p>' +
        card('hk-f', V ? 420 : 480, '#fff', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">บัตรโต๊ะ 6 · ด้านหน้า</p><p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px;margin-top:6px">กดรับ <span class="hk-a">12:07</span></p><p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px">ถึงมือ <span class="hk-b">12:15</span></p>') +
        card('hk-k', V ? 420 : 480, '#fff', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">ด้านหลัง</p><p style="font-weight:700;font-size:' + (V ? 54 : 64) + 'px;color:#B9AFA2;text-align:center">ว่าง</p>') +
        '<div class="card hk-e" style="width:' + (V ? 420 : 480) + 'px;padding:12px 22px 16px;background:#FFF4E3;border-style:dashed"><p style="font-weight:700;font-size:24px;color:var(--ink2)">บัตรเปล่า · มื้อถัดไป</p><p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px">เดินตามสักออเดอร์</p></div>' +
        '<p class="stamp hk-s" style="font-size:' + (V ? 36 : 46) + 'px">พรุ่งนี้ ลองเดินตามไหม?</p>');
      Object.assign(this, { tape: q(host, '.hk-tape'), qq: q(host, '.hk-q'), f: q(host, '.hk-f'), k: q(host, '.hk-k'), e: q(host, '.hk-e'), s: q(host, '.hk-s'), a: q(host, '.hk-a'), b: q(host, '.hk-b') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.slam(this.qq, t, 0.2, V ? mid(540, 480) : mid(960, 330), -2, 1.6);
      CF.pop(this.f, t, C.flip - 0.4, undefined, V ? mid(290, 760) : mid(420, 620), -2);
      this.a.style.opacity = seg(t, C.t7 - 0.3, C.t7 + 0.1).toFixed(2); this.b.style.opacity = seg(t, C.t15 - 0.3, C.t15 + 0.1).toFixed(2);
      CF.pop(this.k, t, C.back - 0.4, undefined, V ? mid(790, 760) : mid(960, 620), 2);
      CF.pop(this.e, t, C.empty - 0.5, undefined, V ? mid(540, 980) : mid(1500, 620), -1);
      CF.slam(this.s, t, C.tmr - 0.5, V ? mid(540, 1200) : mid(960, 880), -2, 1.5);
    },
  };

  // =========================================================================================== follow: a new order, walked from the queue to "ready"
  CF.scenes.follow = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'follow');
      this.C = { start: T('เข้าคิว'), t: [T('ยืนรอ'), T('รับออเดอร์'), T('ทำของคิวก่อน'), T('ทำจริง'), 99, 99], clock: T('เที่ยงสิบเอ็ด') };
      host.insertAdjacentHTML('beforeend', '<p class="pill fo-n" style="font-size:' + (V ? 30 : 34) + 'px">มื้อถัดมา · ออเดอร์ใหม่ (หัวหน้าร้านจด)</p>' + barHtml('fo', V, V ? 920 : 1700) +
        '<p class="note blue fo-a" style="font-size:' + (V ? 30 : 38) + 'px">🚶 เที่ยงตรง ลูกค้าคนใหม่เข้าคิว</p><p class="note pink fo-c" style="font-size:' + (V ? 30 : 38) + 'px">📋 บัตรถึงครัว… แต่กำลังทำของคิวก่อน</p>' +
        '<p class="stamp green fo-s" style="font-size:' + (V ? 38 : 50) + 'px">12:11 · อาหารพร้อมแล้ว</p>');
      Object.assign(this, { n: q(host, '.fo-n'), E: barEls(host, 'fo'), a: q(host, '.fo-a'), c: q(host, '.fo-c'), s: q(host, '.fo-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.E.b, t, C.start - 0.4, undefined, V ? mid(540, 760) : mid(960, 560), 0);
      barShow(this.E, t, [C.t[0], C.t[1], C.t[2] + 0.3, C.t[3], 1e9, 1e9]);
      this.E.k1.style.opacity = seg(t, C.clock - 0.3, C.clock + 0.1).toFixed(2);
      CF.pop(this.a, t, C.start - 0.3, undefined, V ? mid(300, 560) : mid(520, 420), -2);
      CF.pop(this.c, t, C.t[2] - 0.5, undefined, V ? mid(760, 960) : mid(1380, 800), 2);
      CF.slam(this.s, t, C.clock - 0.5, V ? mid(540, 1180) : mid(960, 900), -2, 1.5);
    },
  };

  // =========================================================================================== ready: food ready, the server is at the pickup counter
  CF.scenes.ready = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'ready');
      this.C = { card: T('บัตรพร้อมเสิร์ฟ'), call: T('มารับของที่จองไว้', 'จองไว้'), turn: T('หันไปรับลูกค้า', 'รับลูกค้า'), wait: T('จุดส่งอีกสามนาที', 'สามนาที'), back: T('กลับมา'), one: T('อีกหนึ่งนาที', 'ถึงมือลูกค้า'), end: T('เที่ยงสิบห้า') };
      host.insertAdjacentHTML('beforeend', '<p class="pill rd-n" style="font-size:36px">12:11 → 12:15</p>' + barHtml('rd', V, V ? 920 : 1700) +
        card('rd-c', V ? 560 : 560, '#E3F3EA', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">หัวหน้าครัว</p><p style="font-weight:700;font-size:' + (V ? 34 : 40) + 'px">🟢 วางบัตร “พร้อมเสิร์ฟ”</p>') +
        '<p class="note blue rd-q" style="font-size:' + (V ? 32 : 38) + 'px">📣 “มารับของที่จองไว้ค่ะ”</p><p class="note pink rd-w" style="font-size:' + (V ? 34 : 42) + 'px">🍽️ อาหารพร้อมแล้ว รออยู่ที่จุดส่ง 3 นาที</p>');
      Object.assign(this, { n: q(host, '.rd-n'), E: barEls(host, 'rd'), c: q(host, '.rd-c'), q: q(host, '.rd-q'), w: q(host, '.rd-w') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.E.b, t, 0.3, undefined, V ? mid(540, 760) : mid(960, 560), 0);
      barShow(this.E, t, [0.3, 0.3, 0.3, 0.3, C.wait, C.one]);
      this.E.k1.style.opacity = 1; this.E.k2.style.opacity = seg(t, C.end - 0.3, C.end + 0.1).toFixed(2);
      CF.pop(this.c, t, C.card - 0.5, undefined, V ? mid(540, 560) : mid(520, 420), -1);
      CF.pop(this.q, t, C.call - 0.5, undefined, V ? mid(540, 960) : mid(1380, 420), 2);
      CF.slam(this.w, t, C.wait - 0.5, V ? mid(540, 1130) : mid(960, 840), -2, 1.5);
    },
  };

  // =========================================================================================== rows: working 6, waiting 9
  CF.scenes.rows = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'rows');
      this.C = { cards: T('เรียงตรงหน้า', 'เอาบัตรมาเรียง'), work: T('หกนาที', 'ลงมือ'), wait: T('เก้านาที', 'ยืนรอ'), first: T('ทำไมใช้เวลา', 'นึกว่า'), who: T('ชวนใครมาคุย', 'เดินตามจริง') };
      host.insertAdjacentHTML('beforeend', '<p class="pill rw-n" style="font-size:36px">มื้อถัดมา · ออเดอร์ใหม่ (ไม่ใช่บัตรโต๊ะ 6)</p>' + barHtml('rw', V, V ? 920 : 1700) +
        card('rw-wk', V ? 880 : 760, '#BFE5CC', '<p style="font-weight:700;font-size:' + (V ? 32 : 40) + 'px">🧑‍🍳 มีคนลงมือ: 1 + 4 + 1 = 6 นาที</p>') +
        card('rw-wt', V ? 880 : 760, '#F7C6BD', '<p style="font-weight:700;font-size:' + (V ? 32 : 40) + 'px">⏳ รอ: ลูกค้ายืนรอ 4 + บัตรรอครัว 2 + อาหารรอคนเสิร์ฟ 3 = 9 นาที</p>') +
        '<p class="stamp rw-t" style="font-size:' + (V ? 36 : 46) + 'px">เวลาทำงาน 6 · เวลารอ 9 = 15 นาที</p>' +
        '<p class="note rw-q" style="font-size:' + (V ? 30 : 36) + 'px;white-space:normal;width:' + (V ? 860 : 1200) + 'px;text-align:center">ไม่ใช่แค่ถามครัวว่าทำไมใช้ 15 นาที… แต่ควรชวนใครมาคุย?</p>');
      Object.assign(this, { n: q(host, '.rw-n'), E: barEls(host, 'rw'), a: q(host, '.rw-wk'), b: q(host, '.rw-wt'), t: q(host, '.rw-t'), q: q(host, '.rw-q') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.E.b, t, 0.3, undefined, V ? mid(540, 640) : mid(960, 470), 0);
      barShow(this.E, t, [0.3, C.cards, 0.3, C.cards + 0.3, 0.3, C.cards + 0.6]); this.E.k1.style.opacity = 1; this.E.k2.style.opacity = 1;
      CF.pop(this.a, t, C.work - 0.5, undefined, V ? mid(540, 850) : mid(520, 700), -1);
      CF.pop(this.b, t, C.wait - 0.5, undefined, V ? mid(540, 1010) : mid(1400, 700), 1);
      CF.slam(this.t, t, C.wait + 0.8, V ? mid(540, 1190) : mid(960, 850), -2, 1.5);
      CF.pop(this.q, t, C.first - 0.5, undefined, V ? mid(540, 1360) : mid(960, 980), -1);
    },
  };

  // =========================================================================================== name: one line, working next to waiting
  CF.scenes.name = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'name');
      this.C = { name: T('สายธารคุณค่า', 'แผนที่'), one: T('งานหนึ่งชนิด', 'เลือกงาน'), line: T('เส้นเดียวกัน'), three: T('สามนาที'), next: T('ทำจานต่อไป'), none: T('ไม่รู้เลย') };
      host.insertAdjacentHTML('beforeend', '<p class="t red nm-h" style="font-size:' + (V ? 84 : 112) + 'px;line-height:1.05">Value Stream<br>Mapping</p><p class="t mute nm-t" style="font-size:' + (V ? 34 : 42) + 'px">แผนที่สายธารคุณค่า</p>' +
        '<p class="note nm-a" style="font-size:' + (V ? 32 : 38) + 'px">1 เลือกงานหนึ่งชนิด · 2 เดินตามตั้งแต่ต้นจนจบ</p>' +
        '<p class="sticker nm-l" style="font-size:' + (V ? 32 : 40) + 'px;white-space:normal;width:' + (V ? 880 : 1300) + 'px;text-align:center">ช่วงที่คนทำงาน + ช่วงที่งานนอนรอ → บนเส้นเดียวกัน</p>' +
        card('nm-q', V ? 880 : 900, '#E3F3EA', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">หัวหน้าครัว · ชี้ 3 นาทีหน้าจุดส่ง</p><p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px;line-height:1.3">“ตอนนั้นผมทำจานต่อไปแล้ว ผมถึงไม่รู้เลยว่าจานก่อนยังไม่มีใครยก”</p>'));
      Object.assign(this, { h: q(host, '.nm-h'), t: q(host, '.nm-t'), a: q(host, '.nm-a'), l: q(host, '.nm-l'), q: q(host, '.nm-q') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.slam(this.h, t, C.name - 0.2, V ? at(L.tx, L.ty - 20) : at(L.tx, L.ty - 60), -2, 1.5);
      CF.pop(this.t, t, C.name + 0.6, undefined, V ? at(L.tx, 620) : at(L.tx, 520));
      CF.pop(this.a, t, C.one - 0.4, undefined, V ? mid(540, 800) : mid(620, 650), -1);
      CF.slam(this.l, t, C.line - 0.5, V ? mid(540, 960) : mid(1000, 770), -2, 1.5);
      CF.pop(this.q, t, C.three - 0.6, undefined, V ? mid(540, 1170) : mid(960, 940), 1);
    },
  };

  // =========================================================================================== close: more cards, a picture we want, and the question about waiting
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close');
      this.C = { more: T('อีกสองมื้อ'), hand: T('ค้างที่จุดส่ง'), clash: T('จองมารับพร้อมกัน', 'พร้อมกัน'), pic: T('ภาพที่อยากเห็น', 'ร่างภาพ'), see: T('คนเสิร์ฟเห็นทันที'), move: T('รอบรับก็ขยับ', 'ขยับได้'), only: T('ลองได้อย่างเดียว'), ask: T('ห้ามื้อ'), site: T('ดูวิธี'), name: T('เข็มทิศ') };
      host.insertAdjacentHTML('beforeend', '<p class="pill cl-t" style="font-size:' + (V ? 34 : 36) + 'px">จดบัตรแบบเดียวกันอีก 2 มื้อ</p>' +
        '<p class="note pink cl-a" style="font-size:' + (V ? 32 : 40) + 'px">📦 บางใบค้างที่จุดส่ง</p><p class="note blue cl-b" style="font-size:' + (V ? 32 : 40) + 'px">🕑 บางใบติดตอนคนจองมารับพร้อมกัน</p>' +
        card('cl-p', V ? 880 : 760, '#E3F3EA', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">ภาพที่อยากเห็น</p><p style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px;line-height:1.3">บัตรพร้อมเมื่อไร → คนเสิร์ฟเห็นทันที<br>รอบรับขยับได้ ถ้ามาชนกันอีก</p>') +
        '<p class="stamp cl-o" style="font-size:' + (V ? 34 : 44) + 'px">พรุ่งนี้ ลองได้อย่างเดียว</p>' +
        '<p class="sticker cl-q" style="font-size:' + (V ? 34 : 44) + 'px;white-space:normal;width:' + (V ? 880 : 1200) + 'px;text-align:center">ถ้าอีกอย่างต้องรอไปห้ามื้อ ลูกค้าเสียเวลาเท่าไหร่?</p>' +
        nextCard(V, 'cl-next', 'Cost of Delay', 'ถ้ารอไปอีกห้ามื้อ ใครเสียเวลา?') + siteBlock(V, 'Lean · Toyota Production System · Rother &amp; Shook'));
      Object.assign(this, { t: q(host, '.cl-t'), a: q(host, '.cl-a'), b: q(host, '.cl-b'), p: q(host, '.cl-p'), o: q(host, '.cl-o'), q: q(host, '.cl-q'), next: q(host, '.cl-next') }, siteEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.site - 0.3;
      CF.pop(this.t, t, C.more - 0.5, out, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.hand - 0.5, out, V ? mid(300, 560) : mid(520, 440), -2);
      CF.pop(this.b, t, C.clash - 0.5, out, V ? mid(760, 700) : mid(1380, 440), 2);
      CF.pop(this.p, t, C.pic - 0.5, out, V ? mid(540, 900) : mid(520, 650), -1);
      CF.slam(this.o, t, C.only - 0.5, V ? mid(540, 1080) : mid(1400, 650), 2, 1.5); fade(this.o, seg(t, out, out + 0.25)); if (V) { this.o.style.whiteSpace = 'normal'; this.o.style.width = '900px'; this.o.style.textAlign = 'center'; }
      slamO(this.q, t, C.ask - 0.9, out, V ? mid(540, 1250) : mid(960, 900), -2, 1.5);
      CF.pop(this.next, t, C.site - 0.1, undefined, V ? mid(540, 560) : mid(1380, 330), -2);
      siteRender(this, t, V, C.site, C.name);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
