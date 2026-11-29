/* Backcasting, episode 25 of the restaurant series (docs/videos/series.md). Scenes per ContentWriter's production script
   EP25-26-production-v1: the owner learns the meeting starts 12:30, the team counts back to when the last boxes must leave
   (12:15) and when each round must be laid out (11:43 / 12:08). Every time, count and minute is a made-up detail of the story,
   shown as digits. This is a DRAFT plan: nothing has been delivered. No menu, no company name, no sales figure, no new branch.
   Ends on the first-round cell (11:50) and the question that leads into episode 26. Cues are spoken words. */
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
  const line = (cls, text, size, color) => '<p class="t ' + (color || '') + ' ' + cls + '" style="font-size:' + size + 'px">' + text + '</p>';
  const siteBlock = (V, org) => line('cl-see', 'ดูวิธีเต็ม ๆ ได้ที่เว็บ', V ? 44 : 40) +
    '<p class="cl-name" style="position:absolute;left:0;top:0;font-weight:700;font-size:' + (V ? 84 : 76) + 'px;background:var(--ink);color:#fff;padding:10px 40px 22px;border-radius:22px;box-shadow:12px 12px 0 var(--main);white-space:nowrap;transform-origin:0 50%">เข็มทิศกรอบความคิด</p>' +
    '<p class="t mute cl-url" style="font-size:' + (V ? 32 : 30) + 'px">ppongsakorn.github.io/management-framework</p>' +
    '<p class="t mute cl-org" style="font-size:26px;font-weight:600">แนวคิดจาก: ' + org + '</p>' +
    '<p class="t mute cl-ai" style="font-size:24px;font-weight:600">คลิปนี้ทำด้วยเครื่องมือ AI</p>';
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
  const small = (t) => '<p style="font-weight:700;font-size:24px;color:var(--ink2)">' + t + '</p>';
  const big = (t, V, a, b) => '<p style="font-weight:700;font-size:' + (V ? (a || 34) : (b || 40)) + 'px;line-height:1.3">' + t + '</p>';
  // a time card: big digital time over a short label
  const timeCard = (cls, w, bg, time, label, V) => card(cls, w, bg, '<p style="font-weight:700;font-size:' + (V ? 84 : 100) + 'px;line-height:1;color:var(--main)">' + time + '</p><p style="font-weight:700;font-size:' + (V ? 32 : 38) + 'px;margin-top:6px">' + label + '</p>');

  // =========================================================================================== news: 12:30 is the meeting, written at the right edge of the paper
  CF.scenes.news = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'news');
      this.C = { meet: T('ประชุมเที่ยงครึ่ง', 'เที่ยงครึ่ง'), pen: T('หยิบปากกา', 'ปากกา'), stop: T('แล้วหยุด', 'หยุด'), wait: T('เดี๋ยวนะ'), last: T('กล่องสุดท้าย'), table: T('บนโต๊ะเขา', 'บนโต๊ะ') };
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'ne-tape') +
        '<p class="sticker ne-q" style="font-size:' + (V ? 50 : 80) + 'px">ประชุม 12:30 ต้องออกกี่โมง?</p>' +
        card('ne-c', V ? 880 : 760, '#fff', small('📱 ข้อความจากออฟฟิศ') + '<p style="font-weight:700;font-size:' + (V ? 40 : 46) + 'px;line-height:1.25">“ประชุมเที่ยงครึ่งครับ”</p><p style="font-weight:700;font-size:' + (V ? 90 : 110) + 'px;line-height:1.1;color:var(--main)">12:30</p>') +
        card('ne-p', V ? 880 : 900, '#FFFDF6', small('📝 กระดาษจดเวลานัดรับ') +
          '<div style="display:flex;flex-direction:' + (V ? 'column-reverse' : 'row') + ';align-items:' + (V ? 'stretch' : 'center') + ';gap:' + (V ? 14 : 24) + 'px;margin-top:10px">' +
          '<span class="ne-blank" style="flex:1;border-bottom:6px dashed #B9AFA2;min-height:60px;display:flex;align-items:flex-end;font-weight:700;font-size:' + (V ? 34 : 38) + 'px;color:#B9AFA2;white-space:nowrap">ออกจากร้าน __:__ ?</span>' +
          '<span class="ne-w" style="font-weight:700;font-size:' + (V ? 40 : 46) + 'px;text-decoration:underline;text-decoration-thickness:6px;text-decoration-color:var(--main);white-space:nowrap;' + (V ? '' : 'text-align:right') + '">12:30 เริ่มประชุม</span></div>') +
        '<p class="t ne-pen" style="font-size:' + (V ? 70 : 84) + 'px">✏️</p>' +
        '<p class="note blue ne-n" style="font-size:' + (V ? 32 : 40) + 'px;white-space:normal;width:' + (V ? 880 : 1200) + 'px">เดี๋ยวนะ — กล่องสุดท้ายต้องอยู่บนโต๊ะเขา ก่อนเริ่มประชุม</p>');
      Object.assign(this, { tape: q(host, '.ne-tape'), qq: q(host, '.ne-q'), c: q(host, '.ne-c'), p: q(host, '.ne-p'), w: q(host, '.ne-w'), pen: q(host, '.ne-pen'), n: q(host, '.ne-n') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.slam(this.qq, t, 0.0, V ? mid(540, 500) : mid(960, 340), -2, 1.6);
      CF.pop(this.c, t, 0.15, undefined, V ? mid(540, 760) : mid(560, 640), -1);
      CF.pop(this.p, t, Math.max(0.6, C.pen - 0.4), undefined, V ? mid(540, 1040) : mid(1330, 700), 1);
      this.w.style.opacity = seg(t, Math.max(0.9, C.pen), Math.max(1.4, C.pen + 0.5)).toFixed(2);
      const pw = seg(t, Math.max(0.9, C.pen), Math.max(1.4, C.pen + 0.5));
      const mv = seg(t, C.pen + 0.6, C.pen + 1.1);
      CF.pop(this.pen, t, Math.max(0.8, C.pen - 0.1), undefined, V ? at(600 - 160 * mv, 1000 + 40 * mv) : at(1620 - 330 * mv, 650 + 30 * mv), 12);
      CF.pop(this.n, t, C.wait - 0.4, undefined, V ? mid(540, 1270) : mid(960, 930), 1);
    },
  };

  // =========================================================================================== ask: call the person who carries the boxes; three times drawn right to left
  CF.scenes.ask = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'ask');
      this.C = { call: T('โทรกลับ'), when: T('อยากให้ครบที่ห้อง', 'อยากให้ครบ'), r25: T('เที่ยง25', 'เที่ยงยี่สิบห้า', 'ยี่สิบห้า'), lift: T('ขึ้นลิฟต์', 'ลิฟต์'), ten: T('ไว้10', 'เผื่อไว้สิบนาที', 'สิบนาที'), side: T('จดไว้ข้างกัน', 'จดไว้'), r15: T('เที่ยง15', 'ภายในเที่ยงสิบห้า', 'เที่ยงสิบห้า') };
      const w = V ? 700 : 520;
      host.insertAdjacentHTML('beforeend', '<p class="pill as-n" style="font-size:36px">โทรถามคนที่ต้องถือกล่อง</p>' +
        card('as-q', V ? 880 : 780, '#E3EEFB', small('📞 เจ้าของร้านถาม') + big('อยากให้ครบที่ห้องกี่โมง?', V, 34, 40)) +
        card('as-a', V ? 880 : 780, '#E3F3EA', small('📞 ปลายสาย') + big('12:25 ดีที่สุด · ได้มีเวลาวางของก่อนคนเข้า<br>เผื่อ 10 นาที: เดินกลับ → ขึ้นลิฟต์ → ถึงห้อง', V, 30, 34)) +
        timeCard('as-t3', w, '#FBE6E1', '12:30', 'ประชุมเริ่ม', V) + timeCard('as-t2', w, '#E3F3EA', '12:25', 'ถึงห้อง', V) + timeCard('as-t1', w, '#FFF4E3', '12:15', 'ออกจากร้าน · ภายในเวลานี้', V) +
        '<p class="t as-a1" style="font-size:' + (V ? 54 : 70) + 'px;color:var(--main)">←</p><p class="t as-a2" style="font-size:' + (V ? 54 : 70) + 'px;color:var(--main)">←</p>' +
        '<p class="pill as-p" style="font-size:' + (V ? 28 : 32) + 'px;background:var(--main)">เผื่อ 10 นาที</p>');
      Object.assign(this, { n: q(host, '.as-n'), q: q(host, '.as-q'), a: q(host, '.as-a'), t3: q(host, '.as-t3'), t2: q(host, '.as-t2'), t1: q(host, '.as-t1'), a1: q(host, '.as-a1'), a2: q(host, '.as-a2'), p: q(host, '.as-p') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.q, t, C.when - 0.5, undefined, V ? mid(540, 560) : mid(520, 440), -1);
      CF.pop(this.a, t, C.r25 - 0.7, undefined, V ? mid(540, 790) : mid(1400, 440), 1);
      // drawn from the right: 12:30 first, then 12:25, then 12:15
      const P = V ? [[540, 1020], [540, 1255], [540, 1490]] : [[1560, 830], [960, 830], [360, 830]];
      CF.pop(this.t3, t, C.lift - 0.4, undefined, mid(P[0][0], P[0][1]), 1);
      CF.pop(this.a2, t, C.ten - 0.3, undefined, V ? mid(540, 1137, ' rotate(90deg)') : mid(1260, 830), 0);
      CF.pop(this.t2, t, C.ten - 0.2, undefined, mid(P[1][0], P[1][1]), -1);
      CF.pop(this.a1, t, C.r15 - 0.5, undefined, V ? mid(540, 1372, ' rotate(90deg)') : mid(660, 830), 0);
      CF.pop(this.t1, t, C.r15 - 0.4, undefined, mid(P[2][0], P[2][1]), 1);
      CF.pop(this.p, t, C.ten - 0.1, undefined, V ? mid(780, 1137) : mid(1110, 960), -3);
    },
  };

  // =========================================================================================== gap: the draft has a blank, the check of the second round
  CF.scenes.gap = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'gap');
      this.C = { help: T('ออฟฟิศมีคนช่วย', 'คนช่วยถือ'), ten: T('รอบละสิบชุด', 'สิบชุด'), r1: T('11โมง50', 'สิบเอ็ดโมงห้าสิบ'), r2: T('รอบ2เข', 'รอบสองเขาวง', 'เที่ยงสิบห้า'), ask: T('เริ่มตรวจกล่องสุดท้ายกี่โมง', 'ตรวจกล่องสุดท้าย'), shake: T('สายหน้า', 'ส่ายหน้า'), few: T('ทีละสองสามกล่อง'), never: T('ยังไม่เคยจับเวลา', 'ไม่เคยจับเวลา') };
      const row = (a, b) => '<p style="font-weight:700;font-size:' + (V ? 34 : 40) + 'px;line-height:1.5"><span style="color:var(--main)">' + a + '</span> ' + b + '</p>';
      host.insertAdjacentHTML('beforeend', '<p class="pill ga-n" style="font-size:36px">ร่างนัดรับ 10 + 10 ชุด</p>' +
        card('ga-a', V ? 880 : 760, '#FFF4E3', small('📝 รอบแรก') + row('11:50', 'นัดรับ · 10 ชุด')) +
        card('ga-b', V ? 880 : 760, '#FFF4E3', small('📝 รอบสอง') + row('12:15', 'คนถือเดินออก · 10 ชุด')) +
        '<p class="stamp ga-r" style="font-size:' + (V ? 40 : 52) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center;border-style:dashed">เริ่มตรวจรอบสอง __:__ ?</p>' +
        '<p class="note pink ga-s" style="font-size:' + (V ? 30 : 38) + 'px;white-space:normal;width:' + (V ? 880 : 1200) + 'px">ทีละ 2–3 กล่อง พอบอกได้ · 10 กล่องติดกัน ยังไม่เคยจับเวลา</p>');
      Object.assign(this, { n: q(host, '.ga-n'), a: q(host, '.ga-a'), b: q(host, '.ga-b'), r: q(host, '.ga-r'), s: q(host, '.ga-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.r1 - 0.6, undefined, V ? mid(540, 600) : mid(520, 480), -1);
      CF.pop(this.b, t, C.r2 - 0.6, undefined, V ? mid(540, 790) : mid(1400, 480), 1);
      CF.slam(this.r, t, C.ask - 0.6, V ? mid(540, 1000) : mid(960, 720), -2, 1.5);
      CF.pop(this.s, t, C.few - 0.2, undefined, V ? mid(540, 1230) : mid(960, 930), 1);
    },
  };

  // =========================================================================================== drill: ten boxes per round timed with the cards (no cooking shown)
  CF.scenes.drill = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'drill');
      this.C = { rows: T('เรียงกล่องเปล่า', 'กล่องเปล่า'), list: T('ถือรายการ'), count: T('นับซ้ำ'), r1: T('รอบแรก'), four: T('ได้4นาที', 'สี่นาที'), five: T('รอบ25นาที', 'ห้านาที'), note: T('จดทั้งสองค่า', 'จดทั้งสอง'), wait: T('เราเพิ่งวัด'), start: T('นาฬิกาเรายังเริ่มไม่ได้', 'นาฬิกา') };
      const boxes = '<p style="font-size:' + (V ? 50 : 56) + 'px;letter-spacing:4px;line-height:1.35;text-align:center">📦📦📦📦📦📦📦📦📦📦<br>📦📦📦📦📦📦📦📦📦📦</p>';
      const res = (cls, a, b, bg) => card(cls, V ? 420 : 500, bg, small(a) + '<p style="font-weight:700;font-size:' + (V ? 84 : 100) + 'px;line-height:1.05;color:var(--main)">' + b + '<span style="font-size:' + (V ? 40 : 46) + 'px;color:var(--ink)"> นาที</span></p>');
      host.insertAdjacentHTML('beforeend', '<p class="pill dr-n" style="font-size:36px">ซ้อมตรวจและส่งมอบ · 10 กล่องต่อรอบ</p>' +
        card('dr-b', V ? 880 : 900, '#fff', small('📦 กล่องเปล่า 20 ใบ เรียงเป็นสองแถว · ไล่เลขบนบัตรให้ตรงกล่อง') + boxes) +
        res('dr-1', '⏱ รอบแรก', '4', '#E3F3EA') + res('dr-2', '⏱ รอบสอง', '5', '#FFF4E3') +
        '<p class="note blue dr-w" style="font-size:' + (V ? 30 : 38) + 'px;white-space:normal;width:' + (V ? 880 : 1300) + 'px">วัดตอนของเรียงพร้อมแล้ว · ถ้าครัวยังวางมาไม่ครบ นาฬิกาเรายังเริ่มไม่ได้เลย</p>');
      Object.assign(this, { n: q(host, '.dr-n'), b: q(host, '.dr-b'), r1: q(host, '.dr-1'), r2: q(host, '.dr-2'), w: q(host, '.dr-w') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.b, t, C.rows - 0.5, undefined, V ? mid(540, 620) : mid(960, 470), -1);
      CF.pop(this.r1, t, C.four - 0.6, undefined, V ? mid(300, 930) : mid(560, 760), -2);
      CF.pop(this.r2, t, C.five - 0.6, undefined, V ? mid(780, 930) : mid(1360, 760), 2);
      CF.slam(this.w, t, C.wait - 0.5, V ? mid(540, 1180) : mid(960, 960), -1, 1.5);
    },
  };

  // =========================================================================================== trace: from 12:15 back to the kitchen table
  CF.scenes.trace = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'trace');
      this.C = { five: T('เอา5นาที', 'เอาห้านาที', 'ห้านาที'), two: T('อีก2นาที', 'เผื่ออีกสองนาที', 'สองนาที'), back: T('ไล่กลับ'), r2: T('เที่ยง8', 'ก่อนเที่ยงแปด', 'เที่ยงแปด'), r1: T('ส่วนรอบแรก', 'รอบแรก'), r143: T('11โมง43', 'สิบเอ็ดโมงสี่สิบสาม', 'สี่สิบสาม'), open: T('เปิดตารางวันศุกร์', 'ตารางวันศุกร์'), names: T('ขีดชื่อ') };
      const rowc = (cls, a, b, c, d) => card(cls, V ? 900 : 1100, '#fff', small(a) + '<p style="font-weight:700;font-size:' + (V ? 40 : 56) + 'px;line-height:1.25">กล่องพร้อม <span style="color:var(--main)">' + b + '</span> → ออก <span style="color:var(--main)">' + c + '</span></p>');
      host.insertAdjacentHTML('beforeend', '<p class="pill tc-n" style="font-size:36px">ไล่เวลากลับจากที่ต้องออก</p>' +
        '<p class="sticker tc-f" style="font-size:' + (V ? 40 : 56) + 'px">ตรวจ 5 + เผื่อ 2 = 7 นาที</p>' +
        rowc('tc-1', 'รอบแรก · 10 ชุด', '11:43', '11:50') + rowc('tc-2', 'รอบสอง · 10 ชุด', '12:08', '12:15') +
        '<p class="note green tc-s" style="font-size:' + (V ? 30 : 38) + 'px;white-space:normal;width:' + (V ? 880 : 1200) + 'px">📅 ตารางวันศุกร์ — เช็กคนกับที่วางกล่อง · ขีดชื่อคนจัดแต่ละรอบแล้ว</p>');
      Object.assign(this, { n: q(host, '.tc-n'), f: q(host, '.tc-f'), r1: q(host, '.tc-1'), r2: q(host, '.tc-2'), s: q(host, '.tc-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.slam(this.f, t, C.five - 0.5, V ? mid(540, 560) : mid(960, 400), -2, 1.5);
      CF.pop(this.r2, t, C.r2 - 0.5, undefined, V ? mid(540, 900) : mid(960, 700), 1);
      CF.pop(this.r1, t, C.r1 - 0.5, undefined, V ? mid(540, 740) : mid(960, 560), -1);
      CF.pop(this.s, t, C.open - 0.4, undefined, V ? mid(540, 1100) : mid(960, 900), 1);
    },
  };

  // =========================================================================================== call: the word DRAFT stays on the paper; ends on the first-round cell and the question
  CF.scenes.call = {
    init(host, api) {
      const L = this.L, V = (this.L = LAY(api.W, api.H)).V, T = HEARD(api, 'call');
      this.C = { add: T('เจ้าของเขียนเพิ่ม', 'เขียนเพิ่ม'), thu: T('ภายในสี่โมงเย็นวันพฤหัสฯ', 'สี่โมงเย็น'), who: T('พร้อมเมื่อไ', 'ใครต้องพร้อมเมื่อไร'), see: T('ดูวิธี'), nm: T('เข็มทิศ'), start: T('ลองเริ่มจากภาพ', 'เริ่มจากภาพ'), back: T('เดินย้อนกลับ', 'ย้อนกลับ'), phone: T('กำลังจะโทร'), tap: T('แตะช่อง'), ask: T('คนรับยังไม่มา') };
      const row = (a, b, cls) => '<p class="' + (cls || '') + '" style="font-weight:700;font-size:' + (V ? 34 : 38) + 'px;line-height:1.5"><span style="color:var(--main)">' + a + '</span> ' + b + '</p>';
      host.insertAdjacentHTML('beforeend', '<p class="t red cl-h" style="font-size:' + (V ? 80 : 96) + 'px;line-height:1.05">Backcasting</p>' +
        '<p class="note cl-c" style="font-size:' + (V ? 28 : 36) + 'px;white-space:normal;width:' + (V ? 880 : 760) + 'px">เริ่มจากภาพที่ลูกค้าต้องเห็น แล้วเดินย้อนกลับมาหางานที่ต้องทำวันนี้</p>' +
        card('cl-p', V ? 880 : 760, '#FFFDF6', small('📝 ร่างนัด') + row('11:43 → 11:50', 'รอบแรก', 'cl-r1') + row('12:08 → 12:15', 'รอบสอง') + '<p style="font-weight:700;font-size:' + (V ? 28 : 32) + 'px;line-height:1.35">ยืนยันยอดสุดท้ายภายใน พฤหัสฯ 16:00</p>') +
        '<p class="stamp cl-d" style="font-size:' + (V ? 80 : 100) + 'px">ร่าง</p>' +
        '<p class="note pink cl-q" style="font-size:' + (V ? 32 : 40) + 'px;white-space:normal;width:' + (V ? 880 : 760) + 'px">“ถ้าถึงเวลานี้ (11:50) คนรับยังไม่มาล่ะ?”</p>' + siteBlock(V, 'Strategic Planning · Futures Studies'));
      Object.assign(this, { h: q(host, '.cl-h'), c: q(host, '.cl-c'), p: q(host, '.cl-p'), d: q(host, '.cl-d'), r1: q(host, '.cl-r1'), qq: q(host, '.cl-q') }, siteEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.p, t, C.add - 0.4, undefined, V ? mid(540, 640) : mid(1400, 440), 1);
      CF.slam(this.d, t, C.who - 0.7, V ? mid(780, 560, '') : mid(1700, 330, ''), 10, 1.8);
      siteRender(this, t, V, C.nm - 0.35, C.nm);
      CF.slam(this.h, t, C.start - 0.4, V ? at(L.tx, L.ty - 20) : at(L.tx, L.ty - 60), -2, 1.5);
      CF.pop(this.c, t, C.back - 0.8, undefined, V ? mid(540, 800, '') : mid(1400, 700), -1);
      const hl = seg(t, C.tap - 0.3, C.tap);
      this.r1.style.background = 'rgba(255,194,26,' + (0.9 * hl).toFixed(2) + ')';
      this.r1.style.padding = '0 10px'; this.r1.style.borderRadius = '10px';
      CF.pop(this.qq, t, C.ask - 0.6, undefined, V ? mid(540, 1560) : mid(1400, 900), -2);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
