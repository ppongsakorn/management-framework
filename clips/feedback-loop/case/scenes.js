/* Feedback Loop, episode 27 of the restaurant series (docs/videos/series.md), motion remake on the same narration, built
   from the shared parts in clips/_shared/kit.js. The first cut was text cards; this one shows the chat praise against the
   empty booking slot, two pickups walking from the shop to the office tower (11:50, 12:14, in the room 12:24 as the
   organiser says), the friend's phone flipping between two chats in the lift, the new single message being typed and
   pinned, the box bill stacking up under what came in, and the loop itself before the broker's noon message clashes with
   the second pickup. Story numbers unchanged: 10 + 10 = 20 sets; no money figures; the new message is only tried; the
   repeat booking is one booking. Cues are spoken words (Whisper wrote numbers as digits, so numeric cues list both). */
(() => {
  const CF = window.CF, KIT = window.KIT, K = CF.K, { seg, lerp, eio } = K;
  const { HEARD, LAY, at, mid, q, fadeOut, box } = KIT, P = KIT.people;
  const B = (n) => '<svg width="' + n + '" height="' + n + '" viewBox="0 0 60 60"><rect x="6" y="14" width="48" height="38" rx="4" fill="#E9C48F" stroke="#1D2430" stroke-width="4"/><path d="M6 24 H54 M30 14 V52" stroke="#1D2430" stroke-width="4"/></svg>'; // lunch box
  const phone = (cls, w, title, body, extra) => box(cls, '<div style="background:var(--ink);color:#fff;font-weight:700;font-size:24px;padding:8px 18px 10px;border-radius:26px 26px 0 0">' + title + '</div>' +
    '<div style="position:relative;background:#F4F7FB;border:7px solid var(--ink);border-top:0;border-radius:0 0 26px 26px;padding:16px 18px 20px;overflow:hidden">' + body + '</div>', 'width:' + w + 'px;' + (extra || ''));
  const chat = (text, size, mine) => '<p style="display:block;width:max-content;max-width:100%;margin:' + (mine ? '8px 0 8px auto' : '8px auto 8px 0') + ';padding:8px 18px 12px;border:4px solid var(--ink);border-radius:20px;background:' + (mine ? '#BFE5CC' : '#fff') + ';font-weight:700;font-size:' + size + 'px;line-height:1.3">' + text + '</p>';
  const tag = (cls, text, size, bg) => '<p class="' + cls + '" style="position:absolute;left:0;top:0;padding:4px 18px 8px;border:5px solid var(--ink);border-radius:14px;background:' + (bg || '#fff') + ';font-weight:700;font-size:' + size + 'px;white-space:nowrap;transform-origin:50% 50%">' + text + '</p>';
  const show = (el, t, t0, d) => { el.style.opacity = seg(t, t0, t0 + (d || 0.2)).toFixed(2); };

  // =========================================================================================== hook: "tasty, thanks" vs who actually came down
  CF.scenes.hook = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'hook');
      this.C = { next: T('ศุกร์หน้า', 'สุกหน้า'), twenty: T('ยี่สิบกล่อง', '20'), grab: T('จับมือ', 'เอื้อมไป'), wait: T('เดี๋ยวก่อน'), who: T('คนที่พิมพ์', 'พิมพ์คำว่าอร่อย'), box: T('รับกล่อง', 'ลงมารับ') };
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'hk-tape') +
        phone('hk-ph', V ? 600 : 560, '📱 แชตหลังประชุม', chat('“อร่อยครับ ขอบคุณมาก” 😋', V ? 36 : 38) + '<p style="font-weight:600;font-size:22px;color:var(--ink2)">— ลูกค้ารายหนึ่ง</p>') +
        box('hk-cal', '<div class="card" style="position:relative;width:' + (V ? 420 : 460) + 'px;padding:12px 22px 18px;background:#FFF4E3"><p style="font-weight:700;font-size:26px;color:var(--ink2)">📅 ตารางจอง</p><p style="font-weight:700;font-size:' + (V ? 40 : 44) + 'px">ศุกร์หน้า · <span class="hk-20" style="color:var(--main)"></span><span style="color:var(--line)">____</span></p></div>') +
        KIT.who('hk-o', 'owner', 'เจ้าของร้าน', V ? 110 : 130, V) + KIT.who('hk-l', 'lead', 'หัวหน้าร้าน', V ? 100 : 130, V) +
        KIT.bubble('hk-b', '✋ เดี๋ยวก่อนพี่!', V ? 34 : 38, 'r') +
        box('hk-q2', '<div style="display:flex;align-items:flex-end;gap:' + (V ? 20 : 40) + 'px">' +
          '<div style="text-align:center">' + P.guest(V ? 90 : 100, '#245FA6') + '<p style="font-weight:700;font-size:' + (V ? 26 : 28) + 'px">📱 คนพิมพ์ “อร่อย”</p></div>' +
          '<p style="font-weight:700;font-size:' + (V ? 80 : 96) + 'px;color:var(--main);padding-bottom:60px">= ?</p>' +
          '<div style="text-align:center"><div style="display:flex;align-items:flex-end;justify-content:center">' + P.guest(V ? 90 : 100) + B(V ? 60 : 70) + '</div><p style="font-weight:700;font-size:' + (V ? 26 : 28) + 'px">📦 คนลงมารับกล่อง</p></div></div>') +
        '<p class="sticker hk-st" style="font-size:' + (V ? 36 : 44) + 'px">ชมว่าอร่อย = จะสั่งซ้ำ?</p>');
      Object.assign(this, { tape: q(host, '.hk-tape'), ph: q(host, '.hk-ph'), cal: q(host, '.hk-cal'), n20: q(host, '.hk-20'), o: q(host, '.hk-o'), l: q(host, '.hk-l'), b: q(host, '.hk-b'), q2: q(host, '.hk-q2'), st: q(host, '.hk-st') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.pop(this.ph, t, 0.1, undefined, V ? mid(520, 500) : mid(430, 430), -2);
      CF.pop(this.o, t, C.next - 1.6, undefined, V ? mid(190, 830) : mid(860, 520));
      CF.pop(this.cal, t, C.next - 0.4, undefined, V ? mid(640, 760) : mid(1420, 360), 2);
      // the owner starts writing "20" … and the lead's hand stops it at "2"
      const w = seg(t, C.twenty - 0.2, C.twenty + 0.5), stop = t > C.grab;
      this.n20.textContent = stop ? '2' : w > 0.6 ? '20' : w > 0.05 ? '2' : '';
      this.n20.style.opacity = t > C.wait ? (1 - 0.6 * seg(t, C.wait, C.wait + 0.3)).toFixed(2) : '1';
      CF.pop(this.l, t, C.grab - 0.8, undefined, V ? mid(860, 960) : mid(1120, 560));
      CF.pop(this.b, t, C.wait - 0.3, C.who + 1.5, V ? mid(560, 960) : mid(1430, 600), 2);
      CF.pop(this.q2, t, C.who - 0.3, undefined, V ? mid(520, 1220) : mid(960, 870));
      CF.slam(this.st, t, C.box + 0.3, V ? mid(520, 1440) : mid(1520, 730), -3, 1.6);
    },
  };

  // =========================================================================================== card: two pickups from the shop to the office tower
  CF.scenes.card = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'card');
      this.C = { t1: T('สิบเอ็ดโมงห้าสิบ', '11โมง50', 'รอบแรก'), t2: T('เที่ยงสิบสี่', 'เที่ยง14'), ask: T('ชุดสุดท้ายขึ้นถึงห้อง', 'ถึงห้องทันไหม'), ans: T('เที่ยงยี่สิบสี่', 'เที่ยง24'), why: T('อะไรทำให้พี่', 'วิ่งลงมา') };
      const carry = (cls, c) => box(cls, '<div style="display:flex;align-items:flex-end">' + P.guest(V ? 80 : 96, c) + '<div style="margin-left:-18px;margin-bottom:60px;text-align:center">' + B(V ? 54 : 64) + '<p style="font-weight:700;font-size:24px;background:#fff;border:3px solid var(--ink);border-radius:8px;padding:0 6px">×10</p></div></div>');
      host.insertAdjacentHTML('beforeend', '<p class="pill cd-n" style="font-size:' + (V ? 32 : 36) + 'px">ศุกร์นี้ · ยืนยัน 20 ชุด · รับ 2 รอบ</p>' +
        KIT.icon('cd-shop', '🏪', V ? 110 : 150, 'ร้าน') + KIT.icon('cd-tow', '🏢', V ? 140 : 190, 'ห้องประชุม') +
        box('cd-path', '', 'height:0;border-top:8px dashed var(--ink);width:' + (V ? 640 : 1240) + 'px') +
        carry('cd-w1', '#2B7A4B') + carry('cd-w2', '#245FA6') +
        tag('cd-a', '🎫 รอบ 1 ออก 11:50', V ? 28 : 32, '#E3EEFB') + tag('cd-b', '🎫 รอบ 2 ออก 12:14', V ? 28 : 32, '#E3EEFB') +
        tag('cd-c', '✅ ถึงห้อง 12:24 · คนจัดประชุมแจ้ง', V ? 28 : 32, '#BFE5CC') +
        KIT.bubble('cd-ask', '📞 ชุดสุดท้ายขึ้นถึงห้องทันไหมครับ?', V ? 30 : 34) +
        KIT.bubble('cd-ans', '“เที่ยงยี่สิบสี่ครับ ของวางครบแล้ว”', V ? 30 : 34, 'r') +
        '<p class="sticker cd-q" style="font-size:' + (V ? 34 : 44) + 'px">แล้วทำไมพี่ต้องวิ่งลงมาเอง? 🏃</p>');
      Object.assign(this, { n: q(host, '.cd-n'), shop: q(host, '.cd-shop'), tow: q(host, '.cd-tow'), path: q(host, '.cd-path'), w1: q(host, '.cd-w1'), w2: q(host, '.cd-w2'), a: q(host, '.cd-a'), b: q(host, '.cd-b'), c: q(host, '.cd-c'), ask: q(host, '.cd-ask'), ans: q(host, '.cd-ans'), qq: q(host, '.cd-q') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, y = V ? 760 : 640, x0 = V ? 210 : 300, x1 = V ? 800 : 1620;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.shop, t, 0.3, undefined, mid(V ? 150 : 190, y - 40));
      CF.pop(this.tow, t, 0.5, undefined, mid(V ? 860 : 1740, y - 70));
      CF.pop(this.path, t, 0.6, undefined, at(V ? 200 : 300, y + 70));
      KIT.walk(this.w1, t, C.t1, C.t1 + 3, x0, x1 - 100, y);
      KIT.walk(this.w2, t, C.t2, C.t2 + 3, x0, x1 - (V ? 260 : 280), y);
      CF.pop(this.a, t, C.t1 - 0.3, undefined, mid(V ? 300 : 420, y - (V ? 250 : 260)), -2);
      CF.pop(this.b, t, C.t2 - 0.3, undefined, mid(V ? 300 : 420, y - (V ? 180 : 190)), 2);
      CF.pop(this.ask, t, C.ask - 0.4, C.ans - 0.2, V ? mid(520, 1060) : mid(960, 360), -1);
      CF.pop(this.ans, t, C.ans - 0.3, undefined, V ? mid(520, 1060) : mid(1240, 360), 1);
      CF.pop(this.c, t, C.ans, undefined, mid(V ? 600 : 1460, y + 150), -1);
      CF.slam(this.qq, t, C.why - 0.4, V ? mid(520, 1300) : mid(960, 940), -2, 1.5);
    },
  };

  // =========================================================================================== walk: the person who had to walk, and two chats
  CF.scenes.walk = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'walk'); this.host = host;
      this.C = { me: T('ผมลงไปรับรอบสอง', 'ลงไปรับรอบ2', 'ลงไปรับ'), hand: T('ส่งโทรศัพท์'), lift: T('ตอนลงลิฟต์', 'ลงลิฟต์'), many: T('รับกี่กล่อง'), chat2: T('เวลานัดอยู่อีกแชตหนึ่ง', 'อีกแชท', 'อีกแชต'), count: T('นับกล่อง'), call: T('โทรถามใคร') };
      const pw = this.pw = V ? 520 : 560;
      host.insertAdjacentHTML('beforeend', '<p class="pill wk-n" style="font-size:' + (V ? 32 : 36) + 'px">ฟังคนที่ต้องเดินเอง</p>' +
        box('wk-lift', '<div style="position:absolute;inset:0;border:7px solid var(--ink);border-radius:14px;background:#E3EEFB"></div><p style="position:absolute;left:0;right:0;top:8px;text-align:center;font-weight:700;font-size:30px">🛗 ลิฟต์</p>' +
          '<div class="wk-rider" style="position:absolute;left:50%;top:0">' + P.guest(V ? 80 : 90, '#245FA6') + '</div>', 'width:' + (V ? 200 : 220) + 'px;height:' + (V ? 560 : 600) + 'px') +
        phone('wk-ph', pw, '📱 มือถือเพื่อนที่มารอบแรก',
          '<div style="width:' + (pw - 50) + 'px;overflow:hidden"><div class="wk-tr" style="display:flex;width:' + (2 * (pw - 50)) + 'px">' +
          '<div style="width:' + (pw - 50) + 'px;padding-right:10px"><p style="font-weight:700;font-size:24px;color:var(--ink2)">💬 แชต 1 · ทีมประชุม</p>' + chat('คนรับรอบ 1: ฉันเอง', V ? 28 : 30) + chat('รอบ 2: พี่จัดประชุม', V ? 28 : 30) + '</div>' +
          '<div style="width:' + (pw - 50) + 'px;padding-left:10px"><p style="font-weight:700;font-size:24px;color:var(--ink2)">💬 แชต 2 · เวลานัด</p>' + chat('ร้านนัด 11:50 / 12:15', V ? 28 : 30) + chat('ผมรับกี่กล่องนะ?', V ? 28 : 30, true) + '</div></div></div>', 'height:' + (V ? 400 : 420) + 'px') +
        KIT.bubble('wk-q', '“ผมรับกี่กล่อง?” 🤔', V ? 32 : 36) +
        '<p class="t wk-sw" style="font-size:' + (V ? 60 : 70) + 'px">⇄</p>' +
        KIT.who('wk-l', 'lead', 'หัวหน้าร้าน', V ? 100 : 120, V) + KIT.counter.html('wk-cn', '🧮 นับกล่อง', V ? 60 : 66, V) +
        KIT.icon('wk-ear', '🙉', V ? 80 : 96, 'ไม่ได้ยินว่าต้องโทรถามใคร', V ? 24 : 26));
      Object.assign(this, { n: q(host, '.wk-n'), lift: q(host, '.wk-lift'), rider: q(host, '.wk-rider'), ph: q(host, '.wk-ph'), tr: q(host, '.wk-tr'), qq: q(host, '.wk-q'), sw: q(host, '.wk-sw'), l: q(host, '.wk-l'), cn: q(host, '.wk-cn'), ear: q(host, '.wk-ear') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.count - 0.6;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.lift, t, C.me - 0.4, out, V ? at(80, 420) : at(140, 330));
      const H = V ? 560 : 600; this.rider.style.transform = 'translate(-50%,' + lerp(50, H - 230, eio(seg(t, C.lift - 0.4, C.lift + 2.4))).toFixed(0) + 'px)';
      CF.pop(this.ph, t, C.hand - 0.4, out, V ? mid(620, 700) : mid(740, 560), 1);
      // flip between the two chats: name in one, time in the other, and back
      const k = t < C.chat2 - 0.3 ? 0 : t < C.chat2 + 1.0 ? eio(seg(t, C.chat2 - 0.3, C.chat2 + 0.1)) : t < C.chat2 + 2.0 ? 1 - eio(seg(t, C.chat2 + 1.0, C.chat2 + 1.4)) : eio(seg(t, C.chat2 + 2.0, C.chat2 + 2.4));
      this.tr.style.transform = 'translateX(' + (-k * (this.pw - 50)).toFixed(0) + 'px)';
      CF.pop(this.sw, t, C.chat2 - 0.3, out, V ? mid(620, 980) : mid(740, 860));
      CF.pop(this.qq, t, C.many - 0.4, out, V ? mid(600, 1110) : mid(1240, 320), 2);
      CF.pop(this.l, t, C.count - 0.4, undefined, V ? mid(230, 1180) : mid(1340, 620));
      CF.pop(this.cn, t, C.count - 0.3, undefined, V ? mid(560, 1170) : mid(1620, 520), -2);
      KIT.counter.render(this.host, 'wk-cn', t, C.count - 0.1, C.count + 1.6, 0, 10, (v) => Math.round(v) + ' / 10');
      CF.pop(this.ear, t, C.call - 0.5, undefined, V ? mid(540, 1420) : mid(1620, 800), 3);
    },
  };

  // =========================================================================================== msg: one message, typed and pinned
  CF.scenes.msg = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'msg');
      this.C = { type: T('ลองพิมพ์ข้อความใหม่', 'ข้อความใหม่'), r2: T('เที่ยงสิบห้า', 'เที่ยง15'), pin: T('ปักหมุด'), reply: T('แบบนี้ผมส่งต่อ', 'ส่งต่อให้น้อง'), jot: T('จดข้างบัตร', 'หัวหน้าร้านจด'), stamp: T('เปิดดูจากข้อความนี้', 'ได้เลยไหม') };
      this.L1 = 'รอบแรก · 10 ชุด · 11:50 · คนรับ: ____'; this.L2 = 'รอบสอง · 10 ชุด · 12:15 · คนรับ: ____';
      host.insertAdjacentHTML('beforeend', '<p class="pill mg-n" style="font-size:' + (V ? 32 : 36) + 'px">เปลี่ยนสิ่งเดียวที่ตามผลได้</p>' +
        phone('mg-ph', V ? 820 : 760, '✍️ ข้อความใหม่ · ส่งในกลุ่ม',
          '<p class="mg-pin" style="position:absolute;right:16px;top:8px;font-size:54px;opacity:0">📌</p><div style="padding:10px 18px 14px;border:4px solid var(--ink);border-radius:20px;background:#BFE5CC;margin-right:60px">' +
          '<p class="mg-l1" style="font-weight:700;font-size:' + (V ? 28 : 32) + 'px;line-height:1.5;min-height:1.5em"></p><p class="mg-l2" style="font-weight:700;font-size:' + (V ? 28 : 32) + 'px;line-height:1.5;min-height:1.5em"></p></div>' +
          '<p class="mg-tag" style="font-weight:700;font-size:24px;color:var(--d);margin-top:10px;opacity:0">📌 ปักหมุดไว้ในกลุ่ม · ข้อความเดียวครบทั้งสองรอบ</p>') +
        KIT.bubble('mg-r', '💬 “แบบนี้ผมส่งต่อให้น้องได้เลยครับ”', V ? 30 : 34, 'r') +
        KIT.who('mg-g', 'guest', 'คนที่รับแทน', V ? 90 : 110, V) + '<p class="t mg-fly" style="font-size:56px">✉️</p>' +
        '<div class="card mg-t" style="width:' + (V ? 820 : 720) + 'px;padding:12px 22px 16px;background:#FFF4E3"><p style="font-weight:700;font-size:24px;color:var(--ink2)">🎫 จดข้างบัตร · รอบหน้า</p><p style="font-weight:700;font-size:' + (V ? 30 : 32) + 'px;line-height:1.3">ถามคนรับทั้งสองคน: เปิดดูจากข้อความนี้ได้เลยไหม?</p></div>' +
        '<p class="stamp mg-s" style="font-size:' + (V ? 34 : 44) + 'px">ยังไม่รู้ผล · ต้องถามหลังใช้จริง</p>');
      Object.assign(this, { n: q(host, '.mg-n'), ph: q(host, '.mg-ph'), l1: q(host, '.mg-l1'), l2: q(host, '.mg-l2'), pin: q(host, '.mg-pin'), tg: q(host, '.mg-tag'), r: q(host, '.mg-r'), g: q(host, '.mg-g'), fly: q(host, '.mg-fly'), t: q(host, '.mg-t'), s: q(host, '.mg-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.ph, t, C.type - 0.4, undefined, V ? mid(520, 580) : mid(560, 520), -1);
      const typed = (s, t0, t1) => s.slice(0, Math.round(s.length * seg(t, t0, t1)));
      this.l1.textContent = typed(this.L1, C.type + 0.6, C.r2 - 2.2); this.l2.textContent = typed(this.L2, C.r2 - 2.0, C.r2 + 1.5);
      const pin = seg(t, C.pin - 0.2, C.pin + 0.2); this.pin.style.opacity = pin.toFixed(2); this.pin.style.transform = 'translateY(' + (-(1 - pin) * 60).toFixed(0) + 'px) rotate(' + (20 * (1 - pin)).toFixed(0) + 'deg)';
      show(this.tg, t, C.pin);
      CF.pop(this.r, t, C.reply - 0.4, undefined, V ? mid(420, 940) : mid(1400, 330), 1);
      CF.pop(this.g, t, C.reply + 0.4, undefined, V ? mid(830, 980) : mid(1720, 560));
      const f = eio(seg(t, C.reply + 0.8, C.reply + 1.8)), a = V ? [520, 800] : [940, 520], b = V ? [830, 860] : [1700, 450];
      CF.pop(this.fly, t, C.reply + 0.7, C.reply + 2.0, mid(lerp(a[0], b[0], f), lerp(a[1], b[1], f) - Math.sin(f * Math.PI) * 120));
      CF.pop(this.t, t, C.jot - 0.4, undefined, V ? mid(520, 1230) : mid(1360, 780), -1);
      CF.slam(this.s, t, C.stamp - 0.4, V ? mid(520, 1430) : mid(960, 970), -3, 1.7);
    },
  };

  // =========================================================================================== book: costs stack up against what came in, then the booking
  CF.scenes.book = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'book');
      this.C = { bill: T('วางบิลกล่อง', 'บิลกล่อง'), cost: T('ต้นทุนวัตถุดิบ'), box: T('ค่ากล่อง'), labor: T('ค่าแรงเพิ่ม', 'เพิ่มของมื้อนี้', 'ค่าแรง'), left: T('มีเงินเหลือ', 'เงินเหลือ'), ask: T('สะดวกจองไหม', 'ราคาเดิม'), yes: T('จองครับ'), write: T('เขียนยี่สิบ', 'เขียน20', 'ลงในช่อง') };
      const H = V ? 420 : 460, cw = V ? 130 : 150;
      const blk = (cls, txt, h, col) => '<div class="' + cls + '" style="height:' + h + 'px;background:' + col + ';border:5px solid var(--ink);border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:' + (V ? 22 : 24) + 'px">' + txt + '</div>';
      host.insertAdjacentHTML('beforeend', '<p class="pill bk-n" style="font-size:' + (V ? 32 : 36) + 'px">เอาต้นทุนกับเงื่อนไขกลับมาคุย</p>' +
        KIT.who('bk-by', 'buyer', 'ฝ่ายจัดซื้อ', V ? 90 : 110, V) +
        box('bk-ch', '<div style="position:absolute;left:0;bottom:0;width:' + cw + 'px;height:' + H + 'px;background:#BFE5CC;border:6px solid var(--ink);border-radius:10px 10px 0 0"><p style="text-align:center;font-weight:700;font-size:' + (V ? 24 : 26) + 'px;margin-top:8px">💵 รับเงิน</p></div>' +
          '<div style="position:absolute;left:' + (cw + 40) + 'px;bottom:0;width:' + cw + 'px;display:flex;flex-direction:column-reverse">' +
          blk('bk-c1', 'วัตถุดิบ', H * 0.38, '#F7C6BD') + blk('bk-c2', 'กล่อง', H * 0.17, '#E9C48F') + blk('bk-c3', 'ค่าแรงเพิ่ม', H * 0.22, '#BFD6F2') + '</div>' +
          '<div class="bk-left" style="position:absolute;left:' + (2 * cw + 50) + 'px;bottom:' + (H * 0.77 + 10) + 'px;height:' + (H * 0.23 - 10) + 'px;border:5px solid var(--d);border-left:0;width:24px;opacity:0"></div>' +
          '<p class="bk-lt" style="position:absolute;left:' + (2 * cw + 84) + 'px;bottom:' + (H * 0.8) + 'px;font-weight:700;font-size:' + (V ? 28 : 30) + 'px;color:var(--d);white-space:nowrap;opacity:0">ยังเหลือ ✓</p>' +
          '<div style="position:absolute;left:-10px;bottom:-6px;width:' + (2 * cw + 60) + 'px;border-top:6px solid var(--ink)"></div>' +
          '<p style="position:absolute;left:0;bottom:-46px;font-weight:600;font-size:22px;color:var(--ink2);white-space:nowrap">ไม่แสดงจำนวนเงิน</p>', 'width:' + (2 * cw + 220) + 'px;height:' + H + 'px') +
        KIT.bubble('bk-a', '❓ ศุกร์หน้า 20 ชุด ราคาเดิม<br>รับ 2 รอบ จองไหมครับ?', V ? 28 : 32, 'r') +
        KIT.bubble('bk-y', '💬 “จองครับ ขอส่งชื่อคนรับ<br>ทั้งคู่วันพฤหัสฯ”', V ? 28 : 32) +
        '<div class="card bk-cal" style="width:' + (V ? 520 : 480) + 'px;padding:12px 22px 18px;background:#FFF4E3"><p style="font-weight:700;font-size:26px;color:var(--ink2)">📅 ตารางจอง · ศุกร์หน้า</p><p style="font-weight:700;font-size:' + (V ? 46 : 52) + 'px"><span class="bk-w" style="color:var(--main)"></span><span style="color:var(--line)">____</span></p></div>' +
        '<p class="stamp green bk-s" style="font-size:' + (V ? 36 : 42) + 'px">จองรอบถัดไป 1 ครั้ง</p>');
      Object.assign(this, { n: q(host, '.bk-n'), by: q(host, '.bk-by'), ch: q(host, '.bk-ch'), c: [1, 2, 3].map((i) => q(host, '.bk-c' + i)), lb: q(host, '.bk-left'), lt: q(host, '.bk-lt'), a: q(host, '.bk-a'), y: q(host, '.bk-y'), cal: q(host, '.bk-cal'), w: q(host, '.bk-w'), s: q(host, '.bk-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.by, t, C.bill - 0.6, undefined, V ? mid(160, 640) : mid(200, 600));
      CF.pop(this.ch, t, C.bill - 0.2, undefined, V ? at(320, 420) : at(400, 330));
      // each cost drops onto the stack as it is read out
      [C.cost, C.box, C.labor].forEach((t0, i) => { const u = Math.min(1, K.eob(seg(t, t0 - 0.2, t0 + 0.3), 1.5)); this.c[i].style.opacity = seg(t, t0 - 0.2, t0 - 0.1).toFixed(2); this.c[i].style.transform = 'translateY(' + (-(1 - u) * 160).toFixed(0) + 'px)'; });
      show(this.lb, t, C.left - 0.2, 0.3); show(this.lt, t, C.left, 0.3);
      CF.pop(this.a, t, C.ask - 1.2, undefined, V ? mid(520, 980) : mid(1400, 340), -1);
      CF.pop(this.y, t, C.yes - 0.3, undefined, V ? mid(520, 1130) : mid(1400, 540), 1);
      CF.pop(this.cal, t, C.write - 1.0, undefined, V ? mid(520, 1285) : mid(1400, 770), -1);
      const w = seg(t, C.write, C.write + 0.6); this.w.textContent = w > 0.66 ? '20 ชุด' : w > 0.33 ? '20' : w > 0 ? '2' : '';
      CF.slam(this.s, t, C.write + 0.6, V ? mid(520, 1445) : mid(1400, 960), -3, 1.7);
    },
  };

  // =========================================================================================== close: the loop, the site, then noon clashes with the second pickup
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close'); this.host = host;
      this.C = { flip: T('พลิกบัตรใหม่', 'พลิกบัตร'), q1: T('คนรับต้องโทรถามซ้ำไหม', 'โทรถามซ้ำ'), q2: T('ชุดสุดท้ายถึงห้องกี่โมง', 'ถึงห้องกี่โมง'), listen: T('ฟังแล้วปรับ', 'ฟังแล้ว'), try: T('ลองใช้'), back: T('กลับไปถาม'), loop: T('วงจรป้อนกลับ'), nm: T('เข็มทิศ'), phone: T('โทรศัพท์เจ้าของ', 'สว่างขึ้นอีกครั้ง'), msg: T('ศุกร์หน้า ถ้าอยากเห็น', 'อยากเห็นคนเดิน'), noon: T('มาเที่ยงตรง'), look: T('เขามองตาราง', 'ตารางนัดรับ'), pick: T('ต้องเลือก') };
      const R = this.R = V ? 190 : 210, N = [['👂', 'ฟัง'], ['🔧', 'ปรับ'], ['🧪', 'ลองใช้'], ['🙋', 'ถามคนที่เจอ']];
      let ring = '<svg style="position:absolute;left:0;top:0;overflow:visible" width="10" height="10"><circle r="' + R + '" fill="none" stroke="#1D2430" stroke-width="8" stroke-dasharray="20 14"/></svg><div class="cl-dot" style="position:absolute;left:-18px;top:-18px;width:36px;height:36px;border-radius:50%;background:var(--main);border:5px solid var(--ink)"></div>';
      N.forEach(([e, s], i) => { const a = -Math.PI / 2 + i * Math.PI / 2; ring += '<div class="cl-r' + i + '" style="position:absolute;left:0;top:0;width:' + (V ? 200 : 220) + 'px;padding:6px 10px 10px;text-align:center;background:#fff;border:6px solid var(--ink);border-radius:18px;transform:' + mid(R * Math.cos(a), R * Math.sin(a)) + ';opacity:0"><p style="font-size:44px;line-height:1.1">' + e + '</p><p style="font-weight:700;font-size:' + (V ? 28 : 30) + 'px">' + s + '</p></div>'; });
      host.insertAdjacentHTML('beforeend', '<p class="t red cl-h" style="font-size:' + (V ? 72 : 100) + 'px;line-height:1.05">Feedback Loop</p>' +
        box('cl-k', '<div class="card" style="position:relative;width:' + (V ? 760 : 700) + 'px;padding:14px 24px 18px;background:#fff"><p style="font-weight:700;font-size:24px;color:var(--ink2)">🎫 บัตรใหม่ · ด้านหลัง</p><p class="cl-q1" style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px;line-height:1.35;opacity:0">• คนรับต้องโทรถามซ้ำไหม?</p><p class="cl-q2" style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px;line-height:1.35;opacity:0">• ชุดสุดท้ายถึงห้องกี่โมง?</p></div>') +
        box('cl-ring', ring, 'width:0;height:0') + KIT.siteBlock(V, 'Systems Thinking · Cybernetics') +
        phone('cl-ph', V ? 800 : 720, '📱 นายหน้า (ย่านสำนักงาน)', chat('“ศุกร์หน้า ถ้าอยากเห็นคนเดินช่วงพักเที่ยง<br>มาเที่ยงตรงได้ไหมครับ?”', V ? 30 : 32)) +
        box('cl-tl', '<div style="position:absolute;left:0;right:0;top:70px;border-top:8px solid var(--ink)"></div>' +
          [[0.1, '11:50', 'รอบ 1', '#E3EEFB'], [0.36, '12:00', 'นายหน้า', '#FFE680'], [0.7, '12:15', 'รอบ 2', '#E3EEFB']].map(([x, h, s, c], i) => '<div class="cl-m' + i + '" style="position:absolute;left:' + (x * 100) + '%;top:0;transform:translateX(-50%);text-align:center;opacity:0"><p style="font-weight:700;font-size:' + (V ? 28 : 30) + 'px;background:' + c + ';border:4px solid var(--ink);border-radius:10px;padding:0 10px 4px;white-space:nowrap">' + h + '</p><div style="width:8px;height:40px;background:var(--ink);margin:0 auto"></div><p style="font-weight:700;font-size:' + (V ? 26 : 28) + 'px;white-space:nowrap">' + s + '</p></div>').join(''), 'width:' + (V ? 760 : 700) + 'px;height:170px') +
        '<p class="sticker cl-x" style="font-size:' + (V ? 34 : 38) + 'px">อยู่ดูร้าน หรือ ไปดูย่านใหม่?</p>');
      Object.assign(this, { h: q(host, '.cl-h'), k: q(host, '.cl-k'), q1: q(host, '.cl-q1'), q2: q(host, '.cl-q2'), ring: q(host, '.cl-ring'), dot: q(host, '.cl-dot'), rs: [0, 1, 2, 3].map((i) => q(host, '.cl-r' + i)), ph: q(host, '.cl-ph'), tl: q(host, '.cl-tl'), ms: [0, 1, 2].map((i) => q(host, '.cl-m' + i)), x: q(host, '.cl-x') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, R = this.R, out = C.msg - 0.7, cx = V ? 520 : 1400, cy = V ? 690 : 560;
      // the ticket flips (scaleX through 0) and shows its two questions
      const fl = seg(t, C.flip - 0.2, C.flip + 0.4);
      CF.pop(this.k, t, C.flip - 0.6, C.listen - 0.3, mid(cx, cy, ' scaleX(' + Math.max(0.02, Math.abs(Math.cos(fl * Math.PI))).toFixed(3) + ')'), -1);
      show(this.q1, t, C.q1 - 0.2); show(this.q2, t, C.q2 - 0.2);
      // the loop: four stops lit as they are said, a dot running round
      CF.pop(this.ring, t, C.listen - 0.4, out, mid(cx, cy));
      [C.listen, C.listen + 0.6, C.try, C.back].forEach((t0, i) => show(this.rs[i], t, t0 - 0.3));
      const a = -Math.PI / 2 + Math.max(0, t - C.listen) * 1.6; this.dot.style.transform = 'translate(' + (R * Math.cos(a)).toFixed(1) + 'px,' + (R * Math.sin(a)).toFixed(1) + 'px)';
      CF.slam(this.h, t, C.loop - 0.2, V ? at(L.tx, L.ty - 40) : at(L.tx, L.ty - 60), -2, 1.5);
      if (V) fadeOut(this.h, t, out);
      KIT.endRender(this.host, t, V, 1e9, C.nm - 0.5, C.nm);
      // after the site block: the broker's noon message lands on the second pickup
      const ox = V ? 520 : 1400;
      CF.pop(this.ph, t, C.msg - 0.6, undefined, V ? mid(ox, 470) : mid(ox, 330), 1);
      CF.pop(this.tl, t, C.look - 0.5, undefined, V ? mid(ox, 730) : mid(ox, 620));
      [C.look - 0.3, C.noon - 0.2, C.look].forEach((t0, i) => show(this.ms[i], t, t0));
      CF.slam(this.x, t, C.pick - 0.4, V ? mid(ox, 1430) : mid(ox, 860), -3, 1.6);
    },
  };

  KIT.mount();
})();
