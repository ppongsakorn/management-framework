/* Cost of Delay, episode 22 of the restaurant series (docs/videos/series.md). Scenes per ContentWriter's production script v1.
   Base: the same five lunches for both paths. Path A (move the ready-to-serve card): 6 customers x 2 min = 12 customer-minutes per
   lunch, x5 = 60. Path B (pickup windows): 4 x 2 = 8 per lunch, x5 = 40. Counted over different orders, so no double counting,
   and the two rows are never added. Labelled as an estimate if the queue stays similar, not a trial result. Cues are spoken words. */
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
  // =========================================================================================== hook: both papers say "urgent"
  CF.scenes.hook = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'hook');
      this.C = { q: T('กี่นาที'), a: T('ย้ายบัตรพร้อมเสิร์ฟ', 'ใบแรก'), b: T('ปรับช่วงนัดรับ'), pen: T('ปากกา', 'คว้า'), urgent: T('ด่วน'), both: T('ทั้งคู่') };
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'hk-tape') +
        '<p class="sticker hk-q" style="font-size:' + (V ? 40 : 56) + 'px;white-space:normal;width:' + (V ? 900 : 1600) + 'px;text-align:center">ถ้าเลื่อนไปอีกห้ามื้อ ลูกค้าเสียเวลากี่นาที?</p>' +
        card('hk-a', V ? 420 : 520, '#E3EEFB', '<p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px">📍 ย้ายบัตรพร้อมเสิร์ฟ</p><p class="hk-u1" style="font-weight:700;font-size:' + (V ? 30 : 36) + 'px;color:var(--main);opacity:0;margin-top:6px">⭕ ด่วน</p>') +
        card('hk-b', V ? 420 : 520, '#E3F3EA', '<p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px">🕐 ปรับช่วงนัดรับ</p><p class="hk-u2" style="font-weight:700;font-size:' + (V ? 30 : 36) + 'px;color:var(--main);opacity:0;margin-top:6px">⭕ ด่วน</p>') +
        '<p class="note hk-n" style="font-size:' + (V ? 32 : 40) + 'px">🖊️ เขียนว่า “ด่วน” ได้ทั้งคู่นี่นา</p>');
      Object.assign(this, { tape: q(host, '.hk-tape'), qq: q(host, '.hk-q'), a: q(host, '.hk-a'), b: q(host, '.hk-b'), u1: q(host, '.hk-u1'), u2: q(host, '.hk-u2'), n: q(host, '.hk-n') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.slam(this.qq, t, 0.2, V ? mid(540, 480) : mid(960, 330), -2, 1.6);
      CF.pop(this.a, t, C.a - 0.5, undefined, V ? mid(290, 720) : mid(520, 600), -2);
      CF.pop(this.b, t, C.b - 0.5, undefined, V ? mid(790, 720) : mid(1400, 600), 2);
      this.u1.style.opacity = seg(t, C.urgent - 0.2, C.urgent + 0.1).toFixed(2); this.u2.style.opacity = seg(t, C.both - 0.2, C.both + 0.1).toFixed(2);
      CF.pop(this.n, t, C.both - 0.3, undefined, V ? mid(540, 960) : mid(960, 860), -1);
    },
  };

  // =========================================================================================== groups: two piles, counted by different orders
  CF.scenes.groups = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'groups');
      this.C = { back: T('สองมื้อที่เก็บเพิ่ม', 'กลับไปดูบัตร'), six: T('หกออเดอร์'), seen: T('รอคนเห็นบัตร'), four: T('สี่ออเดอร์'), pick: T('รอตอนคนจอง', 'มารับพร้อมกัน'), split: T('สองกอง', 'แยกบัตร'), nodbl: T('คิดซ้ำ', 'ไม่เอานาที') };
      host.insertAdjacentHTML('beforeend', '<p class="pill gr-n" style="font-size:36px">บัตรจาก 2 มื้อที่เก็บเพิ่ม · เฉลี่ยต่อมื้อ</p>' +
        card('gr-a', V ? 880 : 760, '#E3EEFB', '<p style="font-weight:700;font-size:' + (V ? 54 : 70) + 'px">6 ออเดอร์</p><p style="font-weight:600;font-size:' + (V ? 28 : 34) + 'px">อาหารเสร็จแล้ว แต่ยังรอคนเห็นบัตร</p>') +
        card('gr-b', V ? 880 : 760, '#E3F3EA', '<p style="font-weight:700;font-size:' + (V ? 54 : 70) + 'px">4 ออเดอร์</p><p style="font-weight:600;font-size:' + (V ? 28 : 34) + 'px">รอตอนคนจองมารับพร้อมกัน</p>') +
        '<p class="stamp green gr-s" style="font-size:' + (V ? 34 : 44) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center">แยกสองกอง · นับคนละออเดอร์ → ไม่เอานาทีของลูกค้าคนเดียวมาคิดซ้ำ</p>');
      Object.assign(this, { n: q(host, '.gr-n'), a: q(host, '.gr-a'), b: q(host, '.gr-b'), s: q(host, '.gr-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, C.back - 0.4, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.six - 0.5, undefined, V ? mid(540, 640) : mid(520, 560), -1);
      CF.pop(this.b, t, C.four - 0.5, undefined, V ? mid(540, 870) : mid(1400, 560), 1);
      CF.slam(this.s, t, C.split - 0.5, V ? mid(540, 1120) : mid(960, 860), -2, 1.5);
    },
  };

  // =========================================================================================== guess: the first rough calculation, labelled as a guess
  CF.scenes.guess = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'guess');
      this.C = { easy: T('แบบง่าย ๆ'), six: T('ลูกค้าหกคน'), two: T('คนละสองนาที'), twelve: T('สิบสองนาที'), five: T('ห้ามื้อ'), sixty: T('หกสิบนาที'), guess: T('คาดไว้'), test: T('วัดจริง') };
      host.insertAdjacentHTML('beforeend', '<p class="pill gu-n" style="font-size:36px">ทางที่ 1 · ย้ายบัตรพร้อมเสิร์ฟ (ถ้า…)</p>' +
        ['6 คน × 2 นาที = 12 นาที-ลูกค้า ต่อมื้อ', '× 5 มื้อ = 60 นาที-ลูกค้า'].map((s, i) => '<p class="sticker gu-r' + i + '" style="font-size:' + (V ? 34 : 46) + 'px;white-space:normal;width:' + (V ? 880 : 1300) + 'px;text-align:center">' + s + '</p>').join('') +
        '<p class="stamp gu-s" style="font-size:' + (V ? 34 : 44) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center;padding-top:16px;line-height:1.25">ประมาณการหากคิวใกล้เคียงเดิม · ยังไม่ใช่ผลทดลอง · ต้องลองแล้ววัดจริง</p>');
      Object.assign(this, { n: q(host, '.gu-n'), rs: [0, 1].map((i) => q(host, '.gu-r' + i)), s: q(host, '.gu-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, C.easy - 0.5, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.rs[0], t, C.two - 0.5, undefined, V ? mid(540, 640) : mid(960, 520), -1);
      CF.pop(this.rs[1], t, C.five - 0.5, undefined, V ? mid(540, 800) : mid(960, 680), 1);
      CF.slam(this.s, t, C.guess - 0.6, V ? mid(540, 1030) : mid(960, 880), -2, 1.5);
    },
  };

  // =========================================================================================== other: path B, with its assumption
  CF.scenes.other = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'other');
      this.C = { q: T('ฝั่งคนมารับ'), four: T('สี่คนรอน้อยลง'), eight: T('แปดนาที'), fort: T('สี่สิบนาที'), asm: T('ข้อสมมติ'), same: T('คิวใกล้เคียง') };
      host.insertAdjacentHTML('beforeend', '<p class="pill ot-n" style="font-size:36px">ทางที่ 2 · ปรับช่วงนัดรับ</p>' +
        '<p class="note blue ot-q" style="font-size:' + (V ? 32 : 40) + 'px">ฝ่ายจัดซื้อ: “แล้วฝั่งคนมารับของจองล่ะ?”</p>' +
        ['4 คน × 2 นาที = 8 นาที-ลูกค้า ต่อมื้อ', '× 5 มื้อ = 40 นาที-ลูกค้า'].map((s, i) => '<p class="sticker ot-r' + i + '" style="font-size:' + (V ? 34 : 46) + 'px;white-space:normal;width:' + (V ? 880 : 1300) + 'px;text-align:center">' + s + '</p>').join('') +
        card('ot-a', V ? 880 : 1100, '#FFF4E3', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">ข้อสมมติ</p><p style="font-weight:700;font-size:' + (V ? 30 : 36) + 'px">ช่วงเที่ยงถัด ๆ ไปต้องมีคิวใกล้เคียงกับสองมื้อที่เพิ่งดู</p>'));
      Object.assign(this, { n: q(host, '.ot-n'), q: q(host, '.ot-q'), rs: [0, 1].map((i) => q(host, '.ot-r' + i)), a: q(host, '.ot-a') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.q, t, C.q - 0.5, undefined, V ? mid(540, 560) : mid(960, 440), -1);
      CF.pop(this.rs[0], t, C.four - 0.5, undefined, V ? mid(540, 730) : mid(960, 590), 1);
      CF.pop(this.rs[1], t, C.fort - 0.7, undefined, V ? mid(540, 880) : mid(960, 730), -1);
      CF.pop(this.a, t, C.asm - 0.5, undefined, V ? mid(540, 1080) : mid(960, 900), 1);
    },
  };

  // =========================================================================================== cost: what is counted, and what is only preparation
  CF.scenes.cost = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'cost');
      this.C = { name: T('ต้นทุนของการเลื่อน'), mins: T('นาทีที่ลูกค้าต้องรอ'), when: T('เริ่มได้เมื่อไหร่'), mv: T('ก่อนเปิดมื้อเที่ยง'), talk: T('ลูกค้าที่จองไว้แล้ว'), pick: T('ลองย้ายบัตรก่อน'), keep: T('หลังเห็นผล') };
      host.insertAdjacentHTML('beforeend', '<p class="t red cs-h" style="font-size:' + (V ? 80 : 108) + 'px;line-height:1.05">Cost of Delay</p>' +
        card('cs-a', V ? 880 : 760, '#FBE6E1', '<p style="font-weight:700;font-size:' + (V ? 30 : 36) + 'px">⏳ ต้นทุนของการเลื่อน = นาทีที่ลูกค้าต้องรอ</p>') +
        card('cs-w', V ? 880 : 760, '#E3EEFB', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">เริ่มได้เมื่อไหร่?</p><p style="font-weight:700;font-size:' + (V ? 28 : 34) + 'px;line-height:1.4">📍 ย้ายบัตร → ก่อนเปิดมื้อเที่ยง<br>🕐 ปรับนัดรับ → ต้องคุยกับลูกค้าที่จองไว้แล้ว</p>') +
        '<p class="stamp green cs-p" style="font-size:' + (V ? 36 : 46) + 'px">ลองย้ายบัตรก่อน</p><p class="note cs-k" style="font-size:' + (V ? 30 : 36) + 'px">รอบรับ → ทบทวนหลังเห็นผล</p>');
      Object.assign(this, { h: q(host, '.cs-h'), a: q(host, '.cs-a'), w: q(host, '.cs-w'), p: q(host, '.cs-p'), k: q(host, '.cs-k') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.slam(this.h, t, C.name - 0.4, V ? at(L.tx, L.ty - 20) : at(L.tx, L.ty - 60), -2, 1.5);
      CF.pop(this.a, t, C.mins - 0.6, undefined, V ? mid(540, 660) : mid(520, 560), -1);
      CF.pop(this.w, t, C.when - 0.5, undefined, V ? mid(540, 880) : mid(1400, 560), 1);
      CF.slam(this.p, t, C.pick - 0.5, V ? mid(540, 1120) : mid(700, 880), -2, 1.5);
      CF.pop(this.k, t, C.keep - 0.6, undefined, V ? mid(540, 1260) : mid(1400, 880), 2);
    },
  };

  // =========================================================================================== close: the first card goes on the new rail
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close');
      this.C = { rail: T('รางบัตรใหม่'), two: T('สองช่อง', 'ขีดช่อง'), who: T('ได้ประโยชน์คือใคร', 'ใคร'), lay: T('วางบัตรใบแรก'), both: T('หันมาเห็นพร้อมกัน', 'พร้อมกัน'), site: T('ดูวิธี'), name: T('เข็มทิศ') };
      host.insertAdjacentHTML('beforeend', '<p class="pill cl-t" style="font-size:' + (V ? 34 : 36) + 'px">รางบัตรใหม่ · มองจากหน้าร้านก็เห็น</p>' +
        card('cl-r', V ? 880 : 760, '#fff', '<p style="font-weight:700;font-size:24px;color:var(--ink2)">📏 ราง</p><p class="cl-c" style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px;opacity:.25">🟢 พร้อมเสิร์ฟ</p>') +
        card('cl-g', V ? 880 : 760, '#FFF4E3', '<p style="font-weight:700;font-size:' + (V ? 28 : 34) + 'px;line-height:1.5">📝 ช่อง 1: อาหารพร้อมกี่โมง<br>📝 ช่อง 2: ถึงโต๊ะกี่โมง</p>') +
        '<p class="note cl-b" style="font-size:' + (V ? 32 : 40) + 'px">👀👀 คนหน้าร้านสองคนหันมาเห็นพร้อมกัน</p>' +
        nextCard(V, 'cl-next', 'Retrospective', 'เห็นพร้อมกันสองคน… ใครรับ?') + siteBlock(V, 'Lean Product Development · Don Reinertsen'));
      Object.assign(this, { t: q(host, '.cl-t'), r: q(host, '.cl-r'), c: q(host, '.cl-c'), g: q(host, '.cl-g'), b: q(host, '.cl-b'), next: q(host, '.cl-next') }, siteEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.site - 0.3;
      CF.pop(this.t, t, 0.1, out, at(L.tx, L.ty - 10), -2);
      CF.pop(this.r, t, C.rail - 0.5, out, V ? mid(540, 600) : mid(520, 480), -1);
      CF.pop(this.g, t, C.two - 0.5, out, V ? mid(540, 820) : mid(1400, 480), 1);
      this.c.style.opacity = (0.25 + 0.75 * seg(t, C.lay - 0.2, C.lay + 0.2)).toFixed(2);
      CF.slam(this.b, t, C.both - 0.6, V ? mid(540, 1050) : mid(960, 800), -2, 1.5); fade(this.b, seg(t, out, out + 0.25));
      CF.pop(this.next, t, C.site - 0.1, undefined, V ? mid(540, 560) : mid(1380, 330), -2);
      siteRender(this, t, V, C.site, C.name);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
