/* Weighted Decision Matrix, episode 16 (90-second remake on the locked central cast): people come only from window.CAST (cast-central.js = Character-Reference-v1/cast-all.json),
   drawn by rig27.js; the shop comes from shop27.js / lib27.js. Narration is the recorded one (voice/ shared with v1). Only owner, lead and chef appear (buyer and waiter removed).
   1 three papers (booking, quick lunch set, office delivery) lie on the table: the lead crowns "new customers" for the office one, the chef crowns "profit" for booking, the owner turns the papers face down.
   2 a bar of 100 points shared 40 / 30 / 20 / 10 (profit, new customers, low spend, light kitchen load) while the three people point up at their part; the 1-5 scale card.
   3 each person scores alone on a note, the notes are dropped in an "average" box, the booking row of a board gets 4 x 0.40 = 1.6 in the profit cell, then the total 3.3.
   4 the three totals 3.3 / 3.1 / 3.0 as bars; booking slips on a table, the lead taps one ("do they all come to collect?").
   5 the owner changes only the profit score 4 -> 3, booking drops 3.3 - 0.4 = 2.9 and the lunch set (3.1) takes the crown; the hypothesis tag.
   6 a small booking trial checklist, the owner's finger goes toward the "open booking" button and the chef raises a hand; next-episode card and the site name.
   Numbers only from the brief: 40+30+20+10 = 100, scale 1 to 5, 4 x 0.40 = 1.6, totals 3.3 / 3.1 / 3.0, 3.3 - 0.4 = 2.9 < 3.1. Cues are spoken words. */
