/* Gap Analysis, episode 18 of the restaurant series (docs/videos/series.md), motion remake on the same narration,
   built from the shared parts in clips/_shared/kit.js. The first cut was small text cards on an empty page; this one
   shows the restaurant: the pickup shelf being counted, table six waiting under a ticking clock, ten customers' waits
   growing into bars, a gap you can see between "now 15" and "target 10", time tickets dropping onto the noon timeline,
   and a fork between a cheap test and a costly stove. Cues are spoken words (Whisper wrote numbers as digits, so each
   numeric cue lists both). */
(() => {
  const CF = window.CF, KIT = window.KIT, K = CF.K, { seg, lerp, eio } = K;
  const { HEARD, LAY, at, mid, q, fadeOut, box } = KIT, P = KIT.people;

  // =========================================================================================== hook: 20 booked, 19 picked up… and table six
  CF.scenes.hook = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'hook'); this.host = host;
      this.C = { q: 0.2, table: T('ตาราง'), b20: T('ยี่สิบ', '20'), b19: T('สิบเก้า', '19'), pass: T('ผ่าน'), paper: T('กระดาษ', 'วาง'), eat: T('นั่งกิน', 'เวลาของคน') };
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'hk-tape') +
        '<p class="sticker hk-q" style="font-size:' + (V ? 40 : 46) + 'px">ลูกค้ามารับเกือบครบ… แล้วโต๊ะหกรออะไร?</p>' +
        KIT.shelf.html('hk-shelf', 20, '🛍️ ชั้นรับอาหารที่จองไว้', V ? 820 : 700) +
        KIT.counter.html('hk-n', 'จอง · มารับ', V ? 62 : 66, V) +
        '<p class="stamp green hk-pass" style="font-size:' + (V ? 56 : 64) + 'px">ผ่าน?</p>' +
        KIT.who('hk-o', 'owner', 'เจ้าของร้าน', V ? 130 : 150, V) + KIT.who('hk-l', 'lead', 'หัวหน้าร้าน', V ? 130 : 150, V) +
        '<div class="card hk-paper" style="width:' + (V ? 560 : 520) + 'px;padding:14px 22px 18px;background:#FFF4E3"><p style="font-weight:700;font-size:30px">📄 เวลาของคนที่นั่งกินในร้าน</p><p style="font-weight:700;font-size:26px;color:var(--ink2)">เข้าคิว → ได้อาหาร</p></div>' +
        box('hk-t6', '<div style="position:absolute;left:30px;top:120px;width:240px;height:26px;background:#C7791A;border:5px solid var(--ink);border-radius:8px"></div>' +
          '<div style="position:absolute;left:110px;top:-10px">' + P.guest(90) + '</div><p style="position:absolute;left:96px;top:150px;font-weight:700;font-size:28px;background:#fff;border:4px solid var(--ink);border-radius:10px;padding:0 12px">โต๊ะ 6</p>' +
          '<div style="position:absolute;left:210px;top:-30px">' + KIT.clock.html('hk-c', 80) + '</div>', 'width:300px;height:200px'));
      Object.assign(this, { tape: q(host, '.hk-tape'), qq: q(host, '.hk-q'), shelf: q(host, '.hk-shelf'), n: q(host, '.hk-n'), pass: q(host, '.hk-pass'), o: q(host, '.hk-o'), l: q(host, '.hk-l'), paper: q(host, '.hk-paper'), t6: q(host, '.hk-t6') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, h = this.host;
      CF.pop(this.tape, t, 0.02, undefined, at(L.tx - 120, L.tapeY), -3);
      CF.slam(this.qq, t, C.q, V ? mid(540, 400) : mid(960, 200), -2, 1.5);
      CF.pop(this.shelf, t, C.table - 0.4, undefined, V ? mid(540, 640) : mid(620, 470));
      const a = C.b20 - 0.2, b = Math.max(C.b19 + 0.4, a + 1.6);
      KIT.shelf.render(h, 'hk-shelf', t, a, b, 19);
      CF.pop(this.n, t, C.b20 - 0.4, undefined, V ? mid(330, 880) : mid(1160, 380), 2);
      KIT.counter.render(h, 'hk-n', t, a, b + 0.25, 0, 19, (v) => '20 · <span style="color:var(--d)">' + Math.round(v) + '</span>');
      CF.pop(this.o, t, C.table - 0.6, undefined, V ? mid(200, 1120) : mid(1440, 600));
      CF.slam(this.pass, t, C.pass - 0.3, V ? mid(760, 880) : mid(1180, 540), -8, 2);
      if (t > C.eat) this.pass.style.opacity = (+this.pass.style.opacity * 0.35).toFixed(2);
      CF.pop(this.l, t, C.paper - 0.6, undefined, V ? mid(880, 1120) : mid(1720, 600));
      const slide = eio(seg(t, C.paper - 0.2, C.paper + 0.6));
      CF.pop(this.paper, t, C.paper - 0.2, undefined, V ? mid(lerp(1100, 540, slide), 1410) : mid(lerp(2100, 1180, slide), 880), -2);
      CF.pop(this.t6, t, C.eat - 0.3, undefined, V ? mid(540, 1160, ' scale(1.2)') : mid(330, 820, ' scale(1.4)'));
      KIT.clock.hand(h, 'hk-c', Math.max(0, t - C.eat + 0.3) * 160);
    },
  };

  // =========================================================================================== goal: the target, and ten customers' waits
  const WAITS = [12, 18, 9, 21, 14, 19, 11, 16, 13, 17]; // sums to 150; table six is the sixth (19)
  CF.scenes.goal = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'goal'); this.host = host;
      this.C = { agree: T('ตกลง'), ten: T('ไม่เกิน'), from: T('เข้าคิว'), to: T('รับอาหาร'), note: T('จดเวลา'), n10: T('สิบคนแรก', 'คนแรก'), sum: T('ร้อยห้าสิบ', '150'), avg: T('เฉลี่ยคนละ', 'คนละ'), t6: T('โต๊ะหก', 'หนึ่งในนั้น') };
      this.bo = { w: V ? 840 : 1000, h: V ? 420 : 380, max: 22, hl: 5, labels: WAITS.map((_, i) => (i === 5 ? '🍽️' : '🧑')), labelSize: 34,
        lines: [{ v: 15, text: 'เฉลี่ย 15 นาที', color: 'var(--main)' }, { v: 10, text: 'เป้า ≤ 10 นาที', color: 'var(--d)', dash: true }] };
      host.insertAdjacentHTML('beforeend', '<p class="pill gl-p" style="font-size:' + (V ? 34 : 36) + 'px">ตกลงกันไว้ก่อนเปิดรับจอง</p>' +
        box('gl-run', '<div style="position:absolute;left:0;right:0;top:92px;border-top:8px solid var(--ink)"></div><p style="position:absolute;left:0;top:104px;font-weight:700;font-size:28px">🚶 เข้าคิว</p><p style="position:absolute;right:0;top:104px;font-weight:700;font-size:28px">🍱 ได้อาหาร</p>' +
          '<div class="gl-walker" style="position:absolute;left:0;top:-30px">' + P.guest(70) + '</div>', 'width:' + (V ? 900 : 1100) + 'px;height:150px') +
        '<p class="sticker gl-goal" style="font-size:' + (V ? 42 : 48) + 'px">รอเฉลี่ยไม่เกิน 10 นาที</p>' + KIT.clock.html('gl-c', 120) +
        '<p class="note gl-n" style="font-size:' + (V ? 32 : 34) + 'px">📝 หัวหน้าร้านจดเวลา 2 จุดเอง</p>' + KIT.bars.html('gl-ch', WAITS, this.bo) +
        '<div class="card gl-sum" style="padding:10px 24px 14px;background:#FFF4E3"><p style="font-weight:700;font-size:' + (V ? 34 : 36) + 'px">150 นาที ÷ 10 คน = <span style="color:var(--main)">15 นาที</span></p></div>');
      Object.assign(this, { p: q(host, '.gl-p'), run: q(host, '.gl-run'), walker: q(host, '.gl-walker'), goal: q(host, '.gl-goal'), c: q(host, '.gl-c'), n: q(host, '.gl-n'), ch: q(host, '.gl-ch'), sum: q(host, '.gl-sum') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.n10 - 0.6, h = this.host;
      CF.pop(this.p, t, C.agree - 0.5, out, at(L.tx, L.ty - 20), -2);
      CF.pop(this.run, t, C.from - 0.6, out, V ? mid(540, 700) : mid(960, 500));
      this.walker.style.transform = 'translateX(' + (eio(seg(t, C.from - 0.2, C.to + 0.4)) * (V ? 820 : 1020)).toFixed(0) + 'px)';
      CF.slam(this.goal, t, C.ten - 0.5, V ? mid(540, 500) : mid(960, 320), -2, 1.6); fadeOut(this.goal, t, out);
      CF.pop(this.c, t, C.from - 0.4, out, V ? mid(880, 920) : mid(1640, 700)); KIT.clock.hand(h, 'gl-c', Math.max(0, t - C.from) * 120);
      CF.pop(this.n, t, C.note - 0.5, out, V ? mid(440, 920) : mid(700, 720), -2);
      CF.pop(this.ch, t, C.n10 - 0.3, undefined, V ? at(90, 640) : at(460, 330));
      const bars = KIT.bars.render(h, 'gl-ch', t, C.n10, 0.18, [C.avg, C.n10 + 2.5], WAITS, this.bo);
      CF.pop(this.sum, t, C.sum - 0.3, undefined, V ? mid(540, 1260) : mid(960, 920), -1);
      const pulse = t > C.t6 ? 1 + 0.12 * Math.sin((t - C.t6) * 9) * Math.exp(-(t - C.t6) * 1.5) : 1;
      bars[5].style.transform = 'scaleX(' + pulse.toFixed(3) + ')'; bars[5].style.boxShadow = t > C.t6 ? '0 0 0 6px var(--accent)' : '';
    },
  };

  // =========================================================================================== gap: now 15, want 10, 5 apart, one ruler
  CF.scenes.gap = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'gap'); this.host = host;
      this.C = { now: T('ตอนนี้'), want: T('อยากให้เหลือ', 'เหลือ'), five: T('ห่างอยู่', 'ห่าง'), name: T('Gap', 'แก๊ป', 'Analysis'), where: T('อยู่ตรงไหน', 'ตรงไหน'), go: T('ถึงไหน'), ruler: T('ไม้บรรทัด'), bad: T('นับคนมารับ', 'คนมารับ'), sub: T('ลบกัน') };
      host.insertAdjacentHTML('beforeend', '<p class="t gp-name" style="font-size:' + (V ? 96 : 100) + 'px;color:var(--main)">Gap Analysis</p>' + KIT.gap.html('gp', '15', '10', 'นาทีต่อคน', V) +
        '<p class="sticker gp-5" style="font-size:' + (V ? 50 : 58) + 'px">ห่าง 5 นาที</p>' +
        '<p class="pill gp-q0" style="font-size:' + (V ? 32 : 34) + 'px">ตอนนี้อยู่ตรงไหน?</p><p class="pill gp-q1" style="font-size:' + (V ? 32 : 34) + 'px;background:var(--d)">อยากไปถึงไหน?</p>' +
        '<div class="card gp-r" style="padding:12px 26px 16px;background:#FFF4E3"><p style="font-weight:700;font-size:' + (V ? 34 : 38) + 'px">📏 ไม้บรรทัดเดียวกัน: <span style="color:var(--main)">นาทีที่รอ</span></p></div>' +
        '<div class="card gp-x" style="padding:12px 24px 16px"><p style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px">👥 นับคนมารับ − ⏱ นาทีที่รอ = <span style="color:var(--main);font-size:1.4em">?</span></p></div>' +
        '<p class="stamp gp-st" style="font-size:' + (V ? 40 : 46) + 'px">หน่วยไม่ตรงกัน ลบกันไม่ได้!</p>');
      Object.assign(this, { name: q(host, '.gp-name'), five: q(host, '.gp-5'), q0: q(host, '.gp-q0'), q1: q(host, '.gp-q1'), r: q(host, '.gp-r'), x: q(host, '.gp-x'), st: q(host, '.gp-st') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, p = { xa: V ? 260 : 420, xb: V ? 760 : 1500, y: V ? 760 : 540 };
      const [gx, gy] = KIT.gap.render(this.host, 'gp', t, { tNow: C.now, tTarget: C.want, tGap: C.five }, p, V);
      CF.slam(this.five, t, C.five, mid(gx, gy - (V ? 230 : 130)), -3, 1.7);
      CF.slam(this.name, t, C.name - 0.2, V ? at(L.tx, 290) : at(L.tx, 150), -2, 1.5);
      CF.pop(this.q0, t, C.where - 0.4, undefined, mid(p.xa, p.y + (V ? 200 : 220)), -2);
      CF.pop(this.q1, t, C.go - 0.4, undefined, mid(p.xb, p.y + (V ? 200 : 220)), 2);
      CF.pop(this.r, t, C.ruler - 0.5, undefined, V ? mid(540, 1130) : mid(960, 870), -1);
      CF.pop(this.x, t, C.bad - 0.5, undefined, V ? mid(540, 1270) : mid(960, 980), 1);
      if (V) { fadeOut(this.q0, t, C.bad - 0.8); fadeOut(this.q1, t, C.bad - 0.8); }
      CF.slam(this.st, t, C.sub - 0.3, V ? mid(540, 1420) : mid(1480, 160), -4, 1.8);
    },
  };

  // =========================================================================================== clue: time tickets on the noon timeline
  CF.scenes.clue = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'clue'); this.host = host;
      this.C = { pull: T('ดึงบัตร', 'บัตรเวลา'), look: T('ดูตรงนี้'), both: T('พร้อมกันพอดี', 'พร้อมกัน'), clock: T('นาฬิกา'), one: T('วันเดียว'), tmr: T('พรุ่งนี้'), write: T('ตรวจช่วง', 'อีกครั้ง') };
      // minute after 11:45 and wait in minutes; long waits cluster where pickups arrived (about 12:02–12:15)
      const TK = [[2, 8], [6, 9], [10, 11], [14, 10], [18, 19], [20, 22], [22, 20], [25, 18], [28, 21], [32, 11], [38, 9], [44, 10], [50, 8], [55, 9]];
      host.insertAdjacentHTML('beforeend', '<p class="pill cl-p" style="font-size:' + (V ? 34 : 36) + 'px">🎟️ บัตรเวลา · ช่วงเที่ยงวันนี้</p>' +
        KIT.timeline.html('cl-tl', { w: V ? 840 : 1300, h: V ? 520 : 470, from: 0, span: 60, itemW: V ? 34 : 44, band: [17, 30, '🛍️ คิวรับจองมาพร้อมกัน'],
          ticks: [[0, '11:45'], [15, '12:00'], [30, '12:15'], [45, '12:30'], [60, '12:45']], items: TK.map(([m, w]) => [m, w / 22, w >= 15]) }) +
        KIT.who('cl-chef', 'chef', 'หัวหน้าครัว', V ? 110 : 130, V) + '<p class="note cl-say" style="font-size:' + (V ? 32 : 34) + 'px">"ดูตรงนี้สิ!"</p>' +
        '<p class="note pink cl-one" style="font-size:' + (V ? 32 : 36) + 'px">🔍 เบาะแสจากวันเดียว</p><p class="note blue cl-tmr" style="font-size:' + (V ? 32 : 36) + 'px">📅 พรุ่งนี้อาจมาต่างเวลา</p>' +
        '<p class="sticker cl-w" style="font-size:' + (V ? 34 : 40) + 'px">✍️ ลองตรวจช่วงคิวชนกันอีกครั้ง</p>');
      Object.assign(this, { p: q(host, '.cl-p'), tl: q(host, '.cl-tl'), chef: q(host, '.cl-chef'), say: q(host, '.cl-say'), one: q(host, '.cl-one'), tmr: q(host, '.cl-tmr'), w: q(host, '.cl-w') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V;
      CF.pop(this.p, t, C.pull - 0.6, undefined, at(L.tx, L.ty - 20), -2);
      CF.pop(this.tl, t, C.pull - 0.4, undefined, V ? at(90, 500) : at(110, 330));
      KIT.timeline.render(this.host, 'cl-tl', t, C.pull, 0.14, C.both - 0.2);
      CF.pop(this.chef, t, C.pull - 0.8, V ? C.one - 0.7 : undefined, V ? mid(880, 1180) : mid(1640, 840));
      CF.pop(this.say, t, C.look - 0.3, C.clock - 0.2, V ? mid(600, 1120) : mid(1560, 590), 3);
      CF.pop(this.one, t, C.one - 0.5, undefined, V ? mid(330, 1150) : mid(560, 900), -2);
      CF.pop(this.tmr, t, C.tmr - 0.5, undefined, V ? mid(720, 1260) : mid(1080, 900), 2);
      CF.slam(this.w, t, C.write - 0.6, V ? mid(540, 1400) : mid(1400, 200), -2, 1.5);
    },
  };

  // =========================================================================================== owner: which gap matters, who owns it, tomorrow's check
  CF.scenes.owner = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'owner');
      this.C = { a: T('ขาดไป'), b: T('เกินเป้า'), run: T('รีบกลับ', 'ไปทำงาน'), back: T('คืนไม่ได้'), take: T('รับหน้าที่'), tmr: T('พรุ่งนี้เที่ยง', 'พรุ่งนี้'), mark: T('เครื่องหมาย'), lay: T('ทาบกัน', 'สองแผ่น') };
      host.insertAdjacentHTML('beforeend', '<p class="pill ow-p" style="font-size:' + (V ? 34 : 36) + 'px">ช่องว่างที่ทีมเห็น</p>' +
        '<div class="card ow-a" style="padding:12px 24px 16px;text-align:center"><p style="font-weight:700;font-size:' + (V ? 30 : 32) + 'px;color:var(--ink2)">ยอดจอง</p><p style="font-weight:700;font-size:' + (V ? 48 : 52) + 'px">ขาด 1 คน</p></div>' +
        '<div class="card ow-b" style="padding:12px 24px 16px;text-align:center;background:#F7C6BD"><p style="font-weight:700;font-size:' + (V ? 30 : 32) + 'px;color:var(--ink2)">เวลารอ</p><p style="font-weight:700;font-size:' + (V ? 56 : 66) + 'px">เกินเป้า 5 นาที</p></div>' +
        box('ow-run', P.guest(V ? 100 : 120, '#245FA6')) + '<p class="sticker ow-back" style="font-size:' + (V ? 36 : 40) + 'px">⏱ 5 นาทีนี้ เอาคืนไม่ได้</p>' +
        KIT.who('ow-l', 'lead', 'หัวหน้าร้าน', V ? 120 : 140, V) +
        '<div class="card ow-plan" style="width:640px;padding:16px 26px 20px;background:#FFF4E3"><p style="font-weight:700;font-size:' + (V ? 30 : 32) + 'px;color:var(--main)">เจ้าภาพเรื่องคิว · พรุ่งนี้เที่ยง</p>' +
        '<p class="ow-p1" style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px">⏱ จดเวลาแบบเดิม</p><p class="ow-p2" style="font-weight:700;font-size:' + (V ? 30 : 34) + 'px">✱ ทำเครื่องหมายตอนคิวรับจองมาถึง</p></div>' +
        '<div class="ow-s1" data-lint="overlay" style="position:absolute;left:0;top:0;width:240px;height:160px;background:#fff;border:5px solid var(--ink);border-radius:10px;box-shadow:6px 6px 0 rgba(0,0,0,.15)"><p style="font-weight:700;font-size:26px;padding:8px">⏱ เวลารอ</p></div>' +
        '<div class="ow-s2" data-lint="overlay" style="position:absolute;left:0;top:0;width:240px;height:160px;background:rgba(255,194,26,.55);border:5px solid var(--ink);border-radius:10px"><p style="font-weight:700;font-size:26px;padding:8px;text-align:right">✱ คิวรับจอง</p></div>');
      Object.assign(this, { p: q(host, '.ow-p'), a: q(host, '.ow-a'), b: q(host, '.ow-b'), run: q(host, '.ow-run'), back: q(host, '.ow-back'), l: q(host, '.ow-l'), plan: q(host, '.ow-plan'), p1: q(host, '.ow-p1'), p2: q(host, '.ow-p2'), s1: q(host, '.ow-s1'), s2: q(host, '.ow-s2') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.take - 0.6;
      CF.pop(this.p, t, 0.1, out, at(L.tx, L.ty - 20), -2);
      CF.pop(this.a, t, C.a - 0.4, out, V ? mid(300, 560) : mid(420, 420), -2);
      CF.pop(this.b, t, C.b - 0.4, out, V ? mid(640, 760) : mid(960, 420), 2);
      KIT.walk(this.run, t, C.run - 0.1, C.run + 2.5, V ? 140 : 300, V ? 940 : 1700, V ? 1000 : 720); fadeOut(this.run, t, out);
      CF.slam(this.back, t, C.back - 0.4, V ? mid(540, 1180) : mid(1400, 900), -3, 1.6); fadeOut(this.back, t, out);
      CF.pop(this.l, t, C.take - 0.4, undefined, V ? mid(200, 560) : mid(260, 560));
      CF.pop(this.plan, t, C.tmr - 0.6, undefined, V ? mid(620, 760) : mid(860, 520), -1);
      this.p1.style.opacity = seg(t, C.tmr - 0.2, C.tmr).toFixed(2); this.p2.style.opacity = seg(t, C.mark - 0.4, C.mark - 0.2).toFixed(2);
      const u = eio(seg(t, C.lay - 0.2, C.lay + 0.8)), bx = V ? 540 : 1520, by = V ? 1100 : 560;
      CF.pop(this.s1, t, C.lay - 0.6, undefined, mid(bx - 140 + 140 * u, by), -3);
      CF.pop(this.s2, t, C.lay - 0.5, undefined, mid(bx + 140 - 140 * u, by + 10 * (1 - u)), 3);
    },
  };

  // =========================================================================================== close: two ways forward, then the next episode
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close'); this.host = host;
      this.C = { cards: T('บัตรรับอาหาร', 'สองปึก'), slot: T('เลือกรอบ'), stove: T('ราคาเตา', 'เตา'), test: T('ลองได้'), swipe: T('รูดบัตร'), see: T('ดูวิธี'), name: T('เข็มทิศ') };
      host.insertAdjacentHTML('beforeend', '<p class="pill cl-p" style="font-size:' + (V ? 34 : 36) + 'px">ก่อนปิดร้าน · สองทางเลือก</p>' + KIT.who('cl-o', 'owner', 'เจ้าของร้าน', V ? 110 : 130, V) +
        KIT.fork.html('cl-f', ['🎟️', 'ให้เลือกรอบรับตอนจอง', 'หัวหน้าร้านเสนอ', '↩️ พรุ่งนี้ลองได้', '#BFE5CC'], ['🔥', 'เพิ่มเตาอีกใบ', 'ฝ่ายจัดซื้อเสนอ', '💳 รูดแล้วถอยยาก', '#F7C6BD'], V) +
        KIT.nextCard(V, 'cl-next', 'Reversible vs Irreversible', 'ลองได้ย้อนง่าย หรือสั่งแล้วถอยยาก?') + KIT.siteBlock(V, 'Strategic Planning / Management Consulting'));
      Object.assign(this, { p: q(host, '.cl-p'), o: q(host, '.cl-o'), b: q(host, '.cl-f-b') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, out = C.see - 0.4, ox = V ? 540 : 960, oy = V ? 580 : 330;
      CF.pop(this.p, t, C.cards - 0.6, out, at(L.tx, L.ty - 20), -2);
      CF.pop(this.o, t, C.cards - 0.4, out, mid(ox, oy));
      KIT.fork.render(this.host, 'cl-f', t, { tA: C.slot, tB: C.stove, tTagA: C.test, tTagB: C.swipe, out }, { ox, oy: oy + 110, ax: V ? 280 : 520, bx: V ? 800 : 1400, y: V ? 1060 : 760 });
      if (t > C.swipe) this.b.style.transform += ' rotate(' + CF.shake(t, C.swipe, 3).toFixed(2) + 'deg)';
      KIT.endRender(this.host, t, V, C.see - 0.2, C.see, C.name);
    },
  };

  KIT.mount();
})();
