/* Value Stream Mapping, episode 21 of the restaurant series (docs/videos/series.md). One scene module per id, drawn from
   scene-local time only, same look and helpers (cf.js) as episodes 4–20. The old table-six card only opens the question
   (7 min before accepted + 8 after, nothing about the kitchen). From the next lunch each NEW order gets five time points
   and two boxes per stretch (working / waiting); six new orders average 4 + 1 + 6 + 4 = 15 min, 6 of them real work. The
   finding (food ready, hand-off blocked) is stated as seen on new orders only and still to be compared with other cards.
   No specific menu. Cues are spoken words. */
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
  const STAGES = ['เข้าคิว', 'รับออเดอร์', 'เริ่มทำ', 'อาหารพร้อม', 'ส่งถึงลูกค้า'];
  // the four stretches between the five points: [label, minutes, kind] (average of six new orders; hypothetical)
  const SEG = [['รอรับ', 4, 'wait'], ['รอเริ่มทำ', 1, 'wait'], ['ทำจริง', 6, 'work'], ['รอส่ง', 4, 'wait']];
  const kcol = (k) => (k === 'work' ? 'var(--d)' : 'var(--main)');

  // =========================================================================================== hook: the old card knows 7 + 8 and nothing about the kitchen
  CF.scenes.hook = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'hook');
      this.C = { flip: T('พลิกบัตร'), after: T('หลังรับออเดอร์'), seven: T('เจ็ดนาที'), eight: T('แปดนาที', 'อีกแปด'), who: T('ใครทำอะไร', 'ตรงไหน'), none: T('ไม่มีใครรู้', 'ยังไม่มีใคร') };
      const blk = (cls, a, b, c) => '<div class="' + cls + '" style="flex:1;text-align:center;border-radius:14px;padding:8px 8px 12px;background:' + c + '"><p style="font-weight:600;font-size:' + (V ? 24 : 28) + 'px;color:var(--ink2)">' + a + '</p><p style="font-weight:700;font-size:' + (V ? 48 : 60) + 'px">' + b + '</p></div>';
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'hk-tape') +
        '<p class="sticker hk-q" style="font-size:' + (V ? 38 : 54) + 'px;white-space:normal;width:' + (V ? 900 : 1500) + 'px;text-align:center">แปดนาทีหลังรับออเดอร์… อยู่ในครัวกี่นาที?</p>' +
        '<div class="card hk-c" style="width:' + (V ? 880 : 1000) + 'px;padding:12px 18px 16px;background:#fff"><p style="font-weight:700;font-size:' + (V ? 28 : 32) + 'px;color:var(--ink2)">บัตรใบเดิม · โต๊ะ 6</p><div style="display:flex;gap:10px;margin-top:8px">' + blk('hk-b1', 'ก่อนกดรับ', '7 นาที', '#FBE6E1') + blk('hk-b2', 'หลังรับ', '8 นาที', '#E3EEFB') + '</div></div>' +
        '<p class="stamp hk-s" style="font-size:' + (V ? 40 : 56) + 'px">ในครัวกี่นาที?</p>' +
        '<p class="note hk-n" style="font-size:' + (V ? 32 : 38) + 'px">ใครทำอะไรอยู่ตรงไหน… ยังไม่มีใครรู้</p>');
      Object.assign(this, { tape: q(host, '.hk-tape'), qq: q(host, '.hk-q'), c: q(host, '.hk-c'), b1: q(host, '.hk-b1'), b2: q(host, '.hk-b2'), s: q(host, '.hk-s'), n: q(host, '.hk-n') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.slam(this.qq, t, 0.2, V ? mid(540, 480) : mid(960, 330), -2, 1.6);
      CF.pop(this.c, t, C.flip - 0.3, undefined, V ? mid(540, 760) : mid(960, 610), -1);
      this.b1.style.opacity = seg(t, C.seven - 0.3, C.seven + 0.1).toFixed(2); this.b2.style.opacity = seg(t, C.eight - 0.3, C.eight + 0.1).toFixed(2);
      CF.slam(this.s, t, C.who - 0.5, V ? mid(700, 960) : mid(1450, 850), 4, 1.6);
      CF.pop(this.n, t, C.none - 0.4, undefined, V ? mid(540, 1170) : mid(620, 880), -2);
    },
  };

  // =========================================================================================== map: five time points, two boxes per stretch
  CF.scenes.map = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'map');
      this.C = { five: T('ห้าจุด'), s: [T('เข้าคิว'), T('รับออเดอร์'), T('เริ่มทำ'), T('อาหารพร้อม'), T('ส่งถึงลูกค้า')], two: T('สองช่อง'), work: T('เดินอยู่จริง'), wait: T('นั่งรอ'), sum: T('รวมกัน') };
      host.insertAdjacentHTML('beforeend', '<p class="pill mp-n" style="font-size:36px">ออเดอร์ใหม่ · มื้อเที่ยงถัดไป</p>' +
        STAGES.map((s, i) => '<div class="card mp-s' + i + '" style="width:' + (V ? 360 : 300) + 'px;padding:8px 12px 12px;text-align:center"><p style="font-weight:600;font-size:22px;color:var(--ink2)">จุดที่ ' + (i + 1) + '</p><p style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px">' + s + '</p></div>').join('') +
        '<div class="mp-lg" style="display:flex;gap:18px"><p class="sticker" style="font-size:' + (V ? 28 : 34) + 'px;background:#BFE5CC">ช่อง 1 · เวลาทำจริง</p><p class="sticker" style="font-size:' + (V ? 28 : 34) + 'px;background:#F7C6BD">ช่อง 2 · เวลารอ</p></div>' +
        '<p class="stamp green mp-t" style="font-size:' + (V ? 34 : 44) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center">ทำจริง + รอ = เวลาทั้งหมดที่ลูกค้าเจอ</p>');
      Object.assign(this, { n: q(host, '.mp-n'), ss: [0, 1, 2, 3, 4].map((i) => q(host, '.mp-s' + i)), lg: q(host, '.mp-lg'), t: q(host, '.mp-t') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, C.five - 0.5, undefined, at(L.tx, L.ty - 10), -2);
      // five boxes in a row on desktop, a vertical chain on the phone
      this.ss.forEach((e, i) => CF.pop(e, t, C.s[i] - 0.4, undefined, V ? mid(540, 560 + i * 135) : mid(260 + i * 350, 500), [-1, 1, -1, 1, -1][i]));
      CF.pop(this.lg, t, C.two - 0.4, undefined, V ? at(80, 1260) : at(L.tx + 200, 700));
      if (V) this.lg.style.flexDirection = 'column';
      CF.slam(this.t, t, C.sum - 0.5, V ? mid(540, 1440) : mid(960, 900), -2, 1.5);
    },
  };

  // =========================================================================================== name: one line, two numbers under every step
  CF.scenes.name = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'name');
      this.C = { name: T('แวลู', 'สตรีม'), line: T('เส้นเดียว', 'แผนผัง'), under: T('ใต้ทุกขั้น', 'แยกเวลา'), guess: T('ไม่ต้องเดา', 'เดาจาก'), kitchen: T('ครัวช้า'), front: T('หน้าร้านช้า') };
      host.insertAdjacentHTML('beforeend', '<p class="t red nm-h" style="font-size:' + (V ? 80 : 108) + 'px;line-height:1.05">Value Stream<br>Mapping</p>' +
        '<div class="card nm-d" style="width:' + (V ? 880 : 1300) + 'px;padding:12px 16px 14px;background:#fff"><div style="display:flex;gap:6px;justify-content:space-between">' + STAGES.map((s) => '<div style="flex:1;text-align:center;border:3px solid var(--ink);border-radius:10px;padding:4px 2px 6px;font-weight:700;font-size:' + (V ? 22 : 28) + 'px">' + s + '</div>').join('<div style="align-self:center;font-weight:700">→</div>') + '</div><div style="display:flex;gap:6px;justify-content:space-between;margin-top:8px">' + STAGES.map(() => '<div style="flex:1;text-align:center;font-weight:600;font-size:' + (V ? 20 : 24) + 'px;color:var(--ink2)">ทำ ▢<br>รอ ▢</div>').join('<div style="width:14px"></div>') + '</div></div>' +
        '<p class="note pink nm-a" style="font-size:' + (V ? 34 : 40) + 'px;text-decoration:line-through">ครัวช้า?</p><p class="note blue nm-b" style="font-size:' + (V ? 34 : 40) + 'px;text-decoration:line-through">หน้าร้านช้า?</p>' +
        '<p class="stamp green nm-s" style="font-size:' + (V ? 36 : 46) + 'px">ดูว่าเวลาไปกองอยู่ตรงไหน</p>');
      Object.assign(this, { h: q(host, '.nm-h'), d: q(host, '.nm-d'), a: q(host, '.nm-a'), b: q(host, '.nm-b'), s: q(host, '.nm-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.slam(this.h, t, C.name - 0.2, V ? at(L.tx, L.ty - 20) : at(L.tx, L.ty - 60), -2, 1.5);
      CF.pop(this.d, t, C.line - 0.4, undefined, V ? mid(540, 700) : mid(960, 560), 0);
      CF.pop(this.a, t, C.kitchen - 0.4, undefined, V ? mid(300, 920) : mid(520, 800), -2);
      CF.pop(this.b, t, C.front - 0.4, undefined, V ? mid(780, 1020) : mid(1380, 800), 2);
      CF.slam(this.s, t, C.guess - 0.5, V ? mid(540, 1250) : mid(960, 960), -2, 1.5);
    },
  };

  // =========================================================================================== data: six new orders, 15 minutes, 6 of them real work
  CF.scenes.data = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'data');
      this.C = { six: T('หกออเดอร์', 'มื้อเที่ยง'), a: T('รอก่อนรับ'), b: T('หนึ่งนาที'), w: T('ทำจริงหกนาที', 'ทำจริง'), r: T('อีกสี่นาที', 'พร้อมแล้ว'), tot: T('สิบห้านาที', 'รวม'), only: T('หกนาทีเอง', 'มีแค่') };
      const W2 = V ? 880 : 1500, tot = 15;
      host.insertAdjacentHTML('beforeend', '<p class="pill dt-n" style="font-size:36px">เฉลี่ย 6 ออเดอร์ใหม่ (ตัวอย่างสมมติ)</p>' +
        '<div class="card dt-b" style="width:' + W2 + 'px;padding:14px 14px 16px;background:#fff"><div style="display:flex;gap:6px">' + SEG.map((s, i) => '<div class="dt-g' + i + '" style="width:' + (s[1] / tot * 100) + '%;opacity:0;text-align:center;border-radius:12px;padding:8px 2px 10px;background:' + (s[2] === 'work' ? '#BFE5CC' : '#F7C6BD') + '"><p style="font-weight:600;font-size:' + (V ? 22 : 28) + 'px;color:var(--ink2)">' + s[0] + '</p><p style="font-weight:700;font-size:' + (V ? 36 : 52) + 'px">' + s[1] + '</p></div>').join('') + '</div></div>' +
        '<p class="sticker dt-t" style="font-size:' + (V ? 38 : 48) + 'px">รวม 15 นาที</p>' +
        '<p class="stamp dt-s" style="font-size:' + (V ? 40 : 52) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center">ทำจริง 6 · รอ 9</p>' +
        '<p class="t mute dt-c" style="font-size:' + (V ? 26 : 30) + 'px;white-space:normal;width:' + (V ? 880 : 1300) + 'px">นาที เฉลี่ยจากหกออเดอร์ใหม่ในมื้อเดียว · ไม่ใช่โต๊ะ 6 และไม่ใช่ค่าเฉลี่ยของทั้งร้าน</p>');
      Object.assign(this, { n: q(host, '.dt-n'), b: q(host, '.dt-b'), gs: [0, 1, 2, 3].map((i) => q(host, '.dt-g' + i)), t: q(host, '.dt-t'), s: q(host, '.dt-s'), c: q(host, '.dt-c') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.b, t, C.six - 0.4, undefined, V ? mid(540, 640) : mid(960, 520), 0);
      const T0 = [C.a, C.b, C.w, C.r]; this.gs.forEach((e, i) => { e.style.opacity = seg(t, T0[i] - 0.3, T0[i] + 0.1).toFixed(2); });
      CF.pop(this.t, t, C.tot - 0.4, undefined, V ? mid(540, 860) : mid(960, 700), -2);
      CF.slam(this.s, t, C.only - 0.6, V ? mid(540, 1040) : mid(960, 850), -2, 1.5);
      CF.pop(this.c, t, C.only, undefined, V ? at(L.tx, 1200) : at(L.tx, 960));
    },
  };

  // =========================================================================================== find: ready food waits at the hand-off, on new orders only
  CF.scenes.find = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'find');
      this.C = { point: T('ชี้ช่วงสุดท้าย', 'ชี้'), quote: T('รับลูกค้าที่จองไว้', 'จองไว้'), notstove: T('ไม่ได้ช้าที่เตา', 'ช้าที่เตา'), hand: T('จุดส่ง'), wait: T('ยังไม่รีบสรุป', 'ไม่รีบ'), six: T('หกออเดอร์'), cmp: T('เทียบกับบัตร', 'บัตรใบอื่น') };
      host.insertAdjacentHTML('beforeend', '<p class="pill fd-n" style="font-size:36px">ช่วงสุดท้าย · อาหารพร้อม → ถึงมือลูกค้า</p>' +
        '<div class="card fd-b" style="width:' + (V ? 880 : 1200) + 'px;padding:12px 16px 14px;background:#fff"><div style="display:flex;gap:6px"><div style="width:35%;text-align:center;border-radius:12px;padding:8px;background:#BFE5CC;font-weight:700;font-size:' + (V ? 26 : 32) + 'px">ทำจริง 6</div><div style="width:25%;text-align:center;border-radius:12px;padding:8px;background:#F7C6BD;font-weight:700;font-size:' + (V ? 26 : 32) + 'px;opacity:.55">รอ 5</div><div class="fd-hot" style="width:40%;text-align:center;border-radius:12px;padding:8px;background:#F7C6BD;font-weight:700;font-size:' + (V ? 26 : 32) + 'px;box-shadow:0 0 0 6px var(--main)">รอส่ง 4 ⚠️</div></div></div>' +
        '<p class="note blue fd-q" style="font-size:' + (V ? 32 : 40) + 'px;white-space:normal;width:' + (V ? 860 : 1000) + 'px">หัวหน้าร้าน: “อาหารพร้อมแล้ว แต่หนูกำลังรับลูกค้าที่จองไว้ค่ะ”</p>' +
        '<p class="sticker fd-s" style="font-size:' + (V ? 34 : 42) + 'px;white-space:normal;width:' + (V ? 880 : 1000) + 'px;text-align:center">ไม่ได้ช้าที่เตา · ไปรออยู่ที่จุดส่ง</p>' +
        '<p class="stamp fd-c" style="font-size:' + (V ? 34 : 44) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center">แค่ 6 ออเดอร์ใหม่ มื้อเดียว → ต้องเทียบกับบัตรใบอื่นก่อนสรุป</p>');
      Object.assign(this, { n: q(host, '.fd-n'), b: q(host, '.fd-b'), hot: q(host, '.fd-hot'), q: q(host, '.fd-q'), s: q(host, '.fd-s'), c: q(host, '.fd-c') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.b, t, C.point - 0.4, undefined, V ? mid(540, 580) : mid(780, 470), 0);
      CF.pop(this.q, t, C.quote - 0.6, undefined, V ? mid(540, 800) : mid(700, 640), -1);
      CF.slam(this.s, t, C.notstove - 0.5, V ? mid(540, 1010) : mid(1100, 810), -2, 1.5);
      CF.slam(this.c, t, C.wait - 0.5, V ? mid(540, 1250) : mid(960, 960), -2, 1.5);
    },
  };

  // =========================================================================================== close: two options on the table, and the price of waiting
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close');
      this.C = { two: T('สองทาง'), a: T('ปรับจุดส่งอาหาร', 'จุดส่ง'), b: T('ปรับช่วงนัดรับ', 'ช่วงนัดรับ'), pick: T('ยังไม่หยิบ'), ask: T('อีกหลายมื้อ', 'รอเพิ่มเท่าไหร่'), see: T('ดูวิธี'), name: T('เข็มทิศ') };
      host.insertAdjacentHTML('beforeend', '<p class="pill cl-t" style="font-size:' + (V ? 34 : 36) + 'px">บนโต๊ะ · สองทาง</p>' +
        '<div class="card cl-a" style="width:' + (V ? 880 : 620) + 'px;padding:14px 24px 18px;background:#E3EEFB"><p style="font-weight:600;font-size:26px;color:var(--ink2)">ทางที่ 1</p><p style="font-weight:700;font-size:' + (V ? 36 : 40) + 'px;line-height:1.25">📍 ปรับจุดส่งอาหาร<br><span style="font-size:' + (V ? 26 : 30) + 'px;font-weight:600">ให้คนหน้าร้านเห็นเร็วขึ้นว่าอาหารพร้อม</span></p></div>' +
        '<div class="card cl-b" style="width:' + (V ? 880 : 620) + 'px;padding:14px 24px 18px;background:#E3F3EA"><p style="font-weight:600;font-size:26px;color:var(--ink2)">ทางที่ 2</p><p style="font-weight:700;font-size:' + (V ? 36 : 40) + 'px;line-height:1.25">🕐 ปรับช่วงนัดรับ<br><span style="font-size:' + (V ? 26 : 30) + 'px;font-weight:600">ไม่ให้ชนกับตอนอาหารออก</span></p></div>' +
        '<p class="sticker cl-q" style="font-size:' + (V ? 34 : 42) + 'px;white-space:normal;width:' + (V ? 880 : 1300) + 'px;text-align:center">ถ้าปล่อยไว้อีกหลายมื้อ ลูกค้าจะรอเพิ่มเท่าไหร่?</p>' +
        nextCard(V, 'cl-next', 'Cost of Delay', 'รอแก้ต่ออีกห้ามื้อ ลูกค้าเสียเวลาเท่าไหร่?') + siteBlock(V, 'Lean · Toyota Production System · Rother &amp; Shook'));
      Object.assign(this, { t: q(host, '.cl-t'), a: q(host, '.cl-a'), b: q(host, '.cl-b'), qq: q(host, '.cl-q'), next: q(host, '.cl-next') }, siteEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.see - 0.3;
      CF.pop(this.t, t, C.two - 0.4, out, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.a - 0.5, out, V ? mid(540, 600) : mid(520, 480), -1);
      CF.pop(this.b, t, C.b - 0.5, out, V ? mid(540, 850) : mid(1400, 480), 1);
      slamO(this.qq, t, C.ask - 0.6, out, V ? mid(540, 1120) : mid(960, 780), -2, 1.5);
      CF.pop(this.next, t, C.see - 0.1, undefined, V ? mid(540, 560) : mid(1380, 330), -2);
      siteRender(this, t, V, C.see, C.name);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
