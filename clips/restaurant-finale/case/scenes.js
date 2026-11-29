/* Episode 62, the finale of the restaurant series (docs/videos/series.md). Eight scenes per ContentWriter's review script (EP62-finale-review).
   One story for both sizes. The first frame is the customer's watch, no title and no logo; the owner's spoon is revealed on the spoken words.
   The answers are kept for the real episodes: no result of the office order, no verdict on the second branch / the rent offer, nobody is shown
   who picked up the wrong bag. 40 is the Saturday average from episode 2, shown only after it is spoken. The title comes up at "นั่งก่อน ข้าวยังร้อนอยู่"
   and the clip ends on the EP.1 card held for three seconds. No specific menu, no table number. Cues are spoken words (HEARD). */
(() => {
  const CF = window.CF, K = CF.K, { seg } = K;
  const HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : 0.5; };
  };
  const LAY = (W, H) => { const V = H > W; return V ? { V, W, H, tx: 80, ty: 372 } : { V, W, H, tx: 110, ty: 250 }; };
  const at = (x, y, e) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)' + (e || '');
  const mid = (x, y, e) => at(x, y) + ' translate(-50%,-50%)' + (e || '');
  const q = (h, c) => h.querySelector(c);
  const fade = (el, k) => { el.style.opacity = (+el.style.opacity * (1 - k)).toFixed(2); };
  const slamO = (el, t, t0, out, base, rot, from) => { CF.slam(el, t, t0, base, rot, from); if (out != null) fade(el, seg(t, out, out + 0.25)); };

  // ---- building blocks. every block carries class "it" so a scene is a list of { html, t, pos, ... } in reading order
  const lab = (s) => '<p style="font-weight:700;font-size:24px;color:var(--ink2)">' + s + '</p>';
  const card = (w, bg, label, body, fs) => '<div class="card it" style="width:' + w + 'px;padding:12px 22px 16px;background:' + bg + '">' + (label ? lab(label) : '') + '<p style="font-weight:700;font-size:' + fs + 'px;line-height:1.3">' + body + '</p></div>';
  const note = (cls, w, fs, s) => '<p class="note ' + cls + ' it" style="font-size:' + fs + 'px;white-space:normal;width:' + w + 'px">' + s + '</p>';
  const stamp = (w, fs, s, green) => '<p class="stamp' + (green ? ' green' : '') + ' it" style="font-size:' + fs + 'px;white-space:normal;width:' + w + 'px;text-align:center">' + s + '</p>';
  const big = (fs, s) => '<p class="t it" style="font-size:' + fs + 'px;transform-origin:50% 50%">' + s + '</p>';
  const pill = (s) => '<p class="pill it" style="font-size:36px">' + s + '</p>';

  // a scene = spec(V, T) -> items [{ h: html, t: seconds, d: [x,y], m: [x,y], rot, slam, out, mode: 'pill' }]
  const make = (id, spec) => {
    CF.scenes[id] = {
      init(host, api) {
        const L = this.L = LAY(api.W, api.H), T = HEARD(api, id); this.items = spec(L.V, T, L);
        host.insertAdjacentHTML('beforeend', this.items.map((i) => i.h).join(''));
        const els = host.querySelectorAll('.it'); this.items.forEach((i, k) => { i.el = els[k]; });
      },
      render(t) {
        const V = this.L.V;
        for (const i of this.items) {
          const p = V ? i.m : i.d, rot = i.rot || 0;
          const base = i.pill ? at(this.L.tx, this.L.ty - 10) : mid(p[0], p[1]);
          if (i.slam) slamO(i.el, t, i.t, i.out, base, rot, 1.5); else CF.pop(i.el, t, i.t, i.out, base, rot);
        }
      },
    };
  };
  const P = (s) => ({ h: pill(s), t: 0.1, pill: true, rot: -2 });

  // =========================================================================================== 1 spoon: the customer's watch first, then the owner's spoon
  make('spoon', (V, T) => [
    { h: big(V ? 250 : 270, '⌚'), t: 0.0, d: [1450, 390], m: [540, 420], rot: -4 },
    { h: card(V ? 880 : 980, '#fff', '🧑 ลูกค้าที่รอโต๊ะนี้', '“โต๊ะนี้รออีกนานไหมครับ? ผมต้องกลับไปตอกบัตร”', V ? 36 : 40), t: 0.15, d: [680, 390], m: [540, 700], rot: -1 },
    { h: card(V ? 660 : 980, '#FFF4E3', '🥄 เจ้าของ · เพิ่งตักข้าวได้คำแรก', 'วางช้อนลงครึ่งทาง', V ? 36 : 40), t: T('เจ้าของเพิ่งตัก', 'เพิ่งตักข้าว') - 0.2, d: [680, 580], m: [400, 910], rot: 1 },
    { h: big(V ? 170 : 190, '🥄'), t: T('วางช้อน') - 0.2, d: [1450, 700], m: [900, 910], rot: 5 },
    { h: note('blue', V ? 880 : 980, V ? 30 : 36, '🔥 เสียงกระทะยังดัง · 🚶 คนเสิร์ฟยังเดิน'), t: T('เสียงกระทะ') - 0.3, d: [680, 750], m: [540, 1090], rot: -1 },
    { h: stamp(V ? 880 : 900, V ? 70 : 92, 'อีกกี่นาทีครับ?'), t: T('อีกกี่นาที') - 0.5, d: [960, 930], m: [540, 1340], rot: -2, slam: true },
  ]);

  // =========================================================================================== 2 sat: three people, three memories, then the number
  make('sat', (V, T) => [
    P('วันเสาร์ที่ทุกคนจำคนละอย่าง'),
    { h: card(V ? 880 : 500, '#E3EEFB', '🙋 คนเสิร์ฟ', '“โต๊ะเข้าพร้อมกัน”', V ? 34 : 38), t: T('คนเสิร์ฟจำได้', 'คนเสิร์ฟ') - 0.3, d: [420, 470], m: [540, 540], rot: -1 },
    { h: card(V ? 880 : 500, '#E3F3EA', '👨‍🍳 หัวหน้าครัว', '“ของที่เตรียมไว้หมด”', V ? 34 : 38), t: T('หัวหน้าครัวจำได้', 'หัวหน้าครัว') - 0.3, d: [960, 470], m: [540, 690], rot: 1 },
    { h: card(V ? 880 : 500, '#FBE6E1', '🧑 เจ้าของ', '“เย็นนั้นทุกคนเหนื่อยมาก”', V ? 34 : 38), t: T('เจ้าของจำได้', 'เจ้าของ') - 0.3, d: [1500, 470], m: [540, 840], rot: -1 },
    { h: note('pink', V ? 880 : 1100, V ? 32 : 40, 'ก่อนเปิดร้านเช้านั้น ใครเห็นยอดจองบ้าง? &nbsp;🤫 ทั้งครัวเงียบ'), t: T('ใครเห็นยอดจอง', 'ยอดจองบ้าง') - 0.4, d: [960, 680], m: [540, 1010], rot: 1 },
    { h: card(V ? 880 : 560, '#fff', '📓 สมุด · วันเสาร์ที่ผ่านมา', 'เปิดย้อนดู', V ? 34 : 38), t: T('เปิดสมุด', 'สมุดย้อนดู') - 0.3, d: [470, 880], m: [540, 1170], rot: -1 },
    { h: stamp(V ? 880 : 880, V ? 54 : 62, 'วันเสาร์ • รอเฉลี่ย 40 นาที'), t: T('นาที', 'สี่สิบนาที') - 0.7, d: [1330, 880], m: [540, 1400], rot: -2, slam: true },
  ]);

  // =========================================================================================== 3 plate: follow one dish, two different meals
  make('plate', (V, T) => [
    P('ตามอาหารหนึ่งจาน'),
    { h: card(V ? 880 : 860, '#FFF4E3', '🍳 มื้อหนึ่ง · ตอนยังเป็นออร์เดอร์', 'ติดอยู่หน้าเตา', V ? 34 : 38), t: T('ตอนยังเป็นออร์เดอร์', 'ติดอยู่หน้าเตา') - 0.3, d: [520, 470], m: [540, 540], rot: -1 },
    { h: card(V ? 880 : 860, '#E3F3EA', '⚡ เตาเร็วขึ้น · ทุกคนได้ยินคำถามใหม่', '“จานสะอาดอยู่ไหน?”', V ? 34 : 38), t: T('จานสะอาดอยู่ไหน') - 0.8, d: [520, 650], m: [540, 700], rot: 1 },
    { h: card(V ? 880 : 860, '#E3EEFB', '🌆 อีกมื้อ · แสงอีกแบบ', 'อาหารเสร็จแล้ว แต่จานยังอยู่ที่เดิม', V ? 32 : 36), t: T('อีกมื้อ') - 0.3, d: [1400, 470], m: [540, 1020], rot: 1 },
    { h: card(V ? 880 : 860, '#FBE6E1', '🙋 🙋 คนเสิร์ฟสองคนเห็นพร้อมกัน', 'ต่างคนคิดว่าเพื่อนกำลังจะยกไป', V ? 32 : 36), t: T('คนเสิร์ฟสองคน') - 0.3, d: [1400, 650], m: [540, 1170], rot: -1 },
    { h: big(V ? 170 : 150, '🍽️'), t: T('จานยังอยู่ที่เดิม', 'จานยังอยู่') - 0.2, d: [960, 800], m: [540, 860], rot: 0 },
    { h: stamp(V ? 880 : 1300, V ? 50 : 60, 'อาหารพร้อมแล้ว • ลูกค้าได้กินหรือยัง?'), t: T('ถ้าคุณดูแค่', 'ดูแค่เวลา') - 0.2, d: [960, 975], m: [540, 1400], rot: -2, slam: true },
  ]);

  // =========================================================================================== 4 line: the office message, three people it touches, the unsent answer
  make('line', (V, T) => [
    P('ข้อความจากออฟฟิศ'),
    { h: card(V ? 880 : 900, '#fff', '📱 แชตจากออฟฟิศ (ลูกค้ารายหนึ่ง)', '“ศุกร์หน้าที่ออฟฟิศมีประชุม ถ้าสั่งยี่สิบชุด ร้านรับไหวไหมครับ?”', V ? 32 : 38), t: T('โทรศัพท์ร้านขึ้นข้อความ', 'ข้อความจากออฟฟิศ') - 0.2, d: [620, 470], m: [540, 540], rot: -1 },
    { h: card(V ? 880 : 520, '#E3F3EA', '📦 ในครัว', 'มีคนต้องนับกล่อง', V ? 34 : 36), t: T('นับกล่อง') - 0.3, d: [380, 720], m: [540, 740], rot: 1 },
    { h: card(V ? 880 : 520, '#E3EEFB', '🍽️ ที่ร้าน', 'มีคนรอจานอยู่', V ? 34 : 36), t: T('คนรอจาน', 'รอจานอยู่') - 0.3, d: [960, 720], m: [540, 890], rot: -1 },
    { h: card(V ? 880 : 520, '#FFF4E3', '🛗 ที่ตึก', 'มีคนต้องลงลิฟต์มารับ', V ? 34 : 36), t: T('ลงลิฟต์') - 0.3, d: [1540, 720], m: [540, 1040], rot: 1 },
    { h: card(V ? 880 : 700, '#fff', '✍️ ร่างคำตอบ · ยังไม่ได้ส่ง', '“ได้ครับ” &nbsp;✋ ค้างเหนือปุ่มส่ง', V ? 34 : 38), t: T('พิมพ์คำว่า', 'ได้ครับ') - 0.4, d: [1500, 470], m: [540, 1210], rot: 1 },
    { h: stamp(V ? 880 : 1300, V ? 56 : 70, 'ออกจากร้าน ≠ ถึงห้องประชุม'), t: T('ใครจะรู้', 'กล่องสุดท้าย') - 0.5, d: [960, 940], m: [540, 1420], rot: -2, slam: true },
  ]);

  // =========================================================================================== 5 noon: two appointments at noon; no verdict
  make('noon', (V, T) => [
    P('เที่ยงที่เจ้าของอยากอยู่สองที่'),
    { h: card(V ? 880 : 760, '#E3EEFB', '📞 นายหน้าโทรมา · “มาเห็นตอนเที่ยงสิครับ”', '🕛 นัดดูทำเล 12:00', V ? 40 : 46), t: T('นายหน้าก็โทร', 'นายหน้า') - 0.3, d: [520, 470], m: [540, 560], rot: -1 },
    { h: card(V ? 880 : 760, '#E3F3EA', '🎫 บัตรนัดรับอาหารรอบสอง', '🕧 นัดรับรอบสอง 12:15', V ? 40 : 46), t: T('บัตรนัดรับ', 'นัดรับอาหาร') - 0.3, d: [1400, 470], m: [540, 740], rot: 1 },
    { h: note('blue', V ? 880 : 760, V ? 30 : 34, '👀 อยากเห็นว่าคนออกจากตึกแล้วเลี้ยวไปทางไหน'), t: T('เลี้ยวไปทางไหน') - 0.8, d: [520, 650], m: [540, 910], rot: -1 },
    { h: note('green', V ? 880 : 760, V ? 30 : 34, '👀 อยากเห็นว่าคนที่มารับหากล่องตัวเองเจอไหม'), t: T('หากล่องตัวเอง', 'หากล่อง') - 0.8, d: [1400, 650], m: [540, 1060], rot: 1 },
    { h: card(V ? 880 : 760, '#fff', '📄 ใบเสนอค่าเช่า', 'พับใส่กระเป๋า', V ? 34 : 38), t: T('พับใบเสนอ') - 0.3, d: [520, 820], m: [540, 1200], rot: -1 },
    { h: big(V ? 110 : 140, '🚪'), t: T('เดินออกประตู', 'ออกประตู') - 0.4, d: [1400, 820], m: [920, 1322], rot: 0 },
    { h: stamp(V ? 880 : 1500, V ? 46 : 58, 'ถ้าเที่ยงนี้เขาเดินออกประตู ใครจะตอบลูกค้าแทน?'), t: T('ใครจะเป็นคนตอบ', 'ใครจะตอบ') - 0.6, d: [960, 975], m: [540, 1430], rot: -2, slam: true },
  ]);

  // =========================================================================================== 6 newbie: eye level of the new hire; two names that do not match
  make('newbie', (V, T) => {
    const gone = T('มีหลายครั้งที่คำตอบ', 'หลายครั้ง') - 0.15;
    return [
      P('มือที่เด็กใหม่กล้ายก'),
      { h: card(V ? 880 : 1100, '#fff', '👀 เด็กใหม่เห็น', '📦 ชื่อบนกล่อง ≠ 🛍️ ชื่อบนถุง', V ? 36 : 44), t: T('เด็กใหม่เห็น', 'ชื่อบนกล่อง') - 0.3, out: gone, d: [960, 470], m: [540, 560], rot: -1 },
      { h: note('blue', V ? 880 : 1100, V ? 30 : 36, '🧑‍🍳 คนที่จะยกถุง ทำงานที่นี่มานานกว่าเขา'), t: T('ทำงานที่นี่มานาน', 'มานานกว่า') - 0.5, out: gone, d: [960, 640], m: [540, 730], rot: 1 },
      { h: note('pink', V ? 880 : 760, V ? 30 : 34, 'ถ้าเขาเงียบ → ถุงก็ข้ามเส้นบนโต๊ะไป'), t: T('ถ้าเขาเงียบ', 'เงียบ') - 0.3, out: gone, d: [520, 780], m: [540, 900], rot: -1 },
      { h: note('pink', V ? 880 : 760, V ? 30 : 34, 'ถ้าเขาทักผิด → ทุกคนคงหันมามอง'), t: T('ทักผิด') - 0.4, out: gone, d: [1400, 780], m: [540, 1040], rot: 1 },
      { h: stamp(V ? 880 : 900, V ? 66 : 84, '“ขอเช็กใบนี้ครับ”'), t: T('ขอเช็ค', 'ขอเช็กใบนี้') - 0.4, d: [960, 960], m: [540, 1300], rot: -2, slam: true },
      { h: note('green', V ? 880 : 1100, V ? 32 : 38, '📣 มีหลายครั้งที่คำตอบอยู่กับคนที่เสียงเบาที่สุด'), t: gone + 0.1, d: [960, 480], m: [540, 640], rot: -1 },
      { h: note('', V ? 880 : 1100, V ? 32 : 38, '👂 สิ่งสำคัญที่เจ้าของทำได้ คือฟังให้จบ ก่อนเอื้อมมือไปรับงานคืน'), t: T('วินาทีที่เขาฟังจบ', 'ฟังจบ') - 0.5, d: [960, 700], m: [540, 860], rot: 1 },
    ];
  });

  // =========================================================================================== 7 chair: back at the first table; the title comes up at "นั่งก่อน"
  make('chair', (V, T) => [
    P('กลับมาที่โต๊ะตัวเดิม'),
    { h: big(V ? 130 : 150, '🥄 ⌚'), t: 0.15, d: [1620, 330], m: [800, 372], rot: 3 },
    { h: card(V ? 880 : 700, '#fff', '🧑 ลูกค้า (ยังอยู่)', '“อีกนานไหมครับ?”', V ? 36 : 40), t: T('อีกนานไหม', 'เสียงถามว่า') - 0.3, d: [480, 470], m: [540, 540], rot: -1 },
    { h: card(V ? 880 : 860, '#E3EEFB', '🙋 คนเสิร์ฟ · ตอบจากข้างหลัง', '“เดี๋ยวผมดูให้ครับว่าจานของพี่ถึงไหนแล้ว”', V ? 32 : 36), t: T('คนเสิร์ฟตอบ', 'เดี๋ยวผมดูให้') - 0.5, d: [1380, 470], m: [540, 700], rot: 1 },
    { h: card(V ? 880 : 1100, '#E3F3EA', '🪑 เจ้าของขยับเก้าอี้ให้คนรับเวร', '“นั่งก่อน ข้าวยังร้อนอยู่”', V ? 38 : 44), t: T('ขยับเก้าอี้') - 0.3, d: [960, 640], m: [540, 880], rot: -1 },
    { h: note('blue', V ? 880 : 700, V ? 28 : 32, 'เพิ่งเข้าร้านมา → อาจสงสัยว่าเขาวางมือได้ตั้งแต่เมื่อไร'), t: T('เพิ่งเข้าร้านมา') - 0.4, d: [500, 820], m: [540, 1060], rot: 1 },
    { h: note('green', V ? 880 : 760, V ? 28 : 32, 'อยู่กับร้านมาตั้งแต่วันแรก → จำได้ว่าเคยมีคำถามเดียวกันนี้ ที่ทำให้คนทั้งร้านหันมามองเขาคนเดียว'), t: T('ตั้งแต่วันแรก', 'อยู่กับร้านนี้') - 0.4, d: [1400, 820], m: [540, 1230], rot: -1 },
    { h: stamp(V ? 900 : 1500, V ? 46 : 62, 'ศุกร์นี้ เจ้าของได้กินข้าวตอนเที่ยงหรือยัง?', true), t: T('ข้าวยังร้อนอยู่', 'ยังร้อน') - 0.2, d: [960, 975], m: [540, 1440], rot: -2, slam: true },
  ]);

  // =========================================================================================== 8 door: the question to the viewer, then EP.1 held, then the site name
  CF.scenes.door = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'door');
      this.C = { ask: 0.3, back: T('กลับไปที่วันเสาร์แรก', 'วันเสาร์แรก'), ep: T('ตอนที่หนึ่ง', 'ตอนที่'), why: T('ทำไมอาหาร'), nm: T('เข็มทิศ') };
      host.insertAdjacentHTML('beforeend', pill('กลับไปวันเสาร์แรก') +
        note('pink', V ? 880 : 1100, V ? 40 : 50, 'ในทีมของคุณ มีคำถามไหนที่ทุกคนยังต้องหันมามองคุณคนเดียว?').replace('it"', 'it dr-q"') +
        big(V ? 130 : 150, '🍽️ 🍽️').replace('it"', 'it dr-p"') + note('', V ? 880 : 900, V ? 32 : 38, 'กลับไปที่วันเสาร์แรกด้วยกัน 📓').replace('it"', 'it dr-b"') +
        '<div class="card it dr-ep" style="width:' + (V ? 880 : 860) + 'px;padding:26px 36px 32px;background:var(--accent);border-color:var(--ink);border-width:7px;box-shadow:12px 14px 0 rgba(0,0,0,.25)">' +
        '<p style="font-weight:700;font-size:' + (V ? 38 : 34) + 'px;color:var(--main)">เริ่มที่ EP.1</p><p style="font-weight:700;font-size:' + (V ? 70 : 64) + 'px;line-height:1.05;white-space:nowrap">5 Whys ▶</p>' +
        '<p style="font-weight:700;font-size:' + (V ? 36 : 32) + 'px;line-height:1.35">ทำไมอาหารถึงช้าทุกวันเสาร์?</p></div>' +
        '<p class="t it dr-name" style="font-weight:700;font-size:' + (V ? 84 : 76) + 'px;background:var(--ink);color:#fff;padding:10px 40px 22px;border-radius:22px;box-shadow:12px 12px 0 var(--main);white-space:nowrap;transform-origin:0 50%">เข็มทิศกรอบความคิด</p>' +
        '<p class="t it mute dr-url" style="font-size:' + (V ? 32 : 30) + 'px">ppongsakorn.github.io/management-framework</p>' +
        '<p class="t it mute dr-ai" style="font-size:24px;font-weight:600">คลิปนี้ทำด้วยเครื่องมือ AI</p>');
      const g = (c) => q(host, c);
      Object.assign(this, { p: g('.pill'), q: g('.dr-q'), pl: g('.dr-p'), b: g('.dr-b'), ep: g('.dr-ep'), name: g('.dr-name'), url: g('.dr-url'), ai: g('.dr-ai') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gone = C.ep - 0.35;
      CF.pop(this.p, t, 0.1, undefined, at(L.tx, L.ty - 10), -2);
      CF.pop(this.q, t, C.ask, gone, V ? mid(540, 560) : mid(620, 480), -1);
      CF.pop(this.pl, t, C.back - 0.9, C.nm - 0.2, V ? mid(540, 850) : mid(500, 640), 0);
      CF.pop(this.b, t, C.back - 0.3, gone, V ? mid(540, 1020) : mid(620, 820), 1);
      CF.pop(this.ep, t, C.ep - 0.3, undefined, V ? mid(540, 600) : mid(1380, 420), -2);
      CF.pop(this.name, t, C.nm, undefined, V ? at(80, 1030) : at(110, 650), -2);
      CF.pop(this.url, t, C.nm + 0.4, undefined, V ? at(80, 1220) : at(110, 830));
      CF.pop(this.ai, t, C.nm + 0.8, undefined, V ? at(80, 1290) : at(110, 890));
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
