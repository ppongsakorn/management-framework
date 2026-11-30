/* Value Stream Mapping, episode 21 of the restaurant series, 90-second remake (batch D, ContentWriter's brief, six scenes, word for word).
   People with arms, eyes and hands (rig.js) follow ONE order through the shop: queue 4 min from 12:00, order taken 1, ticket waits on the rail 2,
   cooking 4, plate ready 12:11, plate waits 3 min at the pass while the waiter takes a pickup order, carried 1 min, in the customer's hands 12:15.
   Working 1+4+1 = 6, waiting 4+2+3 = 9, total 15. This order is the day after episode 20, so it is taken at 12:04, not 12:07.
   The staff lane is y 820, customers stand in a front lane (y 900) and walk past each other in a third lane (y 968) so nobody walks through anybody.
   Props are held by the hand that carries them (the hand's real position drives the prop). No menu names, no money figures; numbers are the brief's own.
   Every cue is a spoken word (words come from the voice alignment, so cues are the script's own Thai). */
(() => {
  const CF = window.CF, KIT = window.KIT, K = CF.K, { seg, lerp } = K, R = window.RIG, INK = '#1D2430', at = R.at, kf = R.kf, put = CF.put;
  const HEARD = KIT.HEARD, q = (h, c) => h.querySelector(c), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const FLOOR = 820, FRONT = 900, PASSL = 968, FS = 1.05;                   // staff lane, customer lane (a little bigger), passing lane
  const ORD = 530, DESK = 680, PADX = 585, STACKX = 790, RAILX = 1140, RAILY = 470, STOVEX = 1405, PASSX = 1700, TABLEX = 2060, BOXX = 1480;

  // ------------------------------------------------------------------------------------------------ the cast
  const HAT = '<g><path d="M-38 -354 Q-66 -392 -34 -412 Q-16 -442 12 -420 Q46 -432 54 -396 Q68 -366 40 -354 Z" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="-40" y="-358" width="80" height="22" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="4"/></g>';
  const CAST = {
    ow: { shirt: '#245FA6', glasses: true, hair: 'short', hairColor: '#2A2A33' },
    hs: { shirt: '#F4EBDD', apron: '#2B7A4B', hair: 'bun', hairColor: '#3B2A22', skin: '#E9B98F' },
    ck: { shirt: '#FFFFFF', apron: '#1D2430', hair: 'short', hairColor: '#3A2A22', skin: '#D9A073', hat: true },
    wt: { shirt: '#2B8C8C', apron: '#F4EBDD', hair: 'long', hairColor: '#2A2A33', skin: '#F3CFAE' },
    cu: { shirt: '#6B3FA0', hair: 'long', hairColor: '#2A2A33', skin: '#F3CFAE' },
    ca: { shirt: '#E0A62C', hair: 'short', hairColor: '#4A3426', skin: '#D9A073' },
    cb: { shirt: '#4C9A5F', hair: 'bun', hairColor: '#3B2A22', skin: '#E9B98F' },
    pk: { shirt: '#E5402F', lanyard: true, hair: 'short', hairColor: '#4A3426', skin: '#D9A073' },
  };
  const person = (k) => { let s = R.personSVG(k, CAST[k]); if (CAST[k].hat) s = s.replace(/<\/g><\/g>$/, HAT + '</g></g>'); return s; };
  const mkPeople = (host, keys) => { const o = {}; keys.forEach((k) => { o[k] = new R.Person(host, k); }); return o; };
  const hand = (p, i, wx, wy, b) => { const l = p.toL(wx, wy); return p.reach(i, l[0], l[1], b === undefined ? 1 : b); };
  const gaze = (p, tx, ty) => { const s = p.st, dx = (tx - s.x) * s.flip, dy = ty - (s.y - 318 * s.s); p.look(clamp(dx / 260, -1, 1), clamp(dy / 260, -1, 1)); };
  const idle = (p, t, k) => { const w = Math.sin(t * 1.7 + (k || 0)) * 3; p.rest(0, w); p.rest(1, -w); };
  const stand = (p, x, y, flip, t, k) => p.place(x, y, { flip, s: y > FLOOR + 5 ? FS : 1, bob: Math.sin(t * 2.1 + (k || 0)) * 2.5 });
  const step = (p, x, y, flip, mov, t, big) => { p.place(x, y, { flip, s: big || (y > FLOOR + 5 ? (y > FRONT + 5 ? 1.1 : FS) : 1), bob: mov ? -Math.abs(Math.sin(t * 12)) * 5 : 0 }); p.walk(t * 13, mov ? 26 : 0); };
  const ez = K.eio, fall = (x) => 1 - x;

  // ------------------------------------------------------------------------------------------------ props (svg strings; class names are looked up after insertion)
  const svgOpen = (W, H, body) => '<svg class="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:hidden">' + body + '</svg>';
  const sec = (self, W, H, body) => { self.W = W; self.H = H; self.V = H > W; return svgOpen(W, H, body); };
  const finish = (host, self) => { self.svg = q(host, 'svg.w'); };
  const camSet = (self, t, desk, mob) => { const c = kf(t, self.V ? mob : desk); R.camSet(self.svg, self.V, self.W, self.H, c[0], c[1], c[2]); };
  const T0 = (el, v) => { el.style.opacity = v.toFixed(2); };

  const clockSVG = (c) => '<g class="' + c + '"><circle r="66" fill="#fff" stroke="' + INK + '" stroke-width="7"/>' + [0, 90, 180, 270].map((a) => '<rect x="-3" y="-60" width="6" height="12" rx="3" fill="' + INK + '" transform="rotate(' + a + ')"/>').join('') +
    '<line class="' + c + '-h" x1="0" y1="0" x2="0" y2="-34" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/><line class="' + c + '-m" x1="0" y1="0" x2="0" y2="-52" stroke="#E5402F" stroke-width="6" stroke-linecap="round"/><circle r="7" fill="' + INK + '"/>' +
    '<rect x="-64" y="78" width="128" height="54" rx="10" fill="' + INK + '"/><text class="' + c + '-t" y="120" text-anchor="middle" font-size="44" font-weight="700" fill="#FFE9A8">12:00</text></g>';
  const setClock = (host, c, m) => { m = Math.max(0, m); q(host, '.' + c + '-m').setAttribute('transform', 'rotate(' + (m * 6).toFixed(1) + ')'); q(host, '.' + c + '-h').setAttribute('transform', 'rotate(' + (m * 0.5).toFixed(1) + ')'); q(host, '.' + c + '-t').textContent = '12:' + String(Math.floor(m + 1e-6)).padStart(2, '0'); };
  const ticketSVG = (c, o) => { o = o || {}; return '<g class="' + c + '"><rect x="-30" y="-44" width="60" height="88" rx="8" fill="' + (o.fill || '#FFF4E3') + '" stroke="' + (o.stroke || INK) + '" stroke-width="' + (o.sw || 4) + '"/>' +
    (o.text ? '<text class="' + c + '-t" text-anchor="middle" y="-14" font-size="21" font-weight="700" fill="#E5402F">' + o.text + '</text>' : '<rect x="-18" y="-30" width="36" height="6" rx="3" fill="' + INK + '"/>') +
    '<rect x="-18" y="-2" width="30" height="5" rx="2.5" fill="#B9AFA2"/><rect x="-18" y="12" width="36" height="5" rx="2.5" fill="#B9AFA2"/><rect x="-18" y="26" width="22" height="5" rx="2.5" fill="#B9AFA2"/></g>'; };
  // the old table-six ticket: front has the two times, back is empty (it can be flipped by scaleX)
  const oldTicket = (c) => '<g class="' + c + '"><g class="' + c + '-f"><rect x="-52" y="-72" width="104" height="144" rx="10" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/>' +
    '<text y="-42" text-anchor="middle" font-size="19" font-weight="700" fill="#5A6270">กดรับ</text><text y="-12" text-anchor="middle" font-size="34" font-weight="700" fill="#E5402F">12:07</text>' +
    '<path d="M0 0 V22" stroke="#B9AFA2" stroke-width="5" stroke-dasharray="6 5"/><text y="30" text-anchor="middle" font-size="19" font-weight="700" fill="#5A6270">ถึงมือ</text><text y="60" text-anchor="middle" font-size="34" font-weight="700" fill="#E5402F">12:15</text></g>' +
    '<g class="' + c + '-b" transform="scale(-1 1)"><rect x="-52" y="-72" width="104" height="144" rx="10" fill="#FFF8EE" stroke="' + INK + '" stroke-width="5"/><path d="M-34 -40 H34 M-34 -14 H34 M-34 12 H34 M-34 38 H34" stroke="#D9D2C4" stroke-width="4"/></g></g>';
  const flipTicket = (el, f, x, y, s, rot) => { const sx = Math.cos(f * Math.PI); el.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (rot || 0) + ') scale(' + (sx * s).toFixed(3) + ' ' + s + ')'); q(el, '.' + el.getAttribute('class') + '-f').style.opacity = sx >= 0 ? 1 : 0; q(el, '.' + el.getAttribute('class') + '-b').style.opacity = sx < 0 ? 1 : 0; };
  const plateSVG = (c) => '<g class="' + c + '"><ellipse cx="0" cy="-5" rx="56" ry="12" fill="#fff" stroke="' + INK + '" stroke-width="4"/><ellipse cx="0" cy="-10" rx="40" ry="8" fill="#EDE6D6"/>' +
    '<ellipse cx="-8" cy="-22" rx="30" ry="16" fill="#E8A94A" stroke="' + INK + '" stroke-width="3"/><circle cx="20" cy="-22" r="10" fill="#4C9A5F" stroke="' + INK + '" stroke-width="3"/><circle cx="-26" cy="-26" r="6" fill="#E5402F"/>' +
    '<g class="' + c + '-st" fill="none" stroke="#C9D1DB" stroke-width="5" stroke-linecap="round"><path d="M-14 -44 q-10 -18 0 -32 q10 -14 0 -30"/><path d="M8 -44 q-10 -18 0 -32 q10 -14 0 -30"/><path d="M28 -42 q-10 -16 0 -28"/></g></g>';
  const stoveSVG = (c) => '<g class="' + c + '"><rect x="-90" y="-50" width="180" height="50" rx="8" fill="#4A5260" stroke="' + INK + '" stroke-width="5"/><circle cx="-50" cy="-24" r="9" fill="#2A2F3A"/><circle cx="-18" cy="-24" r="9" fill="#2A2F3A"/>' +
    '<ellipse cx="-34" cy="-52" rx="34" ry="7" fill="#2A2F3A"/><ellipse cx="42" cy="-52" rx="30" ry="6" fill="#2A2F3A"/>' +
    '<g class="' + c + '-fl"><path d="M-56 -54 q-6 -22 6 -30 q2 14 10 18 q4 -10 2 -20 q16 12 8 32 Z" fill="#FFB32B" stroke="#E5402F" stroke-width="3"/></g>' +
    '<g class="' + c + '-pan"><ellipse cx="0" cy="0" rx="46" ry="11" fill="#6B7280" stroke="' + INK + '" stroke-width="4"/><rect x="40" y="-5" width="54" height="9" rx="4" fill="#3A4258"/><ellipse class="' + c + '-food" cx="0" cy="-5" rx="30" ry="8" fill="#E8A94A"/></g>' +
    '<g class="' + c + '-ring" transform="translate(0 -170)"><circle r="36" fill="#fff" stroke="' + INK + '" stroke-width="6"/><path class="' + c + '-arc" pathLength="100" d="M0 -26 A26 26 0 1 1 -0.01 -26" fill="none" stroke="#2B7A4B" stroke-width="12" stroke-dasharray="0 100"/></g></g>';
  const passSVG = (c) => '<g class="' + c + '"><rect x="-96" y="0" width="192" height="18" rx="6" fill="#B98B5E" stroke="' + INK + '" stroke-width="5"/><rect x="-80" y="18" width="14" height="102" fill="#8E6A44"/><rect x="66" y="18" width="14" height="102" fill="#8E6A44"/></g>';
  const signSVG = (c, text) => '<g class="' + c + '"><rect x="-66" y="-28" width="132" height="54" rx="10" fill="#FFE680" stroke="' + INK + '" stroke-width="5"/><text y="12" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">' + text + '</text></g>';
  const tableSVG = (c) => '<g class="' + c + '"><rect x="-96" y="0" width="192" height="16" rx="6" fill="#C7791A" stroke="' + INK + '" stroke-width="5"/><rect x="-78" y="16" width="14" height="144" fill="#8E5A18"/><rect x="64" y="16" width="14" height="144" fill="#8E5A18"/></g>';
  const railSVG = (c) => '<g class="' + c + '"><rect x="-140" y="-10" width="280" height="14" rx="7" fill="#8E99A8" stroke="' + INK + '" stroke-width="4"/><circle cx="-110" cy="-3" r="5" fill="' + INK + '"/><circle cx="110" cy="-3" r="5" fill="' + INK + '"/></g>';
  const padSVG = (c) => '<g class="' + c + '"><rect x="-34" y="-14" width="68" height="14" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path d="M-24 -7 H20" stroke="#B9AFA2" stroke-width="3"/></g>';
  const boxSVG = (c, col) => '<g class="' + c + '">' + R.box(120, 60, col || '#D9A86C') + '</g>';
  const clipboard = (c) => '<g class="' + c + '"><rect x="-38" y="-52" width="76" height="104" rx="8" fill="#B98B5E" stroke="' + INK + '" stroke-width="5"/><rect x="-28" y="-40" width="56" height="86" rx="4" fill="#fff"/><rect x="-14" y="-58" width="28" height="14" rx="5" fill="#8E99A8" stroke="' + INK + '" stroke-width="4"/></g>';
  const penSVG = (c) => '<g class="' + c + '"><path d="M0 0 L-8 -46" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/><path d="M0 0 L-1.5 -10" stroke="#E5402F" stroke-width="8" stroke-linecap="round"/></g>';
  const calendar = (c) => '<g class="' + c + '"><rect x="-64" y="-80" width="128" height="160" rx="10" fill="#E5402F" stroke="' + INK + '" stroke-width="6"/><rect x="-54" y="-50" width="108" height="120" rx="4" fill="#FFFDF6"/><circle cx="-30" cy="-72" r="6" fill="' + INK + '"/><circle cx="30" cy="-72" r="6" fill="' + INK + '"/>' +
    '<g class="' + c + '-n"><rect x="-54" y="-50" width="108" height="120" rx="4" fill="#FFFDF6"/><path d="M-36 -20 H36 M-36 6 H36 M-36 32 H20" stroke="#D9D2C4" stroke-width="6"/></g><g class="' + c + '-s"><rect x="-54" y="-50" width="108" height="120" rx="4" fill="#fff" stroke="#D9D2C4" stroke-width="3"/><path d="M-36 -20 H36 M-36 6 H36 M-36 32 H20" stroke="#D9D2C4" stroke-width="6"/></g></g>';
  const stations = () => R.shopBG(0) +
    '<g transform="translate(' + PASSX + ' 700)">' + passSVG('ps') + '</g><g transform="translate(' + PASSX + ' 560)">' + signSVG('psn', 'จุดส่ง') + '</g>' +
    '<g transform="translate(' + STOVEX + ' 640)">' + stoveSVG('stv') + '</g><g transform="translate(' + RAILX + ' ' + RAILY + ')">' + railSVG('rl') + '</g>' +
    '<g transform="translate(' + PADX + ' 640)">' + padSVG('pad') + '</g>' +
    '<g transform="translate(' + TABLEX + ' 740)">' + tableSVG('tb') + '</g><g transform="translate(' + BOXX + ' 640)">' + boxSVG('bkb') + '</g>';

  // =========================================================================================== 1 follow: the old ticket has only two times; the next day the lead follows one order
  CF.scenes.follow = {
    init(host, api) {
      const T = HEARD(api, 'follow'), W = api.W, H = api.H;
      this.C = { know: T('รู้แล้ว'), fif: T('สิบห้านาที'), kit: T('แต่ครัวทำ'), howm: T('อยู่กี่นาที'), old: T('บัตรเดิม'), ends: T('ต้นกับปลาย'), next: T('วันถัดมา'), follow: T('ทีมเลยเดิน', 'เดินตามออร์เดอร์'), one: T('หนึ่งใบ'), startq: T('ตั้งแต่ลูกค้าเข้าคิว'), got: T('จนได้อาหาร') };
      const body = stations() + '<g transform="translate(' + (STACKX) + ' 640)">' + padSVG('stk') + '</g>' + '<g transform="translate(430 330)">' + calendar('cal') + '</g>' +
        person('ck') + person('ow') + person('ca') + person('cb') + person('cu') + person('hs') +
        '<g class="otk">' + '</g>' + oldTicket('ot') + ticketSVG('nt', { text: '12:00' }) + ticketSVG('bt') + clipboard('cbd') + penSVG('pn') + plateSVG('ppl') + '<rect class="flash" x="-2000" y="-2000" width="6000" height="5000" fill="#fff" opacity="0"/>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); this.P = mkPeople(host, ['ca', 'cb', 'cu', 'ck', 'ow', 'hs']);
      Object.assign(this, { host, ot: q(host, '.ot'), nt: q(host, '.nt'), bt: q(host, '.bt'), cbd: q(host, '.cbd'), pn: q(host, '.pn'), cal: q(host, '.cal'), calS: q(host, '.cal-s'), flash: q(host, '.flash'), stvFl: q(host, '.stv-fl'), stvPan: q(host, '.stv-pan'), ppl: q(host, '.ppl') });
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, host = this.host, { ow, hs, ck, ca, cb, cu } = P;
      const m = V ? 1 : 0;
      camSet(this, t, [[0, 1060, 500, 1.1], [C.next - 0.2, 1060, 500, 1.1], [C.follow + 0.6, 600, 500, 1.1], [C.got, 600, 500, 1.1]],
        [[0, 1090, 600, 1.4], [C.next - 0.2, 1090, 600, 1.4], [C.follow + 0.6, 480, 600, 1.4], [C.got, 480, 600, 1.4]]);
      // stove keeps simmering: pan and flame move a little (the chef is cooking another order)
      this.stvFl.style.opacity = (0.75 + 0.25 * Math.sin(t * 17)).toFixed(2); q(host, '.stv-ring').style.opacity = 0; this.ppl.style.opacity = 0;
      // chef: stirs the pan, then turns to the owner and shrugs at "how many minutes?"
      const shrug = seg(t, C.kit, C.howm) * (1 - seg(t, C.old - 0.3, C.old + 0.2));
      const facing = shrug > 0.05 ? -1 : 1;
      stand(ck, 1345, FLOOR, facing, t, 3);
      if (facing === 1) { hand(ck, 1, STOVEX - 32, 596 + Math.sin(t * 7) * 4, 1); ck.rest(0, 0); gaze(ck, STOVEX, 600); ck.face('flat', 0, 0); }
      else { ck.reach(0, 40 + 20 * shrug, -170 - 50 * shrug, 1); ck.reach(1, 40 + 20 * shrug, -170 - 50 * shrug, 1); ck.look(0.8, 0); ck.face('worry', 1, 6 * shrug); }
      // owner: holds the old ticket up in the right hand, looks at it, points at the kitchen, flips it to show the empty back, then lays it on the counter
      const toDesk = seg(t, C.startq + 0.2, C.got + 0.2), owx = lerp(800, DESK, ez(toDesk)), owFlip = toDesk > 0.5 ? -1 : 1;
      if (toDesk > 0 && toDesk < 1) step(ow, owx, FLOOR, owFlip, true, t); else stand(ow, owx, FLOOR, owFlip, t, 0);
      const lay = seg(t, C.next + 0.1, C.next + 0.8), grab = seg(t, C.next + 1.0, C.next + 1.6), give = seg(t, C.follow + 0.2, C.follow + 0.9), back = seg(t, C.follow + 1.2, C.follow + 1.8);
      const hold = [880, 585], stackP = [STACKX + 60, 628], cntr = [940, 622];
      let tx = hold[0], ty = hold[1];
      if (lay > 0) { tx = lerp(hold[0], cntr[0], lay); ty = lerp(hold[1], cntr[1], lay); }
      let hpos;
      if (t < C.next + 1.0) { hpos = hand(ow, 1, tx, ty, 1); }
      else if (t < C.follow + 0.2) { const e = ez(grab); hpos = hand(ow, 1, lerp(cntr[0], stackP[0], e), lerp(cntr[1], stackP[1], e), 1); }
      else { const e = ez(give); hpos = hand(ow, 1, lerp(stackP[0], 905, e), lerp(stackP[1], 604, e), 1); }
      const pointing = t > C.kit - 0.1 && t < C.howm + 0.6; if (pointing) hand(ow, 0, 180, -190, 1); else ow.rest(0, 0);
      gaze(ow, t < C.kit - 0.2 || (t > C.howm + 0.8 && t < C.next + 0.2) ? 920 : (t < C.howm + 0.8 ? 1300 : 900), 560); ow.face(t < C.next ? 'worry' : 'smile', t < C.next ? 1 : 0, 0);
      // old ticket (front, then back), lying on the counter after
      const flipP = seg(t, C.old, C.old + 0.6);
      if (t < C.next + 0.1) flipTicket(this.ot, flipP, hpos[0] + 50, hpos[1] - 60, 1.55, -4);
      else if (t < C.next + 0.8) flipTicket(this.ot, 1, hpos[0] + 20, hpos[1] - 20, lerp(1.55, 0.9, lay), -4 + 10 * lay);
      else flipTicket(this.ot, 1, cntr[0] + 20, cntr[1] - 24, 0.9, 6);
      this.ot.style.opacity = 1;
      // blank ticket: taken from the stack, handed to the lead, clipped on her board
      const bShow = t >= C.next + 1.6, handedOver = t > C.follow + 0.9;
      // lead: waits at x 940 (facing left) and receives the ticket, then walks left to the door side, passing in front of everybody
      const wlk0 = C.one - 0.8, wlk1 = C.startq - 0.3, hx = lerp(1060, 112, ez(seg(t, wlk0, wlk1))), walking = t > wlk0 && t < wlk1 - 0.15;
      const hy = FLOOR + (FRONT - FLOOR + 68) * ez(seg(t, wlk0, wlk0 + 0.6)) - 68 * ez(seg(t, wlk1 - 0.6, wlk1));
      const lflip = (t < wlk1 - 0.3) ? -1 : 1;
      if (t < wlk0) { step(hs, 1060, FLOOR, -1, false, t); hs.walk(0, 0); } else step(hs, hx, hy, lflip, walking, t);
      const recv = handedOver ? [hs.reach(1, 78, -150, 1)] : (t > C.follow - 0.3 ? [hand(hs, 1, 905, 604, 1)] : (hs.rest(1, 0), [[0, 0]]));
      // board in her other hand
      const bd = hand(hs, 0, hs.st.x + hs.st.flip * 56 * hs.st.s, hs.st.y - 120 * hs.st.s, 1);
      put(this.cbd, bd[0] + hs.st.flip * 18, bd[1] - 8, hs.st.s, hs.st.flip * -8, 99, 0); this.cbd.style.opacity = 1;
      // blank ticket position
      let bx = 0, by = 0, bs = 1.0, bo = 0;
      if (t >= C.next + 1.6 && t < C.follow + 0.9) { bx = hpos[0] + 8; by = hpos[1] - 22; bs = 1.2; bo = 1; }
      else if (t >= C.follow + 0.9) { bx = bd[0] + hs.st.flip * 16; by = bd[1] - 14; bs = hs.st.s * 0.9; bo = 1; }
      put(this.bt, bx, by, bs, 8, 99, 0); this.bt.style.opacity = bo;
      // the first time is written at "from the customer joins the queue"
      const written = seg(t, C.startq - 0.1, C.startq + 0.6);
      if (written > 0 && t > C.startq - 0.1) { const pw = hand(hs, 1, hs.st.x + hs.st.flip * 70 * hs.st.s, hs.st.y - 170 * hs.st.s + Math.sin(t * 22) * 3 * (1 - written), 1); put(this.pn, pw[0], pw[1], 1, 24, 99, 0); this.pn.style.opacity = 1 - seg(t, C.startq + 0.7, C.startq + 1.0); this.bt.style.opacity = 0; put(this.nt, bd[0] + hs.st.flip * 20, bd[1] - 30, hs.st.s * 1.15, 4, t, C.startq - 0.1); } else { this.pn.style.opacity = 0; T0(this.nt, 0); }
      if (t > C.startq + 0.7) { hand(hs, 1, hs.st.x + hs.st.flip * 66 * hs.st.s, hs.st.y - 150 * hs.st.s, 1); }
      gaze(hs, t < C.follow ? 920 : (t > C.got - 0.2 ? 900 : 300), 560); hs.face('smile', 0, 0);
      // calendar: the old sheet peels away at "the next day", with a soft flash
      const pe = seg(t, C.next - 0.1, C.next + 0.6); this.calS.setAttribute('transform', 'translate(0 -50) scale(1 ' + (1 - pe).toFixed(3) + ') translate(0 50)'); this.cal.style.opacity = 1; this.flash.style.opacity = (0.55 * Math.sin(pe * Math.PI)).toFixed(2);
      // the queue: two customers ahead, the new customer walks in and joins at the end
      stand(ca, ORD, FRONT, 1, t, 1); idle(ca, t, 1); gaze(ca, DESK, 600);
      stand(cb, 400, FRONT, 1, t, 2); idle(cb, t, 2); gaze(cb, ORD, 560);
      const cx = lerp(-170, 272, ez(seg(t, C.next + 0.8, C.one + 0.8))), cwalk = t > C.next + 0.8 && t < C.one + 0.7;
      step(cu, cx, FRONT, 1, cwalk, t, FS); if (!cwalk) idle(cu, t, 4); else { cu.rest(0, 0); cu.rest(1, 0); } cu.look(0.7, 0.05); cu.face('flat', 0, 0);
      // the order desk is manned by the owner in the next scene; here only the owner's walk back to the desk at the end
      void m;
    },
  };


  // =========================================================================================== 2 queue: one order, minute by minute (clock follows the spoken times)
  const flame = (host, t, on) => { const f = q(host, '.stv-fl'); f.style.opacity = on ? (0.75 + 0.25 * Math.sin(t * 17)).toFixed(2) : 0.15; };
  const pinTicket = (el, x, y, s, rot, text, ours) => { put(el, x, y, s, rot, 99, 0); el.style.opacity = 1; const tt = q(el, '.' + el.getAttribute('class').split(' ')[0] + '-t'); if (tt) { tt.textContent = text; } el.firstChild.setAttribute('stroke', ours ? '#E5402F' : INK); el.firstChild.setAttribute('stroke-width', ours ? 6 : 4); };
  CF.scenes.queue = {
    init(host, api) {
      const T = HEARD(api, 'queue'), W = api.W, H = api.H;
      this.C = { noon: T('เที่ยงตรง'), q4: T('ลูกค้ารอสี่นาที', 'ลูกค้ารอ'), acc: T('รับออร์เดอร์หนึ่ง', 'รับออร์เดอร์'), kq: T('รอคิวครัวอีกสอง', 'รอคิวครัว'), cook: T('แล้วลงมือทำสี่นาที', 'ลงมือทำ'), ready: T('ตอนนี้เที่ยงสิบเอ็ด', 'เที่ยงสิบเอ็ด'), ok: T('อาหารพร้อมแล้ว'), not: T('แต่ยังไม่ถึงมือ', 'ยังไม่ถึงมือ') };
      const body = stations() + '<g transform="translate(1140 270)">' + clockSVG('clk') + '</g>' + person('wt') + person('ck') + person('ow') + person('pk') + person('cu') + person('hs') + person('ca') + person('cb') +
        ticketSVG('r2') + ticketSVG('r1') + ticketSVG('r0', { text: '12:04', stroke: '#E5402F', sw: 6 }) + ticketSVG('tkh', { text: '12:04' }) + ticketSVG('tkc') + ticketSVG('rtk', { text: '12:11', stroke: '#E5402F', sw: 6 }) +
        plateSVG('pl') + clipboard('cbd') + penSVG('pn');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); this.P = mkPeople(host, ['ca', 'cb', 'cu', 'pk', 'wt', 'ck', 'ow', 'hs']);
      this.E = {}; ['r2', 'r1', 'r0', 'tkh', 'tkc', 'rtk', 'pl', 'cbd', 'pn'].forEach((k) => { this.E[k] = q(host, '.' + k); }); this.host = host;
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, E = this.E, host = this.host, { ow, hs, ck, wt, cu, ca, cb, pk } = P;
      const an = [[0, C.noon], [4, C.acc], [5, C.kq], [7, C.cook], [11, C.ready]];
      const tm = (m) => { for (let i = 0; i < an.length - 1; i++) if (m <= an[i + 1][0]) return lerp(an[i][1], an[i + 1][1], (m - an[i][0]) / (an[i + 1][0] - an[i][0])); return an[an.length - 1][1] + (m - 11) * 0.5; };
      const mm = (t_) => { if (t_ <= an[0][1]) return 0; for (let i = 0; i < an.length - 1; i++) if (t_ <= an[i + 1][1]) return lerp(an[i][0], an[i + 1][0], (t_ - an[i][1]) / (an[i + 1][1] - an[i][1])); return 11; };
      setClock(host, 'clk', mm(t));
      camSet(this, t, [[0, 640, 500, 1.2], [C.acc + 0.5, 700, 500, 1.2], [C.kq + 0.2, 1000, 500, 1.15], [C.cook, 1230, 500, 1.15], [C.ready, 1330, 500, 1.1], [C.ok + 0.2, 1560, 500, 1.1], [C.not + 0.3, 1660, 500, 1.1]],
        [[0, 590, 600, 1.4], [C.acc + 0.5, 640, 600, 1.4], [C.kq + 0.2, 1000, 600, 1.4], [C.cook, 1250, 600, 1.4], [C.ready, 1330, 600, 1.4], [C.ok + 0.2, 1590, 600, 1.4], [C.not + 0.3, 1680, 600, 1.4]]);
      const t2 = tm(2), t37 = tm(3.7), t4 = C.acc, t5 = C.kq;
      // ---- queue and the order desk
      const aGo = seg(t, t2, t2 + 2.4), ax = lerp(ORD, -190, ez(aGo)), ay = FRONT + (PASSL - FRONT) * ez(seg(t, t2, t2 + 0.5)); step(ca, ax, ay, aGo > 0 ? -1 : 1, aGo > 0 && aGo < 1, t); if (aGo <= 0) idle(ca, t, 1); else { ca.rest(0, 0); ca.rest(1, 0); } ca.show(aGo >= 1 ? 0 : 1);
      const bUp = seg(t, t2 + 0.5, t2 + 1.2), bGo = seg(t, t37, t37 + 2.6), bx = bGo > 0 ? lerp(ORD, -190, ez(bGo)) : lerp(400, ORD, ez(bUp)), by = FRONT + (PASSL - FRONT) * ez(seg(t, t37, t37 + 0.5)), bmove = (bUp > 0 && bUp < 1) || (bGo > 0 && bGo < 1);
      step(cb, bx, by, bGo > 0 ? -1 : 1, bmove, t); if (!bmove) idle(cb, t, 2); else { cb.rest(0, 0); cb.rest(1, 0); } cb.show(bGo >= 1 ? 0 : 1);
      const cUp = seg(t, t2 + 0.8, t2 + 1.5), cUp2 = seg(t, t4 - 0.1, t4 + 0.6), cLeave = seg(t, t5 + 0.2, C.ready - 0.4);
      let cx = lerp(272, 400, ez(cUp)); cx = lerp(cx, ORD, ez(cUp2)); cx = lerp(cx, 1930, ez(cLeave));
      const cy = FRONT + (PASSL - FRONT) * Math.sin(Math.min(1, cLeave * 3) * Math.PI / 2) * (cLeave < 0.88 ? 1 : 1 - (cLeave - 0.88) / 0.12);
      const cmove = (cUp > 0 && cUp < 1) || (cUp2 > 0 && cUp2 < 1) || (cLeave > 0 && cLeave < 1);
      step(cu, cx, cy, cLeave > 0 ? 1 : 1, cmove, t); if (cmove) { cu.rest(0, 0); cu.rest(1, 0); } else idle(cu, t, 4);
      const atDesk = t > t4 + 0.3 && t < t5 + 0.2; cu.face(atDesk ? 'smile' : 'flat', 0, 0);
      if (cLeave >= 1) { step(cu, 1930, FRONT, -1, false, t); idle(cu, t, 4); gaze(cu, PASSX, 690); cu.face(t > C.not - 0.4 ? 'worry' : 'flat', t > C.not - 0.4 ? 1 : 0, 0); } else cu.look(0.8, 0);
      // ---- owner: serves A, then B, then ours; writes on the pad, tears the ticket, walks to the rail and clips it on the left-most hook
      const walkOut = seg(t, t5 + 0.1, t5 + 1.1), walkBack = seg(t, tm(6.0), tm(6.0) + 1.0), ox = lerp(DESK, 1010, ez(walkOut)) - (1010 - DESK) * ez(walkBack), oWalk = (walkOut > 0 && walkOut < 1) || (walkBack > 0 && walkBack < 1);
      const oFlip = (t > t5 + 0.1 && t < tm(6.0)) ? 1 : -1; step(ow, ox, FLOOR, oFlip, oWalk, t);
      const writing = t < t4 + 1.0, tearT = t4 + 1.0;
      let oh = null;
      if (t < t5 + 0.1) { const wob = writing ? Math.sin(t * 20) * 4 : 0; oh = hand(ow, 1, PADX + 6 + wob, 628, 1); ow.rest(0, 0); gaze(ow, t < t4 - 0.2 ? ORD : ORD, 780); }
      else if (t < t5 + 1.1) { oh = hand(ow, 1, ox + 70, 560, 1); ow.rest(0, 0); }
      else if (t < t5 + 1.7) { const e = seg(t, t5 + 1.1, t5 + 1.7); oh = hand(ow, 1, lerp(ox + 70, 1068, e), lerp(560, 520, e), 1); ow.rest(0, 0); }
      else { ow.rest(0, 0); ow.rest(1, 0); }
      ow.face(t < t4 ? 'smile' : 'flat', 0, 0); if (t > t5 + 0.1 && t < t5 + 1.7) gaze(ow, 1068, 520);
      // ticket: written on the pad (appears at the pad), carried in the owner's hand, hangs on the rail
      let tkOpen = 0;
      if (t >= tearT && t < t5 + 1.7 && oh) { put(E.tkh, oh[0] + 6, oh[1] - 30, 1.3, 10, 99, 0); E.tkh.style.opacity = 1; tkOpen = 1; } else { E.tkh.style.opacity = 0; }
      // ---- the rail: other orders hang on it, ours joins at the left-most hook; the chef takes them from the right
      const hooks = [[RAILX - 70, RAILY + 54], [RAILX, RAILY + 54], [RAILX + 70, RAILY + 54]];
      const r2Gone = t > tm(5.0) + 0.55, r1Gone = t > tm(6.0) + 0.55, r0Gone = t > tm(6.9) + 0.55;
      put(E.r2, hooks[2][0], hooks[2][1], 1.1, 0, 99, 0); E.r2.style.opacity = r2Gone ? 0 : 1; put(E.r1, hooks[1][0], hooks[1][1], 1.1, 0, 99, 0); E.r1.style.opacity = r1Gone ? 0 : 1;
      put(E.r0, hooks[0][0], hooks[0][1], 1.1, 0, 99, 0); E.r0.style.opacity = (t > t5 + 1.7 && !r0Gone) ? 1 : 0;
      // ---- chef: stirs at the stove, takes the tickets from the rail one by one (right to left), pins each at the stove, then plates our dish
      const cs = [tm(5.0), tm(6.0), tm(6.9)], cPos = [1275, 1205, 1135], base = 1330;
      let chx = base, chFlip = 1, cmoving = false, cHand = null, carrying = -1;
      for (let i = 0; i < 3; i++) {
        const a = cs[i], go = seg(t, a, a + 0.45), take = seg(t, a + 0.45, a + 0.6), back = seg(t, a + 0.6, a + 1.05);
        if (t >= a && t < a + 1.15) { chx = lerp(base, cPos[i], ez(go)) - (cPos[i] - base) * ez(back); chFlip = back > 0.5 ? 1 : -1; cmoving = (go > 0 && go < 1) || (back > 0 && back < 1); carrying = (t > a + 0.55) ? i : -1; }
      }
      const platePick = C.ready, plated = t > C.ready - 0.7, atCounter = t < platePick, toPass = seg(t, platePick + 0.1, platePick + 1.2), place = seg(t, C.ok - 0.2, C.ok + 0.4), backS = seg(t, C.ok + 0.9, C.ok + 2.1);
      if (t > platePick - 0.4) { chx = lerp(base, 1400, ez(seg(t, platePick - 0.6, platePick - 0.1))); chx = lerp(chx, 1625, ez(toPass)); chx = lerp(chx, base, ez(backS)); chFlip = 1; cmoving = (seg(t, platePick - 0.6, platePick - 0.1) > 0 && seg(t, platePick - 0.6, platePick - 0.1) < 1) || (toPass > 0 && toPass < 1) || (backS > 0 && backS < 1); }
      step(ck, chx, FLOOR, chFlip, cmoving, t);
      let ph = null;
      if (t > platePick - 0.4 && t < C.ok + 0.5 && !(backS > 0)) { // carrying the plate in the right hand, the ready ticket in the left
        const onC = t < platePick; const tx = onC ? 1470 : null;
        if (onC) ph = hand(ck, 1, 1470, 626, 1); else { const lift = Math.sin(Math.min(1, toPass) * Math.PI) * 18; ph = place > 0 ? hand(ck, 1, lerp(ck.st.x + 80, PASSX - 20, ez(place)), lerp(ck.st.y - 150 - lift, 690, ez(place)), 1) : hand(ck, 1, ck.st.x + 80, ck.st.y - 150 - lift, 1); }
        ck.rest(0, 0); if (!onC && t < C.ok + 0.1) hand(ck, 0, ck.st.x + 40, ck.st.y - 190, 1);
      } else if (t >= C.ok + 0.5 && t < C.ok + 0.9) { ck.rest(0, 0); ck.rest(1, 0); }
      else if (carrying >= 0 && !(t > platePick - 0.4)) { const a = cs[carrying]; const toClip = seg(t, a + 0.7, a + 1.05); ch = null; cHand = hand(ck, 1, lerp(chx + chFlip * 70, 1370, toClip), lerp(ck.st.y - 190, 565, toClip), 1); ck.rest(0, 0); }
      else if (chFlip === -1 && cmoving) { const a = cs.find((aa) => t >= aa && t < aa + 1.15); cHand = hand(ck, 1, chx - 100, 520, 1); ck.rest(0, 0); }
      else { hand(ck, 1, STOVEX - 30 + Math.sin(t * 8) * 6, 598, 1); ck.rest(0, 0); }
      ck.look(chFlip === 1 ? 0.9 : -0.2, 0.2); ck.face('flat', 0, 0);
      // ticket in the chef's hand (taken from the rail) and the one pinned at the stove
      const tkNow = cs.findIndex((a) => t >= a + 0.55 && t < a + 1.05);
      if (tkNow >= 0 && cHand && !(t > platePick - 0.4)) { put(E.tkh, cHand[0] + 4, cHand[1] - 26, 1.2, 8, 99, 0); E.tkh.style.opacity = 1; pinTicket(E.tkh, cHand[0] + 4, cHand[1] - 26, 1.2, 8, tkNow === 2 ? '12:04' : '', tkNow === 2); }
      const clipShown = t > cs[0] + 1.05 && !(t > platePick - 0.4);
      const oursPinned = t > cs[2] + 1.05; pinTicket(E.tkc, 1390, 560, 1.1, -4, oursPinned ? '12:04' : '', oursPinned); E.tkc.style.opacity = (clipShown || t < cs[0]) ? 1 : 0;
      // fire, timer ring (four quarters over the four cooking minutes) and the pan
      flame(host, t, true); const ring = q(host, '.stv-ring'), arc = q(host, '.stv-arc'); const cookP = clamp((mm(t) - 7) / 4, 0, 1);
      ring.style.opacity = (t > cs[2] + 1.0 && t < C.ready + 0.4) ? 1 : 0; arc.setAttribute('stroke-dasharray', (cookP * 100).toFixed(1) + ' 100');
      // plate: on the counter when cooked, in the chef's hand, then on the pass with the ready ticket beside it
      put(E.pl, 0, 0, 1, 0, 99, 0);
      if (!plated) E.pl.style.opacity = 0;
      else if (atCounter) { E.pl.setAttribute('transform', at(1470, 628)); E.pl.style.opacity = 1; }
      else if (ph && t < C.ok + 0.5) { E.pl.setAttribute('transform', at(ph[0] + 2, ph[1] + 20)); E.pl.style.opacity = 1; }
      else { E.pl.setAttribute('transform', at(PASSX, 694)); E.pl.style.opacity = 1; }
      put(E.rtk, PASSX - 78, 668, 1.15, -8, t, C.ok + 0.4);
      // ---- waiter: near the table side, back to the pass, looks toward the counter where the next customer arrives
      step(wt, 1790, FLOOR, 1, false, t); idle(wt, t, 5); wt.look(t > C.not ? -0.6 : 0.3, 0.1); wt.face('flat', 0, 0);
      // ---- pick-up customer walks in along the passing lane and steps up beside the booking box
      const pIn = seg(t, C.ready + 0.8, C.not + 2.0); const px = lerp(160, BOXX, ez(pIn)), py = PASSL - (PASSL - FRONT) * seg(t, C.not + 1.3, C.not + 2.0);
      step(pk, px, py, 1, pIn > 0 && pIn < 1, t); if (!(pIn > 0 && pIn < 1)) idle(pk, t, 6); else { pk.rest(0, 0); pk.rest(1, 0); } pk.show(pIn > 0 ? 1 : 0); pk.look(0.8, 0); pk.face('flat', 0, 0);
      // ---- the lead follows the order: behind the customer in the queue, then at the rail, the stove, and the pass; she jots on her board when the stage changes
      const ls = [[0, 112, FRONT], [t2 + 0.8, 112, FRONT], [t5 + 0.4, 112, FRONT]];
      const f1 = seg(t, t5 + 0.5, t5 + 1.5), f2 = 0, f3 = seg(t, C.ok + 0.6, C.not + 2.2);
      let lx = 112 + (990 - 112) * ez(f1); lx = lerp(lx, 2190, ez(f3));
      const lfollow = lx; const lmove = (f1 > 0 && f1 < 1) || (f2 > 0 && f2 < 1) || (f3 > 0 && f3 < 1);
      // behind the customer while he is in the queue (x follows him), then free
      const hsx = t < t5 + 0.5 ? Math.max(112, cu.st.x - 165) : lfollow, hsy = t < t5 + 0.5 ? FRONT : PASSL - (PASSL - FRONT) * seg(f3, 0.88, 1);
      step(hs, hsx, hsy, f3 > 0.97 ? -1 : 1, lmove || (t < t5 + 0.5 && cmove), t);
      const lb = hand(hs, 0, hs.st.x + hs.st.flip * 56 * hs.st.s, hs.st.y - 120 * hs.st.s, 1); put(E.cbd, lb[0] + 18, lb[1] - 8, hs.st.s, -8, 99, 0); E.cbd.style.opacity = 1;
      const jot = [t2 + 0.2, t4 + 0.2, t5 + 1.8, C.cook + 0.9, C.ready + 1.5, C.not + 0.3].some((a) => t > a && t < a + 0.7);
      if (jot) { const w = hand(hs, 1, hs.st.x + 66 * hs.st.s, hs.st.y - 170 * hs.st.s + Math.sin(t * 22) * 3, 1); put(E.pn, w[0], w[1], 1, 24, 99, 0); E.pn.style.opacity = 1; } else { hs.rest(1, 0); E.pn.style.opacity = 0; }
      gaze(hs, t < t5 + 0.5 ? ORD : (t < C.ok + 0.6 ? 1230 : PASSX), 520); hs.face('flat', 0, 0);
    },
  };


  // =========================================================================================== 3 pass: the plate waits while the waiter serves a pick-up customer, then it is carried to the customer's hands
  const tag = (c, text, fill, fs) => '<g class="' + c + '"><rect x="' + (-text.length * (fs || 30) * 0.28 - 22) + '" y="-30" width="' + (text.length * (fs || 30) * 0.56 + 44) + '" height="56" rx="14" fill="' + fill + '" stroke="' + INK + '" stroke-width="5"/><text y="12" text-anchor="middle" font-size="' + (fs || 30) + '" font-weight="700" fill="' + INK + '">' + text + '</text></g>';
  CF.scenes.pass = {
    init(host, api) {
      const T = HEARD(api, 'pass'), W = api.W, H = api.H;
      this.C = { turn: T('คนเสิร์ฟหันไป', 'หันไป'), bk: T('รับของจอง'), plate: T('จานที่เสร็จ'), stuck: T('ค้างจุดส่ง'), three: T('อีกสามนาที', 'สามนาที'), lift: T('พอมีคนยก'), one: T('ใช้อีกหนึ่งนาที', 'หนึ่งนาที'), hand: T('ถึงมือ'), exact: T('เที่ยงสิบห้าพอดี', 'เที่ยงสิบห้า') };
      const body = stations() + '<g transform="translate(1140 270)">' + clockSVG('clk') + '</g>' + person('wt') + person('ck') + person('ow') + person('ca') + person('cb') + person('pk') + person('cu') + person('hs') +
        ticketSVG('rtk', { text: '12:11', stroke: '#E5402F', sw: 6 }) + ticketSVG('tkc', { text: '12:04', stroke: '#E5402F', sw: 6 }) + plateSVG('pl') + boxSVG('bx2') + clipboard('cbd') + penSVG('pn') +
        tag('w3', 'รอ 3 นาที', '#F7C6BD', 34) + tag('ok15', 'ถึงมือ 12:15', '#BFE5CC', 34);
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); this.P = mkPeople(host, ['wt', 'ck', 'ow', 'ca', 'cb', 'pk', 'cu', 'hs']);
      this.E = {}; ['rtk', 'tkc', 'pl', 'bx2', 'cbd', 'pn', 'w3', 'ok15'].forEach((k) => { this.E[k] = q(host, '.' + k); }); this.host = host;
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, E = this.E, host = this.host, { ow, hs, ck, wt, cu, ca, cb, pk } = P;
      const m = t <= C.lift ? lerp(11, 14, t / C.lift) : lerp(14, 15, clamp((t - C.lift) / (C.hand - C.lift), 0, 1)); setClock(host, 'clk', m);
      camSet(this, t, [[0, 1650, 500, 1.15], [C.bk - 0.4, 1580, 500, 1.15], [C.bk + 1.6, 1590, 500, 1.15], [C.lift - 0.4, 1680, 500, 1.15], [C.hand - 0.4, 1790, 500, 1.15], [C.exact, 1850, 500, 1.15]],
        [[0, 1640, 600, 1.4], [C.bk - 0.4, 1560, 600, 1.4], [C.bk + 1.6, 1580, 600, 1.4], [C.lift - 0.4, 1690, 600, 1.4], [C.hand - 0.4, 1830, 600, 1.4], [C.exact, 1870, 600, 1.4]]);
      document.querySelectorAll('.bkb').forEach(() => {}); const sb = q(host, '.bkb'); if (sb) sb.style.opacity = 0;
      // fixed bystanders
      stand(ow, DESK, FLOOR, -1, t, 0); idle(ow, t, 0); ow.look(-0.6, 0.1); ow.face('smile', 0, 0);
      ca.show(0); cb.show(0);
      stand(ck, 1330, FLOOR, 1, t, 3); hand(ck, 1, STOVEX - 30 + Math.sin(t * 8) * 6, 598, 1); ck.rest(0, 0); ck.look(0.9, 0.2); ck.face('flat', 0, 0); flame(host, t, true); q(host, '.stv-ring').style.opacity = 0;
      pinTicket(E.tkc, 1390, 560, 1.1, -4, '', false); E.tkc.style.opacity = 1;
      // waiter: turns to the pick-up customer, takes the booked box from the counter, hands it over; comes back, takes the plate, carries it to our customer
      const w1 = seg(t, C.turn, C.bk + 0.4), w2 = seg(t, C.bk + 0.5, C.bk + 1.0), w3 = seg(t, C.bk + 1.0, C.bk + 1.6), hov = C.bk + 1.7;
      const back = seg(t, hov + 0.5, C.lift - 0.2), carry = seg(t, C.lift + 0.1, C.hand - 0.1), wy = (x) => x;
      let wx = lerp(1790, 1560, ez(w1)); wx = lerp(wx, 1640, ez(back)); wx = lerp(wx, 1835, ez(carry));
      let wyy = FLOOR + (880 - FLOOR) * ez(w3) * (1 - ez(seg(t, hov + 0.4, hov + 0.9))) + (880 - FLOOR) * ez(carry) * 1;
      wyy = Math.min(880, wyy);
      let wflip = t < C.turn ? 1 : (t < hov + 0.5 ? -1 : 1);
      const wmov = (w1 > 0 && w1 < 1) || (back > 0 && back < 1) || (carry > 0 && carry < 1);
      step(wt, wx, wyy, wflip, wmov, t); wt.face('flat', 0, 0);
      let bxp = null, wh = null;
      const E1 = [1515, 700];
      if (t < C.bk + 0.5) { E.bx2.setAttribute('transform', at(BOXX, 640)); E.bx2.style.opacity = 1; if (t >= C.turn) wt.rest(0, 0), wt.rest(1, 0); else idle(wt, t, 5); if (t < C.turn) wt.look(0.3, 0.1); else gaze(wt, BOXX, 700); }
      else if (t < hov + 0.35) { const g = seg(t, C.bk + 0.5, C.bk + 1.0), e = seg(t, C.bk + 1.3, hov); const tgt = [lerp(BOXX, E1[0], ez(e)), lerp(626, E1[1], ez(e))]; wh = hand(wt, 1, tgt[0], tgt[1], 1); wt.rest(0, 0); E.bx2.setAttribute('transform', at(wh[0] - 4, wh[1] + 16)); E.bx2.style.opacity = 1; gaze(wt, 1470, 700); }
      else if (t < hov + 1.0) { wt.rest(0, 0); wt.rest(1, 0); }
      else { wt.rest(0, 0); }
      // pick-up customer: waits at the counter facing the waiter, receives the box, then leaves along the passing lane
      const pOut = seg(t, hov + 0.9, hov + 3.3), px = lerp(BOXX - 10, 120, ez(pOut)), py = FRONT + (PASSL - FRONT) * ez(seg(t, hov + 0.9, hov + 1.4));
      const pmov = pOut > 0 && pOut < 1; const pflip = t < hov + 0.8 ? 1 : -1; step(pk, t < hov + 0.9 ? BOXX - 10 : px, t < hov + 0.9 ? FRONT : py, pflip, pmov, t);
      if (t < hov + 0.9) { const ph = t > hov - 0.3 ? hand(pk, 1, E1[0], E1[1], 1) : (pk.rest(1, 0), null); pk.rest(0, 0); gaze(pk, 1560, 700); pk.face(t > hov ? 'smile' : 'flat', 0, 0); if (t >= hov - 0.05 && ph) { E.bx2.setAttribute('transform', at(ph[0] - 4, ph[1] + 16)); } }
      else { const ph = hand(pk, 1, pk.st.x + pk.st.flip * 60, pk.st.y - 150 * pk.st.s, 1); pk.rest(0, 0); E.bx2.setAttribute('transform', at(ph[0] - 4 * pk.st.flip, ph[1] + 14)); E.bx2.style.opacity = 1; pk.look(0.7, 0); pk.face('smile', 0, 0); }
      if (t >= hov - 0.05 && t < hov + 0.9) { /* box passes from the waiter's hand to the pick-up customer's hand at the same point */ }
      // plate and ready ticket: on the pass, steam thins while it waits, then in the waiter's hand, then in ours, then on the table
      const steam = q(host, '.pl-st'); steam.style.opacity = t < C.lift ? (1 - 0.8 * clamp(t / C.lift, 0, 1)).toFixed(2) : 0.15;
      put(E.rtk, PASSX - 78, 668, 1.15, -8, 99, 0); E.rtk.style.opacity = t > C.lift + 0.4 ? 0 : 1;
      const pickT = C.lift + 0.1;
      if (t >= C.bk + 1.0 && t < pickT) { /* waiter walking back, plate still on the pass */ }
      let plp = [PASSX, 694];
      if (t >= pickT && t < C.hand) { wh = hand(wt, 1, lerp(wt.st.x + 70, 1888, ez(seg(t, C.hand - 0.5, C.hand))), lerp(wt.st.y - 150 * wt.st.s, 700, ez(seg(t, C.hand - 0.5, C.hand))) , 1); const lift = seg(t, pickT, pickT + 0.4); plp = [lerp(PASSX, wh[0] + 2, ez(lift)), lerp(694, wh[1] + 20, ez(lift))]; }
      if (t >= pickT && t < C.hand) { if (seg(t, pickT, pickT + 0.4) < 1) { wh = hand(wt, 1, PASSX - 6, 690, 1); plp = [PASSX, 694]; const l = seg(t, pickT, pickT + 0.4); wh = hand(wt, 1, lerp(PASSX, wt.st.x + 70, ez(l)), lerp(690, wt.st.y - 150 * wt.st.s, ez(l)), 1); plp = [wh[0] + 2, wh[1] + 20]; } }
      wt.rest(0, 0); if (t < pickT && t > hov + 1.0) wt.rest(1, 0);
      // our customer: waits facing the pass, receives the plate, turns to the table and puts it down
      const recv = t >= C.hand, turnT = C.hand + 0.5, placeP = seg(t, turnT + 0.2, C.exact + 0.4);
      const cflip = t < turnT ? -1 : 1; stand(cu, 1930, FRONT, cflip, t, 4);
      if (!recv) { cu.rest(0, 0); cu.rest(1, 0); if (t > C.hand - 0.7) hand(cu, 1, 1888, 700, 1); gaze(cu, PASSX, 690); cu.face(t < C.lift ? 'worry' : 'flat', t < C.lift ? 1 : 0, 0); }
      else {
        const ch = placeP > 0 ? hand(cu, 1, lerp(1888, TABLEX, ez(placeP)), lerp(700, 724, ez(placeP)), 1) : hand(cu, 1, cflip === -1 ? 1888 : cu.st.x + 70, cflip === -1 ? 700 : 690, 1);
        cu.rest(0, 0); plp = [ch[0] + 2, ch[1] + 20]; cu.look(0.7, 0.3); cu.face('smile', 0, 0);
        if (placeP >= 1) plp = [TABLEX, 736];
      }
      if (t >= C.hand && !recv) plp = plp;
      put(E.pl, 0, 0, 1, 0, 99, 0); E.pl.setAttribute('transform', at(plp[0], plp[1])); E.pl.style.opacity = 1;
      put(E.w3, PASSX, 405, 1, 0, t, C.three - 0.1); E.w3.style.opacity = +E.w3.style.opacity * (1 - seg(t, C.lift, C.lift + 0.4));
      put(E.ok15, 2060, 430, 1, 0, t, C.exact - 0.1);
      // the lead watches the plate at the pass, jots when it has waited, then walks along with the plate
      step(hs, 2190, FRONT, -1, false, t);
      const lb = hand(hs, 0, hs.st.x - 56 * hs.st.s, hs.st.y - 120 * hs.st.s, 1); put(E.cbd, lb[0] - 18, lb[1] - 8, hs.st.s, 8, 99, 0); E.cbd.style.opacity = 1;
      const jot = [C.stuck + 0.3, C.lift + 1.2, C.exact + 0.2].some((a) => t > a && t < a + 0.7);
      if (jot) { const w = hand(hs, 1, hs.st.x - 66 * hs.st.s, hs.st.y - 170 * hs.st.s + Math.sin(t * 22) * 3, 1); put(E.pn, w[0], w[1], 1, -24, 99, 0); E.pn.style.opacity = 1; } else { hs.rest(1, 0); E.pn.style.opacity = 0; }
      gaze(hs, t < C.lift ? PASSX : (t < C.hand ? 1860 : TABLEX), 600); hs.face('flat', 0, 0);
    },
  };


  // =========================================================================================== 4 strip: the step strip is laid beside the real path; working 1+4+1 = 6, waiting 4+2+3 = 9
  const SEGS = [['ยืนรอ', 4, 0], ['รับ', 1, 1], ['รอคิวครัว', 2, 0], ['ทำ', 4, 1], ['รอส่ง', 3, 0], ['ส่ง', 1, 1]];                      // [name, minutes, working?]
  const GREEN = ['#BFE5CC', '#2B7A4B'], ORANGE = ['#FFD9A0', '#C7791A'];
  const stripSVG = (W, H) => {
    const V = H > W, u = V ? 58 : 104, x0 = V ? 60 : (W - 15 * u) / 2, y1 = V ? 1190 : 836, h = V ? 70 : 60, y2 = V ? 1330 : 944, h2 = V ? 64 : 54, fs = V ? 34 : 38, fn = V ? 22 : 26;
    let o = '<svg class="ov" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:visible;pointer-events:none"><g class="stp-bg" opacity="0"><rect x="' + (x0 - 24) + '" y="' + (y1 - (V ? 96 : 84)) + '" width="' + (15 * u + 48) + '" height="' + (y2 + h2 - y1 + (V ? 120 : 104)) + '" rx="26" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6" opacity=".96"/></g>';
    let x = x0; SEGS.forEach((sg, i) => { const w = sg[1] * u - 6, col = sg[2] ? GREEN : ORANGE;
      o += '<g class="sg' + i + '" opacity="0"><rect x="' + x + '" y="' + y1 + '" width="' + w + '" height="' + h + '" rx="12" fill="' + col[0] + '" stroke="' + col[1] + '" stroke-width="6"/><text x="' + (x + w / 2) + '" y="' + (y1 + h * 0.66) + '" text-anchor="middle" font-size="' + fs + '" font-weight="700" fill="' + INK + '">' + sg[1] + '</text><text x="' + (x + w / 2) + '" y="' + (y1 + h + fn + 8) + '" text-anchor="middle" font-size="' + fn + '" font-weight="700" fill="#5A6270">' + sg[0] + '</text></g>';
      o += '<rect class="gh' + i + '" x="' + x + '" y="' + y1 + '" width="' + w + '" height="' + h + '" rx="12" fill="none" stroke="#B9AFA2" stroke-width="4" stroke-dasharray="10 8" opacity="0"/>'; x += sg[1] * u; });
    const w6 = 6 * u - 6, w9 = 9 * u - 6;
    o += '<g class="sum6" opacity="0"><rect x="' + x0 + '" y="' + y2 + '" width="' + w6 + '" height="' + h2 + '" rx="12" fill="' + GREEN[0] + '" stroke="' + GREEN[1] + '" stroke-width="6"/><text x="' + (x0 + w6 / 2) + '" y="' + (y2 + h2 * 0.68) + '" text-anchor="middle" font-size="' + fs + '" font-weight="700" fill="' + INK + '">ลงมือ 6</text></g>';
    o += '<g class="sum9" opacity="0"><rect x="' + (x0 + 6 * u) + '" y="' + y2 + '" width="' + w9 + '" height="' + h2 + '" rx="12" fill="' + ORANGE[0] + '" stroke="' + ORANGE[1] + '" stroke-width="6"/><text x="' + (x0 + 6 * u + w9 / 2) + '" y="' + (y2 + h2 * 0.68) + '" text-anchor="middle" font-size="' + fs + '" font-weight="700" fill="' + INK + '">รอ 9</text></g>';
    o += '<g class="tot" opacity="0"><path d="M' + x0 + ' ' + (y1 - 22) + ' v-16 H' + (x0 + 15 * u - 6) + ' v16" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/><rect x="' + (x0 + 7.5 * u - 100) + '" y="' + (y1 - 72) + '" width="190" height="50" rx="14" fill="' + INK + '"/><text x="' + (x0 + 7.5 * u - 5) + '" y="' + (y1 - 36) + '" text-anchor="middle" font-size="' + (V ? 32 : 36) + '" font-weight="700" fill="#fff">รวม 15 นาที</text></g>';
    const cx = x0 + (4 + 1 + 2 + 2) * u + 50; o += '<g class="ktag" opacity="0"><rect x="' + (cx - 60) + '" y="' + (y1 - (V ? 112 : 106)) + '" width="120" height="46" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="5"/><text x="' + cx + '" y="' + (y1 - (V ? 80 : 74)) + '" text-anchor="middle" font-size="' + (V ? 28 : 30) + '" font-weight="700" fill="' + INK + '">ครัว 4</text></g>';
    const bub = (c, bx) => '<g class="' + c + '" opacity="0"><path d="M' + (bx - 40) + ' ' + (y1 - 26) + ' h80 a14 14 0 0 1 14 14 v30 a14 14 0 0 1 -14 14 h-34 l-14 16 v-16 h-18 a14 14 0 0 1 -14 -14 v-30 a14 14 0 0 1 14 -14z" fill="#fff" stroke="' + INK + '" stroke-width="5" transform="translate(0 -62)"/><circle cx="' + (bx - 18) + '" cy="' + (y1 - 62) + '" r="5" fill="' + INK + '"/><circle cx="' + bx + '" cy="' + (y1 - 62) + '" r="5" fill="' + INK + '"/><circle cx="' + (bx + 18) + '" cy="' + (y1 - 62) + '" r="5" fill="' + INK + '"/></g>';
    o += bub('bubq', x0 + 2 * u) + bub('bubp', x0 + (4 + 1 + 2 + 4 + 1.5) * u);
    return { svg: o + '</svg>', geo: { u, x0, y1, h, y2, h2 } };
  };
  CF.scenes.strip = {
    init(host, api) {
      const T = HEARD(api, 'strip'), W = api.W, H = api.H;
      this.C = { ord: T('รับออร์เดอร์'), cook: T('ทำอาหาร'), send: T('และส่ง'), six: T('ช่วงลงมือหกนาที', 'ลงมือหกนาที'), wait: T('ส่วนที่นอนรอรวมเก้า', 'นอนรอ'), notk: T('ไม่ใช่ครัว'), fif: T('สิบห้านาทีทั้งหมด', 'สิบห้านาที'), foll: T('การตามงาน'), who: T('ชวนใครมาคุย', 'ชวนใคร') };
      const body = stations() + '<g transform="translate(1140 270)">' + clockSVG('clk') + '</g>' + person('wt') + person('ck') + person('ow') + person('ca') + person('cb') + person('cu') + person('hs') + plateSVG('pl') + clipboard('cbd') + penSVG('pn') + tag('qm', '…', '#fff', 40);
      const st = stripSVG(W, H);
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + st.svg); finish(host, this); this.P = mkPeople(host, ['wt', 'ck', 'ow', 'ca', 'cb', 'cu', 'hs']); this.geo = st.geo;
      this.E = {}; ['pl', 'cbd', 'pn'].forEach((k) => { this.E[k] = q(host, '.' + k); }); this.host = host;
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, E = this.E, host = this.host, { ow, hs, ck, wt, cu, ca, cb } = P;
      setClock(host, 'clk', 15);
      camSet(this, t, [[0, 1080, 660, 0.92], [C.who - 0.6, 1080, 660, 0.92], [C.who + 0.6, 1330, 640, 1.05]], [[0, 1180, 860, 1.0], [C.who - 0.6, 1180, 860, 1.0], [C.who + 0.6, 1430, 860, 1.15]]);
      q(host, '.qm').style.opacity = 0; q(host, '.stv-ring').style.opacity = 0; const sb = q(host, '.bkb'); if (sb) sb.style.opacity = 0;
      // the shop after the order: customer at the table with the plate, waiter at the pass, chef at the stove, owner at the desk, the first two customers waiting
      const meet = seg(t, C.who - 0.3, C.who + 0.9);
      stand(ow, DESK, FLOOR, -1, t, 0); idle(ow, t, 0); gaze(ow, 1100, 1000); ow.face('flat', 0, 0);
      ca.show(0); cb.show(0);
      const cmx = lerp(1330, 1500, ez(meet)); step(ck, cmx, FLOOR, 1, meet > 0 && meet < 1, t); if (meet <= 0 || meet >= 1) { hand(ck, 1, STOVEX - 30 + Math.sin(t * 8) * 6, 598, 1); ck.rest(0, 0); } else { ck.rest(0, 0); ck.rest(1, 0); } ck.face('flat', 0, 0); gaze(ck, meet > 0 ? 1580 : STOVEX, 600);
      const wmx = lerp(1700, 1590, ez(meet)); step(wt, wmx, FLOOR, -1, meet > 0 && meet < 1, t); wt.rest(0, 0); wt.rest(1, 0); wt.face('flat', 0, 0); gaze(wt, 1500, 560);
      stand(cu, 1930, FRONT, 1, t, 4); idle(cu, t, 4); cu.rest(0, 0); gaze(cu, TABLEX, 720); cu.face('smile', 0, 0);
      E.pl.setAttribute('transform', at(TABLEX, 736)); E.pl.style.opacity = 1; q(host, '.pl-st').style.opacity = 0.2;
      // the lead steps in front of the shop and points at the strip, then looks along it
      const hwalk = seg(t, 0, 1.6), hx = lerp(2190, 900, ez(hwalk)), hy = FRONT + (PASSL - FRONT) * ez(seg(t, 0.2, 0.8)); step(hs, hx, hy, hwalk < 1 ? -1 : -1, hwalk > 0 && hwalk < 1, t);
      const point = t > C.ord - 0.1; const swing = [C.ord, C.cook, C.send, C.wait, C.notk, C.who].filter((a) => t > a - 0.1).length;
      const tgt = [hs.st.x - 70 * hs.st.s, hs.st.y - 60 * hs.st.s]; if (hwalk >= 1) hand(hs, 1, tgt[0] - 40 + Math.sin(t * 3) * 6, tgt[1] + 40, 1); else hs.rest(1, 0);
      const lb = hand(hs, 0, hs.st.x + 56 * hs.st.s, hs.st.y - 120 * hs.st.s, 1); put(E.cbd, lb[0] + 18, lb[1] - 8, hs.st.s, -8, 99, 0); E.cbd.style.opacity = 1; E.pn.style.opacity = 0;
      hs.look(-0.6, 0.8); hs.face('flat', 0, 0); void point; void swing;
      // ---- the strip (screen space): outlines first, green parts at "take the order / cook / deliver", then the sums, the total, the kitchen's own 4, and the two long waits
      const G = this.geo, g = (c) => q(host, '.' + c), pop = (el, a, b) => { const k = seg(t, a, b); el.style.opacity = k.toFixed(2); el.setAttribute('transform', 'translate(0 ' + ((1 - k) * 14).toFixed(1) + ')'); return k; };
      q(host, '.stp-bg').setAttribute('opacity', seg(t, 0.1, 0.5).toFixed(2));
      SEGS.forEach((sg, i) => { g('gh' + i).setAttribute('opacity', (seg(t, 0.2 + i * 0.05, 0.5 + i * 0.05) * (1 - (t > [C.wait, C.cook, C.wait, C.cook + 0.01, C.wait, C.send][i] + 0.1 ? 1 : 0))).toFixed(2)); });
      const sgT = [C.wait + 0.0, C.ord, C.wait + 0.45, C.cook, C.wait + 0.9, C.send];
      SEGS.forEach((sg, i) => pop(g('sg' + i), sgT[i] - 0.15, sgT[i] + 0.25));
      pop(g('sum6'), C.six - 0.2, C.six + 0.3); pop(g('sum9'), C.wait + 0.4, C.wait + 0.9); pop(g('tot'), C.fif - 0.5, C.fif);
      pop(g('ktag'), C.notk - 0.1, C.notk + 0.35); g('ktag').style.opacity = (+g('ktag').style.opacity * (1 - seg(t, C.foll, C.foll + 0.3))).toFixed(2);
      const pulse = 1 + 0.06 * Math.sin(t * 9); const lit = t > C.who - 0.1 ? 1 : 0;
      [0, 4].forEach((i) => { const e = g('sg' + i); if (lit) e.setAttribute('transform', 'translate(' + ((G.x0 + [0, 4 + 1 + 2 + 4][i === 0 ? 0 : 1] * G.u) * (1 - pulse)).toFixed(1) + ' ' + (G.y1 * (1 - pulse) - 0).toFixed(1) + ') scale(' + pulse.toFixed(3) + ')'); });
      pop(g('bubq'), C.who - 0.1, C.who + 0.3); pop(g('bubp'), C.who + 0.2, C.who + 0.6);
    },
  };

  // =========================================================================================== 5 map: one line with the working and the waiting side by side; two more meals pinned under it
  const ROWS = [[['คิว', 4, 0], ['รับ', 1, 1], ['รอครัว', 2, 0], ['ทำ', 4, 1], ['รอส่ง', 3, 0], ['ส่ง', 1, 1]], [[null, 3, 0], [null, 1, 1], [null, 2, 0], [null, 3, 1], [null, 5, 0], [null, 1, 1]], [[null, 5, 0], [null, 1, 1], [null, 3, 0], [null, 3, 1], [null, 2, 0], [null, 1, 1]]];
  const boardSVG = (c) => {
    const U = 34, bw = 640, bh = 380; let o = '<g class="' + c + '"><rect x="-300" y="150" width="14" height="190" fill="#8E6A44"/><rect x="286" y="150" width="14" height="190" fill="#8E6A44"/><rect x="' + (-bw / 2) + '" y="' + (-bh / 2) + '" width="' + bw + '" height="' + bh + '" rx="16" fill="#FFFDF6" stroke="' + INK + '" stroke-width="7"/>' +
      '<rect x="' + (-bw / 2) + '" y="' + (-bh / 2) + '" width="' + bw + '" height="64" rx="16" fill="' + INK + '"/><rect x="' + (-bw / 2) + '" y="' + (-bh / 2 + 40) + '" width="' + bw + '" height="24" fill="' + INK + '"/>' +
      '<text x="' + (-bw / 2 + 24) + '" y="' + (-bh / 2 + 44) + '" font-size="34" font-weight="700" fill="#fff">แผนที่สายธารคุณค่า</text><text x="' + (bw / 2 - 20) + '" y="' + (-bh / 2 + 42) + '" text-anchor="end" font-size="22" font-weight="600" fill="#FFE9A8">Value Stream Mapping</text>';
    ROWS.forEach((row, r) => { const y = -bh / 2 + 92 + r * 96; let x = -bw / 2 + 62; o += '<g class="' + c + '-r' + r + '" opacity="' + (r === 0 ? 0 : 0) + '"><text x="' + (-bw / 2 + 16) + '" y="' + (y + 42) + '" font-size="22" font-weight="700" fill="#5A6270">มื้อ ' + (r + 1) + '</text>';
      row.forEach((sg, i) => { const w = sg[1] * U - 4, col = sg[2] ? GREEN : ORANGE; o += '<g class="' + c + '-b' + r + i + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="60" rx="8" fill="' + col[0] + '" stroke="' + col[1] + '" stroke-width="5"/>' + (r === 0 ? '<text x="' + (x + w / 2) + '" y="' + (y + 28) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + sg[1] + '</text><text x="' + (x + w / 2) + '" y="' + (y + 52) + '" text-anchor="middle" font-size="17" font-weight="700" fill="#5A6270">' + sg[0] + '</text>' : '') + '</g>'; x += sg[1] * U; });
      o += '</g>'; });
    // the booking pick-ups that collide: two small boxes in the same time column across the lower two rows
    o += '<g class="' + c + '-cl" opacity="0"><rect x="-120" y="-' + (bh / 2 - 180) + '" width="130" height="190" rx="14" fill="rgba(229,64,47,.12)" stroke="#E5402F" stroke-width="5" stroke-dasharray="12 8"/><g transform="translate(-76 -' + (bh / 2 - 210) + ')"><rect x="-26" y="-18" width="52" height="38" rx="6" fill="#D9A86C" stroke="' + INK + '" stroke-width="4"/></g><g transform="translate(-44 -' + (bh / 2 - 200) + ')"><rect x="-26" y="-18" width="52" height="38" rx="6" fill="#E2B57A" stroke="' + INK + '" stroke-width="4"/></g></g>';
    return o + '</g>';
  };
  CF.scenes.map = {
    init(host, api) {
      const T = HEARD(api, 'map'), W = api.W, H = api.H;
      this.C = { this: T('นี่คือแผนที่'), name: T('สายธารคุณค่า'), foll: T('ตามงานชนิดหนึ่ง'), e2e: T('ตั้งแต่ต้นจนจบ'), tog: T('วางช่วงทำ'), more: T('ทีมเก็บเพิ่ม'), two: T('อีกสองมื้อ'), found: T('พบทั้ง'), pass: T('จุดส่งที่ค้าง'), clash: T('ช่วงคิวรับจอง'), hit: T('ชนกัน') };
      const body = stations() + '<g transform="translate(1100 400)">' + boardSVG('bd') + '</g>' + person('ck') + person('ow') + person('hs') + ticketSVG('sr1', { text: '' }) + ticketSVG('sr2', { text: '' }) + clipboard('cbd') + penSVG('pn');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); this.P = mkPeople(host, ['ck', 'ow', 'hs']); this.host = host;
      this.E = {}; ['sr1', 'sr2', 'cbd', 'pn'].forEach((k) => { this.E[k] = q(host, '.' + k); });
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, E = this.E, host = this.host, { ow, hs, ck } = P; const sb = q(host, '.bkb'); if (sb) sb.style.opacity = 0; q(host, '.stv-ring').style.opacity = 0;
      camSet(this, t, [[0, 1100, 520, 1.12], [C.more - 0.4, 1100, 520, 1.12], [C.more + 0.6, 1100, 520, 1.12]], [[0, 1090, 560, 1.1], [C.more + 0.6, 1090, 560, 1.1]]);
      const bd = q(host, '.bd'); const r = (i) => q(host, '.bd-r' + i);
      // owner (left) and the chef (right) read the board; the lead stands at its left edge with two more tickets
      stand(ow, 640, FLOOR, 1, t, 0); idle(ow, t, 0); gaze(ow, t < C.more ? 1000 : 1100, 480); ow.face(t > C.hit ? 'worry' : 'smile', t > C.hit ? 1 : 0, 0);
      stand(ck, 1480, FLOOR, -1, t, 3); const cp = t > C.foll && t < C.e2e + 1.0; if (cp) hand(ck, 1, 1240 - 30 * Math.sin(t * 2), 470, 1); else ck.rest(1, 0); ck.rest(0, 0); gaze(ck, 1200, 480); ck.face('flat', 0, 0);
      stand(hs, 745, FLOOR, 1, t, 1);
      const lb = hand(hs, 0, hs.st.x + 40, hs.st.y - 120, 1); put(E.cbd, lb[0] + 14, lb[1] - 8, 1, -8, 99, 0); E.cbd.style.opacity = 1;
      const pin1 = seg(t, C.more, C.more + 0.9), pin2 = seg(t, C.two, C.two + 0.9);
      let lh;
      if (t < C.more - 0.1) { hs.rest(1, 0); lh = null; E.sr1.style.opacity = 0; E.sr2.style.opacity = 0; }
      else if (t < C.two) { lh = hand(hs, 1, lerp(hs.st.x + 40, 800, ez(pin1)), lerp(hs.st.y - 190, 570 - 28, ez(pin1)), 1); put(E.sr1, lh[0] + 4, lh[1] - 10, 1.0, 8, 99, 0); E.sr1.style.opacity = pin1 < 1 ? 1 : 0; }
      else { lh = hand(hs, 1, lerp(hs.st.x + 40, 800, ez(pin2)), lerp(hs.st.y - 190, 640 - 28, ez(pin2)), 1); put(E.sr2, lh[0] + 4, lh[1] - 10, 1.0, 8, 99, 0); E.sr2.style.opacity = pin2 < 1 ? 1 : 0; E.sr1.style.opacity = 0; }
      hs.look(0.9, 0.2); hs.face('flat', 0, 0); E.pn.style.opacity = 0;
      // the board: first row at the name, the two other meals pinned at "two more meals", highlights at "stuck at the pass" and "booking pick-ups collide"
      const pulse = (k) => 1 + 0.07 * Math.sin(t * 10) * k;
      r(0).setAttribute('opacity', seg(t, C.name - 0.2, C.name + 0.4).toFixed(2));
      r(1).setAttribute('opacity', seg(t, C.more + 0.5, C.more + 0.9).toFixed(2)); r(2).setAttribute('opacity', seg(t, C.two + 0.5, C.two + 0.9).toFixed(2));
      const hp = (r_, i, k) => { const e = q(host, '.bd-b' + r_ + i); const s0 = 1 + 0.08 * k * (0.5 + 0.5 * Math.sin(t * 10)); e.setAttribute('transform', 'translate(0 0)'); e.style.filter = k > 0 ? 'drop-shadow(0 0 8px #E5402F)' : ''; e.style.opacity = 1; void s0; };
      const kp = t > C.pass - 0.1 && t < C.clash - 0.2 ? 1 : 0; [0, 1, 2].forEach((rr) => hp(rr, 4, kp));
      q(host, '.bd-cl').setAttribute('opacity', seg(t, C.clash - 0.1, C.clash + 0.4).toFixed(2)); void bd; void V;
    },
  };

  // =========================================================================================== 6 close: two ways forward (move the ready ticket / change the pick-up rounds), only one for tomorrow, the other would wait five meals
  const cardA = (c) => '<g class="' + c + '"><rect x="-70" y="-90" width="140" height="180" rx="14" fill="#fff" stroke="' + INK + '" stroke-width="6"/><rect x="-46" y="-62" width="92" height="12" rx="5" fill="#8E99A8"/><rect x="-18" y="26" width="64" height="12" rx="5" fill="#B98B5E"/><rect x="-46" y="-34" width="26" height="36" rx="5" fill="#FFF4E3" stroke="#E5402F" stroke-width="4"/><path d="M-26 8 Q-6 34 18 28" fill="none" stroke="' + INK + '" stroke-width="5" stroke-dasharray="8 6"/><path d="M18 28 l-12 -8 M18 28 l-6 12" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><text y="74" text-anchor="middle" font-size="19" font-weight="700" fill="' + INK + '">ย้ายจุดวางบัตร</text></g>';
  const cardB = (c) => '<g class="' + c + '"><rect x="-70" y="-90" width="140" height="180" rx="14" fill="#fff" stroke="' + INK + '" stroke-width="6"/><circle cx="-26" cy="-40" r="22" fill="#fff" stroke="' + INK + '" stroke-width="5"/><path d="M-26 -40 V-54 M-26 -40 L-16 -34" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="-40" r="22" fill="#fff" stroke="' + INK + '" stroke-width="5"/><path d="M30 -40 V-54 M30 -40 L40 -34" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><path d="M-26 8 H30 m-10 -10 l10 10 l-10 10" fill="none" stroke="#E5402F" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><text y="74" text-anchor="middle" font-size="19" font-weight="700" fill="' + INK + '">ปรับรอบรับ</text></g>';
  const miniCal = (c) => { let o = '<g class="' + c + '"><rect x="-150" y="-62" width="300" height="124" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><rect x="-150" y="-62" width="300" height="30" rx="14" fill="#E5402F"/><rect x="-150" y="-46" width="300" height="14" fill="#E5402F"/>'; for (let i = 0; i < 5; i++) o += '<g class="' + c + '-m' + i + '"><rect x="' + (-134 + i * 55) + '" y="-18" width="46" height="62" rx="8" fill="#fff" stroke="#B9AFA2" stroke-width="4"/><text x="' + (-111 + i * 55) + '" y="28" text-anchor="middle" font-size="26" font-weight="700" fill="#5A6270">' + (i + 1) + '</text></g>'; return o + '</g>'; };
  CF.scenes.close = {
    init(host, api) {
      const T = HEARD(api, 'close'), W = api.W, H = api.H;
      this.C = { move: T('จะย้ายจุดวางบัตร', 'ย้ายจุดวางบัตร'), adj: T('หรือปรับรอบรับ', 'ปรับรอบรับ'), one: T('พรุ่งนี้ลองได้อย่างเดียว', 'ลองได้อย่างเดียว'), other: T('ถ้าอีกเรื่อง'), five: T('ห้ามื้อ'), cost: T('ลูกค้าเสียเวลา'), next: T('ตอนหน้า'), cod: T('ต้นทุนของการเลื่อนงาน'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      const body = stations() + '<g transform="translate(1180 420)">' + miniCal('mcal') + '</g>' + person('ow') + person('hs') + person('ca') + person('cb') + person('cu') +
        cardA('cda') + cardB('cdb') + '<g class="one"><circle r="30" fill="#FFC21A" stroke="' + INK + '" stroke-width="6"/><text y="14" text-anchor="middle" font-size="40" font-weight="700" fill="' + INK + '">1</text></g>' + '<g class="qq"><text text-anchor="middle" font-size="110" font-weight="700" fill="#E5402F">?</text></g>' + ticketSVG('hold') +
        '<g class="slotb"><rect x="-22" y="-26" width="44" height="52" rx="8" fill="#fff" stroke="#E5402F" stroke-width="5"/><path d="M-10 -4 H10 m-6 -6 l6 6 l-6 6" fill="none" stroke="#E5402F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + '<div class="endc" data-lint="skip" style="position:absolute;inset:0;background:rgba(243,238,228,.95);opacity:0"></div>' + KIT.nextCard(H > W, 'cl-next', 'Cost of Delay', 'ต้นทุนของการเลื่อนงาน') + KIT.siteBlock(H > W, 'Lean · Toyota Production System · Rother &amp; Shook'));
      finish(host, this); this.P = mkPeople(host, ['ow', 'hs', 'ca', 'cb', 'cu']); this.host = host;
      this.E = {}; ['cda', 'cdb', 'one', 'qq', 'hold', 'slotb', 'endc'].forEach((k) => { this.E[k] = q(host, '.' + k); });
    },
    render(t) {
      const C = this.C, V = this.V, P = this.P, E = this.E, host = this.host, { ow, hs, ca, cb, cu } = P; const sb = q(host, '.bkb'); if (sb) sb.style.opacity = 0; q(host, '.stv-ring').style.opacity = 0;
      camSet(this, t, [[0, 1190, 520, 1.1], [C.cost - 0.4, 1190, 520, 1.1], [C.cost + 0.8, 1330, 520, 1.0]], [[0, 1150, 627, 1.5], [C.cost - 0.4, 1150, 627, 1.5], [C.cost + 0.8, 1380, 627, 1.35]]);
      // the pass already shows a ticket holder (the lead's draft): a ticket stands up where the waiter can see it
      put(E.hold, PASSX - 70, 668, 1.0, 0, 99, 0); E.hold.style.opacity = t > C.move + 0.4 ? 1 : 0;
      // lead (left) holds the two draft cards, owner (right) holds up one finger and points at the first
      stand(hs, 1000, FLOOR, 1, t, 1); stand(ow, 1270, FLOOR, -1, t, 0);
      const ha = hand(hs, 0, hs.st.x + 62, hs.st.y - 200, 1), hb = hand(hs, 1, hs.st.x + 118, hs.st.y - 196, 1);
      const bs = (c, k) => 1 + 0.12 * k * (0.5 + 0.5 * Math.sin(t * 9));
      const aK = t > C.move && t < C.move + 1.1 ? 1 : 0, bK = t > C.adj && t < C.adj + 1.1 ? 1 : 0;
      put(E.cda, ha[0] + 8, ha[1] - 26, 0.62 * bs('a', aK), -6, t, 0.1); put(E.cdb, hb[0] + 8, hb[1] - 26, 0.62 * bs('b', bK), 6, t, 0.2);
      // card B goes to the fifth meal on the calendar when "the other one would wait"
      const toCal = seg(t, C.other, C.other + 0.9);
      if (toCal > 0) { const tg = hand(hs, 1, lerp(hs.st.x + 118, 1300, ez(toCal)), lerp(hs.st.y - 196, 500, ez(toCal)), 1); E.cdb.style.opacity = 1 - seg(t, C.other + 0.8, C.other + 1.0); put(E.cdb, tg[0], tg[1] - 20, lerp(0.62, 0.3, ez(toCal)), 6, 99, 0); E.cdb.style.opacity = (1 - seg(t, C.other + 0.8, C.other + 1.0)).toFixed(2); put(E.slotb, 1180 + 2 * 110 + 0, 436, 1, 0, t, C.other + 0.8); } else { hs.rest(1, 0); E.slotb.style.opacity = 0; }
      if (toCal <= 0) hand(hs, 1, hs.st.x + 118, hs.st.y - 196, 1);
      hs.look(0.8, 0.1); hs.face('flat', 0, 0);
      const up = seg(t, C.one - 0.2, C.one + 0.4); if (up > 0 && t < C.other) { const fh = hand(ow, 1, ow.st.x - 50, ow.st.y - 330 * up - 40, 1); put(E.one, fh[0], fh[1] - 40, 1, 0, t, C.one); E.one.style.opacity = (1 - seg(t, C.other - 0.2, C.other)).toFixed(2); } else { ow.rest(1, 0); E.one.style.opacity = 0; }
      ow.rest(0, 0); gaze(ow, t < C.one ? 1000 : (t < C.cost ? 1180 : 1500), 560); ow.face(t > C.cost ? 'worry' : 'flat', t > C.cost ? 1 : 0, 0);
      // calendar: the five meals light up in turn at "five meals"
      for (let i = 0; i < 5; i++) { const e = q(host, '.mcal-m' + i); const on = t > C.five + i * 0.22 && t < C.cost + 0.4; e.firstChild.setAttribute('fill', on ? '#FFE680' : '#fff'); }
      // three customers wait on the right while the owner asks what it costs them
      const cp = seg(t, C.cost - 0.4, C.cost + 0.4); const xs = [1450, 1570, 1690];
      [ca, cb, cu].forEach((p, i) => { p.show(cp); stand(p, xs[i], FRONT, -1, t, i + 2); idle(p, t, i + 2); p.look(-0.8, 0); p.face(t > C.cost ? 'worry' : 'flat', 1, 0); });
      put(E.qq, 1570, 330, 1, 0, t, C.cost + 0.2); E.qq.style.opacity = (+E.qq.style.opacity * (1 - seg(t, C.next - 0.6, C.next - 0.2))).toFixed(2);
      // end card: the world falls back, the next episode and the site name arrive with the spoken words
      const ec = seg(t, C.next - 0.5, C.next - 0.1); E.endc.style.opacity = ec.toFixed(2);
      KIT.endRender(host, t, V, C.next - 0.1, C.nm - 0.6, C.nm);
    },
  };

  // the cover page (cover.html) draws from the same parts
  window.VSM = { stations, person, mkPeople, hand, gaze, idle, step, stand, plateSVG, ticketSVG, boxSVG, clockSVG, setClock, svgOpen, FLOOR, FRONT, PASSL, PASSX, TABLEX, BOXX, FS };
  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
