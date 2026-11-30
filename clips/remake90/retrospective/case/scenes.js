/* EP23 Retrospective, Remake-90s version (batch E brief, six scenes, narration word for word). Continues EP22: the slip rail is in its new place, both waiters see a slip at the
   same time and nobody takes it. After the lunch the team sits level at one table, writes first and talks later (three columns: better / stuck / wondering), the owner writes too
   and does not speak first. One small question is chosen to try in a single lunch: the person who serves flips the slip by hand. No result of the flip or of the rail move is claimed.
   Seam: EP22 (trial rail) -> retrospective -> EP24 (the office asks for 20 sets for next Friday). */
(() => {
  const R = window.RIG, S = STAGE.S, INK = '#1D2430', P = STAGE.pen;
  const CU = { shirt: '#7B8696', lanyard: true, hair: 'long', hairColor: '#2A2A33', skin: '#F3CFAE' };
  const tableFront = (w) => '<rect x="' + -w / 2 + '" y="-214" width="' + w + '" height="214" fill="#D9AC7A" stroke="' + INK + '" stroke-width="6"/><rect x="' + (-w / 2 - 10) + '" y="-226" width="' + (w + 20) + '" height="24" rx="8" fill="#E6BC8C" stroke="' + INK + '" stroke-width="6"/>';
  const note = (col, w) => '<rect x="' + -(w || 70) / 2 + '" y="' + -(w || 70) / 2 + '" width="' + (w || 70) + '" height="' + (w || 70) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="4"/><path d="M' + -(w || 70) * 0.3 + ' ' + -(w || 70) * 0.12 + ' H' + (w || 70) * 0.3 + ' M' + -(w || 70) * 0.3 + ' ' + (w || 70) * 0.14 + ' H' + (w || 70) * 0.08 + '" stroke="' + INK + '" stroke-width="5" opacity=".5" stroke-linecap="round"/>';
  const thought = (inner) => '<g><ellipse rx="64" ry="48" fill="#fff" stroke="' + INK + '" stroke-width="5"/><circle cx="-34" cy="62" r="9" fill="#fff" stroke="' + INK + '" stroke-width="4"/><circle cx="-52" cy="82" r="5" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + inner + '</g>';
  const tick = '<g transform="scale(.7)"><rect x="-28" y="-40" width="56" height="80" rx="6" fill="#BFE5CC" stroke="' + INK + '" stroke-width="5"/><path d="M-14 4 l12 14 l24 -30" fill="none" stroke="#2B7A4B" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>';
  const RAILP = (cols) => ({ svg: R.rail('', 3, cols || ['#fff', '#BFE5CC', '#fff']), track: [[0, 1040, 470, 1, 0, 1]], back: true });

  // ---------------------------------------------------------------- 1: both waiters walk past the new rail, each sees the slip; the plate stays; the chef takes the slip down and asks
  STAGE.define('s1', {
    bg: 'shop',
    cues: { fast: ['บัตรไปเร็วขึ้น'], chef: ['หัวหน้าครัวบอกว่า'], all: ['ทุกคนเห็น'], look: ['มองหน้ากัน'], both: ['เห็นทั้งคู่'], who: ['ใครรับไป'] },
    actors: {
      ch: { style: S.CH, x: [[0, 1180]], flip: -1, arm1: [[0, 'rest'], ['chef-0.2', 'w', 1060, 540], ['both-0.8', 'w', 1045, 530], ['both-0.3', 'w', 1042, 505], ['who-0.6', 'l', 70, -300]], arm0: [[0, 'rest']], look: [[0, 1, -0.3]], face: [[0, 'flat'], ['fast', 'open']], talk: [['fast', 'who+1.2']] },
      wa: { style: S.WA, x: [[0, 520], ['fast', 600], ['chef', 760], ['look-0.4', 890], ['look+0.6', 905], ['who', 910]], flip: 1, y: [[0, 846]], s: 1.04, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, 0.9, 0.2], ['all', 1, -0.5], ['look', 0.5, 0], ['both', 1, -0.4]], face: [[0, 'flat'], ['look', 'worry', 1, 2]] },
      wb: { style: S.WB, x: [[0, 1560], ['fast', 1500], ['chef', 1440], ['look-0.4', 1370], ['look+0.6', 1355], ['who', 1350]], flip: -1, y: [[0, 800]], s: 0.97, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, -0.9, 0.2], ['all', -1, -0.5], ['look', -0.5, 0], ['both', -1, -0.4]], face: [[0, 'flat'], ['look', 'worry', 1, -2]] },
    },
    props: {
      rail: RAILP(), hot: { svg: R.slip('', '#BFE5CC', 56, 84), track: [[0, 1040, 522, 1, 0, 1], ['both-0.2', 1040, 522, 1, 0, 1], ['both+0.2', 1040, 522, 1, 0, 0]], back: true },
      held: { svg: R.slip('', '#BFE5CC', 56, 84), attach: [['both+0.1', 'ch', 1, 10, -16, 6, 1.1, 1]] },
      plate: { svg: R.plate('', true), track: [[0, 1020, 625, 1, 0, 1]] },
      pass: { svg: R.plate('', 'b'), track: [[0, 330, 628, 1, 0, 1]], back: true },
    },
    cam: { d: [[0, 1000, 540, 1.12]], m: [[0, 1040, 540, 1.3]] },
  });

  // ---------------------------------------------------------------- 2: after closing, everyone sits level at one table and writes first (better / stuck / wondering); the owner writes too, nobody talks
  const col = ['#BFE5CC', '#F7C6BD', '#BFD6F2'];
  const writeArm = (x, flip) => [[0, 'rest'], ['sit', 'w', x + flip * 70, 640], ['sit+0.8', 'w', x + flip * 90, 628], ['sit+1.4', 'w', x + flip * 70, 640], ['good', 'w', x + flip * 95, 624], ['good+0.5', 'w', x + flip * 70, 640], ['stuck', 'w', x + flip * 95, 626], ['stuck+0.5', 'w', x + flip * 70, 640], ['wonder', 'w', x + flip * 95, 624], ['wonder+0.5', 'w', x + flip * 70, 640]];
  STAGE.define('s2', {
    bg: 'shop',
    cues: { sit: ['หลังมือ', 'หลังมื้อ', 'ทีมมานั่ง'], good: ['อะไรดีขึ้น', 'ดีขึ้น'], stuck: ['อะไรยังติด', 'ยังติด'], wonder: ['สงสัยอะไร'], write: ['ทุกคนเขียนก่อนคุย', 'เขียนก่อน'], owner: ['เจ้าของเขียนด้วย'], first: ['ถ้าพูดคนแรก', 'พูดคนแรก'], own: ['เสียงตัวเอง'] },
    actors: {
      ow: { style: S.OW, x: [[0, 1600]], flip: 1, s: 0.9, arm1: writeArm(1600, 1), arm0: [[0, 'rest']], look: [[0, 0.3, 0.9]], face: [[0, 'smile'], ['first', 'flat', 0, 3]] },
      hs: { style: S.HS, x: [[0, 1470]], flip: 1, s: 0.9, arm1: writeArm(1470, 1), arm0: [[0, 'rest']], look: [[0, 0.5, 0.9]], face: [[0, 'flat']] },
      ch: { style: S.CH, x: [[0, 1350]], flip: 1, s: 0.9, arm1: writeArm(1350, 1), arm0: [[0, 'rest']], look: [[0, 0.5, 0.9]], face: [[0, 'flat']] },
      wa: { style: S.WA, x: [[0, 1730]], flip: -1, s: 0.9, arm1: writeArm(1730, -1), arm0: [[0, 'rest']], look: [[0, -0.5, 0.9]], face: [[0, 'flat']] },
      wb: { style: S.WB, x: [[0, 1860]], flip: -1, s: 0.9, arm1: writeArm(1860, -1), arm0: [[0, 'rest']], look: [[0, -0.5, 0.9]], face: [[0, 'flat']] },
    },
    props: {
      board: { svg: (V) => '<g transform="scale(' + (V ? 0.86 : 1) + ')">' + '<rect x="-290" y="-150" width="580" height="300" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><path d="M-96 -150 V150 M96 -150 V150" stroke="' + INK + '" stroke-width="3" opacity=".3"/>' +
        '<g transform="translate(-193 -112)"><rect x="-80" y="-24" width="160" height="44" rx="22" fill="' + col[0] + '" stroke="' + INK + '" stroke-width="4"/><text y="8" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">ดีขึ้น</text></g>' +
        '<g transform="translate(0 -112)"><rect x="-80" y="-24" width="160" height="44" rx="22" fill="' + col[1] + '" stroke="' + INK + '" stroke-width="4"/><text y="8" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">ยังติด</text></g>' +
        '<g transform="translate(193 -112)"><rect x="-80" y="-24" width="160" height="44" rx="22" fill="' + col[2] + '" stroke="' + INK + '" stroke-width="4"/><text y="8" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">สงสัย</text></g>' + '</g>', track: [[0, 1600, 400, 1, 0, 1]], pop: 'sit-0.3', back: true },
      n0: { svg: note(col[0]), track: [[0, 1410, 440, 1, -4, 1]], pop: 'good+0.3', back: true }, n1: { svg: note(col[0]), track: [[0, 1460, 520, 1, 3, 1]], pop: 'good+0.8', back: true },
      n2: { svg: note(col[1]), track: [[0, 1600, 450, 1, 2, 1]], pop: 'stuck+0.3', back: true }, n3: { svg: note(col[1]), track: [[0, 1640, 530, 1, -3, 1]], pop: 'stuck+0.8', back: true },
      n4: { svg: note(col[2]), track: [[0, 1790, 440, 1, -2, 1]], pop: 'wonder+0.3', back: true }, n5: { svg: note(col[2]), track: [[0, 1840, 520, 1, 4, 1]], pop: 'owner', back: true },
      table: { svg: tableFront(840), track: [[0, 1610, 820, 1, 0, 1]] },
      pen: { svg: P(), attach: [[0, 'ow', 1, 0, 0, 0]] }, pen2: { svg: P(), attach: [[0, 'hs', 1, 0, 0, 0]] }, pen3: { svg: P(), attach: [[0, 'ch', 1, 0, 0, 0]] }, pen4: { svg: P(), attach: [[0, 'wa', 1, 0, 0, 0]] }, pen5: { svg: P(), attach: [[0, 'wb', 1, 0, 0, 0]] },
    },
    cam: { d: [[0, 1560, 520, 1.3]], m: [[0, 1600, 530, 1.9]] },
  });

  // ---------------------------------------------------------------- 3: the same moment from two sides: A sees B pass the rail and goes to help a customer; B, carrying the booking boxes, sees A and thinks it is covered
  STAGE.define('s3', {
    bg: 'shop',
    cues: { a: ['คนหนึ่งนึกว่าเพื่อนรับแล้ว', 'นึกว่าเพื่อนรับแล้ว'], pass: ['เดินผ่านราง', 'ผ่านราง'], b: ['อีกคนกำลังส่งของจอง', 'ส่งของจอง'], bt: ['คิดว่าเพื่อนดูอยู่', 'เพื่อนดูอยู่'], both: ['ทั้งคู่เห็นจริง', 'เห็นจริง'], who: ['ใบนี้เป็นงานของใคร', 'งานของใคร'] },
    actors: {
      wb: { style: S.WB, x: [[0, 1280], ['pass-1.0', 1280], ['pass+0.6', 1060], ['b-0.2', 1060], ['b+1.8', 1370]], flip: [[0, -1], ['b+0.4', 1]], y: [[0, 796]], s: 0.96, arm1: [[0, 'rest'], ['pass+0.4', 'l', 92, -118]], arm0: [[0, 'rest'], ['pass+0.4', 'l', 40, -150]], look: [[0, -0.9, -0.2], ['pass', -0.6, 0], ['bt', 0.5, -0.3], ['both-0.5', -1, -0.4]], face: [[0, 'flat'], ['bt', 'smile'], ['both', 'worry', 1, 0]] },
      wa: { style: S.WA, x: [[0, 860], ['pass+0.5', 860], ['pass+1.6', 1320], ['both-0.6', 1720]], flip: 1, y: [[0, 846]], s: 1.04, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, 0.8, -0.3], ['pass', 1, -0.1], ['both-0.5', -1, -0.4]], face: [[0, 'flat'], ['a', 'smile'], ['both', 'worry', 1, 0]] },
      cu: { style: CU, x: [[0, 1840]], flip: -1, s: 0.9, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, -0.3, 0.6], ['a+1.0', -1, 0.1]], face: [[0, 'flat'], ['both', 'worry', 1, 0]] },
    },
    props: {
      rail: RAILP(['#fff', '#BFE5CC', '#fff']),
      plate: { svg: R.plate('', true), track: [[0, 1230, 625, 1, 0, 1]] },
      tableF: { svg: tableFront(380), track: [[0, 1850, 820, 1, 0, 1]] },
      cplate: { svg: R.plate('', false), track: [[0, 1850, 600, 0.9, 0, 1]] },
      boxes: { svg: R.boxes('', 2), attach: [['pass+0.4', 'wb', 1, 2, 14, 0, 1, 1]] },
      thA: { svg: thought(tick), attach: [['a', 'wa', 0, 60, -190, 0, 1, 1], ['a+2.2', null]], pop: 'a' },
      thB: { svg: thought(tick), attach: [['bt', 'wb', 0, 60, -190, 0, 1, 1], ['bt+2.0', null]], pop: 'bt' },
      q: { svg: '<text text-anchor="middle" font-size="110" font-weight="700" fill="#E5402F">?</text>', track: [[0, 1040, 400, 1, 6, 1]], pop: 'who-0.2', back: false },
    },
    cam: { d: [[0, 1200, 540, 1.15]], m: [[0, 1120, 535, 1.35], ['b', 1400, 535, 1.35]] },
  });

  // ---------------------------------------------------------------- 4: look at the real times, group the similar notes, vote with dots: "seen, but nobody knows who takes it" wins; the question is small enough for one lunch
  const cluster = (cx, cy, n, c, lab) => { let h = '<g transform="translate(' + cx + ' ' + cy + ')">'; for (let i = 0; i < n; i++) h += '<g transform="translate(' + (i % 2 ? 14 : -14) + ' ' + (i * 20 - 10) + ') rotate(' + (i % 2 ? 4 : -4) + ')">' + note(c, 64) + '</g>'; return h + '<text y="' + (n * 20 + 56) + '" text-anchor="middle" font-size="28" font-weight="700" fill="#5A6270">' + lab + '</text></g>'; };
  STAGE.define('s4', {
    bg: 'shop',
    cues: { time: ['ดูเวลาจริง', 'เวลาจริง'], stuck: ['ค้างจุดส่ง'], group: ['รวมเรื่องที่คล้ายกัน', 'ที่คล้ายกัน'], pick: ['เลือกแก้'], seen: ['เห็นแล้ว'], who: ['ไม่รู้ว่าใครรับ', 'ไม่รู้ว่าใคร'], small: ['คำถามเล็กพอ', 'เล็กพอ'], one: ['มื้อเดียว'] },
    actors: {
      hs: { style: S.HS, x: [[0, 700]], flip: 1, arm1: [[0, 'rest'], ['time-0.2', 'w', 840, 600], ['stuck+0.5', 'rest']], arm0: [[0, 'rest']], look: [[0, 0.9, 0.5]], face: [[0, 'flat'], ['time', 'open']], talk: [['time', 'one+1']] },
      ch: { style: S.CH, x: [[0, 1020]], flip: 1, arm1: [[0, 'rest'], ['group-0.2', 'w', 1160, 520], ['group+0.8', 'w', 1170, 560], ['pick-0.3', 'rest'], ['seen-0.2', 'w', 1175, 600]], arm0: [[0, 'rest']], look: [[0, -0.9, 0.1]], face: [[0, 'flat']] },
      wa: { style: S.WA, x: [[0, 1700]], flip: -1, arm1: [[0, 'rest'], ['pick-0.4', 'w', 1560, 560], ['pick+0.3', 'w', 1530, 520]], arm0: [[0, 'rest']], look: [[0, -1, 0]], face: [[0, 'flat']] },
      ow: { style: S.OW, x: [[0, 520]], flip: 1, arm1: [[0, 'l', 40, -285]], arm0: [[0, 'rest']], look: [[0, 1, 0]], face: [[0, 'flat', 0, 2]] },
    },
    props: {
      sheet: { svg: '<rect x="-130" y="-92" width="260" height="184" rx="10" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><text x="-104" y="-36" font-size="28" font-weight="700" fill="' + INK + '">อาหารพร้อม</text><text x="52" y="-36" font-size="28" font-weight="700" fill="' + INK + '">ถึงมือ</text><path d="M-104 -10 H110 M-104 30 H110 M-104 70 H110" stroke="' + INK + '" stroke-width="3" opacity=".25"/>' + R.plate('', true).replace('<g class="">', '<g transform="translate(80 70) scale(.5)">'), track: [[0, 880, 560, 0.95, 0, 1]], pop: 'time-0.3', back: true },
      board: { svg: '<rect x="-300" y="-190" width="600" height="380" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><rect x="-120" y="-170" width="240" height="340" rx="12" fill="none" stroke="#FFC21A" stroke-width="0" class="win"/>' + cluster(-180, -60, 3, '#BFE5CC', 'ดีขึ้น') + cluster(0, -60, 4, '#F7C6BD', 'เห็น แต่ไม่รู้ใครรับ') + cluster(180, -60, 2, '#BFD6F2', 'สงสัย'), track: [[0, 1350, 440, 1, 0, 1]], pop: 'group-0.4', back: true },
      d0: { svg: '<circle r="13" fill="#E5402F" stroke="' + INK + '" stroke-width="3"/>', track: [[0, 1330, 470, 1, 0, 1]], pop: 'pick' }, d1: { svg: '<circle r="13" fill="#E5402F" stroke="' + INK + '" stroke-width="3"/>', track: [[0, 1360, 500, 1, 0, 1]], pop: 'pick+0.4' }, d2: { svg: '<circle r="13" fill="#E5402F" stroke="' + INK + '" stroke-width="3"/>', track: [[0, 1346, 530, 1, 0, 1]], pop: 'seen' },
      glow: { svg: '<rect x="-110" y="-100" width="220" height="210" rx="16" fill="none" stroke="#FFC21A" stroke-width="9"/>', track: [[0, 1350, 400, 1, 0, 1]], pop: 'seen' },
      small: { svg: R.label('', '1 มื้อ', 40, '#FFE680'), track: [[0, 1350, 250, 1, -3, 1]], pop: 'small' },
      pen: { svg: P(), attach: [['time', 'hs', 1, 0, 0, 0], ['stuck+0.5', null]] },
    },
    cam: { d: [[0, 1100, 530, 1.12]], m: [[0, 820, 530, 1.4], ['group-0.5', 1330, 530, 1.4]] },
  });

  // ---------------------------------------------------------------- 5: the waiter flips the slip by hand before lifting the plate; the other waiter sees the flipped side and does not take it again; the rail stays; the head writes the same two times; a look tomorrow
  STAGE.define('s5', {
    bg: 'shop',
    cues: { who: ['พรุ่งนี้ใครรับไปเสิร์ฟ', 'ใครรับไปเสิร์ฟ'], flip: ['พลิกบัตร'], keep: ['คงรางเดิม'], one: ['เปลี่ยนอย่างเดียว'], note: ['จนเวลาอาหารพร้อม', 'เวลาอาหารพร้อม', 'จดเวลา'], back: ['กลับมาดู'], less: ['รอสั้นลงจริงไหม', 'รอสั้นลง'] },
    actors: {
      wa: { style: S.WA, x: [[0, 900], ['flip-1.0', 900], ['flip+1.4', 1050], ['flip+3.2', 1620]], flip: [[0, 1], ['flip-0.1', 1]], arm1: [[0, 'rest'], ['flip-1.2', 'w', 1030, 540], ['flip-0.4', 'w', 1040, 515], ['flip+0.5', 'w', 1040, 520], ['flip+1.0', 'w', 1215, 640], ['flip+1.5', 'l', 70, -150]], arm0: [[0, 'rest'], ['flip+1.0', 'w', 1230, 640], ['flip+1.5', 'l', 70, -140]], look: [[0, 1, -0.2], ['flip+1.4', 1, 0.3]], face: [[0, 'flat'], ['flip', 'smile']] },
      wb: { style: S.WB, x: [[0, 1380]], flip: -1, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, -1, 0], ['flip+0.4', -1, -0.4], ['flip+1.0', -1, -0.2]], face: [[0, 'flat'], ['flip+0.6', 'smile']] },
      hs: { style: S.HS, x: [[0, 640]], flip: 1, arm1: [[0, 'rest'], ['note-0.4', 'w', 760, 612], ['note+1.4', 'w', 770, 608]], arm0: [[0, 'rest']], look: [[0, 0.9, 0.7]], face: [[0, 'flat']] },
    },
    props: {
      rail: RAILP(['#fff', '#fff', '#fff']),
      sl: { svg: '<g class="sf"><g class="frn">' + R.slip('', '#fff', 56, 84) + '</g><g class="bkn" style="opacity:0">' + R.slip('', '#BFE5CC', 56, 84) + '<path d="M-14 4 l10 12 l20 -26" fill="none" stroke="#2B7A4B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g></g>', track: [[0, 1040, 522, 1, 0, 1]], back: true },
      plate: { svg: R.plate('', true), track: [[0, 1230, 625, 1, 0, 1], ['flip+1.3', 1230, 625, 1, 0, 0]] },
      carried: { svg: R.plate('', true), attach: [['flip+1.4', 'wa', 1, 0, 14, 0, 1, 1], ['flip+3.6', null]] },
      pad: { svg: '<rect x="-110" y="-70" width="220" height="140" rx="10" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><text x="-86" y="-22" font-size="26" font-weight="700" fill="' + INK + '">พร้อม</text><text x="30" y="-22" font-size="26" font-weight="700" fill="' + INK + '">ถึงมือ</text><path d="M-90 4 H90 M-90 40 H90" stroke="' + INK + '" stroke-width="3" opacity=".3"/>', track: [[0, 770, 600, 0.9, 0, 1]], pop: 0.3, back: true },
      pen: { svg: P(), attach: [['note-0.3', 'hs', 1, 0, 0, 0]] },
      cal: { svg: R.calendar('cal', 5), track: [[0, 560, 330, 0.8, 0, 1]], pop: 'back-0.3', back: true },
      moon: { svg: R.clock('', 12, 0), track: [[0, 560, 220, 0.7, 0, 1]], pop: 'back' },
    },
    fx(t, s, k) { const el = s.P.sl, g = k.q(el, '.sf'), a = k.seg(t, s.cue.flip - 0.1, s.cue.flip + 0.5); const sx = Math.abs(Math.cos(a * Math.PI)); g.setAttribute('transform', 'scale(' + Math.max(0.04, sx).toFixed(3) + ' 1)'); k.q(el, '.frn').style.opacity = a < 0.5 ? 1 : 0; k.q(el, '.bkn').style.opacity = a < 0.5 ? 0 : 1; },
    cam: { d: [[0, 1000, 540, 1.1]], m: [[0, 1000, 535, 1.35], ['flip+1.0', 1250, 535, 1.35], ['note-0.6', 800, 535, 1.35]] },
  });

  // ---------------------------------------------------------------- 6: the retrospective notebook is closed; the phone lights up with the office's 20-set question; the owner starts to type, the chef looks at the slip on the rail
  STAGE.define('s6', {
    bg: 'shop',
    cues: { retro: ['retrospective', 'เรโทรสเปกทีฟ'], tell: ['เล่าเหตุการณ์'], change: ['เลือกสิ่งที่จะเปลี่ยน'], date: ['นัดดูผล'], sudden: ['ทันใดนั้น'], office: ['ลูกค้าออฟฟิศถาม', 'ออฟฟิศ'], twenty: ['20ชุด', 'ยี่สิบชุด'], who: ['กระทบใครบ้าง', 'ใครบ้าง'], nm: ['เข็มทิศ'] },
    actors: {
      ow: { style: S.OW, x: [[0, 800]], flip: 1, arm1: [[0, 'rest'], ['retro-0.4', 'w', 760, 612], ['retro+1.0', 'w', 775, 612], ['sudden+0.7', 'w', 900, 612], ['twenty', 'w', 925, 600], ['who', 'w', 930, 596]], arm0: [[0, 'rest'], ['sudden+0.7', 'w', 890, 605], ['twenty', 'w', 925, 598]], look: [[0, 0.8, 0.8], ['sudden', 0.9, 0.9], ['twenty', 0.7, 0.9]], face: [[0, 'smile'], ['sudden', 'flat', 1, 0], ['who', 'worry', 1, -2]], talk: [['retro', 'date+0.8']] },
      ch: { style: S.CH, x: [[0, 1180]], flip: -1, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, -0.7, 0.2], ['twenty', -0.9, -0.5]], face: [[0, 'flat'], ['twenty', 'worry', 1, 2]] },
      hs: { style: S.HS, x: [[0, 1380]], flip: -1, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, -0.8, 0.3]], face: [[0, 'smile']] },
    },
    props: {
      book: { svg: '<g class="bk"><rect x="-70" y="-14" width="140" height="28" rx="6" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><rect class="cv" x="-70" y="-14" width="140" height="28" rx="6" fill="#245FA6" stroke="' + INK + '" stroke-width="5" style="opacity:0"/></g>', track: [[0, 760, 622, 1, 0, 1]], back: true },
      rail: RAILP(['#fff', '#BFE5CC', '#fff']),
      ph: { svg: STAGE.phone('#BFE5CC'), track: [[0, 925, 590, 1, 70, 1]], back: false },
      glow: { svg: '<rect x="-44" y="-70" width="88" height="140" rx="22" fill="none" stroke="#FFC21A" stroke-width="8"/>', track: [[0, 925, 590, 1, 70, 1]], pop: 'sudden' },
      scr: { svg: '<text text-anchor="middle" font-size="26" font-weight="700" fill="#1D2430">20 ชุด</text>', track: [[0, 925, 602, 1, 70, 1]], pop: 'office' },
      ring: { svg: R.ringw(''), track: [[0, 945, 560, 1, 0, 1]], pop: 'sudden' },
      pen: { svg: P(), attach: [['retro-0.4', 'ow', 1, 0, 0, 0], ['retro+1.0', null]] },
    },
    fx(t, s, k) { const b = k.q(s.host, '.pp-book .cv'); if (b) b.style.opacity = k.seg(t, s.cue.retro + 0.4, s.cue.retro + 1.0).toFixed(2); const r = s.P.ring; r.style.opacity = (+r.style.opacity * (t < s.cue.twenty ? 1 : 0.2)).toFixed(2); },
    endCard: { head: 'Retrospective', org: 'Agile', cue: 'nm', pd: STAGE.endPos.pd, pm: STAGE.endPos.pm },
    cam: { d: [[0, 900, 540, 1.15], ['sudden', 900, 540, 1.15], ['sudden+0.8', 980, 520, 1.3]], m: [[0, 880, 535, 1.45], ['sudden+0.6', 1010, 535, 1.4]] },
  });
})();
