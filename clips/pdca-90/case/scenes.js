/* PDCA, episode 2 of the restaurant series (character remake, ContentWriter's brief 2026-12-22, seven scenes, word for word).
   One shop for episodes 1-3, drawn as in episode 1: order desk at 680, prep rack with boxes at 1000-1120 (shelves 596 and 696), booking board on the wall
   at (960, 330) with the booking book on its bracket at (1010, 452), stove 1405, pass 1700 ("จุดส่ง"), the team's log table at 2060 (top 740) with
   episode 1's team board above it at (2060, 395); episode 1 ends at that table and this episode opens there. Central cast only (owner, lead, chef, waiter_a),
   one customer extra. Numbers on screen are the brief's own: 40, 32, 20, 8, 12 and two Saturdays. No success stamp: the target was not reached.
   Props are held by the hand that carries them. Every cue is a spoken word (HEARD). */
(() => {
  const CF = window.CF, KIT = window.KIT, K = CF.K, { seg, lerp } = K, R = window.RIG, INK = '#1D2430', kf = R.kf, put = CF.put;
  const HEARD = KIT.HEARD, q = (h, c) => h.querySelector(c), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ez = K.eio;
  const FLOOR = 820, BACK = 800, FRONT = 880, PADX = 585, STOVEX = 1405, PASSX = 1700, TABLEX = 2060, SHOP_END = 2300;
  const OWX = 1820, LDX = 2240;
  // shop positions shared with episode 1 (5-whys-90/case/scenes.js): booking board (960, 330), booking book on its bracket (1010, 452), team board (2060, 395), table top 740
  const BOARDX = 960, BOARDY = 330, BOOKX = 1010, BOOKY = 452, TBX = 2060, TBY = 395, TTOP = 740;
  // the booking check sheet pinned low on the booking board, where a hand can reach it; and its spot lying on the table
  const SW = [940, 395, 0.8], ST = [2050, 708, 0.5], CLK = [2125, TTOP, 0.9];

  // ------------------------------------------------------------------------------------------------ the cast (central reference)
  const CC = window.CENTRAL_CAST;
  const CAST = { ow: CC.owner, hs: CC.lead, ck: CC.chef, wt: CC.waiter_a, cu: CC.customer_a };
  const person = (k) => R.personSVG(k, CAST[k]);
  const mkPeople = (host, keys) => { const o = {}; keys.forEach((k) => { o[k] = new R.Person(host, k); }); return o; };
  const hand = (p, i, wx, wy, b) => { const l = p.toL(wx, wy); return p.reach(i, l[0], l[1], b === undefined ? 1 : b); };
  const gaze = (p, tx, ty) => { const s = p.st, dx = (tx - s.x) * s.flip, dy = ty - (s.y - 318 * s.s); p.look(clamp(dx / 260, -1, 1), clamp(dy / 260, -1, 1)); };
  const idle = (p, t, k) => { const w = Math.sin(t * 1.7 + (k || 0)) * 3; p.rest(0, w); p.rest(1, -w); };
  const stand = (p, x, y, flip, t, k) => { p.place(x, y, { flip, s: 1, bob: Math.sin(t * 2.1 + (k || 0)) * 2.5 }); p.walk(0, 0); };
  const step = (p, x, y, flip, t) => { p.place(x, y, { flip, s: 1, bob: -Math.abs(Math.sin(t * 12)) * 5 }); p.walk(t * 13, 26); };
  // walk along x keyframes; faces the way it moves, `face` when standing; returns true while moving
  const go = (p, t, KX, y, face, k) => {
    const x = kf(t, KX)[0], x2 = kf(t + 0.05, KX)[0], mov = Math.abs(x2 - x) > 0.3;
    if (mov) step(p, x, y, x2 > x ? 1 : -1, t); else stand(p, x, y, face, t, k);
    return mov;
  };
  // arms up (cheer) blended with the rest pose, k 0..1
  const cheer = (p, k) => { p.reach(0, lerp(-55, -78, k), lerp(-112, -372, k), -1); p.reach(1, lerp(55, 78, k), lerp(-112, -372, k), 1); };
  // the lead's log clipboard in hand 0 (up 0 = at the hip, 1 = raised to read)
  const holdBoard = (p, el, up) => { const f = p.st.flip, b = hand(p, 0, p.st.x + f * lerp(56, 64, up), p.st.y - lerp(120, 250, up), 1); put(el, b[0] + f * 18, b[1] - 8, 1, f * -8, 99, 0); return b; };
  // a pen in hand 1 writing on what hand 0 holds
  const jot = (p, pen, t, x, y) => { const h = hand(p, 1, x + Math.sin(t * 19) * 5, y + Math.sin(t * 23) * 3, 1); put(pen, h[0], h[1], 1, p.st.flip * 20, 99, 0); return h; };
  // a marker held tip up for the wall board: the tip sits 46 above the hand, so a person at scale 1 can draw on the board's lower half
  const penUp = (p, i, pen, tx, ty) => { const h = hand(p, i, tx + 8, ty + 46, 1); put(pen, h[0] - 8, h[1] - 46, 1, 180, 99, 0); return [h[0] - 8, h[1] - 46]; };

  // ------------------------------------------------------------------------------------------------ props (svg strings; class names looked up after insertion)
  const svgOpen = (W, H, body) => '<svg class="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:hidden">' + body + '</svg>';
  const sec = (self, W, H, body) => { self.W = W; self.H = H; self.V = H > W; return svgOpen(W, H, body); };
  const finish = (host, self) => { self.svg = q(host, 'svg.w'); };
  // camera: nothing is drawn right of the shop's end wall, so the frame never passes it
  const camSet = (self, t, desk, mob) => { const c = kf(t, self.V ? mob : desk), z = c[2], cx = Math.min(c[0], SHOP_END - self.W / z / 2); R.camSet(self.svg, self.V, self.W, self.H, cx, c[1], z); };
  const grab = (host, names) => { const o = {}; names.forEach((k) => { o[k] = q(host, '.' + k); }); return o; };

  const plateSVG = (c) => '<g class="' + c + '"><ellipse cx="0" cy="-5" rx="56" ry="12" fill="#fff" stroke="' + INK + '" stroke-width="4"/><ellipse cx="0" cy="-10" rx="40" ry="8" fill="#EDE6D6"/>' +
    '<ellipse cx="-8" cy="-22" rx="30" ry="16" fill="#E8A94A" stroke="' + INK + '" stroke-width="3"/><circle cx="20" cy="-22" r="10" fill="#4C9A5F" stroke="' + INK + '" stroke-width="3"/><circle cx="-26" cy="-26" r="6" fill="#E5402F"/>' +
    '<g fill="none" stroke="#C9D1DB" stroke-width="5" stroke-linecap="round"><path d="M-14 -44 q-10 -18 0 -32 q10 -14 0 -30"/><path d="M8 -44 q-10 -18 0 -32 q10 -14 0 -30"/></g></g>';
  const stoveSVG = (c) => '<g class="' + c + '"><rect x="-90" y="-50" width="180" height="50" rx="8" fill="#4A5260" stroke="' + INK + '" stroke-width="5"/><circle cx="-50" cy="-24" r="9" fill="#2A2F3A"/><circle cx="-18" cy="-24" r="9" fill="#2A2F3A"/>' +
    '<ellipse cx="42" cy="-52" rx="30" ry="6" fill="#2A2F3A"/><g class="' + c + '-fl"><path d="M-56 -54 q-6 -22 6 -30 q2 14 10 18 q4 -10 2 -20 q16 12 8 32 Z" fill="#FFB32B" stroke="#E5402F" stroke-width="3"/></g>' +
    '<g><ellipse cx="-34" cy="-56" rx="46" ry="11" fill="#6B7280" stroke="' + INK + '" stroke-width="4"/><rect x="6" y="-61" width="54" height="9" rx="4" fill="#3A4258"/><ellipse cx="-34" cy="-61" rx="30" ry="8" fill="#E8A94A"/></g></g>';
  const passSVG = () => '<g><rect x="-96" y="0" width="192" height="18" rx="6" fill="#B98B5E" stroke="' + INK + '" stroke-width="5"/><rect x="-80" y="18" width="14" height="102" fill="#8E6A44"/><rect x="66" y="18" width="14" height="102" fill="#8E6A44"/></g>';
  const signSVG = (text) => '<g><rect x="-66" y="-28" width="132" height="54" rx="10" fill="#FFE680" stroke="' + INK + '" stroke-width="5"/><text y="12" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">' + text + '</text></g>';
  const padSVG = () => '<g><rect x="-34" y="-14" width="68" height="14" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path d="M-24 -7 H20" stroke="#B9AFA2" stroke-width="3"/></g>';
  const clipboard = (c) => '<g class="' + c + '"><rect x="-38" y="-52" width="76" height="104" rx="8" fill="#B98B5E" stroke="' + INK + '" stroke-width="5"/><rect x="-28" y="-40" width="56" height="86" rx="4" fill="#fff"/>' +
    '<path d="M-20 -22 H20 M-20 -6 H20 M-20 10 H12 M-20 26 H20" stroke="#B9AFA2" stroke-width="4"/><rect x="-14" y="-58" width="28" height="14" rx="5" fill="#8E99A8" stroke="' + INK + '" stroke-width="4"/></g>';
  const penSVG = (c) => '<g class="' + c + '"><path d="M0 0 L-8 -46" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/><path d="M0 0 L-1.5 -10" stroke="#E5402F" stroke-width="8" stroke-linecap="round"/></g>';
  // the booking sheet: red header "ยอดจอง", three rows with tick boxes (ticks c-k0..2)
  const sheetSVG = (c) => '<g class="' + c + '"><rect x="-48" y="-64" width="96" height="128" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path d="M-46 -62 H46 V-34 H-46 Z" fill="#E5402F"/>' +
    '<text y="-42" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">ยอดจอง</text>' +
    [0, 1, 2].map((i) => '<rect x="-36" y="' + (-22 + i * 28) + '" width="17" height="17" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M-10 ' + (-13 + i * 28) + ' H34" stroke="#B9AFA2" stroke-width="5" stroke-linecap="round"/>' +
      '<path class="' + c + '-k' + i + '" d="M-34 ' + (-14 + i * 28) + ' l6 7 l11 -15" fill="none" stroke="#2B7A4B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>').join('') +
    '<circle cy="-58" r="7" fill="#E5402F" stroke="' + INK + '" stroke-width="2"/></g>';
  const setTicks = (host, c, v) => { for (let i = 0; i < 3; i++) q(host, '.' + c + '-k' + i).setAttribute('opacity', clamp(v[i], 0, 1).toFixed(2)); };
  const dclkSVG = (c) => '<g class="' + c + '"><rect x="-22" y="-7" width="44" height="9" rx="3" fill="' + INK + '"/><circle cy="-32" r="25" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' +
    '<path d="M0 -32 V-49 M0 -32 L11 -26" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/></g>';
  const swSVG = (c) => '<g class="' + c + '"><rect x="-7" y="-34" width="14" height="10" rx="3" fill="' + INK + '"/><circle r="22" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' +
    '<line class="' + c + '-h" x1="0" y1="0" x2="0" y2="-15" stroke="#E5402F" stroke-width="4" stroke-linecap="round"/><circle r="3" fill="' + INK + '"/></g>';
  const logsSVG = () => '<g>' + [0, 1, 2].map((i) => '<rect x="' + (-44 + i * 3) + '" y="' + (-8 - i * 7) + '" width="84" height="8" rx="2" fill="' + (i === 2 ? '#fff' : '#F3EEE4') + '" stroke="' + INK + '" stroke-width="3"/>').join('') + '</g>';
  const tentSVG = (c) => '<g class="' + c + '"><path d="M-80 0 L-72 -62 H72 L80 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><text y="-21" text-anchor="middle" font-size="25" font-weight="700" fill="#E5402F">เกินเป้า 12</text></g>';
  const doubtSVG = (c) => '<g class="' + c + '"><rect x="-56" y="-66" width="112" height="132" rx="6" fill="#FFE680" stroke="' + INK + '" stroke-width="4"/><text y="-38" text-anchor="middle" font-size="21" font-weight="700" fill="' + INK + '">ข้อสงสัย</text>' +
    '<path d="M-42 -27 H42" stroke="' + INK + '" stroke-width="3"/><text class="' + c + '-l0" x="-40" y="6" font-size="24" font-weight="700" fill="#E5402F" opacity="0">เตา?</text><text class="' + c + '-l1" x="-40" y="44" font-size="24" font-weight="700" fill="#E5402F" opacity="0">คิว?</text></g>';
  const qmSVG = (c) => '<g class="' + c + '"><text y="30" text-anchor="middle" font-size="96" font-weight="700" fill="#E5402F" stroke="' + INK + '" stroke-width="2">?</text></g>';
  const tag = (c, text, fill, fs, col) => { const w = Math.round(text.length * fs * 0.55 + 34), h = fs + 22; return '<g class="' + c + '"><rect x="' + (-w / 2) + '" y="' + (-h / 2) + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="4"/><text y="' + (fs * 0.36).toFixed(1) + '" text-anchor="middle" font-size="' + fs + '" font-weight="700" fill="' + (col || INK) + '">' + text + '</text></g>'; };
  const card32 = (c) => '<g class="' + c + '"><rect x="-38" y="-26" width="76" height="52" rx="6" fill="#FFF4E3" stroke="' + INK + '" stroke-width="3"/><text y="-3" text-anchor="middle" font-size="18" font-weight="700" fill="#E5402F">32 นาที</text><text y="19" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">เป้า 20</text></g>';
  // the prep box as drawn in episode 1 (open flaps), bottom at 0
  const boxSVG = (c, col) => '<g class="' + c + '"><path d="M-23 -30 L-34 -46 L-14 -40 Z M23 -30 L34 -46 L14 -40 Z" fill="#C99858" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="-23" y="-36" width="46" height="36" rx="5" fill="' + (col || '#D9A86C') + '" stroke="' + INK + '" stroke-width="4"/><path d="M-19 -36 L-14 -42 H14 L19 -36 Z" fill="#5A3E22" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/></g>';
  // the closed booking book on its bracket (episode 1)
  const bookSVG = () => '<g><rect x="-22" y="-30" width="44" height="60" rx="5" fill="#2B7A4B" stroke="' + INK + '" stroke-width="4"/><rect x="-22" y="-30" width="9" height="60" fill="' + INK + '"/><text x="4" y="7" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">จอง</text></g>';
  // the target line as a red magnetic strip, held at its foot
  const stripSVG = (c) => '<g class="' + c + '"><line x1="0" y1="-6" x2="0" y2="-117" stroke="#E5402F" stroke-width="4" stroke-dasharray="9 6" stroke-linecap="round"/><rect x="-8" y="-8" width="16" height="14" rx="3" fill="#E5402F" stroke="' + INK + '" stroke-width="2"/></g>';
  // wall calendar: front page "เสาร์ 1" peels off (c-s) to show "เสาร์ 2"
  const calPage = (n, cls) => '<g' + (cls ? ' class="' + cls + '"' : '') + '><rect x="-54" y="-50" width="108" height="120" rx="4" fill="#FFFDF6" stroke="#D9D2C4" stroke-width="3"/><text y="2" text-anchor="middle" font-size="28" font-weight="700" fill="' + INK + '">เสาร์</text><text y="54" text-anchor="middle" font-size="44" font-weight="700" fill="#E5402F">' + n + '</text></g>';
  const calSVG = (c) => '<g class="' + c + '"><rect x="-64" y="-80" width="128" height="160" rx="10" fill="#E5402F" stroke="' + INK + '" stroke-width="6"/><circle cx="-30" cy="-68" r="6" fill="' + INK + '"/><circle cx="30" cy="-68" r="6" fill="' + INK + '"/>' + calPage(2) + calPage(1, c + '-s') + '</g>';
  const peel = (host, c, k) => q(host, '.' + c + '-s').setAttribute('transform', 'translate(0 -50) scale(1 ' + Math.max(1 - k, 0.001).toFixed(3) + ') translate(0 50)');

  // the team board from episode 1 (white, grey frame and ledge, 300 x 190 at (2060, 395)); inside: rows "ก่อน" (40) and "หลัง" (empty box with "?", later 32),
  // target line 20, brackets -8 and 12 under the after-row, PDCA circles top left; a blank page for the fish (episode 3 teaser). Everything a hand touches sits low enough to reach.
  const BD = { x0: TBX - 150, x1: TBX + 150, y0: TBY - 95, y1: TBY + 95, bar0: 2000, px: 3.6, r0: 380, r1: 432 };
  const TGX = BD.bar0 + 20 * BD.px, B40 = BD.bar0 + 40 * BD.px, B32 = BD.bar0 + 32 * BD.px, TG0 = 462, TG1 = 345, KY = 458;
  const PDC = ['#245FA6', '#2B7A4B', '#C7791A', '#6B3FA0'];
  const FISH = { y: 428, x0: 1945, hx: 2090, top: 390, bot: 466, tx: 1921, bones: [1985, 2025, 2065] };
  const boardSVG = () => {
    let s = '<g class="bd"><g transform="translate(' + TBX + ' ' + TBY + ')"><rect x="-150" y="-95" width="300" height="190" rx="10" fill="#fff" stroke="#8E99A8" stroke-width="10"/><rect x="-150" y="95" width="300" height="10" rx="4" fill="#8E99A8"/></g>';
    'PDCA'.split('').forEach((L, i) => {
      const x = 1932 + 30 * i;
      s += '<g transform="translate(' + x + ' 330)"><circle r="13" fill="#fff" stroke="' + INK + '" stroke-width="3"/><text y="6" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">' + L + '</text>' +
        '<g class="bd-pd' + i + '" opacity="0"><circle r="14" fill="' + PDC[i] + '" stroke="' + INK + '" stroke-width="3"/><text y="6" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">' + L + '</text></g></g>';
    });
    s += '<g class="bd-loop" opacity="0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"><path d="M2022 346 Q1977 366 1932 348"/><path d="M1932 348 l10 -4 M1932 348 l6 9"/></g>';
    s += '<text x="1922" y="' + (BD.r0 + 7) + '" font-size="20" font-weight="700" fill="#5A6270">ก่อน</text><text x="1922" y="' + (BD.r1 + 7) + '" font-size="20" font-weight="700" fill="#5A6270">หลัง</text>';
    s += '<rect class="bd-b40" x="' + BD.bar0 + '" y="' + (BD.r0 - 15) + '" width="' + (B40 - BD.bar0) + '" height="30" rx="4" fill="#8E99A8" stroke="' + INK + '" stroke-width="3"/>' +
      '<text x="' + (B40 + 22) + '" y="' + (BD.r0 + 10) + '" text-anchor="middle" font-size="27" font-weight="700" fill="' + INK + '">40</text>';
    s += '<g class="bd-q"><rect x="' + BD.bar0 + '" y="' + (BD.r1 - 15) + '" width="' + (B40 - BD.bar0) + '" height="30" rx="4" fill="none" stroke="#B9AFA2" stroke-width="3" stroke-dasharray="8 6"/>' +
      '<text x="' + (B40 + 22) + '" y="' + (BD.r1 + 11) + '" text-anchor="middle" font-size="31" font-weight="700" fill="#E5402F">?</text></g>';
    s += '<rect class="bd-b32" x="' + BD.bar0 + '" y="' + (BD.r1 - 15) + '" width="0" height="30" rx="4" fill="#245FA6" stroke="' + INK + '" stroke-width="3"/>' +
      '<g class="bd-t32" opacity="0"><text y="10" text-anchor="middle" font-size="27" font-weight="700" fill="#245FA6">32</text></g>';
    s += '<line class="bd-tg" x1="' + TGX + '" y1="' + TG0 + '" x2="' + TGX + '" y2="' + TG0 + '" stroke="#E5402F" stroke-width="4" stroke-dasharray="9 6" stroke-linecap="round" opacity="0"/>' +
      '<g class="bd-tgl" opacity="0"><text y="6" text-anchor="middle" font-size="19" font-weight="700" fill="#E5402F">เป้า 20</text></g>';
    const hw8 = (B40 - B32) / 2 - 1, hw12 = (B32 - TGX) / 2 - 1;
    s += '<g class="bd-k8" opacity="0"><path d="M' + -hw8 + ' -10 V-3 H' + hw8 + ' V-10" fill="none" stroke="#2B7A4B" stroke-width="4"/><text y="20" text-anchor="middle" font-size="21" font-weight="700" fill="#2B7A4B">−8</text></g>' +
      '<g class="bd-k12" opacity="0"><path d="M' + -hw12 + ' -10 V-3 H' + hw12 + ' V-10" fill="none" stroke="#E5402F" stroke-width="4"/><text y="21" text-anchor="middle" font-size="22" font-weight="700" fill="#E5402F">12</text></g>';
    s += swSVG('bd-sw0') + swSVG('bd-sw1');
    const fp = (c, d) => '<path class="' + c + '" pathLength="1" d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 1" stroke-dashoffset="1"/>';
    const F = FISH;
    s += '<g class="bd-pg" opacity="0"><rect x="' + (BD.x0 + 5) + '" y="' + (BD.y0 + 5) + '" width="' + (BD.x1 - BD.x0 - 10) + '" height="' + (BD.y1 - BD.y0 - 10) + '" rx="6" fill="#FFFDF6"/>' +
      fp('bd-fhd', 'M' + F.hx + ' ' + F.top + ' Q2178 ' + (F.top + 8) + ' 2182 ' + F.y + ' Q2178 ' + (F.bot - 8) + ' ' + F.hx + ' ' + F.bot + ' Z') + fp('bd-fsp', 'M' + F.x0 + ' ' + F.y + ' H' + F.hx) +
      fp('bd-ftl', 'M' + F.x0 + ' ' + F.y + ' L' + F.tx + ' ' + (F.y - 28) + ' M' + F.x0 + ' ' + F.y + ' L' + F.tx + ' ' + (F.y + 28)) +
      F.bones.map((x, i) => fp('bd-fb' + (2 * i), 'M' + x + ' ' + F.y + ' L' + (x - 26) + ' ' + F.top) + fp('bd-fb' + (2 * i + 1), 'M' + x + ' ' + F.y + ' L' + (x - 26) + ' ' + F.bot)).join('') + '</g>';
    return s + '</g>';
  };
  const BOARD = ['bd-pd0', 'bd-pd1', 'bd-pd2', 'bd-pd3', 'bd-loop', 'bd-b40', 'bd-q', 'bd-b32', 'bd-t32', 'bd-tg', 'bd-tgl', 'bd-k8', 'bd-k12', 'bd-sw0', 'bd-sw1', 'bd-pg', 'bd-fhd', 'bd-fsp', 'bd-ftl', 'bd-fb0', 'bd-fb1', 'bd-fb2', 'bd-fb3', 'bd-fb4', 'bd-fb5'];
  // full board state each frame; pop times (t0) of 99 keep an item hidden, -9 shows it from the start
  const boardSet = (E, t, o) => {
    for (let i = 0; i < 4; i++) E['bd-pd' + i].setAttribute('opacity', clamp(o.lit ? o.lit[i] : 0, 0, 1).toFixed(2));
    E['bd-loop'].setAttribute('opacity', clamp(o.loop || 0, 0, 1).toFixed(2));
    const h = o.hl40 || 0; E['bd-b40'].setAttribute('stroke', h > 0.05 ? '#E5402F' : INK); E['bd-b40'].setAttribute('stroke-width', (3 + 4 * h * (0.6 + 0.4 * Math.sin(t * 10))).toFixed(1));
    E['bd-q'].setAttribute('opacity', clamp(o.q === undefined ? 1 : o.q, 0, 1).toFixed(2));
    E['bd-b32'].setAttribute('width', ((B32 - BD.bar0) * clamp(o.b32 || 0, 0, 1)).toFixed(1));
    put(E['bd-t32'], B32 + 22, BD.r1, 1, 0, t, o.t32 === undefined ? 99 : o.t32);
    const tg = clamp(o.tg || 0, 0, 1); E['bd-tg'].setAttribute('y2', lerp(TG0, TG1, tg).toFixed(1)); E['bd-tg'].setAttribute('opacity', tg > 0 ? 1 : 0);
    put(E['bd-tgl'], TGX, 332, 1, 0, t, o.tgl === undefined ? 99 : o.tgl);
    const p12 = 1 + 0.14 * (o.p12 || 0) * (0.5 + 0.5 * Math.sin(t * 9));
    put(E['bd-k8'], (B32 + B40) / 2, KY, 1, 0, t, o.k8 === undefined ? 99 : o.k8);
    put(E['bd-k12'], (TGX + B32) / 2, KY, p12, 0, t, o.k12 === undefined ? 99 : o.k12);
    put(E['bd-sw0'], 1984, BD.r0, 0.42, 0, t, o.sw0 === undefined ? 99 : o.sw0); put(E['bd-sw1'], 1984, BD.r1, 0.42, 0, t, o.sw1 === undefined ? 99 : o.sw1);
    const pg = clamp(o.pg || 0, 0, 1); E['bd-pg'].setAttribute('opacity', pg > 0 ? 1 : 0); E['bd-pg'].setAttribute('transform', 'translate(0 ' + BD.y0 + ') scale(1 ' + Math.max(pg, 0.001).toFixed(3) + ') translate(0 ' + -BD.y0 + ')');
    const f = o.fish || {}, dr = (c, v) => { v = clamp(v || 0, 0, 1); E[c].setAttribute('stroke-dashoffset', (1 - v).toFixed(3)); E[c].setAttribute('opacity', v > 0 ? 1 : 0); };
    dr('bd-fhd', f.hd); dr('bd-fsp', f.sp); dr('bd-ftl', f.tl); for (let i = 0; i < 6; i++) dr('bd-fb' + i, f.bn ? f.bn[i] : 0);
  };
  // the steps of PDCA so far: earlier steps stay half lit, the current one full
  const litTo = (n, k) => [0, 1, 2, 3].map((i) => (i < n ? 0.5 : i === n ? k : 0));

  // ------------------------------------------------------------------------------------------------ the shared shop (episodes 1-3, same drawing as episode 1)
  const bookBoard = () => '<g transform="translate(' + BOARDX + ' ' + BOARDY + ')"><rect x="-104" y="-76" width="208" height="152" rx="10" fill="#C99A62" stroke="' + INK + '" stroke-width="6"/><rect x="-92" y="-64" width="184" height="128" rx="4" fill="#E9CFA3"/>' +
    '<rect x="-80" y="-54" width="62" height="78" rx="3" fill="#fff" stroke="#B9AFA2" stroke-width="3" transform="rotate(-3)"/><path d="M-72 -36 H-28 M-72 -22 H-30 M-72 -8 H-34" stroke="#B9AFA2" stroke-width="4"/><circle cx="-50" cy="-52" r="6" fill="#E5402F"/>' +
    '<rect x="4" y="-50" width="72" height="54" rx="3" fill="#FFF4E3" stroke="#B9AFA2" stroke-width="3" transform="rotate(3)"/><path d="M14 -34 H64 M14 -20 H58" stroke="#B9AFA2" stroke-width="4"/><circle cx="40" cy="-46" r="6" fill="#2B7A4B"/></g>' +
    '<rect x="' + (BOOKX - 40) + '" y="' + (BOOKY + 28) + '" width="80" height="10" rx="4" fill="#8E6A44" stroke="' + INK + '" stroke-width="3"/><g transform="translate(' + BOOKX + ' ' + BOOKY + ')">' + bookSVG() + '</g>';
  const rack = () => '<g><rect x="984" y="556" width="10" height="264" rx="4" fill="#8E99A8" stroke="' + INK + '" stroke-width="3"/><rect x="1126" y="556" width="10" height="264" rx="4" fill="#8E99A8" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="978" y="596" width="164" height="10" rx="4" fill="#B9C2CE" stroke="' + INK + '" stroke-width="3"/><rect x="978" y="696" width="164" height="10" rx="4" fill="#B9C2CE" stroke="' + INK + '" stroke-width="3"/><rect x="978" y="790" width="164" height="10" rx="4" fill="#B9C2CE" stroke="' + INK + '" stroke-width="3"/>' +
    '<g transform="translate(1035 696)">' + boxSVG('', '#C9B28A') + '</g><g transform="translate(1085 696)">' + boxSVG('', '#D9A86C') + '</g></g>';
  const world = () => R.shopBG(0) + boardSVG() + bookBoard() + '<g transform="translate(760 300) scale(.75)">' + calSVG('cal') + '</g>' + rack() +
    '<g transform="translate(1035 596)">' + boxSVG('bxA') + '</g><g transform="translate(1085 596)">' + boxSVG('bxB', '#E0B97E') + '</g>' +
    '<g transform="translate(' + PASSX + ' 700)">' + passSVG() + '</g><g transform="translate(' + PASSX + ' 560)">' + signSVG('จุดส่ง') + '</g>' +
    '<g transform="translate(' + STOVEX + ' 640)">' + stoveSVG('stv') + '</g><g transform="translate(' + PADX + ' 640)">' + padSVG() + '</g>';
  // the log table as in episode 1: front plane, top at 740, drawn over the people who stand behind it; the stack of real logs on its left
  const table = () => '<g transform="translate(' + TABLEX + ' ' + TTOP + ')"><rect x="-96" y="0" width="192" height="16" rx="6" fill="#C7791A" stroke="' + INK + '" stroke-width="5"/><rect x="-78" y="16" width="14" height="144" fill="#8E5A18"/><rect x="64" y="16" width="14" height="144" fill="#8E5A18"/></g>' +
    '<g transform="translate(1995 ' + TTOP + ') scale(.8)">' + logsSVG() + '</g>';
  const WORLD = ['cal', 'bxA', 'bxB', 'stv-fl'].concat(BOARD);
  const flame = (E, t) => { E['stv-fl'].style.opacity = (0.75 + 0.25 * Math.sin(t * 17)).toFixed(2); };
  const tape = (W, H) => CF.tape(CF.L(W, H), 'tp');
  // the chef stirring at the stove (background business)
  const cooking = (ck, t) => { stand(ck, 1345, FLOOR, 1, t, 3); hand(ck, 1, STOVEX - 32, 588 + Math.sin(t * 7) * 4, 1); ck.rest(0, 0); gaze(ck, STOVEX, 600); ck.face('flat', 0, 0); };

  // =========================================================================================== 1 question: the missing step is known; will a daily booking check really cut the wait?
  CF.scenes.question = {
    init(host, api) {
      const T = HEARD(api, 'question'), W = api.W, H = api.H;
      this.C = { lost: T('หายไป'), chk: T('เช็กยอดจอง'), morn: T('ทุกเช้า'), less: T('รอน้อยลง'), real: T('จริงไหม'), shop: T('ร้านนี้'), pd: T('พีดีซีเอ') };
      const body = world() + person('ck') + person('ow') + person('hs') + table() + clipboard('cbd') + sheetSVG('bks') + dclkSVG('dck');
      const V = H > W;
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + tape(W, H) + '<p class="sticker pdt" style="font-size:' + (V ? 76 : 70) + 'px">PDCA</p>');
      finish(host, this); this.P = mkPeople(host, ['ck', 'ow', 'hs']); this.host = host;
      this.E = grab(host, WORLD.concat(['cbd', 'bks', 'dck', 'pdt']));
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, V = this.V, { ow, hs, ck } = P;
      camSet(this, t, [[0, 1420, 540, 1.2], [C.chk, 1562, 540, 1.3]], [[0, 1720, 560, 1.4], [C.chk, 1914, 560, 1.4]]);
      flame(E, t); peel(this.host, 'cal', 0);
      // chef: brings the booking sheet along the back lane, lays it on the table at "check", steps back behind the owner
      const mv = go(ck, t, [[0, 1480], [C.chk - 0.35, 2000], [C.morn + 0.2, 2000], [C.morn + 1.0, 1690]], BACK, 1, 3);
      const lay = seg(t, C.chk - 0.3, C.chk + 0.35);
      if (lay <= 0) { const h = hand(ck, 1, ck.st.x + ck.st.flip * 62, ck.st.y - (mv ? 200 : 235), 1); put(E.bks, h[0] + ck.st.flip * 14, h[1] - 44, 0.8, ck.st.flip * -6, 99, 0); }
      else if (lay < 1) { const h = hand(ck, 1, lerp(ck.st.x + 62, ST[0], ez(lay)), lerp(ck.st.y - 235, ST[1] - 20, ez(lay)), 1); put(E.bks, lerp(h[0] + 14, ST[0], lay), lerp(h[1] - 44, ST[1], lay), lerp(0.8, ST[2], lay), lerp(-6, -10, lay), 99, 0); }
      else { put(E.bks, ST[0], ST[1], ST[2], -10, 99, 0); ck.rest(1, 0); }
      ck.rest(0, 0); gaze(ck, ST[0], t < C.chk ? 600 : ST[1]); ck.face('smile', 0, 0); setTicks(this.host, 'bks', [1, 1, 1]);
      // lead: log clipboard in one hand, puts a small clock on the table at "every morning"
      stand(hs, 2200, FLOOR, -1, t, 1); holdBoard(hs, E.cbd, 0);
      const pl = seg(t, C.morn - 0.45, C.morn + 0.2), cy = CLK[1] - 29;
      if (pl < 1) { const h = hand(hs, 1, lerp(hs.st.x - 60, CLK[0], ez(pl)), lerp(hs.st.y - 190, cy, ez(pl)), 1); put(E.dck, h[0], h[1] + 29, CLK[2], 0, 99, 0); }
      else { put(E.dck, CLK[0], CLK[1], CLK[2], 0, 99, 0); if (t < C.morn + 0.5) hand(hs, 1, CLK[0], cy, 1); else hs.rest(1, 0); }
      gaze(hs, t < C.morn - 0.5 ? ST[0] : (t < C.less ? CLK[0] : 2100), t < C.less ? 710 : 432); hs.face('smile', 0, 0);
      // owner: points at the empty "after" row while asking "really?"
      stand(ow, OWX, FLOOR, 1, t, 0);
      const pt = t > C.less - 0.25 && t < C.real + 0.7;
      if (pt) hand(ow, 1, B40 + 22, BD.r1, 1); else ow.rest(1, 0);
      ow.rest(0, 0); gaze(ow, pt || t > C.shop ? 2100 : (t < C.chk + 0.4 ? ck.st.x : CLK[0]), pt ? BD.r1 : 640); ow.face(pt ? 'worry' : 'flat', pt ? 1 : 0, 0);
      // board: the "after" row is still an empty box with "?"; the four PDCA steps light up in turn at the word "PDCA"
      const lit = [0, 1, 2, 3].map((i) => seg(t, C.pd - 0.05 + i * 0.16, C.pd + 0.1 + i * 0.16));
      boardSet(E, t, { lit, loop: seg(t, C.pd + 0.7, C.pd + 1.0), q: 1 });
      CF.pop(E.pdt, t, C.pd, undefined, KIT.at(V ? 80 : 720, V ? 350 : 160), -4);
    },
  };

  // =========================================================================================== 2 plan: target 20 (was 40), measure from joining the queue to getting the food, same way before and after
  CF.scenes.plan = {
    init(host, api) {
      const T = HEARD(api, 'plan'), W = api.W, H = api.H;
      this.C = { one: T('หนึ่ง'), plan: T('วางแผน'), goal: T('ตั้งเป้า'), n20: T('ยี่สิบนาที'), n40: T('สี่สิบนาที'), keep: T('เก็บเวลา'), start: T('เริ่มรอ'), got: T('ได้รับอาหาร'), same: T('วิธีเดียวกัน'), bef: T('ก่อนและหลัง'), aft: T('หลังลอง') };
      const body = world() + person('ck') + person('wt') + person('cu') + person('hs') + person('ow') + table() +
        clipboard('cbd') + stripSVG('stp') + swSVG('swo') + sheetSVG('bks') + dclkSVG('dck') + plateSVG('ppl') +
        '<g transform="translate(480 966)">' + tag('tgS', 'เริ่มรอ', '#FFE680', 28) + '</g><g transform="translate(1700 470)">' + tag('tgG', 'ได้อาหาร', '#BFE5CC', 28) + '</g>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + tape(W, H));
      finish(host, this); this.P = mkPeople(host, ['ck', 'wt', 'cu', 'hs', 'ow']); this.host = host;
      this.E = grab(host, WORLD.concat(['cbd', 'stp', 'swo', 'bks', 'dck', 'ppl', 'tgS', 'tgG']));
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, { ow, hs, ck, wt, cu } = P;
      // board shot; a cut to the whole shop at "measure the time" (start of the wait, then the pass), back to the board at "the same way"
      const wide = t >= C.keep - 0.12 && t < C.same - 0.15;
      if (wide) camSet(this, t, [[C.keep, 1000, 560, 1.0], [C.got + 0.5, 1150, 560, 1.0]], [[C.keep, 800, 560, 1.0], [C.start + 0.3, 800, 560, 1.0], [C.got + 0.2, 1400, 560, 1.0]]);
      else camSet(this, t, [[0, 1700, 500, 1.6]], [[0, 1940, 560, 1.5]]);
      flame(E, t); peel(this.host, 'cal', 0);
      put(E.bks, ST[0], ST[1], ST[2], -10, 99, 0); setTicks(this.host, 'bks', [1, 1, 1]); put(E.dck, CLK[0], CLK[1], CLK[2], 0, 99, 0);
      put(E.ppl, PASSX, 700, 1, 0, 99, 0);
      cooking(ck, t);
      stand(wt, 1620, FLOOR, 1, t, 5); idle(wt, t, 5); gaze(wt, PASSX, 690); wt.face('flat', 0, 0);
      stand(cu, 480, FRONT, 1, t, 4); idle(cu, t, 4); gaze(cu, 680, 640); cu.face('flat', 0, 0);
      // owner: carries the red target strip to the board and sticks it on at "twenty", points at the old 40 bar at "forty", steps back; holds up a stopwatch at "the same way"
      const ox = go(ow, t, [[0, OWX], [C.goal - 0.6, OWX], [C.goal + 0.2, 1990], [C.n40 + 0.7, 1990], [C.keep - 0.15, OWX]], FLOOR, 1, 0);
      const d = seg(t, C.n20 - 0.45, C.n20 + 0.15), placed = d >= 1, drawing = t > C.n20 - 0.45 && t < C.n20 + 0.5, tap = t > C.n40 - 0.2 && t < C.n40 + 0.6;
      if (!placed) { const h = hand(ow, 1, lerp(ow.st.x + 56, TGX, ez(d)), lerp(ow.st.y - 120, TG0 + 6, ez(d)), 1); put(E.stp, h[0], h[1], 1, 0, 99, 0); }
      else { E.stp.style.opacity = 0; if (drawing) hand(ow, 1, TGX, TG0 + 6, 1); }
      if (tap) hand(ow, 1, B40 - 30 + Math.sin(t * 16) * 6, BD.r0 + 6, 1); else if (placed && !drawing) ow.rest(1, 0);
      const swUp = seg(t, C.same - 0.3, C.same + 0.2);
      if (swUp > 0) { const h = hand(ow, 0, ow.st.x + lerp(40, 66, swUp), ow.st.y - lerp(130, 290, swUp), -1); put(E.swo, h[0] + 4, h[1] - 22, 1, 0, 99, 0); q(this.host, '.swo-h').setAttribute('transform', 'rotate(' + ((t * 140) % 360).toFixed(1) + ')'); }
      else { if (!ox) ow.rest(0, 0); E.swo.style.opacity = 0; }
      gaze(ow, drawing ? TGX : (tap ? B40 : 2050), drawing ? 400 : 400); ow.face(drawing || tap ? 'flat' : 'smile', 0, 0);
      // lead (out in the shop with the log): points left at where the wait starts, then right at the pass where the food is handed over
      const turn = t > C.got - 0.2;
      stand(hs, 960, FRONT, turn ? 1 : -1, t, 1); holdBoard(hs, E.cbd, 0);
      const pS = t > C.start - 0.25 && t < C.got - 0.2, pG = t > C.got - 0.1 && t < C.same - 0.2;
      if (pS) hand(hs, 1, 520, 700, 1); else if (pG) hand(hs, 1, PASSX, 620, 1); else hs.rest(1, 0);
      gaze(hs, turn ? PASSX : 480, 650); hs.face('smile', 0, 0);
      put(E.tgS, 0, 0, 1, 0, t, C.start - 0.05); put(E.tgG, 0, 0, 1, 0, t, C.got - 0.05);
      // board: P lights at "plan"; the target strip stays on the board once stuck, label after; the 40 bar flashes at "forty"; one stopwatch icon per row at "before" and "after"
      boardSet(E, t, { lit: litTo(0, seg(t, C.plan - 0.1, C.plan + 0.2)), tg: placed ? 1 : 0, tgl: C.n20 + 0.35, hl40: tap ? 1 : 0, q: 1, sw0: C.bef, sw1: C.aft });
    },
  };

  // =========================================================================================== 3 do: the chef checks the bookings before prepping (two Saturdays); the lead logs the wait
  CF.scenes.do = {
    init(host, api) {
      const T = HEARD(api, 'do'), W = api.W, H = api.H;
      this.C = { do_: T('ลงมือ'), chk: T('เช็กยอดจอง'), prep: T('เตรียมของ'), sat: T('สองวันเสาร์'), head: T('หัวหน้าครัว'), nw: T('วิธีใหม่'), lead: T('หัวหน้าร้าน'), keep: T('เก็บเวลารอ') };
      const body = world() + person('ck') + person('hs') + person('wt') + person('cu') + table() +
        sheetSVG('bks') + boxSVG('mvA') + boxSVG('mvB', '#E0B97E') + clipboard('cbd') + penSVG('pn') + plateSVG('ppl') + swSVG('sww') + dclkSVG('dck') +
        '<g class="clk" opacity="0"><circle r="34" fill="none" stroke="#E5402F" stroke-width="5"/></g>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + tape(W, H));
      finish(host, this); this.P = mkPeople(host, ['ck', 'hs', 'wt', 'cu']); this.host = host;
      this.E = grab(host, WORLD.concat(['bks', 'mvA', 'mvB', 'cbd', 'pn', 'ppl', 'sww', 'dck', 'clk']));
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, host = this.host, { ck, hs, wt, cu } = P;
      // shot A at the booking board; hard cut at "the lead" to the pass
      const cut = C.lead - 0.3, B = t >= cut;
      if (!B) camSet(this, t, [[0, 900, 520, 1.3], [C.prep + 0.3, 1000, 520, 1.3]], [[0, 900, 560, 1.4], [C.prep + 0.3, 1040, 560, 1.4]]);
      else camSet(this, t, [[0, 1562, 540, 1.3]], [[0, 1760, 560, 1.4]]);
      flame(E, t); put(E.dck, CLK[0], CLK[1], CLK[2], 0, 99, 0);
      // the calendar turns from the first Saturday to the second at "two Saturdays"
      peel(host, 'cal', seg(t, C.sat, C.sat + 0.7));
      // chef: walks to the booking board, takes the sheet at "check the bookings", ticks it, carries a box to the counter at "prep";
      // second Saturday: ticks again ("the new way"), second box
      const KX = [[0, 660], [C.chk - 0.75, 900], [C.prep, 900], [C.prep + 0.8, 1110], [C.prep + 1.15, 1110], [C.sat + 0.9, 900], [C.nw - 0.1, 900], [C.nw + 0.8, 1160], [C.nw + 1.4, 1170]];
      const mov = go(ck, t, KX, FLOOR, 1, 3), f = ck.st.flip;
      // the right hand reaches up to the sheet's foot, unpins it and brings it down into the left hand, which holds it from then on
      const rch = seg(t, C.chk - 0.7, C.chk - 0.35), take = seg(t, C.chk - 0.35, C.chk + 0.05), grab1 = rch > 0 && take < 1, foot = [SW[0] + 5, SW[1] + 57];
      if (take <= 0) { put(E.bks, SW[0], SW[1], SW[2], 0, 99, 0); ck.rest(0, 0); if (rch > 0) hand(ck, 1, lerp(ck.st.x + 60, foot[0], ez(rch)), lerp(ck.st.y - 120, foot[1], ez(rch)), 1); }
      else if (take < 1) {
        const h0 = hand(ck, 0, ck.st.x + f * 58, ck.st.y - 225, 1), hold = [h0[0] + f * 14, h0[1] - 44], sx = lerp(SW[0], hold[0], ez(take)), sy = lerp(SW[1], hold[1], ez(take));
        hand(ck, 1, sx + 5, sy + 57 * lerp(1, 0.6, take), 1); put(E.bks, sx, sy, SW[2], lerp(0, f * -6, take), 99, 0);
      }
      else { const h = hand(ck, 0, ck.st.x + f * 58, ck.st.y - (mov ? 205 : 225), 1); put(E.bks, h[0] + f * 14, h[1] - 44, 0.8, f * -6, 99, 0); }
      const tick = (a) => [0, 1, 2].map((i) => seg(t, a + i * 0.3, a + i * 0.3 + 0.12));
      const t1 = tick(C.chk + 0.35), t2 = tick(C.head + 0.2), reset = seg(t, C.sat, C.sat + 0.15);
      setTicks(host, 'bks', t < C.sat ? t1 : (t < C.head ? [1 - reset, 1 - reset, 1 - reset] : t2));
      const ticking = (t > C.chk + 0.25 && t < C.chk + 1.1) || (t > C.head + 0.1 && t < C.head + 1.0);
      // boxes: A goes to the counter after the first check, B after the second
      const carry = (el, a, b, x1, rx) => {
        const k = seg(t, a, a + 0.35), done = t >= b;
        if (t < a) { E[rx].style.opacity = 1; el.style.opacity = 0; return false; }
        E[rx].style.opacity = 0;
        if (done) { put(el, x1, 622, 1, 0, 99, 0); return false; }
        const h = hand(ck, 1, lerp(rx === 'bxA' ? 1035 : 1085, ck.st.x + f * 62, ez(k)), lerp(578, ck.st.y - 170, ez(k)), 1);
        const pl = seg(t, b - 0.35, b), hx = lerp(h[0], x1, pl), hy = lerp(h[1], 602, pl);
        if (pl > 0) hand(ck, 1, hx, hy, 1);
        put(el, hx, hy + 19, 1, 0, 99, 0); return true;
      };
      const cA = carry(E.mvA, C.prep - 0.1, C.prep + 1.15, 1190, 'bxA'), cB = carry(E.mvB, C.nw - 0.15, C.nw + 1.4, 1240, 'bxB');
      if (ticking && !cA && !cB) hand(ck, 1, ck.st.x + f * 60, ck.st.y - 200 + Math.sin(t * 18) * 6, 1); else if (!cA && !cB && !grab1) ck.rest(1, 0);
      gaze(ck, cA || cB ? 1190 : ck.st.x + f * 80, cA || cB ? 600 : 560); ck.face('smile', 0, 0);
      // the pass: the waiter takes the plate, carries it to the customer, hands it over and stops the stopwatch; the lead writes the time down
      const L = C.lead;
      go(wt, t, [[0, 1630], [L + 0.05, 1630], [L + 0.75, 1770]], FLOOR, 1, 5);
      const pick = seg(t, L - 0.3, L), give = seg(t, L + 0.75, L + 1.05), got = t >= L + 1.05;
      if (t < L - 0.3) { put(E.ppl, PASSX, 700, 1, 0, 99, 0); wt.rest(1, 0); }
      else if (!got) {
        const tx = give > 0 ? lerp(wt.st.x + 62, 1828, give) : wt.st.x + 62, ty = give > 0 ? lerp(wt.st.y - 160, 680, give) : wt.st.y - 160;
        const h = hand(wt, 1, pick < 1 ? lerp(PASSX, tx, pick) : tx, pick < 1 ? lerp(690, ty, pick) : ty, 1); put(E.ppl, h[0] + 6, h[1] + 2, 1, 0, 99, 0);
      } else wt.rest(1, 0);
      const swk = seg(t, C.keep - 0.2, C.keep + 0.2), clickT = C.keep + 0.35, stopped = t >= clickT;
      const sh = hand(wt, 0, wt.st.x + lerp(30, 60, swk), wt.st.y - lerp(120, 250, swk), -1);
      put(E.sww, sh[0] + 4, sh[1] - 22, 1, 0, 99, 0);
      q(host, '.sww-h').setAttribute('transform', 'rotate(' + ((stopped ? clickT : t) * 140 % 360).toFixed(1) + ')');
      const ckk = seg(t, clickT, clickT + 0.35); put(E.clk, sh[0] + 4, sh[1] - 22, 1 + ckk, 0, 99, 0); E.clk.style.opacity = (ckk > 0 && ckk < 1 ? 1 - ckk : 0).toFixed(2);
      gaze(wt, got ? sh[0] : 1880, got ? sh[1] - 20 : 680); wt.face(stopped ? 'smile' : 'flat', 0, 0);
      stand(cu, 1880, FRONT, -1, t, 4); cu.rest(0, 0);
      if (got) { const ch = hand(cu, 1, cu.st.x - 64, cu.st.y - 175, 1); put(E.ppl, ch[0] - 6, ch[1] + 2, 1, 0, 99, 0); } else cu.rest(1, 0);
      gaze(cu, 1780, 640); cu.face(got ? 'smile' : 'flat', 0, 0);
      stand(hs, 1500, FLOOR, 1, t, 1); const lb = holdBoard(hs, E.cbd, 0.4);
      if (t > C.keep - 0.1) jot(hs, E.pn, t, lb[0] + 22, lb[1] - 20); else { hs.rest(1, 0); E.pn.style.opacity = 0; }
      gaze(hs, t > C.keep ? lb[0] + 20 : wt.st.x, t > C.keep ? lb[1] : 640); hs.face('flat', 0, 0);
      boardSet(E, t, { lit: litTo(1, seg(t, C.do_ - 0.1, C.do_ + 0.2)), tg: 1, tgl: -9, q: 1, sw0: -9, sw1: -9 });
    },
  };

  // =========================================================================================== 4 check: 40 -> 32, down 8, still 12 over the target of 20; "don't call it done"
  CF.scenes.check = {
    init(host, api) {
      const T = HEARD(api, 'check'), W = api.W, H = api.H;
      this.C = { chk: T('ตรวจ'), res: T('ผลทดลอง'), n32: T('สามสิบสอง'), down: T('ลดลง'), n8: T('แปดนาที'), but: T('แต่ยัง'), over: T('เกินเป้า'), n12: T('อีกสิบสอง'), dont: T('อย่าเพิ่ง'), end: T('จบงาน') };
      const body = world() + person('wt') + person('ow') + person('hs') + table() + clipboard('cbd') + penSVG('pn') + sheetSVG('bks') + dclkSVG('dck');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + tape(W, H));
      finish(host, this); this.P = mkPeople(host, ['wt', 'ow', 'hs']); this.host = host;
      this.E = grab(host, WORLD.concat(['cbd', 'pn', 'bks', 'dck']));
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, { ow, hs, wt } = P;
      camSet(this, t, [[0, 1700, 480, 1.6], [C.res, 1735, 470, 1.7]], [[0, 1940, 560, 1.5]]);
      flame(E, t); peel(this.host, 'cal', 1); put(E.bks, SW[0], SW[1], SW[2], 0, 99, 0); setTicks(this.host, 'bks', [1, 1, 1]); put(E.dck, CLK[0], CLK[1], CLK[2], 0, 99, 0);
      // lead: lifts the logs at "the result", steps up to the board and draws the new bar up to 32 (marker tip up), then steps back so the brackets show
      go(hs, t, [[0, 2200], [C.n32 - 1.0, 2200], [C.n32 - 0.6, 2130], [C.n32 + 0.8, 2130], [C.n32 + 1.4, 2225]], FLOOR, -1, 1);
      const up = seg(t, C.res - 0.2, C.res + 0.3) * (1 - seg(t, C.n32 - 0.7, C.n32 - 0.4));
      holdBoard(hs, E.cbd, up);
      const d = seg(t, C.n32 - 0.4, C.n32 + 0.5), drawing = t > C.n32 - 0.6 && t < C.n32 + 0.7;
      if (drawing) penUp(hs, 1, E.pn, lerp(BD.bar0 + 4, B32, d), BD.r1 + 4); else { hs.rest(1, 0); E.pn.style.opacity = 0; }
      gaze(hs, drawing ? lerp(BD.bar0, B32, d) : (up > 0.5 ? 2240 : 2080), drawing ? BD.r1 : (up > 0.5 ? 560 : 440)); hs.face(t > C.over ? 'flat' : 'smile', 0, 0);
      // waiter cheers after "eight minutes"; the owner turns to the waiter with a raised palm at "don't call it done yet", the arms come down
      stand(wt, 1690, FLOOR, 1, t, 5);
      const ch = seg(t, C.n8 + 0.2, C.n8 + 0.5) * (1 - seg(t, C.dont + 0.15, C.dont + 0.6));
      if (ch > 0) cheer(wt, ch * (0.9 + 0.1 * Math.sin(t * 12))); else idle(wt, t, 5);
      gaze(wt, t > C.dont ? OWX : 2080, t > C.dont ? 500 : 440); wt.face(ch > 0.4 ? 'open' : (t > C.dont + 0.5 ? 'flat' : 'smile'), 0, 0);
      const turn = t > C.dont - 0.1;
      stand(ow, OWX, FLOOR, turn ? -1 : 1, t, 0);
      const palm = seg(t, C.dont - 0.1, C.dont + 0.2);
      if (palm > 0) ow.reach(1, lerp(55, 92, palm), lerp(-112, -300, palm), 1); else ow.rest(1, 0);
      ow.rest(0, 0); gaze(ow, turn ? 1690 : 2080, turn ? 500 : 440); ow.face(t > C.over - 0.1 ? 'worry' : 'flat', t > C.over - 0.1 ? 1 : 0, 0);
      boardSet(E, t, { lit: litTo(2, seg(t, C.chk - 0.1, C.chk + 0.2)), tg: 1, tgl: -9, sw0: -9, sw1: -9, q: 1 - seg(t, C.n32 - 0.4, C.n32 - 0.1), b32: d, t32: C.n32 + 0.35, k8: C.n8 - 0.1, k12: C.n12 - 0.1, p12: t > C.n12 + 0.3 ? 1 : 0 });
    },
  };

  // =========================================================================================== 5 act: keep the booking check as routine; bring the remaining 12 minutes back to the table
  CF.scenes.act = {
    init(host, api) {
      const T = HEARD(api, 'act'), W = api.W, H = api.H;
      this.C = { adj: T('ปรับ'), keep: T('เก็บขั้นตอน'), chk: T('เช็กยอดจอง'), back: T('กลับมาถาม'), rest: T('เวลาที่เหลือ'), stuck: T('ไปติด'), where: T('ตรงไหนอีก') };
      const body = world() + person('ck') + person('wt') + person('ow') + person('hs') + table() +
        sheetSVG('bks') + tag('tgM', 'ทุกเช้า', '#BFE5CC', 22, '#1E5C38') + clipboard('cbd') + tentSVG('tnt') + dclkSVG('dck') + qmSVG('qm') + boxSVG('mvA') + boxSVG('mvB', '#E0B97E');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + tape(W, H));
      finish(host, this); this.P = mkPeople(host, ['ck', 'wt', 'ow', 'hs']); this.host = host;
      this.E = grab(host, WORLD.concat(['bks', 'tgM', 'cbd', 'tnt', 'dck', 'qm', 'mvA', 'mvB']));
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, host = this.host, { ck, wt, ow, hs } = P;
      const cut = C.back - 0.15, B = t >= cut;
      if (!B) camSet(this, t, [[0, 960, 520, 1.45]], [[0, 960, 560, 1.4]]);
      else camSet(this, t, [[0, 1660, 520, 1.5]], [[0, 1940, 560, 1.5]]);
      flame(E, t); peel(host, 'cal', 1); put(E.dck, CLK[0], CLK[1], CLK[2], 0, 99, 0);
      E.bxA.style.opacity = 0; E.bxB.style.opacity = 0; put(E.mvA, 1190, 622, 1, 0, 99, 0); put(E.mvB, 1240, 622, 1, 0, 99, 0);
      // chef: pins the checked sheet back on the board ("keep the step"); then passes the green "every morning" tag from the left hand to the right and presses it under the sheet
      stand(ck, 900, FLOOR, 1, t, 3);
      const pin = seg(t, C.keep - 0.1, C.keep + 0.45), tg1 = seg(t, C.chk - 0.45, C.chk - 0.15), tg2 = seg(t, C.chk - 0.15, C.chk + 0.35);
      const mid = [ck.st.x + 30, ck.st.y - 200], hip = [ck.st.x - 58, ck.st.y - 118], TGP = [SW[0], SW[1] + 54];
      if (pin < 1) { const h = hand(ck, 1, lerp(ck.st.x + 62, SW[0] + 5, ez(pin)), lerp(ck.st.y - 150, SW[1] + 57, ez(pin)), 1); put(E.bks, h[0] - 5, h[1] - 57, SW[2], lerp(-6, 0, pin), 99, 0); }
      else { put(E.bks, SW[0], SW[1], SW[2], 0, 99, 0); }
      setTicks(host, 'bks', [1, 1, 1]);
      if (tg2 >= 1) { put(E.tgM, TGP[0], TGP[1], 0.7, -4, 99, 0); ck.rest(0, 0); if (t < C.chk + 0.7) hand(ck, 1, TGP[0], TGP[1] + 6, 1); else ck.rest(1, 0); }
      else if (tg2 > 0) { ck.rest(0, 0); const h = hand(ck, 1, lerp(mid[0], TGP[0], ez(tg2)), lerp(mid[1], TGP[1] + 6, ez(tg2)), 1); put(E.tgM, h[0], h[1] - 6, 0.7, lerp(0, -4, tg2), 99, 0); }
      else {
        const h = hand(ck, 0, lerp(hip[0], mid[0] - 8, ez(tg1)), lerp(hip[1], mid[1], ez(tg1)), 1); put(E.tgM, h[0] + 4, h[1] - 6, 0.7, 0, 99, 0);
        if (pin >= 1) { if (tg1 > 0) hand(ck, 1, lerp(ck.st.x + 60, mid[0] + 8, ez(tg1)), lerp(ck.st.y - 118, mid[1], ez(tg1)), 1); else ck.rest(1, 0); }
      }
      gaze(ck, tg1 > 0 && tg2 <= 0 ? mid[0] : SW[0], tg1 > 0 && tg2 <= 0 ? mid[1] : SW[1] + 30); ck.face('smile', 0, 0);
      // table: the lead stands the "12 over the target" card in the middle of the table; the owner asks where the rest is stuck
      stand(hs, 2150, FLOOR, -1, t, 1); holdBoard(hs, E.cbd, 0);
      const pc = seg(t, C.back + 0.05, C.back + 0.8), TP = [2045, TTOP - 50];
      if (pc < 1) { const h = hand(hs, 1, lerp(hs.st.x - 60, TP[0], ez(pc)), lerp(hs.st.y - 200, TP[1], ez(pc)), 1); put(E.tnt, h[0] - 15, h[1] + 50, 0.76, 0, 99, 0); }
      else { put(E.tnt, TP[0] - 15, TTOP, 0.76, 0, 99, 0); if (t < C.back + 1.2) hand(hs, 1, TP[0], TP[1], 1); else hs.rest(1, 0); }
      gaze(hs, TABLEX, TTOP - 40); hs.face('flat', 0, 0);
      stand(ow, OWX, FLOOR, 1, t, 0); ow.rest(0, 0);
      const think = t > C.stuck - 0.2;
      if (think) ow.reach(1, 34, -282, 1); else ow.rest(1, 0);
      gaze(ow, think ? 2080 : 2060, think ? 470 : 620); ow.face(think ? 'worry' : 'flat', think ? 1 : 0, think ? 6 : 0);
      put(E.qm, 1790, 380, 1, 0, t, C.where - 0.05);
      stand(wt, 1640, FLOOR, 1, t, 5); idle(wt, t, 5); gaze(wt, 2060, 620); wt.face('flat', 0, 0);
      boardSet(E, t, { lit: litTo(3, seg(t, C.adj - 0.1, C.adj + 0.2)), tg: 1, tgl: -9, sw0: -9, sw1: -9, q: 0, b32: 1, t32: -9, k8: -9, k12: -9, p12: t > C.rest - 0.1 ? 1 : 0 });
    },
  };

  // =========================================================================================== 6 learn: plan, do, check, act from what was really found; not there yet, so collect doubts, don't just repeat
  CF.scenes.learn = {
    init(host, api) {
      const T = HEARD(api, 'learn'), W = api.W, H = api.H;
      this.C = { pd: T('พีดีซีเอ'), p: T('วางแผน'), d: T('ลงมือ'), c: T('ตรวจ'), a: T('แล้วปรับ'), real: T('ผลที่พบจริง'), not: T('ยังไม่ถึงเป้า'), dbt: T('ข้อสงสัย'), no: T('ไม่ใช่ทำซ้ำ'), lrn: T('เรียนรู้') };
      const body = world() + person('ck') + person('wt') + person('ow') + person('hs') + table() + doubtSVG('dbp') + penSVG('pn') + sheetSVG('bks') + dclkSVG('dck');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + tape(W, H));
      finish(host, this); this.P = mkPeople(host, ['ck', 'wt', 'ow', 'hs']); this.host = host;
      this.E = grab(host, WORLD.concat(['dbp', 'pn', 'bks', 'dck']));
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, host = this.host, { ck, wt, ow, hs } = P;
      camSet(this, t, [[0, 1500, 540, 1.2]], [[0, 1884, 560, 1.3]]);
      flame(E, t); peel(host, 'cal', 1); put(E.bks, SW[0], SW[1], SW[2], 0, 99, 0); setTicks(host, 'bks', [1, 1, 1]); put(E.dck, CLK[0], CLK[1], CLK[2], 0, 99, 0);
      const ptC = t > C.dbt - 0.1 && t < C.no - 0.2, ptW = t > C.dbt + 0.35 && t < C.no - 0.2, happy = t > C.lrn;
      // chef points at the stove, the waiter at the queue: the two doubts; the lead writes them on the lead's own pad, apart from the numbers
      stand(ck, 1690, BACK, ptC ? -1 : 1, t, 3); ck.rest(0, 0); if (ptC) hand(ck, 1, STOVEX, 590, 1); else ck.rest(1, 0);
      gaze(ck, ptC ? STOVEX : 2060, ptC ? 600 : 450); ck.face(happy ? 'smile' : 'flat', ptC ? 1 : 0, 0);
      stand(wt, 1570, FLOOR, ptW ? -1 : 1, t, 5); wt.rest(0, 0); if (ptW) hand(wt, 1, 600, 700, 1); else wt.rest(1, 0);
      gaze(wt, ptW ? 600 : 2060, ptW ? 700 : 450); wt.face(happy ? 'smile' : 'flat', ptW ? 1 : 0, 0);
      // owner taps the stack of real logs at "the results really found"
      const tap = t > C.real - 0.1 && t < C.real + 1.0;
      stand(ow, 1940, FLOOR, 1, t, 0); ow.rest(0, 0); if (tap) hand(ow, 1, 1995, TTOP - 22 - Math.abs(Math.sin(t * 9)) * 10, 1); else ow.rest(1, 0);
      gaze(ow, tap ? 1995 : (t > C.not - 0.2 && t < C.dbt ? 2080 : 2060), tap ? TTOP - 20 : 430); ow.face(happy ? 'smile' : (t > C.not - 0.1 && t < C.lrn ? 'worry' : 'flat'), 0, 0);
      stand(hs, LDX, FLOOR, -1, t, 1);
      const pb = hand(hs, 0, hs.st.x - 56, hs.st.y - 160, 1); put(E.dbp, pb[0] - 22, pb[1] - 30, 1, 6, 99, 0);
      const l0 = seg(t, C.dbt + 0.25, C.dbt + 0.6), l1 = seg(t, C.dbt + 0.75, C.dbt + 1.1);
      q(host, '.dbp-l0').setAttribute('opacity', l0.toFixed(2)); q(host, '.dbp-l1').setAttribute('opacity', l1.toFixed(2));
      if (t > C.dbt + 0.1 && t < C.dbt + 1.25) jot(hs, E.pn, t, pb[0] - 30, pb[1] - (t < C.dbt + 0.65 ? 24 : -14)); else { hs.rest(1, 0); E.pn.style.opacity = 0; }
      gaze(hs, t > C.dbt ? pb[0] - 22 : 2060, t > C.dbt ? pb[1] - 30 : 450); hs.face(happy ? 'smile' : 'flat', 0, 0);
      // board: P, D, C, A light with the words (earlier ones dim to half), the loop arrow after "act"; at "not just repeating" the loop pulses and P comes back for the next round
      const on = [C.p, C.d, C.c, C.a].map((w) => seg(t, w - 0.1, w + 0.2)), nxt = [C.d, C.c, C.a, C.no];
      const lit = on.map((v, i) => v * (1 - 0.5 * seg(t, nxt[i], nxt[i] + 0.3)));
      lit[0] = Math.max(lit[0], seg(t, C.no, C.no + 0.3));
      const loop = seg(t, C.a + 0.25, C.a + 0.55) * (t > C.no && t < C.no + 1.0 ? 0.6 + 0.4 * Math.sin(t * 12) : 1);
      boardSet(E, t, { lit, loop, tg: 1, tgl: -9, sw0: -9, sw1: -9, q: 0, b32: 1, t32: -9, k8: -9, k12: -9, p12: t > C.not - 0.1 && t < C.dbt ? 1 : 0 });
    },
  };

  // =========================================================================================== 7 close: next time Fishbone; an empty fish with "32 / target 20" in its head; the site
  const fishTip = (o) => {
    const qb = (a, b, c, s) => (1 - s) * (1 - s) * a + 2 * (1 - s) * s * b + s * s * c, F = FISH;
    if (o.hd > 0 && o.hd < 1) {
      const u = o.hd;
      if (u < 0.45) { const s = u / 0.45; return [qb(F.hx, 2178, 2182, s), qb(F.top, F.top + 8, F.y, s)]; }
      if (u < 0.9) { const s = (u - 0.45) / 0.45; return [qb(2182, 2178, F.hx, s), qb(F.y, F.bot - 8, F.bot, s)]; }
      return [F.hx, lerp(F.bot, F.top, (u - 0.9) / 0.1)];
    }
    if (o.sp > 0 && o.sp < 1) return [lerp(F.hx, F.x0, o.sp), F.y];
    if (o.tl > 0 && o.tl < 1) return [lerp(F.x0, F.tx, (o.tl * 2) % 1), F.y + (o.tl < 0.5 ? -28 : 28) * ((o.tl * 2) % 1)];
    for (let i = 0; i < 6; i++) { const v = o.bn[i]; if (v > 0 && v < 1) { const x = FISH.bones[i >> 1]; return [lerp(x, x - 26, v), lerp(FISH.y, i % 2 ? FISH.bot : FISH.top, v)]; } }
    return null;
  };
  CF.scenes.close = {
    init(host, api) {
      const T = HEARD(api, 'close'), W = api.W, H = api.H;
      this.C = { nx: T('ตอนหน้า'), fb: T('ฟิชโบน'), help: T('ช่วยทีม'), pick: T('ก่อนเลือก'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      const body = world() + person('ck') + person('ow') + person('hs') + table() + card32('c32') + penSVG('pn') + sheetSVG('bks') + dclkSVG('dck');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + '<div class="endc" data-lint="skip" style="position:absolute;inset:0;background:rgba(243,238,228,.95);opacity:0"></div>' +
        KIT.nextCard(H > W, 'cl-next', 'Fishbone', 'ช่วยทีมมองปัญหาให้ครบด้าน') + KIT.siteBlock(H > W, 'Quality Management · Walter Shewhart / W. Edwards Deming'));
      finish(host, this); this.P = mkPeople(host, ['ck', 'ow', 'hs']); this.host = host;
      this.E = grab(host, WORLD.concat(['c32', 'pn', 'bks', 'dck', 'endc']));
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, E = this.E, host = this.host, { ck, ow, hs } = P;
      camSet(this, t, [[0, 1600, 480, 1.45], [C.help, 1638, 480, 1.45]], [[0, 1940, 560, 1.5]]);
      flame(E, t); peel(host, 'cal', 1); put(E.bks, SW[0], SW[1], SW[2], 0, 99, 0); setTicks(host, 'bks', [1, 1, 1]); put(E.dck, CLK[0], CLK[1], CLK[2], 0, 99, 0);
      // a blank page comes down over the board; the owner draws a fish head, the lead pins the "32 / target 20" card in it at "Fishbone",
      // the owner adds the spine and six empty bones, then steps aside
      const fish = { hd: seg(t, 0.55, 1.45), sp: seg(t, C.fb + 0.4, C.fb + 0.9), tl: seg(t, C.fb + 0.9, C.fb + 1.2), bn: [0, 1, 2, 3, 4, 5].map((i) => seg(t, C.fb + 1.25 + i * 0.24, C.fb + 1.45 + i * 0.24)) };
      const pg = seg(t, 0.05, 0.5), tip = fishTip(fish), drawEnd = C.fb + 2.75;
      // the owner side-steps along the board while drawing so the marker stays within reach (always facing the board), then walks off
      const OK = [[0, 2050], [C.fb + 0.4, 2050], [C.fb + 0.9, 1905], [C.fb + 1.2, 1905], [C.fb + 1.25, 1925], [C.fb + 2.65, 2015], [drawEnd + 0.1, 2015], [drawEnd + 0.9, 1840]];
      if (t < drawEnd + 0.1) { const x = kf(t, OK)[0]; if (Math.abs(kf(t + 0.05, OK)[0] - x) > 0.3) step(ow, x, BACK, 1, t); else stand(ow, x, BACK, 1, t, 0); }
      else go(ow, t, OK, BACK, 1, 0);
      if (tip) penUp(ow, 1, E.pn, tip[0], tip[1]);
      else if (pg > 0 && pg < 1) { hand(ow, 1, 2070, lerp(440, 500, pg), 1); E.pn.style.opacity = 0; }
      else if (t > 0.5 && t < drawEnd) penUp(ow, 1, E.pn, 2084, 432);
      else { E.pn.style.opacity = 0; ow.rest(1, 0); }
      ow.rest(0, 0); gaze(ow, tip ? tip[0] : 2060, tip ? tip[1] : 400); ow.face('smile', 0, 0);
      stand(hs, LDX, FLOOR, -1, t, 1);
      const pin = seg(t, C.fb - 0.3, C.fb + 0.35);
      if (pin < 1) { const h = hand(hs, 1, lerp(hs.st.x - 60, 2150, ez(pin)), lerp(hs.st.y - 160, FISH.y + 27, ez(pin)), 1); put(E.c32, h[0] - 14, h[1] - 27, 1, lerp(-6, 0, pin), 99, 0); }
      else { put(E.c32, 2136, FISH.y, 1, 0, 99, 0); if (t < C.fb + 0.8) hand(hs, 1, 2150, FISH.y + 27, 1); else hs.rest(1, 0); }
      hs.rest(0, 0); gaze(hs, 2120, 400); hs.face('smile', 0, 0);
      stand(ck, 1700, BACK, 1, t, 3); idle(ck, t, 3); gaze(ck, 2060, 400); ck.face('smile', 0, 0);
      boardSet(E, t, { lit: [0.5, 0.5, 0.5, 0.5], tg: 1, tgl: -9, sw0: -9, sw1: -9, q: 0, b32: 1, t32: -9, k8: -9, k12: -9, pg, fish });
      // end card: the world falls back at "see the full method", the next episode and the site name arrive with the spoken words
      E.endc.style.opacity = seg(t, C.see - 0.6, C.see - 0.2).toFixed(2);
      KIT.endRender(host, t, V, C.see - 0.2, C.see, C.nm);
    },
  };

  // the cover page (cover.html) draws from the same parts
  window.PDCA = { world, table, person, mkPeople, hand, gaze, idle, stand, holdBoard, penUp, boardSet, grab, svgOpen, clipboard, sheetSVG, setTicks, dclkSVG, penSVG, card32, BOARD, WORLD, BD, TGX, B32, B40, FISH, SW, ST, CLK, TTOP, FLOOR, BACK, FRONT, OWX, LDX, TABLEX };
  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
