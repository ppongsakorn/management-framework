/* Pre-mortem, episode 17 (90-second remake, second look): the EP27-v2 character rig (rig27.js: faces, eyes, hair, arms and hands that reach) in the
   shop (shop27.js: kitchen with a pass, front counter, stock corner, door, tables). Narration is the recorded one (voice/ shared with the v1 case).
   Every beat is something people DO:
   1 owner's finger hovers over "open booking" (booking full); in a dashed "imagined, six months on" frame the chef scrapes leftover food into a
     bin and the lead flips a red profit notebook; the team walks in and the owner turns away from his phone to them.
   2 all four write alone on their own pads (the owner too, at the counter); a grey imagined owner stands up and the others stop writing and look at him.
   3 three imagined failures, one per person: the lead sets boxes on the pickup shelf and waits in the rain; pickup guests arrive with slips together
     while the guest in the shop waits and the chef juggles pans; the buyer sets a higher bill next to the unchanged menu price.
   4 each person takes a risk card and sticks it on the wall board, then their own name tag beside it; the lead phones to confirm pickup time and moves
     booking slips into a "collected" tray (fewer) and lifts the "sold out" sign off the leftover plates.
   5 the chef slides pickup-round cards on a rail while the waiting gauge climbs and puts a stop sign on the next round; the buyer presses the calculator,
     the profit gauge drops under the line, the owner comes over and the buyer holds the price announcement back.
   6 the three stand behind the owner with their name tags; the owner presses open; a day-one board with blanks (plates collected, queue to food)
     and a guest at the table with a clock; then the site name.
   Imagined things sit in a dashed frame tagged "สมมติ". No numbers beyond the story's own (none). Cues are spoken words. */
