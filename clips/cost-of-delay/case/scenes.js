/* Cost of Delay, episode 22 of the restaurant series (docs/videos/series.md). One scene module per id, drawn from
   scene-local time only, same look and helpers (cf.js) as episodes 4–21. Unit = customer-minutes over the same base of five
   lunches. Path A (move the ready-to-serve card): ~2 min x ~20 orders = 40 per lunch = 200. Path B (pickup windows): ~3 min
   x ~8 orders, but 6 of those 8 are already counted in A, so 2 x 3 = 6 per lunch = 30. Preparation time (half a meal, one
   day's notice) is a separate account. All numbers are estimates inside the story. Cues are spoken words. */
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
  // =========================================================================================== hook: what does waiting five more lunches cost?
  CF.scenes.hook = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'hook');
      this.C = { delay: T('เลื่อนแก้', 'ห้ามื้อ'), min: T('กี่นาที'), cards: T('บัตรสองทาง', 'ค้างมา'), yd: T('เมื่อวาน'), nod: T('พยักหน้า'), rough: T('เลขคร่าว ๆ', 'เลือกง่าย') };
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'hk-tape') +
        '<p class="sticker hk-q" style="font-size:' + (V ? 38 : 54) + 'px;white-space:normal;width:' + (V ? 900 : 1500) + 'px;text-align:center">ถ้าเลื่อนแก้ไปอีกห้ามื้อ ลูกค้าจะเสียเวลากี่นาที?</p>' +
        card('hk-a', V ? 420 : 520, '#E3EEFB', '<p style="font-weight:600;font-size:24px;color:var(--ink2)">ทางที่ 1</p><p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px">📍 ปรับจุดส่งอาหาร</p>') +
        card('hk-b', V ? 420 : 520, '#E3F3EA', '<p style="font-weight:600;font-size:24px;color:var(--ink2)">ทางที่ 2</p><p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px">🕐 ปรับช่วงนัดรับ</p>') +
        '<p class="note hk-y" style="font-size:' + (V ? 32 : 38) + 'px">สองทางที่ค้างมาจากเมื่อวาน</p>' +
        '<p class="note blue hk-c" style="font-size:' + (V ? 32 : 38) + 'px">หัวหน้าครัว: “ถ้ามีเลขคร่าว ๆ ก็เลือกง่ายขึ้นนะพี่”</p>');
      Object.assign(this, { tape: q(host, '.hk-tape'), qq: q(host, '.hk-q'), a: q(host, '.hk-a'), b: q(host, '.hk-b'), y: q(host, '.hk-y'), c: q(host, '.hk-c') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.slam(this.qq, t, 0.2, V ? mid(540, 480) : mid(960, 330), -2, 1.6);
      CF.pop(this.a, t, C.cards - 0.5, undefined, V ? mid(290, 700) : mid(520, 580), -2);
      CF.pop(this.b, t, C.cards - 0.3, undefined, V ? mid(790, 700) : mid(1400, 580), 2);
      CF.pop(this.y, t, C.yd - 0.4, undefined, V ? mid(540, 880) : mid(960, 760), -1);
      CF.pop(this.c, t, C.nod - 0.4, undefined, V ? mid(540, 1060) : mid(960, 900), 1);
    },
  };

  // =========================================================================================== unit: customer-minutes over five lunches
  CF.scenes.unit = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'unit');
      this.C = { unit: T('หน่วยเดียวกัน'), cm: T('นาทีลูกค้า'), ex: T('สิบคน', 'ลูกค้าสิบ'), twenty: T('ยี่สิบนาทีลูกค้า', 'ยี่สิบ'), base: T('ห้ามื้อเที่ยง', 'ฐานเวลา'), est: T('ประมาณการ'), name: T('คอสต์'), price: T('ราคาเท่าไหร่', 'มีราคา') };
      host.insertAdjacentHTML('beforeend', '<p class="pill un-n" style="font-size:36px">หน่วยเดียวกันทุกทาง</p>' +
        card('un-f', V ? 880 : 1000, '#fff', '<p style="font-weight:700;font-size:' + (V ? 44 : 56) + 'px;text-align:center">นาที × จำนวนลูกค้า = <span style="color:var(--main)">นาทีลูกค้า</span></p>') +
        card('un-e', V ? 880 : 1000, '#FFF4E3', '<p style="font-weight:600;font-size:26px;color:var(--ink2)">ตัวอย่าง</p><p style="font-weight:700;font-size:' + (V ? 38 : 48) + 'px">10 คน × 2 นาที = 20 นาทีลูกค้า</p>') +
        '<p class="sticker un-b" style="font-size:' + (V ? 34 : 44) + 'px">ฐานเดียวกัน: 5 มื้อเที่ยง</p>' +
        '<p class="stamp un-s" style="font-size:' + (V ? 34 : 44) + 'px">ทุกตัวเลขเป็นประมาณการในเรื่อง</p>' +
        '<p class="t red un-h" style="font-size:' + (V ? 70 : 96) + 'px;line-height:1.05">Cost of Delay</p><p class="t mute un-p" style="font-size:' + (V ? 30 : 38) + 'px">การรอแก้ มีราคาเท่าไหร่?</p>');
      Object.assign(this, { n: q(host, '.un-n'), f: q(host, '.un-f'), e: q(host, '.un-e'), b: q(host, '.un-b'), s: q(host, '.un-s'), h: q(host, '.un-h'), p: q(host, '.un-p') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, C.unit - 0.5, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.f, t, C.cm - 0.5, undefined, V ? mid(540, 560) : mid(960, 440), -1);
      CF.pop(this.e, t, C.ex - 0.4, undefined, V ? mid(540, 780) : mid(960, 620), 1);
      CF.pop(this.b, t, C.base - 0.5, undefined, V ? mid(540, 960) : mid(560, 800), -2);
      CF.slam(this.s, t, C.est - 0.5, V ? mid(540, 1100) : mid(1360, 800), 2, 1.5); if (V) { this.s.style.whiteSpace = 'normal'; this.s.style.width = '900px'; this.s.style.textAlign = 'center'; }
      CF.slam(this.h, t, C.name - 0.2, V ? at(L.tx, 1180) : at(L.tx, 880), -2, 1.5);
      CF.pop(this.p, t, C.price - 0.4, undefined, V ? at(L.tx, 1330) : at(L.tx + 700, 910));
    },
  };

  // =========================================================================================== path A: move the ready-to-serve card
  CF.scenes.patha = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'patha');
      this.C = { a: T('ทางแรก'), six: T('หกออเดอร์'), four: T('สี่นาที'), two: T('สองนาที'), twenty: T('ยี่สิบใบ', 'ราวยี่สิบ'), forty: T('สี่สิบนาทีลูกค้า'), five: T('ห้ามื้อ'), t200: T('สองร้อย') };
      host.insertAdjacentHTML('beforeend', '<p class="pill pa-n" style="font-size:36px">ทางที่ 1 · ย้ายบัตรอาหารพร้อมเสิร์ฟ</p>' +
        card('pa-c', V ? 880 : 1100, '#E3EEFB', '<p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px">📍 ไปจุดที่คนหน้าร้านมองเห็นก่อน</p><p style="font-weight:600;font-size:' + (V ? 26 : 30) + 'px;margin-top:4px">จากบัตร 6 ออเดอร์ใหม่: อาหารพร้อม → ถึงมือลูกค้า เฉลี่ย 4 นาที</p>') +
        ['ลดได้ ≈ 2 นาที', '× ≈ 20 ออเดอร์ต่อมื้อ', '= 40 นาทีลูกค้าต่อมื้อ'].map((s, i) => '<p class="sticker pa-r' + i + '" style="font-size:' + (V ? 34 : 44) + 'px">' + s + '</p>').join('') +
        '<p class="stamp green pa-t" style="font-size:' + (V ? 40 : 54) + 'px">5 มื้อ ≈ 200 นาทีลูกค้า</p>');
      Object.assign(this, { n: q(host, '.pa-n'), c: q(host, '.pa-c'), rs: [0, 1, 2].map((i) => q(host, '.pa-r' + i)), t: q(host, '.pa-t') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, C.a - 0.4, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.c, t, C.six - 0.6, undefined, V ? mid(540, 600) : mid(960, 460), -1);
      const T0 = [C.two, C.twenty, C.forty], P = V ? [[540, 800], [540, 920], [540, 1040]] : [[520, 700], [960, 700], [1400, 700]];
      this.rs.forEach((e, i) => CF.pop(e, t, T0[i] - 0.5, undefined, mid(P[i][0], P[i][1]), [-2, 2, -1][i]));
      CF.slam(this.t, t, C.t200 - 0.7, V ? mid(540, 1230) : mid(960, 900), -2, 1.6);
    },
  };

  // =========================================================================================== path B: adjust the pickup windows, no double counting
  CF.scenes.pathb = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'pathb');
      this.C = { b: T('ทางที่สอง'), three: T('สามนาที'), eight: T('แปดใบ'), six: T('หกใบ'), dbl: T('นับซ้ำ'), two: T('เหลือสอง', 'สองใบ'), six2: T('หกนาทีลูกค้า'), t30: T('สามสิบ') };
      const dots = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => '<p class="pb-d' + i + '" style="flex:1;text-align:center;border-radius:12px;padding:6px 0 8px;font-weight:700;font-size:' + (V ? 26 : 34) + 'px;border:4px solid var(--ink)">🎫</p>').join('');
      host.insertAdjacentHTML('beforeend', '<p class="pill pb-n" style="font-size:36px">ทางที่ 2 · ปรับช่วงนัดรับ</p>' +
        card('pb-c', V ? 880 : 1100, '#E3F3EA', '<p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px">ลดได้ ≈ 3 นาที เฉพาะออเดอร์ที่ชนกับนัดรับ ≈ 8 ใบต่อมื้อ</p><div style="display:flex;gap:8px;margin-top:10px">' + dots + '</div>') +
        '<p class="note pb-x" style="font-size:' + (V ? 32 : 40) + 'px">6 ใน 8 ใบ นับไว้ที่ทางที่ 1 แล้ว → ไม่นับซ้ำ</p>' +
        '<p class="sticker pb-s" style="font-size:' + (V ? 34 : 44) + 'px">เหลือ 2 ใบ × 3 นาที = 6 นาทีลูกค้าต่อมื้อ</p>' +
        '<p class="stamp pb-t" style="font-size:' + (V ? 40 : 54) + 'px">5 มื้อ ≈ 30 นาทีลูกค้า</p>');
      Object.assign(this, { n: q(host, '.pb-n'), c: q(host, '.pb-c'), ds: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => q(host, '.pb-d' + i)), x: q(host, '.pb-x'), s: q(host, '.pb-s'), t: q(host, '.pb-t') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, C.b - 0.4, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.c, t, C.three - 0.5, undefined, V ? mid(540, 600) : mid(960, 470), -1);
      this.ds.forEach((e, i) => { const grey = i < 6 ? seg(t, C.dbl - 0.2, C.dbl + 0.3) : 0; e.style.opacity = seg(t, C.eight - 0.2, C.eight + 0.1).toFixed(2); e.style.background = grey > 0.5 ? '#D9D2C4' : '#FFE680'; e.style.filter = grey > 0.5 ? 'grayscale(1)' : ''; });
      CF.pop(this.x, t, C.six - 0.5, undefined, V ? mid(540, 860) : mid(960, 650), -1);
      CF.pop(this.s, t, C.two - 0.5, undefined, V ? mid(540, 1010) : mid(960, 790), 1);
      CF.slam(this.t, t, C.t30 - 0.7, V ? mid(540, 1190) : mid(960, 930), -2, 1.6);
    },
  };

  // =========================================================================================== prep: the cost of waiting is not the preparation time
  CF.scenes.prep = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'prep');
      this.C = { prep: T('เวลาเตรียมงาน'), half: T('ครึ่งมื้อ'), day: T('ล่วงหน้าหนึ่งวัน', 'หนึ่งวัน'), notw: T('ไม่ใช่เวลาที่ลูกค้ารอ'), acc: T('คนละบัญชี') };
      host.insertAdjacentHTML('beforeend', '<p class="pill pr-n" style="font-size:36px">สองบัญชี แยกกัน</p>' +
        card('pr-a', V ? 880 : 760, '#FBE6E1', '<p style="font-weight:700;font-size:' + (V ? 30 : 36) + 'px">⏳ ต้นทุนของการรอ</p><p style="font-weight:600;font-size:' + (V ? 26 : 30) + 'px">นาทีลูกค้า · คนที่รอ</p>') +
        card('pr-b', V ? 880 : 760, '#E3EEFB', '<p style="font-weight:700;font-size:' + (V ? 30 : 36) + 'px">🛠️ เวลาเตรียมงาน</p><p style="font-weight:600;font-size:' + (V ? 26 : 30) + 'px">เวลาของทีม · ไม่เอามารวม</p>') +
        '<p class="note pr-h" style="font-size:' + (V ? 32 : 38) + 'px">ย้ายบัตร: ใช้ครึ่งมื้อ</p><p class="note green pr-i" style="font-size:' + (V ? 32 : 38) + 'px">ปรับนัดรับ: แจ้งลูกค้าล่วงหน้า 1 วัน</p>' +
        '<p class="stamp pr-s" style="font-size:' + (V ? 36 : 48) + 'px">คนละบัญชี ห้ามรวมกัน</p>');
      Object.assign(this, { n: q(host, '.pr-n'), a: q(host, '.pr-a'), b: q(host, '.pr-b'), h: q(host, '.pr-h'), i: q(host, '.pr-i'), s: q(host, '.pr-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.b, t, C.prep - 0.5, undefined, V ? mid(540, 600) : mid(1400, 480), 1);
      CF.pop(this.h, t, C.half - 0.4, undefined, V ? mid(540, 770) : mid(1400, 650), -2);
      CF.pop(this.i, t, C.day - 0.4, undefined, V ? mid(540, 880) : mid(1400, 760), 2);
      CF.pop(this.a, t, C.notw - 0.5, undefined, V ? mid(540, 1040) : mid(520, 480), -1);
      CF.slam(this.s, t, C.acc - 0.6, V ? mid(540, 1230) : mid(960, 930), -2, 1.5);
    },
  };

  // =========================================================================================== close: try path A; the first card goes to the new place
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close');
      this.C = { pick: T('ทดลองทางแรก'), more: T('ลดได้มากกว่า'), fast: T('เริ่มได้เร็วกว่า'), vs: T('สองร้อยเทียบ', 'สองร้อย'), est: T('ประมาณการ'), lay: T('วางบัตร', 'หัวหน้าครัว'), place: T('ที่ใหม่'), see: T('ดูวิธี'), name: T('เข็มทิศ') };
      host.insertAdjacentHTML('beforeend', '<p class="pill cl-t" style="font-size:' + (V ? 34 : 36) + 'px">เทียบสองทาง (ประมาณการ)</p>' +
        card('cl-a', V ? 880 : 620, '#E3EEFB', '<p style="font-weight:600;font-size:24px;color:var(--ink2)">ทางที่ 1 · ย้ายบัตร</p><p style="font-weight:700;font-size:' + (V ? 40 : 46) + 'px">200 นาทีลูกค้า ✓</p><p style="font-weight:600;font-size:24px">เริ่มได้ภายในครึ่งมื้อ</p>') +
        card('cl-b', V ? 880 : 620, '#E3F3EA', '<p style="font-weight:600;font-size:24px;color:var(--ink2)">ทางที่ 2 · ปรับนัดรับ</p><p style="font-weight:700;font-size:' + (V ? 40 : 46) + 'px">30 นาทีลูกค้า</p><p style="font-weight:600;font-size:24px">ต้องแจ้งลูกค้าล่วงหน้า 1 วัน</p>') +
        '<p class="stamp cl-e" style="font-size:' + (V ? 34 : 44) + 'px">ประมาณการ · รอดูมื้อจริง</p>' +
        '<p class="note cl-l" style="font-size:' + (V ? 34 : 40) + 'px;white-space:normal;width:' + (V ? 860 : 1100) + 'px;text-align:center">🎫 หัวหน้าครัววางบัตรอาหารพร้อมเสิร์ฟ ใบแรก ลงที่ใหม่</p>' +
        nextCard(V, 'cl-next', 'Retrospective', 'ลองไปแล้ว ทีมเห็นอะไร จะเปลี่ยนอะไรต่อ?') + siteBlock(V, 'Lean Product Development · Don Reinertsen'));
      Object.assign(this, { t: q(host, '.cl-t'), a: q(host, '.cl-a'), b: q(host, '.cl-b'), e: q(host, '.cl-e'), l: q(host, '.cl-l'), next: q(host, '.cl-next') }, siteEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.see - 0.3;
      CF.pop(this.t, t, 0.1, out, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.pick - 0.5, out, V ? mid(540, 590) : mid(520, 460), -1);
      CF.pop(this.b, t, C.fast + 0.6, out, V ? mid(540, 830) : mid(1400, 460), 1);
      slamO(this.e, t, C.est - 0.6, out, V ? mid(540, 1030) : mid(960, 720), -2, 1.5); if (V) { this.e.style.whiteSpace = 'normal'; this.e.style.width = '900px'; this.e.style.textAlign = 'center'; }
      CF.pop(this.l, t, C.lay - 0.6, out, V ? mid(540, 1210) : mid(960, 880), -1);
      CF.pop(this.next, t, C.see - 0.1, undefined, V ? mid(540, 560) : mid(1380, 330), -2);
      siteRender(this, t, V, C.see, C.name);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