(() => {
  const L = window.L27, { CF, K, R, S, INK, FLOOR, seg, lerp, sg, put, bob, HEARD, camSet, svgOpen, op, rest, moving, q } = L, KIT = window.KIT;
  const PERSON = R.personSVG, cast = window.CAST, tagBox = L.tagBox, eob = K.eob, eo = K.eo;
  const COL = { profit: '#2B7A4B', newc: '#245FA6', money: '#C7791A', load: '#6B3FA0' };
  const bubbleQ = (cls) => L.emoji(cls, '❓', 110);
  const fade = (el, t, a, b) => { el.style.opacity = (+el.style.opacity * (1 - seg(t, a, b))).toFixed(2); };
  const hop = (t, k) => -Math.abs(Math.sin(t * 11 + (k || 0))) * 7;
  const shopBack = (extra) => S.back(Object.assign({ x0: -700, x1: 3300, windows: [330, 1500, 2150] }, extra || {}));
  const stand = (p, x, flip, t, k) => { p.place(x, FLOOR, { flip, bob: bob(t, k || 0) }); p.walk(0, 0); L.rest(p, 0); };
  const crown = (cls) => '<g class="' + cls + '"><path d="M-26 14 L-30 -18 L-12 -2 L0 -28 L12 -2 L30 -18 L26 14 Z" fill="#FFC21A" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/></g>';
  const arm = (p, u, ax, ay) => p.reach(1, lerp(56, ax, u), lerp(-110, ay, u), 1);          // raise the arm toward (ax, ay) in local coordinates
  const NAMES = ['รับจอง', 'ชุดมื้อด่วน', 'ส่งออฟฟิศ'], BARCOL = ['#BFE5CC', '#FFE680', '#BFD6F2'];
  // totals chart (origin = centre): rows 0..2, bar width from value, value text, crown
  const chartSVG = (cls) => '<g class="' + cls + '"><rect x="-410" y="-165" width="820" height="330" rx="22" fill="#fff" stroke="' + INK + '" stroke-width="6"/><text x="-380" y="-112" font-size="30" font-weight="700" fill="#5A6270">คะแนนรวม</text>' +
    NAMES.map((n, i) => { const yc = -45 + i * 90; return '<text x="-385" y="' + (yc + 11) + '" font-size="30" font-weight="700" fill="' + INK + '">' + n + '</text><rect class="' + cls + 'b' + i + '" x="-170" y="' + (yc - 30) + '" width="0" height="60" rx="10" fill="' + BARCOL[i] + '" stroke="' + INK + '" stroke-width="5"/><text class="' + cls + 'v' + i + '" x="-160" y="' + (yc + 14) + '" font-size="42" font-weight="700" fill="' + INK + '" opacity="0">0</text>'; }).join('') + [0, 1, 2].map((i) => crown(cls + 'c' + i)).join('') + '</g>';
  const chartSet = (host, cls, vals, shown, crownAt) => { const full = 460, mx = 3.5;
    [0, 1, 2].forEach((i) => { const b = q(host, '.' + cls + 'b' + i), v = q(host, '.' + cls + 'v' + i), c = q(host, '.' + cls + 'c' + i), w = Math.max(0, vals[i] / mx * full * Math.min(1, shown[i])), yc = -45 + i * 90;
      b.setAttribute('width', w.toFixed(1)); v.setAttribute('x', (-170 + w + 14).toFixed(1)); v.setAttribute('opacity', shown[i] > 0.6 ? 1 : 0); v.textContent = vals[i].toFixed(1); c.setAttribute('transform', 'translate(' + (-170 + w + 135).toFixed(1) + ' ' + (yc - 2) + ')'); c.style.opacity = crownAt === i ? 1 : 0; }); };

  // =========================================================================================== 1 open: two winners, then the papers go face down
  CF.scenes.open = {
    init(host, api) {
      const T = HEARD(api, 'open'), W = api.W, H = api.H;
      this.C = { mine1: T('ของผมชนะถ้าวัดลูกค้าใหม่', 'ลูกค้าใหม่'), mine2: T('วัดกำไร'), notry: T('ยังไม่ทันลอง'), team: T('ทั้งทีมก็ได้ผู้ชนะ', 'ผู้ชนะ'), each: T('คนละทาง'), nodeal: T('ยังไม่ตกลง'), what: T('จะวัดอะไร', 'วัดอะไร') };
      const fills = ['#E3F3EA', '#FFF4E3', '#E3EEFA'];
      const body = shopBack() + PERSON('ch', cast.chef) + PERSON('ld', cast.lead) + PERSON('ow', cast.owner) + L.table('tb', 600) + NAMES.map((n, i) => tagBox('p' + i, 150, 64, fills[i], n, 22) + tagBox('b' + i, 150, 64, '#CFC6B8', '?', 40)).join('') +
        crown('cr0') + crown('cr2') + tagBox('k0', 170, 60, '#BFE5CC', 'กำไร', 34) + tagBox('k2', 240, 60, '#BFD6F2', 'ลูกค้าใหม่', 34) + bubbleQ('qm');
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['ch', 'ld', 'ow'].forEach((k) => (this[k] = new R.Person(host, k))); ['tb', 'cr0', 'cr2', 'k0', 'k2', 'qm', 'p0', 'p1', 'p2', 'b0', 'b1', 'b2'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ch = this.ch, ld = this.ld, ow = this.ow;
      put(this.tb, 1200, FLOOR - 150, 1, 0, 99, 0); op(this.tb, 1); const cardY = FLOOR - 150 - 24 - 40, xs = [1040, 1200, 1360];
      // the papers; after "not agreed yet" they turn over one after another into grey ? cards
      [0, 1, 2].forEach((i) => { const a = C.nodeal + 0.2 + i * 0.35, u = sg(t, a, a + 0.5), rot = (i - 1) * 2, pre = seg(t, 0.1 + i * 0.1, 0.25 + i * 0.1), tr = (sx) => 'translate(' + xs[i] + ' ' + cardY + ') rotate(' + rot + ') scale(' + Math.max(0.02, sx).toFixed(3) + ' 1)';
        this['p' + i].setAttribute('transform', tr(1 - 2 * u)); this['p' + i].style.opacity = (u < 0.5 ? pre : 0).toFixed(2); this['b' + i].setAttribute('transform', tr(2 * u - 1)); this['b' + i].style.opacity = (u >= 0.5 ? 1 : 0).toFixed(2); });
      // lead (right) claims the office set for "new customers", chef (left) claims booking for "profit": each touches the paper and gets a crown
      const pl = sg(t, C.mine1 - 0.9, C.mine1 - 0.3) * (1 - sg(t, C.nodeal - 0.3, C.nodeal + 0.2)), pc = sg(t, C.mine2 - 0.6, C.mine2 + 0.1) * (1 - sg(t, C.nodeal - 0.3, C.nodeal + 0.2));
      stand(ld, 1460, -1, t, 3); { const base = ld.toW(56, -110); L.P(ld, 1, lerp(base[0], xs[2] + 14, pl), lerp(base[1], cardY + 10, pl), 1); } ld.look(-0.9, 0.2); ld.face(t > C.nodeal ? 'flat' : 'smile', 0, 0);
      stand(ch, 940, 1, t, 2); { const base = ch.toW(56, -110); L.P(ch, 1, lerp(base[0], xs[0] - 14, pc), lerp(base[1], cardY + 10, pc), 1); } ch.look(0.9, 0.2); ch.face(t > C.nodeal ? 'flat' : 'smile', 0, 0);
      put(this.cr2, xs[2], 470 + bob(t, 4) * 2, 1, 6, t, C.mine1 - 0.2); put(this.k2, xs[2], 385, 0.95, 3, t, C.mine1 - 0.1); put(this.cr0, xs[0], 470 + bob(t, 5) * 2, 1, -6, t, C.mine2 - 0.2); put(this.k0, xs[0], 385, 0.95, -3, t, C.mine2 - 0.1);
      [this.cr0, this.cr2, this.k0, this.k2].forEach((e) => fade(e, t, C.nodeal + 0.5, C.nodeal + 0.8));
      // the owner behind the table looks from one to the other, then sweeps a hand over the papers
      stand(ow, 1200, 1, t, 1); const sw = sg(t, C.nodeal - 0.2, C.nodeal + 1.4), baseO = ow.toW(56, -110), back = sg(t, C.nodeal + 1.6, C.nodeal + 2.0);
      if (sw > 0 && back < 1) { const u = Math.min(1, sw * 3) * (1 - back); L.P(ow, 1, lerp(baseO[0], lerp(1110, 1300, sw), u), lerp(baseO[1], cardY + 24, u), 1); }
      ow.look(t < C.mine2 ? -0.9 : t < C.mine2 + 1 ? 0.9 : 0.9 * Math.sign(Math.sin(t * 2)), 0.1); ow.face(t > C.nodeal ? 'worry' : 'smile', t > C.nodeal ? 1 : 0, 0);
      put(this.qm, 1290, FLOOR - 480 + bob(t, 6) * 2, 1, 5, t, C.what - 0.2);
      camSet(this, t, [[0, 1200, 590, 1.3], [12, 1200, 590, 1.3]], [[0, 1200, 627, 1.3], [12, 1200, 627, 1.3]]);
    },
  };

  // =========================================================================================== 2 weights: 100 points shared 40 / 30 / 20 / 10, scale 1 to 5
  CF.scenes.weights = {
    init(host, api) {
      const T = HEARD(api, 'weights'), W = api.W, H = api.H;
      this.C = { p: T('กำไรสี่สิบ', 'กำไร'), n: T('ลูกค้าใหม่สามสิบ', 'ลูกค้าใหม่'), m: T('ใช้เงินน้อย'), k: T('เบาภาระครัว', 'เบาภาระ'), sum: T('รวมร้อยแต้ม', 'ร้อยแต้ม'), scale: T('หนึ่งถึงห้า', 'ตกลงว่า'), better: T('ยิ่งดี'), high: T('คะแนนยิ่งสูง', 'ยิ่งสูง') };
      this.SEG = [['กำไร', 40, COL.profit], ['ลูกค้าใหม่', 30, COL.newc], ['ใช้เงินน้อย', 20, COL.money], ['เบาครัว', 10, COL.load]];
      const seg4 = this.SEG.map(([n, v, c], i) => '<g class="s' + i + '"><rect x="' + -(v * 6 - 3) + '" y="-44" width="' + (v * 12 - 6) + '" height="88" rx="12" fill="' + c + '" stroke="' + INK + '" stroke-width="5"/><text y="-6" text-anchor="middle" font-size="26" font-weight="700" fill="#fff">' + n + '</text><text y="34" text-anchor="middle" font-size="38" font-weight="700" fill="#fff">' + v + '</text></g>').join('');
      const scaleSVG = '<g class="sc"><rect x="-290" y="-100" width="580" height="200" rx="22" fill="#fff" stroke="' + INK + '" stroke-width="6"/><text y="-56" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">คะแนน</text>' + [1, 2, 3, 4, 5].map((n, i) => '<g transform="translate(' + (-200 + i * 100) + ' 2)"><circle class="n' + n + '" r="36" fill="#F3EEE4" stroke="' + INK + '" stroke-width="5"/><text y="16" text-anchor="middle" font-size="46" font-weight="700" fill="' + INK + '">' + n + '</text></g>').join('') + '<text y="82" text-anchor="middle" font-size="30" font-weight="700" fill="#E5402F">ยิ่งดี → คะแนนยิ่งสูง</text></g>';
      const body = shopBack() + '<g class="bar"><rect x="-606" y="-56" width="1212" height="112" rx="18" fill="#fff" stroke="' + INK + '" stroke-width="7"/></g>' + seg4 + PERSON('ow', cast.owner) + PERSON('ld', cast.lead) + PERSON('ch', cast.chef) + tagBox('sm', 270, 62, '#fff', '= 100 แต้ม ✔', 34) + scaleSVG;
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['ow', 'ld', 'ch'].forEach((k) => (this[k] = new R.Person(host, k))); ['bar', 's0', 's1', 's2', 's3', 'sm', 'sc', 'n1', 'n2', 'n3', 'n4', 'n5'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, ld = this.ld, ch = this.ch, x0 = 760, by = 330, ts = [C.p, C.n, C.m, C.k], cum = [0, 40, 70, 90];
      put(this.bar, x0 + 600, by, 1, 0, t, C.p - 1.0);
      [0, 1, 2, 3].forEach((i) => { const v = this.SEG[i][1], u = seg(t, ts[i] - 0.1, ts[i] + 0.45), fall = 1 - eob(Math.min(1, u), 1.4), e = this['s' + i];
        e.setAttribute('transform', 'translate(' + (x0 + cum[i] * 12 + v * 6) + ' ' + (by - fall * 240) + ')'); e.style.opacity = seg(t, ts[i] - 0.1, ts[i]).toFixed(2); });
      // owner (profit), lead (new customers), chef (kitchen load) each point up at their part of the bar
      const pu = (a, b) => sg(t, a, a + 0.4) * (1 - sg(t, b, b + 0.4));
      stand(ow, 950, 1, t, 0); arm(ow, pu(C.p - 0.5, C.p + 1.0), 115, -330); ow.look(0.8, 0.5); ow.face('smile', 0, 0);
      stand(ld, 1380, 1, t, 1); arm(ld, pu(C.n - 0.5, C.n + 1.0), 115, -330); ld.look(0.8, 0.5); ld.face('smile', 0, 0);
      stand(ch, 1850, 1, t, 2); arm(ch, pu(C.k - 0.5, C.k + 1.0), 100, -330); ch.look(0.8, 0.5); ch.face('smile', 0, 0);
      put(this.sm, 1560, 215, 1, 2, t, C.sum - 0.2);
      put(this.sc, 1100, V ? 130 : 165, 1, -1, t, C.scale - 0.2);
      [1, 2, 3, 4, 5].forEach((n, i) => { this['n' + n].setAttribute('fill', t > C.high - 0.3 + i * 0.12 ? ['#F7C6BD', '#F7E1BD', '#F5EDB0', '#CFE8C0', '#9ED7A6'][i] : '#F3EEE4'); });
      camSet(this, t, [[0, 1360, 440, 1.3], [14, 1360, 440, 1.3]], [[0, 1050, 627, 1.2], [C.n - 0.6, 1300, 627, 1.2], [C.m - 0.4, 1650, 627, 1.2], [C.k - 0.6, 1800, 627, 1.2], [C.k + 1.0, 1800, 627, 1.2], [C.sum - 0.5, 1360, 627, 0.88], [C.scale + 0.3, 1360, 627, 0.88], [C.scale + 0.9, 1250, 627, 1.2], [14, 1250, 627, 1.2]]);
    },
  };

  // =========================================================================================== 3 score: each scores alone, average, 4 x 0.40 = 1.6, then 3.3
  CF.scenes.score = {
    init(host, api) {
      const T = HEARD(api, 'score'), W = api.W, H = api.H;
      this.C = { alone: T('ประเมินแยก', 'แต่ละคน'), avg: T('ค่อยเฉลี่ย'), res: T('ทางรับจอง', 'รับจอง'), four: T('กำไรสี่', 'สี่'), x: T('คูณน้ำหนัก', 'คูณ'), w: T('สี่สิบเปอร์เซ็นต์', 'สี่สิบ'), one6: T('หนึ่งจุดหก', 'จุดหก'), others: T('รวมกับเกณฑ์อื่น', 'เกณฑ์อื่น'), name: T('ตารางตัดสินใจ'), weighted: T('ถ่วงน้ำหนัก') };
      const hdr = [['กำไร', '40%'], ['ลูกค้าใหม่', '30%'], ['ใช้เงินน้อย', '20%'], ['เบาครัว', '10%'], ['รวม', '']], cx = [-225, -75, 75, 225, 375];
      const board = '<g class="bd"><rect x="-450" y="-100" width="900" height="250" rx="20" fill="#fff" stroke="' + INK + '" stroke-width="6"/><path d="M-300 -100 V150 M-450 -20 H450" stroke="' + INK + '" stroke-width="3" opacity=".35"/>' +
        hdr.map(([n, p], i) => '<text x="' + cx[i] + '" y="' + (p ? -62 : -42) + '" text-anchor="middle" font-size="25" font-weight="700" fill="' + INK + '">' + n + '</text>' + (p ? '<text x="' + cx[i] + '" y="-34" text-anchor="middle" font-size="25" font-weight="700" fill="#5A6270">' + p + '</text>' : '')).join('') +
        '<text x="-375" y="70" text-anchor="middle" font-size="28" font-weight="700" fill="' + INK + '">รับจอง</text><text class="c4" x="-190" y="40" text-anchor="middle" font-size="58" font-weight="700" fill="' + INK + '" opacity="0">4</text>' +
        '<text class="cx" x="-188" y="92" text-anchor="middle" font-size="31" font-weight="700" fill="#E5402F" opacity="0">×0.40</text><text class="ce" x="-188" y="137" text-anchor="middle" font-size="36" font-weight="700" fill="#E5402F" opacity="0" dx="0">= 1.6</text>' +
        [75 - 150, 75, 225].map((x, i) => '<text class="d' + i + '" x="' + x + '" y="72" text-anchor="middle" font-size="48" font-weight="700" fill="#B9AFA2">…</text>').join('') + '<text class="tot" x="375" y="75" text-anchor="middle" font-size="62" font-weight="700" fill="#B9AFA2">?</text></g>';
      const body = shopBack({ windows: [330, 1500, 2300] }) + PERSON('ch', cast.chef) + PERSON('ld', cast.lead) + board + PERSON('ow', cast.owner) + [0, 1, 2].map((i) => S.sticky('nt' + i, '#FFE680')).join('') + '<g class="bx">' + R.box(120, 80, '#D9A86C') + '</g>' + tagBox('bl', 130, 46, '#fff', 'เฉลี่ย', 28) + tagBox('av', 240, 70, '#E3F3EA', 'กำไร = 4', 38) + tagBox('wn', 560, 62, '#FFE680', 'Weighted Decision Matrix', 30) + tagBox('rl', 200, 50, '#E3F3EA', 'ทางรับจอง', 30);
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['ch', 'ld', 'ow'].forEach((k) => (this[k] = new R.Person(host, k))); ['nt0', 'nt1', 'nt2', 'bx', 'bl', 'av', 'bd', 'c4', 'cx', 'ce', 'd0', 'd1', 'd2', 'tot', 'wn', 'rl'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, BX = 1130, bxY = FLOOR - 4, px = [750, 1010];
      const people = [this.ch, this.ld]; const owW = sg(t, 2.4, 3.6), oX = lerp(1270, 1630, owW), mvO = owW > 0 && owW < 1;
      put(this.bx, BX, bxY, 1, 0, t, C.avg - 0.6); put(this.bl, BX, bxY - 40, 1, 0, t, C.avg - 0.5);
      // three people write a note each, then drop them into the "average" box
      const roles = [[this.ch, 750, 1, 'ch'], [this.ld, 1010, 1, 'ld'], [this.ow, null, 1, 'ow']];
      roles.forEach(([p, x, fl], i) => {
        const wr = Math.sin(t * 5 + i) * 0.5 + 0.5, drop = sg(t, C.avg - 0.1 + i * 0.15, C.avg + 0.8 + i * 0.15), xx = x === null ? oX : x;
        if (x === null) { p.place(xx, FLOOR, { flip: 1, bob: mvO ? hop(t, 3) : bob(t, 3) }); p.walk(mvO ? t * 11 + 3 : 0, mvO ? 26 : 0); L.swing(p, t, 3, mvO); } else stand(p, xx, fl, t, i);
        const writing = t < C.avg - 0.1 + i * 0.15 || false;
        let hand;
        if (t < C.avg + 0.8 + i * 0.15) { hand = p.reach(1, 62 + (writing ? 8 * wr : 0), -170 - (writing ? 6 * wr : 0), 1); }
        else if (x === null && t >= C.res - 0.4) { const cell = [1695, 585], pt = sg(t, C.res - 0.3, C.res + 0.3); const base = p.toW(56, -110); L.P(p, 1, lerp(base[0], cell[0], pt), lerp(base[1], cell[1], pt), 1); }
        else p.reach(1, 56, -110, 1);
        const nt = this['nt' + i], hh = p.toW(62, -170), nx = lerp(hh[0] + 18, BX, drop), ny = lerp(hh[1] - 22, bxY - 90, drop) - 110 * Math.sin(drop * Math.PI);
        put(nt, nx, ny, 0.8, (i - 1) * 8 * (1 - drop), t, C.alone - 0.4 + i * 0.15); if (drop >= 1) nt.style.opacity = 0;
        p.look(0.8, 0.3); p.face('smile', 0, 0); });
      put(this.av, BX, 560, 1, -2, t, C.avg + 1.1);
      // the board: only the booking row's profit cell is being worked out
      const BXc = 1980, BYc = 520; put(this.bd, BXc, BYc, 1, 0, t, C.res - 0.5);
      this.c4.setAttribute('opacity', seg(t, C.four - 0.1, C.four + 0.2).toFixed(2)); this.cx.setAttribute('opacity', seg(t, C.w - 0.3, C.w).toFixed(2));
      this.ce.setAttribute('opacity', seg(t, C.one6 - 0.1, C.one6 + 0.2).toFixed(2));
      const fin = t > C.others + 0.5; this.tot.setAttribute('fill', fin ? '#E5402F' : '#B9AFA2'); this.tot.textContent = fin ? '3.3' : '?';
      [this.d0, this.d1, this.d2].forEach((e, i) => e.setAttribute('fill', t > C.others + i * 0.15 ? '#5A6270' : '#B9AFA2'));
      put(this.wn, BXc, 322, 1, -1, t, C.name - 0.2); put(this.rl, BXc - 190, 394, 1, -2, t, C.res - 0.3);
      camSet(this, t, [[0, 1520, 540, 1.0], [C.res - 0.3, 1520, 540, 1.0], [C.four - 0.4, 1980, 560, 1.7], [14, 1980, 560, 1.7]], [[0, 760, 627, 1.1], [C.avg - 0.2, 930, 627, 1.1], [C.res - 0.5, 1300, 627, 1.1], [C.four - 0.4, 1950, 627, 1.1], [14, 1950, 627, 1.1]]);
    },
  };

  // =========================================================================================== 4 total: three totals, then "do they all come to collect?"
  CF.scenes.total = {
    init(host, api) {
      const T = HEARD(api, 'total'), W = api.W, H = api.H;
      this.C = { a: T('รับจองได้สามจุดสาม', 'รับจองได้'), b: T('ชุดมื้อด่วนสามจุดหนึ่ง', 'ชุดมื้อด่วน'), c: T('ส่งออฟฟิศสามจุดศูนย์', 'ส่งออฟฟิศ'), but: T('แต่คะแนนกำไร', 'แต่คะแนน'), on: T('ตั้งอยู่บนอะไร', 'บนอะไร'), know: T('เรารู้หรือยัง', 'รู้หรือยัง'), come: T('จะมารับครบ', 'มารับครบ') };
      const body = shopBack({ windows: [330, 1850, 2500] }) + chartSVG('ch') + PERSON('ow', cast.owner) + PERSON('cf', cast.chef) + PERSON('ld', cast.lead) + L.table('tb', 560) + [0, 1, 2].map((i) => tagBox('sl' + i, 100, 56, '#fff', 'จอง', 26)).join('') + tagBox('pk', 330, 66, '#FFE680', 'มารับจริง?', 34) + bubbleQ('qm');
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['ow', 'cf', 'ld'].forEach((k) => (this[k] = new R.Person(host, k))); ['ch', 'tb', 'sl0', 'sl1', 'sl2', 'pk', 'qm'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, cf = this.cf, ld = this.ld;
      put(this.ch, 1150, 330, 1, 0, t, 0.05);
      const sh = [seg(t, C.a - 0.3, C.a + 0.9), seg(t, C.b - 0.3, C.b + 0.9), seg(t, C.c - 0.3, C.c + 0.9)].map(eo);
      chartSet(this.host, 'ch', [3.3, 3.1, 3.0], sh, t > C.c + 1.2 ? 0 : -1); fade(this.ch, t, C.on + 0.3, C.on + 0.7);
      stand(ow, 620, 1, t, 0); if (V) ow.show(0); arm(ow, sg(t, C.a - 0.4, C.a + 0.2) * (1 - sg(t, C.but - 0.3, C.but + 0.2)), 125, -300); ow.look(0.9, 0.4); ow.face('smile', 0, 0);
      stand(cf, 1640, t > C.on - 0.3 ? 1 : -1, t, 1); if (V) cf.show(seg(t, C.on - 0.5, C.on - 0.1)); cf.look(t > C.on - 0.3 ? 0.9 : -0.9, 0.2); cf.face('flat', 0, 0);
      put(this.tb, 2250, FLOOR - 150, 1, 0, 99, 0); op(this.tb, 1); const top = FLOOR - 150 - 24;
      [0, 1, 2].forEach((i) => put(this['sl' + i], 2040 + i * 110, top - 28 - i * 3, 1, (i - 1) * 5, t, C.but - 0.2 + i * 0.1));
      put(this.pk, 2200, 400, 1, -2, t, C.on - 0.2);
      const tap = sg(t, C.know - 0.3, C.know + 0.3) * (1 - sg(t, C.come + 0.9, C.come + 1.4)), pulse = t > C.know ? 12 * Math.abs(Math.sin(t * 7)) : 0, base = ld.toW(56, -110);
      stand(ld, 1940, 1, t, 2); L.P(ld, 1, lerp(base[0], 2045, tap), lerp(base[1], top - 8 - pulse * tap, tap), 1); ld.look(0.9, 0.3); ld.face('smile', 0, 0);
      put(this.qm, 2150, 300 + bob(t, 6) * 2, 1, 6, t, C.know + 0.2);
      camSet(this, t, [[0, 1150, 520, 1.45], [C.on - 0.6, 1150, 520, 1.45], [C.on + 0.3, 2300, 540, 1.25], [14, 2300, 540, 1.25]], [[0, 1150, 627, 1.25], [C.on - 0.6, 1150, 627, 1.25], [C.on + 0.3, 2050, 627, 1.1], [14, 2050, 627, 1.1]]);
    },
  };

  // =========================================================================================== 5 flip: change only profit 4 -> 3 and the lunch set moves ahead
  CF.scenes.flip = {
    init(host, api) {
      const T = HEARD(api, 'flip'), W = api.W, H = api.H;
      this.C = { cut: T('ลองลดคะแนนกำไร', 'ลดคะแนนกำไร'), from: T('จากสี่'), to: T('เป็นสาม'), left: T('ยอดรับจองเหลือ', 'เหลือสอง'), nine: T('สองจุดเก้า', 'จุดเก้า'), lead: T('ชุดมื้อด่วนขึ้นนำ', 'ขึ้นนำ'), nodec: T('ไม่ได้ฟันธง'), point: T('ต้องไปพิสูจน์', 'พิสูจน์'), which: T('สมมติฐานไหน', 'สมมติฐาน') };
      const cell = '<g class="cell"><rect x="-110" y="-76" width="220" height="152" rx="16" fill="#E3F3EA" stroke="' + INK + '" stroke-width="6"/><text y="-34" text-anchor="middle" font-size="26" font-weight="700" fill="' + INK + '">กำไร ของรับจอง</text><text class="num" y="46" text-anchor="middle" font-size="76" font-weight="700" fill="' + INK + '">4</text></g>';
      const body = shopBack({ windows: [330, 1500, 2300] }) + chartSVG('fc') + cell + tagBox('eq', 500, 70, '#FFF4E3', '3.3 − 0.4 = 2.9', 44) + tagBox('hy', 380, 66, '#FFE680', 'สมมติฐาน: มารับครบ?', 28) + L.emoji('sp', '✨', 110) + PERSON('ow', cast.owner) + PERSON('ld', cast.lead) + bubbleQ('qm');
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body)); this.svg = q(host, 'svg.w'); this.host = host;
      ['ow', 'ld'].forEach((k) => (this[k] = new R.Person(host, k))); ['fc', 'cell', 'num', 'eq', 'hy', 'sp', 'qm'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, ld = this.ld;
      put(this.fc, V ? 1250 : 1500, V ? 300 : 330, 1, 0, t, 0.05);
      const dn = K.eio(seg(t, C.left - 0.2, C.nine + 0.2)), v0 = lerp(3.3, 2.9, dn);
      chartSet(this.host, 'fc', [dn > 0.98 ? 2.9 : v0, 3.1, 3.0], [1, 1, 1], dn > 0.98 ? 1 : 0);
      // the owner holds the profit-cell card and swaps 4 for 3 (only that cell)
      put(this.cell, V ? 1045 : 990, 600, 1, -2, t, C.cut - 0.4); const sw = t > C.to - 0.05; this.num.textContent = sw ? '3' : '4'; this.num.setAttribute('fill', sw ? '#E5402F' : INK);
      const pop = 1 + 0.14 * Math.exp(-(t - (C.to - 0.05)) * 4) * (t > C.to - 0.05 ? Math.abs(Math.sin((t - (C.to - 0.05)) * 8)) : 0); this.cell.setAttribute('transform', this.cell.getAttribute('transform') + ' scale(' + pop.toFixed(3) + ')'); if (!V) fade(this.cell, t, C.nodec - 1.1, C.nodec - 0.6);
      stand(ow, V ? 835 : 780, 1, t, 0); { const base = ow.toW(56, -110), u = sg(t, C.cut - 0.4, C.cut + 0.2); L.P(ow, 1, lerp(base[0], V ? 930 : 875, u), lerp(base[1], 620, u), 1); } ow.look(0.9 + (t > C.nodec ? 0.5 * Math.sin(t * 2.6) : 0), 0.2); ow.face(sw ? 'worry' : 'flat', sw ? 1 : 0, 0);
      put(this.eq, V ? 1250 : 1500, V ? 85 : 110, 1, 2, t, C.left - 0.2);
      put(this.sp, V ? 1055 : 1000, 500, 1, 8, t, C.to + 0.05); fade(this.sp, t, C.to + 0.7, C.to + 1.0);
      // the lead looks at the new order; the hypothesis tag; a question mark
      stand(ld, V ? 1745 : 2020, -1, t, 1); { const g = sg(t, C.nodec - 0.2, C.nodec + 0.4) * (1 - sg(t, C.point - 0.2, C.point + 0.3)), wv = Math.sin(t * 4.5); arm(ld, g, 105 + 12 * wv, -200 - 25 * wv); } ld.look(-0.9 + 0.25 * Math.sin(t * 2.2), 0.3); ld.face('flat', 1, 0);
      put(this.hy, V ? 1400 : 2100, (V ? 570 : 250) + 6 * Math.sin(t * 3), 1, -2 + 1.5 * Math.sin(t * 2), t, C.point - 0.2); put(this.qm, V ? 1745 : 2020, 360 + bob(t, 6) * 2, 0.9, 5, t, C.which - 0.1);
      camSet(this, t, [[0, 1330, 450, 1.4], [C.nodec - 1.0, 1330, 450, 1.4], [C.nodec - 0.2, 1700, 450, 1.4], [14, 1700, 450, 1.4]], [[0, 1300, 627, 1.0], [14, 1300, 627, 1.0]]);
    },
  };

  // =========================================================================================== 6 close: a small trial, the chef raises a hand before "open", next episode
  CF.scenes.close = {
    init(host, api) {
      const T = HEARD(api, 'close'), W = api.W, H = api.H;
      this.C = { trial: T('ลองรับจองวงเล็ก', 'วงเล็ก'), got: T('มารับ'), left: T('ของเหลือ'), prof: T('และกำไร', 'กำไร'), again: T('กลับมาให้คะแนนใหม่', 'ให้คะแนนใหม่'), before: T('ก่อนกดเปิด', 'กดเปิด'), chef: T('หัวหน้าครัวขอคิด', 'ขอคิด'), fail: T('วันที่แผนพัง', 'แผนพัง'), ep: T('ตอนหน้า'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      const rows = ['มารับจริง', 'ของเหลือ', 'กำไร'].map((n, i) => '<g transform="translate(-120 ' + (-6 + i * 46) + ')"><rect class="bx' + i + '" x="0" y="-20" width="30" height="30" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path class="tk' + i + '" d="M5 -5 L13 4 L27 -18" fill="none" stroke="#2B7A4B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0"/><text class="r' + i + '" x="46" y="4" font-size="30" font-weight="700" fill="' + INK + '" opacity="0">' + n + '</text></g>').join('');
      const cl = '<g class="cl"><rect x="-170" y="-110" width="340" height="210" rx="20" fill="#fff" stroke="' + INK + '" stroke-width="6"/><text y="-62" text-anchor="middle" font-size="32" font-weight="700" fill="' + INK + '">รับจองวงเล็ก</text>' + rows + '</g>';
      const ph = '<g class="ph"><rect x="-70" y="-110" width="140" height="220" rx="22" fill="' + INK + '"/><rect x="-60" y="-96" width="120" height="192" rx="12" fill="#fff"/><rect class="btn" x="-50" y="30" width="100" height="46" rx="10" fill="#2B7A4B"/><text y="62" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">เปิดรับจอง</text><text y="-20" text-anchor="middle" font-size="26" font-weight="700" fill="' + INK + '">รับจอง</text></g>';
      const body = shopBack({ windows: [330, 1900, 2750] }) + PERSON('ow', cast.owner) + PERSON('ch', cast.chef) + L.table('tb', 700) + cl + ph + L.emoji('stop', '✋', 110) + bubbleQ('qm');
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body) + '<div class="endc" style="position:absolute;inset:0;background:rgba(243,238,228,.97);opacity:0"></div>' + KIT.nextCard(H > W, 'cl-next', 'Pre-mortem', 'คิดย้อนจากวันที่มัน “ไปไม่รอด” ก่อนเริ่มจริง') + KIT.siteBlock(H > W, 'Decision Analysis'));
      this.svg = q(host, 'svg.w'); this.host = host; ['ow', 'ch'].forEach((k) => (this[k] = new R.Person(host, k)));
      ['cl', 'ph', 'btn', 'stop', 'qm', 'tb', 'endc', 'r0', 'r1', 'r2', 'tk0', 'tk1', 'tk2'].forEach((c) => (this[c] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, ch = this.ch, out = C.ep - 0.5;
      put(this.tb, 1350, FLOOR - 150, 1, 0, 99, 0); op(this.tb, 1); const top = FLOOR - 150 - 24;
      put(this.cl, 1085, 470, 1, -1, t, C.trial - 0.4);
      [C.got, C.left, C.prof].forEach((tt, i) => { this['r' + i].setAttribute('opacity', seg(t, tt - 0.2, tt + 0.1).toFixed(2)); this['tk' + i].setAttribute('opacity', seg(t, tt + 0.2, tt + 0.4).toFixed(2)); });
      put(this.ph, 1460, top - 90, 0.8, 2, t, C.before - 0.8);
      // the owner's finger goes toward the "open" button and stops when the chef raises a hand
      const reach = sg(t, C.before - 0.4, C.before + 0.7) * (1 - sg(t, C.chef + 0.6, C.chef + 1.1)), stopH = sg(t, C.chef - 0.3, C.chef + 0.4), base = ow.toW(56, -110);
      stand(ow, 1330, 1, t, 0); L.P(ow, 1, lerp(base[0], 1440, reach), lerp(base[1], top - 40, reach), 1); ow.look(0.9, t > C.chef ? 0.3 : 0.1); ow.face(t > C.fail ? 'worry' : 'smile', t > C.fail ? 1 : 0, 0);
      stand(ch, 1760, -1, t, 1); ch.reach(1, lerp(56, 120, stopH), lerp(-110, -310, stopH), 1); ch.look(-0.9, 0.2); ch.face('flat', stopH > 0.5 ? 1 : 0, 0);
      put(this.stop, 1700, 350 + bob(t, 4) * 2, 1, -6, t, C.chef + 0.1); fade(this.stop, t, C.ep - 0.6, C.ep - 0.3);
      this.btn.setAttribute('fill', t > C.chef ? '#8A8F99' : '#2B7A4B');
      put(this.qm, 1400, FLOOR - 470 + bob(t, 6) * 2, 1, 5, t, C.fail + 0.2); fade(this.qm, t, C.ep - 0.6, C.ep - 0.3);
      camSet(this, t, [[0, 1400, 560, 1.3], [14, 1400, 560, 1.3]], [[0, 1360, 627, 1.1], [14, 1360, 627, 1.1]]);
      this.endc.style.opacity = seg(t, out, out + 0.3).toFixed(2);
      KIT.endRender(this.host, t, V, C.ep - 0.1, C.see < 1 ? C.nm - 0.8 : C.see, C.nm);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
