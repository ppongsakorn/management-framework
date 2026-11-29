/* Retrospective, episode 23 of the restaurant series (docs/videos/series.md). One scene module per id, drawn from
   scene-local time only, same look and helpers (cf.js) as episodes 4–22. Opens on the card in its new place (seen sooner,
   eaten sooner still unknown), everyone writes quietly (better / still stuck / don't know), two angles are shared, ONE
   change is chosen (whoever takes the food to serve flips the card), and nothing claims the trial worked. The last scene is a
   message from an office customer (twenty sets next Friday) that cuts before the owner answers: not table six, no order
   taken, no stove bought. Cues are spoken words. */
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
  // =========================================================================================== hook: seeing the card sooner is not the same as eating sooner
  CF.scenes.hook = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'hook');
      this.C = { see: T('เห็นบัตรเร็วขึ้น', 'เห็นบัตร'), pos: T('ตำแหน่งใหม่'), easy: T('เห็นง่ายขึ้นจริง'), eat: T('ลูกค้าได้กินเร็ว'), two: T('สองเรื่อง') };
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'hk-tape') +
        '<p class="sticker hk-q" style="font-size:' + (V ? 38 : 52) + 'px;white-space:normal;width:' + (V ? 900 : 1600) + 'px;text-align:center">วันนี้ทุกคนเห็นบัตรเร็วขึ้น แล้วลูกค้าได้กินเร็วขึ้นไหม?</p>' +
        card('hk-p', V ? 560 : 560, '#FFF4E3', '<p style="font-weight:600;font-size:24px;color:var(--ink2)">บัตรอาหารพร้อมเสิร์ฟ</p><p style="font-weight:700;font-size:' + (V ? 34 : 40) + 'px">📍 ตำแหน่งใหม่ ตั้งแต่เที่ยง</p>') +
        '<p class="note green hk-a" style="font-size:' + (V ? 36 : 44) + 'px">👀 เห็นง่ายขึ้นจริง ✓</p><p class="note pink hk-b" style="font-size:' + (V ? 36 : 44) + 'px">🍽️ ลูกค้าได้กินเร็วขึ้น ?</p>' +
        '<p class="stamp hk-s" style="font-size:' + (V ? 36 : 48) + 'px;white-space:normal;width:' + (V ? 900 : 1100) + 'px;text-align:center">“เห็นง่าย” กับ “กินเร็ว” ยังเป็นสองเรื่อง</p>');
      Object.assign(this, { tape: q(host, '.hk-tape'), qq: q(host, '.hk-q'), p: q(host, '.hk-p'), a: q(host, '.hk-a'), b: q(host, '.hk-b'), s: q(host, '.hk-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.slam(this.qq, t, 0.2, V ? mid(540, 480) : mid(960, 330), -2, 1.6);
      CF.pop(this.p, t, C.pos - 0.5, undefined, V ? mid(540, 700) : mid(560, 590), -1);
      CF.pop(this.a, t, C.easy - 0.5, undefined, V ? mid(300, 900) : mid(1250, 560), -2);
      CF.pop(this.b, t, C.eat - 0.4, undefined, V ? mid(780, 1030) : mid(1400, 720), 2);
      CF.slam(this.s, t, C.two - 0.5, V ? mid(540, 1250) : mid(960, 920), -2, 1.5);
    },
  };

  // =========================================================================================== silent: three headings, everyone writes quietly
  CF.scenes.silent = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'silent');
      this.C = { ppl: T('คนครัวกับคนเสิร์ฟ', 'เรียกคนครัว'), three: T('สามหัวข้อ'), h: [T('อะไรดีขึ้น'), T('อะไรยังติด'), T('ยังไม่รู้')], quiet: T('เงียบ ๆ'), read: T('ผลัดกันอ่าน') };
      const H3 = [['😊 ดีขึ้น', '#E3F3EA'], ['🧱 ยังติด', '#FBE6E1'], ['❓ ยังไม่รู้', '#FFF4E3']];
      host.insertAdjacentHTML('beforeend', '<p class="pill sl-n" style="font-size:36px">หลังมื้อเที่ยง</p>' +
        '<p class="note sl-p" style="font-size:' + (V ? 34 : 42) + 'px">👩‍🍳 คนครัว + 🧑‍🍳 คนเสิร์ฟ มานั่งด้วยกัน</p>' +
        H3.map((h, i) => card('sl-h' + i, V ? 880 : 520, h[1], '<p style="font-weight:700;font-size:' + (V ? 34 : 40) + 'px">' + h[0] + '</p><p style="font-weight:600;font-size:26px;color:var(--ink2);margin-top:6px">…</p>')).join('') +
        '<p class="sticker sl-q" style="font-size:' + (V ? 34 : 42) + 'px">🤫 เขียนเงียบ ๆ ก่อน</p><p class="sticker sl-r" style="font-size:' + (V ? 34 : 42) + 'px">แล้วค่อยผลัดกันอ่าน</p>');
      Object.assign(this, { n: q(host, '.sl-n'), p: q(host, '.sl-p'), hs: [0, 1, 2].map((i) => q(host, '.sl-h' + i)), q: q(host, '.sl-q'), r: q(host, '.sl-r') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.p, t, C.ppl - 0.5, undefined, V ? mid(540, 560) : mid(960, 430), -1);
      this.hs.forEach((e, i) => CF.pop(e, t, C.h[i] - 0.5, undefined, V ? mid(540, 740 + i * 150) : mid(330 + i * 630, 640), [-1, 1, -1][i]));
      CF.slam(this.q, t, C.quiet - 0.5, V ? mid(540, 1250) : mid(560, 900), -2, 1.5);
      CF.pop(this.r, t, C.read - 0.4, undefined, V ? mid(540, 1380) : mid(1360, 900), 2);
    },
  };

  // =========================================================================================== share: two angles and a column nobody can fill yet
  CF.scenes.share = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'share');
      this.C = { k: T('คนครัวเขียน'), easy: T('ไม่ต้องตะโกน', 'ตะโกน'), s: T('คนเสิร์ฟเขียน'), both: T('พร้อมกันสองคน', 'สองคน'), other: T('คิดว่าอีกคนรับ', 'อีกคนรับ'), wait: T('ครู่หนึ่ง'), unk: T('ยังไม่รู้'), eat: T('กินเร็วขึ้นจริงไหม', 'เร็วขึ้นจริง'), board: T('กระดานเดียวกัน'), arg: T('ไม่เถียง') };
      host.insertAdjacentHTML('beforeend', '<p class="pill sh-n" style="font-size:36px">สิ่งที่แต่ละคนเห็น</p>' +
        card('sh-a', V ? 880 : 520, '#E3F3EA', '<p style="font-weight:700;font-size:26px;color:var(--ink2)">😊 ดีขึ้น · คนครัว</p><p style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px;line-height:1.25">บัตรเห็นง่ายขึ้น ไม่ต้องตะโกนบอกกันแล้ว</p>') +
        card('sh-b', V ? 880 : 520, '#FBE6E1', '<p style="font-weight:700;font-size:26px;color:var(--ink2)">🧱 ยังติด · คนเสิร์ฟ</p><p style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px;line-height:1.25">เห็นบัตรพร้อมกันสองคน ต่างคนต่างคิดว่าอีกคนรับแล้ว อาหารเลยวางอยู่ครู่หนึ่ง</p>') +
        card('sh-c', V ? 880 : 520, '#FFF4E3', '<p style="font-weight:700;font-size:26px;color:var(--ink2)">❓ ยังไม่รู้ · ทุกคนเขียนตรงกัน</p><p style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px;line-height:1.25">ลูกค้าได้กินเร็วขึ้นจริงไหม?</p>') +
        '<p class="stamp green sh-s" style="font-size:' + (V ? 34 : 44) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center">จดทั้งสามช่องบนกระดานเดียวกัน · ไม่เถียงว่าใครถูก</p>');
      Object.assign(this, { n: q(host, '.sh-n'), a: q(host, '.sh-a'), b: q(host, '.sh-b'), c: q(host, '.sh-c'), s: q(host, '.sh-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.k - 0.5, undefined, V ? mid(540, 580) : mid(330, 600), -1);
      CF.pop(this.b, t, C.s - 0.5, undefined, V ? mid(540, 790) : mid(960, 600), 1);
      CF.pop(this.c, t, C.unk - 0.6, undefined, V ? mid(540, 1010) : mid(1590, 600), -1);
      CF.slam(this.s, t, C.board - 0.6, V ? mid(540, 1250) : mid(960, 900), -2, 1.5);
    },
  };

  // =========================================================================================== name: after a round, one change only
  CF.scenes.name = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'name');
      this.C = { name: T('เรโทร', 'สเปกทีฟ'), tell: T('เล่าสิ่งที่เห็น'), one: T('เรื่องเดียว'), notall: T('ทุกอย่างพร้อมกัน', 'ไม่ใช่แก้'), many: T('หลายเรื่อง'), cant: T('ไม่รู้ว่าอะไรช่วย', 'อะไรช่วย') };
      host.insertAdjacentHTML('beforeend', '<p class="t red nm-h" style="font-size:' + (V ? 92 : 124) + 'px;line-height:1.05">Retrospective</p>' +
        '<div class="nm-f" style="width:' + (V ? 880 : 1300) + 'px;display:flex;gap:10px;align-items:center">' + ['ทำงานไปหนึ่งรอบ', 'คนทำงานเล่าสิ่งที่เห็น', 'เลือกเปลี่ยน 1 เรื่อง'].map((s, i) => '<p class="card" style="flex:1;text-align:center;font-weight:700;font-size:' + (V ? 26 : 34) + 'px;padding:10px 8px 14px;border-radius:16px;background:' + ['#fff', '#E3EEFB', '#BFE5CC'][i] + '">' + s + '</p>').join('<span style="font-weight:700;font-size:40px">→</span>') + '</div>' +
        '<p class="note pink nm-m" style="font-size:' + (V ? 34 : 42) + 'px">เปลี่ยนหลายเรื่องพร้อมกัน</p><p class="stamp nm-s" style="font-size:' + (V ? 34 : 44) + 'px">→ ไม่รู้ว่าอะไรช่วย</p>');
      Object.assign(this, { h: q(host, '.nm-h'), f: q(host, '.nm-f'), m: q(host, '.nm-m'), s: q(host, '.nm-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.slam(this.h, t, C.name - 0.2, V ? at(L.tx, L.ty - 10) : at(L.tx, L.ty - 40), -2, 1.5);
      CF.pop(this.f, t, C.tell - 0.5, undefined, V ? mid(540, 680) : mid(960, 560), 0);
      CF.pop(this.m, t, C.many - 0.5, undefined, V ? mid(540, 900) : mid(640, 780), -2);
      CF.slam(this.s, t, C.cant - 0.5, V ? mid(540, 1050) : mid(1300, 790), 2, 1.5);
    },
  };

  // =========================================================================================== pick: one change, an owner, a review day, no result yet
  CF.scenes.pick = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'pick');
      this.C = { one: T('เรื่องเดียว'), flip: T('พลิกบัตรเอง'), any: T('ใครก็ได้'), own: T('รับหน้าที่'), next: T('มื้อเที่ยงถัดไป', 'ถัดไป'), talk: T('นัดคุย'), nores: T('ยังไม่มีผล'), cant: T('พูดไม่ได้'), nobody: T('ยังไม่มีใครพลิกบัตร', 'ไม่มีใครพลิก'), where: T('ติดตรงไหน') };
      host.insertAdjacentHTML('beforeend', '<p class="pill pk-n" style="font-size:36px">เปลี่ยนเรื่องเดียว</p>' +
        ['👀 สิ่งที่เห็น|เห็นบัตรพร้อมกันสองคน ต่างคนคิดว่าอีกคนรับแล้ว', '🧪 สิ่งที่จะลอง|คนที่รับไปเสิร์ฟเป็นคนพลิกบัตรเอง', '👩‍💼 คนดูแล|หัวหน้าร้านเทียบเวลาอาหารพร้อม → ถึงโต๊ะ', '📅 วันทบทวน|หลังมื้อเที่ยงถัดไป'].map((s, i) => { const [a, b] = s.split('|'); return card('pk-c' + i, V ? 880 : 760, ['#FBE6E1', '#E3F3EA', '#E3EEFB', '#FFF4E3'][i], '<p style="font-weight:700;font-size:24px;color:var(--ink2)">' + a + '</p><p style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px;line-height:1.25">' + b + '</p>'); }).join('') +
        '<p class="stamp pk-s" style="font-size:' + (V ? 34 : 44) + 'px;white-space:normal;width:' + (V ? 900 : 1300) + 'px;text-align:center">ยังไม่มีผล → ยังพูดไม่ได้ว่าได้ผล</p>');
      Object.assign(this, { n: q(host, '.pk-n'), cs: [0, 1, 2, 3].map((i) => q(host, '.pk-c' + i)), s: q(host, '.pk-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, C.one - 0.5, undefined, at(L.tx, L.ty - 10), -2);
      const T0 = [C.one, C.flip - 0.3, C.own - 0.2, C.talk - 0.4], P = V ? [[540, 560], [540, 720], [540, 880], [540, 1030]] : [[520, 450], [1400, 450], [520, 640], [1400, 640]];
      this.cs.forEach((e, i) => CF.pop(e, t, T0[i] - 0.3, undefined, mid(P[i][0], P[i][1]), [-1, 1, -1, 1][i]));
      CF.slam(this.s, t, C.cant - 0.6, V ? mid(540, 1250) : mid(960, 900), -2, 1.5);
    },
  };

  // =========================================================================================== close: a message from an office customer, cut before the owner answers
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close');
      this.C = { phone: T('ยกโทรศัพท์'), msg: T('ข้อความจากลูกค้า', 'ข้อความ'), fri: T('ศุกร์หน้า'), twenty: T('ยี่สิบชุด'), can: T('ร้านรับไหว'), office: T('ลูกค้าออฟฟิศ'), notsix: T('ไม่ใช่โต๊ะหก'), noorder: T('ยังไม่ได้รับออเดอร์'), nostove: T('ยังไม่ได้ซื้อเตา'), look: T('เจ้าของร้านมองข้อความ', 'มองข้อความ'), see: T('ดูวิธี'), name: T('เข็มทิศ') };
      host.insertAdjacentHTML('beforeend', '<p class="pill cl-t" style="font-size:' + (V ? 34 : 36) + 'px">ก่อนทุกคนแยกย้าย</p>' +
        card('cl-m', V ? 700 : 860, '#fff', '<p style="font-weight:600;font-size:24px;color:var(--ink2)">📱 ข้อความจากลูกค้าที่ติดต่อเข้ามา</p><p style="font-weight:700;font-size:' + (V ? 36 : 44) + 'px;line-height:1.3">“ศุกร์หน้าที่ออฟฟิศมีประชุม ถ้าสั่งยี่สิบชุด ร้านรับไหวไหมครับ?”</p>') +
        '<p class="sticker cl-o" style="font-size:' + (V ? 32 : 40) + 'px">🏢 ลูกค้าออฟฟิศ · ไม่ใช่โต๊ะ 6</p>' +
        '<p class="note cl-n1" style="font-size:' + (V ? 32 : 38) + 'px">ยังไม่ได้รับออเดอร์</p><p class="note pink cl-n2" style="font-size:' + (V ? 32 : 38) + 'px">ยังไม่ได้ซื้อเตา</p>' +
        '<p class="t cl-d" style="font-size:' + (V ? 70 : 90) + 'px">…</p>' + siteBlock(V, 'Agile'));
      Object.assign(this, { t: q(host, '.cl-t'), m: q(host, '.cl-m'), o: q(host, '.cl-o'), n1: q(host, '.cl-n1'), n2: q(host, '.cl-n2'), d: q(host, '.cl-d') }, siteEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.see - 0.3;
      CF.pop(this.t, t, 0.1, out, at(L.tx, L.ty - 10), -2);
      CF.pop(this.m, t, C.msg - 0.5, out, V ? mid(540, 640) : mid(620, 500), -1);
      CF.pop(this.o, t, C.office - 0.4, out, V ? mid(540, 900) : mid(1400, 470), 2);
      CF.pop(this.n1, t, C.noorder - 0.4, out, V ? mid(300, 1040) : mid(1250, 640), -2);
      CF.pop(this.n2, t, C.nostove - 0.4, out, V ? mid(780, 1140) : mid(1560, 760), 2);
      CF.pop(this.d, t, C.look - 0.3, out, V ? mid(540, 1300) : mid(620, 820), 0);
      siteRender(this, t, V, C.see, C.name);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
