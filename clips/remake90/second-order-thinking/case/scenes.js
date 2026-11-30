/* EP24 Second-Order Thinking, Remake-90s version (batch E brief, six scenes, narration word for word). Continues EP23: the office asks for twenty sets for next Friday; 20 is a request,
   17 is only the count a waiter is in the middle of (not an order of 17); nothing here claims the trial worked or that a regular order was won, and no customer is shown quitting.
   Chain: the answer -> the person counting boxes -> the customer waiting -> the receiver walking back twice -> a phone call with the real condition -> the notebook that counts back from the meeting.
   Seam: EP23 (the question) -> ask who is affected -> EP25 (what time does the meeting start, when do we have to be ready). */
(() => {
  const R = window.RIG, S = STAGE.S, INK = '#1D2430', P = STAGE.pen;
  const CU = { shirt: '#7B8696', lanyard: true, hair: 'long', hairColor: '#2A2A33', skin: '#F3CFAE' };
  const tableFront = (w) => '<rect x="' + -w / 2 + '" y="-214" width="' + w + '" height="214" fill="#D9AC7A" stroke="' + INK + '" stroke-width="6"/><rect x="' + (-w / 2 - 10) + '" y="-226" width="' + (w + 20) + '" height="24" rx="8" fill="#E6BC8C" stroke="' + INK + '" stroke-width="6"/>';
  const thought = (inner) => '<g><ellipse rx="86" ry="62" fill="#fff" stroke="' + INK + '" stroke-width="5"/><circle cx="-48" cy="78" r="10" fill="#fff" stroke="' + INK + '" stroke-width="4"/><circle cx="-70" cy="100" r="6" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + inner + '</g>';
  const hourglass = '<g><path d="M-26 -40 H26 L4 0 L26 40 H-26 L-4 0 Z" fill="#FFE680" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><path d="M-14 28 H14 L0 8 Z" fill="#C7791A"/></g>';
  const emptyClock = '<circle r="70" fill="#fff" stroke="' + INK + '" stroke-width="7"/><path d="M0 -58 V-46 M58 0 H46 M0 58 V46 M-58 0 H-46" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><text y="22" text-anchor="middle" font-size="64" font-weight="700" fill="#E5402F">?</text>';

  // ---------------------------------------------------------------- 1: typing the answer; the chef lays a ready slip beside the phone; the owner's hand stops; the lunch queue is on the right
  STAGE.define('s1', {
    bg: 'shop',
    cues: { twenty: ['20ชุด', 'ยี่สิบชุด'], yes: ['ได้ครับ', 'ได้ครั'], stop: ['เจ้าของหยุดก่อนส่ง', 'หยุดก่อนส่ง'], slip: ['วางบัตรพร้อมเสิร์ฟ', 'บัตรพร้อมเสิร์ฟ'], queue: ['พร้อมคิวเที่ยง', 'คิวเที่ยง'], who: ['ใครจะยกจานนี้', 'ใครจะยก'] },
    actors: {
      ow: { style: S.OW, x: [[0, 700]], flip: 1, arm0: [[0, 'l', 40, -215]], arm1: [[0, 'l', 62, -228], ['yes+0.5', 'l', 62, -228]], look: [[0, 0.5, 0.9], ['stop', 0.5, 0.9], ['slip', 1, 0.6], ['who', 1, 0.4]], face: [[0, 'smile'], ['stop', 'flat', 2, -3]], talk: [['twenty', 'yes']] },
      ch: { style: S.CH, x: [[0, 1180], ['stop', 1180], ['slip-0.8', 1000]], flip: -1, arm1: [[0, 'rest'], ['slip-0.8', 'l', 60, -170], ['slip', 'w', 830, 625], ['slip+0.6', 'w', 838, 628], ['queue', 'rest']], arm0: [[0, 'rest']], look: [[0, -0.8, 0.2], ['slip', -1, 0.8]], face: [[0, 'flat'], ['slip', 'open']], talk: [['slip', 'who+1.5']] },
      c1: { style: CU, x: [[0, 1800]], flip: -1, arm0: [[0, 'rest']], arm1: [[0, 'rest']], look: [[0, -1, 0.1]], face: [[0, 'smile']] },
      c2: { style: { shirt: '#6B7B3A', hair: 'short', hairColor: '#3B2A22', skin: '#E9B98F', lanyard: true }, x: [[0, 1940]], flip: -1, arm0: [[0, 'rest']], arm1: [[0, 'rest']], look: [[0, -1, 0.1]], face: [[0, 'flat']] },
    },
    props: {
      phone: { svg: STAGE.phone('#BFE5CC'), attach: [[0, 'ow', 0, 14, -36, 8, 1.15, 1]] },
      msg: { svg: R.label('', '20 ชุด ศุกร์หน้า?', 32, '#E3EEFB'), track: [[0, 690, 330, 1, 0, 1]], pop: 'twenty-0.2' },
      typed: { svg: R.label('', 'ได้ครั…', 36, '#fff'), track: [[0, 690, 420, 1, 1, 1]], pop: 'yes' },
      slip: { svg: R.slip('', '#BFE5CC', 60, 90), attach: [['slip-0.3', 'ch', 1, 10, -16, 4, 1.05, 1], ['slip+0.6', null]] },
      slipDown: { svg: R.slip('', '#BFE5CC', 60, 90), track: [[0, 850, 580, 1, -4, 1]], pop: 'slip+0.6' },
      plate: { svg: R.plate('', true), track: [[0, 1060, 625, 1, 0, 1]], pop: 'slip-0.5', back: false },
      q: { svg: '<text text-anchor="middle" font-size="110" font-weight="700" fill="#E5402F">?</text>', track: [[0, 1450, 440, 1, 6, 1]], pop: 'who' },
    },
    cam: { d: [[0, 1000, 540, 1.15], ['who-0.5', 1000, 540, 1.15], ['who+0.2', 1250, 540, 1.15]], m: [[0, 880, 535, 1.45], ['slip+0.4', 880, 535, 1.45], ['who-0.6', 1230, 535, 1.4]] },
  });

  // ---------------------------------------------------------------- 2: a waiter counts the boxes; the chef calls but the waiter turns back and keeps counting; the plate waits; the customer waits
  const boxRow = (n) => { let h = ''; for (let i = 0; i < n; i++) h += '<g transform="translate(' + (-(n - 1) * 40 + i * 80) + ' 0)">' + R.box(72, 60, i % 2 ? '#E2B57A' : '#D9A86C') + '</g>'; return h; };
  STAGE.define('s2', {
    bg: 'shop',
    cues: { try: ['ลองนับกล่อง', 'นับกล่อง'], n17: ['นับถึง17', 'นับถึงสิบเจ็ด', 'ถึง17'], call: ['ได้ยินครัวเรียก', 'ครัวเรียก'], finish: ['นับให้จบ'], done: ['จานทำเสร็จแล้ว'], wait: ['นั่งรอ', 'ยังนั่งรอ'], rush: ['รีบกลับไปทำงาน', 'รีบกลับ'] },
    actors: {
      wa: { style: S.WA, x: [[0, 1950]], flip: 1, arm1: [[0, 'rest'], ['try', 'w', 2030, 560], ['n17-1.0', 'w', 2090, 556], ['n17', 'w', 2150, 556], ['call+1.0', 'w', 2155, 556]], arm0: [[0, 'rest']], look: [[0, 0.9, 0.5], ['call', -0.3, 0.2], ['call+0.5', 0.9, 0.5], ['finish', 0.9, 0.6]], face: [[0, 'flat'], ['call', 'worry', 1, 3], ['finish', 'flat']], talk: [['try', 'n17']] },
      ch: { style: S.CH, x: [[0, 1400]], flip: 1, arm1: [[0, 'rest'], ['call-0.2', 'l', 80, -330], ['call+1.8', 'l', 80, -330], ['done', 'rest']], arm0: [[0, 'rest'], ['call', 'l', 70, -300]], look: [[0, 1, 0.1]], face: [[0, 'flat'], ['call', 'open', 1, 0]], talk: [['call-0.2', 'call+1.8']] },
      cu: { style: CU, x: [[0, 1740]], flip: -1, s: 0.92, arm1: [[0, 'rest'], ['rush-0.5', 'l', 40, -285]], arm0: [[0, 'rest']], look: [[0, -0.6, 0.4], ['rush', 0.2, 0.8]], face: [[0, 'flat'], ['wait', 'worry', 1, 2]] },
    },
    props: {
      row: { svg: boxRow(3), track: [[0, 2130, 604, 1, 0, 1]], pop: 'try-0.4', back: true },
      row2: { svg: boxRow(3), track: [[0, 2130, 544, 1, 0, 1]], pop: 'try-0.2', back: true },
      num: { svg: '<rect x="-70" y="-48" width="140" height="84" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="6"/><text class="nn" y="22" text-anchor="middle" font-size="64" font-weight="700" fill="#E5402F">1</text>', track: [[0, 2130, 400, 1, -2, 1]], pop: 'try-0.2' },
      plate: { svg: R.plate('', true), track: [[0, 1470, 625, 1, 0, 1]], pop: 'call-0.6' },
      ring: { svg: R.ringw(''), attach: [['call', 'ch', 0, -2, -6, 0, 1, 1], ['call+1.8', null]] },
      tf: { svg: tableFront(300), track: [[0, 1740, 820, 1, 0, 1]] },
      glass: { svg: hourglass, track: [[0, 1740, 480, 0.8, 0, 1]], pop: 'wait-0.3' },
    },
    fx(t, s, k) { const el = k.q(s.P.num, '.nn'); const n = Math.min(17, Math.max(1, 1 + Math.floor(k.seg(t, s.cue.try + 0.3, s.cue.n17 + 0.3) * 16))); el.textContent = n; },
    cam: { d: [[0, 1560, 540, 1.25]], m: [[0, 2000, 535, 1.35], ['call-0.4', 2000, 535, 1.35], ['call+0.2', 1750, 535, 1.35], ['done', 1900, 535, 1.35]] },
  });

  // ---------------------------------------------------------------- 3: the camera leaves the waiting plate and goes to the customer's chair; the owner puts the phone down and looks from that side (no customer is shown leaving)
  STAGE.define('s3', {
    bg: 'shop',
    cues: { seen: ['เมื่อกี้เราเห็นแค่ยอดขายเพิ่ม', 'ยอดขายเพิ่ม'], hands: ['มือที่หายไปจากจุดส่ง', 'หายไปจากจุดส่ง'], notEat: ['ถ้าลูกค้ากินไม่ทัน', 'กินไม่ทัน'], back: ['กล้าแวะมาไหม', 'แวะมา'], chat: ['ไม่ได้อยู่ในแชท', 'ไม่ได้อยู่'] },
    actors: {
      ow: { style: S.OW, x: [[0, 760], ['hands', 760], ['hands+1.6', 1560]], flip: [[0, 1], ['notEat-1.2', -1]], arm0: [[0, 'l', 40, -215], ['seen', 'rest']], arm1: [[0, 'rest']], look: [[0, 0.8, 0.8], ['seen', 1, 0.2], ['notEat', -1, -0.2], ['back', -0.6, -0.1]], face: [[0, 'smile'], ['hands', 'flat', 1, 0], ['back', 'worry', 1, -2]] },
      cu: { style: CU, x: [[0, 1860]], flip: -1, s: 0.92, arm1: [[0, 'rest'], ['hands+1.0', 'l', 52, -300]], arm0: [[0, 'rest']], look: [[0, -1, 0.5], ['hands+1.5', -0.3, 0.9]], face: [[0, 'flat'], ['notEat', 'worry', 1, 2]] },
    },
    props: {
      phone: { svg: STAGE.phone('#BFE5CC'), attach: [[0, 'ow', 0, 14, -36, 8, 1.1, 1], ['seen+0.5', null]] },
      phoneDown: { svg: STAGE.phone('#BFE5CC'), track: [[0, 880, 598, 1, 80, 1]], pop: 'seen+0.5', back: true },
      plate: { svg: R.plate('', true), track: [[0, 1230, 625, 1, 0, 1]] },
      tf: { svg: tableFront(300), track: [[0, 1860, 820, 1, 0, 1]] },
      cplate: { svg: R.plate('', false), track: [[0, 1860, 606, 0.9, 0, 1]], back: false },
      glass: { svg: hourglass, track: [[0, 1860, 470, 0.9, 0, 1]], pop: 'hands+0.6' },
      chair: { svg: R.chairMk('', 0, 1), track: [[0, 1640, 0, 1, 0, 1]], back: true },
      th: { svg: thought('<g transform="translate(-30 0) scale(.7)">' + R.plate('', true).replace('<g class="">', '<g>') + '</g><g transform="translate(30 -4) scale(.6)">' + hourglass + '</g>'), attach: [['back-0.2', 'ow', 0, 70, -230, 0, 1, 1]], pop: 'back-0.2' },
      chatIcon: { svg: '<g><rect x="-120" y="-44" width="240" height="88" rx="22" fill="#E3EEFB" stroke="' + INK + '" stroke-width="6"/><text y="14" text-anchor="middle" font-size="40" font-weight="700" fill="' + INK + '">💬 แชต</text></g>', track: [[0, 1100, 380, 1, 0, 1]], pop: 'chat-0.3' },
      noOne: { svg: '<circle r="26" fill="#fff" stroke="' + INK + '" stroke-width="5" stroke-dasharray="8 6"/><path d="M-34 52 Q0 8 34 52" fill="#fff" stroke="' + INK + '" stroke-width="5" stroke-dasharray="8 6"/>', track: [[0, 1230, 400, 1.3, 0, 1]], pop: 'hands-0.3' },
    },
    cam: { d: [[0, 900, 540, 1.15], ['hands+0.2', 900, 540, 1.15], ['hands+1.8', 1480, 540, 1.2]], m: [[0, 900, 535, 1.45], ['hands+0.2', 1000, 535, 1.45], ['hands+1.8', 1640, 535, 1.5]] },
  });

  // ---------------------------------------------------------------- 4: the owner splits the boxes into two stacks; the head points to the receiver's walk drawn on the floor (door -> pickup -> door -> pickup)
  STAGE.define('s4', {
    bg: 'both',
    cues: { split: ['แบ่งรอบรับ', 'แบ่งรอบ'], hands: ['เหลือมือดูแลคนในร้าน', 'ดูแลคนในร้าน'], back: ['เดินกลับมาอีกรอบ', 'อีกรอบ'], ok: ['สะดวกจริงไหม', 'สะดวกจริง'], fix: ['แก้ปัญหาที่ร้านแล้ว', 'แก้ปัญหา'], push: ['ผลักงานไปให้คนถัดไป', 'คนถัดไป'] },
    actors: {
      ow: { style: S.OW, x: [[0, 1960]], flip: 1, arm1: [[0, 'rest'], ['split-0.3', 'w', 2090, 590], ['split+0.5', 'w', 2160, 595], ['split+0.9', 'rest']], arm0: [[0, 'rest']], look: [[0, 1, 0.6]], face: [[0, 'smile'], ['ok', 'flat', 1, 2]] },
      hs: { style: S.HS, x: [[0, 1780]], flip: 1, arm1: [[0, 'rest'], ['back-0.6', 'w', 1930, 760], ['back+1.6', 'w', 1950, 800], ['push-1.0', 'rest']], arm0: [[0, 'rest']], look: [[0, 1, 0.3], ['back', 1, 0.8]], face: [[0, 'flat'], ['back-0.4', 'open']], talk: [['back-0.4', 'ok+1.0']] },
      wa: { style: S.WA, x: [[0, 1450]], flip: 1, arm1: [[0, 'rest'], ['hands', 'l', 70, -150]], arm0: [[0, 'rest'], ['hands', 'l', 70, -140]], look: [[0, 1, 0.3]], face: [[0, 'smile']] },
      rc: { style: S.RC, x: [[0, 3000], ['back-1.4', 3000], ['back-0.2', 2300], ['back+0.8', 2950], ['ok-0.2', 2950], ['ok+0.8', 2300]], flip: 1, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, -0.9, 0.2]], face: [[0, 'smile'], ['back+0.8', 'worry', 1, 3]] },
    },
    props: {
      big: { svg: R.boxes('', 3), track: [[0, 2130, 614, 1, 0, 1], ['split+0.4', 2130, 614, 1, 0, 1], ['split+0.5', 2130, 614, 1, 0, 0]], pop: 0.2, back: true },
      sa: { svg: R.boxes('', 2), track: [[0, 2080, 614, 1, 0, 0], ['split+0.5', 2080, 614, 1, 0, 1]], back: true },
      sb: { svg: R.boxes('', 2), track: [[0, 2180, 614, 1, 0, 0], ['split+0.8', 2180, 614, 1, 0, 1]], back: true },
      moving: { svg: R.box(100, 54, '#E2B57A'), attach: [['split+0.1', 'ow', 1, 0, 14, 0, 1, 1], ['split+0.9', null]] },
      path: { svg: '<path d="M-250 0 H250" stroke="#C7791A" stroke-width="8" stroke-dasharray="4 18" stroke-linecap="round"/><path d="M230 -14 L254 0 L230 14" fill="none" stroke="#C7791A" stroke-width="8" stroke-linecap="round" transform="scale(-1 1) translate(-4 0)"/>', track: [[0, 2650, 872, 1.3, 0, 1]], pop: 'back-1.0', back: true },
      path2: { svg: '<path d="M-250 0 H250" stroke="#C7791A" stroke-width="8" stroke-dasharray="4 18" stroke-linecap="round"/>', track: [[0, 2650, 925, 1.3, 0, 1]], pop: 'back+0.6', back: true },
      box: { svg: R.boxes('', 2), attach: [['back-0.1', 'rc', 1, 70, 14, 0, 1, 1], ['back+0.7', 'rc', 1, 70, 14, 0, 1, 1], ['back+0.9', null], ['ok+0.7', null]] },
      plate: { svg: R.plate('', true), attach: [['hands-0.3', 'wa', 1, 0, 14, 0, 1, 1]], pop: 'hands-0.3' },
    },
    cam: { d: [[0, 2000, 540, 1.1], ['back-1.0', 2400, 540, 1.1]], m: [[0, 2060, 535, 1.5], ['hands-0.5', 1760, 535, 1.4], ['back-1.0', 2500, 535, 1.35]] },
  });

  // ---------------------------------------------------------------- 5: the owner phones; in the office lobby the coordinator points to a colleague with coffee who helps the first round; the head underlines "to the meeting room", not "out of the shop"
  STAGE.define('s5', {
    bg: 'both',
    cues: { call: ['เจ้าของโทรถาม', 'โทรถาม'], same: ['ต้องรับพร้อมกันไหม', 'พร้อมกันไหม'], ok: ['ทยอยได้'], friend: ['เพื่อนช่วยถือรอบแรก', 'ช่วยถือรอบแรก'], only: ['ขอแค่ชุดสุดท้าย'], room: ['ถึงห้องก่อนประชุม', 'ห้องก่อนประชุม', 'ก่อนประชุม'], rule: ['เงื่อนไขที่ต้องจัดให้ได้', 'เงื่อนไข'] },
    actors: {
      ow: { style: S.OW, x: [[0, 640]], flip: 1, arm0: [[0, 'rest'], ['call-0.3', 'l', 52, -300]], arm1: [[0, 'rest']], look: [[0, 1, 0.1]], face: [[0, 'smile'], ['same', 'open']], talk: [['call', 'same+1.5']] },
      hs: { style: S.HS, x: [[0, 940]], flip: 1, arm1: [[0, 'rest'], ['only-0.5', 'w', 1040, 612], ['room', 'w', 1075, 616], ['room+1.4', 'w', 1160, 616]], arm0: [[0, 'rest']], look: [[0, 0.4, 0.8]], face: [[0, 'flat']] },
      og: { style: S.OG, x: [[0, 3300]], flip: -1, arm0: [[0, 'rest'], ['call-0.3', 'l', 52, -300]], arm1: [[0, 'rest'], ['friend-0.5', 'w', 3500, 560], ['friend+0.8', 'rest']], look: [[0, -0.6, 0.2], ['friend', 0.7, 0.1]], face: [[0, 'smile'], ['ok', 'open']], talk: [['ok', 'friend+1.8']] },
      rc: { style: S.RC, x: [[0, 3640], ['friend-1.0', 3640], ['friend+0.4', 3540]], flip: -1, arm0: [[0, 'rest']], arm1: [[0, 'l', 70, -165]], look: [[0, -0.8, 0.1]], face: [[0, 'smile']] },
    },
    props: {
      phone: { svg: STAGE.phone('#fff'), attach: [['call-0.2', 'ow', 0, 6, -14, 8, 0.95, 1]] },
      phone2: { svg: STAGE.phone('#fff'), attach: [['call-0.2', 'og', 0, 6, -14, 8, 0.95, 1], ['friend-0.5', null]] },
      cup: { svg: '<path d="M-24 -40 H24 L18 24 H-18 Z" fill="#fff" stroke="' + INK + '" stroke-width="5"/><rect x="-26" y="-48" width="52" height="12" rx="5" fill="#8B5E3C" stroke="' + INK + '" stroke-width="4"/><path d="M-8 -64 q8 -14 0 -26 M10 -64 q8 -14 0 -26" stroke="#B9AFA2" stroke-width="5" fill="none" stroke-linecap="round"/>', attach: [['friend-1.0', 'rc', 1, 0, 6, 0, 1, 1]], pop: 'friend-1.0' },
      pad: { svg: '<rect x="-190" y="-80" width="380" height="160" rx="12" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><text x="-160" y="-18" font-size="40" font-weight="700" fill="#B9AFA2">ออกจากร้าน</text><text class="rm" x="-160" y="50" font-size="46" font-weight="700" fill="' + INK + '">ถึงห้องประชุม</text><path class="ul" d="M-164 62 H156" stroke="#E5402F" stroke-width="8" stroke-linecap="round" stroke-dasharray="320 320" stroke-dashoffset="320"/>', track: [[0, 960, 540, 0.8, 0, 1]], pop: 'only-0.8', back: true },
      pen: { svg: P(), attach: [['only-0.5', 'hs', 1, 0, 0, 0]] },
    },
    fx(t, s, k) { const u = k.q(s.P.pad, '.ul'); if (u) u.setAttribute('stroke-dashoffset', (320 * (1 - k.seg(t, s.cue.room, s.cue.room + 1.2))).toFixed(0)); },
    cam: { d: [[0, 800, 540, 1.1], ['ok-0.3', 800, 540, 1.1], ['ok+0.2', 3420, 540, 1.15], ['only-0.4', 3420, 540, 1.15], ['only+0.2', 900, 540, 1.15]], m: [[0, 780, 535, 1.45], ['ok-0.3', 780, 535, 1.45], ['ok+0.2', 3430, 535, 1.45], ['only-0.4', 3430, 535, 1.45], ['only+0.2', 900, 535, 1.4]] },
  });

  // ---------------------------------------------------------------- 6: the notebook counts back from the meeting room: lift, corridor, shop, kitchen, with the times left blank; the owner points to the clock that waits for the answer
  const step = (cls, x, label, draw) => '<g class="' + cls + '" transform="translate(' + x + ' 0)"><rect x="-58" y="-62" width="116" height="124" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' + draw + '<text y="90" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">' + label + '</text><rect x="-34" y="-96" width="68" height="24" rx="6" fill="#fff" stroke="#B9AFA2" stroke-width="3" stroke-dasharray="6 5"/></g>';
  STAGE.define('s6', {
    bg: 'shop',
    cues: { name: ['การคิดถึงผลที่ตามมา', 'คิดถึงผลที่ตามมา'], from: ['ไล่จากสิ่งที่จะทำ', 'ไล่จาก'], next: ['งานของคนถัดไป', 'คนถัดไป'], meet: ['ลูกค้าจะเจออะไร', 'จะเจออะไร'], ask: ['เจ้าของจึงถามต่อ', 'ถามต่อ'], when: ['ประชุมเริ่มกี่โมง', 'เริ่มกี่โมง'], ready: ['เราต้องพร้อมเมื่อไหร่', 'พร้อมเมื่อไหร่'], nm: ['เข็มทิศ'] },
    actors: {
      ow: { style: S.OW, x: [[0, 760]], flip: 1, arm1: [[0, 'rest'], ['from-0.2', 'w', 1170, 580], ['from+0.8', 'w', 1030, 580], ['next-0.2', 'w', 880, 580], ['meet-0.2', 'w', 790, 580], ['ask-0.4', 'rest']], arm0: [[0, 'rest'], ['when-0.3', 'w', 1400, 400], ['ready+0.6', 'rest']], look: [[0, 1, 0.6], ['ask', 1, -0.2], ['when', 1, -0.5]], face: [[0, 'flat'], ['ask', 'open', 1, 0]], talk: [['name', 'ready+1']] },
      ch: { style: S.CH, x: [[0, 1560]], flip: -1, arm1: [[0, 'rest']], arm0: [[0, 'rest']], look: [[0, -0.8, 0.2]], face: [[0, 'smile']] },
    },
    props: {
      book: { svg: '<rect x="-330" y="-120" width="660" height="240" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><path d="M0 -120 V120" stroke="' + INK + '" stroke-width="3" opacity=".3"/>' +
        step('s0', 240, 'ห้องประชุม', '<rect x="-34" y="-16" width="68" height="40" rx="5" fill="#E3EEFB" stroke="' + INK + '" stroke-width="4"/><path d="M-22 24 V40 M22 24 V40" stroke="' + INK + '" stroke-width="4"/>') +
        step('s1', 120, 'ลิฟต์', '<rect x="-26" y="-34" width="52" height="68" fill="#C9D1DB" stroke="' + INK + '" stroke-width="4"/><path d="M0 -34 V34" stroke="' + INK + '" stroke-width="3"/>') +
        step('s2', 0, 'ทางเดิน', '<path d="M-32 30 L-12 -30 H12 L32 30 Z" fill="#CCD6E0" stroke="' + INK + '" stroke-width="4"/>') +
        step('s3', -120, 'ร้าน', '<path d="M-34 -6 H34 L28 -34 H-28 Z" fill="#E5402F" stroke="' + INK + '" stroke-width="4"/><rect x="-28" y="-6" width="56" height="40" fill="#EFE6D6" stroke="' + INK + '" stroke-width="4"/>') +
        step('s4', -240, 'ครัว', '<path d="M-20 4 V-6 Q-32 -12 -24 -26 Q0 -40 24 -26 Q32 -12 20 -6 V4 Z" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="-22" y="4" width="44" height="26" fill="#E7E1D4" stroke="' + INK + '" stroke-width="4"/>') +
        '<path class="ar" d="M270 -60 H-270" stroke="#E5402F" stroke-width="6" stroke-linecap="round" stroke-dasharray="560 560" stroke-dashoffset="560"/>', track: [[0, 960, 440, 1, 0, 1]], pop: 'from-0.5', back: true },
      clock: { svg: emptyClock, track: [[0, 1400, 330, 1, 0, 1]], pop: 'when-0.4', back: true },
      pen: { svg: P(), attach: [['from-0.2', 'ow', 1, 0, 0, 0], ['ask-0.4', null]] },
    },
    fx(t, s, k) { const b = s.P.book; ['s0', 's1', 's2', 's3', 's4'].forEach((id, i) => { const e = k.q(b, '.' + id); if (e) e.style.opacity = k.seg(t, s.cue.from - 0.3 + i * 1.0, s.cue.from + 0.1 + i * 1.0).toFixed(2); }); const a = k.q(b, '.ar'); if (a) a.setAttribute('stroke-dashoffset', (560 * (1 - k.seg(t, s.cue.from, s.cue.meet))).toFixed(0)); },
    endCard: { head: 'Second-Order Thinking', org: 'Systems Thinking / Economics', cue: 'nm', pd: STAGE.endPos.pd, pm: STAGE.endPos.pm },
    cam: { d: [[0, 960, 540, 1.15], ['when-0.4', 960, 540, 1.15], ['when+0.2', 1180, 520, 1.25]], m: [[0, 900, 520, 1.35], ['when-0.4', 900, 520, 1.35], ['when+0.2', 1120, 520, 1.4]] },
  });
})();
