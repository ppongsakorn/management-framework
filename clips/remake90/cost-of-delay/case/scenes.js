/* EP22 Cost of Delay, Remake-90s version (batch E brief, six scenes, narration word for word). One shop, one lunch service; every number is the story's own:
   6 orders waiting for someone to see the slip, 4 waiting when the booking queue collides; assumed 2 minutes saved each: 6 x 2 = 12 per meal, x 5 meals = 60;
   4 x 2 = 8, x 5 = 40 (minutes added up over several people, not one person waiting 60 minutes, not money, not a measured result).
   Seam: EP21 (two slips on the counter, the 5-meal calendar) -> choose one trial -> EP23 (the retrospective). */
(() => {
  const R = window.RIG, S = STAGE.S, INK = '#1D2430', C = STAGE.cardBox, P = STAGE.pen;
  const slipsAt = (n, col, x0, y0, dx, dy, popBase, gap) => { const o = {}; for (let i = 0; i < n; i++) o['sl' + col[0] + i] = null; return o; };
  const cardP = (a, b, x, col) => ({ svg: C(a, b, col), track: [[0, x, 560, 1, -2, 1]] });
  const dots = (n, col) => { let h = ''; for (let i = 0; i < n; i++) h += '<circle cx="' + (-100 + i * 40) + '" cy="-8" r="13" fill="' + col + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (-100 + i * 40) + ' 5 v22 M' + (-112 + i * 40) + ' 14 h24" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>'; return h; };
  const easel = (col, nPeople, mins, total, note) => '<rect x="-270" y="-180" width="540" height="360" rx="16" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><rect x="-120" y="180" width="26" height="30" fill="#B98B5E"/><rect x="94" y="180" width="26" height="30" fill="#B98B5E"/>' +
    '<g transform="translate(0 -112) scale(1.15)">' + dots(nPeople, col) + '</g>' +
    '<text y="-30" text-anchor="middle" font-size="34" font-weight="700" fill="#5A6270">ถ้ารอน้อยลงคนละ 2 นาที</text>' +
    '<text class="l1" y="50" text-anchor="middle" font-size="46" font-weight="700" fill="' + INK + '">' + mins + '</text>' +
    '<text class="l2" y="130" text-anchor="middle" font-size="46" font-weight="700" fill="' + INK + '">' + total + '</text>' +
    '<g transform="translate(0 168)"><rect x="-230" y="-26" width="460" height="46" rx="23" fill="#FFE680" stroke="' + INK + '" stroke-width="4"/><text y="8" text-anchor="middle" font-size="27" font-weight="700" fill="' + INK + '">' + note + '</text></g>';

  // ---------------------------------------------------------------- 1: two slips on the counter, both marked urgent, the pen stops over the 5-meal calendar
  STAGE.define('s1', {
    bg: 'shop',
    cues: { a: ['ย้ายบัตรพร้อมเสิร์ฟ', 'ย้ายบัตร'], b: ['ปรับช่วงนัดรับ', 'ปรับช่วง'], urgent: ['เขียนว่าด่วน', 'ด่วน'], five: ['ห้ามื้อ', '5มื้อ'], lose: ['เสียโอกาส'], q: ['เร็วขึ้นเท่าไหร่', 'เท่าไหร่'] },
    actors: {
      ow: { style: S.OW, x: [[0, 640]], flip: 1,
        arm1: [[0, 'rest'], ['a-0.4', 'w', 800, 650], ['a+0.4', 'w', 805, 615], ['urgent-0.2', 'w', 770, 590], ['urgent+0.3', 'w', 835, 585], ['urgent+0.55', 'w', 925, 590], ['urgent+0.95', 'w', 975, 585], ['five-0.3', 'w', 1000, 560], ['five+0.2', 'w', 1060, 470], ['q', 'w', 1065, 465]],
        arm0: [[0, 'rest']], look: [[0, 0.9, 0.7], ['five-0.2', 1, 0.7], ['five+0.3', 1, -0.2]], face: [[0, 'smile'], ['lose', 'flat', 2, -3]] },
      hs: { style: S.HS, x: [[0, 1450]], flip: -1, arm0: [[0, 'rest']], arm1: [[0, 'rest']], look: [[0, -0.6, 0.2], ['five', -1, 0.4]], face: [[0, 'smile'], ['q', 'open']], talk: [['q-0.2', 'q+2.4']] },
    },
    props: {
      cardA: Object.assign(cardP('ย้ายบัตร', 'พร้อมเสิร์ฟ', 800, '#E3F3EA'), { pop: 'a-0.3' }),
      cardB: Object.assign(cardP('ปรับ', 'ช่วงนัดรับ', 950, '#E3EEFB'), { pop: 'b-0.3' }),
      c1: { svg: R.circle('', 96, '#E5402F'), track: [[0, 800, 560, 1, 0, 1]], pop: 'urgent' },
      c2: { svg: R.circle('', 96, '#E5402F'), track: [[0, 950, 560, 1, 0, 1]], pop: 'urgent+0.5' },
      cal: { svg: R.calendar('cal', 5), track: [[0, 1230, 520, 0.8, 0, 1]], pop: 'five-0.5' },
      pen: { svg: P(), attach: [[0, 'ow', 1, 0, 0, 0]] },
    },
    fx(t, s, k) { for (let i = 0; i < 5; i++) { const r = k.q(s.host, '.cal-c' + i); if (r) r.setAttribute('fill', t > s.cue.five + i * 0.3 ? '#FFE680' : '#fff'); } },
    cam: { d: [[0, 1010, 540, 1.1], ['five-0.5', 1010, 540, 1.1], ['five+0.4', 1130, 520, 1.3]], m: [[0, 800, 532, 1.3], ['five-0.7', 800, 532, 1.3], ['five+0.2', 1130, 532, 1.3]] },
  });

  // ---------------------------------------------------------------- 2: sort the extra two meals into one tray per kind of wait (6 green, 4 orange), one order per slip
  const g = [], o = [];
  for (let i = 0; i < 6; i++) g.push(i); for (let i = 0; i < 4; i++) o.push(i);
  const s2cuesPlaceholder = {};
  (() => {
    const props = {
      trayG: { svg: '<rect x="-80" y="-18" width="160" height="36" rx="10" fill="#CFE6D6" stroke="' + INK + '" stroke-width="5"/><text y="-130" text-anchor="middle" font-size="62" font-weight="700" fill="#2B7A4B">6</text><text y="-80" text-anchor="middle" font-size="26" font-weight="700" fill="#5A6270">รอคนเห็นบัตร</text>', track: [[0, 700, 646, 1, 0, 1]], pop: 'six-0.6', back: false },
      trayO: { svg: '<rect x="-80" y="-18" width="160" height="36" rx="10" fill="#FFD9B0" stroke="' + INK + '" stroke-width="5"/><text y="-130" text-anchor="middle" font-size="62" font-weight="700" fill="#C7791A">4</text><text y="-80" text-anchor="middle" font-size="26" font-weight="700" fill="#5A6270">รอตอนคิวจองชน</text>', track: [[0, 1100, 646, 1, 0, 1]], pop: 'four-0.6' },
      heap: { svg: '<g transform="translate(-26 0) rotate(-9)">' + R.slip('', '#BFE5CC', 54, 78) + '</g><g transform="translate(18 -4) rotate(12)">' + R.slip('', '#FFD9B0', 54, 78) + '</g><g transform="translate(-6 -10) rotate(2)">' + R.slip('', '#BFE5CC', 54, 78) + '</g>', track: [[0, 900, 600, 1, 0, 1]], pop: 0.2 },
      mover: { svg: R.slip('', '#BFE5CC', 54, 78), attach: [] },
    };
    const arm = [[0, 'rest']], carry = [], flips = [[0, 1]];
    const t0g = ['six-0.1', 'six+0.3', 'six+0.7', 'six+1.1', 'six+1.5', 'six+1.9'], t0o = ['four-0.1', 'four+0.3', 'four+0.7', 'four+1.1'];
    const addCarry = (ts, trayX, flip, col, i, k) => {
      flips.push([ts, flip]);
      arm.push([ts, 'w', 900 + (flip > 0 ? 30 : -30), 612], [ts + '+0.2', 'w', 900 + (flip > 0 ? 40 : -40), 606], [ts + '+0.4', 'w', trayX, 622], [ts + '+0.55', 'w', trayX + (flip > 0 ? -10 : 10), 625]);
      carry.push([ts + '+0.1', 'hs', 1, 0, -26, 0, 1, 1], [ts + '+0.5', null]);
      const id = 'sl' + col + i; props[id] = { svg: R.slip('', col === 'g' ? '#BFE5CC' : '#FFD9B0', 54, 78), track: [[0, trayX + (i % 3 - 1) * 12, 618 - i * 7, 1, (i % 2 ? 4 : -4), 1]], pop: ts + '+0.5' };
    };
    for (let i = 0; i < 6; i++) addCarry(t0g[i], 700, -1, 'g', i);
    for (let i = 0; i < 4; i++) addCarry(t0o[i], 1100, 1, 'o', i);
    // timing strings like 'six-0.1+0.2' are not supported: flatten them into one offset at definition time
    const fix = (s) => { const m = /^([A-Za-z]+)([+-][0-9.]+)((?:[+-][0-9.]+)?)$/.exec(s); return m ? m[1] + (parseFloat(m[2]) + (m[3] ? parseFloat(m[3]) : 0)).toFixed(2).replace(/^(?=[0-9])/, '+') : s; };
    const fixList = (l) => l.map((e) => [fix(e[0])].concat(e.slice(1)));
    const fixProp = (p) => { if (p.pop !== undefined && typeof p.pop === 'string') p.pop = fix(p.pop); return p; };
    for (const k of Object.keys(props)) fixProp(props[k]);
    props.mover.attach = fixList(carry);
    STAGE.define('s2', {
      bg: 'shop',
      cues: { two: ['สองมื้อ', 'สองมือ'], six: ['6ออเดอร์', 'หกออร์เดอร์', 'หกออเดอร์'], four: ['4ออเดอร์', 'สี่ออร์เดอร์'], each: ['คนละออเดอร์', 'คนละออร์เดอร์'], dup: ['ไม่คิดเวลาของคนเดียวซ้ำ', 'คนเดียวซ้ำ'] },
      actors: {
        hs: { style: S.HS, x: [[0, 900]], flip: fixList(flips), arm1: fixList(arm), arm0: [[0, 'rest']], look: [[0, 0, 0.8]], face: [[0, 'flat']], talk: [['two', 'dup+1.2']] },
        ow: { style: S.OW, x: [[0, 1260]], flip: -1, arm0: [[0, 'rest']], arm1: [[0, 'rest']], look: [[0, -1, 0.3]], face: [[0, 'smile'], ['dup', 'flat', 1, 3]] },
      },
      props,
      cam: { d: [[0, 920, 540, 1.3]], m: [[0, 900, 549, 1.5]] },
    });
  })();

  // ---------------------------------------------------------------- 3: green board: 6 people x 2 minutes = 12 a meal, x 5 meals = 60, marked as expected (no celebration)
  STAGE.define('s3', {
    bg: 'shop',
    cues: { if6: ['หกคนรอน้อยลง', 'ถ้าย้ายบัตร'], twelve: ['สิบสองนาที', '12นาที'], five: ['ห้ามื้อ', '5มื้อ'], sixty: ['หกสิบนาที', '60นาที'], exp: ['คาดไว้'] },
    actors: {
      hs: { style: S.HS, x: [[0, 800]], flip: 1,
        arm1: [[0, 'rest'], ['if6-0.3', 'w', 880, 520], ['twelve-0.3', 'w', 905, 505], ['twelve+0.5', 'w', 925, 500], ['sixty-0.5', 'w', 905, 590], ['sixty+0.4', 'w', 930, 585], ['exp', 'w', 940, 560]], arm0: [[0, 'rest']], look: [[0, 0.9, -0.3]], face: [[0, 'flat'], ['if6', 'open']], talk: [['if6-0.2', 'exp+1.5']] },
      ow: { style: S.OW, x: [[0, 1500]], flip: -1, arm0: [[0, 'rest']], arm1: [[0, 'l', 40, -270], ['exp+0.5', 'rest']], look: [[0, -1, -0.2]], face: [[0, 'flat', 1, 2]] },
      wa: { style: S.WA, x: [[0, 1720]], flip: -1, arm0: [[0, 'rest']], arm1: [[0, 'rest']], look: [[0, -1, -0.1]], face: [[0, 'flat']] },
    },
    props: {
      board: { svg: easel('#2B7A4B', 6, '6 × 2 = 12 นาที/มื้อ', '12 × 5 = 60 นาที', 'ทั้งหมดนี้ยังคาดไว้'), track: [[0, 1120, 460, 1, 0, 1]], pop: 'if6-0.4', back: true },
      pen: { svg: P(), attach: [['if6-0.5', 'hs', 1, 0, 0, 0]] },
      stamp: { svg: '<rect x="-96" y="-36" width="192" height="72" rx="14" fill="none" stroke="#E5402F" stroke-width="9"/><text y="18" text-anchor="middle" font-size="50" font-weight="700" fill="#E5402F">คาดไว้</text>', track: [[0, 1290, 330, 1, 10, 1]], pop: 'exp-0.1' },
    },
    fx(t, s, k) { const b = s.P.board; const l1 = k.q(b, '.l1'), l2 = k.q(b, '.l2'); l1.style.opacity = k.seg(t, s.cue.twelve - 0.4, s.cue.twelve - 0.1); l2.style.opacity = k.seg(t, s.cue.sixty - 0.5, s.cue.sixty - 0.1); },
    cam: { d: [[0, 1120, 540, 1.2]], m: [[0, 1060, 532, 1.3]] },
  });

  // ---------------------------------------------------------------- 4: orange board for the other option: 4 x 2 = 8, x 5 = 40; the green one stays beside it, faded; no adding of the two
  STAGE.define('s4', {
    bg: 'shop',
    cues: { other: ['อีกทาง'], four: ['สี่คนรอ', '4คนรอ'], eight: ['แปดนาที', '8นาที'], forty: ['สี่สิบนาที', '40นาที'], base: ['สมมุติฐาน', 'สมมติฐาน'], near: ['ใกล้เคียง'] },
    actors: {
      hs: { style: S.HS, x: [[0, 930]], flip: 1, arm1: [[0, 'rest'], ['four-0.3', 'w', 1085, 540], ['eight', 'w', 1100, 505], ['forty-0.6', 'w', 1095, 600], ['forty+0.3', 'w', 1110, 595]], arm0: [[0, 'rest']], look: [[0, 0.9, -0.3]], face: [[0, 'flat'], ['other', 'open']], talk: [['other', 'near+1.2']] },
      ow: { style: S.OW, x: [[0, 1720]], flip: -1, arm0: [[0, 'rest']], arm1: [[0, 'rest']], look: [[0, -1, -0.2]], face: [[0, 'flat', 0, 3]] },
    },
    props: {
      old: { svg: '<g opacity=".4">' + easel('#2B7A4B', 6, '6 × 2 = 12 นาที/มื้อ', '12 × 5 = 60 นาที', 'ทั้งหมดนี้ยังคาดไว้') + '</g>', track: [[0, 560, 480, 0.78, 0, 1]], back: true },
      board: { svg: easel('#C7791A', 4, '4 × 2 = 8 นาที/มื้อ', '8 × 5 = 40 นาที', 'คิวถัดไป ≈ สองมื้อที่เก็บ'), track: [[0, 1290, 460, 1, 0, 1]], pop: 'four-0.5', back: true },
      pen: { svg: P(), attach: [['four-0.6', 'hs', 1, 0, 0, 0]] },
    },
    fx(t, s, k) { const b = s.P.board; k.q(b, '.l1').style.opacity = k.seg(t, s.cue.eight - 0.4, s.cue.eight - 0.1); k.q(b, '.l2').style.opacity = k.seg(t, s.cue.forty - 0.5, s.cue.forty - 0.1); },
    cam: { d: [[0, 1060, 540, 1.1]], m: [[0, 1150, 532, 1.3], ['eight-0.5', 1150, 532, 1.3]] },
  });

  // ---------------------------------------------------------------- 5: moving the slip rail can happen before opening; changing bookings needs a phone call; the rail goes first
  STAGE.define('s5', {
    bg: 'shop',
    cues: { cost: ['ต้นทุนของการเลื่อนงาน', 'ต้นทุน'], when: ['เริ่มได้เมื่อไหร่', 'เริ่มได้'], move: ['ย้ายบัตรทำได้ก่อนเปิด', 'ก่อนเปิด'], talk: ['เปลี่ยนนัดต้องคุยกับลูกค้า', 'คุยกับลูกค้า'], first: ['ร้านจึงลองย้ายบัตรก่อน', 'ลองย้ายบัตร'], measure: ['วัดผลจริง', 'วัดผล'] },
    actors: {
      hs: { style: S.HS, x: [[0, 520], ['when', 520], ['move-0.3', 800], ['move+1.2', 990]], flip: 1,
        arm1: [[0, 'rest'], ['when', 'w', 560, 560], ['move', 'w', 860, 520], ['move+1.0', 'w', 1040, 470], ['move+1.5', 'w', 1045, 470], ['talk', 'rest']], arm0: [[0, 'rest'], ['when', 'w', 560, 560], ['move+1.0', 'w', 1040, 470]], look: [[0, 1, 0], ['move+1', 1, -0.5]], face: [[0, 'flat'], ['cost', 'open']], talk: [['cost', 'measure+1']] },
      ow: { style: S.OW, x: [[0, 1330]], flip: -1,
        arm0: [[0, 'rest'], ['talk-0.3', 'l', 52, -300]], arm1: [[0, 'rest'], ['first-0.3', 'w', 1240, 615], ['first+0.4', 'w', 1215, 600]], look: [[0, -1, 0.3], ['talk', 0.3, -0.2]], face: [[0, 'flat'], ['talk', 'smile']] },
    },
    props: {
      railOld: { svg: R.rail('', 3, ['#BFE5CC', '#BFE5CC', '#FFD9B0']), track: [[0, 190, 300, 1, 0, 1], ['move-0.2', 190, 300, 1, 0, 1], ['move+0.1', 190, 300, 1, 0, 0]], back: true },
      railNew: { svg: R.rail('', 3, ['#BFE5CC', '#BFE5CC', '#FFD9B0']), track: [[0, 190, 300, 1, 0, 0], ['move-0.2', 190, 300, 1, 0, 0], ['move+0.1', 860, 520, 1, 0, 1], ['move+1.0', 1040, 470, 1, 0, 1]] },
      cardA: { svg: C('ย้ายบัตร', 'ก่อนเปิด', '#E3F3EA'), track: [[0, 1230, 560, 1, -2, 1], ['first', 1230, 560, 1, -2, 1], ['first+0.5', 1210, 560, 1.12, 0, 1]], pop: 0.2 },
      cardB: { svg: C('ปรับนัด', 'ต้องโทรคุย', '#E3EEFB'), track: [[0, 1390, 560, 1, 2, 1], ['first', 1390, 560, 1, 2, 1], ['first+0.5', 1400, 570, 0.92, 3, 1]], pop: 0.4 },
      first: { svg: R.label('', 'ลองก่อน', 30, '#BFE5CC'), track: [[0, 1210, 450, 1, -3, 1]], pop: 'first+0.3' },
      measure: { svg: R.clock('', 12, 0), track: [[0, 1360, 360, 0.8, 0, 1]], pop: 'measure-0.2' },
      ph: { svg: STAGE.phone('#fff'), attach: [['talk-0.2', 'ow', 0, 8, -26, 12, 0.95, 1], ['first-0.2', null]] },
      ring: { svg: R.ringw(''), attach: [['talk', 'ow', 0, -6, -12, 0, 1, 1], ['first-0.2', null]] },
    },
    cam: { d: [[0, 780, 520, 1.1], ['move-0.4', 780, 520, 1.1], ['move+0.8', 1050, 520, 1.15]], m: [[0, 700, 549, 1.4], ['move-0.4', 700, 549, 1.4], ['move+0.9', 1130, 540, 1.3]] },
  });

  // ---------------------------------------------------------------- 6: the first slip goes into the new rail; both waiters turn and see it at the same moment; nobody takes it yet
  STAGE.define('s6', {
    bg: 'shop',
    cues: { note: ['ทีมจดทั้งอาหารพร้อมกี่โมง', 'ทีมจด'], first: ['บัตรใบแรกเข้ารางใหม่', 'ใบแรก'], turn: ['สองคนหันมาเห็นพร้อมกัน', 'หันมาเห็น'], seen: ['เห็นแล้ว'], taken: ['มีคนรับไป', 'จะมีคนรับ'], nm: ['เข็มทิศ'] },
    actors: {
      hs: { style: S.HS, x: [[0, 720]], flip: 1, arm1: [[0, 'rest'], ['note-0.3', 'w', 840, 600], ['note+1.2', 'w', 850, 598], ['first', 'rest']], arm0: [[0, 'rest']], look: [[0, 0.9, 0.8], ['first', 1, -0.1]], face: [[0, 'flat'], ['note', 'open']], talk: [['note', 'first+2.2']] },
      ch: { style: S.CH, x: [[0, 330], ['first-2.4', 330], ['first-0.1', 940]], flip: 1, arm1: [[0, 'rest'], ['first-2.2', 'l', 60, -170], ['first', 'w', 1040, 480], ['first+0.5', 'w', 1040, 478], ['first+1.2', 'rest']], arm0: [[0, 'rest']], look: [[0, 1, 0.3], ['first', 1, -0.4]], face: [[0, 'smile'], ['first+1', 'flat']] },
      wa: { style: S.WA, x: [[0, 1270]], flip: -1, arm0: [[0, 'rest']], arm1: [[0, 'rest']], look: [[0, 0.4, 0.5], ['turn', -0.9, -0.3]], face: [[0, 'flat'], ['seen', 'worry', 1, 0]] },
      wb: { style: S.WB, x: [[0, 1410]], flip: -1, arm0: [[0, 'rest']], arm1: [[0, 'rest']], look: [[0, 0.3, 0.5], ['turn', -1, -0.3]], face: [[0, 'flat'], ['seen', 'worry', 1, 0]] },
    },
    props: {
      sheet: { svg: '<rect x="-125" y="-80" width="250" height="160" rx="10" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><text x="-100" y="-22" font-size="30" font-weight="700" fill="' + INK + '">อาหารพร้อม</text><rect x="52" y="-50" width="64" height="34" rx="6" fill="#fff" stroke="#B9AFA2" stroke-width="4" stroke-dasharray="8 6"/><text x="-100" y="48" font-size="30" font-weight="700" fill="' + INK + '">ถึงมือ</text><rect x="52" y="20" width="64" height="34" rx="6" fill="#fff" stroke="#B9AFA2" stroke-width="4" stroke-dasharray="8 6"/>', track: [[0, 880, 560, 0.9, 0, 1]], pop: 0.2, back: true },
      pen: { svg: P(), attach: [['note-0.2', 'hs', 1, 0, 0, 0], ['first', null]] },
      rail: { svg: R.rail('', 3, ['#fff', '#fff', '#fff']), track: [[0, 1040, 470, 1, 0, 1]], pop: 0.3, back: true },
      slip: { svg: R.slip('', '#BFE5CC', 56, 84), attach: [['first-0.5', 'ch', 1, 10, -10, 0, 1, 1], ['first+0.5', null]] },
      slipIn: { svg: R.slip('', '#BFE5CC', 56, 84), track: [[0, 1040, 505, 1, 0, 1]], pop: 'first+0.5', back: true },
      plate: { svg: R.plate('', true), track: [[0, 1095, 625, 1, 0, 1]], pop: 'first-1.5', back: true },
      hot: { svg: R.plate('', true), track: [[0, 330, 628, 1, 0, 1]], back: true },
    },
    endCard: { head: 'Cost of Delay', org: 'Lean Product Development · Don Reinertsen', cue: 'nm', pd: STAGE.endPos.pd, pm: STAGE.endPos.pm },
    cam: { d: [[0, 900, 540, 1.1], ['first-0.8', 900, 540, 1.1], ['first+0.5', 1080, 520, 1.25]], m: [[0, 640, 549, 1.4], ['first-1.0', 640, 549, 1.4], ['first+0.2', 1050, 549, 1.3]] },
  });
})();
