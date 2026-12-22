/* 5 Whys, episode 1 of the restaurant series, 90-second remake (ContentWriter's brief d75b1aad, seven scenes, one per script line).
   One shop shared by episodes 1-3: R.shopBG(0), floor 820, order desk 680, prep rack with boxes at x 1000-1120 (shelves y 596 and 696),
   booking board on the wall at (960, 330) with the booking book on a bracket under it, stove 1405, pass 1700 with the sign "จุดส่ง",
   team log table at 2060 (episode 1 ends there, episode 2 opens there) with the team board above it. Every person is drawn at scale 1.00.
   Central cast only (owner, lead, chef, waiter_a; two central customers as extras). Props are held by the hand that carries them.
   The pan is never left on a lit flame: the chef turns the flame down, then off before he walks away.
   Every cue is a spoken word (words come from the voice alignment, so cues are the script's own Thai). */
(() => {
  const CF = window.CF, KIT = window.KIT, K = CF.K, { seg, lerp } = K, R = window.RIG, INK = '#1D2430', kf = R.kf, put = CF.put;
  const HEARD = KIT.HEARD, q = (h, c) => h.querySelector(c), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const FLOOR = 820, FRONT = 900, DESK = 680, PADX = 585, STOVEX = 1405, PASSX = 1700, TABLEX = 2060, BOARDX = 960, BOARDY = 330, BOOKX = 1010, BOOKY = 452;
  const RACK = [[1035, 596], [1085, 596], [1035, 696], [1085, 696]];
  const RACK6 = [[1010, 596], [1060, 596], [1110, 596], [1010, 696], [1060, 696], [1110, 696]];
  const TBX = 2060, TBY = 395, LX = 1880, OX = 2085, KX = 2235;
  const ez = K.eio;

  // ------------------------------------------------------------------------------------------------ the cast (Shared/Character-Reference-v1 via cast-central.js)
  const CC = window.CENTRAL_CAST;
  const CAST = { ow: CC.owner, hs: CC.lead, ck: CC.chef, wt: CC.waiter_a, ca: CC.customer_a, cb: CC.customer_b };
  const person = (k) => R.personSVG(k, CAST[k]);
  const mkPeople = (host, keys) => { const o = {}; keys.forEach((k) => { o[k] = new R.Person(host, k); }); return o; };
  const hand = (p, i, wx, wy, b) => { const l = p.toL(wx, wy); return p.reach(i, l[0], l[1], b === undefined ? 1 : b); };
  const gaze = (p, tx, ty) => { const s = p.st, dx = (tx - s.x) * s.flip, dy = ty - (s.y - 318 * s.s); p.look(clamp(dx / 260, -1, 1), clamp(dy / 260, -1, 1)); };
  const idle = (p, t, k) => { const w = Math.sin(t * 1.7 + (k || 0)) * 3; p.rest(0, w); p.rest(1, -w); };
  const stand = (p, x, y, flip, t, k) => { p.place(x, y, { flip, s: 1, bob: Math.sin(t * 2.1 + (k || 0)) * 2.5 }); p.walk(0, 0); };
  const step = (p, x, y, flip, mov, t) => { p.place(x, y, { flip, s: 1, bob: mov ? -Math.abs(Math.sin(t * 12)) * 5 : 0 }); p.walk(t * 13, mov ? 26 : 0); };
  // track(t, [[t0, x0], [t1, x1], ...]) -> [x, moving, direction]
  const track = (t, pts) => {
    if (t <= pts[0][0]) return [pts[0][1], false, 0];
    for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; if (t < b[0]) return [lerp(a[1], b[1], ez(seg(t, a[0], b[0]))), a[1] !== b[1], Math.sign(b[1] - a[1])]; }
    return [pts[pts.length - 1][1], false, 0];
  };
  // walk a person along a track; when standing they face `face`
  const go = (p, t, pts, face, k) => { const [x, mov, dir] = track(t, pts); if (mov) step(p, x, FLOOR, dir, true, t); else stand(p, x, FLOOR, face, t, k); return mov; };

  // ------------------------------------------------------------------------------------------------ props (svg strings; class names are looked up after insertion)
  const svgOpen = (W, H, body) => '<svg class="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:hidden">' + body + '</svg>';
  const sec = (self, W, H, body) => { self.W = W; self.H = H; self.V = H > W; return svgOpen(W, H, body); };
  const finish = (host, self) => { self.svg = q(host, 'svg.w'); };
  const camSet = (self, t, desk, mob) => { const c = kf(t, self.V ? mob : desk); R.camSet(self.svg, self.V, self.W, self.H, c[0], c[1], c[2]); };
  const O = (el, v) => { el.style.opacity = (+v).toFixed(2); };
  const draw = (el, k) => { el.style.strokeDasharray = '100 100'; el.style.strokeDashoffset = (100 * (1 - clamp(k, 0, 1))).toFixed(1); el.style.opacity = k > 0 ? 1 : 0; };

  const stoveSVG = (c) => '<g class="' + c + '"><rect x="-90" y="-50" width="180" height="50" rx="8" fill="#4A5260" stroke="' + INK + '" stroke-width="5"/><circle cx="-50" cy="-24" r="9" fill="#2A2F3A"/><circle cx="-18" cy="-24" r="9" fill="#2A2F3A"/>' +
    '<rect class="' + c + '-kn" x="-53" y="-34" width="6" height="20" rx="3" fill="#C9D1DB"/><ellipse cx="-34" cy="-52" rx="34" ry="7" fill="#2A2F3A"/><ellipse cx="42" cy="-52" rx="30" ry="6" fill="#2A2F3A"/>' +
    '<g class="' + c + '-fl" transform="translate(0 -52)"><path d="M-22 -2 q-6 -22 6 -30 q2 14 10 18 q4 -10 2 -20 q16 12 8 32 Z" fill="#FFB32B" stroke="#E5402F" stroke-width="3"/></g>' +
    '<g class="' + c + '-pan" transform="translate(-6 -56)"><ellipse cx="0" cy="0" rx="46" ry="11" fill="#6B7280" stroke="' + INK + '" stroke-width="4"/><rect x="40" y="-5" width="54" height="9" rx="4" fill="#3A4258"/><ellipse cx="0" cy="-5" rx="30" ry="8" fill="#E8A94A"/></g></g>';
  const passSVG = (c) => '<g class="' + c + '"><rect x="-96" y="0" width="192" height="18" rx="6" fill="#B98B5E" stroke="' + INK + '" stroke-width="5"/><rect x="-80" y="18" width="14" height="102" fill="#8E6A44"/><rect x="66" y="18" width="14" height="102" fill="#8E6A44"/></g>';
  const signSVG = (c, text) => '<g class="' + c + '"><rect x="-66" y="-28" width="132" height="54" rx="10" fill="#FFE680" stroke="' + INK + '" stroke-width="5"/><text y="12" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">' + text + '</text></g>';
  const tableSVG = (c) => '<g class="' + c + '"><rect x="-96" y="0" width="192" height="16" rx="6" fill="#C7791A" stroke="' + INK + '" stroke-width="5"/><rect x="-78" y="16" width="14" height="144" fill="#8E5A18"/><rect x="64" y="16" width="14" height="144" fill="#8E5A18"/></g>';
  const padSVG = (c) => '<g class="' + c + '"><rect x="-34" y="-14" width="68" height="14" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path d="M-24 -7 H20" stroke="#B9AFA2" stroke-width="3"/></g>';
  const ticketSVG = (c) => '<g class="' + c + '"><rect x="-30" y="-44" width="60" height="88" rx="8" fill="#FFF4E3" stroke="' + INK + '" stroke-width="4"/><rect x="-18" y="-30" width="36" height="6" rx="3" fill="' + INK + '"/>' +
    '<rect x="-18" y="-2" width="30" height="5" rx="2.5" fill="#B9AFA2"/><rect x="-18" y="12" width="36" height="5" rx="2.5" fill="#B9AFA2"/><rect x="-18" y="26" width="22" height="5" rx="2.5" fill="#B9AFA2"/></g>';
  // a closed, full box (tape across the lid) and an open, empty one (flaps up, dark inside)
  const fullBox = (c) => '<g class="' + c + '">' + R.box(46, 40, '#D9A86C') + '</g>';
  const openBox = (c) => '<g class="' + c + '"><path d="M-23 -30 L-34 -46 L-14 -40 Z M23 -30 L34 -46 L14 -40 Z" fill="#C99858" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="-23" y="-36" width="46" height="36" rx="5" fill="#D9A86C" stroke="' + INK + '" stroke-width="4"/><path d="M-19 -36 L-14 -42 H14 L19 -36 Z" fill="#5A3E22" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/></g>';
  // the empty box held up and tipped toward the camera: the dark, empty inside is the visible result
  const tipBox = (c) => '<g class="' + c + '"><path d="M-34 -22 L-50 -44 M34 -22 L50 -44" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><rect x="-34" y="-24" width="68" height="44" rx="6" fill="#D9A86C" stroke="' + INK + '" stroke-width="5"/>' +
    '<path d="M-34 -24 L-24 -46 H24 L34 -24 Z" fill="#4A3220" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><path d="M-14 -34 H14" stroke="#6B4A2A" stroke-width="4" stroke-linecap="round"/></g>';
  const spatula = (c) => '<g class="' + c + '"><path d="M0 0 L0 46" stroke="#3A4258" stroke-width="8" stroke-linecap="round"/><rect x="-11" y="44" width="22" height="22" rx="4" fill="#C9D1DB" stroke="' + INK + '" stroke-width="3"/></g>';
  const waitCard = (c) => '<g class="' + c + '"><rect x="-38" y="-48" width="76" height="96" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="5"/><circle cy="-6" r="24" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' +
    '<path d="M0 -30 A24 24 0 1 1 -24 -6" fill="none" stroke="#E5402F" stroke-width="7"/><path d="M0 -6 V-22 M0 -6 L11 0" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><path d="M-20 32 H20" stroke="#B9AFA2" stroke-width="5" stroke-linecap="round"/></g>';
  // the prep sheet on a clipboard: "วันธรรมดา", four box rows, ticks drawn by class -k0..-k3
  const prepSheet = (c) => { let h = '<g class="' + c + '"><rect x="-40" y="-56" width="80" height="112" rx="8" fill="#B98B5E" stroke="' + INK + '" stroke-width="5"/><rect x="-31" y="-44" width="62" height="92" rx="4" fill="#fff"/><rect x="-14" y="-62" width="28" height="14" rx="5" fill="#8E99A8" stroke="' + INK + '" stroke-width="4"/>' +
    '<text y="-27" text-anchor="middle" font-size="14" font-weight="700" fill="' + INK + '">วันธรรมดา</text>';
    for (let i = 0; i < 4; i++) { const y = -12 + i * 16; h += '<rect x="-24" y="' + (y - 5) + '" width="13" height="10" rx="2" fill="#D9A86C" stroke="' + INK + '" stroke-width="2"/><path d="M-6 ' + y + ' H12" stroke="#B9AFA2" stroke-width="4" stroke-linecap="round"/><path class="' + c + '-k' + i + '" pathLength="100" d="M16 ' + y + ' l4 5 l8 -10" fill="none" stroke="#2B7A4B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>'; }
    return h + '</g>'; };
  // the Saturday booking sheet: a red head "เสาร์" and a body that unfolds downward (class -b, scaleY)
  const bookSheet = (c) => { let rows = ''; for (let i = 0; i < 8; i++) rows += '<circle cx="-28" cy="' + (16 + i * 12) + '" r="3.5" fill="#E5402F"/><path d="M-20 ' + (16 + i * 12) + ' H' + (14 + (i * 7) % 16) + '" stroke="#8E99A8" stroke-width="4" stroke-linecap="round"/>';
    return '<g class="' + c + '"><g class="' + c + '-b"><rect x="-40" y="0" width="80" height="112" rx="5" fill="#FFFDF6" stroke="' + INK + '" stroke-width="4"/>' + rows + '</g>' +
      '<rect x="-40" y="-24" width="80" height="28" rx="5" fill="#E5402F" stroke="' + INK + '" stroke-width="4"/><text y="-3" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">เสาร์</text></g>'; };
  const setFold = (host, c, k) => q(host, '.' + c + '-b').setAttribute('transform', 'scale(1 ' + Math.max(0.06, k).toFixed(3) + ')');
  // the booking book: closed (-c) and open (-o)
  const bookSVG = (c) => '<g class="' + c + '"><g class="' + c + '-c"><rect x="-22" y="-30" width="44" height="60" rx="5" fill="#2B7A4B" stroke="' + INK + '" stroke-width="4"/><rect x="-22" y="-30" width="9" height="60" fill="' + INK + '"/><text x="4" y="7" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">จอง</text></g>' +
    '<g class="' + c + '-o" opacity="0"><path d="M0 -24 Q-24 -32 -46 -26 V28 Q-24 22 0 30 Z M0 -24 Q24 -32 46 -26 V28 Q24 22 0 30 Z" fill="#FFF4E3" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><path d="M-36 -10 H-10 M-36 2 H-12 M-36 14 H-16 M10 -10 H36 M12 2 H36" stroke="#B9AFA2" stroke-width="4" stroke-linecap="round"/></g></g>';
  const bookOpen = (host, c, open) => { O(q(host, '.' + c + '-c'), open ? 0 : 1); q(host, '.' + c + '-o').setAttribute('opacity', open ? 1 : 0); };
  const chair = (c) => '<g class="' + c + '"><path d="M22 -150 V0 M-24 -72 V0 M22 -72 H-28" stroke="#8E5A18" stroke-width="10" stroke-linecap="round"/><rect x="-32" y="-80" width="62" height="13" rx="5" fill="#C7791A" stroke="' + INK + '" stroke-width="4"/><rect x="14" y="-150" width="16" height="66" rx="6" fill="#C7791A" stroke="' + INK + '" stroke-width="4"/></g>';
  const penSVG = (c) => '<g class="' + c + '"><path d="M0 0 L-8 -40" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M0 0 L-1.5 -9" stroke="#E5402F" stroke-width="7" stroke-linecap="round"/></g>';
  const deskClock = (c) => '<g class="' + c + '"><rect x="-16" y="-6" width="32" height="8" rx="3" fill="' + INK + '"/><circle cy="-30" r="24" fill="#fff" stroke="' + INK + '" stroke-width="5"/><rect x="-5" y="-60" width="10" height="7" rx="2" fill="#E5402F"/>' +
    '<path d="M0 -30 V-46" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><path class="' + c + '-m" d="M0 -30 V-50" stroke="#E5402F" stroke-width="3" stroke-linecap="round"/><circle cy="-30" r="3.5" fill="' + INK + '"/></g>';
  // the log form: three columns (day, time, boxes); the time column lights up (-h)
  const logForm = (c) => '<g class="' + c + '"><rect x="-38" y="-96" width="76" height="96" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect class="' + c + '-h" x="-12" y="-90" width="24" height="84" rx="3" fill="#FFE680" opacity="0"/>' +
    '<rect x="-32" y="-86" width="16" height="13" rx="2" fill="#fff" stroke="#E5402F" stroke-width="3"/><circle cx="0" cy="-79" r="7" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M0 -79 V-84 M0 -79 L3 -77" stroke="' + INK + '" stroke-width="2"/><rect x="16" y="-86" width="15" height="12" rx="2" fill="#D9A86C" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M-34 -66 H34 M-14 -90 V-6 M14 -90 V-6 M-34 -48 H34 M-34 -30 H34 M-34 -12 H34" stroke="#B9AFA2" stroke-width="2.5"/></g>';
  // a small picture for the board: someone running with a shopping bag (the past fix)
  const runPic = (c) => '<g class="' + c + '"><rect x="-40" y="-34" width="80" height="68" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="-33" y="-27" width="66" height="44" fill="#DDEFF7"/>' +
    '<circle cx="-2" cy="-16" r="6" fill="' + INK + '"/><path d="M-2 -10 L-6 4 M-6 4 L-14 14 M-6 4 L4 12 M-3 -6 L8 -2 M-3 -6 L-12 -2" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/><rect x="8" y="-4" width="12" height="13" rx="2" fill="#E5402F" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M-28 -12 H-18 M-30 -2 H-20 M-28 8 H-20" stroke="#8E99A8" stroke-width="3" stroke-linecap="round"/><path d="M-26 26 H26" stroke="#B9AFA2" stroke-width="4" stroke-linecap="round"/></g>';
  // the two-week calendar the lead opens in the close: two Saturdays (column 6) light up; cover (-cv) folds up
  const cal2 = (c) => { let g = '<g class="' + c + '"><rect x="-80" y="-56" width="160" height="112" rx="8" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><rect x="-80" y="-56" width="160" height="22" rx="8" fill="#E5402F" stroke="' + INK + '" stroke-width="5"/>';
    for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) { const x = -72 + i * 21, y = -26 + r * 40; g += '<rect class="' + (i === 5 ? c + '-s' + r : '') + '" x="' + x + '" y="' + y + '" width="18" height="34" rx="3" fill="' + (i === 5 ? '#FFE680' : '#fff') + '" stroke="#B9AFA2" stroke-width="2.5"/>'; }
    return g + '<g class="' + c + '-cv"><rect x="-80" y="-56" width="160" height="112" rx="8" fill="#B23A2C" stroke="' + INK + '" stroke-width="5"/><circle cx="-40" cy="-46" r="5" fill="' + INK + '"/><circle cx="40" cy="-46" r="5" fill="' + INK + '"/><path d="M-40 0 H40" stroke="#E57B6E" stroke-width="6" stroke-linecap="round"/></g></g>'; };
  const trialCard = (c) => '<g class="' + c + '"><rect x="-20" y="-15" width="40" height="30" rx="5" fill="#BFE5CC" stroke="' + INK + '" stroke-width="3.5"/><text y="7" text-anchor="middle" font-size="17" font-weight="700" fill="' + INK + '">ลอง</text></g>';
  const tickSVG = (c, col) => '<path class="' + c + '" pathLength="100" d="M-9 0 l7 8 l13 -16" fill="none" stroke="' + (col || '#2B7A4B') + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>';

  // the wall calendar (it is Saturday; in "fix" the page peels to the next Saturday)
  const wallCal = (c) => '<g class="' + c + '"><rect x="-46" y="-56" width="92" height="112" rx="8" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><rect x="-46" y="-56" width="92" height="26" rx="8" fill="#E5402F" stroke="' + INK + '" stroke-width="5"/><text y="16" text-anchor="middle" font-size="26" font-weight="700" fill="' + INK + '">เสาร์</text>' +
    '<g class="' + c + '-p"><rect x="-41" y="-28" width="82" height="80" rx="4" fill="#FFFDF6"/><text y="16" text-anchor="middle" font-size="26" font-weight="700" fill="' + INK + '">เสาร์</text></g></g>';
  const stations = () => R.shopBG(0) +
    // the back room past the post at 2290, so wide shots of the log table never show an empty page
    '<rect x="2310" y="-1500" width="3000" height="2060" fill="#E8DEC9"/><rect x="2310" y="560" width="3000" height="260" fill="#DED0B6"/><rect x="2310" y="808" width="3000" height="16" fill="#B9A98C"/><rect x="2310" y="820" width="3000" height="1500" fill="#CDBFA6"/>' +
    '<g transform="translate(' + BOARDX + ' ' + BOARDY + ')"><rect x="-104" y="-76" width="208" height="152" rx="10" fill="#C99A62" stroke="' + INK + '" stroke-width="6"/><rect x="-92" y="-64" width="184" height="128" rx="4" fill="#E9CFA3"/>' +
    '<rect x="-80" y="-54" width="62" height="78" rx="3" fill="#fff" stroke="#B9AFA2" stroke-width="3" transform="rotate(-3)"/><path d="M-72 -36 H-28 M-72 -22 H-30 M-72 -8 H-34" stroke="#B9AFA2" stroke-width="4"/><circle cx="-50" cy="-52" r="6" fill="#E5402F"/>' +
    '<rect x="4" y="-50" width="72" height="54" rx="3" fill="#FFF4E3" stroke="#B9AFA2" stroke-width="3" transform="rotate(3)"/><path d="M14 -34 H64 M14 -20 H58" stroke="#B9AFA2" stroke-width="4"/><circle cx="40" cy="-46" r="6" fill="#2B7A4B"/></g>' +
    '<rect x="' + (BOOKX - 40) + '" y="' + (BOOKY + 28) + '" width="80" height="10" rx="4" fill="#8E6A44" stroke="' + INK + '" stroke-width="3"/>' +
    '<g transform="translate(760 300)">' + wallCal('wc') + '</g>' +
    '<g transform="translate(' + TBX + ' ' + TBY + ')"><rect x="-150" y="-95" width="300" height="190" rx="10" fill="#fff" stroke="#8E99A8" stroke-width="10"/><rect x="-150" y="95" width="300" height="10" rx="4" fill="#8E99A8"/></g>' +
    '<g class="rack"><rect x="984" y="556" width="10" height="264" rx="4" fill="#8E99A8" stroke="' + INK + '" stroke-width="3"/><rect x="1126" y="556" width="10" height="264" rx="4" fill="#8E99A8" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="978" y="596" width="164" height="10" rx="4" fill="#B9C2CE" stroke="' + INK + '" stroke-width="3"/><rect x="978" y="696" width="164" height="10" rx="4" fill="#B9C2CE" stroke="' + INK + '" stroke-width="3"/><rect x="978" y="790" width="164" height="10" rx="4" fill="#B9C2CE" stroke="' + INK + '" stroke-width="3"/></g>' +
    '<g transform="translate(' + PASSX + ' 700)">' + passSVG('ps') + '</g><g transform="translate(' + PASSX + ' 560)">' + signSVG('psn', 'จุดส่ง') + '</g>' +
    '<g transform="translate(' + STOVEX + ' 640)">' + stoveSVG('stv') + '</g><g transform="translate(' + PADX + ' 640)">' + padSVG('pad') + '</g>' +
    '<g transform="translate(' + TABLEX + ' 740)">' + tableSVG('tb') + '</g>';
  // the same table drawn again over people who stand behind it
  const tableFront = () => '<g transform="translate(' + TABLEX + ' 740)">' + tableSVG('tbf') + '</g>';
  const flame = (host, t, k) => { const f = q(host, '.stv-fl'); f.style.opacity = k <= 0.01 ? 0 : ((0.8 + 0.2 * Math.sin(t * 17)) * Math.min(1, 0.25 + k)).toFixed(2); f.setAttribute('transform', 'translate(0 -52) scale(' + (0.35 + 0.65 * k).toFixed(2) + ')'); };
  const knob = (host, k) => q(host, '.stv-kn').setAttribute('transform', 'rotate(' + (-70 * (1 - k)).toFixed(1) + ' -50 -24)');
  const rackBoxes = (host, n, cls) => { for (let i = 0; i < n; i++) { const e = q(host, '.' + cls + i); if (e) { e.setAttribute('transform', 'translate(' + (n === 6 ? RACK6 : RACK)[i][0] + ' ' + (n === 6 ? RACK6 : RACK)[i][1] + ')'); } } };

  // =========================================================================================== 1 suspect: Saturday again, customers still wait; the owner almost points at the chef, then stops
  CF.scenes.suspect = {
    init(host, api) {
      const T = HEARD(api, 'suspect'), W = api.W, H = api.H;
      this.C = { sat: T('วันเสาร์'), cust: T('ลูกค้า'), wait: T('รออาหาร'), own: T('เจ้าของ'), look: T('มองพ่อครัว'), but: T('แต่ก่อน'), blame: T('จะโทษใคร'), ask: T('ลองถาม'), why: T('ทำไมถึงช้า') };
      let boxes = ''; for (let i = 0; i < 4; i++) boxes += openBox('rb' + i);
      const body = stations() + boxes + '<g transform="translate(' + BOOKX + ' ' + BOOKY + ')">' + bookSVG('bk0') + '</g>' + person('ca') + person('cb') + tableFront() + R.phone('ph') + person('ck') + person('ow') + person('wt') + person('hs') +
        spatula('sp') + ticketSVG('oc') + waitCard('wc1');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + CF.tape(CF.L(W, H), 'tp'));
      finish(host, this); this.P = mkPeople(host, ['ca', 'cb', 'ck', 'ow', 'wt', 'hs']); this.host = host; rackBoxes(host, 4, 'rb');
      this.E = {}; ['sp', 'oc', 'wc1', 'ph', 'tp'].forEach((k) => { this.E[k] = q(host, '.' + k); });
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, host = this.host, { ow, hs, ck, wt, ca, cb } = P;
      camSet(this, t, [[0, 1600, 470, 1.15], [C.own - 0.4, 1600, 470, 1.15], [C.own + 0.6, 1330, 480, 1.15], [C.why, 1360, 480, 1.1]],
        [[0, 1960, 520, 1.4], [C.own - 0.5, 1960, 520, 1.4], [C.own + 0.5, 1110, 520, 1.4]]);
      const L = CF.L(this.W, this.H); CF.pop(E.tp, t, 0.25, undefined, 'translate(' + (L.tx - 120) + 'px,' + L.tapeY + 'px)', -3);
      // customers wait at the log table: one checks the phone, both glance at the pass
      stand(ca, 2030, FLOOR, -1, t, 2); ca.rest(0, 0); const ph = hand(ca, 1, 1985, 660, 1); put(E.ph, ph[0] - 4, ph[1] - 18, 0.5, -10, 99, 0);
      gaze(ca, t > C.cust && t < C.own ? PASSX : 1985, t > C.cust && t < C.own ? 600 : 680); ca.face('flat', 0, 0);
      stand(cb, 2170, FLOOR, -1, t, 5); idle(cb, t, 5); gaze(cb, PASSX, 600); cb.face(t > C.wait ? 'worry' : 'flat', t > C.wait ? 1 : 0, 0);
      // waiter at the pass holds the order card up toward the kitchen
      stand(wt, 1770, FLOOR, -1, t, 4); wt.rest(0, 0); const oh = hand(wt, 1, 1688, 600 + Math.sin(t * 2) * 3, 1); put(E.oc, oh[0] - 4, oh[1] - 34, 0.9, -6, 99, 0);
      gaze(wt, t > C.cust && t < C.wait + 0.8 ? 2100 : STOVEX, 600); wt.face('flat', 0, 0);
      // lead in front of the table raises the wait card at "รออาหาร"
      const up = seg(t, C.wait - 0.1, C.wait + 0.45), down = seg(t, C.why + 0.9, C.why + 1.3);
      stand(hs, 1915, FRONT, -1, t, 1); hs.rest(1, 0);
      const wh = hand(hs, 0, lerp(1895, 1868, ez(up) * (1 - ez(down))), lerp(780, 560, ez(up) * (1 - ez(down))), 1);
      put(E.wc1, wh[0] - 6, wh[1] - 44, lerp(0.55, 1.0, ez(up) * (1 - ez(down))), -4, 99, 0);
      gaze(hs, t < C.own ? 1400 : (t < C.why ? 1000 : 1200), 560); hs.face(t > C.why ? 'flat' : 'worry', 1, 0);
      // chef stirs; at "มองพ่อครัว" he turns the flame down, then turns to the prep rack with the spatula in hand
      const dn = seg(t, C.look, C.look + 0.4), turned = t > C.look + 0.55;
      flame(host, t, 1 - 0.7 * dn); knob(host, 1 - 0.7 * dn);
      stand(ck, 1345, FLOOR, turned ? -1 : 1, t, 3);
      let sh;
      if (!turned) { sh = hand(ck, 1, STOVEX - 26 + Math.sin(t * 7) * 6 * (1 - dn), 556, 1); if (dn > 0 && dn < 1) hand(ck, 0, 1357, 616, 1); else ck.rest(0, 0); put(E.sp, sh[0], sh[1], 1, -20, 99, 0); gaze(ck, STOVEX, 600); }
      else { sh = hand(ck, 1, 1268, 640, 1); ck.rest(0, 0); put(E.sp, sh[0], sh[1], 1, 30, 99, 0); gaze(ck, 1060, 620); }
      ck.face(turned ? 'worry' : 'flat', turned ? 1 : 0, 0);
      // owner: watches the pass, looks at the chef, starts to point, stops at "แต่ก่อน", lowers the hand, then thinks
      stand(ow, 880, FLOOR, 1, t, 0);
      const raise = seg(t, C.look + 0.3, C.but - 0.05), lower = seg(t, C.but + 0.1, C.blame + 0.6), chin = seg(t, C.ask, C.ask + 0.5);
      const k = ez(raise) * 0.75 * (1 - ez(lower));
      if (chin > 0) { hand(ow, 1, lerp(940, 905, chin), lerp(700, 548, ez(chin)), -1); }
      else if (k > 0.01) hand(ow, 1, lerp(940, 1060, k), lerp(700, 540, k), 1);
      else ow.rest(1, 0);
      ow.rest(0, 0);
      gaze(ow, t < C.look - 0.2 ? 1900 : (t < C.ask ? 1345 : 1500), 560); ow.face(t < C.but ? 'worry' : 'flat', t < C.but ? 1 : 0, chin > 0 ? 5 : 0);
    },
  };

  // =========================================================================================== 2 chase: the kitchen falls behind because the chef leaves the stove to look for supplies; the box is empty
  CF.scenes.chase = {
    init(host, api) {
      const T = HEARD(api, 'chase'), W = api.W, H = api.H;
      this.C = { late: T('ครัวทำไม่ทัน'), because: T('เพราะพ่อครัว'), leave: T('ทิ้งเตา'), find: T('ไปหาของ'), lead: T('หัวหน้าร้าน'), follow: T('ตามไปดู'), prep: T('ของที่เตรียม'), out: T('หมดแล้ว') };
      let boxes = ''; for (let i = 0; i < 4; i++) boxes += openBox('rb' + i);
      const body = stations() + boxes + '<g transform="translate(' + BOOKX + ' ' + BOOKY + ')">' + bookSVG('bk0') + '</g>' + ticketSVG('oc1') + ticketSVG('oc2') + person('wt') + person('ck') + person('hs') + spatula('sp') + openBox('bx') + tipBox('tb2') + waitCard('wc1');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body));
      finish(host, this); this.P = mkPeople(host, ['wt', 'ck', 'hs']); this.host = host; rackBoxes(host, 4, 'rb');
      this.E = {}; ['oc1', 'oc2', 'sp', 'bx', 'tb2', 'wc1', 'rb1'].forEach((k) => { this.E[k] = q(host, '.' + k); });
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, host = this.host, { ck, wt, hs } = P;
      camSet(this, t, [[0, 1450, 490, 1.2], [C.find, 1450, 490, 1.2], [C.find + 1.0, 1260, 490, 1.3], [C.prep - 0.5, 1200, 520, 1.55]],
        [[0, 1520, 520, 1.4], [C.find, 1520, 520, 1.4], [C.find + 1.0, 1230, 520, 1.4], [C.prep - 0.5, 1200, 540, 1.75]]);
      // orders pile up at the pass: the waiter lays a second card next to the first at "ครัวทำไม่ทัน"
      const lay = seg(t, C.late, C.late + 0.5);
      put(E.oc1, 1640, 660, 0.85, -4, 99, 0);
      stand(wt, 1790, FLOOR, -1, t, 4); wt.rest(0, 0);
      if (t < C.late + 0.6) { const h = hand(wt, 1, lerp(1730, 1700, ez(lay)), lerp(600, 690, ez(lay)), 1); put(E.oc2, h[0] - 2, h[1] - 32, 0.85, 4, 99, 0); } else { wt.rest(1, 0); put(E.oc2, 1700, 660, 0.85, 4, 99, 0); }
      gaze(wt, t < C.late + 0.6 ? 1680 : (t < C.find ? 1345 : 1200), 640); wt.face('worry', 1, 0);
      // chef: faces the rack holding the spatula; at "ทิ้งเตา" turns back, rests the spatula on the stove, turns the flame off; walks to the rack
      const back = t > C.leave - 0.1 && t < C.find + 0.05, rest = seg(t, C.leave, C.leave + 0.35), off = seg(t, C.leave + 0.4, C.leave + 0.75);
      flame(host, t, 0.3 * (1 - off)); knob(host, 0.3 * (1 - off));
      const mov = go(ck, t, [[C.find + 0.05, 1345], [C.find + 1.1, 1185]], back ? 1 : -1, 3);
      const spRest = [STOVEX + 62, 604];
      if (t < C.leave - 0.1) { const h = hand(ck, 1, 1268, 640, 1); put(E.sp, h[0], h[1], 1, 30, 99, 0); ck.rest(0, 0); }
      else if (back) {
        const h = rest < 1 ? hand(ck, 1, lerp(1395, spRest[0] - 8, ez(rest)), lerp(560, spRest[1] - 30, ez(rest)), 1) : (off < 1 ? hand(ck, 0, 1357, 616, 1) : ck.rest(0, 0));
        if (rest < 1) put(E.sp, h[0], h[1], 1, lerp(-20, -80, rest), 99, 0); else { put(E.sp, spRest[0] - 8, spRest[1] - 30, 1, -80, 99, 0); ck.rest(1, 0); }
        if (rest < 1) ck.rest(0, 0);
      } else { put(E.sp, spRest[0] - 8, spRest[1] - 30, 1, -80, 99, 0); }
      // at the rack: takes the right-hand top box (light), looks in, tips it toward the camera at "ของที่เตรียม"
      const grab = seg(t, C.find + 1.15, C.find + 1.55), lift = seg(t, C.find + 1.55, C.find + 2.0), tip = seg(t, C.prep, C.prep + 0.4);
      if (t > C.find + 0.05) {
        if (mov) { ck.rest(0, 0); ck.rest(1, 0); O(E.bx, 0); O(E.tb2, 0); O(E.rb1, 1); }
        else if (tip <= 0) {
          const h = hand(ck, 1, lerp(1150, RACK[1][0], ez(grab)) + (RACK[1][0] + 30 - RACK[1][0]) * ez(lift) * 0, lerp(600, RACK[1][1] - 20, ez(grab)) + 60 * ez(lift), 1);
          if (grab >= 1) { O(E.rb1, 0); put(E.bx, h[0] + 4, h[1] + 20, 1, 0, 99, 0); hand(ck, 0, h[0] + 26, h[1] + 10, 1); } else { O(E.rb1, 1); O(E.bx, 0); ck.rest(0, 0); }
          O(E.tb2, 0);
        } else {
          O(E.rb1, 0); O(E.bx, 0);
          const cx = lerp(1110, 1115, tip), cy = lerp(660, 610, ez(tip));
          hand(ck, 1, cx - 30, cy, 1); hand(ck, 0, cx + 34, cy + 4, 1); put(E.tb2, cx, cy - 4, lerp(0.8, 1.15, ez(tip)), lerp(10, -8, ez(tip)), 99, 0);
        }
      } else { O(E.bx, 0); O(E.tb2, 0); O(E.rb1, 1); }
      gaze(ck, t < C.leave - 0.1 ? 1060 : (back ? STOVEX : (tip > 0 ? 1115 : 1060)), back ? 600 : 640); ck.face(t > C.out ? 'worry' : 'flat', t > C.out ? 1 : 0, 0);
      // lead follows from the pass at "หัวหน้าร้าน", stops behind the chef and leans in at "หมดแล้ว"
      const [lx, lm] = track(t, [[C.lead, 1915], [C.lead + 1.3, 1290]]), ly = lerp(FLOOR, FRONT, clamp((lx - 1290) / 160, 0, 1));
      if (lm) step(hs, lx, ly, -1, true, t); else stand(hs, lx, ly, -1, t, 1);
      if (lm) { hs.rest(0, 0); hs.rest(1, 0); } else { hs.rest(1, 0); hs.rest(0, 0); }
      const wh = hs.toW(-56, -110); put(E.wc1, wh[0], wh[1], 0.5, 6, 99, 0);
      gaze(hs, t < C.lead ? 1450 : 1120, 620); hs.face(t > C.out ? 'worry' : 'flat', t > C.out ? 1 : 0, t > C.prep + 0.3 ? -6 : 0);
    },
  };

  // =========================================================================================== 3 sheet: prepared like a weekday; nobody opened the Saturday booking sheet
  CF.scenes.sheet = {
    init(host, api) {
      const T = HEARD(api, 'sheet'), W = api.W, H = api.H;
      this.C = { why: T('ทำไมของหมด'), prep: T('เตรียมไว้'), week: T('วันธรรมดา'), why2: T('แล้วทำไม'), sheet: T('ใบยอดจอง'), sat: T('วันเสาร์'), noone: T('ยังไม่มีใคร'), open: T('เปิดดู') };
      let boxes = ''; for (let i = 0; i < 4; i++) boxes += openBox('rb' + i);
      const body = stations() + boxes + bookSVG('bk') + person('ow') + chair('chr') + person('ck') + person('hs') + tipBox('tb2') + prepSheet('ps1') + bookSheet('bs');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body));
      finish(host, this); this.P = mkPeople(host, ['ow', 'ck', 'hs']); this.host = host; rackBoxes(host, 4, 'rb');
      this.E = {}; ['bk', 'chr', 'tb2', 'ps1', 'bs', 'rb1'].forEach((k) => { this.E[k] = q(host, '.' + k); });
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, host = this.host, { ow, ck, hs } = P;
      camSet(this, t, [[0, 1150, 500, 1.35], [C.why2, 1150, 500, 1.35], [C.sheet - 0.2, 1070, 470, 1.5]],
        [[0, 1200, 530, 1.6], [C.why2 - 0.1, 1200, 530, 1.6], [C.why2 + 0.9, 1100, 520, 1.55], [C.sheet - 0.2, 1060, 510, 1.75]]);
      flame(host, t, 0); knob(host, 0);
      // chef: puts the empty box back (at "ทำไมของหมด"), then at "แล้วทำไม" steps to the booking book, takes it, opens it,
      // pulls out the folded Saturday sheet and unfolds it at "เปิดดู"
      const putBack = seg(t, C.why, C.why + 0.6);
      const mov = go(ck, t, [[C.why2, 1185], [C.why2 + 0.6, 1085]], -1, 3);
      const reachB = seg(t, C.why2 + 0.65, C.why2 + 1.1), downB = seg(t, C.why2 + 1.1, C.why2 + 1.6), opened = t > C.sheet, pull = seg(t, C.sat, C.sat + 0.45), unfold = seg(t, C.open, C.open + 0.5);
      if (t < C.why + 0.65) {
        const cx = lerp(1115, RACK[1][0], ez(putBack)), cy = lerp(606, RACK[1][1] - 18, ez(putBack));
        hand(ck, 1, cx - 30, cy, 1); hand(ck, 0, cx + 30, cy + 4, 1); put(E.tb2, cx, cy, lerp(1.15, 0.7, ez(putBack)), lerp(-8, 0, putBack), 99, 0); O(E.tb2, 1 - seg(putBack, 0.85, 1)); O(E.rb1, putBack >= 0.9 ? 1 : 0);
      } else { O(E.tb2, 0); O(E.rb1, 1); }
      let bkP = [BOOKX, BOOKY], bsP = null;
      if (t >= C.why + 0.65 && t < C.why2 + 0.65) { ck.rest(0, 0); ck.rest(1, 0); }
      else if (t >= C.why2 + 0.65) {
        if (downB <= 0) { const h = hand(ck, 1, lerp(1060, BOOKX + 4, ez(reachB)), lerp(640, BOOKY + 4, ez(reachB)), 1); ck.rest(0, 0); void h; }
        else {
          const hb = hand(ck, 0, lerp(BOOKX + 4, 1050, ez(downB)), lerp(BOOKY + 4, 600, ez(downB)), 1); bkP = [hb[0], hb[1] - 6];
          if (pull > 0) { const hp = hand(ck, 1, lerp(1050, 1016, ez(pull)), lerp(596, 520, ez(pull)), 1); bsP = [hp[0], hp[1] - 6]; } else hand(ck, 1, hb[0] - 30, hb[1], 1);
        }
      } else ck.rest(1, 0);
      put(E.bk, bkP[0], bkP[1], downB > 0 ? 1.15 : 1, 0, 99, 0); bookOpen(host, 'bk', opened && downB >= 1);
      if (bsP) { put(E.bs, bsP[0], bsP[1] + (unfold > 0 ? -10 * ez(unfold) : 0), 1.15, -3, 99, 0); setFold(host, 'bs', 0.12 + 0.88 * ez(unfold)); } else O(E.bs, 0);
      gaze(ck, t < C.why2 ? 1240 : (bsP ? bsP[0] : BOOKX), bsP ? bsP[1] + 30 : BOOKY + 40); ck.face(unfold > 0.5 ? 'open' : 'flat', unfold > 0.5 ? 1 : 0, 0);
      void mov;
      // lead holds the prep sheet up beside the rack at "เตรียมไว้" and ticks one row per box at "วันธรรมดา"
      stand(hs, 1335, FLOOR, -1, t, 1); hs.rest(1, 0);
      const up = seg(t, C.prep - 0.2, C.prep + 0.3);
      const ph = hand(hs, 0, lerp(1300, 1272, ez(up)), lerp(700, 626, ez(up)), 1); put(E.ps1, ph[0] - 6, ph[1] - 30, lerp(0.8, 1.2, ez(up)), -4, 99, 0);
      for (let i = 0; i < 4; i++) { const e = q(host, '.ps1-k' + i); draw(e, seg(t, C.week + i * 0.28, C.week + i * 0.28 + 0.25)); }
      const cmp = t > C.prep && t < C.why2 ? (Math.floor((t - C.prep) / 0.55) % 2 === 0 ? 1060 : ph[0]) : (bsP ? bsP[0] : 1100);
      gaze(hs, cmp, t < C.why2 ? 620 : 560); hs.face(t > C.noone ? 'worry' : 'flat', t > C.noone ? 1 : 0, 0);
      // owner pulls up a chair from the left and stays to listen
      const om = go(ow, t, [[C.why2 + 0.2, 560], [C.sheet + 0.1, 800]], 1, 0), sit = seg(t, C.sheet + 0.1, C.sheet + 0.5);
      const ch = hand(ow, 1, ow.st.x + 66, 668 + 6 * ez(sit), 1); put(E.chr, ch[0] + 10, FLOOR, 1, 0, 99, 0); O(E.chr, 1);
      if (om) ow.rest(0, 0); else ow.rest(0, 0);
      gaze(ow, bsP ? bsP[0] : 1100, 560); ow.face('flat', 0, 0);
    },
  };

  // =========================================================================================== 4 method: evidence laid on the table in order; the owner links each pair; small "5 Whys" on the board
  CF.scenes.method = {
    init(host, api) {
      const T = HEARD(api, 'method'), W = api.W, H = api.H;
      this.C = { fw: T('ไฟว์วายส์', 'ไฟว์'), ask: T('ถามทำไม'), chain: T('ต่อกัน'), check: T('ตรวจคำตอบ'), proof: T('หลักฐาน'), nostop: T('ไม่ต้องหยุด'), five: T('ห้าครั้ง'), unk: T('ถ้ายังไม่รู้'), fix: T('ควรแก้') };
      const IX = [1990, 2040, 2090, 2140];
      this.IX = IX;
      let links = '', ticks = '', nums = '';
      for (let i = 0; i < 3; i++) {
        const a = IX[i] + 14, b = IX[i + 1] - 14;
        links += '<path class="lk' + i + '" pathLength="100" d="M' + a + ' 690 Q' + ((a + b) / 2) + ' 672 ' + b + ' 690" fill="none" stroke="#E5402F" stroke-width="5" stroke-linecap="round" opacity="0"/>';
        nums += '<g class="nb' + i + '" transform="translate(' + ((a + b) / 2) + ' 662)" opacity="0"><circle r="11" fill="#fff" stroke="#E5402F" stroke-width="3"/><text y="6" text-anchor="middle" font-size="16" font-weight="700" fill="#E5402F">' + (i + 1) + '</text></g>';
      }
      for (let i = 0; i < 4; i++) ticks += '<g transform="translate(' + IX[i] + ' 650)">' + tickSVG('ck' + i) + '</g>';
      const body = stations() + '<clipPath id="w5c"><rect class="w5r" x="1928" y="440" width="0" height="40"/></clipPath>' +
        '<text class="w5" x="1932" y="472" font-size="26" font-weight="700" fill="' + INK + '" clip-path="url(#w5c)">5 Whys</text>' +
        person('hs') + person('ow') + person('ck') + tableFront() +
        '<g class="it0">' + waitCard('wcx') + '</g><g class="it1">' + openBox('obx') + '</g><g class="it2">' + prepSheet('psx') + '</g><g class="it3">' + bookSheet('bsx') + '</g>' +
        links + nums + ticks +
        '<path class="stub" pathLength="100" d="M2154 690 Q2172 676 2192 690" fill="none" stroke="#8E99A8" stroke-width="5" stroke-dasharray="7 6" stroke-linecap="round" opacity="0"/><text class="tyq" x="2196" y="684" font-size="26" font-weight="700" fill="#8E99A8" opacity="0">?</text>' +
        '<ellipse class="cir" pathLength="100" cx="' + IX[3] + '" cy="708" rx="30" ry="40" fill="none" stroke="#E5402F" stroke-width="5" opacity="0"/>' + penSVG('pn') + penSVG('pn2');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body));
      finish(host, this); this.P = mkPeople(host, ['hs', 'ow', 'ck']); this.host = host;
      this.E = {}; ['it0', 'it1', 'it2', 'it3', 'pn', 'pn2', 'w5r', 'cir', 'tyq', 'stub'].forEach((k) => { this.E[k] = q(host, '.' + k); });
      setFold(host, 'bsx', 1);
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, host = this.host, IX = this.IX, { ow, ck, hs } = P;
      camSet(this, t, [[0, 2050, 480, 1.45], [C.ask - 0.4, 2050, 480, 1.45], [C.ask + 0.2, 2065, 570, 1.9], [C.fix + 0.8, 2065, 570, 1.9]],
        [[0, 2060, 560, 1.7], [C.ask - 0.4, 2060, 560, 1.7], [C.ask + 0.2, 2065, 600, 2.15], [C.fix + 0.8, 2065, 600, 2.15]]);
      flame(host, t, 0); knob(host, 0);
      stand(hs, LX, FLOOR, 1, t, 1); stand(ow, OX, FLOOR, 1, t, 0); stand(ck, KX, FLOOR, -1, t, 3);
      // items 1-3 already lie on the table in order; the chef lays the booking sheet last (0 .. 0.6 s)
      const lay = seg(t, 0.05, 0.6);
      put(E.it0, IX[0], 712, 0.4, 0, 99, 0); put(E.it1, IX[1], 738, 0.8, 0, 99, 0); put(E.it2, IX[2], 712, 0.36, 0, 99, 0);
      if (lay < 1) { const h = hand(ck, 0, lerp(2190, IX[3] + 6, ez(lay)), lerp(650, 700, ez(lay)), 1); put(E.it3, h[0], h[1] - 10, lerp(0.45, 0.36, lay), 0, 99, 0); } else put(E.it3, IX[3], 690, 0.36, 0, 99, 0);
      // lead writes "5 Whys" small on the board, in the gap between the heads, at the spoken name
      const wr = seg(t, C.fw - 0.05, C.fw + 0.75);
      E.w5r.setAttribute('width', (wr * 90).toFixed(1));
      // the owner draws the three links, pair by pair
      const L = [C.ask, C.chain, C.chain + 0.55].map((a) => seg(t, a, a + 0.42));
      L.forEach((k, i) => draw(q(host, '.lk' + i), k));
      const active = L.findIndex((k) => k > 0 && k < 1);
      // ticks while "ตรวจคำตอบ ... หลักฐาน" is said: lead taps item 1, owner items 2-3, chef item 4
      const tap = [C.check, C.check + 0.45, C.proof - 0.1, C.proof + 0.35], who = ['hs', 'ow', 'ow', 'ck'];
      tap.forEach((a, i) => draw(q(host, '.ck' + i), seg(t, a + 0.15, a + 0.4)));
      const tapping = (k) => tap.findIndex((a, i) => who[i] === k && t > a - 0.15 && t < a + 0.45);
      // counting at "ห้าครั้ง": the owner's pen numbers the three links; a dashed fourth link and "?" at "ถ้ายังไม่รู้";
      // at "ควรแก้" the circle goes round the booking sheet and the open link fades (this is where to fix)
      const nb = [0, 1, 2].map((i) => seg(t, C.five - 0.1 + i * 0.25, C.five + 0.1 + i * 0.25));
      nb.forEach((k, i) => { const e = q(host, '.nb' + i); e.setAttribute('opacity', k.toFixed(2)); });
      const sb = seg(t, C.unk, C.unk + 0.35), ci = seg(t, C.fix, C.fix + 0.6), gone = seg(t, C.fix + 0.4, C.fix + 0.8);
      draw(E.stub, sb); E.stub.style.opacity = (sb > 0 ? 1 - gone : 0).toFixed(2); O(E.tyq, seg(t, C.unk + 0.3, C.unk + 0.5) * (1 - gone));
      draw(E.cir, ci);
      const nbA = nb.findIndex((k) => k > 0 && k < 1);
      // lead's right hand: pen on the board, then a tap on item 1
      const lt = tapping('hs');
      if (wr > 0 && wr < 1) { const h = hand(hs, 1, 1936 + 76 * wr, 462 + Math.sin(t * 30) * 3, 1); put(E.pn, h[0] + 4, h[1] + 4, 0.8, 20, 99, 0); }
      else { O(E.pn, 0); if (lt >= 0) hand(hs, 1, IX[lt] + 4, 700, 1); else hs.rest(1, 0); }
      hs.rest(0, 0);
      // owner's pen: links, taps, numbers, stub, circle
      const ot = tapping('ow');
      let ph = null;
      if (active >= 0) { const a = IX[active] + 14, b = IX[active + 1] - 14, u = L[active]; ph = hand(ow, 0, lerp(a, b, u), 690 - 16 * Math.sin(u * Math.PI), 1); }
      else if (ot >= 0) ph = hand(ow, 0, IX[ot] + 4, 700, 1);
      else if (nbA >= 0) ph = hand(ow, 0, (IX[nbA] + IX[nbA + 1]) / 2, 668, 1);
      else if (sb > 0 && sb < 1) ph = hand(ow, 0, lerp(2154, 2192, sb), 690 - 12 * Math.sin(sb * Math.PI), 1);
      else if (ci > 0 && ci < 1) { const a = ci * Math.PI * 2; ph = hand(ow, 0, IX[3] + 30 * Math.sin(a), 708 - 40 * Math.cos(a), 1); }
      if (ph) put(E.pn2, ph[0] + 4, ph[1] + 4, 0.8, 20, 99, 0); else { O(E.pn2, 0); ow.rest(0, 0); }
      ow.rest(1, 0);
      const ct = tapping('ck');
      if (lay >= 1) { if (ct >= 0) hand(ck, 0, IX[ct] + 4, 700, 1); else ck.rest(0, 0); }
      ck.rest(1, 0);
      const look = active >= 0 ? IX[active] + 25 : (nbA >= 0 ? IX[nbA] + 25 : (sb > 0 && ci <= 0 ? 2170 : (ci > 0 ? IX[3] : 2065)));
      gaze(ow, look, 700); gaze(hs, wr > 0 && wr < 1 ? 1975 : (lt >= 0 ? IX[lt] : look), wr > 0 && wr < 1 ? 455 : 700); gaze(ck, ct >= 0 ? IX[ct] : look, 700);
      ow.face(t > C.fix + 0.6 ? 'smile' : 'flat', 0, 0); hs.face(sb > 0 && ci <= 0 ? 'worry' : 'flat', 0, 0); ck.face('flat', 0, 0);
    },
  };
  // =========================================================================================== 5 fix: the next Saturday morning, the chef reads the booking sheet before he prepares; the lead ticks the list
  CF.scenes.fix = {
    init(host, api) {
      const T = HEARD(api, 'fix'), W = api.W, H = api.H;
      this.C = { round: T('รอบนี้'), add: T('ทีมจึงเพิ่ม', 'เพิ่มขั้นตอน'), cheflbl: T('หัวหน้าครัว'), chk: T('เช็กยอดจอง'), before: T('ก่อนเตรียมของ'), lead: T('แล้วหัวหน้าร้าน'), verify: T('ช่วยตรวจ'), enough: T('ว่าเตรียมพอ'), day: T('สำหรับวันนั้น') };
      let boxes = ''; for (let i = 0; i < 6; i++) boxes += fullBox('fb' + i);
      let stack = ''; for (let i = 0; i < 4; i++) stack += '<g class="st' + i + '" transform="translate(1300 ' + (FLOOR - i * 40) + ')">' + R.box(46, 40, i % 2 ? '#E2B57A' : '#D9A86C') + '</g>';
      const body = stations() + '<circle cx="1640" cy="420" r="40" fill="#FFD45A" opacity=".9"/><rect class="morn" x="1340" y="160" width="380" height="340" rx="16" fill="#FFC98A" opacity=".18"/>' + stack + boxes + bookSVG('bk') + person('hs') + person('ck') + bookSheet('bs') + prepSheet('ps1') + fullBox('cb');
      const L = CF.L(W, H);
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + '<p class="pill fx-l" style="font-size:' + (L.V ? 44 : 40) + 'px">เช็กยอดจอง → เตรียมของ</p>');
      finish(host, this); this.P = mkPeople(host, ['hs', 'ck']); this.host = host; rackBoxes(host, 6, 'fb');
      this.E = {}; ['bk', 'bs', 'ps1', 'cb', 'fx-l', 'wc-p'].forEach((k) => { this.E[k] = q(host, '.' + k); });
      this.FILL = [1, 4, 2, 5];
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, host = this.host, V = this.V, { ck, hs } = P;
      camSet(this, t, [[0, 1020, 470, 1.35], [C.chk - 0.2, 1020, 470, 1.35], [C.before + 0.3, 1080, 490, 1.45], [C.verify - 0.3, 1040, 500, 1.45]],
        [[0, 900, 500, 1.6], [C.round + 0.9, 980, 510, 1.6], [C.cheflbl - 0.2, 1060, 510, 1.7], [C.before + 0.4, 1160, 540, 1.6], [C.verify - 0.3, 1060, 540, 1.6]]);
      flame(host, t, 0); knob(host, 0);
      // a week later: the wall calendar page peels away at "รอบนี้" (the next Saturday), morning light in the window
      const pe = seg(t, C.round, C.round + 0.6); E['wc-p'].setAttribute('transform', 'translate(0 -28) scale(1 ' + (1 - ez(pe)).toFixed(3) + ') translate(0 28)'); O(E['wc-p'], 1 - seg(pe, 0.85, 1));
      CF.pop(E['fx-l'], t, C.add, undefined, V ? 'translate(540px,330px) translate(-50%,-50%)' : 'translate(960px,150px) translate(-50%,-50%)', -2);
      // chef: book from the bracket at "หัวหน้าครัว", opens the sheet at "เช็กยอดจอง", book back; then moves boxes from the delivery stack to the rack
      const reachB = seg(t, C.cheflbl, C.cheflbl + 0.4), downB = seg(t, C.cheflbl + 0.4, C.chk), pull = seg(t, C.chk, C.chk + 0.35), unfold = seg(t, C.chk + 0.3, C.chk + 0.7), putB = seg(t, C.chk + 0.75, C.before);
      const T0 = C.before + 0.35, trip = 0.55, tripN = clamp(Math.floor((t - T0) / trip), -1, 4), tu = (t - T0) / trip - tripN;
      const mv = go(ck, t, [[C.before - 0.05, 1085], [C.before + 0.35, 1215]], t > T0 && tripN < 4 && tu < 0.35 ? 1 : -1, 3);
      let bkP = [BOOKX, BOOKY], bsP = null;
      if (t < C.cheflbl) { ck.rest(0, 0); ck.rest(1, 0); }
      else if (t < C.chk) { const h = downB <= 0 ? hand(ck, 1, lerp(1060, BOOKX + 4, ez(reachB)), lerp(640, BOOKY + 4, ez(reachB)), 1) : hand(ck, 1, lerp(BOOKX + 4, 1040, ez(downB)), lerp(BOOKY + 4, 600, ez(downB)), 1); if (downB > 0) bkP = [h[0], h[1] - 6]; ck.rest(0, 0); }
      else if (t < C.before) {
        if (putB <= 0) { const hb = hand(ck, 1, 1040, 600, 1); bkP = [hb[0], hb[1] - 6]; } else { const hb = hand(ck, 1, lerp(1040, BOOKX + 4, ez(putB)), lerp(600, BOOKY + 4, ez(putB)), 1); bkP = putB >= 1 ? [BOOKX, BOOKY] : [hb[0], hb[1] - 6]; }
        const hs0 = hand(ck, 0, lerp(1040, 1004, ez(pull)), lerp(600, 540, ez(pull)), 1); bsP = [hs0[0], hs0[1] - 6];
      } else {
        // carrying the sheet in the left hand all the way
        const hs0 = hand(ck, 0, ck.st.x + ck.st.flip * 40, 560, 1); bsP = [hs0[0], hs0[1] - 6];
      }
      put(E.bk, bkP[0], bkP[1], 1, 0, 99, 0); bookOpen(host, 'bk', t > C.chk - 0.05 && t < C.chk + 0.75);
      if (bsP) { put(E.bs, bsP[0], bsP[1], 1.0, -3, 99, 0); setFold(host, 'bs', 0.12 + 0.88 * ez(unfold)); } else O(E.bs, 0);
      // four trips from the stack (1300) to the empty rack places: grab (face right), carry and place (face left)
      for (let i = 0; i < 4; i++) { O(q(host, '.st' + i), tripN > 3 - i || (tripN === 3 - i && tu > 0.18) ? 0 : 1); O(q(host, '.fb' + this.FILL[i]), tripN > i || (tripN === i && tu > 0.9) ? 1 : 0); }
      if (t > T0 && tripN >= 0 && tripN < 4) {
        const src = [1300, FLOOR - (3 - tripN) * 40 - 20], dst = RACK6[this.FILL[tripN]];
        let hx, hy;
        if (tu < 0.35) { const u = ez(seg(tu, 0, 0.3)); hx = lerp(1250, src[0] - 6, u); hy = lerp(640, src[1], u); }
        else { const u = ez(seg(tu, 0.35, 0.9)); hx = lerp(src[0] - 30, dst[0] + 8, u); hy = lerp(src[1], dst[1] - 20, u); }
        const h = hand(ck, 1, hx, hy, 1); if (tu > 0.18 && tu < 0.9) { put(E.cb, h[0], h[1] + 20, 1, 0, 99, 0); } else O(E.cb, 0);
      } else { O(E.cb, 0); if (t > C.before) ck.rest(1, 0); }
      gaze(ck, bsP && t < C.before ? bsP[0] : (t > T0 && tripN < 4 ? (tu < 0.35 ? 1300 : 1060) : 1060), bsP && t < C.before ? bsP[1] + 40 : 640); ck.face('flat', 0, 0);
      void mv;
      // lead on the left with the prep list, ticks one row at a time from "ช่วยตรวจ", looking at the rack
      stand(hs, 880, FLOOR, 1, t, 1); hs.rest(0, 0);
      const lh = hand(hs, 1, 940, 600, 1); put(E.ps1, lh[0] + 8, lh[1] - 30, 1.15, 4, 99, 0);
      const tk = [C.verify, C.verify + 0.4, C.enough, C.day].map((a) => seg(t, a, a + 0.3));
      tk.forEach((k, i) => draw(q(host, '.ps1-k' + i), k));
      gaze(hs, tk.some((k) => k > 0 && k < 1) ? lh[0] : 1060, tk.some((k) => k > 0 && k < 1) ? 580 : 640); hs.face(t > C.day + 0.3 ? 'smile' : 'flat', 0, 0);
    },
  };

  // =========================================================================================== 6 measure: the mid-shift run saved one meal, not the cause; the new way needs a test and a measurement
  CF.scenes.measure = {
    init(host, api) {
      const T = HEARD(api, 'measure'), W = api.W, H = api.H;
      this.C = { run: T('วิ่งซื้อของ'), pass: T('ช่วยให้ผ่าน'), but: T('แต่ไม่ได้แก้'), cause: T('เหตุที่ของหมด'), newm: T('ส่วนวิธีใหม่'), work: T('จะได้ผลไหม'), test: T('ต้องลองและวัด', 'ลองและวัด'), not: T('ไม่ใช่แค่คิด') };
      const body = stations() + runPic('pic') + '<g transform="translate(2024 452) scale(.8)">' + tickSVG('tk1') + '</g>' + person('hs') + person('ow') + person('ck') + tableFront() + deskClock('dc') + logForm('lf') + tipBox('tb2') + penSVG('pn');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body));
      finish(host, this); this.P = mkPeople(host, ['hs', 'ow', 'ck']); this.host = host;
      this.E = {}; ['pic', 'dc', 'lf', 'tb2', 'pn', 'tk1', 'lf-h', 'dc-m'].forEach((k) => { this.E[k] = q(host, '.' + k); });
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, host = this.host, { ow, ck, hs } = P;
      camSet(this, t, [[0, 2020, 450, 1.6], [C.but - 0.3, 2020, 450, 1.6], [C.but + 0.3, 2060, 520, 1.5], [C.newm - 0.3, 2060, 520, 1.5], [C.newm + 0.3, 2060, 590, 1.85]],
        [[0, 2030, 480, 2.0], [C.but - 0.3, 2030, 480, 2.0], [C.but + 0.3, 2070, 560, 1.9], [C.newm - 0.3, 2070, 560, 1.9], [C.newm + 0.3, 2060, 620, 2.1]]);
      flame(host, t, 0); knob(host, 0);
      stand(hs, LX, FLOOR, 1, t, 1); stand(ow, OX, FLOOR, 1, t, 0); stand(ck, KX, FLOOR, -1, t, 3);
      // lead pins the picture of the old mid-shift run at "วิ่งซื้อของ", then draws a small tick at "ช่วยให้ผ่าน"
      const pin = seg(t, C.run - 0.2, C.run + 0.35), tk = seg(t, C.pass, C.pass + 0.35), pt = seg(t, C.test, C.test + 0.4);
      if (pin < 1) { const h = hand(hs, 1, lerp(1960, 1978, ez(pin)), lerp(640, 462, ez(pin)), 1); put(E.pic, h[0] + 2, h[1] - 14, 0.72, -3, 99, 0); }
      else { put(E.pic, 1980, 448, 0.72, -3, 99, 0); }
      draw(E.tk1, tk);
      if (pin >= 1 && tk > 0 && tk < 1) { const h = hand(hs, 1, 2014 + 16 * tk, 458 - 6 * Math.sin(tk * 3), 1); put(E.pn, h[0] + 4, h[1] + 4, 0.8, 20, 99, 0); }
      else if (pt > 0) { O(E.pn, 0); hand(hs, 1, lerp(1960, 2006, ez(pt)), lerp(660, 690, ez(pt)), 1); }
      else { O(E.pn, 0); if (pin >= 1) hs.rest(1, 0); }
      hs.rest(0, 0);
      // chef holds up the same empty box at "แต่ไม่ได้แก้": the cause is still there
      const show = seg(t, C.but - 0.2, C.but + 0.3) * (1 - seg(t, C.newm - 0.6, C.newm - 0.1));
      if (show > 0) { const cx = 2180, cy = lerp(760, 610, ez(show)); hand(ck, 0, cx - 30, cy, 1); hand(ck, 1, cx + 30, cy, 1); put(E.tb2, cx, cy - 4, 0.9, -6, 99, 0); O(E.tb2, Math.min(1, show * 3)); }
      else { O(E.tb2, 0); ck.rest(0, 0); ck.rest(1, 0); }
      // owner sets the clock down at "ส่วนวิธีใหม่" and the log form at "จะได้ผลไหม"; the clock runs from "ต้องลองและวัด"
      const c1 = seg(t, C.newm - 0.1, C.newm + 0.45), c2 = seg(t, C.work - 0.1, C.work + 0.45);
      const ownX = (u, x0, x1) => lerp(x0, x1, ez(u));
      if (c1 > 0 && c1 < 1) { const h = hand(ow, 1, ownX(c1, 2120, 2110), lerp(640, 738, ez(c1)), 1); put(E.dc, h[0], h[1] + 2, 0.9, 0, 99, 0); } else if (c1 >= 1) { put(E.dc, 2110, 740, 0.9, 0, 99, 0); ow.rest(1, 0); } else { O(E.dc, 0); ow.rest(1, 0); }
      if (c2 > 0 && c2 < 1) { const h = hand(ow, 0, ownX(c2, 2040, 2010), lerp(640, 738, ez(c2)), 1); put(E.lf, h[0], h[1] + 2, 0.8, 0, 99, 0); } else if (c2 >= 1) { put(E.lf, 2010, 740, 0.8, 0, 99, 0); ow.rest(0, 0); } else { O(E.lf, 0); ow.rest(0, 0); }
      E['lf-h'].setAttribute('opacity', pt.toFixed(2));
      E['dc-m'].setAttribute('transform', 'translate(0 -30) rotate(' + (Math.max(0, t - C.test) * 40).toFixed(1) + ') translate(0 30)');
      const lookAt = t < C.but ? [1980, 448] : (t < C.newm - 0.3 ? [2180, 610] : (t < C.test ? [2060, 720] : [2010, 700]));
      gaze(ow, lookAt[0], lookAt[1]); gaze(hs, lookAt[0], lookAt[1]); gaze(ck, lookAt[0], lookAt[1]);
      ow.face(t > C.not ? 'flat' : (t > C.but && t < C.newm ? 'worry' : 'flat'), t > C.but && t < C.newm ? 1 : 0, t > C.not && t < C.not + 0.8 ? 4 * Math.sin((t - C.not) * 12) : 0);
      hs.face('flat', 0, 0); ck.face(show > 0.5 ? 'worry' : 'flat', show > 0.5 ? 1 : 0, 0);
    },
  };

  // =========================================================================================== 7 close: next time PDCA; the lead opens a calendar with two Saturdays, the owner pins a trial card on the first
  CF.scenes.close = {
    init(host, api) {
      const T = HEARD(api, 'close'), W = api.W, H = api.H;
      this.C = { next: T('ตอนหน้า'), pdca: T('พีดีซีเอ'), try: T('ลองวิธีใหม่'), check: T('แล้วตรวจผล'), tog: T('ไปด้วยกัน'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      const body = stations() + person('hs') + person('ow') + person('ck') + tableFront() + deskClock('dc') + logForm('lf') + cal2('cl2') + trialCard('trc');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + '<div class="endc" data-lint="skip" style="position:absolute;inset:0;background:rgba(243,238,228,.95);opacity:0"></div>' +
        KIT.nextCard(H > W, 'cl-next', 'PDCA', 'ลองวิธีใหม่ แล้วตรวจผลด้วยกัน') + KIT.siteBlock(H > W, 'Lean · Sakichi Toyoda, Taiichi Ohno'));
      finish(host, this); this.P = mkPeople(host, ['hs', 'ow', 'ck']); this.host = host;
      this.E = {}; ['dc', 'lf', 'cl2', 'trc', 'endc', 'cl2-cv', 'lf-h', 'dc-m'].forEach((k) => { this.E[k] = q(host, '.' + k); });
    },
    render(t) {
      const C = this.C, P = this.P, E = this.E, host = this.host, V = this.V, { ow, ck, hs } = P;
      camSet(this, t, [[0, 2000, 470, 1.45]], [[0, 2040, 560, 1.75]]);
      flame(host, t, 0); knob(host, 0);
      stand(hs, LX, FLOOR, 1, t, 1); stand(ow, OX, FLOOR, 1, t, 0); stand(ck, KX, FLOOR, -1, t, 3);
      put(E.dc, 2110, 740, 0.9, 0, 99, 0); put(E.lf, 2010, 740, 0.8, 0, 99, 0); E['lf-h'].setAttribute('opacity', 1);
      E['dc-m'].setAttribute('transform', 'translate(0 -30) rotate(' + (60 + t * 40).toFixed(1) + ') translate(0 30)');
      // the calendar in the lead's hands; the cover folds up at "ลองวิธีใหม่"
      const cp = [1962, 590], op = seg(t, C.try - 0.1, C.try + 0.3);
      hand(hs, 0, cp[0] - 62, cp[1] + 30, 1); hand(hs, 1, cp[0] + 10, cp[1] + 42, 1); put(E.cl2, cp[0], cp[1], 0.85, -3, 99, 0);
      E['cl2-cv'].setAttribute('transform', 'translate(0 -56) scale(1 ' + (1 - ez(op)).toFixed(3) + ') translate(0 56)');
      // the owner pins the trial card on the first Saturday
      const sat1 = [cp[0] + (-72 + 5 * 21 + 9) * 0.85, cp[1] + (-26 + 17) * 0.85], pn = seg(t, C.try + 0.35, C.try + 0.85);
      const ot = seg(t, C.check + 0.1, C.check + 0.5) * (1 - seg(t, C.tog + 0.2, C.tog + 0.6));
      if (pn > 0) { if (pn < 1) { const h = hand(ow, 0, lerp(2030, sat1[0] + 6, ez(pn)), lerp(660, sat1[1] + 4, ez(pn)), 1); put(E.trc, h[0] - 4, h[1] - 6, 0.7, -4, 99, 0); } else { put(E.trc, sat1[0] + 2, sat1[1] - 2, 0.62, -4, 99, 0); if (ot > 0) hand(ow, 0, lerp(2040, 2010, ez(ot)), lerp(680, 690, ez(ot)), 1); else ow.rest(0, 0); } }
      else { O(E.trc, 0); ow.rest(0, 0); }
      ow.rest(1, 0);
      // at "แล้วตรวจผล" the chef taps the clock and the owner the time column of the log; everyone smiles at "ไปด้วยกัน"
      const tp = seg(t, C.check, C.check + 0.4) * (1 - seg(t, C.tog + 0.2, C.tog + 0.6));
      if (tp > 0) hand(ck, 0, lerp(2190, 2118, ez(tp)), lerp(720, 700, ez(tp)), 1); else ck.rest(0, 0);
      ck.rest(1, 0);
      const look = t < C.try ? [1962, 590] : (t < C.check ? [sat1[0], sat1[1]] : (t < C.tog ? [2060, 700] : [2060, 480]));
      gaze(hs, look[0], look[1]); gaze(ow, look[0], look[1]); gaze(ck, look[0], look[1]);
      const sm = t > C.tog ? 'smile' : 'flat'; hs.face(sm, 0, 0); ow.face(sm, 0, 0); ck.face(sm, 0, 0);
      // end card: the next card arrives at "ตอนหน้า" over the team; the world falls back before "ดูวิธี"
      E.endc.style.opacity = seg(t, C.see - 0.6, C.see - 0.2).toFixed(2);
      KIT.endRender(host, t, V, C.next - 0.05, C.see - 0.1, C.nm);
    },
  };

  // the cover page (cover.html) draws from the same parts
  window.EP1 = { stations, person, mkPeople, hand, gaze, idle, step, stand, svgOpen, tipBox, bookSheet, setFold, spatula, openBox, rackBoxes, flame, knob, FLOOR, FRONT, PASSX, TABLEX, STOVEX };
  KIT.mount();
})();
