/* EP26 Scenario Planning, Remake-90s version (batch E brief, six scenes, narration word for word). The night before answering the customer the team rehearses Friday: the queue in the shop
   (thin / busy) times whether the receiver arrives on time or late. Scenes 1-3 show all four cases (on time + thin, on time + busy, late + busy by phone), scene 4 a what-if (all 20 at 12:20,
   walk 10 minutes = 12:30, not in time for 12:25; 12:20 is a rehearsal figure, never a real appointment), scene 5 the real answer (two rounds of 10, leaving 11:50 and 12:15, confirm by Thursday 16:00,
   receiver names still waiting for the customer), scene 6 hands the phone on to the team and hands over to EP27 (write down the real handover time and what the receiver says).
   The second round stays at 12:15 (never moved to 12:00; the 12:00 at the end of EP27 is the broker's visit next Friday, not the 12:30 meeting). Seam: EP25 (empty chair at 11:50) -> EP26 -> EP27. */
(() => {
  const R = window.RIG, S = STAGE.S, INK = '#1D2430', P = STAGE.pen;
  const CU = { shirt: '#7B8696', lanyard: true, hair: 'long', hairColor: '#2A2A33', skin: '#F3CFAE' }, CU2 = { shirt: '#6B7B3A', hair: 'short', hairColor: '#3B2A22', skin: '#E9B98F', lanyard: true }, CU3 = { shirt: '#8E5A7B', hair: 'bun', hairColor: '#2A2A33', skin: '#D9A073' };
  const boxRow = (n, w) => { let h = ''; for (let i = 0; i < n; i++) h += '<g transform="translate(' + (-(n - 1) * (w || 40) + i * (w || 40) * 2) + ' 0)">' + R.box((w || 40) * 1.8, 54, i % 2 ? '#E2B57A' : '#D9A86C') + '</g>'; return h; };
  const pile = boxRow(3, 40) + '<g transform="translate(0 -54)">' + boxRow(3, 40) + '</g><g transform="translate(0 -108)">' + boxRow(3, 40) + '</g><g transform="translate(0 -162)">' + boxRow(1, 40) + '</g>';
  const tfront = (w) => '<rect x="' + -w / 2 + '" y="-214" width="' + w + '" height="214" fill="#D9AC7A" stroke="' + INK + '" stroke-width="6"/><rect x="' + (-w / 2 - 10) + '" y="-226" width="' + (w + 20) + '" height="24" rx="8" fill="#E6BC8C" stroke="' + INK + '" stroke-width="6"/>';
  const T = (cls, x, y, txt, fs, col) => '<text class="' + cls + '" x="' + x + '" y="' + y + '" font-size="' + fs + '" font-weight="700" fill="' + (col || INK) + '" style="opacity:0">' + txt + '</text>';
  const chip = (txt, col, fs) => R.label('', txt, fs || 30, col || '#FFE680');
  const stamp = (txt, col) => '<rect x="-110" y="-36" width="220" height="72" rx="14" fill="none" stroke="' + (col || '#E5402F') + '" stroke-width="9"/><text y="18" text-anchor="middle" font-size="50" font-weight="700" fill="' + (col || '#E5402F') + '">' + txt + '</text>';

  // ---------------------------------------------------------------- 1: the empty chair at 11:50, ten boxes complete, nobody to take them; the team rehearses (one at the queue, one at the pickup)
  STAGE.define('s1', {
    bg: 'both',
    cues: { t: ['11โมง50', 'สิบเอ็ดโมงห้าสิบ'], full: ['กล่องครบ10', 'กล่องครบ'], none: ['คนรับไม่มา'], who: ['ใครจะเฝ้ากล่อง'], night: ['คืนก่อนตอบลูกค้า'], practice: ['ทีมซ้อมทั้งวัน', 'ซ้อมทั้งวัน'], q: ['คิวบางกับคิวแน่น', 'คิวบาง'], late: ['คนรับตรงนัด', 'ตรงนัด'] },
    actors: {
      wb: { style: S.WB, x: [[0, 1960]], flip: -1, arm1: [[0, 'rest'], ['who-0.2', 'l', 70, -160]], arm0: [[0, 'rest']], look: [[0, 0.5, 0.5], ['none', -1, 0.1], ['who', 1, 0.5]], face: [[0, 'flat'], ['none', 'worry', 1, 2]] },
      wa: { style: S.WA, x: [[0, 1700]], flip: 1, arm1: [[0, 'l', 70, -150], ['practice', 'l', 70, -150]], arm0: [[0, 'l', 70, -140]], look: [[0, 1, 0.3]], face: [[0, 'flat']] },
      hs: { style: S.HS, x: [[0, 1500]], flip: 1, arm1: [[0, 'rest'], ['night-0.3', 'w', 1640, 540], ['practice+1', 'w', 1650, 520]], arm0: [[0, 'rest']], look: [[0, 1, 0.4]], face: [[0, 'flat'], ['night', 'open']], talk: [['night', 'late+1.2']] },
    },
    props: {
      chair: { svg: R.chairMk('', 0, 1), track: [[0, 2020, 0, 1, 0, 1]], back: true },
      tbl: { svg: '<rect x="-150" y="-214" width="300" height="22" rx="8" fill="#D9AC7A" stroke="' + INK + '" stroke-width="5"/>', track: [[0, 2130, 820, 1, 0, 1]], back: true },
      pile: { svg: pile, track: [[0, 2120, 604, 1, 0, 1]], pop: 'full-0.4', back: true },
      clk: { svg: R.clock('', 11, 50), track: [[0, 1850, 330, 1.1, 0, 1]], pop: 't-0.3', back: true },
      rh: { svg: chip('ซ้อม', '#BFD6F2', 36), track: [[0, 1500, 330, 1, -3, 1]], pop: 'night' },
      q: { svg: '<text text-anchor="middle" font-size="120" font-weight="700" fill="#E5402F">?</text>', track: [[0, 2020, 540, 1, 6, 1]], pop: 'none-0.1' },
      spot: { svg: chip('คิวหน้าร้าน', '#FFD9B0', 30), track: [[0, 1700, 470, 1, 0, 1]], pop: 'practice-0.3' },
      spot2: { svg: chip('จุดรับ', '#BFE5CC', 30), track: [[0, 1960, 470, 1, 0, 1]], pop: 'practice' },
      plate: { svg: R.plate('', true), attach: [[0, 'wa', 1, 0, 14, 0, 1, 1]] },
    },
    cam: { d: [[0, 1800, 540, 1.2]], m: [[0, 1830, 535, 1.2]] },
  });

  // ---------------------------------------------------------------- 2: the receiver arrives on time; thin queue: the head checks the boxes beside the table; busy queue: the waiter keeps serving, the head moves to the side pickup point (nobody does both)
  STAGE.define('s2', {
    bg: 'both',
    cues: { on: ['คนรับมาตรงนัด', 'มาตรงนัด'], check: ['ตรวจกล่องให้'], busy: ['เมื่อคิวแน่น', 'คิวแน่น'], stay: ['อยู่กับลูกค้าในร้าน', 'ลูกค้าในร้าน'], side: ['จุดรับด้านข้าง', 'ด้านข้าง'], pull: ['ไม่ดึงมือเสิร์ฟ', 'ดึงมือเสิร์ฟ'] },
    actors: {
      rc: { style: S.RC, x: [[0, 2700], ['on-0.5', 2700], ['on+1.2', 2230], ['busy-0.3', 2230], ['side+0.5', 2250]], flip: -1, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, -0.8, 0.2]], face: [[0, 'smile']] },
      hs: { style: S.HS, x: [[0, 2060], ['busy', 2060], ['side-0.3', 2060], ['side+0.6', 2090]], flip: 1, arm1: [[0, 'rest'], ['check-0.2', 'w', 2150, 585], ['check+1.4', 'w', 2190, 560], ['busy-0.3', 'rest'], ['side', 'w', 2180, 575], ['side+1.8', 'w', 2190, 560]], arm0: [[0, 'l', 40, -190]], look: [[0, 1, 0.5], ['busy', -0.3, 0.2], ['side', 1, 0.4]], face: [[0, 'flat'], ['check', 'open'], ['busy', 'flat']], talk: [['on', 'check+1.5'], ['side-0.3', 'pull+1.0']] },
      wa: { style: S.WA, x: [[0, 1520], ['busy-0.5', 1520], ['busy+0.5', 1700], ['stay', 1700], ['stay+1.2', 1530], ['side+0.5', 1530], ['pull', 1700]], flip: [[0, 1], ['busy+0.5', 1], ['stay+1.2', -1], ['pull', 1]], arm1: [[0, 'l', 70, -150]], arm0: [[0, 'l', 70, -140]], look: [[0, 1, 0.4]], face: [[0, 'smile']] },
      c1: { style: CU, x: [[0, 1790]], flip: -1, s: 0.92, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, -0.5, 0.5]], face: [[0, 'smile']] },
      c2: { style: CU2, x: [[0, 1480]], flip: 1, show: [[0, 0], ['busy-0.2', 0], ['busy+0.2', 1]], arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, 0.8, 0.2]], face: [[0, 'flat']] },
      c3: { style: CU3, x: [[0, 1600]], flip: -1, show: [[0, 0], ['busy', 0], ['busy+0.4', 1]], arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, -0.8, 0.2]], face: [[0, 'flat']] },
    },
    props: {
      tf: { svg: tfront(300), track: [[0, 1790, 820, 1, 0, 1]] },
      tbl: { svg: '<rect x="-150" y="-214" width="300" height="22" rx="8" fill="#D9AC7A" stroke="' + INK + '" stroke-width="5"/>', track: [[0, 2130, 820, 1, 0, 1]], back: true },
      pile: { svg: pile, track: [[0, 2150, 604, 1, 0, 1]], back: true },
      list: { svg: '<rect x="-50" y="-70" width="100" height="140" rx="8" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><path d="M-30 -30 H30 M-30 0 H30 M-30 30 H30" stroke="' + INK + '" stroke-width="5" opacity=".4"/>', attach: [['on+0.6', 'hs', 0, 12, -20, 0, 1, 1]] },
      a: { svg: chip('คิวบาง · มาตรงนัด', '#E3F3EA', 30), track: [[0, 2130, 340, 1, -2, 1], ['busy-0.3', 2130, 340, 1, -2, 1], ['busy', 2130, 340, 1, -2, 0]], pop: 'on-0.3' },
      b: { svg: chip('คิวแน่น · มาตรงนัด', '#FBE6E1', 30), track: [[0, 2130, 340, 1, 2, 1]], pop: 'busy' },
      plate: { svg: R.plate('', true), attach: [[0, 'wa', 1, 0, 14, 0, 1, 1]] },
    },
    cam: { d: [[0, 1950, 540, 1.1], ['on+0.8', 2000, 540, 1.1]], m: [[0, 1980, 535, 1.05]] },
  });

  // ---------------------------------------------------------------- 3: the receiver is late; the head phones the coordinator (one phone number in the book), asks the time and who can take over; with a busy queue the waiter stays in the shop
  STAGE.define('s3', {
    bg: 'both',
    cues: { none: ['คนรับยังไม่มา', 'ยังไม่มา'], call: ['โทรหาผู้ประสานงาน', 'ผู้ประสานงาน'], ask: ['ถามเวลาและคนมารับแทน', 'คนมารับแทน'], busy: ['ถ้าคิวแน่นด้วย', 'คิวแน่นด้วย'], stay: ['คนเสิร์ฟยังดูหน้าร้าน', 'ยังดูหน้าร้าน'], boxes: ['ตามเรื่องกล่องต่อ', 'เรื่องกล่อง'] },
    actors: {
      hs: { style: S.HS, x: [[0, 1930]], flip: 1, arm0: [[0, 'rest'], ['call-0.3', 'l', 52, -300]], arm1: [[0, 'rest'], ['boxes-0.5', 'w', 2150, 585]], look: [[0, 1, 0.3], ['call', 1, 0.1]], face: [[0, 'flat'], ['call', 'open']], talk: [['call', 'ask+1.5']] },
      og: { style: S.OG, x: [[0, 2750]], flip: -1, arm0: [[0, 'rest'], ['call-0.1', 'l', 52, -300]], arm1: [[0, 'rest'], ['ask+0.5', 'w', 2640, 520]], look: [[0, -0.6, 0.2], ['ask+0.5', 0.6, 0.1]], face: [[0, 'smile'], ['ask', 'open']], talk: [['ask-0.2', 'ask+1.6']] },
      rb: { style: S.RB, x: [[0, 3150], ['ask+0.6', 3150], ['ask+2.4', 2650]], flip: -1, arm0: [[0, 'rest']], arm1: [[0, 'rest']], look: [[0, -0.8, 0.1]], face: [[0, 'smile']] },
      wa: { style: S.WA, x: [[0, 1700], ['busy', 1700], ['busy+0.6', 1600], ['stay+0.6', 1700]], flip: -1, arm1: [[0, 'l', 70, -150]], arm0: [[0, 'rest']], look: [[0, -1, 0.3]], face: [[0, 'flat']] },
      c2: { style: CU2, x: [[0, 1480]], flip: 1, show: [[0, 0], ['busy-0.2', 1]], arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, 1, 0.2]], face: [[0, 'flat']] },
      c3: { style: CU3, x: [[0, 1600]], flip: -1, show: [[0, 0], ['busy', 1]], arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, -1, 0.2]], face: [[0, 'flat']] },
    },
    props: {
      chair: { svg: R.chairMk('', 0, 1), track: [[0, 2020, 0, 1, 0, 1]], back: true },
      tbl: { svg: '<rect x="-150" y="-214" width="300" height="22" rx="8" fill="#D9AC7A" stroke="' + INK + '" stroke-width="5"/>', track: [[0, 2130, 820, 1, 0, 1]], back: true },
      pile: { svg: pile, track: [[0, 2150, 604, 1, 0, 1]], back: true },
      q: { svg: '<text text-anchor="middle" font-size="110" font-weight="700" fill="#E5402F">?</text>', track: [[0, 2020, 540, 1, 6, 1]], pop: 'none-0.2' },
      ph: { svg: STAGE.phone('#fff'), attach: [['call-0.3', 'hs', 0, 6, -14, 8, 0.95, 1]] },
      ph2: { svg: STAGE.phone('#fff'), attach: [['call-0.1', 'og', 0, 6, -14, 8, 0.95, 1]] },
      book: { svg: '<rect x="-80" y="-60" width="160" height="120" rx="8" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><text y="-8" text-anchor="middle" font-size="26" font-weight="700" fill="#5A6270">ผู้ประสานงาน</text><text y="34" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">📞</text>', track: [[0, 2090, 560, 1, 0, 1]], pop: 'call-0.5', back: true },
      tf: { svg: tfront(300), track: [[0, 1790, 820, 1, 0, 1]] },
      plate: { svg: R.plate('', true), attach: [[0, 'wa', 1, 0, 14, 0, 1, 1]] },
      who: { svg: chip('ใครมารับแทน?', '#FFE680', 30), track: [[0, 2700, 340, 1, -2, 1]], pop: 'ask' },
    },
    cam: { d: [[0, 2300, 540, 1.05]], m: [[0, 2350, 535, 1.0]] },
  });

  // ---------------------------------------------------------------- 4: what-if (rehearsal figure): the receiver asks for all 20 at 12:20; 12:20 + 10 minutes = 12:30, too late for 12:25; the head draws it, then phones at once
  STAGE.define('s4', {
    bg: 'both',
    cues: { all: ['เปลี่ยนเป็นรับทั้งหมด', 'รับทั้งหมด'], r20: ['เที่ยง20', 'เที่ยงยี่สิบ'], walk: ['เดินอีก10นาที', 'อีก10นาที'], half: ['ถึงเที่ยงครึ่ง'], late: ['ไม่ทันเวลาที่ลูกค้าขอ', 'ไม่ทัน'], talk: ['คุยคนรับแทนหรือเวลาใหม่', 'คนรับแทน'], tell: ['แจ้งทันที'], risk: ['รอบสุดท้ายเสี่ยงสาย', 'เสี่ยงสาย'] },
    actors: {
      ow: { style: S.OW, x: [[0, 1300], ['all+0.2', 1300], ['all+1.4', 1900]], flip: [[0, 1], ['all+0.2', 1]], arm0: [[0, 'rest']], arm1: [[0, 'rest']], look: [[0, -0.5, 0.3]], face: [[0, 'smile']] },
      hs: { style: S.HS, x: [[0, 1480]], flip: -1, arm1: [[0, 'rest'], ['r20-0.3', 'w', 1330, 560], ['half', 'w', 1300, 590], ['late+0.5', 'rest']], arm0: [[0, 'l', 52, -300], ['tell', 'l', 52, -300]], look: [[0, -0.7, 0.3], ['late', -1, 0.1]], face: [[0, 'flat'], ['all', 'open'], ['late', 'worry', 1, -2]], talk: [['all', 'risk+1.5']] },
    },
    props: {
      ph: { svg: STAGE.phone('#fff'), attach: [['all-0.8', 'hs', 0, 6, -14, 8, 0.95, 1]] },
      ring: { svg: R.ringw(''), attach: [['all-0.8', 'hs', 0, -4, -8, 0, 1, 1], ['r20-0.3', null]] },
      msg: { svg: chip('ขอ 20 ชุด · 12:20', '#E3EEFB', 30), track: [[0, 1470, 400, 1, 0, 1]], pop: 'all-0.4' },
      board: { svg: '<rect x="-290" y="-150" width="580" height="300" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><path d="M-250 70 H250" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
        '<g transform="translate(110 70)"><line x1="0" y1="-60" x2="0" y2="22" stroke="#2B7A4B" stroke-width="7"/></g>' + T('a', 60, -80, 'ต้อง 12:25', 36, '#2B7A4B') +
        '<g transform="translate(-170 70)"><circle r="14" fill="#C7791A"/></g>' + T('b', -230, 30, '12:20 ออก', 38, '#C7791A') + '<path class="w" d="M-170 70 H190" stroke="#C7791A" stroke-width="10" stroke-linecap="round" stroke-dasharray="360 360" stroke-dashoffset="360"/>' + T('c', -60, 128, '+ 10 นาที', 36, '#C7791A') +
        '<g transform="translate(190 70)"><circle class="e" r="16" fill="#E5402F" style="opacity:0"/></g>' + T('d', 105, 124, '= 12:30', 44, '#E5402F'), track: [[0, 1050, 480, 1, 0, 1]], pop: 'r20-0.5', back: true },
      st: { svg: stamp('สมมติ', '#E5402F'), track: [[0, 860, 300, 1, -10, 1]], pop: 'r20-0.1' },
      pen: { svg: P(), attach: [['r20-0.3', 'hs', 1, 0, 0, 0], ['late+0.5', null]] },
    },
    fx(t, s, k) { const b = s.P.board, c = s.cue, e = (cl, a, z) => { const el = k.q(b, cl); if (el) el.style.opacity = k.seg(t, a, z).toFixed(2); }; e('.a', c.r20 + 0.2, c.r20 + 0.8); e('.b', c.r20 - 0.1, c.r20 + 0.5); k.q(b, '.w').setAttribute('stroke-dashoffset', (360 * (1 - k.seg(t, c.walk - 0.2, c.walk + 0.9))).toFixed(0)); e('.c', c.walk, c.walk + 0.5); e('.e', c.half, c.half + 0.3); e('.d', c.half, c.half + 0.5); },
    cam: { d: [[0, 1300, 540, 1.15]], m: [[0, 1180, 532, 1.2]] },
  });

  // ---------------------------------------------------------------- 5: after rehearsing, the real answer on the phone; the head writes the agreement card; receiver names still wait for the customer
  STAGE.define('s5', {
    bg: 'shop',
    cues: { ans: ['เจ้าของจึงตอบ', 'จึงตอบ'], tw: ['รับ20ชุด', 'ยี่สิบชุด'], round: ['แบ่งรอบละ10', 'รอบละ10'], leave: ['ออกจากร้าน11โมง50', 'ออกจากร้าน'], r15: ['เที่ยง15', 'กับเที่ยง'], thu: ['ยืนยันยอดก่อน', 'ก่อน4โมงเย็น'], stuck: ['ถ้าคนรับติด', 'คนรับติด'], direct: ['คุยโดยตรง'] },
    actors: {
      ow: { style: S.OW, x: [[0, 700]], flip: 1, arm0: [[0, 'rest'], ['ans-0.3', 'l', 52, -300]], arm1: [[0, 'rest']], look: [[0, 1, 0.2]], face: [[0, 'smile'], ['ans', 'open']], talk: [['ans', 'direct+1.2']] },
      hs: { style: S.HS, x: [[0, 1420]], flip: -1, arm1: [[0, 'rest'], ['tw-0.2', 'w', 1290, 580], ['round+0.8', 'w', 1285, 600], ['leave+0.4', 'w', 1290, 600], ['thu', 'w', 1290, 605], ['stuck-0.2', 'rest'], ['direct-0.4', 'l', 70, -300]], arm0: [[0, 'rest']], look: [[0, -1, 0.6]], face: [[0, 'flat'], ['direct', 'open']] },
    },
    props: {
      ph: { svg: STAGE.phone('#fff'), attach: [['ans-0.4', 'ow', 0, 6, -14, 8, 0.95, 1]] },
      card: { svg: '<rect x="-250" y="-190" width="500" height="380" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/>' + T('l1', -220, -90, '20 ชุด · 10 + 10', 46, INK) + T('l2', -220, -20, 'ออก 11:50 · 12:15', 46, '#2B7A4B') + T('l3', -220, 48, 'ยืนยันยอด พฤหัสฯ 16:00', 40, '#C7791A') + T('l4', -220, 114, 'ชื่อคนรับ: ____ · ____', 38, '#B9AFA2') + T('l5', -220, 156, '(รอลูกค้าส่งชื่อ)', 28, '#7B8696'), track: [[0, 1060, 470, 1, 0, 1]], pop: 'tw-0.5', back: true },
      call: { svg: chip('☎ คุยโดยตรง', '#BFE5CC', 34), track: [[0, 1290, 330, 1, 3, 1]], pop: 'stuck' },
      pen: { svg: P(), attach: [['tw-0.3', 'hs', 1, 0, 0, 0], ['stuck-0.2', null]] },
    },
    fx(t, s, k) { const b = s.P.card, c = s.cue, e = (cl, a, z) => { const el = k.q(b, cl); if (el) el.style.opacity = k.seg(t, a, z).toFixed(2); }; e('.l1', c.tw - 0.1, c.tw + 0.5); e('.l2', c.leave - 0.2, c.leave + 0.5); e('.l3', c.thu - 0.2, c.thu + 0.5); e('.l4', c.stuck - 0.4, c.stuck + 0.2); e('.l5', c.stuck - 0.4, c.stuck + 0.2); },
    cam: { d: [[0, 1050, 540, 1.2]], m: [[0, 1030, 532, 1.2]] },
  });

  // ---------------------------------------------------------------- 6: the Scenario Planning notebook closes; the owner steps back and the team keeps answering the phone; on Friday they will write the real handover time and what the receiver says; hand-over to EP27
  STAGE.define('s6', {
    bg: 'shop',
    cues: { name: ['สีนาริโอแพลนนิ่ง', 'ซีนาริโอแพลนนิ่ง', 'แพลนนิ่ง'], guess: ['ไม่ต้องเดา'], ready: ['เตรียมให้คนหน้างาน', 'คนน่างาน', 'รู้ว่าจะทำอะไร'], real: ['วันจริงต้องจด', 'วันจริง'], time: ['เวลาส่งมอบ'], said: ['สิ่งที่คนรับบอก', 'คนรับบอก'], next: ['ตอนหน้า'], hear: ['มาฟังให้ครบ'], nm: ['เข็มทิศ'] },
    actors: {
      ow: { style: S.OW, x: [[0, 900], ['guess-0.6', 900], ['guess+0.8', 760]], flip: 1, arm1: [[0, 'w', 960, 612], ['name+0.8', 'w', 965, 612], ['guess-0.3', 'rest']], arm0: [[0, 'rest']], look: [[0, 1, 0.8], ['guess', -0.5, 0.2]], face: [[0, 'smile']], talk: [['name', 'guess+0.8']] },
      hs: { style: S.HS, x: [[0, 1450]], flip: -1, arm0: [[0, 'rest'], ['guess+0.2', 'l', 52, -300]], arm1: [[0, 'rest'], ['real-0.3', 'w', 1340, 605], ['said+0.8', 'w', 1345, 600]], look: [[0, -0.8, 0.5], ['real', -1, 0.7]], face: [[0, 'smile'], ['ready', 'open']], talk: [['ready-0.3', 'hear+1.0']] },
      ch: { style: S.CH, x: [[0, 1750]], flip: -1, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, -0.8, 0.2]], face: [[0, 'smile']] },
    },
    props: {
      nb: { svg: '<rect x="-120" y="-16" width="240" height="32" rx="6" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><rect class="cv" x="-120" y="-16" width="240" height="32" rx="6" fill="#245FA6" stroke="' + INK + '" stroke-width="5" style="opacity:0"/><text y="7" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" class="ct" style="opacity:0">Scenario Planning</text>', track: [[0, 960, 626, 1.1, 0, 1]], back: true },
      ph: { svg: STAGE.phone('#BFE5CC'), attach: [['guess+0.2', 'hs', 0, 6, -14, 8, 0.95, 1]] },
      ring: { svg: R.ringw(''), attach: [['guess', 'hs', 0, -4, -8, 0, 1, 1]], pop: 'guess' },
      pad: { svg: '<rect x="-230" y="-120" width="460" height="240" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><text x="-200" y="-60" font-size="30" font-weight="700" fill="#7B8696">ศุกร์ · จดไว้</text><text x="-200" y="0" font-size="42" font-weight="700" fill="' + INK + '">เวลาส่งมอบจริง __:__</text><text x="-200" y="70" font-size="42" font-weight="700" fill="' + INK + '">คนรับบอกว่า ________</text>', track: [[0, 1100, 480, 1, 0, 1]], pop: 'real-0.4', back: true },
      pen: { svg: P(), attach: [['real-0.3', 'hs', 1, 0, 0, 0]] },
      cal: { svg: R.calendar('cal', 5, 4), track: [[0, 1100, 215, 0.8, 0, 1]], pop: 'real-0.6', back: true },
      tag: { svg: chip('ศุกร์: จดจริง', '#FFE680', 34), track: [[0, 1100, 318, 1, 0, 1]], pop: 'time' },
    },
    fx(t, s, k) { const cv = k.q(s.host, '.pp-nb .cv'), ct = k.q(s.host, '.pp-nb .ct'); if (cv) { const a = k.seg(t, s.cue.name + 0.4, s.cue.name + 1.1); cv.style.opacity = a.toFixed(2); ct.style.opacity = a.toFixed(2); } for (let i = 0; i < 5; i++) { const r = k.q(s.host, '.cal-c' + i); if (r) r.setAttribute('fill', i === 4 && t > s.cue.real ? '#FFE680' : '#fff'); } },
    endCard: { head: 'Scenario Planning', org: 'Strategic Planning · Herman Kahn', cue: 'nm', pd: STAGE.endPos.pd, pm: STAGE.endPos.pm },
    cam: { d: [[0, 1050, 540, 1.15]], m: [[0, 1100, 532, 1.25]] },
  });
})();
