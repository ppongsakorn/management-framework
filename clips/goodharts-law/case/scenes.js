/* Goodhart's Law, episode 20 of the restaurant series (docs/videos/series.md). One scene module per id, drawn from
   scene-local time only, same look and helpers (cf.js) as episodes 4–19. One table only (table six: 12:00 arrive, 12:07
   order accepted, 12:15 food in hand; the screen says 8 minutes, the guest waited 15), not the 10-person average of
   episode 18. Nothing says the pickup-window trial worked and there is no improvement chart or next-episode title.
   Cues are spoken words. */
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
  // =========================================================================================== hook: the screen says 8, the table waited 15
  CF.scenes.hook = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'hook');
      this.C = { screen: T('แปดนาที'), fifteen: T('สิบห้า'), seven: T('เจ็ดนาทีหายไป', 'เจ็ดนาที'), note: T('ใบบันทึก'), t15: T('เที่ยงสิบห้า'), t07: T('เที่ยงเจ็ด'), t00: T('เที่ยงตรง'), when: T('มาถึงเมื่อไหร่') };
      const dot = (cls, t, lab) => '<div class="' + cls + '" style="width:' + (V ? 260 : 300) + 'px;text-align:center"><p style="font-weight:700;font-size:' + (V ? 54 : 64) + 'px;line-height:1.1">' + t + '</p><p style="font-weight:600;font-size:' + (V ? 26 : 30) + 'px;color:var(--ink2)">' + lab + '</p></div>';
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'hk-tape') +
        '<p class="sticker hk-q" style="font-size:' + (V ? 38 : 54) + 'px;white-space:normal;width:' + (V ? 900 : 1500) + 'px;text-align:center">จอบอกแปดนาที แต่โต๊ะหกรอสิบห้า… เจ็ดนาทีหายไปไหน?</p>' +
        '<p class="pill hk-6" style="font-size:' + (V ? 28 : 32) + 'px">โต๊ะ 6 · ตัวอย่างหนึ่งราย</p>' +
        '<div class="card hk-l" style="width:' + (V ? 880 : 1200) + 'px;padding:18px 20px 22px;background:#fff"><div style="display:flex;justify-content:space-between">' + dot('hk-p0', '12:00', 'ลูกค้ามาถึง') + dot('hk-p1', '12:07', 'กดรับออเดอร์') + dot('hk-p2', '12:15', 'อาหารถึงมือ') + '</div><div style="margin-top:10px;height:18px;border-radius:999px;background:linear-gradient(90deg,var(--main) 46%,var(--accent) 46%)"></div></div>' +
        '<p class="note blue hk-a" style="font-size:' + (V ? 34 : 40) + 'px">🖥️ จอบอก 8 นาที</p><p class="note pink hk-b" style="font-size:' + (V ? 34 : 40) + 'px">🪑 โต๊ะหกรอจริง 15 นาที</p>' +
        '<p class="stamp hk-s" style="font-size:' + (V ? 44 : 58) + 'px">เจ็ดนาทีหายไปไหน?</p>');
      Object.assign(this, { tape: q(host, '.hk-tape'), qq: q(host, '.hk-q'), s6: q(host, '.hk-6'), l: q(host, '.hk-l'), ps: [0, 1, 2].map((i) => q(host, '.hk-p' + i)), a: q(host, '.hk-a'), b: q(host, '.hk-b'), s: q(host, '.hk-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.slam(this.qq, t, 0.2, V ? mid(540, 470) : mid(960, 330), -2, 1.6);
      CF.pop(this.s6, t, 0.8, undefined, V ? at(L.tx, 590) : at(L.tx, 440), -2);
      CF.pop(this.l, t, C.note - 0.2, undefined, V ? mid(540, 800) : mid(960, 620), 0);
      const T0 = [C.t00, C.t07 || C.t07, C.t15];
      [C.t00, C.t07, C.t15].forEach((c0, i) => { this.ps[i].style.opacity = seg(t, c0 - 0.3, c0 + 0.05).toFixed(2); });
      CF.pop(this.a, t, C.screen - 0.4, undefined, V ? mid(300, 1060) : mid(520, 880), -2);
      CF.pop(this.b, t, C.fifteen - 0.2, undefined, V ? mid(780, 1160) : mid(1380, 880), 2);
      CF.slam(this.s, t, C.seven + 0.3, V ? mid(540, 1340) : mid(960, 990), -2, 1.5);
    },
  };

  // =========================================================================================== screen: what the clock measures, and what the team starts doing
  CF.scenes.screen = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'screen');
      this.C = { eight: T('แปดนาทีบนจอ'), seven: T('เจ็ดนาที'), race: T('สวยที่สุด', 'ทำเวลาบนจอ'), want: T('อยากทำให้ดี'), ready: T('ตอนครัวพร้อม', 'ครัวพร้อม'), fast: T('กดเร็วกว่านั้น', 'เวลาก็เดิน') };
      host.insertAdjacentHTML('beforeend', '<p class="pill sr-n" style="font-size:36px">KPI บนจอ</p>' +
        '<div class="card sr-a" style="width:' + (V ? 880 : 760) + 'px;padding:12px 22px 16px;background:#E3EEFB"><p style="font-weight:600;font-size:26px;color:var(--ink2)">🖥️ เวลาบนจอ · วัดหลังกดรับ</p><p style="font-weight:700;font-size:' + (V ? 44 : 52) + 'px">8 นาที ✓</p></div>' +
        '<div class="card sr-b" style="width:' + (V ? 880 : 760) + 'px;padding:12px 22px 16px;background:#FBE6E1"><p style="font-weight:600;font-size:26px;color:var(--ink2)">🪑 ลูกค้ายืนรอหน้าจุดสั่ง · ก่อนกดรับ</p><p style="font-weight:700;font-size:' + (V ? 44 : 52) + 'px">7 นาที ?</p></div>' +
        '<p class="note sr-c" style="font-size:' + (V ? 32 : 38) + 'px;white-space:normal;width:' + (V ? 860 : 900) + 'px">ทีมอยากให้เวลาบนจอสวยที่สุด → เริ่มกดรับตอนครัวพร้อม</p>' +
        '<p class="stamp sr-d" style="font-size:' + (V ? 34 : 42) + 'px;white-space:normal;width:' + (V ? 900 : 900) + 'px;text-align:center">กดเร็วกว่านั้น เวลาก็เดิน ทั้งที่ยังทำอะไรไม่ได้</p>');
      Object.assign(this, { n: q(host, '.sr-n'), a: q(host, '.sr-a'), b: q(host, '.sr-b'), c: q(host, '.sr-c'), d: q(host, '.sr-d') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.eight - 0.5, undefined, V ? mid(540, 560) : mid(520, 450), -1);
      CF.pop(this.b, t, C.seven - 0.5, undefined, V ? mid(540, 780) : mid(520, 680), 1);
      CF.pop(this.c, t, C.race - 0.5, undefined, V ? mid(540, 1000) : mid(1430, 520), -2);
      CF.slam(this.d, t, C.fast - 0.6, V ? mid(540, 1240) : mid(1430, 850), -2, 1.5);
    },
  };

  // =========================================================================================== law: the clock tied to the target changes how people work
  CF.scenes.law = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'law');
      this.C = { ask: T('กดช้าลง'), six: T('โต๊ะหก'), clock: T('นาฬิกาที่ผูก', 'เปลี่ยนวิธี'), name: T('กู๊ดฮาร์ตส์', 'ลอว์'), all: T('พยายามทำตัวเลข', 'สวยที่สุด'), stop: T('เลิกบอก') };
      host.insertAdjacentHTML('beforeend', '<p class="pill lw-n" style="font-size:36px">หัวหน้าร้านถาม</p>' +
        '<p class="note blue lw-q" style="font-size:' + (V ? 34 : 40) + 'px;white-space:normal;width:' + (V ? 880 : 1100) + 'px">“ถ้าให้หนูกดช้าลงอีกนาที เวลาบนจอพี่จะดีขึ้น แต่ลูกค้าได้กินเร็วขึ้นไหม?”</p>' +
        '<p class="note pink lw-6" style="font-size:' + (V ? 38 : 44) + 'px">🪑 โต๊ะ 6</p>' +
        '<p class="t red lw-g" style="font-size:' + (V ? 84 : 112) + 'px;line-height:1.05">Goodhart\'s<br>Law</p>' +
        '<p class="sticker lw-m" style="font-size:' + (V ? 34 : 42) + 'px;white-space:normal;width:' + (V ? 880 : 1100) + 'px;text-align:center">เมื่อตัวเลขกลายเป็นเป้า คนจะเริ่มเปลี่ยนวิธีทำงานเพื่อเลขนั้น</p>' +
        '<p class="stamp lw-s" style="font-size:' + (V ? 36 : 44) + 'px;white-space:normal;width:' + (V ? 900 : 1200) + 'px;text-align:center">ตัวเลขก็อาจเลิกบอกสิ่งที่เราอยากรู้</p>');
      Object.assign(this, { n: q(host, '.lw-n'), qq: q(host, '.lw-q'), s6: q(host, '.lw-6'), g: q(host, '.lw-g'), m: q(host, '.lw-m'), s: q(host, '.lw-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.qq, t, C.ask - 0.5, undefined, V ? mid(540, 560) : mid(620, 430), -1);
      CF.pop(this.s6, t, C.six - 0.4, undefined, V ? mid(780, 720) : mid(1500, 430), 2);
      CF.slam(this.g, t, C.name - 0.2, V ? at(L.tx, 800) : at(L.tx, 600), -2, 1.5);
      CF.pop(this.m, t, C.all - 0.5, undefined, V ? mid(540, 1090) : mid(1300, 700), 1);
      CF.slam(this.s, t, C.stop - 0.6, V ? mid(540, 1300) : mid(960, 930), -2, 1.5);
    },
  };

  // =========================================================================================== both: keep the screen time, add the customer's whole wait
  CF.scenes.both = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'both');
      this.C = { keep: T('เก็บเวลาบนจอ'), other: T('อีกช่อง', 'วางอีกช่อง'), queue: T('เข้าคิวจนได้อาหาร', 'เข้าคิว'), drop: T('ลดลง'), moved: T('ย้ายไปอยู่ช่วงไหน', 'ช่วงไหน'), s7: T('เจ็ดนาทีก่อนรับ', 'ก่อนรับ'), s8: T('แปดนาทีหลังรับ', 'หลังรับ'), tot: T('เท่ากับสิบห้า', 'สิบห้า') };
      host.insertAdjacentHTML('beforeend', '<p class="pill bt-n" style="font-size:36px">ดูสองช่องคู่กัน</p>' +
        '<div class="card bt-a" style="width:' + (V ? 880 : 640) + 'px;padding:12px 22px 16px;background:#E3EEFB"><p style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px">🖥️ เวลาบนจอ → ให้ครัวดูจังหวะทำงาน</p></div>' +
        '<div class="card bt-b" style="width:' + (V ? 880 : 640) + 'px;padding:12px 22px 16px;background:#FBE6E1"><p style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px">🚶→🍽️ เวลาตั้งแต่เข้าคิวจนได้อาหาร</p></div>' +
        '<p class="note bt-c" style="font-size:' + (V ? 30 : 36) + 'px;white-space:normal;width:' + (V ? 880 : 1100) + 'px">ฝั่งครัวลดลง แต่คนหน้าร้านรอเท่าเดิม → ไปดูว่าเวลาย้ายไปอยู่ช่วงไหน</p>' +
        '<div class="card bt-t" style="width:' + (V ? 880 : 1100) + 'px;padding:12px 22px 16px;background:#fff;text-align:center"><p style="font-weight:600;font-size:26px;color:var(--ink2)">โต๊ะ 6 · ตัวอย่างหนึ่งราย</p><p style="font-weight:700;font-size:' + (V ? 40 : 52) + 'px"><span class="bt-s7" style="color:var(--main)">7 นาทีก่อนรับ</span> + <span class="bt-s8" style="color:var(--d)">8 นาทีหลังรับ</span> <span class="bt-s15">= 15</span></p></div>');
      Object.assign(this, { n: q(host, '.bt-n'), a: q(host, '.bt-a'), b: q(host, '.bt-b'), c: q(host, '.bt-c'), t: q(host, '.bt-t'), s7: q(host, '.bt-s7'), s8: q(host, '.bt-s8'), s15: q(host, '.bt-s15') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.keep - 0.5, undefined, V ? mid(540, 560) : mid(520, 440), -1);
      CF.pop(this.b, t, C.other - 0.5, undefined, V ? mid(540, 720) : mid(1400, 440), 1);
      CF.pop(this.c, t, C.drop - 0.5, undefined, V ? mid(540, 900) : mid(960, 650), -1);
      CF.pop(this.t, t, C.moved - 0.4, undefined, V ? mid(540, 1120) : mid(960, 850), 1);
      this.s7.style.opacity = seg(t, C.s7 - 0.3, C.s7 + 0.1).toFixed(2); this.s8.style.opacity = seg(t, C.s8 - 0.3, C.s8 + 0.1).toFixed(2); this.s15.style.opacity = seg(t, C.tot - 0.3, C.tot + 0.1).toFixed(2);
    },
  };

  // =========================================================================================== sample: ten cards and one question
  CF.scenes.sample = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'sample');
      this.C = { pick: T('สุ่มดู', 'สิบใบ'), days: T('ทั้งสองวัน'), good: T('ตัวเลขบนจอดูดี', 'ดูดี'), ask: T('ทันพัก', 'ได้กินทัน'), clock: T('นาฬิกาไม่รู้'), eat: T('ไม่มีเวลานั่งกิน', 'แทบไม่มี') };
      host.insertAdjacentHTML('beforeend', '<p class="pill sm-n" style="font-size:36px">สุ่มดูบัตรเวลา 10 ใบ</p>' +
        '<div class="sm-d" style="width:' + (V ? 880 : 1300) + 'px;display:flex;gap:8px;justify-content:space-between">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => '<p class="card sm-k' + i + '" style="position:relative;flex:1;text-align:center;font-weight:700;font-size:' + (V ? 28 : 36) + 'px;padding:8px 0 10px;border-radius:14px;' + ([2, 5, 8].includes(i) ? 'background:#BFE5CC' : '') + '">🎫</p>').join('') + '</div>' +
        '<p class="note green sm-g" style="font-size:' + (V ? 32 : 38) + 'px">รวมทั้งใบที่เลขบนจอดูดี ✓</p>' +
        '<p class="sticker sm-q" style="font-size:' + (V ? 34 : 44) + 'px;white-space:normal;width:' + (V ? 880 : 1100) + 'px;text-align:center">ถามคนที่กำลังลุก: “วันนี้ได้กินทันพักไหมคะ?”</p>' +
        '<p class="stamp sm-s" style="font-size:' + (V ? 36 : 46) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center">บางคนได้อาหารแล้ว แต่แทบไม่มีเวลานั่งกิน</p>');
      Object.assign(this, { n: q(host, '.sm-n'), d: q(host, '.sm-d'), ks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => q(host, '.sm-k' + i)), g: q(host, '.sm-g'), qq: q(host, '.sm-q'), s: q(host, '.sm-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.d, t, C.pick - 0.4, undefined, V ? mid(540, 600) : mid(960, 470), 0);
      this.ks.forEach((e, i) => { e.style.opacity = seg(t, C.pick - 0.2 + i * 0.07, C.pick + 0.1 + i * 0.07).toFixed(2); });
      CF.pop(this.g, t, C.good - 0.4, undefined, V ? mid(540, 780) : mid(960, 640), -1);
      CF.slam(this.qq, t, C.ask - 0.5, V ? mid(540, 990) : mid(960, 790), -2, 1.5);
      CF.slam(this.s, t, C.eat - 0.6, V ? mid(540, 1230) : mid(960, 960), -2, 1.5);
    },
  };

  // =========================================================================================== close: a new first question, no race sign, no winner yet
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close');
      this.C = { sign: T('ป้ายแข่ง', 'เอาป้าย'), board: T('บนกระดาน', 'ตัวเลขอยู่'), first: T('คำถามแรก'), q: T('ได้กินกี่โมง'), ten: T('บัตรสิบใบ'), drawer: T('ลิ้นชัก'), see: T('ดูวิธี'), name: T('เข็มทิศ') };
      host.insertAdjacentHTML('beforeend', '<p class="pill cl-t" style="font-size:' + (V ? 34 : 36) + 'px">หลังมื้อที่สอง</p>' +
        '<p class="note pink cl-sign" style="font-size:' + (V ? 38 : 46) + 'px;text-decoration:line-through">🏆 แข่งทำเวลาให้เร็วที่สุด</p>' +
        '<p class="note cl-bd" style="font-size:' + (V ? 32 : 38) + 'px">📊 บนกระดานยังมีตัวเลขอยู่</p>' +
        '<p class="sticker cl-q" style="font-size:' + (V ? 36 : 50) + 'px;white-space:normal;width:' + (V ? 880 : 1300) + 'px;text-align:center">“คนที่เข้าคิวตอนเที่ยง ได้กินกี่โมง?”</p>' +
        '<p class="note blue cl-k" style="font-size:' + (V ? 32 : 38) + 'px">🎫 ใช้บัตร 10 ใบ ตัดสินเรื่องรอบรับอีกที</p>' +
        '<p class="note green cl-dr" style="font-size:' + (V ? 32 : 38) + 'px">🗄️ ใบเสนอราคาเตา ยังวางอยู่ในลิ้นชัก</p>' + siteBlock(V, 'Economics / Measurement · Charles Goodhart, Donald Campbell'));
      Object.assign(this, { t: q(host, '.cl-t'), sign: q(host, '.cl-sign'), bd: q(host, '.cl-bd'), q: q(host, '.cl-q'), k: q(host, '.cl-k'), dr: q(host, '.cl-dr') }, siteEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.see - 0.3;
      CF.pop(this.t, t, 0.1, out, at(L.tx, L.ty - 10), -2);
      CF.pop(this.sign, t, C.sign - 0.4, out, V ? mid(540, 560) : mid(620, 430), -2);
      CF.pop(this.bd, t, C.board - 0.4, out, V ? mid(540, 700) : mid(1400, 430), 2);
      slamO(this.q, t, C.first - 0.2, out, V ? mid(540, 900) : mid(960, 650), -2, 1.5);
      CF.pop(this.k, t, C.ten - 0.4, out, V ? mid(540, 1100) : mid(620, 850), -1);
      CF.pop(this.dr, t, C.drawer - 0.4, out, V ? mid(540, 1230) : mid(1400, 850), 1);
      siteRender(this, t, V, C.see, C.name);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
