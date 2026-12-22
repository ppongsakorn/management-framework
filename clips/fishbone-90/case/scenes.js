/* Fishbone, episode 3 of the restaurant series, 90-second remake (character v1, ContentWriter's brief d75b1aad, seven scenes, word for word).
   The same shop as episodes 1 and 2: order desk, prep shelf, booking board, a three-burner stove with one burner off, the pass and the team table.
   The team puts its doubts on a fishbone board: head = average wait 32 minutes, target 20; six sides; six notes, each with a "?" (doubts, not causes).
   Front-line staff pick three notes to check, the team goes to look (stove, prep, times) and the owner opens a "waiting for data" list.
   Nothing is proven, nothing is repaired, no time is claimed to go down. The team starts a one-month lost-time log (no totals, no types).
   Props are held by the hand that carries them. People who cross each other use the front lane (y 900), so nobody walks through anybody.
   Every cue is a spoken word (words come from the voice alignment, so cues are the script's own Thai). */
(() => {
  const CF = window.CF, KIT = window.KIT, K = CF.K, { seg, lerp } = K, R = window.RIG, INK = '#1D2430', at = R.at, kf = R.kf, put = CF.put;
  const HEARD = KIT.HEARD, q = (h, c) => h.querySelector(c), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const FLOOR = 820, FRONT = 900, FS = 1.0;
  const DESK = 680, STOVEX = 1405, PASSX = 1700, TABLEX = 2060, OFFB = 42, OFFX = STOVEX + OFFB;
  const ez = K.eio;

  // ------------------------------------------------------------------------------------------------ the cast (central reference, scale 1.00)
  const CC = window.CENTRAL_CAST;
  const CAST = { ow: CC.owner, hs: CC.lead, ck: CC.chef, wt: CC.waiter_a };
  const person = (k) => R.personSVG(k, CAST[k]);
  const mkPeople = (host, keys) => { const o = {}; keys.forEach((k) => { o[k] = new R.Person(host, k); }); return o; };
  const hand = (p, i, wx, wy, b) => { const l = p.toL(wx, wy); return p.reach(i, l[0], l[1], b === undefined ? 1 : b); };
  const gaze = (p, tx, ty) => { const s = p.st, dx = (tx - s.x) * s.flip, dy = ty - (s.y - 318 * s.s); p.look(clamp(dx / 260, -1, 1), clamp(dy / 260, -1, 1)); };
  const idle = (p, t, k) => { const w = Math.sin(t * 1.7 + (k || 0)) * 3; p.rest(0, w); p.rest(1, -w); };
  const stand = (p, x, y, flip, t, k) => p.place(x, y, { flip, s: FS, bob: Math.sin(t * 2.1 + (k || 0)) * 2.5 });
  const step = (p, x, y, flip, mov, t) => { p.place(x, y, { flip, s: FS, bob: mov ? -Math.abs(Math.sin(t * 12)) * 5 : 0 }); p.walk(t * 13, mov ? 26 : 0); };
  // chest point in front of a person (where a held prop sits)
  const chest = (p, dx, dy) => [p.st.x + p.st.flip * (dx || 70), p.st.y - (dy || 170)];
  // a trip from home to a working spot and back: [a0, a1] going, [b0, b1] coming back; lane = true dips into the front lane (y 900) halfway, so the walker passes in front of whoever stands between
  const trip = (p, t, hx, sx, a0, a1, b0, b1, lane, faceAt) => {
    const g = seg(t, a0, a1), b = seg(t, b0, b1), back = t >= b0, k = back ? b : g, x = back ? lerp(sx, hx, ez(b)) : lerp(hx, sx, ez(g));
    const mov = k > 0 && k < 1, y = lane && mov ? FLOOR + (FRONT - FLOOR) * Math.sin(Math.PI * k) : FLOOR;
    const dir = back ? Math.sign(hx - sx) : Math.sign(sx - hx), fl = mov ? (dir || 1) : (g >= 1 && !back ? faceAt : null);
    step(p, x, y, fl === null ? (dir === 0 ? 1 : -dir) : fl, mov, t);
    return { x, mov, there: g >= 1 && t < b0, home: (t < a0) || b >= 1 };
  };
  const T0 = (el, v) => { el.style.opacity = (+v).toFixed(2); };

  // ------------------------------------------------------------------------------------------------ text width (Thai marks above/below a letter take no width)
  const tw = (s, fs) => [...s].filter((ch) => !/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(ch)).length * fs * 0.56;
  const txt = (x, y, s, fs, fill, anchor, extra) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + fs + '" font-weight="700" fill="' + (fill || INK) + '"' + (extra || '') + '>' + s + '</text>';
  const pill = (c, s, fs, fill, ink, x, y) => { const w = tw(s, fs) + fs * 1.3, h = fs * 1.6; return '<g class="' + c + '"' + (x !== undefined ? ' transform="translate(' + x + ' ' + y + ')"' : '') + '><rect x="' + (-w / 2) + '" y="' + (-h / 2) + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="4"/>' + txt(0, fs * 0.36, s, fs, ink) + '</g>'; };

  // ------------------------------------------------------------------------------------------------ the shop (the same in every scene)
  const svgOpen = (W, H, body) => '<svg class="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:hidden">' + body + '</svg>';
  const sec = (self, W, H, body) => { self.W = W; self.H = H; self.V = H > W; return svgOpen(W, H, body); };
  const finish = (host, self) => { self.svg = q(host, 'svg.w'); };
  // 9:16 sits a little closer and lower than written, so faces and hands are larger above the bottom safe zone
  const camSet = (self, t, desk, mob) => { const c = kf(t, self.V ? mob : desk); R.camSet(self.svg, self.V, self.W, self.H, c[0], c[1] + (self.V ? 30 : 0), c[2] * (self.V ? 1.1 : 1)); };

  // the shop drawn as in episode 1 (clips/5-whys-90/case/scenes.js): back room past the post at 2290 (starts at 2300, not 2310, closing a 10 px floor seam), booking board (960, 330) with the booking book
  // on a bracket under it (1010, 452), wall calendar, prep rack 978-1142 (shelves 596 / 696 / 790), stove 1405 (left burner lit with the pan, right burner off),
  // pass 1700 "จุดส่ง", order pad on the desk, log table 2060. Episode 3 adds only the wall clock and its own props.
  const BOARDX = 960, BOARDY = 330, BOOKX = 1010, BOOKY = 452, PADX = 585;
  const RACK6 = [[1010, 596], [1060, 596], [1110, 596], [1010, 696], [1060, 696], [1110, 696]], GAP = 2;
  const wallCal = (c) => '<g class="' + c + '"><rect x="-46" y="-56" width="92" height="112" rx="8" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><rect x="-46" y="-56" width="92" height="26" rx="8" fill="#E5402F" stroke="' + INK + '" stroke-width="5"/><text y="16" text-anchor="middle" font-size="26" font-weight="700" fill="' + INK + '">เสาร์</text></g>';
  const bookSVG = (c) => '<g class="' + c + '"><g class="' + c + '-c"><rect x="-22" y="-30" width="44" height="60" rx="5" fill="#2B7A4B" stroke="' + INK + '" stroke-width="4"/><rect x="-22" y="-30" width="9" height="60" fill="' + INK + '"/><text x="4" y="7" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">จอง</text></g>' +
    '<g class="' + c + '-o" opacity="0"><path d="M0 -24 Q-24 -32 -46 -26 V28 Q-24 22 0 30 Z M0 -24 Q24 -32 46 -26 V28 Q24 22 0 30 Z" fill="#FFF4E3" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><path d="M-36 -10 H-10 M-36 2 H-12 M-36 14 H-16 M10 -10 H36 M12 2 H36" stroke="#B9AFA2" stroke-width="4" stroke-linecap="round"/></g></g>';
  const bookOpen = (host, open) => { T0(q(host, '.bk-c'), open ? 0 : 1); q(host, '.bk-o').setAttribute('opacity', open ? 1 : 0); };
  const clockSVG = (c) => '<g class="' + c + '"><circle r="46" fill="#fff" stroke="' + INK + '" stroke-width="6"/>' + [0, 90, 180, 270].map((a) => '<rect x="-2.5" y="-41" width="5" height="9" rx="2.5" fill="' + INK + '" transform="rotate(' + a + ')"/>').join('') +
    '<line class="' + c + '-h" x1="0" y1="0" x2="0" y2="-22" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><line class="' + c + '-m" x1="0" y1="0" x2="0" y2="-34" stroke="#E5402F" stroke-width="5" stroke-linecap="round"/><circle r="5" fill="' + INK + '"/></g>';
  // the rack with full boxes; one top slot is empty (dashed): "no prep for the best seller" is looked at here
  const shelfSVG = (c) => { let o = '<g class="' + c + '"><rect x="984" y="556" width="10" height="264" rx="4" fill="#8E99A8" stroke="' + INK + '" stroke-width="3"/><rect x="1126" y="556" width="10" height="264" rx="4" fill="#8E99A8" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="978" y="596" width="164" height="10" rx="4" fill="#B9C2CE" stroke="' + INK + '" stroke-width="3"/><rect x="978" y="696" width="164" height="10" rx="4" fill="#B9C2CE" stroke="' + INK + '" stroke-width="3"/><rect x="978" y="790" width="164" height="10" rx="4" fill="#B9C2CE" stroke="' + INK + '" stroke-width="3"/>';
    RACK6.forEach((b, i) => { if (i !== GAP) o += '<g transform="translate(' + b[0] + ' ' + b[1] + ')">' + R.box(46, 40, i % 2 ? '#E2B57A' : '#D9A86C') + '</g>'; });
    const g = RACK6[GAP]; return o + '<rect class="' + c + '-gap" x="' + (g[0] - 23) + '" y="' + (g[1] - 40) + '" width="46" height="40" rx="5" fill="none" stroke="#8E99A8" stroke-width="3" stroke-dasharray="6 5"/><rect class="' + c + '-hl" x="' + (g[0] - 31) + '" y="' + (g[1] - 48) + '" width="62" height="56" rx="8" fill="none" stroke="#E5402F" stroke-width="5" opacity="0"/></g>'; };
  const stoveSVG = (c) => '<g class="' + c + '"><rect x="-90" y="-50" width="180" height="50" rx="8" fill="#4A5260" stroke="' + INK + '" stroke-width="5"/><circle cx="-50" cy="-24" r="9" fill="#2A2F3A"/><circle cx="-18" cy="-24" r="9" fill="#2A2F3A"/>' +
    '<rect class="' + c + '-kn" x="-53" y="-34" width="6" height="20" rx="3" fill="#C9D1DB"/><ellipse cx="-34" cy="-52" rx="34" ry="7" fill="#2A2F3A"/><ellipse cx="42" cy="-52" rx="30" ry="6" fill="#2A2F3A"/>' +
    '<g class="' + c + '-fl" transform="translate(0 -52)"><path d="M-22 -2 q-6 -22 6 -30 q2 14 10 18 q4 -10 2 -20 q16 12 8 32 Z" fill="#FFB32B" stroke="#E5402F" stroke-width="3"/></g>' +
    '<g class="' + c + '-pan" transform="translate(-6 -56)"><ellipse cx="0" cy="0" rx="46" ry="11" fill="#6B7280" stroke="' + INK + '" stroke-width="4"/><rect x="40" y="-5" width="54" height="9" rx="4" fill="#3A4258"/><ellipse cx="0" cy="-5" rx="30" ry="8" fill="#E8A94A"/></g>' +
    '<ellipse class="' + c + '-off" cx="' + OFFB + '" cy="-54" rx="42" ry="18" fill="none" stroke="#E5402F" stroke-width="6" stroke-dasharray="10 7" opacity="0"/></g>';
  const passSVG = () => '<g transform="translate(' + PASSX + ' 700)"><rect x="-96" y="0" width="192" height="18" rx="6" fill="#B98B5E" stroke="' + INK + '" stroke-width="5"/><rect x="-80" y="18" width="14" height="102" fill="#8E6A44"/><rect x="66" y="18" width="14" height="102" fill="#8E6A44"/></g>' +
    '<g transform="translate(' + PASSX + ' 560)"><rect x="-66" y="-28" width="132" height="54" rx="10" fill="#FFE680" stroke="' + INK + '" stroke-width="5"/>' + txt(0, 12, 'จุดส่ง', 34) + '</g>';
  const tableSVG = () => '<g transform="translate(' + TABLEX + ' 740)"><rect x="-96" y="0" width="192" height="16" rx="6" fill="#C7791A" stroke="' + INK + '" stroke-width="5"/><rect x="-78" y="16" width="14" height="144" fill="#8E5A18"/><rect x="64" y="16" width="14" height="144" fill="#8E5A18"/></g>';
  const orderPad = () => '<g transform="translate(' + PADX + ' 640)"><rect x="-34" y="-14" width="68" height="14" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path d="M-24 -7 H20" stroke="#B9AFA2" stroke-width="3"/></g>';
  const stations = () => R.shopBG(0) +
    '<rect x="2300" y="-1500" width="3010" height="2060" fill="#E8DEC9"/><rect x="2300" y="560" width="3010" height="260" fill="#DED0B6"/><rect x="2300" y="808" width="3010" height="16" fill="#B9A98C"/><rect x="2300" y="820" width="3010" height="1500" fill="#CDBFA6"/>' +
    '<g transform="translate(' + BOARDX + ' ' + BOARDY + ')"><rect x="-104" y="-76" width="208" height="152" rx="10" fill="#C99A62" stroke="' + INK + '" stroke-width="6"/><rect x="-92" y="-64" width="184" height="128" rx="4" fill="#E9CFA3"/>' +
    '<rect x="-80" y="-54" width="62" height="78" rx="3" fill="#fff" stroke="#B9AFA2" stroke-width="3" transform="rotate(-3)"/><path d="M-72 -36 H-28 M-72 -22 H-30 M-72 -8 H-34" stroke="#B9AFA2" stroke-width="4"/><circle cx="-50" cy="-52" r="6" fill="#E5402F"/>' +
    '<rect x="4" y="-50" width="72" height="54" rx="3" fill="#FFF4E3" stroke="#B9AFA2" stroke-width="3" transform="rotate(3)"/><path d="M14 -34 H64 M14 -20 H58" stroke="#B9AFA2" stroke-width="4"/><circle cx="40" cy="-46" r="6" fill="#2B7A4B"/></g>' +
    '<rect x="' + (BOOKX - 40) + '" y="' + (BOOKY + 28) + '" width="80" height="10" rx="4" fill="#8E6A44" stroke="' + INK + '" stroke-width="3"/><g transform="translate(' + BOOKX + ' ' + BOOKY + ')">' + bookSVG('bk') + '</g>' +
    '<g transform="translate(760 300)">' + wallCal('wc') + '</g><g transform="translate(1240 236)">' + clockSVG('clk') + '</g>' + shelfSVG('sh') +
    passSVG() + '<g transform="translate(' + STOVEX + ' 640)">' + stoveSVG('stv') + '</g>' + orderPad() + tableSVG();

  // ------------------------------------------------------------------------------------------------ the fishbone board: episode 1's team board on the wall above the log table (centre x 2060, white, grey frame and ledge),
  // enlarged from 300x190 to 580x350 so six sides and six notes stay readable in 9:16; its top sits at y 350 so standing people can still reach the top notes
  const BL = 1770, BR = 2350, BT = 350, BB = 700, SY = 535, SX0 = 1812, SX1 = 2212, RX = [1915, 2050, 2185];
  const SIDES = ['คน', 'วิธีทำงาน', 'เครื่องมือ', 'ข้อมูล·วัตถุดิบ', 'สภาพแวดล้อม', 'การวัดผล'];
  const NOTES = [['คนล้างจาน', 'ไม่พอ'], ['ทำทีละโต๊ะ', 'ไม่ทำเป็นชุด'], ['เตาใช้ได้', 'ไม่ครบทุกหัว'], ['ไม่เตรียมของ', 'เมนูขายดี'], ['ครัวร้อน', 'หน้าร้านแน่น'], ['จับเวลา', 'แค่ตอนสั่ง']];
  const NCOL = ['#FFE680', '#BFD6F2', '#F7C6BD', '#BFE5CC', '#FFE680', '#BFD6F2'];
  const boneTop = (i) => i < 3, rxOf = (i) => RX[i % 3];
  const boneEnd = (i) => [rxOf(i) - 70, boneTop(i) ? 425 : 645], labelAt = (i) => [rxOf(i) - 60, boneTop(i) ? 402 : 674], noteAt = (i) => [rxOf(i) - 35, boneTop(i) ? 480 : 592];
  const noteSVG = (c, i) => '<g class="' + c + '"><rect x="-58" y="-28" width="116" height="56" rx="4" fill="' + NCOL[i] + '" stroke="' + INK + '" stroke-width="3"/>' + txt(-4, -4, NOTES[i][0], 15) + txt(-4, 18, NOTES[i][1], 15) +
    '<g class="' + c + '-q" transform="translate(50 -24)"><circle r="13" fill="#E5402F" stroke="' + INK + '" stroke-width="3"/>' + txt(0, 7, '?', 20, '#fff') + '</g></g>';
  const magSVG = (c) => '<g class="' + c + '"><circle r="16" fill="#FFC21A" stroke="' + INK + '" stroke-width="4"/><circle cx="-2" cy="-2" r="7" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M3 3 L9 9" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/></g>';
  const logCard = (c) => '<g class="' + c + '"><rect x="-50" y="-32" width="100" height="64" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path d="M-38 -16 H8 M-38 0 H8 M-38 16 H8" stroke="#B9AFA2" stroke-width="4"/><ellipse cx="28" cy="0" rx="18" ry="15" fill="none" stroke="#E5402F" stroke-width="4"/>' + txt(28, 8, '32', 20, '#E5402F') + '</g>';
  const targetCard = (c) => '<g class="' + c + '"><rect x="-50" y="-23" width="100" height="46" rx="8" fill="#BFE5CC" stroke="' + INK + '" stroke-width="4"/><path d="M-36 14 V-14 L-18 -8 L-36 -2" fill="#2B7A4B" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + txt(10, 9, 'เป้า 20', 20) + '</g>';
  // clip ids must be unique in the page (every scene draws its own board)
  let UID = 0;
  const boardSVG = (c) => {
    const u = c + '-u' + (++UID);
    let o = '<g class="' + c + '"><rect x="' + BL + '" y="' + BT + '" width="' + (BR - BL) + '" height="' + (BB - BT) + '" rx="10" fill="#fff" stroke="#8E99A8" stroke-width="10"/><rect x="' + BL + '" y="' + BB + '" width="' + (BR - BL) + '" height="10" rx="4" fill="#8E99A8"/>' +
      '<defs>' + [0, 1, 2].map((i) => '<clipPath id="' + u + '-c' + i + '"><rect class="' + c + '-cr' + i + '" x="2216" y="' + [492, 522, 562][i] + '" width="0" height="' + [30, 40, 30][i] + '"/></clipPath>').join('') + '</defs>';
    for (let i = 0; i < 6; i++) { const e = boneEnd(i); o += '<path class="' + c + '-g' + i + '" d="M' + rxOf(i) + ' ' + SY + ' L' + e[0] + ' ' + e[1] + '" stroke="#B9AFA2" stroke-width="4" stroke-dasharray="8 8" opacity="0"/><path class="' + c + '-b' + i + '" d="M' + rxOf(i) + ' ' + SY + ' L' + e[0] + ' ' + e[1] + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100"/>'; }
    o += '<path class="' + c + '-sp" d="M' + SX0 + ' ' + SY + ' H' + SX1 + '" stroke="' + INK + '" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100"/><path class="' + c + '-tl" d="M' + SX0 + ' ' + SY + ' L1782 498 M' + SX0 + ' ' + SY + ' L1782 572" stroke="' + INK + '" stroke-width="7" stroke-linecap="round" fill="none" opacity="0"/>' +
      '<path class="' + c + '-hf" d="M2212 475 H2276 Q2336 475 2336 535 Q2336 595 2276 595 H2212 Z" fill="#FFF4E3" opacity="0"/><path class="' + c + '-hd" d="M2212 475 H2276 Q2336 475 2336 535 Q2336 595 2276 595 H2212 Z" fill="none" stroke="#E5402F" stroke-width="6" pathLength="100" stroke-dasharray="0 100"/>' +
      '<g clip-path="url(#' + u + '-c0)">' + txt(2272, 515, 'รอเฉลี่ย', 18) + '</g><g clip-path="url(#' + u + '-c1)">' + txt(2272, 552, '32 นาที', 26, '#E5402F') + '</g><g clip-path="url(#' + u + '-c2)">' + txt(2272, 584, 'เป้า 20', 18, '#2B7A4B') + '</g>';
    for (let i = 0; i < 6; i++) o += pill(c + '-l' + i, SIDES[i], 17, INK, '#fff');
    for (let i = 0; i < 6; i++) o += noteSVG(c + '-n' + i, i) + magSVG(c + '-m' + i);
    o += logCard(c + '-log') + targetCard(c + '-tg');
    return o + '</g>';
  };
  // the board elements of one scene, and a setter for the state the board is in
  const boardEls = (host, c) => { const g = (s) => q(host, '.' + c + s), E = { root: g(''), sp: g('-sp'), tl: g('-tl'), hd: g('-hd'), hf: g('-hf'), cr: [0, 1, 2].map((i) => g('-cr' + i)), log: g('-log'), tg: g('-tg') };
    ['g', 'b', 'l', 'n', 'm'].forEach((k) => { E[k] = [0, 1, 2, 3, 4, 5].map((i) => g('-' + k + i)); }); E.q = E.n.map((n) => q(n, '.' + c + '-n' + E.n.indexOf(n) + '-q')); return E; };
  const line = (el, k) => { el.setAttribute('stroke-dasharray', (clamp(k, 0, 1) * 100).toFixed(1) + ' 100'); el.style.opacity = k > 0.005 ? 1 : 0; };
  const HW = [96, 112, 88];
  const writeHead = (E, i, k) => E.cr[i].setAttribute('width', (clamp(k, 0, 1) * HW[i] + (k > 0 ? 2 : 0)).toFixed(1));
  // full board as at the end of a scene: o.upto = 'head' | 'bones' | 'notes'; picks marks the three notes chosen to check
  const boardDone = (E, t, o) => {
    line(E.sp, 1); T0(E.tl, 1); line(E.hd, 1); T0(E.hf, 1); [0, 1, 2].forEach((i) => writeHead(E, i, 1));
    put(E.log, 2280, 652, 1, -3, 99, 0); T0(E.log, 1); put(E.tg, 2280, 440, 1, 2, 99, 0); T0(E.tg, 1);
    for (let i = 0; i < 6; i++) {
      const b = o.upto !== 'head', n = o.upto === 'notes'; E.g[i].setAttribute('opacity', 0); line(E.b[i], b ? 1 : 0);
      const la = labelAt(i); put(E.l[i], la[0], la[1], 1, 0, 99, 0); T0(E.l[i], b ? 1 : 0);
      const na = noteAt(i); put(E.n[i], na[0], na[1], 1, (i % 2 ? 2 : -2), 99, 0); T0(E.n[i], n ? 1 : 0);
      const pk = o.picks && o.picks.includes(i); put(E.m[i], na[0] - 52, na[1] - 22, 1, 0, 99, 0); T0(E.m[i], pk ? 1 : 0);
    }
  };
  const PICKS = [2, 3, 5];

  // ------------------------------------------------------------------------------------------------ small props
  const penSVG = (c) => '<g class="' + c + '"><path d="M0 0 L-8 -46" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/><path d="M0 0 L-1.5 -10" stroke="#E5402F" stroke-width="8" stroke-linecap="round"/></g>';
  const clipboard = (c) => '<g class="' + c + '"><rect x="-38" y="-52" width="76" height="104" rx="8" fill="#B98B5E" stroke="' + INK + '" stroke-width="5"/><rect x="-28" y="-40" width="56" height="86" rx="4" fill="#fff"/><path d="M-18 -22 H18 M-18 -4 H18 M-18 14 H10" stroke="#B9AFA2" stroke-width="4"/><rect x="-14" y="-58" width="28" height="14" rx="5" fill="#8E99A8" stroke="' + INK + '" stroke-width="4"/></g>';
  const padSVG = (c) => '<g class="' + c + '"><rect x="-22" y="-22" width="44" height="44" rx="3" fill="#FFE680" stroke="' + INK + '" stroke-width="3"/><path d="M-12 -6 H12 M-12 6 H6" stroke="#B9AFA2" stroke-width="3"/></g>';
  const queueCard = (c) => '<g class="' + c + '"><rect x="-80" y="-52" width="160" height="104" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' + txt(0, -12, 'รอเฉลี่ย', 22) + txt(0, 30, '32 นาที', 34, '#E5402F') + '</g>';
  const stampSVG = (c) => '<g class="' + c + '"><rect x="-10" y="-58" width="20" height="34" rx="8" fill="#8E5A18" stroke="' + INK + '" stroke-width="4"/><rect x="-30" y="-26" width="60" height="24" rx="5" fill="#5A6270" stroke="' + INK + '" stroke-width="4"/><rect x="-32" y="-4" width="64" height="10" rx="3" fill="#2B7A4B"/></g>';
  const ticket2 = (c, a, mark) => '<g class="' + c + '"><rect x="-46" y="-34" width="92" height="68" rx="8" fill="#FFF4E3" stroke="' + INK + '" stroke-width="4"/>' + txt(-10, 8, a, 22) +
    (mark === 'ok' ? '<path d="M18 0 l8 9 l14 -18" fill="none" stroke="#2B7A4B" stroke-width="6" stroke-linecap="round"/>' : '<g class="' + c + '-q" transform="translate(30 0)"><circle r="14" fill="#E5402F" stroke="' + INK + '" stroke-width="3"/>' + txt(0, 8, '?', 22, '#fff') + '</g>') + '</g>';
  // the "waiting for data" list the owner pins beside the board: three checks, every box empty
  const COLX = 2560, COLY = 560, COLROWS = ['ดูเตา', 'ดูของ', 'เทียบเวลา'];
  const colSVG = (c) => { let o = '<g class="' + c + '"><rect x="-76" y="-140" width="152" height="280" rx="10" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><path d="M-76 -96 V-130 Q-76 -140 -66 -140 H66 Q76 -140 76 -130 V-96 Z" fill="' + INK + '"/>' + txt(0, -108, 'รอข้อมูล', 22, '#fff');
    COLROWS.forEach((s, i) => { const y = -52 + i * 70; o += '<g class="' + c + '-r' + i + '"><rect x="-62" y="' + (y - 15) + '" width="28" height="28" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + txt(-24, y + 7, s, 18, INK, 'start') + '</g>'; });
    return o + '</g>'; };
  // desk corner (episode 3's last two scenes): the lost-time log on its stand, and a one-month calendar
  const FORMX = 845, FORMY = 515, CALX = 626, CALY = 535;
  const formSVG = (c) => { let o = '<g class="' + c + '"><rect x="-6" y="100" width="12" height="8" fill="#5A6270"/><rect x="-95" y="-105" width="190" height="210" rx="10" fill="#B98B5E" stroke="' + INK + '" stroke-width="5"/><rect x="-85" y="-92" width="170" height="190" rx="4" fill="#fff"/>' +
      '<rect class="' + c + '-hc" x="-38" y="-62" width="74" height="158" fill="#FFE680" opacity="0"/>' + txt(0, -68, 'บันทึกเวลาที่เสีย', 15) + txt(-60, -44, 'วันที่', 13) + txt(-1, -44, 'เกิดอะไร', 13) + txt(60, -44, 'นาที', 13) +
      '<path d="M-38 -58 V92 M36 -58 V92" stroke="#B9AFA2" stroke-width="3"/>';
    for (let r = 0; r < 5; r++) { const y = -34 + r * 26; o += '<path d="M-80 ' + (y + 12) + ' H80" stroke="#D9D2C4" stroke-width="3"/><path class="' + c + '-s' + r + '" d="M-74 ' + y + ' q5 -6 10 0 t10 0 t10 0 M-30 ' + y + ' q6 -7 12 0 t12 0 t12 0 t12 0 M44 ' + y + ' q5 -6 10 0 t10 0" fill="none" stroke="#245FA6" stroke-width="3" stroke-linecap="round" opacity="0"/>'; }
    return o + '</g>'; };
  const calSVG = (c) => { let o = '<g class="' + c + '"><rect x="-80" y="-86" width="160" height="172" rx="10" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><path d="M-80 -54 V-76 Q-80 -86 -70 -86 H70 Q80 -86 80 -76 V-54 Z" fill="#E5402F"/>' + txt(0, -62, '1 เดือน', 18, '#fff');
    for (let i = 0; i < 35; i++) { const x = -70 + (i % 7) * 20, y = -46 + Math.floor(i / 7) * 25; o += '<rect class="' + c + '-d' + i + '" x="' + x + '" y="' + y + '" width="17" height="21" rx="3" fill="' + (i < 30 ? '#fff' : '#EFE6D6') + '" stroke="#B9AFA2" stroke-width="2"/>' + (i < 30 ? '<circle class="' + c + '-x' + i + '" cx="' + (x + 8.5) + '" cy="' + (y + 10.5) + '" r="5" fill="#245FA6" opacity="0"/>' : ''); }
    return o + '<circle class="' + c + '-ring" cx="-61.5" cy="-35.5" r="15" fill="none" stroke="#E5402F" stroke-width="4" pathLength="100" stroke-dasharray="0 100"/></g>'; };
  const cell = (i) => [CALX - 61.5 + (i % 7) * 20, CALY - 35.5 + Math.floor(i / 7) * 25];
  const bubble = (c, s) => R.bubble(c, s, 34, '#fff', 1);
  const flames = (host, t) => { q(host, '.stv-fl').style.opacity = (0.8 + 0.2 * Math.sin(t * 17)).toFixed(2); };
  const setClock = (host, m) => { q(host, '.clk-m').setAttribute('transform', 'rotate(' + (m * 6).toFixed(1) + ')'); q(host, '.clk-h').setAttribute('transform', 'rotate(' + (m * 0.5 + 360).toFixed(1) + ')'); };
  // a pinning arm: from chest to the target over [pin - 0.35, pin], held there until pin + 0.25; returns the hand
  const pinArm = (p, t, tgt, pin) => { const c = chest(p), k = ez(seg(t, pin - 0.35, pin)); if (t > pin + 0.3) { p.rest(1, 0); return null; } return hand(p, 1, lerp(c[0], tgt[0], k), lerp(c[1], tgt[1], k), 1); };

  // =========================================================================================== 1 argue: bookings were checked, the wait is still 32 minutes; the chef blames the stove, the waiter blames people; the lead stops it, the owner brings the board
  CF.scenes.argue = {
    init(host, api) {
      const T = HEARD(api, 'argue'), W = api.W, H = api.H, L = KIT.LAY(W, H);
      this.C = { book: T('เช็กยอดจอง'), wait: T('รอเฉลี่ย'), stove: T('เพราะเตา'), ppl: T('เพราะคน'), stop: T('หยุดเถียง'), lay: T('ลองวาง') };
      const body = stations() + boardSVG('fb') + person('ow') + person('ck') + person('wt') + person('hs') + queueCard('qc') + clipboard('cbd') + penSVG('pn') + bubble('b1', 'เตา!') + bubble('b2', 'คน!');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + CF.tape(L, 'ag-tape')); finish(host, this); this.P = mkPeople(host, ['ow', 'ck', 'wt', 'hs']); this.host = host; this.L = L;
      this.B = boardEls(host, 'fb'); this.E = {}; ['qc', 'cbd', 'pn', 'b1', 'b2', 'ag-tape'].forEach((k) => { this.E[k] = q(host, '.' + k); });
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, B = this.B, host = this.host, { ow, ck, wt, hs } = P;
      camSet(this, t, [[0, 1080, 520, 1.25], [C.wait + 0.2, 1080, 520, 1.25], [C.wait + 1.0, 1300, 520, 1.25], [C.stop - 0.2, 1380, 520, 1.25], [C.stop + 0.6, 1640, 520, 1.15], [C.lay + 0.6, 1960, 520, 1.1]],
        [[0, 990, 560, 1.5], [C.wait - 0.2, 990, 560, 1.5], [C.wait + 0.5, 1470, 560, 1.5], [C.stop - 0.2, 1470, 560, 1.5], [C.stop + 0.5, 1760, 560, 1.5], [C.lay + 0.2, 1900, 560, 1.5], [C.lay + 1.2, 2060, 560, 1.5]]);
      E['ag-tape'].style.opacity = seg(t, 0.05, 0.3).toFixed(2); E['ag-tape'].style.transform = 'translate(' + (this.L.tx - 120) + 'px,' + this.L.tapeY + 'px) rotate(-3deg)';
      flames(host, t); q(host, '.stv-off').style.opacity = 0; setClock(host, 22 + t * 0.05);
      // the blank team board hangs on the wall above the table; on "let's put" the owner walks up to it and taps it
      const sl = ez(seg(t, C.lay, C.lay + 1.1));
      boardDone(B, t, { upto: 'head' }); line(B.sp, 0); T0(B.tl, 0); line(B.hd, 0); T0(B.hf, 0); [0, 1, 2].forEach((i) => writeHead(B, i, 0)); T0(B.log, 0); T0(B.tg, 0);
      const tap = t > C.lay + 1.0;
      step(ow, 2620 - 200 * sl, FLOOR, -1, sl > 0 && sl < 1, t);
      if (tap) { hand(ow, 1, BR - 14, 500 + Math.sin(seg(t, C.lay + 1.0, C.lay + 1.8) * Math.PI * 4) * 8, 1); ow.rest(0, 0); } else idle(ow, t, 0);
      gaze(ow, t < C.stop ? 1500 : 1750, 560); ow.face(t < C.stop ? 'worry' : 'smile', t < C.stop ? 1 : 0, 0);
      // the lead under the booking board opens the booking book and ticks her list, then walks along the front lane to the middle of the shop
      const walk = seg(t, C.wait + 0.6, C.stop - 0.25), hx = lerp(960, 1760, ez(walk)), hy = walk > 0 && walk < 1 ? lerp(FLOOR, FRONT, Math.min(1, walk * 4)) : (walk >= 1 ? FRONT : FLOOR);
      step(hs, hx, hy, 1, walk > 0 && walk < 1, t);
      const lb = hand(hs, 0, hs.st.x + 56, hs.st.y - 120, 1); put(E.cbd, lb[0] + 18, lb[1] - 8, 1, -8, 99, 0); T0(E.cbd, 1);
      bookOpen(host, t > C.book - 0.15 && t < C.book + 1.5);
      const ticking = t > C.book - 0.1 && t < C.book + 1.4;
      if (ticking) { const w = hand(hs, 1, hs.st.x + 66, hs.st.y - 170 + Math.sin(t * 22) * 3, 1); put(E.pn, w[0], w[1], 1, 24, 99, 0); T0(E.pn, 1); } else T0(E.pn, 0);
      if (!ticking) {
        if (t > C.stop - 0.1 && t < C.lay) hand(hs, 1, hs.st.x + 40, hs.st.y - 360, 1);
        else if (t >= C.lay) hand(hs, 1, hs.st.x + 160, hs.st.y - 250 + Math.sin(t * 5) * 6, 1);
        else hs.rest(1, 0);
      }
      gaze(hs, t < C.wait + 0.6 ? 960 : (t < C.stop ? 1450 : 2000), t < C.wait + 0.6 ? 330 : 520); hs.face(t < C.stop ? 'flat' : 'smile', 0, 0);
      // the chef stirs, then turns the argument to the stove (points at the burner that is off)
      stand(ck, 1330, FLOOR, 1, t, 3);
      const cPoint = t > C.stove - 0.15 && t < C.stop;
      if (cPoint) { hand(ck, 1, OFFX, 560 + Math.sin(t * 9) * 5, 1); ck.rest(0, 0); gaze(ck, 1600, 480); ck.face('open', 2, 0); }
      else { hand(ck, 1, STOVEX - 20 + Math.sin(t * 7) * 6, 582, 1); ck.rest(0, 0); gaze(ck, t < C.stove - 0.6 ? STOVEX : 1600, 560); ck.face(t > C.stop ? 'flat' : 'worry', t > C.stop ? 0 : 1, 0); }
      put(E.b1, 1330, 330, 1, 0, t, C.stove); T0(E.b1, (t > C.stove ? 1 : 0) * (1 - seg(t, C.stop, C.stop + 0.3)));
      // the waiter at the pass holds up the queue card ("average wait 32"), then blames short hands
      stand(wt, 1600, FLOOR, -1, t, 5);
      const up = seg(t, C.wait - 0.2, C.wait + 0.3) * (1 - seg(t, C.stop, C.stop + 0.4));
      if (up > 0) { const h = hand(wt, 1, wt.st.x - lerp(60, 80, up), wt.st.y - lerp(150, 300, up), 1); put(E.qc, h[0] - 10, h[1] - 52, 0.9, -3, 99, 0); T0(E.qc, 1); } else { wt.rest(1, 0); T0(E.qc, 0); }
      if (t > C.ppl - 0.1 && t < C.stop) hand(wt, 0, wt.st.x - 20, wt.st.y - 300, 1); else wt.rest(0, 0);
      gaze(wt, t < C.stop ? 1330 : 1760, 480); wt.face(t > C.ppl - 0.1 && t < C.stop ? 'open' : (t > C.stop ? 'flat' : 'worry'), t < C.stop ? 1 : 0, 0);
      put(E.b2, 1600, 330, 1, 0, t, C.ppl); T0(E.b2, (t > C.ppl ? 1 : 0) * (1 - seg(t, C.stop, C.stop + 0.3)));
    },
  };

  // homes around the board (scenes 2 to 4): chef far left, owner near left, lead near right, waiter far right
  const HOME = { ck: 1570, ow: 1690, hs: 2440, wt: 2580 };
  const boardCast = () => person('ow') + person('hs') + person('ck') + person('wt');

  // =========================================================================================== 2 head: "this is a fishbone": the owner draws the spine and writes the head; the lead pins the 32-minute log and the target card
  CF.scenes.head = {
    init(host, api) {
      const T = HEARD(api, 'head'), W = api.W, H = api.H;
      this.C = { fb: T('ฟิชโบน'), bone: T('ก้างปลา'), headw: T('เขียนปัญหา', 'ที่หัว'), avg: T('เวลารอเฉลี่ย'), tgt: T('เป้ายี่สิบ', 'เป้า') };
      const body = stations() + boardSVG('fb') + pill('ti', 'ฟิชโบน (Fishbone) · แผนภาพก้างปลา', 24, '#FFC21A', INK) + boardCast() + penSVG('pn') + logCard('hlog') + targetCard('htg');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); this.P = mkPeople(host, ['ow', 'hs', 'ck', 'wt']); this.host = host;
      this.B = boardEls(host, 'fb'); this.E = {}; ['ti', 'pn', 'hlog', 'htg'].forEach((k) => { this.E[k] = q(host, '.' + k); });
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, B = this.B, host = this.host, { ow, hs, ck, wt } = P;
      camSet(this, t, [[0, 2070, 545, 1.35], [C.fb + 0.6, 2070, 545, 1.35], [C.bone + 0.2, 2030, 555, 1.5], [C.headw + 0.2, 2170, 555, 1.6], [C.tgt + 1.0, 2170, 555, 1.6]],
        [[0, 2080, 540, 1.6], [C.bone, 2040, 550, 1.6], [C.headw + 0.2, 2120, 560, 1.6], [C.tgt + 1, 2120, 560, 1.6]]);
      flames(host, t); setClock(host, 23);
      boardDone(B, t, { upto: 'head' });
      put(E.ti, 2080, 350, 1, -2, t, C.fb);
      // spine (the owner walks along it with the marker), tail, head outline, then the three lines of the head
      const s1 = seg(t, C.bone, C.bone + 1.3), hd = seg(t, C.headw, C.headw + 1.1), w = [seg(t, C.avg, C.avg + 0.6), seg(t, C.avg + 0.6, C.avg + 1.4), seg(t, C.tgt, C.tgt + 0.6)];
      line(B.sp, s1); T0(B.tl, seg(t, C.bone + 1.3, C.bone + 1.5)); line(B.hd, hd); T0(B.hf, seg(t, C.headw + 1.0, C.headw + 1.3)); w.forEach((k, i) => writeHead(B, i, k));
      let pen = null;
      const toStart = seg(t, C.bone - 0.6, C.bone - 0.1);
      if (t < C.bone) { step(ow, lerp(HOME.ow, 1782, ez(toStart)), FLOOR, 1, toStart > 0 && toStart < 1, t); if (toStart > 0.6) pen = hand(ow, 1, SX0, SY, 1); else idle(ow, t, 0); }
      else if (t < C.bone + 1.3) { const px = lerp(SX0, SX1, s1); step(ow, px - 50, FLOOR, 1, true, t); pen = hand(ow, 1, px, SY, 1); }
      else {
        const bk = seg(t, C.tgt + 0.6, C.tgt + 1.2), sb = seg(t, C.bone + 1.3, C.bone + 1.6), wx = lerp(2182, 2140, ez(sb));
        step(ow, lerp(wx, RX[0] + 40, ez(bk)), FLOOR, bk > 0 ? -1 : 1, (bk > 0 && bk < 1) || (sb > 0 && sb < 1), t);
        if (bk > 0) { ow.rest(1, 0); } else if (hd > 0 && hd < 1) { const a = -Math.PI / 2 + hd * Math.PI * 2; pen = hand(ow, 1, 2294 + Math.cos(a) * 58, 565 + Math.sin(a) * 56, 1); }
        else { const wi = w.findIndex((k) => k > 0 && k < 1); if (wi >= 0) pen = hand(ow, 1, 2246 + w[wi] * HW[wi], [536, 572, 606][wi] + Math.sin(t * 30) * 2, 1); else { ow.rest(1, 0); } }
      }
      ow.rest(0, 0); if (pen) { put(E.pn, pen[0], pen[1], 1, 24, 99, 0); T0(E.pn, 1); } else T0(E.pn, 0);
      gaze(ow, pen ? pen[0] : 2100, pen ? pen[1] : 500); ow.face('flat', 0, 0);
      // the lead: holds the log card, pins it under the head while "32 minutes" is written; then the target card on "target twenty"
      const LX = 2410, ln = seg(t, C.avg - 0.2, C.avg + 0.2); step(hs, lerp(HOME.hs, LX, ez(ln)), FLOOR, -1, ln > 0 && ln < 1, t);
      const p1 = C.avg + 1.0, p2 = C.tgt + 0.6;
      if (t < p1 + 0.3) { const h = pinArm(hs, t, [2280, 652], p1); if (h && t < p1) { put(E.hlog, h[0], h[1] - 6, 1, -3, 99, 0); T0(E.hlog, 1); } else T0(E.hlog, 0); }
      else { T0(E.hlog, 0); if (t > C.tgt - 0.3) { const h = pinArm(hs, t, [2280, 440], p2); if (h && t < p2) { put(E.htg, h[0], h[1] - 6, 1, 2, 99, 0); T0(E.htg, 1); } else T0(E.htg, 0); } else { hs.rest(1, 0); T0(E.htg, 0); } }
      if (t < C.avg - 0.3) T0(E.htg, 0);
      hs.rest(0, 0); T0(B.log, t >= p1 ? 1 : 0); T0(B.tg, t >= p2 ? 1 : 0);
      gaze(hs, 2290, 560); hs.face('smile', 0, 0);
      stand(ck, HOME.ck, FLOOR, 1, t, 3); idle(ck, t, 3); gaze(ck, 2050, 560); ck.face('flat', 0, 0);
      stand(wt, HOME.wt, FLOOR, -1, t, 5); idle(wt, t, 5); gaze(wt, 2200, 560); wt.face('flat', 0, 0);
    },
  };

  // =========================================================================================== 3 bones: six sides, each bone drawn by the owner and labelled on its spoken word
  CF.scenes.bones = {
    init(host, api) {
      const T = HEARD(api, 'bones'), W = api.W, H = api.H;
      this.C = { six: T('หกด้าน'), L: [T('คน'), T('วิธีทำงาน'), T('เครื่องมือ'), T('ข้อมูลและวัตถุดิบ', 'ข้อมูล'), T('สภาพแวดล้อม'), T('การวัดผล', 'วัดผล')] };
      const body = stations() + boardSVG('fb') + boardCast() + penSVG('pn');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); this.P = mkPeople(host, ['ow', 'hs', 'ck', 'wt']); this.host = host;
      this.B = boardEls(host, 'fb'); this.pn = q(host, '.pn');
    },
    render(t) {
      const C = this.C, L = C.L, P = this.P, B = this.B, host = this.host, { ow, hs, ck, wt } = P;
      camSet(this, t, [[0, 2070, 555, 1.4], [L[0] - 0.5, 2010, 470, 1.75], [L[2] + 0.4, 2010, 470, 1.75], [L[3] - 0.2, 2010, 640, 1.75], [L[5] + 0.5, 2010, 640, 1.75], [L[5] + 1.3, 2070, 555, 1.4]],
        [[0, 2080, 560, 1.6], [L[0] - 0.5, 2000, 520, 1.9], [L[2] + 0.4, 2000, 520, 1.9], [L[3] - 0.2, 2000, 600, 1.9], [L[5] + 0.5, 2000, 600, 1.9], [L[5] + 1.3, 2080, 560, 1.6]]);
      flames(host, t); setClock(host, 24);
      boardDone(B, t, { upto: 'head' });
      // six dashed places appear on "six sides", then each bone is drawn solid just before its word and its label pops on the word
      for (let i = 0; i < 6; i++) {
        B.g[i].setAttribute('opacity', (seg(t, C.six + 0.3 + i * 0.12, C.six + 0.5 + i * 0.12) * (1 - seg(t, L[i] - 0.35, L[i]))).toFixed(2));
        line(B.b[i], seg(t, L[i] - 0.35, L[i]));
        const la = labelAt(i); put(B.l[i], la[0], la[1], 1, 0, t, L[i]); if (t < L[i]) T0(B.l[i], 0);
      }
      // the owner walks to each bone (top three, then bottom three) and draws it
      const spot = (i) => rxOf(i) + 40;
      let x = spot(0), mov = false, pen = null;
      for (let i = 1; i < 6; i++) { const m = seg(t, L[i] - 0.6, L[i] - 0.35); if (m > 0) { x = lerp(spot(i - 1), spot(i), ez(m)); mov = m < 1; } }
      const out = seg(t, L[5] + 0.4, L[5] + 1.3); if (out > 0) { x = lerp(spot(5), HOME.ow, ez(out)); mov = out < 1; }
      step(ow, x, FLOOR, out >= 1 ? 1 : -1, mov, t);
      const di = L.findIndex((a) => t > a - 0.4 && t < a + 0.15);
      if (di >= 0 && !mov) { const e = boneEnd(di), k = seg(t, L[di] - 0.35, L[di]); pen = hand(ow, 1, lerp(rxOf(di), e[0], k), lerp(SY, e[1], k), 1); }
      else if (out <= 0) { const h = hand(ow, 1, ow.st.x - 70, ow.st.y - 190, 1); put(this.pn, h[0], h[1], 1, -24, 99, 0); T0(this.pn, 1); } else ow.rest(1, 0);
      ow.rest(0, 0); if (pen) { put(this.pn, pen[0], pen[1], 1, -24, 99, 0); T0(this.pn, 1); } else if (out > 0) T0(this.pn, 0);
      gaze(ow, pen ? pen[0] : 2050, pen ? pen[1] : 560); ow.face('flat', 0, 0);
      // the others follow each new side with their eyes
      const cur = L.reduce((a, v, i) => (t > v - 0.2 ? i : a), 0), look = labelAt(cur);
      stand(hs, HOME.hs, FLOOR, -1, t, 1); idle(hs, t, 1); gaze(hs, look[0], look[1]); hs.face('smile', 0, 0);
      stand(ck, HOME.ck, FLOOR, 1, t, 3); idle(ck, t, 3); gaze(ck, look[0], look[1]); ck.face('flat', 0, 0);
      stand(wt, HOME.wt, FLOOR, -1, t, 5); idle(wt, t, 5); gaze(wt, look[0], look[1]); wt.face('flat', 0, 0);
    },
  };

  // =========================================================================================== 4 notes: everyone writes a doubt; six notes go up, each with a "?"; the chef pins the stove note under "tools"; still to check, not confirmed
  CF.scenes.notes = {
    init(host, api) {
      const T = HEARD(api, 'notes'), W = api.W, H = api.H;
      this.C = { jot: T('จดข้อสงสัย'), eg: T('เช่น'), stove: T('เตาใช้ได้', 'ใช้ได้ไม่ครบ'), prep: T('เตรียมของ'), time: T('จับเวลา'), chk: T('ยังต้องตรวจ'), notc: T('ไม่ใช่ยืนยัน', 'ยืนยัน') };
      let hn = ''; for (let i = 0; i < 6; i++) hn += noteSVG('hn' + i, i);
      const body = stations() + boardSVG('fb') + boardCast() + hn + padSVG('pd0') + padSVG('pd1') + padSVG('pd2') + padSVG('pd3') + penSVG('pn0') + penSVG('pn1') + penSVG('pn2') + penSVG('pn3') + stampSVG('stp');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); this.P = mkPeople(host, ['ow', 'hs', 'ck', 'wt']); this.host = host;
      this.B = boardEls(host, 'fb'); this.E = {}; ['hn0', 'hn1', 'hn2', 'hn3', 'hn4', 'hn5', 'pd0', 'pd1', 'pd2', 'pd3', 'pn0', 'pn1', 'pn2', 'pn3', 'stp'].forEach((k) => { this.E[k] = q(host, '.' + k); });
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, B = this.B, host = this.host, { ow, hs, ck, wt } = P;
      camSet(this, t, [[0, 2080, 560, 1.4], [C.chk - 0.4, 2080, 560, 1.4], [C.chk + 0.4, 2050, 560, 1.5]],
        [[0, 1720, 560, 1.6], [C.jot + 0.7, 1720, 560, 1.6], [C.jot + 1.5, 2060, 560, 1.6], [C.stove - 0.6, 2080, 560, 1.6], [C.prep - 0.3, 1980, 560, 1.6], [C.time - 0.6, 2110, 560, 1.6], [C.chk - 0.2, 2110, 560, 1.6], [C.chk + 0.5, 1900, 560, 1.6]]);
      flames(host, t); setClock(host, 25);
      boardDone(B, t, { upto: 'notes' });
      // who pins which note, and when (the doubts are written first, on "the team writes its doubts")
      const pins = [[0, 'ow', C.jot + 1.2], [1, 'hs', C.jot + 1.3], [4, 'hs', C.jot + 2.0], [2, 'ck', C.stove + 0.6], [3, 'ow', C.prep + 0.6], [5, 'wt', C.time + 0.8]];
      pins.forEach(([i, , pt]) => { T0(B.n[i], t >= pt ? 1 : 0); });
      const write = (p, k, i) => { const pd = hand(p, 1, p.st.x + p.st.flip * 64, p.st.y - 176, 1), pn = hand(p, 0, p.st.x + p.st.flip * 46 + Math.sin(t * 26 + i) * 6, p.st.y - 186, 1); put(E['pd' + i], pd[0] + p.st.flip * 14, pd[1] - 18, 1, 0, 99, 0); put(E['pn' + i], pn[0], pn[1], 1, 24 * p.st.flip, 99, 0); T0(E['pd' + i], k); T0(E['pn' + i], k); };
      const writing = t > C.jot - 0.1 && t < C.jot + 0.75;
      // a held note travels in the hand to its place
      const carry = (p, i, pt, from) => { if (t < from || t >= pt) { T0(E['hn' + i], 0); return false; } const h = pinArm(p, t, noteAt(i), pt); if (h) { put(E['hn' + i], h[0], h[1] - 4, 0.92, 0, 99, 0); T0(E['hn' + i], 1); } return true; };
      // owner: note 0 ("not enough dishwashers?"), then note 3 ("no prep for the best seller?"); later holds up a "checked" stamp and does not use it
      let busy = false;
      const o1 = trip(ow, t, HOME.ow, 1810, C.jot + 0.75, C.jot + 0.95, C.jot + 1.55, C.jot + 1.85, false, 1);
      if (t > C.prep - 0.5) trip(ow, t, HOME.ow, 1810, C.prep - 0.1, C.prep + 0.2, C.prep + 0.9, C.prep + 1.2, false, 1);
      if (carry(ow, 0, C.jot + 1.2, C.jot + 0.75)) busy = true; if (carry(ow, 3, C.prep + 0.6, C.prep - 0.1)) busy = true;
      void o1;
      const stamp = t > C.chk - 0.2 && t < C.notc + 1.0;
      if (writing) write(ow, 1, 0); else { T0(E.pd0, 0); T0(E.pn0, 0); }
      if (stamp) { const up = seg(t, C.chk - 0.2, C.chk + 0.3) * (1 - seg(t, C.notc + 0.3, C.notc + 0.9)), h = hand(ow, 1, ow.st.x + 70, ow.st.y - lerp(150, 300, up), 1); put(E.stp, h[0], h[1] + 4, 1, 0, 99, 0); T0(E.stp, 1 - seg(t, C.notc + 0.7, C.notc + 0.95)); }
      else { T0(E.stp, 0); if (!busy && !writing) ow.rest(1, 0); }
      if (!writing) ow.rest(0, 0);
      gaze(ow, 2000, 560); ow.face(t > C.notc ? 'flat' : 'smile', 0, t > C.notc && t < C.notc + 0.9 ? Math.sin((t - C.notc) * 18) * 7 : 0);
      // lead: notes 1 and 4
      trip(hs, t, HOME.hs, 2130, C.jot + 0.75, C.jot + 1.0, C.jot + 2.3, C.jot + 2.7, false, -1);
      const hb1 = carry(hs, 1, C.jot + 1.3, C.jot + 0.75), hb4 = carry(hs, 4, C.jot + 2.0, C.jot + 1.35), hb = hb1 || hb4;
      if (writing) write(hs, 1, 1); else { T0(E.pd1, 0); T0(E.pn1, 0); hs.rest(0, 0); if (!hb) hs.rest(1, 0); }
      gaze(hs, 2050, 560); hs.face(t > C.chk ? 'flat' : 'smile', 0, 0);
      // chef: note 2 (the stove) under "tools", by the front lane so he passes in front of the owner
      trip(ck, t, HOME.ck, 2060, C.eg, C.stove + 0.1, C.stove + 1.0, C.stove + 2.0, true, 1);
      const cb = carry(ck, 2, C.stove + 0.6, C.eg);
      if (writing) write(ck, 1, 2); else { T0(E.pd2, 0); T0(E.pn2, 0); ck.rest(0, 0); if (!cb) ck.rest(1, 0); }
      gaze(ck, 2100, 520); ck.face('flat', t > C.chk ? 1 : 0, 0);
      // waiter: note 5 (only the order time is timed), also by the front lane
      trip(wt, t, HOME.wt, 2250, C.time - 0.6, C.time + 0.3, C.time + 1.1, C.time + 1.9, true, -1);
      const wb = carry(wt, 5, C.time + 0.8, C.time - 0.6);
      if (writing) write(wt, 1, 3); else { T0(E.pd3, 0); T0(E.pn3, 0); wt.rest(0, 0); if (!wb) wt.rest(1, 0); }
      gaze(wt, 2100, 600); wt.face('flat', t > C.chk ? 1 : 0, 0);
      // "still to check": every "?" beats
      const beat = t > C.chk - 0.1 && t < C.notc + 1.4 ? 1 + 0.25 * Math.abs(Math.sin((t - C.chk) * 7)) : 1;
      B.q.forEach((e) => e.setAttribute('transform', 'translate(50 -24) scale(' + beat.toFixed(3) + ')'));
    },
  };

  // =========================================================================================== 5 pick: front-line staff choose three doubts to check; the team goes to look; the owner opens a "waiting for data" list; votes are not evidence
  CF.scenes.pick = {
    init(host, api) {
      const T = HEARD(api, 'pick'), W = api.W, H = api.H;
      this.C = { pick: T('ให้คนหน้างาน', 'คนหน้างาน'), follow: T('ตามไปเก็บข้อมูล', 'เก็บข้อมูล'), stove: T('ดูเตาจริง', 'ดูเตา'), prep: T('ดูการเตรียมของ', 'การเตรียมของ'), time: T('เทียบเวลา'), vote: T('อย่าใช้เสียงโหวต', 'เสียงโหวต') };
      const body = stations() + boardSVG('fb') + colSVG('col') + boardCast() + magSVG('hm') + clipboard('cbd') + penSVG('pn') + ticket2('ta', 'สั่ง', 'ok') + ticket2('tb', 'ได้', 'q') + colSVG('hcol');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); this.P = mkPeople(host, ['ow', 'hs', 'ck', 'wt']); this.host = host;
      this.B = boardEls(host, 'fb'); this.E = {}; ['col', 'hm', 'cbd', 'pn', 'ta', 'tb', 'hcol'].forEach((k) => { this.E[k] = q(host, '.' + k); });
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, B = this.B, host = this.host, { ow, hs, ck, wt } = P;
      const cutB = C.stove - 0.25, cutC = C.vote - 0.25, shot = t < cutB ? 'A' : (t < cutC ? 'B' : 'C');
      camSet(this, t, shot === 'A' ? [[0, 2080, 555, 1.4], [C.follow - 0.2, 2080, 555, 1.4], [C.follow + 0.4, 2180, 555, 1.35]] : shot === 'B' ? [[cutB, 1340, 540, 1.6], [C.prep - 0.25, 1340, 540, 1.6], [C.prep + 0.35, 1150, 540, 1.6], [C.time - 0.3, 1150, 540, 1.6], [C.time + 0.3, 880, 540, 1.6]] : [[cutC, 2140, 545, 1.3]],
        shot === 'A' ? [[0, 1800, 560, 1.6], [C.pick + 1.1, 1800, 560, 1.6], [C.pick + 1.6, 2060, 560, 1.6], [C.follow - 0.1, 2060, 560, 1.6], [C.follow + 0.4, 2480, 560, 1.6]] : shot === 'B' ? [[cutB, 1390, 560, 1.7], [C.prep - 0.25, 1390, 560, 1.7], [C.prep + 0.35, 1130, 560, 1.7], [C.time - 0.3, 1130, 560, 1.7], [C.time + 0.3, 830, 560, 1.7]] : [[cutC, 1700, 560, 1.6], [C.vote + 0.9, 1700, 560, 1.6], [C.vote + 1.5, 2480, 560, 1.6]]);
      flames(host, t); setClock(host, 26);
      // the three picked doubts get a magnifier sticker each, chosen with the chef and the waiter
      const st = [C.pick + 0.8, C.pick + 1.4, C.pick + 2.2], order = [2, 5, 3];
      boardDone(B, t, { upto: 'notes', picks: [] }); order.forEach((i, j) => T0(B.m[i], t >= st[j] ? 1 : 0));
      put(E.col, COLX, COLY, 1, 0, 99, 0); const pinC = C.follow + 0.5; T0(E.col, t >= pinC ? 1 : 0);
      for (let i = 0; i < 3; i++) q(host, '.col-r' + i).style.opacity = seg(t, pinC + 0.2 + i * 0.35, pinC + 0.4 + i * 0.35).toFixed(2);
      q(host, '.stv-off').style.opacity = 0; q(host, '.sh-hl').style.opacity = 0;
      T0(E.ta, 0); T0(E.tb, 0); T0(E.cbd, 0); T0(E.pn, 0); T0(E.hm, 0); T0(E.hcol, 0); [ow, hs, ck, wt].forEach((p) => p.show(1));
      if (shot === 'A') {
        // chef and waiter point at what they want checked; the lead sticks the magnifiers; the owner brings the list
        stand(ck, 1610, FLOOR, 1, t, 3); stand(wt, 1730, FLOOR, 1, t, 5);
        if (t > C.pick + 0.1 && t < C.pick + 1.2) hand(ck, 1, ck.st.x + 140, ck.st.y - 300, 1); else ck.rest(1, 0); ck.rest(0, 0); gaze(ck, 2155, 510); ck.face('smile', 0, 0);
        if (t > C.pick + 0.7 && t < C.pick + 1.8) hand(wt, 1, wt.st.x + 140, wt.st.y - 200, 1); else wt.rest(1, 0); wt.rest(0, 0); gaze(wt, 2155, 622); wt.face('smile', 0, 0);
        const m1 = seg(t, C.pick + 1.5, C.pick + 1.8), m2 = seg(t, st[2] + 0.3, st[2] + 1.1);
        step(hs, m2 > 0 ? lerp(2010, 2420, ez(m2)) : lerp(2250, 2010, ez(m1)), FLOOR, m2 > 0 && m2 < 1 ? 1 : -1, (m1 > 0 && m1 < 1) || (m2 > 0 && m2 < 1), t);
        const j = st.findIndex((a) => t > a - 0.55 && t < a + 0.25);
        if (j >= 0) { const na = noteAt(order[j]), tg = [na[0] - 52, na[1] - 22], h = pinArm(hs, t, tg, st[j]); if (h && t < st[j]) { put(E.hm, h[0], h[1], 1, 0, 99, 0); T0(E.hm, 1); } } else hs.rest(1, 0);
        hs.rest(0, 0); gaze(hs, j >= 0 ? noteAt(order[j])[0] : 2080, 560); hs.face('flat', 0, 0);
        stand(ow, 2720, FLOOR, -1, t, 0);
        if (t < pinC + 0.3) { const k = ez(seg(t, C.follow - 0.1, pinC)), h = hand(ow, 1, lerp(ow.st.x - 60, COLX + 64, k), lerp(ow.st.y - 200, COLY - 20, k), 1); if (t < pinC) { put(E.hcol, h[0] - 64 * (1 - k) - 10 * k, h[1] + 10 * (1 - k), lerp(0.55, 1, k), 0, 99, 0); T0(E.hcol, t > C.pick - 0.1 ? 1 : 0); [0, 1, 2].forEach((i) => { q(host, '.hcol-r' + i).style.opacity = 0; }); } }
        else if (t < pinC + 1.6) hand(ow, 1, COLX + 10 + Math.sin(t * 24) * 4, COLY - 52 + Math.floor((t - pinC - 0.2) / 0.35) * 70, 1);
        else ow.rest(1, 0);
        ow.rest(0, 0); gaze(ow, t < C.follow ? 2100 : COLX, 520); ow.face('smile', 0, 0);
      } else if (shot === 'B') {
        // at the stove: the chef points at the burner that is really off; the lead notes it, then turns to the prep shelf (one empty place); the waiter compares the times on two tickets
        ow.show(0); stand(ow, -900, FLOOR, 1, t, 0);
        stand(ck, 1330, FLOOR, 1, t, 3); hand(ck, 1, OFFX + 2, 568 + Math.sin(t * 6) * 4, 1); ck.rest(0, 0); gaze(ck, OFFX, 590); ck.face('flat', 1, 0);
        q(host, '.stv-off').style.opacity = (0.6 + 0.4 * Math.sin(t * 8)).toFixed(2);
        const turn = t > C.prep - 0.15;
        stand(hs, 1240, FLOOR, turn ? -1 : 1, t, 1);
        const lb = hand(hs, 0, hs.st.x + hs.st.flip * 56, hs.st.y - 120, 1); put(E.cbd, lb[0] + hs.st.flip * 18, lb[1] - 8, 1, hs.st.flip * -8, 99, 0); T0(E.cbd, 1);
        if (!turn) { const w = hand(hs, 1, hs.st.x + 66, hs.st.y - 170 + Math.sin(t * 22) * 3, 1); put(E.pn, w[0], w[1], 1, 24, 99, 0); T0(E.pn, 1); gaze(hs, OFFX, 590); }
        else { hand(hs, 1, RACK6[GAP][0], RACK6[GAP][1] - 24, 1); gaze(hs, RACK6[GAP][0], RACK6[GAP][1] - 24); q(host, '.sh-hl').style.opacity = (0.6 + 0.4 * Math.sin(t * 8)).toFixed(2); }
        hs.face('flat', 0, 0);
        stand(wt, 800, FLOOR, 1, t, 5);
        const lift = seg(t, C.time - 0.2, C.time + 0.3), a = hand(wt, 1, wt.st.x + 96, wt.st.y - lerp(130, 200, lift), 1), b = hand(wt, 0, wt.st.x + 6, wt.st.y - lerp(130, 200, lift), 1);
        put(E.ta, b[0] - 10, b[1] - 30, 1, -4, 99, 0); put(E.tb, a[0] + 14, a[1] - 30, 1, 4, 99, 0); T0(E.ta, 1); T0(E.tb, 1);
        const qb = q(host, '.tb-q'); qb.setAttribute('transform', 'translate(30 0) scale(' + (t > C.time ? 1 + 0.25 * Math.abs(Math.sin((t - C.time) * 7)) : 1).toFixed(3) + ')');
        gaze(wt, (a[0] + b[0]) / 2, a[1] - 40); wt.face('flat', t > C.time ? 1 : 0, 0);
      } else {
        // back at the board: chef and waiter raise their hands as a vote; the owner points at the empty boxes instead, and the hands come down
        hs.show(0); stand(hs, -900, FLOOR, 1, t, 1);
        stand(ck, 1520, FLOOR, 1, t, 3); stand(wt, 1690, FLOOR, 1, t, 5); stand(ow, 2720, FLOOR, -1, t, 0);
        const up = seg(t, cutC, cutC + 0.3) * (1 - seg(t, C.vote + 1.1, C.vote + 1.5));
        [ck, wt].forEach((p, i) => { if (up > 0) hand(p, 1, p.st.x + 30, p.st.y - lerp(200, 380, up) + Math.sin(t * 5 + i) * 4, 1); else p.rest(1, 0); p.rest(0, 0); gaze(p, up > 0.5 ? 2000 : COLX, up > 0.5 ? 400 : 520); p.face(up > 0.5 ? 'smile' : 'flat', 0, 0); });
        const pt = t > C.vote + 0.4;
        if (pt) hand(ow, 1, COLX + 30, COLY - 52 + 70 * (Math.floor((t - C.vote - 0.4) / 0.45) % 3), 1); else ow.rest(1, 0); ow.rest(0, 0); gaze(ow, pt ? COLX : 1700, pt ? 540 : 500);
        ow.face('flat', 0, t > C.vote && t < C.vote + 0.6 ? Math.sin((t - C.vote) * 18) * 6 : 0);
      }
    },
  };

  // =========================================================================================== 6 log: many doubts, few hands and little time; the team starts a lost-time log split by what happened, from day one of a month
  CF.scenes.log = {
    init(host, api) {
      const T = HEARD(api, 'log'), W = api.W, H = api.H;
      this.C = { many: T('หลายเรื่อง'), lim: T('แต่คนกับเวลา', 'มีจำกัด'), log: T('เริ่มจดเวลา', 'จดเวลา'), split: T('แยกตามปัญหา'), pickw: T('เพื่อเลือก', 'ลงแรง') };
      const body = stations() + boardSVG('fb') + colSVG('col') + '<g transform="translate(' + FORMX + ' ' + FORMY + ')">' + formSVG('fm') + '</g><g transform="translate(' + CALX + ' ' + CALY + ')">' + calSVG('cal') + '</g>' +
        boardCast() + formSVG('hfm') + penSVG('pn') + pill('st', 'เริ่ม', 22, '#FFC21A', INK);
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); this.P = mkPeople(host, ['ow', 'hs', 'ck', 'wt']); this.host = host;
      this.B = boardEls(host, 'fb'); this.E = {}; ['col', 'fm', 'hfm', 'pn', 'st', 'cal-ring', 'fm-hc'].forEach((k) => { this.E[k] = q(host, '.' + k); });
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, B = this.B, host = this.host, { ow, hs, ck, wt } = P;
      const cutB = C.lim - 0.1, cutC = C.log - 0.2, shot = t < cutB ? 'A' : (t < cutC ? 'B' : 'C');
      camSet(this, t, shot === 'A' ? [[0, 2140, 545, 1.3]] : shot === 'B' ? [[cutB, 1500, 480, 1.05], [cutC, 1450, 480, 1.0]] : [[cutC, 790, 540, 1.6], [C.pickw - 0.3, 790, 540, 1.6], [C.pickw + 0.3, 720, 540, 1.7]],
        shot === 'A' ? [[0, 2080, 560, 1.6], [C.lim - 0.6, 2080, 560, 1.6], [cutB, 2140, 560, 1.6]] : shot === 'B' ? [[cutB, 1420, 520, 1.2], [cutC, 1460, 520, 1.2]] : [[cutC, 740, 530, 1.38], [C.pickw - 0.3, 740, 530, 1.38], [C.pickw + 0.3, 730, 520, 1.42]]);
      flames(host, t); q(host, '.stv-off').style.opacity = 0; q(host, '.sh-hl').style.opacity = 0;
      boardDone(B, t, { upto: 'notes', picks: PICKS }); put(E.col, COLX, COLY, 1, 0, 99, 0); T0(E.col, 1);
      // the clock runs on while the team talks (time is short)
      setClock(host, shot === 'B' ? 27 + (t - cutB) * 22 : 27 + (t > cutC ? 44 : 0));
      // the board: every doubt wiggles once on "many doubts"
      for (let i = 0; i < 6; i++) { const a = C.many + 0.1 + i * 0.12, w = Math.sin(seg(t, a, a + 0.4) * Math.PI) * 5, na = noteAt(i); put(B.n[i], na[0], na[1] - Math.abs(w), 1, (i % 2 ? 2 : -2) + w, 99, 0); }
      // form and calendar (in the desk corner)
      const placed = C.log + 0.8; T0(E.fm, t >= placed ? 1 : 0);
      E['fm-hc'].setAttribute('opacity', (seg(t, C.split - 0.1, C.split + 0.3) * (0.55 + 0.25 * Math.sin(t * 6))).toFixed(2));
      line(E['cal-ring'], seg(t, C.pickw + 0.1, C.pickw + 0.7)); const c0 = cell(0); put(E.st, c0[0] + 6, CALY - 112, 1, -3, t, C.pickw + 0.6); if (t < C.pickw + 0.6) T0(E.st, 0);
      T0(E.hfm, 0); T0(E.pn, 0); [ow, hs, ck, wt].forEach((p) => p.show(1));
      if (shot === 'A') {
        stand(ck, 1520, FLOOR, 1, t, 3); stand(wt, 1690, FLOOR, 1, t, 5); stand(hs, 2420, FLOOR, -1, t, 1); stand(ow, 2720, FLOOR, -1, t, 0);
        [ck, wt, hs, ow].forEach((p, i) => { idle(p, t, i); gaze(p, 2050, 560); p.face('flat', i % 2, 0); });
        hand(hs, 1, hs.st.x - 110, hs.st.y - 270, 1);
      } else if (shot === 'B') {
        // the chef goes back to the stove, the waiter back to the pass: the shop has to run while the doubts wait
        const k = seg(t, cutB + 0.1, cutC - 0.2);
        step(ck, lerp(1520, 1330, ez(k)), FLOOR, -1, k > 0 && k < 1, t); if (k >= 1) { ck.place(1330, FLOOR, { flip: 1 }); hand(ck, 1, STOVEX - 20 + Math.sin(t * 7) * 6, 582, 1); } else ck.rest(1, 0); ck.rest(0, 0); ck.look(k >= 1 ? 0.8 : -0.8, 0.2); ck.face('flat', 0, 0);
        step(wt, lerp(HOME.ow, 1790, ez(k)), FLOOR, 1, k > 0 && k < 1, t); wt.rest(0, 0); wt.rest(1, 0); wt.look(0.6, 0.2); wt.face('flat', 0, 0);
        stand(hs, 2420, FLOOR, -1, t, 1); idle(hs, t, 1); gaze(hs, 1240, 236); hs.face('worry', 1, 0);
        stand(ow, 2720, FLOOR, -1, t, 0); idle(ow, t, 0); gaze(ow, 1240, 236); ow.face('worry', 1, 0);
      } else {
        // the desk corner: the owner sets the lost-time log on its stand; the "what happened" column lights; the lead circles day one on the month calendar
        ck.show(0); wt.show(0); stand(ck, -900, FLOOR, 1, t, 3); stand(wt, -1100, FLOOR, 1, t, 5);
        stand(ow, 1000, FLOOR, -1, t, 0);
        const k = ez(seg(t, C.log + 0.1, placed));
        if (t < placed + 0.2) { const h = hand(ow, 1, lerp(ow.st.x - 70, FORMX + 30, k), lerp(ow.st.y - 180, FORMY + 30, k), 1); if (t < placed) { put(E.hfm, h[0] - 30 * k, h[1] - 30 * k, lerp(0.5, 1, k), lerp(-8, 0, k), 99, 0); T0(E.hfm, 1); } }
        else if (t > C.split - 0.1 && t < C.split + 1.0) hand(ow, 1, FORMX + 2, FORMY - 20 + Math.sin(t * 6) * 30, 1); else ow.rest(1, 0);
        ow.rest(0, 0); gaze(ow, FORMX, FORMY); ow.face('flat', 0, 0);
        stand(hs, 450, FLOOR, 1, t, 1); hs.rest(0, 0);
        const wr = t > C.pickw - 0.1 && t < C.pickw + 0.9;
        if (wr) { const a = -Math.PI / 2 + seg(t, C.pickw + 0.1, C.pickw + 0.7) * Math.PI * 2, h = hand(hs, 1, c0[0] + Math.cos(a) * 15, c0[1] + Math.sin(a) * 15, 1); put(E.pn, h[0], h[1], 1, 24, 99, 0); T0(E.pn, 1); }
        else hs.rest(1, 0);
        gaze(hs, t < C.pickw - 0.3 ? FORMX : c0[0], t < C.pickw - 0.3 ? FORMY : c0[1]); hs.face('smile', 0, 0);
      }
    },
  };

  // =========================================================================================== 7 close: a month of logging runs on the calendar and the form (marks only, no numbers), then the next episode and the site
  CF.scenes.close = {
    init(host, api) {
      const T = HEARD(api, 'close'), W = api.W, H = api.H;
      this.C = { next: T('ตอนหน้า'), par: T('พาเรโต้'), sel: T('เลือกเรื่องที่ควร', 'เลือกเรื่อง'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      const body = stations() + '<g transform="translate(' + FORMX + ' ' + FORMY + ')">' + formSVG('fm') + '</g><g transform="translate(' + CALX + ' ' + CALY + ')">' + calSVG('cal') + '</g>' + person('ow') + person('hs') + penSVG('pn') + penSVG('pn2') +
        pill('mo', 'เก็บข้อมูล 1 เดือน', 22, '#FFC21A', INK);
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + '<div class="endc" data-lint="skip" style="position:absolute;inset:0;background:rgba(243,238,228,.95);opacity:0"></div>' + KIT.nextCard(H > W, 'cl-next', 'Pareto 80/20', 'เลือกเรื่องที่ควรลงแรงก่อน') + KIT.siteBlock(H > W, 'Quality Management · Kaoru Ishikawa'));
      finish(host, this); this.P = mkPeople(host, ['ow', 'hs']); this.host = host;
      this.E = {}; ['pn', 'pn2', 'mo', 'endc', 'cal-ring'].forEach((k) => { this.E[k] = q(host, '.' + k); });
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, E = this.E, host = this.host, { ow, hs } = P;
      camSet(this, t, [[0, 960, 470, 1.6]], [[0, 730, 510, 1.4]]);
      flames(host, t); q(host, '.stv-off').style.opacity = 0; q(host, '.sh-hl').style.opacity = 0;
      // thirty days pass: one mark a day on the calendar, the log fills row by row with handwriting (marks, no numbers)
      const d0 = 0.2, dd = (C.see - 0.8 - d0) / 30, day = clamp(Math.floor((t - d0) / dd) + 1, 0, 30);
      setClock(host, 30 + t * 40);
      for (let i = 0; i < 30; i++) q(host, '.cal-x' + i).setAttribute('opacity', i < day ? 1 : 0);
      line(E['cal-ring'], 1);
      for (let r = 0; r < 5; r++) q(host, '.fm-s' + r).setAttribute('opacity', seg(t, d0 + 0.2 + r * dd * 6, d0 + 0.5 + r * dd * 6).toFixed(2));
      put(E.mo, CALX + 30, CALY - 128, 1, -2, t, 0.25);
      stand(hs, 450, FLOOR, 1, t, 1); hs.rest(0, 0);
      const c = cell(Math.max(0, day - 1)); const h = hand(hs, 1, c[0] + Math.sin(t * 20) * 3, c[1], 1); put(E.pn, h[0], h[1], 1, 24, 99, 0); T0(E.pn, 1); gaze(hs, c[0], c[1]); hs.face('smile', 0, 0);
      stand(ow, 1000, FLOOR, -1, t, 0); ow.rest(0, 0);
      const row = clamp(Math.floor((t - d0 - 0.2) / (dd * 6)), 0, 4), h2 = hand(ow, 1, FORMX - 20 + ((t * 120) % 90) - 45, FORMY - 34 + row * 26, 1); put(E.pn2, h2[0], h2[1], 1, 24, 99, 0); T0(E.pn2, 1); gaze(ow, FORMX, FORMY); ow.face('flat', 0, 0);
      // the next episode pops on "Pareto" over the shop; the shop fades back before the site
      E.endc.style.opacity = seg(t, C.see - 0.5, C.see - 0.1).toFixed(2);
      KIT.endRender(host, t, V, C.par - 0.1, C.see, C.nm);
    },
  };

  // the cover page (cover.html) draws from the same parts
  window.FB = { stations, boardSVG, boardEls, boardDone, colSVG, noteSVG, magSVG, person, mkPeople, hand, gaze, idle, step, stand, chest, svgOpen, padSVG, penSVG, noteAt, PICKS, FLOOR, FRONT, HOME, COLX, COLY, FS };
  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