(() => {
  const CF = window.CF, K = CF.K, { seg } = K, R = window.RIG, S = window.SHOP, INK = '#1D2430', at = R.at, kf = R.kf, put = CF.put, FLOOR = S.FLOOR;
  const HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : 0.5; };
  };
  const q = (h, c) => h.querySelector(c), lerp = (a, b, u) => a + (b - a) * u, eio = K.eio, sg = (t, a, b) => eio(seg(t, a, b));
  const atp = (x, y) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
  const bob = (t, k) => Math.sin(t * 2.1 + (k || 0)) * 2.5;
  const camSet = (self, t, desk, mob) => { const c = kf(t, self.V ? mob : desk); R.camSet(self.svg, self.V, self.W, self.H, c[0], c[1], c[2]); };
  const svgOpen = (self, W, H, body) => { self.W = W; self.H = H; self.V = H > W; return '<svg class="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:hidden">' + body + '</svg>'; };
  const op = (el, v) => { el.style.opacity = Math.max(0, Math.min(1, v)).toFixed(2); };
  const G = (cls, inner) => '<g class="' + cls + '">' + inner + '</g>';
  const P = (p, i, wx, wy, bend) => { const l = p.toL(wx, wy); return p.reach(i, l[0], l[1], bend === undefined ? 1 : bend); };      // arm i to a world point
  const PM = (p, i, a, b, u, bend) => P(p, i, lerp(a[0], b[0], u), lerp(a[1], b[1], u), bend);                                       // …between two world points
  const rest = (p, sw) => { p.rest(0, sw); p.rest(1, -sw); };
  const walkTo = (p, k, x0, x1, t, t0, t1, y, face) => { const u = sg(t, t0, t1), mv = t > t0 && t < t1, x = lerp(x0, x1, u); p.place(x, y === undefined ? FLOOR : y, { flip: face || (x1 >= x0 ? 1 : -1), bob: mv ? -Math.abs(Math.sin(t * 11)) * 7 : bob(t, k) }); if (mv) p.walk(t * 11, 26); else p.walk(0, 0); return x; };
  // SAMPLE (character-reference audit): three pickup customers get their own new codes instead of reusing the receiver / organizer faces.
  // Proposed additions, not replacements of any principal: customer_a, customer_b, customer_c (colours are not used by any of the 8 principal codes).
  S.cast.customer_a = { shirt: '#D8574A', hat: 'cap', hatColor: '#3A4258', hair: 'short', hairColor: '#2A2A33', skin: '#F3CFAE' };
  S.cast.customer_b = { shirt: '#E6B93D', hair: 'long', hairColor: '#7A4A2A', skin: '#D9A073' };
  S.cast.customer_c = { shirt: '#E88FB0', hair: 'short', hairColor: '#8A6A4A', skin: '#E9B98F' };
  const cast = S.cast, PERSON = (k, c) => R.personSVG(k, c);
  const SHOP = { x0: -700, x1: 3300, windows: [330, 1900, 2750], plants: [-120] };
  const kitchenL = { hatch: [1000, 1420], hood: 1210 }, stockL = { stock: [2350, 2680] };
  const backdrop = (extra) => S.back(Object.assign({}, SHOP, kitchenL, stockL, { door: -330, menu: 760 }, extra || {}));
  const frontL = () => S.front({ counters: [[20, 650]], hatch: kitchenL.hatch, plants: [-120] });
  const ticketRow = (cls, n) => { let h = ''; for (let i = 0; i < n; i++) h += R.ticket(cls + i, 104, 74, 'จอง', 'ใบจอง'); return h; };
  const padPair = (p, pad, pen, t, k, take) => { const lift = 1 - take, wr = take >= 1 ? 1 : 0, a = p.reach(0, 66, -172 + 120 * lift, 1), b = p.reach(1, 92 + wr * 7 * Math.sin(t * 9 + k), -198 + wr * 3 * Math.cos(t * 7 + k) + 140 * lift, 1); p.look(0.35, 1); p.face('flat', 0, 6);
    const x = p.st.flip; pad.setAttribute('transform', at(a[0] + 5 * x, a[1] - 6) + ' rotate(' + (-8 * x) + ')'); pen.setAttribute('transform', at(b[0], b[1]) + ' rotate(' + (24 * x) + ')'); };
  const EC = '#endc';
  const siteBlock = (V) => '<p class="t red ec-h" style="font-size:' + (V ? 92 : 110) + 'px;line-height:1.05">Pre-mortem</p>' +
    '<p class="cl-name" style="position:absolute;left:0;top:0;font-weight:700;font-size:' + (V ? 80 : 76) + 'px;background:var(--ink);color:#fff;padding:10px 40px 22px;border-radius:22px;box-shadow:12px 12px 0 var(--main);white-space:nowrap;transform-origin:0 50%">เข็มทิศกรอบความคิด</p>' +
    '<p class="t mute cl-url" style="font-size:' + (V ? 32 : 30) + 'px">ppongsakorn.github.io/management-framework</p>' +
    '<p class="t mute cl-org" style="font-size:26px;font-weight:600">แนวคิดจาก: Risk Management · Gary Klein</p><p class="t mute cl-ai" style="font-size:24px;font-weight:600">คลิปนี้ทำด้วยเครื่องมือ AI</p>';
  const phoneH = (cls) => '<g class="' + cls + '"><rect x="-34" y="-62" width="68" height="124" rx="13" fill="' + INK + '"/><rect x="-27" y="-54" width="54" height="104" rx="7" fill="#E3F3EA"/><text y="-22" text-anchor="middle" font-size="15" font-weight="700" fill="#2B7A4B">จองเต็ม ✓</text><g class="' + cls + '-b"><rect x="-22" y="10" width="44" height="22" rx="6" fill="#2B7A4B"/><text y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">เปิดรับจอง</text></g></g>';

  // =========================================================================================== 1 open
  CF.scenes.open = {
    init(host, api) {
      const T = HEARD(api, 'open'), W = api.W, H = api.H;
      this.C = { full: T('ยอดจองเต็ม', 'จองเต็ม'), loss: T('ร้านขาดทุน', 'ขาดทุน'), what: T('เกิดอะไรขึ้น'), assume: T('สมมติ'), six: T('หกเดือน'), quit: T('เลิกรับจอง'), start: T('ก่อนเริ่มวันนี้', 'ก่อนเริ่ม'), listen: T('ลองฟัง'), doers: T('คนที่ต้องลงมือ', 'ลงมือ'), fail: T('แผนพังตรงไหน', 'พังตรงไหน') };
      const body = backdrop() + S.frame('fr', 1700, 150, 1060, 700, 'สมมติ · อีกหกเดือน') + PERSON('ow', cast.owner) + PERSON('ld', cast.lead) + PERSON('ch', cast.chef) + PERSON('by', cast.buyer) + PERSON('wt', cast.waiter) + frontL() +
        phoneH('ph') + '<g class="nb"><rect x="-38" y="-48" width="76" height="96" rx="8" fill="#E5402F" stroke="' + INK + '" stroke-width="5"/><path d="M-22 -20 H22 M-22 0 H22 M-22 20 H4" stroke="#fff" stroke-width="4" opacity=".7"/><path d="M-24 30 L-4 8 L10 22 L28 -10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>' +
        '<g class="bin"><path d="M-46 0 L-38 -86 H38 L46 0 Z" fill="#8E99A8" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/><rect x="-52" y="-100" width="104" height="16" rx="6" fill="#B9C2CC" stroke="' + INK + '" stroke-width="5"/></g>' +
        S.plate('pl0') + S.plate('pl1') + S.plate('pl2') + G('food', '<ellipse rx="52" ry="14" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path d="M-36 -4 Q0 -48 36 -4 Z" fill="#E2B57A" stroke="' + INK + '" stroke-width="3"/>') +
        S.card('lb', '💸', 'ขาดทุน', '#FFE0DA') + R.bubble('qq', 'เกิดอะไรขึ้น?', H > W ? 34 : 38, '#FFE680', 0);
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      Object.assign(this, { ow: new R.Person(host, 'ow'), ld: new R.Person(host, 'ld'), ch: new R.Person(host, 'ch'), by: new R.Person(host, 'by'), wt: new R.Person(host, 'wt') });
      ['fr', 'ph', 'nb', 'bin', 'pl0', 'pl1', 'pl2', 'food', 'lb', 'qq'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, ld = this.ld, ch = this.ch, by = this.by, wt = this.wt, fr = this.fr;
      camSet(this, t, [[0, 960, 540, 1.0], [C.assume - 0.4, 1000, 540, 1.0], [C.assume + 0.5, 1650, 540, 0.9], [C.quit + 1.5, 1850, 540, 0.9], [C.listen - 0.6, 1500, 540, 0.95], [C.listen + 0.7, 1050, 540, 1.0]],
        [[0, 780, 627, 1.5], [C.assume - 0.4, 780, 627, 1.5], [C.assume + 0.5, 1950, 627, 1.4], [C.quit + 1.5, 2080, 627, 1.4], [C.listen - 0.6, 1700, 627, 1.4], [C.listen + 0.7, 960, 627, 1.5]]);
      // owner at the counter end, phone in the left hand, right index hovering over the button; never presses
      ow.place(780, FLOOR, { flip: 1, bob: bob(t, 0) });
      const hov = 14 * (0.5 + 0.5 * Math.sin(t * 3)), turn = sg(t, C.listen - 0.2, C.listen + 0.6);
      const phA = ow.reach(0, 58, -210, 1); put(this.ph, phA[0] + 10, phA[1] - 40, 1.0, 12, 99, 0); op(this.ph, 1);
      const fin = ow.reach(1, 92, -260 - hov * (1 - turn) + 70 * turn, 1);
      ow.look(lerp(0.5, 1.3, turn), lerp(0.7, -0.1, turn)); ow.face(t > C.what - 0.2 ? 'worry' : 'smile', t > C.what - 0.2 ? 2 : 0, 0);
      const phW = ow.toW(58, -210);
      this.ph.setAttribute('transform', at(phW[0] + 4, phW[1] - 30) + ' rotate(10)'); q(this.host, '.ph-b').setAttribute('transform', 'scale(1)'); op(this.ph, 1);
      // imagined frame (dashed) with a bad day inside it
      const fa = sg(t, C.assume - 0.2, C.assume + 0.4) * (1 - sg(t, C.listen - 0.5, C.listen)); fr.style.opacity = fa.toFixed(2); fr.setAttribute('transform', at(1700, 150));
      const inF = fa > 0.01;
      // chef scrapes leftover food into the bin; plates wait on the pass; the lead flips a red notebook and shakes her head
      const sx = 2150, scrape = seg(t, C.six - 0.3, C.quit + 1.8);
      ch.place(sx, FLOOR, { flip: -1, bob: bob(t, 1) }); const fh = ch.toW(-70, -200);
      const cyc = (t * 0.9) % 1, binP = [sx - 230, FLOOR - 120], foodP = [lerp(sx - 130, binP[0], eio(Math.min(1, cyc * 1.6))), lerp(FLOOR - 270, binP[1] - 100, eio(Math.min(1, cyc * 1.6)))];
      const fp = scrape > 0 ? foodP : [sx - 130, FLOOR - 270];
      P(ch, 1, fp[0] + 10, fp[1] + 20, 1); P(ch, 0, fp[0] + 40, fp[1] + 30, 1); ch.look(-0.9, 0.3); ch.face('worry', 2, 3);
      put(this.food, fp[0], fp[1], 0.9, scrape > 0 ? -20 * Math.sin(cyc * 3.14) : 0, 99, 0); op(this.food, fa * (scrape > 0 ? 1 : seg(t, C.loss, C.loss + 0.3)));
      put(this.bin, binP[0] - 20, FLOOR, 1, 0, 99, 0); op(this.bin, fa);
      [0, 1, 2].forEach((i) => { put(this['pl' + i], 1960 + i * 110, FLOOR - 190 - (i % 2) * 6, 0.95, 0, 99, 0); op(this['pl' + i], fa * seg(t, C.six + 0.2 + i * 0.25, C.six + 0.4 + i * 0.25)); });
      ld.place(2480, FLOOR, { flip: -1, bob: bob(t, 2) }); const flip = Math.sin(t * 6) * 10; P(ld, 0, 2400, FLOOR - 360, 1); P(ld, 1, 2395 + flip, FLOOR - 330, 1); ld.look(0.6, 0.9); ld.face('worry', 2, Math.sin(t * 3) * 6);
      put(this.nb, 2395, FLOOR - 350, 1.0, -10 + flip * 0.6, 99, 0); op(this.nb, fa * seg(t, C.loss - 0.2, C.loss + 0.2));
      put(this.lb, 2330, FLOOR - 640, 1.0, -3, t, C.loss - 0.2); op(this.lb, +this.lb.style.opacity * fa);
      // buyer and waiter (the team that must do the work) wait at the right of the real shop, then walk to the owner
      const wk = sg(t, C.listen - 0.5, C.listen + 0.9), mv = t > C.listen - 0.5 && t < C.listen + 0.9;
      // when the frame leaves, ld/ch return to the real shop beside the owner: placement by scene time
      if (!inF) {
        const wl = sg(t, C.listen - 0.5, C.listen + 0.9), mv2 = t > C.listen - 0.5 && t < C.listen + 0.9;
        [[ld, 'ld', 1250, 1], [ch, 'ch', 1480, 2], [by, 'by', 1640, 3]].forEach(([p, k, x, i]) => { const fx = i === 1 ? 2480 : i === 2 ? 2150 : 2500, xx = lerp(fx, x, wl); p.place(xx, FLOOR, { flip: -1, bob: mv2 ? -Math.abs(Math.sin(t * 11 + i)) * 7 : bob(t, i) }); if (mv2) p.walk(t * 11 + i, 26); else p.walk(0, 0); rest(p, 0); p.look(-0.8, 0.1); p.face('smile', 0, 0); });
      } else { by.place(1500, FLOOR, { flip: -1, bob: bob(t, 3) }); rest(by, 0); by.look(-0.4, 0.2); by.face('flat', 0, 0); }
      wt.place(1560, FLOOR, { flip: -1, bob: bob(t, 4) }); rest(wt, 0); wt.look(-0.4, 0.2); wt.face('flat', 0, 0);
      put(this.qq, 760, 210, 1, 0, t, C.what - 0.2); op(this.qq, +this.qq.style.opacity * (1 - seg(t, C.assume, C.assume + 0.3)));
      // keep the pass plates visible only during the frame; frame-hidden people stay put outside
    },
  };

  // =========================================================================================== 2 silent
  CF.scenes.silent = {
    init(host, api) {
      const T = HEARD(api, 'silent'), W = api.W, H = api.H;
      this.C = { team: T('ทีมให้แต่ละคน', 'แต่ละคน'), quiet: T('เขียนเงียบ'), before: T('ก่อนคุย'), front: T('หน้าร้าน'), kit: T('ครัว'), buy: T('จัดซื้อ'), angle: T('คนละมุม'), ifo: T('ถ้าเจ้าของตอบก่อน', 'เจ้าของตอบก่อน'), hear: T('ได้ยินแต่คำตอบ', 'ได้ยินแต่'), want: T('อยากฟัง') };
      const pads = ['ow', 'ld', 'ch', 'by'].map((k) => S.pad('pad_' + k) + S.pencil('pen_' + k)).join('');
      const body = backdrop() + PERSON('ow', cast.owner) + PERSON('ld', cast.lead) + PERSON('ch', cast.chef) + PERSON('by', cast.buyer) + '<g class="gh" style="opacity:0">' + PERSON('gh', Object.assign({}, cast.owner, { shirt: '#9AA6B3' })) + '</g>' + frontL() + pads +
        [['ld', 'หน้าร้าน', '#BFD6F2'], ['ch', 'ครัว', '#F7C6BD'], ['by', 'จัดซื้อ', '#E3F3EA']].map(([k, n, c]) => R.bubble('sg_' + k, n, H > W ? 34 : 38, c, 0)).join('') +
        [0, 1, 2, 3].map((i) => S.sticky('sa' + i, ['#FFE680', '#BFE5CC', '#F7C6BD', '#BFD6F2'][i])).join('') + '<g class="bw"><rect x="-210" y="-110" width="420" height="220" rx="16" fill="#FFFDF6" stroke="' + INK + '" stroke-width="7"/><text y="-50" text-anchor="middle" font-size="28" font-weight="700" fill="#5A6270">เหตุที่แผนพัง</text><text y="30" text-anchor="middle" font-size="42" font-weight="700" fill="' + INK + '">ตามที่เจ้าของว่า</text></g>' + S.frame('fr', 0, 0, 760, 760, 'ถ้าเจ้าของตอบก่อน');
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      Object.assign(this, { ow: new R.Person(host, 'ow'), ld: new R.Person(host, 'ld'), ch: new R.Person(host, 'ch'), by: new R.Person(host, 'by'), gh: new R.Person(host, 'gh') });
      ['ow', 'ld', 'ch', 'by'].forEach((k) => { this['pad_' + k] = q(host, '.pad_' + k); this['pen_' + k] = q(host, '.pen_' + k); }); ['ld', 'ch', 'by'].forEach((k) => (this['sg_' + k] = q(host, '.sg_' + k)));
      this.sa = [0, 1, 2, 3].map((i) => q(host, '.sa' + i)); this.bw = q(host, '.bw'); this.fr = q(host, '.fr'); this.ghg = q(host, '.gh');
    },
    render(t) {
      const C = this.C, V = this.V, ppl = [['ow', this.ow, 880], ['ld', this.ld, 360], ['ch', this.ch, 1210], ['by', this.by, 2500]];
      // wide first, then a camera that visits the writers one after another and ends on the imagined owner
      camSet(this, t, [[0, 1050, 540, 0.88], [C.quiet + 0.5, 1050, 540, 0.88], [C.angle + 0.2, 1250, 540, 0.8], [C.ifo - 0.5, 1150, 540, 0.85], [C.ifo + 0.4, 1100, 540, 0.85], [C.want + 1.4, 1100, 540, 0.85]],
        [[0, 900, 627, 1.5], [C.quiet - 0.3, 900, 627, 1.5], [C.front, 480, 627, 1.5], [C.kit, 1210, 627, 1.5], [C.buy, 2330, 627, 1.5], [C.angle + 0.6, 2330, 627, 1.5], [C.ifo - 0.7, 1050, 627, 1.1], [C.want + 1.4, 1050, 627, 1.1]]);
      const wr = (k) => ({ ow: 0, ld: 1, ch: 1, by: 1 }[k]);
      ppl.forEach(([k, p, x], i) => {
        const gx = k === 'ow' ? x : x, turn = sg(t, C.ifo - 0.2, C.ifo + 0.6);
        p.place(gx, FLOOR, { flip: k === 'ow' ? 1 : 1, bob: bob(t, i) });
        const take = sg(t, 0.3 + i * 0.15, 1.1 + i * 0.15);                                  // pick the pad up (all of them, owner too), then write
        const pad = this['pad_' + k], pen = this['pen_' + k]; padPair(p, pad, pen, t, i, take);
        // when the imagined owner speaks they stop writing, look up and left to him
        if (t > C.ifo + 0.2) { const lk = sg(t, C.ifo + 0.2, C.ifo + 0.8); p.look(lerp(0.35, k === 'ow' ? 0.9 : -0.9, lk), lerp(1, -0.2, lk)); p.face(k === 'ow' ? 'flat' : 'flat', 1, lerp(6, -4, lk)); }
      });
      // owner keeps his pen going (he really does stay out of it)
      // sticky notes pile up next to each writer
      this.sa.forEach((e, i) => { const x = ppl[i][2], col = i; put(e, x + 150 + (i % 2) * 8, FLOOR - 430 - (i % 2) * 10, 0.95, (i - 1.5) * 6, t, C.before + 0.2 + i * 0.5); if (t > C.ifo + 0.8 && i > 0) e.style.filter = 'grayscale(.9)'; });
      [['ld', C.front], ['ch', C.kit], ['by', C.buy]].forEach(([k, tt], i) => { const x = [360, 1210, 2500][i]; put(this['sg_' + k], x + 10, FLOOR - 520, 1, 0, t, tt - 0.3); op(this['sg_' + k], +this['sg_' + k].style.opacity * (1 - seg(t, C.ifo - 0.5, C.ifo - 0.2))); });
      // imagined owner (grey, in a dashed frame) steps to the middle with a big answer card
      const ga = sg(t, C.ifo - 0.3, C.ifo + 0.4), gx = lerp(780, 1080, sg(t, C.ifo - 0.2, C.ifo + 0.9));
      this.ghg.style.opacity = (0.6 * ga).toFixed(2); this.gh.place(gx, FLOOR, { flip: 1, bob: bob(t, 6) }); P(this.gh, 1, gx + 90, FLOOR - 560, 1); rest(this.gh, 0); this.gh.look(0.3, -0.1); this.gh.face('smile', 0, 0);
      this.fr.style.opacity = ga.toFixed(2); this.fr.setAttribute('transform', at(700, 130));
      put(this.bw, 1080, FLOOR - 620, 1, -1.5, t, C.hear - 0.3); op(this.bw, +this.bw.style.opacity * ga);
    },
  };

  // =========================================================================================== 3 risks
  CF.scenes.risks = {
    init(host, api) {
      const T = HEARD(api, 'risks'), W = api.W, H = api.H;
      this.C = { f: T('หน้าร้านกลัว', 'หน้าร้าน'), rain: T('ฝนตก'), nocome: T('ไม่มารับ'), k: T('ครัวกลัว', 'ครัว'), same: T('มาพร้อมกัน'), wait: T('ลูกค้าในร้านรอ', 'ในร้านรอ'), b: T('จัดซื้อกลัว', 'จัดซื้อ'), up: T('ของแพงขึ้น'), old: T('ราคาเดิม'), all: T('ทั้งหมดคือความเสี่ยง', 'ความเสี่ยง'), prep: T('ต้องเตรียมรับมือ', 'เตรียมรับมือ') };
      const box3 = [0, 1, 2].map((i) => G('bx' + i, R.box(104, 72, i % 2 ? '#E2B57A' : '#D9A86C'))).join('');
      const slips = [0, 1, 2].map((i) => R.ticket('sl' + i, 92, 66, 'จอง', 'ใบจอง')).join('');
      const body = backdrop({ plants: [-120] }) + S.frame('f0', -500, 90, 1000, 760, 'สมมติ · หน้าร้าน') + S.frame('f1', 840, 90, 1100, 760, 'สมมติ · ครัว') + S.frame('f2', 2060, 90, 800, 760, 'สมมติ · จัดซื้อ') +
        PERSON('ld', cast.lead) + PERSON('g1', cast.customer_a) + PERSON('g2', cast.customer_b) + PERSON('ch', cast.chef) + PERSON('sg', cast.customer_c) + PERSON('by', cast.buyer) + frontL() +
        '<g class="shelf"><rect x="-120" y="-24" width="240" height="24" rx="6" fill="#D9AC7A" stroke="' + INK + '" stroke-width="6"/><rect x="-100" y="0" width="14" height="150" fill="' + INK + '"/><rect x="86" y="0" width="14" height="150" fill="' + INK + '"/></g>' +
        box3 + S.cloud('cl') + G('door', '<rect x="-120" y="-260" width="240" height="260" fill="none"/>') + slips + S.clock('ck') + G('tbl', '<rect x="-160" y="-24" width="320" height="24" rx="6" fill="#B98B5E" stroke="' + INK + '" stroke-width="6"/><rect x="-140" y="0" width="14" height="150" fill="' + INK + '"/><rect x="126" y="0" width="14" height="150" fill="' + INK + '"/>') + S.plate('mp') +
        G('bill', '<rect x="-70" y="-90" width="140" height="180" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="6"/><path d="M-44 -50 H44 M-44 -22 H44 M-44 6 H20" stroke="' + INK + '" stroke-width="4" opacity=".4"/><text x="0" y="62" text-anchor="middle" font-size="46" font-weight="700" fill="#E5402F">ต้นทุน ▲</text>') +
        G('price', '<rect x="-110" y="-70" width="220" height="140" rx="14" fill="#FFF4E3" stroke="' + INK + '" stroke-width="6"/><text y="-12" text-anchor="middle" font-size="40" font-weight="700" fill="' + INK + '">ราคาเดิม</text><text y="38" text-anchor="middle" font-size="46">🍜</text>') + G('neq', '<text text-anchor="middle" font-size="76" font-weight="700" fill="' + INK + '">≠</text>') +
        S.cloud('rain') + R.bubble('bw', 'ลูกค้าในร้านรอ', H > W ? 30 : 34, '#fff', 0);
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['ld', 'g1', 'g2', 'ch', 'sg', 'by'].forEach((k) => (this[k] = new R.Person(host, k)));
      ['f0', 'f1', 'f2', 'shelf', 'bx0', 'bx1', 'bx2', 'cl', 'sl0', 'sl1', 'sl2', 'ck', 'tbl', 'mp', 'bill', 'price', 'neq', 'bw'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, fa = (e, t0, t1) => { e.style.opacity = sg(t, t0 - 0.3, t0).toFixed(2); };
      camSet(this, t, [[0, 330, 540, 0.95], [C.k - 0.8, 330, 540, 0.95], [C.k, 1500, 540, 0.9], [C.b - 0.8, 1500, 540, 0.9], [C.b, 2400, 540, 0.95], [C.all - 0.4, 2400, 540, 0.95], [C.all + 0.8, 1250, 540, 0.62], [C.prep + 1.5, 1250, 540, 0.62]],
        [[0, 330, 627, 1.4], [C.k - 0.8, 330, 627, 1.4], [C.k, 1700, 627, 1.1], [C.b - 0.8, 1700, 627, 1.1], [C.b, 2420, 627, 1.4], [C.all - 0.4, 2420, 627, 1.4], [C.prep + 1.5, 2420, 627, 1.4]]);
      fa(this.f0, C.f); fa(this.f1, C.k); fa(this.f2, C.b);
      // ---- front: the lead puts three boxes on the pickup shelf one by one, looks at the door; rain outside, nobody comes
      const ld = this.ld, sx = 790, tbl = this.shelf; put(tbl, sx, FLOOR - 170, 1, 0, 99, 0); op(tbl, 1);
      ld.place(430, FLOOR, { flip: 1, bob: bob(t, 0) });
      const pick = [0, 1, 2].map((i) => C.f + 0.2 + i * 1.0), cnt = [90, 40, 140];
      const carry = [0, 1, 2].map((i) => sg(t, pick[i], pick[i] + 0.8));
      let handTarget = [560, FLOOR - 260];
      [0, 1, 2].forEach((i) => { const b = this['bx' + i], from = [560, FLOOR - 250], to = [sx - 60 + i * 60, FLOOR - 196 - 36], u = carry[i]; const bp = [lerp(from[0], to[0], u), lerp(from[1], to[1], u) - 70 * Math.sin(u * Math.PI)]; put(b, bp[0], bp[1] + 36, 0.75, (i - 1) * 3, t, pick[i] - 0.2); if (u > 0 && u < 1) handTarget = bp; });
      const last = carry[2] >= 1;
      if (!last) { P(ld, 1, handTarget[0] - 10, handTarget[1], 1); P(ld, 0, handTarget[0] - 40, handTarget[1] + 10, 1); } else rest(ld, 0);
      const look = sg(t, C.rain - 0.3, C.rain + 0.4); ld.look(lerp(0.4, -1, look), lerp(0.6, -0.3, look)); ld.face(look > 0.3 ? 'worry' : 'smile', look > 0.3 ? 2 : 0, look * -4);
      put(this.cl, 120, FLOOR - 560, 1.7, 0, t, C.rain - 0.2); put(q(this.host, '.rain'), 120, FLOOR - 560, 1.7, 0, t, C.rain - 0.2); op(q(this.host, '.rain'), 0);
      put(this.ck, 520, FLOOR - 520, 1.4, 0, t, C.nocome - 0.2);
      // ---- kitchen: three pickup guests arrive together with slips, the guest in the shop waits, the chef juggles pans
      const ch = this.ch; ch.place(1210, FLOOR, { flip: 1, bob: bob(t, 1) }); const jug = Math.sin(t * 7) * 40, jug2 = Math.cos(t * 7) * 40;
      P(ch, 0, 1210 + 130 + jug2 * 0.3, FLOOR - 380 + jug * 0.5, 1); P(ch, 1, 1210 + 130 - jug2 * 0.3, FLOOR - 380 - jug * 0.5, 1); ch.look(0.7, -0.3); ch.face('worry', 3, Math.sin(t * 4) * 5);
      const gg = [['g1', 1540, 1840], ['g2', 1480, 1960], ['sg', 1420, 2060]];
      gg.forEach(([k, a, b], i) => { const p = this[k], tt = C.same - 0.8 + i * 0.25, u = sg(t, tt, tt + 1.4), x = lerp(2250 + i * 230, 1520 + i * 230, u), mv = u > 0 && u < 1;
        p.place(x, FLOOR, { flip: -1, bob: mv ? -Math.abs(Math.sin(t * 11 + i)) * 7 : bob(t, i + 2) }); if (mv) p.walk(t * 11 + i, 26); else p.walk(0, 0);
        const sl = this['sl' + i]; const hp = P(p, 1, x - 70, FLOOR - 300, 1); P(p, 0, x - 20, FLOOR - 200, 1); put(sl, hp[0] - 22, hp[1] - 36, 0.9, -10 + i * 6, t, tt); p.look(-0.8, 0); p.face('smile', 0, 0); });
      // the shop guest at a table with an empty plate looks at the clock
      put(this.tbl, 1620, FLOOR - 150, 0.85, 0, t, C.k); put(this.mp, 1600, FLOOR - 198, 0.9, 0, t, C.k); op(this.tbl, +this.tbl.style.opacity * 0); op(this.mp, 0);
      put(q(this.host, '.bw'), 1780, FLOOR - 520, 1, 0, t, C.wait - 0.2);
      // ---- purchasing: buyer holds a higher bill beside the unchanged menu price
      const by = this.by; by.place(2420, FLOOR, { flip: -1, bob: bob(t, 4) }); const ab = sg(t, C.b - 0.2, C.b + 0.6), pt = sg(t, C.old - 0.3, C.old + 0.4);
      const bp = [2300, FLOOR - 410]; put(this.bill, bp[0], bp[1], 1, -4, t, C.up - 0.2); op(this.bill, +this.bill.style.opacity * 1);
      P(by, 1, bp[0] + 100, bp[1] + 40, 1); P(by, 0, lerp(2420, 2250, pt), FLOOR - lerp(330, 380, pt), 1); by.look(-0.7, 0); by.face('worry', 2, 3);
      put(this.neq, 2230, FLOOR - 420, 1, 0, t, C.old - 0.3); put(this.price, 2180, FLOOR - 300, 1.0, 3, t, C.old - 0.2); this.price.setAttribute('transform', at(2125, FLOOR - 330) + ' rotate(3)');
      // bill and price end up side by side
      put(this.bill, 2300, FLOOR - 410, 1, -4, t, C.up - 0.2); put(this.neq, 2220, FLOOR - 400, 1, 0, t, C.old - 0.3);
    },
  };

  // =========================================================================================== 4 owners
  CF.scenes.owners = {
    init(host, api) {
      const T = HEARD(api, 'owners'), W = api.W, H = api.H;
      this.C = { pick: T('เลือกสามเรื่อง', 'สามเรื่อง'), ask: T('ใครจะเห็นก่อน'), what: T('ทำอะไรได้'), front: T('หน้าร้านยืนยัน', 'ยืนยันเวลา'), split: T('แยกยอดจอง'), real: T('ยอดมารับจริง', 'มารับจริง'), left: T('ของเหลือ'), gone: T('หายไป'), sold: T('ขายหมด') };
      const cards = [['🌧️', 'ฝน/ไม่มารับ', '#F7E0DA'], ['⏳', 'คิวชนกัน', '#FFF4E3'], ['💸', 'ของแพง', '#E3EEFA']];
      const trayH = (cls, label) => '<g class="' + cls + '"><rect x="-120" y="-20" width="240" height="20" rx="6" fill="#B98B5E" stroke="' + INK + '" stroke-width="5"/><path d="M-120 -20 L-104 -86 H104 L120 -20" fill="none" stroke="' + INK + '" stroke-width="5"/><text y="40" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">' + label + '</text></g>';
      const body = backdrop({ windows: [-250, 1900, 2750], menu: 1900 }) + '<g class="wall"><rect x="-470" y="-190" width="940" height="360" rx="18" fill="#FFFDF6" stroke="' + INK + '" stroke-width="7"/><text y="-140" text-anchor="middle" font-size="30" font-weight="700" fill="#5A6270">ความเสี่ยงที่เลือก</text></g>' + cards.map(([e, n, c], i) => S.card('cd' + i, e, n, c)).join('') +
        [['หน้าร้าน', '#245FA6'], ['ครัว', '#1D2430'], ['จัดซื้อ', '#6B3FA0']].map(([n, c], i) => S.tag('nm' + i, n, c)).join('') + PERSON('ow', cast.owner) + PERSON('ld', cast.lead) + PERSON('ch', cast.chef) + PERSON('by', cast.buyer) + frontL() +
        R.phone('tel', '#fff') + S.clock('ck') + trayH('t1', 'ยอดจอง') + trayH('t2', 'มารับจริง') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => R.ticket('sl' + i, 80, 58, 'จอง', '')).join('') +
        G('tbl4', '<rect x="-190" y="-24" width="380" height="24" rx="6" fill="#B98B5E" stroke="' + INK + '" stroke-width="6"/><rect x="-170" y="0" width="14" height="150" fill="' + INK + '"/><rect x="156" y="0" width="14" height="150" fill="' + INK + '"/>') +
        [0, 1, 2].map((i) => S.plate('lp' + i)).join('') + '<g class="sold"><rect x="-130" y="-42" width="260" height="84" rx="14" fill="#E5402F" stroke="' + INK + '" stroke-width="6"/><text y="14" text-anchor="middle" font-size="52" font-weight="700" fill="#fff">ขายหมด</text></g>' + R.bubble('qq', 'ใครจะเห็นก่อน?', H > W ? 30 : 34, '#FFE680', 0);
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['ow', 'ld', 'ch', 'by'].forEach((k) => (this[k] = new R.Person(host, k)));
      ['wall', 'cd0', 'cd1', 'cd2', 'nm0', 'nm1', 'nm2', 'tel', 'ck', 't1', 't2', 'tbl4', 'sl0', 'sl1', 'sl2', 'sl3', 'sl4', 'sl5', 'sl6', 'sl7', 'lp0', 'lp1', 'lp2', 'sold', 'qq'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, bx = 600, wy = FLOOR - 420, cx = [bx - 270, bx, bx + 270];
      const tA = [C.pick - 0.2, C.pick + 0.9, C.pick + 1.6], tB = [C.ask - 0.1, C.what - 0.4, C.what + 0.5];
      // the camera goes to each person at the board in turn (their face, hand and card in view), then to the lead's phone and the trays, then the leftovers
      camSet(this, t, [[0, 700, 540, 1.1], [C.pick - 0.5, 640, 540, 1.15], [tB[2] + 1.0, 640, 540, 1.15], [C.front - 0.5, 450, 540, 1.1], [C.left - 0.6, 600, 540, 1.1], [C.sold + 1.5, 700, 540, 1.1]],
        [[0, 520, 627, 1.5], [tA[0] - 0.6, 330, 627, 1.55], [tA[1] - 0.8, 330, 627, 1.55], [tA[1] + 0.2, 560, 627, 1.55], [tA[2] - 0.6, 640, 627, 1.55], [tA[2] + 0.3, 820, 627, 1.55], [tB[2] + 1.1, 700, 627, 1.35], [C.front - 0.5, 330, 627, 1.5], [C.split + 1.5, 450, 627, 1.5], [C.left - 0.6, 680, 627, 1.5], [C.sold + 1.5, 700, 627, 1.5]]);
      const ow = this.ow, ld = this.ld, ch = this.ch, by = this.by;
      put(this.wall, bx, wy, 1, 0, 99, 0); op(this.wall, 1); this.wall.setAttribute('transform', at(bx, wy));
      const who = [ld, ch, by], homes = [330, 1210, 2500], px = cx.map((c) => c - 125), pos = [0, 0, 0];
      who.forEach((p, i) => {
        const u1 = sg(t, tA[i] - 0.9, tA[i]), stand = lerp(homes[i], px[i], u1), mv = u1 > 0 && u1 < 1; pos[i] = stand;
        p.place(stand, FLOOR, { flip: 1, bob: mv ? -Math.abs(Math.sin(t * 11 + i)) * 7 : bob(t, i) }); if (mv) p.walk(t * 11 + i, 26); else p.walk(0, 0);
        const stick = sg(t, tA[i] - 0.1, tA[i] + 0.35) * (1 - sg(t, tA[i] + 0.55, tA[i] + 0.95)), tag = sg(t, tB[i] - 0.2, tB[i] + 0.35) * (1 - sg(t, tB[i] + 0.55, tB[i] + 0.95)), act = Math.max(stick, tag);
        const tgt = [cx[i] - 40, tag > stick ? wy + 120 : wy + 25];
        if (act > 0.02 || (t >= tA[i] - 0.1 && t < tB[i] + 1.0)) {
          const from = [stand + 100, FLOOR - 330], hp = [lerp(from[0], tgt[0], act), lerp(from[1], tgt[1], act)]; P(p, 1, hp[0], hp[1], 1); P(p, 0, stand + 60, FLOOR - 270, 1);
        } else { rest(p, 0); }
        p.look(0.9, tag > stick ? 0.5 : -0.3); p.face(act > 0.4 ? 'smile' : 'flat', 0, 0);
        // the card is held in the front hand until it is stuck on the wall, the name tag likewise; both then stay
        const c = this['cd' + i], nm = this['nm' + i], hand1 = p.toW(100, -250);
        const cardAt = t < tA[i] + 0.3 ? [lerp(hand1[0] + 24, cx[i], sg(t, tA[i] - 0.1, tA[i] + 0.35)), lerp(hand1[1] - 30, wy + 25, sg(t, tA[i] - 0.1, tA[i] + 0.35))] : [cx[i], wy + 25];
        put(c, cardAt[0], cardAt[1], 0.78, (i - 1) * 2, t, tA[i] - 1.0);
        const nmAt = t < tB[i] + 0.3 ? [lerp(hand1[0] + 20, cx[i], sg(t, tB[i] - 0.2, tB[i] + 0.35)), lerp(hand1[1] + 8, wy + 125, sg(t, tB[i] - 0.2, tB[i] + 0.35))] : [cx[i], wy + 125];
        put(nm, nmAt[0], nmAt[1], 0.9, -3, t, tB[i] - 0.6); if (t < tB[i] - 0.5) op(nm, 0);
      });
      put(this.qq, bx, wy - 260, 1, 0, t, C.ask - 0.2); op(this.qq, +this.qq.style.opacity * (1 - seg(t, C.front - 0.4, C.front - 0.1)));
      ow.place(1250, FLOOR, { flip: -1, bob: bob(t, 7) }); rest(ow, 0); ow.look(-0.9, -0.1); ow.face('flat', 0, 0);
      // lead (left end): phones to confirm the pickup time, then moves slips from "booked" to "collected" (fewer)
      const call = sg(t, C.front - 0.4, C.front + 0.4) * (1 - sg(t, C.split - 0.1, C.split + 0.4)), tray1 = [330, 622], tray2 = [570, 622];
      put(this.t1, tray1[0], tray1[1], 0.95, 0, 99, 0); put(this.t2, tray2[0], tray2[1], 0.95, 0, 99, 0); op(this.t1, seg(t, C.front, C.front + 0.4)); op(this.t2, seg(t, C.front, C.front + 0.4));
      for (let i = 0; i < 8; i++) { const mvT = C.split - 0.1 + i * 0.28, moved = i < 3 ? sg(t, mvT, mvT + 0.5) : 0; put(this['sl' + i], lerp(tray1[0] - 50 + (i % 4) * 34, tray2[0] - 40 + (i % 3) * 36, moved), lerp(tray1[1] - 24 - Math.floor(i / 4) * 12, tray2[1] - 24, moved) - 40 * Math.sin(moved * Math.PI), 0.7, (i - 3) * 3, t, C.front); }
      const lw = sg(t, C.gone - 1.0, C.gone - 0.2), lmv = t > C.gone - 1.0 && t < C.gone - 0.2, lift = sg(t, C.sold + 0.2, C.sold + 1.2);
      if (t >= C.front - 0.5) {
        const lx = lerp(px[0], 790, lw); ld.place(lx, FLOOR, { flip: 1, bob: lmv ? -Math.abs(Math.sin(t * 11)) * 7 : bob(t, 0) }); if (lmv) ld.walk(t * 11, 26); else ld.walk(0, 0);
        if (call > 0.02) { const tp = ld.reach(1, 62, -300, 1); put(this.tel, tp[0] + 8, tp[1] - 20, 0.85, 20, 99, 0); op(this.tel, call); ld.reach(0, 40, -160, 1); }
        else if (t < C.gone - 1.0) { op(this.tel, 0); const sp = sg(t, C.split - 0.2, C.split + 2.2), hx = lerp(tray1[0], tray2[0], (Math.sin(t * 7) * 0.5 + 0.5) * sp); P(ld, 1, hx, tray1[1] - 10, 1); P(ld, 0, tray1[0] + 40, tray1[1] - 10, 1); }
        else { op(this.tel, 0); const sg_ = this.sold.getAttribute('transform') || ''; P(ld, 1, lerp(lx + 140, lx + 200, lift), FLOOR - lerp(260, 400, lift), 1); rest(ld, 0); P(ld, 1, lerp(lx + 140, lx + 200, lift), FLOOR - lerp(260, 400, lift), 1); }
        ld.look(0.7, -0.1); ld.face('smile', 0, 0);
      }
      put(this.ck, 120, FLOOR - 470, 1.2, 0, t, C.front); op(this.ck, +this.ck.style.opacity * (call > 0.02 ? 1 : 0));
      // leftovers on a small table, hidden behind a sold-out sign; the lead lifts the sign away
      put(this.tbl4, 890, FLOOR - 150, 1, 0, t, C.left - 0.4); op(this.tbl4, seg(t, C.left - 0.4, C.left - 0.1));
      [0, 1, 2].forEach((i) => put(this['lp' + i], 820 + i * 100, FLOOR - 198, 0.95, 0, t, C.left - 0.2 + i * 0.12));
      put(this.sold, 890, lerp(FLOOR - 232, FLOOR - 400, lift), 1.0, lerp(0, -12, lift), t, C.gone - 0.4); op(this.sold, +this.sold.style.opacity * (1 - sg(t, C.sold + 1.0, C.sold + 1.3)));
    },
  };

  // =========================================================================================== 5 plans
  CF.scenes.plans = {
    init(host, api) {
      const T = HEARD(api, 'plans'), W = api.W, H = api.H;
      this.C = { k: T('ครัวแบ่งรอบรับ', 'แบ่งรอบ'), over: T('เกินเป้า'), stop: T('หยุดเพิ่มยอด'), buyer: T('จัดซื้อเช็กราคา', 'เช็กราคา'), under: T('ต่ำกว่าเกณฑ์'), talk: T('ต้องคุยก่อน', 'คุยก่อน'), ann: T('ประกาศราคา') };
      const gauge = (cls, label, col) => '<g class="' + cls + '"><rect x="-160" y="-60" width="320" height="120" rx="14" fill="#fff" stroke="' + INK + '" stroke-width="6"/><text x="-140" y="-20" font-size="26" font-weight="700" fill="#5A6270">' + label + '</text><rect x="-140" y="0" width="280" height="34" rx="9" fill="#F3EEE4" stroke="' + INK + '" stroke-width="5"/><rect class="' + cls + '-f" x="-140" y="0" width="0" height="34" rx="9" fill="' + col + '"/><path d="M' + 0 + ' -8 V42" stroke="' + INK + '" stroke-width="6" stroke-dasharray="8 6"/></g>';
      const body = backdrop({ menu: 760 }) + G('rail', '<rect x="-220" y="-10" width="440" height="14" rx="6" fill="#8E99A8" stroke="' + INK + '" stroke-width="4"/>') + ['ก', 'ข', 'ค'].map((n, i) => G('rd' + i, '<rect x="-60" y="-46" width="120" height="92" rx="10" fill="' + (i === 2 ? '#fff' : '#E3F3EA') + '" stroke="' + INK + '" stroke-width="5"/><text y="-6" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">รอบ ' + n + '</text><text y="30" text-anchor="middle" font-size="30">🎫</text>')).join('') +
        PERSON('ch', cast.chef) + PERSON('g1', cast.guest1) + PERSON('g2', cast.guest2) + PERSON('by', cast.buyer) + PERSON('ow', cast.owner) + frontL() +
        gauge('ga', 'คนในร้านรอ', '#E5402F') + G('stop', '<polygon points="-34,-80 34,-80 80,-34 80,34 34,80 -34,80 -80,34 -80,-34" fill="#E5402F" stroke="' + INK + '" stroke-width="6"/><text y="14" text-anchor="middle" font-size="40" font-weight="700" fill="#fff">หยุด</text>') +
        G('tbl', '<rect x="-190" y="-24" width="380" height="24" rx="6" fill="#B98B5E" stroke="' + INK + '" stroke-width="6"/><rect x="-170" y="0" width="14" height="150" fill="' + INK + '"/><rect x="156" y="0" width="14" height="150" fill="' + INK + '"/>') + S.clock('ck') + S.plate('pg0') + S.plate('pg1') +
        G('calc', '<rect x="-46" y="-62" width="92" height="124" rx="12" fill="#2A2F3A" stroke="' + INK + '" stroke-width="5"/><rect x="-34" y="-50" width="68" height="28" rx="5" fill="#BFE5CC"/>' + [0, 1, 2, 3, 4, 5].map((i) => '<rect x="' + (-34 + (i % 3) * 25) + '" y="' + (-10 + Math.floor(i / 3) * 28) + '" width="20" height="20" rx="4" fill="#E6EBF0"/>').join('')) + G('pr', '<rect x="-110" y="-44" width="220" height="88" rx="12" fill="#FFF4E3" stroke="' + INK + '" stroke-width="6"/><text y="-4" text-anchor="middle" font-size="26" font-weight="700" fill="#5A6270">ราคาที่จะประกาศ</text><text y="32" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">🍜 ?</text>') +
        gauge('gb', '💰 กำไร (เกณฑ์ = เส้นประ)', '#2B7A4B') + R.bubble('tb', 'คุยก่อนประกาศ', H > W ? 30 : 34, '#FFE680', 0);
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['ch', 'g1', 'g2', 'by', 'ow'].forEach((k) => (this[k] = new R.Person(host, k)));
      ['rail', 'rd0', 'rd1', 'rd2', 'ga', 'ga-f', 'stop', 'tbl', 'ck', 'pg0', 'pg1', 'calc', 'pr', 'gb', 'gb-f', 'tb'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V;
      camSet(this, t, [[0, 1250, 540, 0.95], [C.over - 0.5, 1300, 540, 0.95], [C.stop + 1.2, 1500, 540, 0.95], [C.buyer - 0.6, 1900, 540, 0.95], [C.ann + 1.5, 2000, 540, 0.95]],
        [[0, 1150, 627, 1.4], [C.k + 1, 1280, 627, 1.35], [C.over, 1480, 627, 1.35], [C.stop + 1.2, 1500, 627, 1.35], [C.buyer - 0.6, 2150, 627, 1.4], [C.under + 0.4, 2250, 627, 1.4], [C.ann + 1.5, 2150, 627, 1.4]]);
      const ch = this.ch, by = this.by, ow = this.ow;
      // chef at the pass: hangs round cards on the rail one after another; the in-shop guests wait at a table and the gauge climbs
      const rx = [1000, 1150, 1300], ry = FLOOR - 470; put(this.rail, 1150, ry + 50, 1, 0, 99, 0); op(this.rail, seg(t, C.k - 0.4, C.k));
      const hang = (i) => sg(t, C.k - 0.1 + i * 0.7, C.k + 0.5 + i * 0.7);
      ch.place(1210, FLOOR, { flip: 1, bob: bob(t, 0) }); let tgt = [1100, FLOOR - 330];
      [0, 1, 2].forEach((i) => { const u = hang(i), from = [1330, FLOOR - 300], to = [rx[i], ry]; const p = [lerp(from[0], to[0], u), lerp(from[1], to[1], u) - 60 * Math.sin(u * 3.14)]; put(this['rd' + i], p[0], p[1] - 8, 0.9, (i - 1) * 3, t, C.k - 0.2 + i * 0.7); if (u > 0 && u < 1) tgt = p; });
      const stopU = sg(t, C.stop - 0.5, C.stop + 0.3), restU = sg(t, C.stop + 1.4, C.stop + 2.0);
      const sp = [rx[2] + 20, ry - 90]; const handT = stopU > 0 && restU < 1 ? sp : tgt; P(ch, 1, handT[0], handT[1] + 10, 1); P(ch, 0, 1260, FLOOR - 300, 1); ch.look(0.8, -0.3); ch.face(stopU > 0.5 ? 'worry' : 'smile', stopU > 0.5 ? 1 : 0, 0);
      put(this.stop, sp[0] + 10, sp[1] - 30, 0.8, 8, t, C.stop - 0.2); op(this.stop, +this.stop.style.opacity * (1 - restU * 0.0)); this.rd2.style.filter = t > C.stop ? 'grayscale(.8)' : '';
      put(this.tbl, 1700, FLOOR - 150, 1, 0, t, C.k - 0.3); op(this.tbl, 1); [0, 1].forEach((i) => { put(this['pg' + i], 1640 + i * 130, FLOOR - 198, 0.95, 0, 99, 0); op(this['pg' + i], seg(t, C.k, C.k + 0.3)); });
      [[this.g1, 1620, 1], [this.g2, 1780, -1]].forEach(([p, x, f], i) => { p.place(x, FLOOR, { flip: f, bob: bob(t, i + 3) }); rest(p, 0); const imp = sg(t, C.over - 0.6, C.over); P(p, 1, lerp(x + f * 90, x + f * 30 - 40, 0), FLOOR - 310, 1); p.look(f * 0.4, 0.8); p.face(imp > 0.5 ? 'worry' : 'flat', imp > 0.5 ? 2 : 0, 0); });
      put(this.ck, 1700, FLOOR - 560, 1.4, 0, t, C.k + 0.6); put(this.ga, 1700, FLOOR - 760, 1, 0, t, C.k + 0.9);
      this['ga-f'].setAttribute('width', (lerp(60, 230, sg(t, C.k + 1.0, C.over + 0.2)) + 40 * sg(t, C.over + 0.2, C.stop)).toFixed(0) * (1 - 0.0) + (t > C.stop + 0.4 ? 0 : 0));
      if (t > C.stop + 0.4) this['ga-f'].setAttribute('width', lerp(270, 150, sg(t, C.stop + 0.4, C.stop + 1.6)).toFixed(0));
      // buyer: bill + calculator + price card; profit gauge falls under the line; buyer holds the announcement back; the owner walks over
      const bx = 2300; by.place(bx, FLOOR, { flip: -1, bob: bob(t, 4) }); put(this.calc, 2110, FLOOR - 220, 0.9, -6, t, C.buyer - 0.4); put(this.pr, 2420, FLOOR - 470, 0.95, 2, t, C.buyer - 0.2);
      const press = Math.abs(Math.sin(t * 6)) * (t > C.buyer && t < C.under + 0.2 ? 1 : 0); P(by, 1, 2112, FLOOR - 270 + press * 24, 1); P(by, 0, 2300, FLOOR - 330, 1); by.look(-0.7, 0.6); by.face(t > C.under ? 'worry' : 'flat', t > C.under ? 2 : 0, 0);
      put(this.gb, 2250, FLOOR - 760, 1.0, 0, t, C.buyer + 0.3); const gbv = lerp(210, 70, sg(t, C.buyer + 0.8, C.under + 0.3)); this['gb-f'].setAttribute('width', gbv.toFixed(0)); this['gb-f'].setAttribute('fill', t > C.under ? '#E5402F' : '#2B7A4B');
      const walk = sg(t, C.talk - 0.6, C.talk + 0.9), ox = lerp(2600, 2480, walk), mv = t > C.talk - 0.6 && t < C.talk + 0.9;
      ow.place(ox, FLOOR, { flip: -1, bob: mv ? -Math.abs(Math.sin(t * 11)) * 7 : bob(t, 5) }); if (mv) ow.walk(t * 11, 26); else ow.walk(0, 0);
      const hold = sg(t, C.ann - 0.5, C.ann + 0.3); P(ow, 1, ox - 60, lerp(FLOOR - 330, FLOOR - 560, hold), 1); P(ow, 0, ox + 20, FLOOR - 310, 1); ow.look(-0.8, 0); ow.face('flat', 1, 0);
      put(this.tb, 2420, FLOOR - 640, 1, 0, t, C.talk - 0.2);
      // the price card does not leave the table until the talk is done
    },
  };

  // =========================================================================================== 6 close
  CF.scenes.close = {
    init(host, api) {
      const T = HEARD(api, 'close'), W = api.W, H = api.H;
      this.C = { this_: T('นี่คือพรีมอร์เท็ม', 'พรีมอร์เท็ม'), before: T('วันที่แผนพัง', 'แผนพัง'), team: T('เตรียมคนรับมือ', 'คนรับมือ'), day1: T('วันแรก'), ask: T('ถามใหม่'), plates: T('มารับจริงกี่จาน', 'กี่จาน'), eat: T('ยังได้กินทันไหม', 'กินทันไหม'), nm: T('เข็มทิศ') };
      const body = backdrop({ menu: 760 }) + PERSON('ow', cast.owner) + PERSON('ld', cast.lead) + PERSON('ch', cast.chef) + PERSON('by', cast.buyer) + PERSON('g1', cast.guest1) + frontL() +
        phoneH('ph') + [['หน้าร้าน', '#245FA6'], ['ครัว', '#1D2430'], ['จัดซื้อ', '#6B3FA0']].map(([n, c], i) => S.tag('nm' + i, n, c)).join('') +
        '<g class="day"><rect x="-250" y="-120" width="500" height="240" rx="16" fill="#FFFDF6" stroke="' + INK + '" stroke-width="7"/><text y="-70" text-anchor="middle" font-size="30" font-weight="700" fill="#5A6270">วันแรก</text><text x="-220" y="-14" font-size="38" font-weight="700" fill="' + INK + '">🍽️ มารับจริง ____ จาน</text><text x="-220" y="60" font-size="38" font-weight="700" fill="' + INK + '">⏱️ เข้าคิว → ได้อาหาร ____</text></g>' +
        G('tbl', '<rect x="-190" y="-24" width="380" height="24" rx="6" fill="#B98B5E" stroke="' + INK + '" stroke-width="6"/><rect x="-170" y="0" width="14" height="150" fill="' + INK + '"/><rect x="156" y="0" width="14" height="150" fill="' + INK + '"/>') + S.plate('pg') + S.clock('ck') + R.bubble('qq', 'ทันไหม?', H > W ? 30 : 34, '#FFE680', 0);
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body) + '<div class="endc" style="position:absolute;inset:0;background:rgba(243,238,228,.94);opacity:0"></div>' + siteBlock(this.V));
      this.svg = q(host, 'svg.w'); this.host = host;
      ['ow', 'ld', 'ch', 'by', 'g1'].forEach((k) => (this[k] = new R.Person(host, k)));
      ['ph', 'nm0', 'nm1', 'nm2', 'day', 'tbl', 'pg', 'ck', 'qq', 'endc'].forEach((c) => (this[c] = q(host, '.' + c))); ['ec-h', 'cl-name', 'cl-url', 'cl-org', 'cl-ai'].forEach((c) => (this[c.replace('-', '')] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ec = seg(t, C.nm - 0.5, C.nm - 0.1);
      camSet(this, t, [[0, 1000, 540, 1.0], [C.day1 - 0.4, 1000, 540, 1.0], [C.day1 + 0.4, 1000, 540, 1.05], [C.nm, 1100, 540, 1.0]], [[0, 920, 627, 1.5], [C.this_ - 0.5, 920, 627, 1.5], [C.team, 930, 627, 1.15], [C.day1 - 0.4, 930, 627, 1.15], [C.ask, 1180, 627, 1.05], [C.nm, 1180, 627, 1.05]]);
      const ow = this.ow, ox = 900, home = [[this.ld, 'nm0', 640, ox - 280], [this.ch, 'nm1', 1210, ox + 240], [this.by, 'nm2', 2500, ox + 470]];
      // the three walk up behind the owner, each with the name tag on their chest
      home.forEach(([p, nm, h, tx], i) => { const  u = sg(t, C.this_ - 0.6 + i * 0.35, C.team + 0.4 + i * 0.3), x = lerp(h, tx, u), mv = u > 0 && u < 1;
        const fl = tx < ox ? 1 : -1; p.place(x, FLOOR, { flip: mv ? (tx >= h ? 1 : -1) : fl, bob: mv ? -Math.abs(Math.sin(t * 11 + i)) * 7 : bob(t, i + 1) }); if (mv) p.walk(t * 11 + i, 26); else p.walk(0, 0); rest(p, 0); p.look(0.8, -0.1); p.face('smile', 0, 0);
        const hp = p.toW(4, -190); put(this[nm], hp[0] + 6, hp[1] + 70, 0.65, 0, t, C.this_ + i * 0.4); });
      // owner back at his phone; he presses the button on day one
      ow.place(ox, FLOOR, { flip: 1, bob: bob(t, 5) }); const phA = ow.toW(62, -205); this.ph.setAttribute('transform', at(phA[0] + 8, phA[1] - 36) + ' rotate(12)'); op(this.ph, seg(t, C.this_ - 0.4, C.this_ - 0.1));
      ow.reach(0, 62, -205, 1); const press = sg(t, C.day1 - 0.2, C.day1 + 0.5), fin = ow.reach(1, lerp(40, 100, press), lerp(-170, -222, press) + 12 * Math.sin(t * 8) * (press > 0.95 && t < C.day1 + 0.7 ? 1 : 0), 1);
      ow.look(0.6, 0.5); ow.face('smile', 0, 0); const opened = t > C.day1 + 0.55; q(this.host, '.ph-b').firstElementChild.setAttribute('fill', opened ? '#1D2430' : '#2B7A4B'); q(this.host, '.ph-b').lastElementChild.textContent = opened ? 'เปิดแล้ว' : 'เปิดรับจอง';
      // day-one board with blanks and a guest at the table with a clock
      put(this.day, 1130, FLOOR - 560, 1, 1, t, C.ask - 0.2);
      put(this.tbl, 1560, FLOOR - 150, 1, 0, t, C.plates - 0.6); op(this.tbl, seg(t, C.plates - 0.6, C.plates - 0.3));
      const g1 = this.g1, gu = sg(t, C.plates - 0.8, C.plates + 0.2), gx = lerp(2000, 1700, gu); g1.place(gx, FLOOR, { flip: -1, bob: gu > 0 && gu < 1 ? -Math.abs(Math.sin(t * 11)) * 7 : bob(t, 9) }); if (gu > 0 && gu < 1) g1.walk(t * 11, 26); else g1.walk(0, 0);
      const eat = Math.max(0, Math.sin(t * 2.6)); if (gu < 1) { const sw = Math.sin(t * 11) * 0.5; if (gu > 0) { P(g1, 1, gx + 40 + sw * 40, FLOOR - 290, 1); P(g1, 0, gx - 40 - sw * 40, FLOOR - 290, 1); } else rest(g1, 0); } else { P(g1, 1, lerp(gx - 80, 1560, 0.85 * eat), FLOOR - lerp(320, 220, eat), 1); P(g1, 0, gx, FLOOR - 320, 1); } g1.look(-0.7, 0.5); g1.face('smile', 0, 0);
      put(this.pg, 1560, FLOOR - 196, 0.95, 0, t, C.plates); put(this.ck, 1760, FLOOR - 480, 1.3, 0, t, C.eat - 0.2); put(this.qq, 1500, FLOOR - 470, 1, 0, t, C.eat); op(this.qq, +this.qq.style.opacity * (1 - seg(t, C.nm - 0.9, C.nm - 0.5)));
      // end card
      op(this.endc, ec); const Pp = V ? { h: [80, 700], name: [80, 850], url: [80, 1030], org: [80, 1078], ai: [80, 1122] } : { h: [110, 330], name: [110, 500], url: [110, 680], org: [110, 740], ai: [110, 800] };
      CF.pop(this.ech, t, C.nm - 0.4, undefined, atp(Pp.h[0], Pp.h[1]), -2); CF.pop(this.clname, t, C.nm, undefined, atp(Pp.name[0], Pp.name[1]), -2);
      CF.pop(this.clurl, t, C.nm + 0.4, undefined, atp(Pp.url[0], Pp.url[1])); CF.pop(this.clorg, t, C.nm + 0.6, undefined, atp(Pp.org[0], Pp.org[1])); CF.pop(this.clai, t, C.nm + 0.8, undefined, atp(Pp.ai[0], Pp.ai[1]));
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
