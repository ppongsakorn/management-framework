/* Gap Analysis, episode 18 of the restaurant series (docs/videos/series.md). One scene module per id, drawn from
   scene-local time only, same look and helpers (cf.js) as episodes 4–17. Opens on the day-one table that ended episode 17,
   now with data: 20 booked, 19 picked up, and a separate unit (waiting minutes) for the people eating in. The gap is an
   average over ten front-of-house customers (15 now, 10 wanted, 5 minutes apart); table six is one of them. No specific
   menu. Cues are spoken words (HEARD finds them in what Whisper heard). */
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
  // =========================================================================================== hook: the day-one table from the end of episode 17, now with data
  CF.scenes.hook = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'hook');
      this.C = { n20: T('ยี่สิบ'), n19: T('สิบเก้า'), pass: T('ผ่าน'), sheet: T('กระดาษอีกแผ่น', 'วางกระดาษ'), who: T('นั่งกินในร้าน', 'เวลาของคน') };
      const cell = (a, b, c) => '<div style="flex:1;text-align:center;border:4px dashed #B9AFA2;border-radius:14px;padding:6px 6px 10px"><p style="font-weight:600;font-size:' + (V ? 22 : 26) + 'px;color:var(--ink2)">' + a + '</p><p class="' + c + '" style="font-weight:700;font-size:' + (V ? 46 : 56) + 'px;opacity:0">' + b + '</p></div>';
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'hk-tape') +
        '<p class="sticker hk-q" style="font-size:' + (V ? 40 : 56) + 'px;white-space:normal;width:' + (V ? 880 : 1300) + 'px;text-align:center">ลูกค้ามารับเกือบครบ แล้วทำไมโต๊ะหกยังรอ?</p>' +
        '<div class="card hk-t" style="width:' + (V ? 880 : 900) + 'px;padding:12px 18px 16px;background:#fff;border-style:dashed"><p style="font-weight:700;font-size:' + (V ? 28 : 32) + 'px;color:var(--ink2)">วันที่ 1 · เมื่อวานยังว่าง วันนี้มีข้อมูลแล้ว</p><div style="display:flex;gap:10px;margin-top:8px">' + cell('ยอดจอง', '20', 'hk-a') + cell('มารับจริง', '19', 'hk-b') + cell('เวลารอ', '?', 'hk-c') + '</div></div>' +
        '<p class="stamp hk-p" style="font-size:' + (V ? 40 : 52) + 'px">ผ่าน?</p>' +
        '<div class="card hk-s" style="width:' + (V ? 560 : 560) + 'px;padding:14px 22px 18px;background:#E3EEFB"><p style="font-weight:700;font-size:28px;color:var(--ink2)">กระดาษอีกแผ่น · หัวหน้าร้าน</p><p style="font-weight:700;font-size:' + (V ? 36 : 40) + 'px;line-height:1.25">⏱️ เวลาของคนที่นั่งกินในร้าน</p></div>' +
        '<p class="note pink hk-t6" style="font-size:' + (V ? 40 : 46) + 'px">🪑 โต๊ะ 6 ยังรออยู่</p>');
      Object.assign(this, { tape: q(host, '.hk-tape'), qq: q(host, '.hk-q'), t: q(host, '.hk-t'), a: q(host, '.hk-a'), b: q(host, '.hk-b'), c: q(host, '.hk-c'), p: q(host, '.hk-p'), s: q(host, '.hk-s'), t6: q(host, '.hk-t6') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.slam(this.qq, t, 0.2, V ? mid(540, 470) : mid(960, 330), -2, 1.6);
      CF.pop(this.t, t, 0.9, undefined, V ? mid(540, 700) : mid(620, 600), -1);
      this.a.style.opacity = seg(t, C.n20 - 0.2, C.n20 + 0.1).toFixed(2); this.a.style.color = 'var(--ink)';
      this.b.style.opacity = seg(t, C.n19 - 0.2, C.n19 + 0.1).toFixed(2); this.b.style.color = 'var(--d)';
      this.c.style.opacity = seg(t, C.n19 + 0.4, C.n19 + 0.7).toFixed(2); this.c.style.color = '#B9AFA2';
      CF.slam(this.p, t, C.pass - 0.4, V ? mid(780, 880) : mid(1260, 520), 6, 1.7);
      CF.pop(this.s, t, C.sheet - 0.4, undefined, V ? mid(540, 1060) : mid(1440, 780), 2);
      CF.pop(this.t6, t, C.who - 0.3, undefined, V ? mid(540, 1300) : mid(1100, 940), -2);
    },
  };

  // =========================================================================================== goal: ten people, 150 minutes, 15 on average
  CF.scenes.goal = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'goal');
      this.C = { goal: T('ไม่เกินสิบนาที', 'สิบนาที'), from: T('เริ่มเข้าคิว'), to: T('ได้รับอาหาร'), ten: T('สิบคนแรก'), sum: T('ร้อยห้าสิบ'), div: T('หารสิบ'), avg: T('คนละสิบห้า', 'สิบห้านาที'), six: T('โต๊ะหก') };
      host.insertAdjacentHTML('beforeend', '<p class="pill gl-n" style="font-size:36px">เป้าหมายที่ตกลงกันไว้</p>' +
        '<p class="stamp green gl-g" style="font-size:' + (V ? 48 : 64) + 'px">รอเฉลี่ย ≤ 10 นาที</p>' +
        '<div class="card gl-l" style="width:' + (V ? 880 : 1000) + 'px;padding:12px 24px 16px"><div style="display:flex;justify-content:space-between;font-weight:700;font-size:' + (V ? 28 : 32) + 'px"><span>🚶 เริ่มเข้าคิว</span><span>🍽️ ได้รับอาหาร</span></div><div style="height:16px;margin-top:8px;border-radius:999px;background:linear-gradient(90deg,var(--main),var(--accent))"></div></div>' +
        '<div class="gl-d" style="width:' + (V ? 880 : 1000) + 'px;display:flex;gap:8px;justify-content:space-between">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => '<p class="card" style="position:relative;flex:1;text-align:center;font-weight:700;font-size:' + (V ? 30 : 36) + 'px;padding:6px 0 8px;border-radius:14px;' + (i === 6 ? 'background:#FFE680' : '') + '">' + (i === 6 ? '🪑' : '🧍') + '</p>').join('') + '</div>' +
        '<p class="sticker gl-s" style="font-size:' + (V ? 36 : 44) + 'px">รอรวม 150 นาที</p>' +
        '<p class="sticker gl-v" style="font-size:' + (V ? 36 : 44) + 'px">÷ 10 คน</p>' +
        '<p class="stamp gl-a" style="font-size:' + (V ? 44 : 56) + 'px">เฉลี่ย 15 นาที</p>' +
        '<p class="t mute gl-c" style="font-size:' + (V ? 26 : 30) + 'px">ตัวอย่างสมมติ · เฉลี่ย ลูกค้าหน้าร้าน 10 คนช่วงเที่ยง · โต๊ะ 6 เป็นหนึ่งในนั้น</p>');
      Object.assign(this, { n: q(host, '.gl-n'), g: q(host, '.gl-g'), l: q(host, '.gl-l'), d: q(host, '.gl-d'), s: q(host, '.gl-s'), v: q(host, '.gl-v'), a: q(host, '.gl-a'), c: q(host, '.gl-c') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.slam(this.g, t, C.goal - 0.5, V ? mid(540, 540) : mid(1400, 330), -2, 1.6);
      CF.pop(this.l, t, C.from - 0.5, undefined, V ? mid(540, 700) : mid(620, 400), 0);
      CF.pop(this.d, t, C.ten - 0.5, undefined, V ? mid(540, 850) : mid(620, 580), 0);
      CF.pop(this.s, t, C.sum - 0.5, undefined, V ? mid(300, 1010) : mid(330, 760), -2);
      CF.pop(this.v, t, C.div - 0.5, undefined, V ? mid(700, 1010) : mid(700, 760), 2);
      CF.slam(this.a, t, C.avg - 0.6, V ? mid(540, 1180) : mid(1250, 780), -2, 1.6);
      CF.pop(this.c, t, C.six - 0.3, undefined, V ? at(L.tx, 1290) : at(L.tx, 960));
      if (V) { this.c.style.whiteSpace = 'normal'; this.c.style.width = '880px'; }
    },
  };

  // =========================================================================================== gap: three columns, one ruler
  CF.scenes.gap = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'gap');
      this.C = { three: T('สามช่อง', 'ตีตาราง'), now: T('ตอนนี้'), want: T('อยากให้เหลือ'), far: T('ห้านาทีต่อคน', 'ยังห่าง'), name: T('แก๊ป', 'อะนาลิซิส'), ruler: T('ไม้บรรทัด'), count: T('นับคนมารับ', 'ช่องหนึ่ง'), wait: T('นาทีที่คนรอ', 'อีกช่อง'), sub: T('ลบกัน', 'ไม่รู้ว่าต้องแก้') };
      const col = (cls, h, v, c) => '<div class="card ' + cls + '" style="width:' + (V ? 280 : 360) + 'px;padding:10px 14px 16px;text-align:center;background:' + c + '"><p style="font-weight:700;font-size:' + (V ? 28 : 32) + 'px;color:var(--ink2)">' + h + '</p><p style="font-weight:700;font-size:' + (V ? 64 : 84) + 'px;line-height:1.1">' + v + '</p></div>';
      host.insertAdjacentHTML('beforeend', '<p class="pill gp-n" style="font-size:36px">Gap Analysis</p>' + col('gp-c0', 'ปัจจุบัน', '15', '#FBE6E1') + col('gp-c1', 'เป้าหมาย', '≤ 10', '#E3F3EA') + col('gp-c2', 'ช่องว่าง', '5', '#FFE680') +
        '<p class="t mute gp-u" style="font-size:' + (V ? 28 : 34) + 'px;white-space:normal;width:' + (V ? 880 : 1200) + 'px">นาที ต่อคน · เฉลี่ย ลูกค้าหน้าร้าน 10 คนช่วงเที่ยง</p>' +
        '<p class="sticker gp-r" style="font-size:' + (V ? 34 : 42) + 'px">📏 ไม้บรรทัดอันเดียวกัน: นาที</p>' +
        '<p class="note pink gp-x" style="font-size:' + (V ? 32 : 38) + 'px;white-space:normal;width:' + (V ? 880 : 1100) + 'px">ช่องหนึ่งนับ “คนมารับ” อีกช่องนับ “นาทีที่คนรอ” → เอามาลบกัน ก็ไม่รู้ว่าต้องแก้อะไร</p>');
      Object.assign(this, { n: q(host, '.gp-n'), cs: [0, 1, 2].map((i) => q(host, '.gp-c' + i)), u: q(host, '.gp-u'), r: q(host, '.gp-r'), x: q(host, '.gp-x') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      const P = V ? [[200, 600], [540, 600], [880, 600]] : [[420, 460], [830, 460], [1240, 460]], T0 = [C.now - 0.4, C.want - 0.4, C.far - 0.5];
      this.cs.forEach((e, i) => CF.pop(e, t, T0[i], undefined, mid(P[i][0], P[i][1]), [-2, 1, 2][i]));
      CF.pop(this.u, t, C.far, undefined, V ? at(L.tx, 760) : at(L.tx + 80, 640));
      CF.slam(this.r, t, C.ruler - 0.5, V ? mid(540, 930) : mid(960, 790), -2, 1.5);
      CF.pop(this.x, t, C.count - 0.4, undefined, V ? mid(540, 1150) : mid(960, 930), 1);
    },
  };

  // =========================================================================================== clue: time cards show overlapping pickup queues
  CF.scenes.clue = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'clue');
      this.C = { cards: T('บัตรเวลา'), long: T('รอนานหลายใบ', 'หลายใบ'), same: T('พร้อมกัน'), clock: T('มองนาฬิกา', 'นาฬิกา'), one: T('วันเดียว'), other: T('ต่างเวลา', 'ลูกค้าอาจมา'), check: T('ลองตรวจ', 'ตรวจช่วงคิว') };
      const W2 = V ? 880 : 1100, wid = [38, 52, 90, 44, 96, 58, 86, 40], hot = [2, 4, 6];
      host.insertAdjacentHTML('beforeend', '<p class="pill cu-n" style="font-size:36px">บัตรเวลา · ช่วงเที่ยงวันนี้</p>' +
        '<div class="card cu-b" style="width:' + W2 + 'px;padding:14px 22px 18px;background:#fff;position:relative"><div class="cu-band" style="position:absolute;top:8px;bottom:8px;left:' + (V ? 54 : 52) + '%;width:' + (V ? 36 : 36) + '%;border-radius:14px;background:rgba(229,64,47,.14);border:4px dashed var(--main)"></div>' +
          wid.map((w, i) => '<div class="cu-r' + i + '" style="position:relative;height:' + (V ? 40 : 46) + 'px;margin:6px 0"><div style="width:' + w + '%;height:100%;border-radius:12px;background:' + (hot.includes(i) ? 'var(--main)' : '#C9D3E0') + ';opacity:0.95"></div></div>').join('') + '</div>' +
        '<p class="sticker cu-q" style="font-size:' + (V ? 32 : 40) + 'px">📮 คิวจองมารับพร้อมกัน</p>' +
        '<p class="stamp cu-o" style="font-size:' + (V ? 38 : 48) + 'px">เบาะแสจากวันเดียว</p>' +
        '<p class="note green cu-k" style="font-size:' + (V ? 32 : 40) + 'px">✏️ ลองตรวจช่วงคิวชนกันอีกครั้ง</p>');
      Object.assign(this, { n: q(host, '.cu-n'), b: q(host, '.cu-b'), rs: wid.map((_, i) => q(host, '.cu-r' + i)), band: q(host, '.cu-band'), qq: q(host, '.cu-q'), o: q(host, '.cu-o'), k: q(host, '.cu-k') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.b, t, C.cards - 0.4, undefined, V ? mid(540, 800) : mid(700, 560), 0);
      this.rs.forEach((e, i) => { e.style.opacity = seg(t, C.cards + i * 0.08, C.cards + 0.25 + i * 0.08).toFixed(2); });
      this.band.style.opacity = seg(t, C.same - 0.3, C.same + 0.1).toFixed(2);
      CF.pop(this.qq, t, C.same - 0.3, undefined, V ? mid(540, 1120) : mid(1560, 420), 2);
      CF.slam(this.o, t, C.one - 0.5, V ? mid(540, 1260) : mid(1560, 640), -3, 1.6);
      CF.pop(this.k, t, C.check - 0.4, undefined, V ? mid(540, 1400) : mid(1560, 850), -2);
    },
  };

  // =========================================================================================== owner: the front-of-house lead takes the queue first
  CF.scenes.owner = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'owner');
      this.C = { miss: T('ยอดจองที่ขาด', 'ขาดไปหนึ่งคน'), over: T('เกินเป้า', 'เวลารอที่เกิน'), cant: T('คืนไม่ได้'), take: T('รับหน้าที่'), tmr: T('พรุ่งนี้เที่ยง'), mark: T('ทำเครื่องหมาย'), lay: T('ทาบกัน') };
      host.insertAdjacentHTML('beforeend', '<p class="pill ow-n" style="font-size:36px">สิ่งที่ทีมเห็น</p>' +
        '<p class="note blue ow-a" style="font-size:' + (V ? 34 : 40) + 'px">📉 ยอดจองขาดไปหนึ่งคน</p><p class="note pink ow-b" style="font-size:' + (V ? 34 : 40) + 'px">⏱️ เวลารอเกินเป้า 5 นาที</p>' +
        '<p class="sticker ow-c" style="font-size:' + (V ? 32 : 40) + 'px;white-space:normal;width:' + (V ? 860 : 1000) + 'px;text-align:center">คนที่ต้องรีบกลับไปทำงาน เอาห้านาทีนั้นคืนไม่ได้</p>' +
        '<div class="card ow-t" style="width:' + (V ? 880 : 1000) + 'px;padding:12px 24px 16px;background:#E3F3EA"><p style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px">👩‍💼 หัวหน้าร้านดูเรื่องคิวก่อน</p><p style="font-weight:600;font-size:' + (V ? 26 : 30) + 'px;line-height:1.35;margin-top:4px">พรุ่งนี้เที่ยง จดเวลาแบบเดิม + ทำเครื่องหมายทุกครั้งที่คิวรับจองมาถึงพร้อมกัน</p></div>' +
        '<p class="stamp green ow-s" style="font-size:' + (V ? 38 : 48) + 'px">หมดรอบ → เอาสองแผ่นมาทาบกัน</p>');
      Object.assign(this, { n: q(host, '.ow-n'), a: q(host, '.ow-a'), b: q(host, '.ow-b'), c: q(host, '.ow-c'), t: q(host, '.ow-t'), s: q(host, '.ow-s') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.n, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.miss - 0.4, undefined, V ? mid(300, 560) : mid(520, 420), -2);
      CF.pop(this.b, t, C.over - 0.4, undefined, V ? mid(760, 700) : mid(1180, 420), 2);
      CF.slam(this.c, t, C.cant - 0.6, V ? mid(540, 880) : mid(860, 600), -2, 1.5);
      CF.pop(this.t, t, C.take - 0.4, undefined, V ? mid(540, 1090) : mid(860, 790), 1);
      CF.slam(this.s, t, C.lay - 0.6, V ? mid(540, 1330) : mid(960, 960), -2, 1.5);
      if (V) { this.s.style.whiteSpace = 'normal'; this.s.style.width = '900px'; this.s.style.textAlign = 'center'; }
    },
  };

  // =========================================================================================== close: two options, one tomorrow, one costly
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close');
      this.C = { cards: T('บัตรรับอาหาร', 'สองปึก'), pick: T('เลือกรอบรับ', 'ให้เขาเลือก'), stove: T('ราคาเตา', 'เพิ่มกำลังครัว'), two: T('สองทางเลือก'), one: T('พรุ่งนี้ลองได้', 'พรุ่งนี้'), pay: T('รูดบัตร'), see: T('ดูวิธี'), name: T('เข็มทิศ') };
      host.insertAdjacentHTML('beforeend', '<p class="pill cl-t" style="font-size:' + (V ? 34 : 36) + 'px">ก่อนปิดร้าน · สองทางเลือก</p>' +
        '<div class="card cl-a" style="width:' + (V ? 880 : 620) + 'px;padding:14px 24px 18px;background:#E3EEFB"><p style="font-weight:600;font-size:26px;color:var(--ink2)">หัวหน้าร้าน</p><p style="font-weight:700;font-size:' + (V ? 36 : 40) + 'px;line-height:1.25">🎫 ให้ลูกค้าเลือกรอบรับตั้งแต่ตอนจอง?</p></div>' +
        '<div class="card cl-b" style="width:' + (V ? 880 : 620) + 'px;padding:14px 24px 18px;background:#FBE6E1"><p style="font-weight:600;font-size:26px;color:var(--ink2)">ฝ่ายจัดซื้อ</p><p style="font-weight:700;font-size:' + (V ? 36 : 40) + 'px;line-height:1.25">🔥 หรือเพิ่มกำลังครัว? (ราคาเตาอีกใบ)</p></div>' +
        '<p class="sticker cl-x" style="font-size:' + (V ? 34 : 42) + 'px">พรุ่งนี้ลองได้</p><p class="sticker cl-y" style="font-size:' + (V ? 34 : 42) + 'px">รูดบัตรแล้ว… ขอลองแค่เที่ยงเดียวได้ไหม?</p>' +
        nextCard(V, 'cl-next', 'Reversible vs Irreversible', 'ลองได้ย้อนง่าย หรือสั่งแล้วถอยยาก?') + siteBlock(V, 'Strategic Planning / Management Consulting'));
      Object.assign(this, { t: q(host, '.cl-t'), a: q(host, '.cl-a'), b: q(host, '.cl-b'), x: q(host, '.cl-x'), y: q(host, '.cl-y'), next: q(host, '.cl-next') }, siteEls(host));
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.see - 0.3;
      CF.pop(this.t, t, C.cards - 0.4, out, at(L.tx, L.ty - 10), -2);
      CF.pop(this.a, t, C.pick - 0.5, out, V ? mid(540, 600) : mid(520, 450), -1);
      CF.pop(this.b, t, C.stove - 0.5, out, V ? mid(540, 840) : mid(1400, 450), 1);
      CF.pop(this.x, t, C.one - 0.4, out, V ? mid(540, 1040) : mid(520, 700), -2);
      CF.slam(this.y, t, C.pay - 0.5, V ? mid(540, 1180) : mid(1400, 700), 2, 1.5); fade(this.y, seg(t, out, out + 0.25));
      if (V) { this.y.style.whiteSpace = 'normal'; this.y.style.width = '860px'; this.y.style.textAlign = 'center'; }
      CF.pop(this.next, t, C.see - 0.1, undefined, V ? mid(540, 560) : mid(1380, 330), -2);
      siteRender(this, t, V, C.see, C.name);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
