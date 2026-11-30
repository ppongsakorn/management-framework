/* EP25 Backcasting, Remake-90s version (batch E brief, six scenes, narration word for word). Starting from the time the customer must have the food and walking back:
   12:30 meeting start; the office wants everything in the room by 12:25; walking and the lift take 10 minutes, so the last box leaves the shop by 12:15 (12:25 - 10 = 12:15);
   two rounds of 10 (20 boxes), leaving 11:50 and 12:15; practice runs of the check took 4 and 5 minutes with the boxes already laid out, the team uses 5 and adds 2 for people bumping
   into each other = 7 (the 2 is an agreement, not a stopwatch result); so round two is laid out by 12:08 (12:15 - 7) and round one by 11:43 (11:50 - 7).
   12:15 is NOT the time the check starts. Only this is a rehearsal: nobody missed anything yet. Seam: EP24 (set the end, count back) -> EP25 -> EP26 (the receiver is not there at 11:50). */
(() => {
  const R = window.RIG, S = STAGE.S, INK = '#1D2430', P = STAGE.pen;
  const boxRow = (n, w) => { let h = ''; for (let i = 0; i < n; i++) h += '<g transform="translate(' + (-(n - 1) * (w || 40) + i * (w || 40) * 2) + ' 0)">' + R.box((w || 40) * 1.8, 54, i % 2 ? '#E2B57A' : '#D9A86C') + '</g>'; return h; };
  const T = (cls, x, y, txt, fs, col) => '<text class="' + cls + '" x="' + x + '" y="' + y + '" font-size="' + fs + '" font-weight="700" fill="' + (col || INK) + '" style="opacity:0">' + txt + '</text>';
  const chip = (txt, col) => R.label('', txt, 30, col || '#FFE680');

  // ---------------------------------------------------------------- 1: the owner writes the pickup at 12:30, stops, strikes it out: that is when the meeting starts; the box must be in the room before it
  STAGE.define('s1', {
    bg: 'shop',
    cues: { msg: ['ประชุมเที่ยงครึ่ง'], wr: ['งั้นนัดรับเที่ยงครึ่ง', 'นัดรับเที่ยงครึ่ง'], wait: ['เดี๋ยว'], start: ['เวลาเริ่มประชุม', 'เริ่มประชุม'], must: ['กล่องสุดท้ายต้องถึงห้องก่อน', 'ต้องถึงห้องก่อน'], not: ['ไม่ใช่เพิ่งออกจากร้าน', 'เพิ่งออกจากร้าน'] },
    actors: {
      ow: { style: S.OW, x: [[0, 1360]], flip: -1, arm0: [[0, 'l', 40, -215]], arm1: [[0, 'rest'], ['wr-0.2', 'w', 1250, 540], ['wr+0.6', 'w', 1215, 530], ['wait-0.1', 'w', 1215, 530], ['wait+0.4', 'w', 1225, 570], ['must', 'w', 1220, 560], ['must+0.9', 'w', 1190, 560], ['not', 'rest']],
        look: [[0, 0.3, 0.9], ['wr', 1, 0.6], ['wait', 0.6, 0.2], ['start', 1, -0.1], ['must', 1, 0.5]], face: [[0, 'smile'], ['wait', 'open', 2, -3], ['must', 'flat', 1, 0]], talk: [['wr', 'wait+0.6']] },
    },
    props: {
      ph: { svg: STAGE.phone('#BFE5CC'), attach: [[0, 'ow', 0, 14, -36, 8, 1.1, 1]] },
      msg: { svg: chip('ประชุม 12:30', '#BFE5CC'), track: [[0, 1300, 330, 1, 0, 1]], pop: 'msg-0.2' },
      board: { svg: '<rect x="-290" y="-150" width="580" height="300" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><text x="-260" y="-100" font-size="30" font-weight="700" fill="#7B8696">สมุดนัดรับ</text>' +
        '<path d="M-240 60 H250" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><circle cx="240" cy="60" r="20" fill="#E5402F" stroke="' + INK + '" stroke-width="5" class="rn" style="opacity:0"/>' +
        T('t1', 90, -30, 'นัดรับ 12:30', 46, INK) + '<path class="st" d="M80 -44 H296" stroke="#E5402F" stroke-width="8" stroke-linecap="round" stroke-dasharray="230 230" stroke-dashoffset="230"/>' +
        T('t2', 150, 20, '12:30 เริ่มประชุม', 34, '#E5402F') + '<path class="ar" d="M236 100 H-200" stroke="#2B7A4B" stroke-width="8" stroke-linecap="round" stroke-dasharray="450 450" stroke-dashoffset="450"/>' + T('t3', -250, 120, 'ถึงห้อง __:__', 38, '#2B7A4B'),
        track: [[0, 1000, 500, 1, 0, 1]], pop: 0.3, back: true },
      pen: { svg: P(), attach: [['wr-0.3', 'ow', 1, 0, 0, 0]] },
    },
    fx(t, s, k) { const b = s.P.board, e = (c, a, z) => { const el = k.q(b, c); if (el) el.style.opacity = k.seg(t, a, z).toFixed(2); };
      e('.t1', s.cue.wr, s.cue.wr + 0.8); k.q(b, '.st').setAttribute('stroke-dashoffset', (230 * (1 - k.seg(t, s.cue.wait, s.cue.wait + 0.4))).toFixed(0)); e('.t2', s.cue.start - 0.2, s.cue.start + 0.4); e('.rn', s.cue.start - 0.2, s.cue.start + 0.3); k.q(b, '.ar').setAttribute('stroke-dashoffset', (450 * (1 - k.seg(t, s.cue.must, s.cue.must + 0.9))).toFixed(0)); e('.t3', s.cue.must + 0.7, s.cue.must + 1.2); },
    cam: { d: [[0, 1130, 540, 1.2]], m: [[0, 1060, 532, 1.4]] },
  });

  // ---------------------------------------------------------------- 2: the office opens the room for 12:25; the walk and the lift take 10 minutes; the owner writes three separate lines: must arrive / buffer / leave the shop
  STAGE.define('s2', {
    bg: 'both',
    cues: { ask: ['ลูกค้าขอให้ครบที่ห้อง'], r25: ['เที่ยง25', '12.25'], walk: ['เผื่อเดินและขึ้นลิฟท์', 'เผื่อเดิน'], ten: ['10นาที', 'สิบนาที'], leave: ['ชุดสุดท้ายจึงต้องออกจากร้าน', 'ต้องออกจากร้าน'], r15: ['เที่ยง15', '12.15'], end: ['เริ่มจากปลายทาง'], back: ['ค่อยเดินย้อนกลับ', 'เดินย้อนกลับ'] },
    actors: {
      og: { style: S.OG, x: [[0, 3320]], flip: -1, arm1: [[0, 'rest'], ['ask-0.2', 'w', 3180, 480], ['r25', 'w', 3175, 470]], arm0: [[0, 'rest']], look: [[0, -0.6, 0.1], ['r25', -1, -0.3]], face: [[0, 'smile'], ['ask', 'open']], talk: [['ask', 'r25+0.8']] },
      ow: { style: S.OW, x: [[0, 1370]], flip: -1, arm1: [[0, 'rest'], ['ten-0.3', 'w', 1230, 580], ['ten+0.8', 'w', 1215, 560], ['r15-0.4', 'w', 1225, 600], ['r15+0.7', 'w', 1215, 540], ['end', 'rest']], arm0: [[0, 'rest']], look: [[0, -1, 0.5], ['r15', -1, 0.2]], face: [[0, 'flat'], ['r15', 'smile']] },
    },
    props: {
      door: { svg: '<rect x="-96" y="-330" width="192" height="330" rx="10" fill="#B98B5E" stroke="' + INK + '" stroke-width="7"/><rect x="-70" y="-300" width="140" height="120" rx="6" fill="#E3EEFB" stroke="' + INK + '" stroke-width="5"/><circle cx="68" cy="-120" r="10" fill="#FFC21A" stroke="' + INK + '" stroke-width="4"/>', track: [[0, 3060, 820, 1, 0, 1]], back: true },
      sign: { svg: R.label('', 'ห้องประชุม · ครบ 12:25', 34, '#BFE5CC'), track: [[0, 3060, 440, 1, -2, 1]], pop: 'r25-0.4' },
      route: { svg: '<path d="M-480 0 H480" stroke="#C7791A" stroke-width="8" stroke-dasharray="4 18" stroke-linecap="round"/>', track: [[0, 2700, 880, 1, 0, 1]], pop: 'walk-0.2', back: true },
      ten: { svg: R.label('', 'เดิน + ลิฟต์ 10 นาที', 34, '#FFE680'), track: [[0, 2700, 930, 1, 0, 1]], pop: 'ten-0.3' },
      board: { svg: '<rect x="-290" y="-150" width="580" height="300" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/>' + T('l1', -255, -70, 'ต้องถึงห้อง 12:25', 46, '#2B7A4B') + T('l2', -255, 10, 'เผื่อเดิน + ลิฟต์ 10 นาที', 40, '#C7791A') + T('l3', -255, 90, 'ออกจากร้าน ≤ 12:15', 46, '#E5402F') + '<path class="bk" d="M265 -80 V100" stroke="#1D2430" stroke-width="7" stroke-linecap="round" stroke-dasharray="190 190" stroke-dashoffset="190"/><path class="bh" d="M250 70 L265 100 L280 70" fill="none" stroke="#1D2430" stroke-width="7" stroke-linecap="round" style="opacity:0"/>', track: [[0, 1000, 500, 1, 0, 1]], pop: 'r25-0.5', back: true },
      pen: { svg: P(), attach: [['ten-0.4', 'ow', 1, 0, 0, 0]] },
    },
    fx(t, s, k) { const b = s.P.board, e = (c, a, z) => { const el = k.q(b, c); if (el) el.style.opacity = k.seg(t, a, z).toFixed(2); }; e('.l1', s.cue.r25 - 0.1, s.cue.r25 + 0.5); e('.l2', s.cue.ten - 0.3, s.cue.ten + 0.4); e('.l3', s.cue.r15 - 0.2, s.cue.r15 + 0.5); k.q(b, '.bk').setAttribute('stroke-dashoffset', (190 * (1 - k.seg(t, s.cue.back - 0.6, s.cue.back + 0.5))).toFixed(0)); e('.bh', s.cue.back + 0.3, s.cue.back + 0.6); },
    cam: { d: [[0, 3000, 540, 1.1], ['walk-0.4', 3000, 540, 1.1], ['ten+0.3', 1900, 540, 1.1], ['r15-0.8', 1150, 540, 1.2]], m: [[0, 3150, 535, 1.45], ['walk-0.4', 3150, 535, 1.45], ['ten+0.3', 2200, 535, 1.2], ['r15-0.8', 1060, 535, 1.4]] },
  });

  // ---------------------------------------------------------------- 3: 20 boxes in two rounds of 10; the checker looks at 10 boxes and picks up a stopwatch whose time nobody has measured
  STAGE.define('s3', {
    bg: 'both',
    cues: { two: ['แบ่ง2รอบ', 'แบ่งสองรอบ'], ten: ['รอบละ10', 'รอบละสิบ'], first: ['11โมง50', 'ชุดแรกออก'], second: ['รอบ2เที่ยง15', 'เที่ยง15'], check: ['ตรวจ10กล่อง', 'ตรวจสิบกล่อง'], never: ['ยังไม่เคยวัด'], practice: ['ซ้อมก่อน'], guess: ['ไม่ใส่เวลาจากการเดา', 'จากการเดา'] },
    actors: {
      wa: { style: S.WA, x: [[0, 1860]], flip: 1, arm1: [[0, 'rest'], ['check-0.4', 'w', 1990, 520], ['never-0.2', 'l', 70, -280], ['practice', 'l', 70, -280]], arm0: [[0, 'l', 40, -190], ['never', 'rest']], look: [[0, 1, 0.5], ['check', 1, 0.2], ['never', 0.5, 0.4]], face: [[0, 'flat'], ['never', 'worry', 1, 2], ['practice', 'smile']] },
      hs: { style: S.HS, x: [[0, 1650]], flip: 1, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, 1, 0.3]], face: [[0, 'flat'], ['two', 'open']], talk: [['two', 'second+1.0'], ['never-0.3', 'guess+1.2']] },
    },
    props: {
      b1: { svg: boxRow(2, 40) + '<g transform="translate(0 -54)">' + boxRow(2, 40) + '</g>', track: [[0, 2060, 604, 1, 0, 1]], pop: 'two-0.4', back: true },
      b1b: { svg: '<g transform="translate(0 -108)">' + boxRow(2, 40) + '</g>', track: [[0, 2060, 604, 1, 0, 1]], pop: 'two-0.2', back: true },
      b2: { svg: boxRow(2, 40) + '<g transform="translate(0 -54)">' + boxRow(2, 40) + '</g>', track: [[0, 2200, 604, 1, 0, 1]], pop: 'two-0.1', back: true },
      b2b: { svg: '<g transform="translate(0 -108)">' + boxRow(2, 40) + '</g>', track: [[0, 2200, 604, 1, 0, 1]], pop: 'two', back: true },
      l1: { svg: chip('รอบ 1 · ออก 11:50', '#BFE5CC'), track: [[0, 2060, 420, 0.9, -2, 1]], pop: 'first-0.3' },
      l2: { svg: chip('รอบ 2 · ออก 12:15', '#FFD9B0'), track: [[0, 2200, 360, 0.9, 2, 1]], pop: 'second-0.3' },
      ten: { svg: R.label('', '10 + 10 = 20', 40, '#FFE680'), track: [[0, 1650, 330, 1, -3, 1]], pop: 'ten-0.3' },
      cl: { svg: '<rect x="-60" y="-80" width="120" height="160" rx="10" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><rect x="-44" y="-96" width="88" height="26" rx="8" fill="#9AA6B3" stroke="' + INK + '" stroke-width="4"/><path d="M-36 -34 H36 M-36 6 H36 M-36 46 H36" stroke="' + INK + '" stroke-width="5" opacity=".4"/>', attach: [[0, 'wa', 0, 14, -22, 0, 1, 1]] },
      sw: { svg: '<circle r="44" fill="#fff" stroke="' + INK + '" stroke-width="7"/><rect x="-10" y="-62" width="20" height="14" fill="' + INK + '"/><text y="20" text-anchor="middle" font-size="58" font-weight="700" fill="#E5402F">?</text>', attach: [['never-0.2', 'wa', 1, 0, -40, 0, 1.2, 1]], pop: 'never-0.2' },
    },
    cam: { d: [[0, 1900, 540, 1.2]], m: [[0, 1980, 535, 1.45]] },
  });

  // ---------------------------------------------------------------- 4: the practice run with the boxes already laid out: 4 minutes, then 5; the head writes 5 (measured, green) + 2 (agreed buffer, orange) = 7
  STAGE.define('s4', {
    bg: 'both',
    cues: { prac: ['ซ้อมได้4กับ5นาที', 'ซ้อมได้'], four: ['4กับ', 'สี่'], five: ['5นาทีตอนของ', 'กับ5นาที'], laid: ['ตอนของวางครบแล้ว', 'ของวางครบแล้ว'], use: ['เลือกใช้5นาที', 'ทีมเลือกใช้'], plus: ['เผื่อคนมาชนอีก2', 'เผื่อคนมาชน'], total: ['รวม7นาที', 'รวม7'], agree: ['เวลาที่เผื่อเป็นข้อตกลง', 'เป็นข้อตกลง'], not: ['ไม่ใช่ผลจับเวลา', 'ผลจับเวลา'] },
    actors: {
      wa: { style: S.WA, x: [[0, 1860]], flip: 1, arm1: [[0, 'w', 1990, 520], [0.4, 'w', 1990, 520], [1.3, 'w', 2090, 515], [2.2, 'w', 2200, 520], [2.5, 'w', 1990, 520], [3.3, 'w', 2090, 515], [4.1, 'w', 2200, 520]], arm0: [[0, 'l', 40, -190]], look: [[0, 1, 0.3]], face: [[0, 'flat']] },
      hs: { style: S.HS, x: [[0, 1400]], flip: 1, arm1: [[0, 'rest'], ['use-0.3', 'w', 1560, 575], ['plus-0.2', 'w', 1570, 590], ['total-0.2', 'w', 1580, 612]], arm0: [[0, 'rest']], look: [[0, 1, 0.4], ['use', 0.9, 0.8]], face: [[0, 'flat'], ['use', 'open']], talk: [['use', 'not+1.2']] },
    },
    props: {
      row: { svg: boxRow(2, 40) + '<g transform="translate(0 -54)">' + boxRow(2, 40) + '</g><g transform="translate(0 -108)">' + boxRow(2, 40) + '</g>', track: [[0, 2130, 604, 1, 0, 1]], back: true },
      sw: { svg: '<rect x="-84" y="-60" width="168" height="110" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="6"/><text class="sv" y="26" text-anchor="middle" font-size="64" font-weight="700" fill="' + INK + '">0:00</text>', track: [[0, 2130, 380, 1, 0, 1]], pop: 'prac-0.3' },
      pad: { svg: '<rect x="-150" y="-110" width="300" height="220" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/>' + T('g', -120, -30, '5 วัดได้', 54, '#2B7A4B') + T('o', -120, 40, '+ 2 เผื่อ', 54, '#C7791A') + T('r', -120, 100, '= 7 นาที', 54, '#E5402F') + '<text x="40" y="-62" font-size="26" font-weight="700" fill="#7B8696">เผื่อ = ข้อตกลง</text>', track: [[0, 1660, 450, 1, 0, 1]], pop: 'use-0.5', back: true },
      pen: { svg: P(), attach: [['use-0.4', 'hs', 1, 0, 0, 0]] },
    },
    fx(t, s, k) { const c = s.cue, sv = k.q(s.P.sw, '.sv'), pad = s.P.pad, e = (cl, a, z) => { const el = k.q(pad, cl); if (el) el.style.opacity = k.seg(t, a, z).toFixed(2); };
      let txt = '0:00'; const run = (a0, a1, mins) => { const a = k.seg(t, a0, a1); return a < 1 ? Math.floor(a * mins) + ':' + String(Math.floor((a * mins % 1) * 60)).padStart(2, '0') : mins + ':00'; }; if (t > 0.4) txt = run(0.4, 2.2, 4); if (t > 2.5) txt = run(2.5, 4.1, 5); sv.textContent = txt;
      e('.g', c.use, c.use + 0.4); e('.o', c.plus, c.plus + 0.4); e('.r', c.total, c.total + 0.4); },
    cam: { d: [[0, 1800, 540, 1.15]], m: [[0, 2000, 535, 1.45], ['use-0.8', 1600, 535, 1.4]] },
  });

  // ---------------------------------------------------------------- 5: counting back on the chef's clipboard: round 2 laid out by 12:08, round 1 by 11:43; the chef checks the people and the laying places and signs for each round; Thursday 16:00 for the final count
  STAGE.define('s5', {
    bg: 'both',
    cues: { r2: ['รอบ2ต้องวางครบ', 'ต้องวางครบก่อนเที่ยง'], r1: ['รอบแรกก่อน11โมง43', 'รอบแรกก่อน'], check: ['เช็คทั้งคนและที่วาง', 'ทั้งคนและที่วาง'], sign: ['ลงชื่อ'], who: ['ใครจัดแต่ละรอบ', 'แต่ละรอบ'], thu: ['ยืนยันยอดก่อน', 'ก่อน4โมงเย็น'], day: ['วันพฤหัส'] },
    actors: {
      ch: { style: S.CH, x: [[0, 1560]], flip: 1, arm1: [[0, 'l', 78, -190], ['check', 'w', 1700, 560], ['sign-0.2', 'w', 1670, 600], ['sign+0.8', 'w', 1680, 600], ['who', 'l', 78, -190]], arm0: [[0, 'l', 40, -210]], look: [[0, 0.6, 0.8], ['r1', 0.6, 0.8], ['check', 1, 0.3], ['sign', 0.6, 0.8]], face: [[0, 'flat'], ['r2', 'open']], talk: [['r2', 'who+1']] },
      wa: { style: S.WA, x: [[0, 2040]], flip: -1, arm1: [[0, 'rest'], ['check-0.4', 'w', 2090, 600]], arm0: [[0, 'rest']], look: [[0, -1, 0.3]], face: [[0, 'smile']] },
      wb: { style: S.WB, x: [[0, 2250]], flip: -1, arm1: [[0, 'rest'], ['check+0.6', 'w', 2230, 600]], arm0: [[0, 'rest']], look: [[0, -1, 0.3]], face: [[0, 'smile']] },
    },
    props: {
      clip: { svg: '<rect x="-190" y="-120" width="380" height="240" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><rect x="-70" y="-138" width="140" height="30" rx="10" fill="#9AA6B3" stroke="' + INK + '" stroke-width="5"/>' + T('a', -160, -40, '12:15 − 7 = 12:08', 44, INK) + T('b', -160, 40, '11:50 − 7 = 11:43', 44, INK) + T('c', -160, 100, 'วางครบก่อนเริ่มตรวจ', 30, '#C7791A'), attach: [[0, 'ch', 0, 40, -60, 0, 1.15, 1]] },
      m1: { svg: '<rect x="-84" y="-14" width="168" height="28" rx="6" fill="#BFE5CC" stroke="' + INK + '" stroke-width="5"/><text y="-30" text-anchor="middle" font-size="26" font-weight="700" fill="' + INK + '">รอบ 1</text>', track: [[0, 2030, 822, 1, 0, 1]], pop: 'r1-0.3', back: true },
      m2: { svg: '<rect x="-84" y="-14" width="168" height="28" rx="6" fill="#FFD9B0" stroke="' + INK + '" stroke-width="5"/><text y="-30" text-anchor="middle" font-size="26" font-weight="700" fill="' + INK + '">รอบ 2</text>', track: [[0, 2230, 822, 1, 0, 1]], pop: 'r2-0.3', back: true },
      bx1: { svg: R.boxes('', 2), track: [[0, 2030, 818, 1, 0, 1]], pop: 'r1', back: true }, bx2: { svg: R.boxes('', 2), track: [[0, 2230, 818, 1, 0, 1]], pop: 'r2', back: true },
      tk1: { svg: '<path d="M-14 4 l10 12 l20 -26" fill="none" stroke="#2B7A4B" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>', track: [[0, 2030, 740, 1.3, 0, 1]], pop: 'check+0.2' },
      tk2: { svg: '<path d="M-14 4 l10 12 l20 -26" fill="none" stroke="#2B7A4B" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>', track: [[0, 2230, 740, 1.3, 0, 1]], pop: 'check+0.8' },
      sg: { svg: '<path d="M-30 6 q10 -30 20 0 t20 0 t20 0" fill="none" stroke="#245FA6" stroke-width="6" stroke-linecap="round"/>', track: [[0, 1620, 600, 1, 0, 1]], pop: 'sign+0.4' },
      cal: { svg: R.label('', 'พฤหัสฯ 16:00 ยืนยันยอด', 34, '#FFE680'), track: [[0, 1700, 330, 1, -3, 1]], pop: 'thu-0.2' },
      pen: { svg: P(), attach: [['sign-0.3', 'ch', 1, 0, 0, 0]] },
    },
    fx(t, s, k) { const c = k.q(s.P.clip, 'text.a'), b = k.q(s.P.clip, 'text.b'), d = k.q(s.P.clip, 'text.c'); if (c) { c.style.opacity = k.seg(t, s.cue.r2 - 0.3, s.cue.r2 + 0.5); b.style.opacity = k.seg(t, s.cue.r1 - 0.3, s.cue.r1 + 0.5); d.style.opacity = k.seg(t, s.cue.r2 + 0.5, s.cue.r2 + 1.3); } },
    cam: { d: [[0, 1900, 540, 1.15]], m: [[0, 1600, 535, 1.45], ['check-0.5', 2050, 535, 1.35]] },
  });

  // ---------------------------------------------------------------- 6: the notebook is closed (Backcasting on its cover); the head points to the receiver's chair, still empty at 11:50 — a rehearsal, nothing was missed yet
  STAGE.define('s6', {
    bg: 'both',
    cues: { name: ['Backcasting', 'แบ็กแคสติง'], pic: ['เริ่มจากภาพที่ลูกค้าต้องเห็น', 'ภาพที่ลูกค้าต้องเห็น'], back: ['ไล่กลับมาหางานวันนี้', 'หางานวันนี้'], but: ['แต่ถ้าถึง11โมง50', '11โมง50'], full: ['กล่องครบ'], none: ['คนรับยังไม่มา'], who: ['ใครจะทำอะไร'], nm: ['เข็มทิศ'] },
    actors: {
      hs: { style: S.HS, x: [[0, 1700]], flip: 1, arm1: [[0, 'rest'], ['name-0.3', 'l', 70, -170], ['pic', 'l', 70, -170], ['but-0.2', 'w', 1930, 700], ['but+0.8', 'w', 1950, 690]], arm0: [[0, 'l', 40, -205], ['name+1.0', 'rest']], look: [[0, 0.6, 0.8], ['but', 1, 0.5]], face: [[0, 'smile'], ['but', 'flat', 1, 0]], talk: [['name', 'who+1.2']] },
      wa: { style: S.WA, x: [[0, 2190]], flip: -1, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, -1, 0.2]], face: [[0, 'flat']] },
    },
    props: {
      nb: { svg: '<rect x="-80" y="-14" width="160" height="28" rx="6" fill="#245FA6" stroke="' + INK + '" stroke-width="5"/><text y="7" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">Backcasting</text>', attach: [['name-0.3', 'hs', 0, 0, -6, 0, 1.1, 1]], pop: 'name-0.4' },
      tbl: { svg: '<rect x="-150" y="-214" width="300" height="22" rx="8" fill="#D9AC7A" stroke="' + INK + '" stroke-width="5"/><rect x="-136" y="-192" width="14" height="192" fill="#B98B5E" stroke="' + INK + '" stroke-width="4"/><rect x="122" y="-192" width="14" height="192" fill="#B98B5E" stroke="' + INK + '" stroke-width="4"/>', track: [[0, 2060, 820, 1, 0, 1]], back: true },
      bx: { svg: boxRow(2, 40) + '<g transform="translate(0 -54)">' + boxRow(2, 40) + '</g>', track: [[0, 2060, 604, 1, 0, 1]], pop: 0.2, back: true },
      chair: { svg: R.chairMk('', 0, 1), track: [[0, 1940, 0, 1, 0, 1]], back: true },
      clock: { svg: R.clock('', 11, 50), track: [[0, 2000, 380, 1, 0, 1]], pop: 'but-0.4', back: true },
      lab: { svg: R.label('', '11:50', 38, '#FFE680'), track: [[0, 2000, 480, 1, -3, 1]], pop: 'but' },
      q: { svg: '<text text-anchor="middle" font-size="120" font-weight="700" fill="#E5402F">?</text>', track: [[0, 1940, 480, 1, 6, 1]], pop: 'none-0.2' },
      reh: { svg: R.label('', 'ซ้อมเหตุการณ์', 30, '#BFD6F2'), track: [[0, 2100, 250, 1, 2, 1]], pop: 'full' },
    },
    endCard: { head: 'Backcasting', org: 'Strategic Planning · Futures Studies', cue: 'nm', pd: STAGE.endPos.pd, pm: STAGE.endPos.pm },
    cam: { d: [[0, 1900, 540, 1.2]], m: [[0, 1950, 535, 1.5]] },
  });
})();
