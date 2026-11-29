/* Scenario Planning, episode 26 of the restaurant series (docs/videos/series.md). Scenes per ContentWriter's production script
   EP25-26-production-v1: the night before answering the customer, the team plays out Friday on two things the shop cannot set,
   the front queue (thin / busy) and whether the receiver arrives on time (on time / late). Four cases, then a what-if test,
   then the answer the customer can be given. All times and counts are made-up details of the story, shown as digits.
   The customer has agreed the terms and still owes the final count; nothing has been delivered. No menu, company name, sales
   figure or new branch. Ends on the two cards with "actual departure time" still blank (episode 27). Cues are spoken words. */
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
  const note = (cls, color, text, V, a, b, w) => '<p class="note ' + color + ' ' + cls + '" style="font-size:' + (V ? a : b) + 'px;white-space:normal;width:' + (V ? 880 : (w || 760)) + 'px">' + text + '</p>';

  // ---- the 2 x 2 table shared by scenes 2-4: rows = queue (thin / busy), columns = receiver (on time / late); cell index = row * 2 + col
  const CELLS = [['คิวบาง · มาตรงนัด', 'ตรวจและส่งตามรายการ', '#E3F3EA'], ['คิวบาง · เลยนัด', 'โทรเช็ก · เก็บกล่องที่จุดรับ', '#E3EEFB'], ['คิวแน่น · มาตรงนัด', 'หัวหน้าร้านรับด้านข้าง · คนเสิร์ฟส่งจาน', '#FFF4E3'], ['คิวแน่น · เลยนัด', 'โทรหาคนรับแทน · รักษาคนเสิร์ฟไว้กับคิว', '#FBE6E1']];
  const GP = (V) => V
    ? { cw: 460, ch: 215, cx: [300, 780], cy: [880, 1210], colY: 650, rowY: [730, 1060] }
    : { cw: 440, ch: 250, cx: [1130, 1620], cy: [610, 890], colY: 440, rowX: 700 };
  const gridHTML = (V) => {
    const g = GP(V); let h = '';
    ['คิวบาง', 'คิวแน่น'].forEach((t, i) => { h += '<p class="pill gr-rh' + i + '" style="font-size:' + (V ? 32 : 36) + 'px;background:var(--p)">' + t + '</p>'; });
    ['มาตรงนัด', 'เลยนัด'].forEach((t, i) => { h += '<p class="pill gr-ch' + i + '" style="font-size:' + (V ? 32 : 36) + 'px;background:var(--c)">' + t + '</p>'; });
    CELLS.forEach((c, i) => {
      h += '<div class="gr-gh' + i + '" style="position:absolute;left:0;top:0;width:' + g.cw + 'px;height:' + g.ch + 'px;border:6px dashed #B9AFA2;border-radius:22px;color:#B9AFA2;font-weight:700;font-size:70px;text-align:center;line-height:' + (g.ch - 12) + 'px;transform-origin:50% 50%">?</div>';
      h += '<div class="card gr-c' + i + '" style="width:' + g.cw + 'px;height:' + g.ch + 'px;padding:12px 20px;background:' + c[2] + ';display:flex;flex-direction:column;justify-content:center">' + small(c[0]) + '<p style="font-weight:700;font-size:' + (V ? 29 : 34) + 'px;line-height:1.3">' + c[1] + '</p></div>';
    });
    return h;
  };
  const gridEls = (host) => { const o = {}; for (let i = 0; i < 4; i++) { o['c' + i] = q(host, '.gr-c' + i); o['gh' + i] = q(host, '.gr-gh' + i); } for (let i = 0; i < 2; i++) { o['rh' + i] = q(host, '.gr-rh' + i); o['ch' + i] = q(host, '.gr-ch' + i); } return o; };
  // opts: rowT/colT = times the axis names pop; ghost = time the dashed cells pop; lit = [t0..t3] or null (null = not drawn); dim = cells drawn faint from the start
  const gridRender = (self, t, V, o) => {
    const g = GP(V);
    for (let i = 0; i < 2; i++) {
      CF.pop(self['rh' + i], t, o.rowT, undefined, V ? mid(540, g.rowY[i]) : at(g.rowX, g.cy[i]) + ' translate(0,-50%)', -1);
      CF.pop(self['ch' + i], t, o.colT[i], undefined, V ? mid(g.cx[i], g.colY) : mid(g.cx[i], g.colY), 1);
    }
    for (let i = 0; i < 4; i++) {
      const col = i % 2, row = i >> 1, x = g.cx[col], y = g.cy[row];
      CF.pop(self['gh' + i], t, o.ghost, undefined, mid(x, y), 0);
      const lt = o.lit ? o.lit[i] : null;
      if (lt === null || lt === undefined) { self['c' + i].style.opacity = 0; self['c' + i].style.transform = mid(x, y); }
      else { CF.pop(self['c' + i], t, lt, undefined, mid(x, y), [-1, 1, 1, -1][i]); if (o.dim && o.dim.includes(i)) self['c' + i].style.opacity = (+self['c' + i].style.opacity * 0.38).toFixed(2); }
      if (lt !== null && lt !== undefined) self['gh' + i].style.opacity = 0;
    }
  };

  // =========================================================================================== where: title up from the first frame; clock 11:50, a chair, the plate card
  CF.scenes.where = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'where');
      this.C = { time: T('11โมง50', 'สิบเอ็ดโมงห้าสิบ'), box: T('กล่องครบสิบ'), no: T('คนรับยังไม่มา'), who: T('ใครจะอยู่เฝ้ากล่อง', 'เฝ้ากล่อง'), chair: T('เลื่อนเก้าอี้ว่าง', 'เก้าอี้ว่าง'), night: T('คืนก่อนตอบลูกค้า'), play: T('ลองเล่นเหตุการณ์'), pick: T('ยืนตรงจุดรับของ', 'จุดรับของ'), queue: T('ยืนตรงคิวหน้าร้าน', 'คิวหน้าร้าน') };
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'wh-tape') +
        '<p class="sticker wh-t" style="font-size:' + (V ? 38 : 66) + 'px">ก่อนยืนยันงาน · ซ้อมสถานการณ์</p>' +
        card('wh-clock', V ? 620 : 440, '#fff', small('⏰ นาฬิกา') + '<p style="font-weight:700;font-size:' + (V ? 110 : 120) + 'px;line-height:1;color:var(--main)">11:50</p><p style="font-weight:700;font-size:' + (V ? 34 : 36) + 'px">📦 กล่องครบ 10 ชุด</p>') +
        card('wh-chair', V ? 620 : 440, '#F7F2E9', small('💺 เก้าอี้ข้างโต๊ะ') + big('ว่าง · คนรับยังไม่มา', V, 40, 38)) +
        card('wh-tk', V ? 620 : 440, '#E3F3EA', small('🟢 บัตรพร้อมเสิร์ฟ') + big('วางไว้ข้างกล่อง', V, 36, 38)) +
        '<p class="sticker wh-q" style="font-size:' + (V ? 40 : 58) + 'px;background:var(--main);color:#fff">คนรับยังไม่มา ใครดูคิว?</p>' +
        '<p class="pill wh-p1" style="font-size:' + (V ? 30 : 34) + 'px;background:var(--p)">🧍 ยืนตรงจุดรับของ</p><p class="pill wh-p2" style="font-size:' + (V ? 30 : 34) + 'px;background:var(--c)">🧍 ยืนตรงคิวหน้าร้าน</p>');
      Object.assign(this, { tape: q(host, '.wh-tape'), t: q(host, '.wh-t'), clock: q(host, '.wh-clock'), chair: q(host, '.wh-chair'), tk: q(host, '.wh-tk'), q: q(host, '.wh-q'), p1: q(host, '.wh-p1'), p2: q(host, '.wh-p2') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.slam(this.t, t, 0.0, V ? mid(540, 500) : mid(960, 340), -2, 1.6);
      CF.pop(this.clock, t, Math.max(0.25, C.time - 0.3), undefined, V ? mid(540, 700) : mid(420, 620), -1);
      CF.pop(this.chair, t, C.chair - 0.4, undefined, V ? mid(540, 925) : mid(960, 620), 1);
      CF.pop(this.tk, t, C.play - 0.4, undefined, V ? mid(540, 1085) : mid(1500, 620), -1);
      CF.slam(this.q, t, C.who - 0.5, V ? mid(540, 1270) : mid(960, 860), -2, 1.5);
      CF.pop(this.p1, t, C.pick - 0.3, undefined, V ? mid(540, 1410) : mid(560, 990), -2);
      CF.pop(this.p2, t, C.queue - 0.3, undefined, V ? mid(540, 1490) : mid(1360, 990), 2);
    },
  };

  // =========================================================================================== axes: two things the shop cannot set; the table opens one axis at a time
  CF.scenes.axes = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'axes');
      this.C = { guess: T('จะให้ผมเดา', 'เดาว่าศุกร์นี้'), two: T('หยิบบัตรสองใบ', 'บัตรสองใบ'), rows: T('คิวหน้าร้านยังเดินได้', 'คิวหน้าร้าน'), busy: T('คิวที่คนเสิร์ฟต้องอยู่ประจำ', 'ต้องอยู่ประจำ'), ontime: T('มาตามนัด'), late: T('ยังไม่เห็นตัว', 'ถึงเวลาแล้ว'), split: T('แยกบัตรออฟฟิศ', 'บัตรออฟฟิศ'), phone: T('ผู้ประสานงานของออฟฟิศ', 'ผู้ประสานงาน') };
      host.insertAdjacentHTML('beforeend', '<p class="pill ax-n" style="font-size:36px">สองเรื่องที่ร้านกำหนดไม่ได้</p>' +
        note('ax-q', 'blue', '“จะให้ผมเดาว่าศุกร์นี้คนเยอะไหม?”', V, 30, 34, 520) +
        card('ax-o', V ? 430 : 520, '#E3EEFB', small('🏢 บัตรออฟฟิศ') + big('ชื่อผู้ประสานงาน · จดไว้ที่โทรศัพท์เครื่องเดียว', V, 26, 30)) +
        card('ax-s', V ? 430 : 520, '#E3F3EA', small('🍽 บัตรหน้าร้าน') + big('คิวหน้าร้าน · คนเสิร์ฟ', V, 26, 30)) + gridHTML(V));
      Object.assign(this, { n: q(host, '.ax-n'), q: q(host, '.ax-q'), o: q(host, '.ax-o'), s: q(host, '.ax-s') }, gridEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.q, t, C.guess - 0.3, undefined, V ? mid(540, 520) : mid(380, 480), -1);
      gridRender(this, t, V, { rowT: C.rows - 0.4, colT: [C.ontime - 0.4, C.late - 0.5], ghost: C.rows - 0.3, lit: null });
      CF.pop(this.s, t, C.two, undefined, V ? mid(300, 1470) : mid(380, 700), 1);
      CF.pop(this.o, t, C.split - 0.2, undefined, V ? mid(780, 1470) : mid(380, 880), -1);
    },
  };

  // =========================================================================================== ontime: the two cells on the on-time side light up one by one
  CF.scenes.ontime = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'ontime');
      this.C = { walk: T('เดินเข้ามา'), spot: T('ชี้จุดรับข้างโต๊ะ', 'จุดรับข้างโต๊ะ'), thin: T('ถ้าหน้าร้านยังว่าง', 'หน้าร้านยังว่าง'), two: T('ยกบัตรพร้อมเสิร์ฟขึ้นสองใบ', 'บัตรพร้อมเสิร์ฟ'), busy: T('มีคนรอจานอยู่', 'คนรอจาน'), flip: T('หยิบบัตร'), go: T('ส่งจานตามเดิม', 'ตามเดิม'), side: T('ขยับไปจุดนัดด้านข้าง', 'จุดนัดด้านข้าง'), know: T('จะต้องไปหาใคร', 'ไปหาใคร') };
      host.insertAdjacentHTML('beforeend', '<p class="pill ot-n" style="font-size:36px">ถ้าคนรับมาตามนัด</p>' +
        card('ot-a', V ? 880 : 520, '#fff', small('🧍 คนที่เล่นเป็นคนรับ') + big('เดินเข้ามา · หัวหน้าร้านชี้จุดรับข้างโต๊ะ', V, 28, 32)) +
        card('ot-b', V ? 880 : 520, '#FFF4E3', small('🙋 คนเสิร์ฟ · พลิกบัตรก่อนยกจาน') + big('ไปส่งจานตามเดิม · วิธีรับงานเดียวกับตอนก่อน', V, 26, 30)) + gridHTML(V));
      Object.assign(this, { n: q(host, '.ot-n'), a: q(host, '.ot-a'), b: q(host, '.ot-b') }, gridEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      gridRender(this, t, V, { rowT: 0.2, colT: [0.25, 0.3], ghost: 0.35, lit: [C.thin - 0.2, null, C.busy - 0.4, null] });
      CF.pop(this.a, t, C.walk - 0.3, undefined, V ? mid(540, 520) : mid(380, 520), -1);
      CF.pop(this.b, t, C.flip - 0.5, undefined, V ? mid(540, 1450) : mid(380, 780), 1);
      // the colour of the "late" column stays quiet in this scene
      this.ch1.style.opacity = (+this.ch1.style.opacity * 0.45).toFixed(2); this.gh1.style.opacity = (+this.gh1.style.opacity * 0.45).toFixed(2); this.gh3.style.opacity = (+this.gh3.style.opacity * 0.45).toFixed(2);
    },
  };

  // =========================================================================================== late: the other two cells; one call, the server stays with the queue
  CF.scenes.late = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'late');
      this.C = { again: T('ลองใหม่'), chair: T('เก้าอี้ยังว่าง'), past: T('เลย11โมง50', 'พอเลย', 'เลยสิบเอ็ดโมงห้าสิบ'), call: T('โทรหาผู้ประสานงาน', 'ผู้ประสานงาน'), thin: T('ถ้าคิวยังบาง', 'คิวยังบาง'), keep: T('เก็บกล่องไว้จุดนัด', 'เก็บกล่อง'), busy: T('ถ้าคิวแน่นด้วย', 'คิวแน่น'), stay: T('ให้คนเสิร์ฟอยู่กับลูกค้า', 'อยู่กับลูกค้า'), sub: T('คุยเรื่องคนรับแทน', 'รับแทน'), risk: T('เสี่ยงออกหลังเที่ยง15', 'เสี่ยงออกหลังเที่ยงสิบห้า', 'เที่ยงสิบห้า'), tell: T('แจ้งออฟฟิศ'), plan: T('เปลี่ยนแผนได้ทัน', 'เปลี่ยนแผน') };
      host.insertAdjacentHTML('beforeend', '<p class="pill la-n" style="font-size:36px">ถ้าคนรับเลยนัด</p>' +
        card('la-a', V ? 880 : 520, '#fff', small('📞 หัวหน้าร้านโทร · คนเสิร์ฟอยู่กับคิว') + big('“รอบแรกพร้อมแล้ว คนรับอยู่ตรงไหน หรือส่งเพื่อนมารับแทน?”', V, 26, 30)) +
        '<p class="stamp la-s" style="padding:10px 24px 18px;font-size:' + (V ? 30 : 36) + 'px;white-space:normal;width:' + (V ? 880 : 520) + 'px;text-align:center">เงื่อนไขร่วม · เสี่ยงเลย 12:15 ให้แจ้งออฟฟิศทันที</p>' + gridHTML(V));
      Object.assign(this, { n: q(host, '.la-n'), a: q(host, '.la-a'), s: q(host, '.la-s') }, gridEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      gridRender(this, t, V, { rowT: 0.2, colT: [0.25, 0.3], ghost: 0.35, lit: [0.35, C.thin - 0.3, 0.4, C.busy - 0.4], dim: [0, 2] });
      CF.pop(this.a, t, C.call - 0.6, undefined, V ? mid(540, 520) : mid(380, 540), -1);
      CF.slam(this.s, t, C.risk - 0.6, V ? mid(540, 1450) : mid(380, 860), -2, 1.5);
    },
  };

  // =========================================================================================== test: the owner covers the table; the answer, labelled as a what-if the whole time
  CF.scenes.test = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'test');
      this.C = { cover: T('ปิดตาราง', 'เอามือปิด'), away: T('สมมติผมไม่อยู่', 'ไม่อยู่'), call: T('คนรับโทรมาบอก', 'โทรมาบอก'), twenty: T('ทั้ง20ชุด', 'ทั้งยี่สิบชุดทีเดียว', 'ยี่สิบชุด'), r20: T('เที่ยง20', 'เที่ยงยี่สิบ'), ten: T('เผื่อ10นาที', 'เผื่อสิบนาที'), half: T('เที่ยงครึ่งพอดี', 'เที่ยงครึ่ง'), ask5: T('ก่อนหน้านั้น5นาที', 'ถึงก่อนหน้านั้นห้านาที', 'ห้านาที'), phone: T('โทรหาคนประสานงาน', 'คนประสานงาน'), pick: T('เลือกคนมารับทันรอบเดิม', 'ทันรอบเดิม'), newt: T('คุยเวลาใหม่'), nod: T('พยักหน้า'), hold: T('เก็บไว้') };
      const row = (a, b) => '<p style="font-weight:700;font-size:' + (V ? 36 : 44) + 'px;line-height:1.5"><span style="color:var(--main)">' + a + '</span> ' + b + '</p>';
      host.insertAdjacentHTML('beforeend', '<p class="pill te-n" style="font-size:36px">ลองให้ทีมตอบเอง</p>' +
        '<p class="stamp te-s" style="font-size:' + (V ? 54 : 70) + 'px">สมมติ</p>' +
        card('te-a', V ? 880 : 760, '#FFF4E3', small('🤚 เจ้าของปิดตาราง · สมมติเจ้าของไม่อยู่') + big('คนรับโทรมา: “ขอเอาทั้ง 20 ชุดทีเดียวตอน 12:20”', V, 30, 36)) +
        card('te-b', V ? 880 : 760, '#fff', small('🧮 หัวหน้าร้านไล่เวลา') + row('ถ้าออก 12:20', '→ ถึงประมาณ 12:30') + '<p style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px;line-height:1.4;color:var(--ink2)">ร้านไปห้องเผื่อ 10 นาที · เทียบเส้น <span style="color:var(--main)">12:25</span> ที่เขาขอให้ถึงก่อน</p>') +
        card('te-c', V ? 880 : 760, '#E3F3EA', small('📞 หัวหน้าร้านจะโทรหาผู้ประสานงานของออฟฟิศ') + big('เลือกคนมารับให้ทันรอบเดิม หรือคุยเวลาใหม่กับคนจัดประชุมก่อน', V, 28, 32)));
      Object.assign(this, { n: q(host, '.te-n'), s: q(host, '.te-s'), a: q(host, '.te-a'), b: q(host, '.te-b'), c: q(host, '.te-c') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.slam(this.s, t, 0.3, V ? mid(900, 420) : mid(1650, 330), 8, 1.8);
      CF.pop(this.a, t, C.cover - 0.4, undefined, V ? mid(540, 640) : mid(520, 520), -1);
      CF.pop(this.b, t, C.ten - 0.6, undefined, V ? mid(540, 920) : mid(1380, 560), 1);
      CF.pop(this.c, t, C.phone - 0.5, undefined, V ? mid(540, 1200) : mid(960, 830), -1);
    },
  };

  // =========================================================================================== answer: what the customer can be told; the actual-departure box stays blank
  CF.scenes.answer = {
    init(host, api) {
      const L = this.L, V = (this.L = LAY(api.W, api.H)).V, T = HEARD(api, 'answer');
      this.C = { call: T('เจ้าของโทรกลับ', 'โทรกลับ'), two: T('แบ่ง2รอบ', 'แบ่งสองรอบ'), fri: T('ร้านรับ20ชุด', 'วันศุกร์ร้านรับยี่สิบชุดได้', 'ยี่สิบชุด'), thu: T('ยืนยันยอดสุดท้าย'), phone: T('หัวหน้าร้านจะโทรหาคุณโดยตรง', 'โทรหาคุณโดยตรง'), reply: T('ปลายสายตอบ'), names: T('ส่งชื่อคนรับ', 'ชื่อคนรับ'), note: T('จดข้อตกลง'), see: T('ดูวิธี'), nm: T('เข็มทิศ'), start: T('ถ้าพรุ่งนี้ต่างจากวันที่ซ้อม', 'ต่างจากวันที่ซ้อม'), know: T('รู้ไหมว่าต้องทำอะไร'), log: T('จะจดทั้งเวลาส่งมอบจริง', 'เวลาส่งมอบจริง') };
      const tk = (cls, a, b) => card(cls, V ? 430 : 460, '#fff', small(a) + '<p style="font-weight:700;font-size:' + (V ? 34 : 38) + 'px;color:var(--main)">' + b + '</p><p style="font-weight:700;font-size:' + (V ? 26 : 30) + 'px;line-height:1.35">เวลาออกจริง <span style="border-bottom:5px dashed #B9AFA2;padding:0 26px">__:__</span></p>');
      host.insertAdjacentHTML('beforeend', '<p class="t red cl-h" style="font-size:' + (V ? 70 : 90) + 'px;line-height:1.05">Scenario Planning</p>' +
        card('an-a', V ? 880 : 760, '#E3EEFB', small('📞 เจ้าของตอบลูกค้า') + big('วันศุกร์รับ 20 ชุด · แบ่งสองรอบ รอบละ 10 · นัดรับพร้อมออกจากร้าน 11:50 กับ 12:15 · ยืนยันยอดสุดท้ายก่อน 16:00 วันพฤหัสฯ · ถ้าคนรับติดธุระ หัวหน้าร้านโทรหาคุณโดยตรง', V, 24, 28)) +
        card('an-b', V ? 880 : 760, '#E3F3EA', small('📞 ปลายสาย') + big('ตกลง · จะส่งชื่อคนรับทั้งสองรอบให้', V, 30, 34)) +
        note('an-q', 'pink', 'ถ้าพรุ่งนี้ต่างจากวันที่ซ้อม คนที่อยู่ตรงนั้นรู้ไหมว่าต้องทำอะไร?', V, 32, 40, 800) +
        tk('an-t1', '🧾 บัตรรอบแรก', '11:50') + tk('an-t2', '🧾 บัตรรอบสอง', '12:15') + siteBlock(V, 'Strategic Planning · Herman Kahn'));
      Object.assign(this, { h: q(host, '.cl-h'), a: q(host, '.an-a'), b: q(host, '.an-b'), qq: q(host, '.an-q'), t1: q(host, '.an-t1'), t2: q(host, '.an-t2') }, siteEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gone = C.start - 0.5;
      CF.slam(this.h, t, 0.1, V ? at(L.tx, L.ty - 20) : at(L.tx, L.ty - 60), -2, 1.5);
      CF.pop(this.a, t, C.call - 0.2, gone, V ? mid(540, 610) : mid(1400, 450), -1);
      CF.pop(this.b, t, C.reply - 0.3, gone, V ? mid(540, 830) : mid(1400, 690), 1);
      siteRender(this, t, V, C.nm - 0.35, C.nm);
      CF.pop(this.qq, t, C.start - 0.2, undefined, V ? mid(540, 640) : mid(1400, 520), -1);
      CF.pop(this.t1, t, C.log - 0.8, undefined, V ? mid(300, 1450) : mid(1150, 860), -2);
      CF.pop(this.t2, t, C.log - 0.5, undefined, V ? mid(780, 1450) : mid(1640, 860), 2);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
