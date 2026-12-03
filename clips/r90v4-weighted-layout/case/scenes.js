/* Weighted Decision Matrix, episode 16 — LAYOUT-FOCUS PROTOTYPE v1 (same voice, script and numbers as the 90-second remake; only the picture is redesigned).
   The two ratios are composed separately (not one scene zoomed or cropped): flat screen coordinates, no camera, one focus per beat.
   16:9  horizontal: the chart / table / option list sits on the left, the one thing being spoken about is large on the right; earlier items dim.
   9:16  vertical: short issue title on top, the thing being explained large in the middle, result or decision at the bottom; one value / formula / option at a time.
   People (locked central cast, rig27.js) appear only while they act or react; no shop drawing; accent colour only on spoken data.
   Numbers only from the brief: 40+30+20+10 = 100, scale 1 to 5, 4 x 0.40 = 1.6, totals 3.3 / 3.1 / 3.0, 3.3 - 0.4 = 2.9 < 3.1. */
(() => {
  const L = window.L27, { CF, K, R, S, INK, seg, lerp, sg, put, HEARD, svgOpen, q } = L, KIT = window.KIT;
  const PERSON = R.personSVG, cast = window.CAST, eob = K.eob;
  const COL = { p: '#2B7A4B', n: '#245FA6', m: '#C7791A', k: '#6B3FA0' }, FIL = { p: '#DDF0E4', n: '#DCE8F7', m: '#F8E7CC', k: '#E6DDF1' };
  const RED = '#E5402F', GREY = '#8A8F99', MUTE = '#5A6270', NAMES = ['รับจอง', 'ชุดมื้อด่วน', 'ส่งออฟฟิศ'], BARCOL = ['#BFE5CC', '#FFE680', '#BFD6F2'];
  const CRIT = [['p', 'กำไร', 40], ['n', 'ลูกค้าใหม่', 30], ['m', 'ใช้เงินน้อย', 20], ['k', 'เบาภาระครัว', 10]];
  // ---------------------------------------------------------------- tiny drawing helpers (origin of every group = its visual centre)
  const G = (cls, inner) => '<g class="' + cls + '" style="opacity:0">' + inner + '</g>';
  const TX = (str, fs, fill, anchor, cls) => '<text ' + (cls ? 'class="' + cls + '" ' : '') + 'text-anchor="' + (anchor || 'middle') + '" y="' + (fs * 0.35).toFixed(1) + '" font-size="' + fs + '" font-weight="700" fill="' + (fill || INK) + '">' + str + '</text>';
  const RC = (w, h, fill, stroke, sw, rx, cls, ax) => '<rect ' + (cls ? 'class="' + cls + '" ' : '') + 'x="' + (ax === undefined ? -w / 2 : ax) + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="' + (rx === undefined ? 20 : rx) + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="' + (sw === undefined ? 6 : sw) + '"/>';
  const GT = (cls, str, fs, fill, anchor) => G(cls, TX(str, fs, fill, anchor));
  const setTxt = (el, s) => { const n = el.querySelector('text'); if (n.textContent !== s) n.textContent = s; };
  const pl = (el, x, y, s, r) => el.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + (s || 1).toFixed(3) + ') rotate(' + (r || 0) + ')');
  const vis = (el, v) => { el.style.opacity = Math.max(0, Math.min(1, v)).toFixed(2); };
  const pop = (el, x, y, s, r, t, t0) => put(el, x, y, s || 1, r || 0, t, t0);
  const out = (el, t, a, b) => { el.style.opacity = (+el.style.opacity * (1 - seg(t, a, b))).toFixed(2); };      // fade out between a and b
  const dim = (el, f) => { el.style.opacity = (+el.style.opacity * f).toFixed(2); };
  const crown = (cls) => G(cls, '<path d="M-26 14 L-30 -18 L-12 -2 L0 -28 L12 -2 L30 -18 L26 14 Z" fill="#FFC21A" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>');
  const shadow = (cls, w) => '<ellipse class="' + cls + '" rx="' + w + '" ry="14" fill="rgba(29,36,48,.10)" style="opacity:0"/>';
  const chip = (cls, w, h, fill, stroke, str, fs, tc) => G(cls, RC(w, h, fill, stroke, 7, h / 2) + TX(str, fs, tc || stroke));
  const arm = (p, u, ax, ay) => p.reach(1, lerp(56, ax, u), lerp(-110, ay, u), 1);
  const bobv = (t, k) => Math.sin(t * 2.1 + k) * 2.5;
  // one chart row: name (start-anchored at 0), bar from bx, value after the bar; values set in render
  const rowSVG = (cls, name, fs, bh, bx, fill) => G(cls, TX(name, fs, INK, 'start') + RC(0, bh, fill, INK, 6, 12, cls + 'b', bx) + TX('', fs + 14, INK, 'start', cls + 'v'));
  const rowSet = (host, cls, bx, w, val, fs, txt) => {
    const b = q(host, '.' + cls + 'b'), v = q(host, '.' + cls + 'v'); b.setAttribute('x', bx); b.setAttribute('width', Math.max(0, w).toFixed(1)); b.setAttribute('stroke-width', w < 4 ? 0 : 6);
    v.setAttribute('x', (bx + w + 18).toFixed(1)); v.textContent = txt === undefined ? val : txt;
  };
  const ARROW = (cls, x0, x1, y, col, sw) => '<g class="' + cls + '" style="opacity:0"><path d="M' + x0 + ' ' + y + ' H' + (x1 - 6) + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round" fill="none"/><path d="M' + (x1 - 44) + ' ' + (y - 34) + ' L' + x1 + ' ' + y + ' L' + (x1 - 44) + ' ' + (y + 34) + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>';
  const person = (host, k) => new R.Person(host, k);
  const standP = (p, x, y, s, flip, t, k, v) => { p.place(x, y, { s, flip, bob: bobv(t, k || 0) }); p.walk(0, 0); L.rest(p, 0); p.show(v === undefined ? 1 : v); };
  const mount = (self, host, W, H, body) => { host.insertAdjacentHTML('beforeend', svgOpen(self, W, H, body)); self.svg = q(host, 'svg.w'); self.host = host; };
  const grab = (self, host, list) => list.forEach((c) => (self[c] = q(host, '.' + c)));

  // =========================================================================================== 1 open: one decision, two winners, no shared measure
  CF.scenes.open = {
    init(host, api) {
      const T = HEARD(api, 'open'), W = api.W, H = api.H, V = H > W;
      this.C = { mine1: T('ของผมชนะถ้าวัดลูกค้าใหม่', 'ลูกค้าใหม่'), mine2: T('วัดกำไร'), notry: T('ยังไม่ทันลอง'), team: T('ทั้งทีมก็ได้ผู้ชนะ', 'ผู้ชนะ'), each: T('คนละทาง'), nodeal: T('ยังไม่ตกลง'), what: T('จะวัดอะไร', 'วัดอะไร') };
      const cw = V ? 920 : 800, fills = ['#E3F3EA', '#FFF4E3', '#E3EEFA'];
      const body = GT('ttl', 'เลือกทางไหน?', V ? 104 : 112, INK, V ? 'middle' : 'start') + NAMES.map((n, i) => G('c' + i, RC(cw, 190, fills[i], INK, 6, 24, 'cr' + i) + TX(n, V ? 70 : 66, INK) + G('qm' + i, TX('?', 120, GREY, 'middle')))).join('') +
        crown('w0') + crown('w2') + shadow('sh', 120) + PERSON('ld', cast.lead) + PERSON('ch', cast.chef) + chip('b1', V ? 440 : 440, 120, '#DCE8F7', COL.n, 'ลูกค้าใหม่', 66) + chip('b2', 360, 120, '#DDF0E4', COL.p, 'กำไร', 66) +
        GT('wn', 'ผู้ชนะคนละทาง', V ? 92 : 84, INK) + GT('wh', 'วัดอะไร?', V ? 150 : 230, RED);
      mount(this, host, W, H, body); this.ld = person(host, 'ld'); this.ch = person(host, 'ch');
      grab(this, host, ['ttl', 'c0', 'c1', 'c2', 'cr0', 'cr1', 'cr2', 'qm0', 'qm1', 'qm2', 'w0', 'w2', 'sh', 'b1', 'b2', 'wn', 'wh']);
    },
    render(t) {
      const C = this.C, V = this.V, tA = C.mine1, tB = C.mine2, tN = C.nodeal;
      pop(this.ttl, V ? 540 : 130, V ? 200 : 150, 1, 0, t, 0.1);
      const cx = V ? 540 : 500, cy = V ? [480, 710, 940] : [330, 560, 790];
      const e2 = sg(t, tA - 0.5, tA - 0.1) * (1 - sg(t, tB - 0.5, tB - 0.1)), e0 = sg(t, tB - 0.5, tB - 0.1) * (1 - sg(t, tN - 0.3, tN + 0.1)), em = [e0, 0, e2], anyE = Math.max(e0, e2);
      [0, 1, 2].forEach((i) => { const c = this['c' + i]; pop(c, cx, cy[i], 1 + 0.05 * em[i], 0, t, 0.15 + i * 0.12); dim(c, lerp(1, 0.45, anyE * (1 - em[i]))); this['cr' + i].setAttribute('stroke-width', 6 + 6 * em[i]);
        const qm = this['qm' + i]; pl(qm, V ? 370 : 300, 0, 1, 0); vis(qm, seg(t, tN + 0.1 + i * 0.12, tN + 0.4 + i * 0.12) * 0.9); });
      const crX = cx - (V ? 400 : 330);
      pop(this.w2, crX + 40, cy[2] - 84, 1.3, -8, t, tA - 0.2); out(this.w2, t, C.team + 0.2, C.team + 0.5); dim(this.w2, lerp(1, 0.5, 1 - e2));
      pop(this.w0, crX + 40, cy[0] - 84, 1.3, -8, t, tB - 0.2); out(this.w0, t, C.team + 0.2, C.team + 0.5);
      // the one speaker at a time: lead for "new customers", chef for "profit"
      const px = V ? 300 : 1450, py = V ? 1740 : 930, fl = V ? 1 : -1, bx = V ? 650 : 1450, by = V ? 1440 : 440;
      this.sh.setAttribute('transform', 'translate(' + px + ' ' + (py + 6) + ')'); vis(this.sh, seg(t, tA - 0.6, tA - 0.3) * (1 - seg(t, C.team - 0.4, C.team - 0.1)));
      const vL = seg(t, tA - 0.6, tA - 0.3) * (1 - seg(t, tB - 0.6, tB - 0.3)), vC = seg(t, tB - 0.6, tB - 0.3) * (1 - seg(t, C.team - 0.4, C.team - 0.1));
      standP(this.ld, px, py, 1, fl, t, 3, vL); arm(this.ld, sg(t, tA - 0.4, tA + 0.2), 100, -330); this.ld.look(-0.5, 0.2); this.ld.face('open', 0, 0);
      standP(this.ch, px, py, 1, fl, t, 2, vC); arm(this.ch, sg(t, tB - 0.4, tB + 0.2), 100, -330); this.ch.look(-0.5, 0.2); this.ch.face('open', 0, 0);
      pop(this.b1, bx, by, 1, 2, t, tA - 0.2); out(this.b1, t, tB - 0.6, tB - 0.3); pop(this.b2, bx, by, 1, -2, t, tB - 0.2); out(this.b2, t, C.team - 0.4, C.team - 0.1);
      // result: winners differ, nobody agreed what to measure
      pop(this.wn, V ? 540 : 1450, V ? 1420 : 650, 1, 0, t, C.team - 0.1); pop(this.wh, V ? 540 : 1450, V ? 1610 : 460, 1, 0, t, C.what - 0.3);
      if (!V) pl(this.wn, 1450, 650, 1, 0), pop(this.wn, 1450, 650, 1, 0, t, C.team - 0.1), pop(this.wh, 1450, 480, 1, 0, t, C.what - 0.3);
    },
  };

  // =========================================================================================== 2 weights: 40 / 30 / 20 / 10, sum 100, scale 1-5
  CF.scenes.weights = {
    init(host, api) {
      const T = HEARD(api, 'weights'), W = api.W, H = api.H, V = H > W;
      this.C = { p: T('กำไรสี่สิบ', 'กำไร'), n: T('ลูกค้าใหม่สามสิบ', 'ลูกค้าใหม่'), m: T('ใช้เงินน้อย'), k: T('เบาภาระครัว', 'เบาภาระ'), sum: T('รวมร้อยแต้ม', 'ร้อยแต้ม'), scale: T('หนึ่งถึงห้า', 'ตกลงว่า'), better: T('ยิ่งดี'), high: T('คะแนนยิ่งสูง', 'ยิ่งสูง') };
      let body = '';
      if (V) {
        body += GT('ttl', 'น้ำหนักแต่ละเกณฑ์', 92, INK) + CRIT.map(([k, n, w], i) => rowSVG('r' + i, n, 60, 150, 350, FIL[k])).join('') + GT('tot', 'รวม 100 แต้ม', 124, INK);
      } else {
        body += CRIT.map(([k, n, w], i) => G('s' + i, RC(380, w * 8.2, FIL[k], INK, 6, 0, 's' + i + 'r') + TX(n, 50, INK))).join('') + '<path class="pa" d="M0 0" stroke="#2B7A4B" stroke-width="8" fill="none" stroke-linecap="round" style="opacity:0"/>' + GT('num', '40%', 400, COL.p) + GT('tot', '100', 400, INK) + GT('unit', 'แต้ม', 120, INK, 'start') + '<path class="br" d="M120 130 H96 V950 H120" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round" style="opacity:0"/>';
      }
      body += [1, 2, 3, 4, 5].map((n) => G('sc' + n, '<circle r="' + (V ? 80 : 82) + '" fill="#FFF4E3" stroke="' + INK + '" stroke-width="7"/>' + TX(n, 96, INK))).join('') + ARROW('ar', 0, V ? 820 : 920, 0, INK, 9) + GT('b1', 'ยิ่งดี', V ? 118 : 90, INK) + GT('b2', 'คะแนนยิ่งสูง', V ? 118 : 90, INK);
      mount(this, host, W, H, body); grab(this, host, ['ttl', 'tot', 'unit', 'num', 'pa', 'br', 'ar', 'b1', 'b2', 'sc1', 'sc2', 'sc3', 'sc4', 'sc5', 'r0', 'r1', 'r2', 'r3', 's0', 's1', 's2', 's3']);
    },
    render(t) {
      const C = this.C, V = this.V, cues = [C.p, C.n, C.m, C.k], a = cues.filter((c) => t >= c - 0.15).length - 1, atScale = t >= C.scale - 0.3, atSum = t >= C.sum - 0.2 && !atScale;
      const sc = [1, 2, 3, 4, 5].map((n) => this['sc' + n]), sx0 = V ? 160 : 870, dx = V ? 190 : 190, sy = V ? 780 : 470;
      const scaleIn = (i) => pop(sc[i], sx0 + i * dx, sy, 1, 0, t, C.scale + i * 0.17);
      if (V) {
        setTxt(this.ttl, atScale ? 'ให้คะแนน 1 ถึง 5' : 'น้ำหนักแต่ละเกณฑ์'); pop(this.ttl, 540, 200, 1, 0, t, 0.1);
        const ys = [540, 840, 1140, 1440];
        CRIT.forEach(([k, n, w], i) => { const r = this['r' + i], u = sg(t, cues[i] - 0.2, cues[i] + 0.45); pop(r, 70, ys[i], 1, 0, t, cues[i] - 0.25);
          rowSet(this.host, 'r' + i, 350, w * 9.5 * u, '', 62, (u > 0.7 ? w + '%' : '')); q(r, '.r' + i + 'v').setAttribute('fill', COL[k]);
          dim(r, atScale || atSum ? (atScale ? 0 : 1) : (i === a ? 1 : 0.5)); out(r, t, C.scale - 0.35, C.scale - 0.05); });
        pop(this.tot, 540, atScale ? 1730 : 1710, atScale ? 0.62 : 1, 0, t, C.sum - 0.2); if (atScale) vis(this.tot, 0.75 * seg(t, C.sum - 0.2, C.sum + 0.1));
        [this.ar, this.b1, this.b2].forEach((e) => (e.style.opacity = 0));
        for (let i = 0; i < 5; i++) scaleIn(i);
        pop(this.ar, 130, 930, 1, 0, t, C.scale + 1.0); pop(this.b1, 540, 1060, 1, 0, t, C.better - 0.2); pop(this.b2, 540, 1210, 1, 0, t, C.high - 0.2);
        if (t >= C.scale - 0.3) this.sc5.querySelector('circle').setAttribute('fill', t > C.high - 0.2 ? '#FFE680' : '#FFF4E3');
      } else {
        const y0 = 130, hs = CRIT.map((c) => c[2] * 8.2); let cum = y0;
        CRIT.forEach(([k, n, w], i) => { const g = this['s' + i], H0 = hs[i], yc = cum + H0 / 2, u = sg(t, cues[i] - 0.2, cues[i] + 0.4); cum += H0;
          pl(g, 340, yc, 1, 0); vis(g, seg(t, cues[i] - 0.25, cues[i] - 0.05)); const r = g.querySelector('rect'); r.setAttribute('y', (-H0 / 2).toFixed(1)); r.setAttribute('height', (H0 * u).toFixed(1));
          g.querySelector('text').style.opacity = seg(t, cues[i] + 0.15, cues[i] + 0.4); r.setAttribute('stroke', i === a && !atSum && !atScale ? COL[k] : INK); r.setAttribute('stroke-width', i === a && !atSum && !atScale ? 14 : 6);
          dim(g, atSum || atScale ? (atScale ? 0.5 : 1) : (i === a ? 1 : 0.6)); });
        const ys = []; let c2 = y0; hs.forEach((h) => { ys.push(c2 + h / 2); c2 += h; });
        if (a >= 0 && !atSum && !atScale) { const k = CRIT[a][0], tt = cues[a], s = 0.85 + 0.15 * eob(seg(t, tt - 0.1, tt + 0.3), 1.8);
          setTxt(this.num, CRIT[a][2] + '%'); this.num.querySelector('text').setAttribute('fill', COL[k]); pop(this.num, 1260, 520, s, 0, 99, 0); out(this.num, t, C.sum - 0.3, C.sum - 0.05);
          this.pa.setAttribute('d', 'M540 ' + ys[a].toFixed(1) + ' C 700 ' + ys[a].toFixed(1) + ' 760 520 860 520'); this.pa.setAttribute('stroke', COL[k]); vis(this.pa, 0.85); } else { vis(this.num, 0); vis(this.pa, 0); }
        pop(this.tot, 1130, 500, 1, 0, t, C.sum - 0.2); out(this.tot, t, C.scale - 0.4, C.scale - 0.1); pop(this.unit, 1470, 600, 1, 0, t, C.sum + 0.1); out(this.unit, t, C.scale - 0.4, C.scale - 0.1);
        pop(this.br, 0, 0, 1, 0, t, C.sum - 0.2);
        for (let i = 0; i < 5; i++) scaleIn(i);
        [this.ar, this.b1, this.b2].forEach((e) => (e.style.opacity = 0));
        pop(this.ar, 790, 640, 1, 0, t, C.scale + 1.0); pop(this.b1, 1090, 790, 1, 0, t, C.better - 0.2); pop(this.b2, 1500, 790, 1, 0, t, C.high - 0.2);
        this.sc5.querySelector('circle').setAttribute('fill', t > C.high - 0.2 ? '#FFE680' : '#FFF4E3');
      }
    },
  };

  // =========================================================================================== 3 score: each person scores alone, average, 4 x 0.40 = 1.6, then the table
  CF.scenes.score = {
    init(host, api) {
      const T = HEARD(api, 'score'), W = api.W, H = api.H, V = H > W;
      this.C = { alone: T('ประเมินแยก', 'แต่ละคน'), avg: T('ค่อยเฉลี่ย'), res: T('ทางรับจอง', 'รับจอง'), four: T('กำไรสี่', 'สี่'), x: T('คูณน้ำหนัก', 'คูณ'), w: T('สี่สิบเปอร์เซ็นต์', 'สี่สิบ'), one6: T('หนึ่งจุดหก', 'จุดหก'), others: T('รวมกับเกณฑ์อื่น', 'เกณฑ์อื่น'), name: T('ตารางตัดสินใจ'), weighted: T('ถ่วงน้ำหนัก') };
      const fs = V ? 56 : 52, tw = V ? 920 : 760;
      let body = GT('ttl', 'ประเมินแยก แล้วเฉลี่ย', 88, INK, V ? 'middle' : 'start') + ['ch', 'ld', 'ow'].map((k, i) => shadow('sh' + i, 80) + PERSON(k, cast[{ ch: 'chef', ld: 'lead', ow: 'owner' }[k]])).join('') + [0, 1, 2].map((i) => S.sticky('nt' + i, '#FFE680')).join('') +
        G('avg', RC(V ? 800 : 560, V ? 300 : 320, '#fff', INK, 6, 24) + TX('เฉลี่ย', 60, MUTE) .replace('y="21.0"', 'y="' + (V ? -78 : -88) + '"') + TX('กำไร = 4', V ? 124 : 110, COL.p).replace('y="' + (124 * 0.35).toFixed(1) + '"', 'y="40"').replace('y="' + (110 * 0.35).toFixed(1) + '"', 'y="36"'));
      // table: header, four rows (profit highlighted), total row
      body += G('tb', '<rect x="' + -tw / 2 + '" y="-70" width="' + tw + '" height="140" rx="22" fill="#fff" stroke="' + INK + '" stroke-width="6" class="tbh"/>');
      body += CRIT.map(([k, n, w], i) => G('tr' + i, RC(tw, V ? 150 : 130, FIL[k], INK, 6, 22, 'trr' + i) + TX(n, fs, INK, 'start').replace('<text ', '<text x="' + (-tw / 2 + 36) + '" ') + TX(w + '%', fs - 4, MUTE, 'end', 'tw' + i).replace('<text ', '<text x="' + (V ? 170 : 150) + '" ') + TX('', fs + 22, INK, 'end', 'tv' + i).replace('<text ', '<text x="' + (tw / 2 - 36) + '" '))).join('');
      body += G('tt', RC(tw, V ? 150 : 130, '#fff', INK, 6, 22) + TX('รวม', fs + 4, INK, 'start').replace('<text ', '<text x="' + (-tw / 2 + 36) + '" ') + TX('?', fs + 40, GREY, 'end', 'ttv').replace('<text ', '<text x="' + (tw / 2 - 36) + '" '));
      body += GT('f4', '4', V ? 520 : 210, INK) + GT('fx', '×', V ? 210 : 190, INK) + GT('fw', '0.40', V ? 230 : 210, COL.p) + GT('fe', '= 1.6', V ? 330 : 300, RED) + GT('nm1', V ? 'ตารางตัดสินใจ' : 'ตารางตัดสินใจ', V ? 92 : 100, INK) + GT('nm2', 'แบบถ่วงน้ำหนัก', V ? 92 : 100, INK) + GT('nm3', 'Weighted Decision Matrix', V ? 46 : 52, MUTE) + GT('lab3', 'คะแนนกำไร', 84, COL.p);
      mount(this, host, W, H, body); this.pp = { ch: person(host, 'ch'), ld: person(host, 'ld'), ow: person(host, 'ow') };
      grab(this, host, ['ttl', 'avg', 'tb', 'tr0', 'tr1', 'tr2', 'tr3', 'tt', 'nt0', 'nt1', 'nt2', 'sh0', 'sh1', 'sh2', 'f4', 'fx', 'fw', 'fe', 'nm1', 'nm2', 'nm3', 'ttv', 'tbh', 'lab3']);
      this.tv = [0, 1, 2, 3].map((i) => q(host, '.tv' + i));
    },
    render(t) {
      const C = this.C, V = this.V, tw = V ? 920 : 760, bA = 1 - seg(t, C.res - 0.5, C.res - 0.15), bBC = seg(t, C.res - 0.35, C.res + 0.1);
      // ---- beat A: three people write a note each and drop it into "average"
      const names = ['ch', 'ld', 'ow'], px = V ? [180, 540, 900] : [260, 560, 860], py = V ? 1000 : 880, sS = V ? 0.85 : 0.95, bxy = V ? [540, 1450] : [1450, 560];
      setTxt(this.ttl, V ? (t < C.res - 0.4 ? 'ประเมินแยก แล้วเฉลี่ย' : (t < C.others - 0.4 ? 'ทางรับจอง' : 'ตารางตัดสินใจ')) : (t < C.res - 0.4 ? 'ประเมินแยก แล้วเฉลี่ย' : ' ')); pop(this.ttl, V ? 540 : 130, V ? 200 : 150, 1, 0, t, 0.1);
      if (!V) vis(this.ttl, bA * seg(t, 0.1, 0.35));
      pop(this.avg, bxy[0], bxy[1], 1, 0, t, C.avg - 0.5); out(this.avg, t, C.res - 0.5, C.res - 0.15);
      const av = this.avg.querySelectorAll('text'); av[1].style.opacity = seg(t, C.avg + 0.9, C.avg + 1.2); av[0].style.opacity = 1;
      names.forEach((nm, i) => {
        const p = this.pp[nm], wr = Math.sin(t * 5 + i) * 0.5 + 0.5, drop = sg(t, C.avg - 0.1 + i * 0.15, C.avg + 0.8 + i * 0.15), vv = seg(t, 0.1 + i * 0.1, 0.35 + i * 0.1) * bA;
        standP(p, px[i], py, sS, 1, t, i, vv); const sh = this['sh' + i]; sh.setAttribute('transform', 'translate(' + px[i] + ' ' + (py + 6) + ')'); vis(sh, vv);
        if (drop < 1) p.reach(1, 62 + 8 * wr * (1 - drop), -170 - 6 * wr * (1 - drop), 1); p.look(0.8, 0.3); p.face('smile', 0, 0);
        const hh = p.toW(62, -170), nt = this['nt' + i], nx = lerp(hh[0] + 22, bxy[0], drop), ny = lerp(hh[1] - 26, bxy[1], drop) - 120 * Math.sin(drop * Math.PI);
        pop(nt, nx, ny, 1.15 * (1 - 0.3 * drop), (i - 1) * 8 * (1 - drop), t, C.alone - 0.2 + i * 0.12); if (drop >= 1) vis(nt, 0); out(nt, t, C.res - 0.5, C.res - 0.15); });
      // ---- beats B and C: the table of the booking route
      const tx = V ? 540 : 480, ty = V ? [650, 830, 1010, 1190] : [330, 480, 630, 780], hy = V ? 480 : 175, totY = V ? 1420 : 930, k4 = sg(t, C.four - 0.3, C.four + 0.2);
      const tS = V ? seg(t, C.others - 0.35, C.others - 0.05) : bBC; pop(this.tb, tx, hy, 1, 0, t, C.res - 0.3); vis(this.tb, tS * seg(t, C.res - 0.3, C.res)); this.tbh.setAttribute('stroke', COL.p);
      let hdr = this.tb.querySelector('text.th'); if (!hdr) { hdr = document.createElementNS('http://www.w3.org/2000/svg', 'text'); hdr.setAttribute('class', 'th'); hdr.setAttribute('text-anchor', 'middle'); hdr.setAttribute('font-size', V ? 62 : 58); hdr.setAttribute('font-weight', 700); hdr.setAttribute('fill', INK); hdr.setAttribute('y', (V ? 62 : 58) * 0.35); hdr.textContent = 'ทางรับจอง'; this.tb.appendChild(hdr); }
      const oth = seg(t, C.others - 0.1, C.others + 0.3);
      CRIT.forEach(([k, n, w], i) => { const r = this['tr' + i], isP = i === 0, em = isP ? 1 : oth; pop(r, tx, ty[i], 1, 0, t, C.res + 0.05 + i * 0.1); vis(r, (V ? tS : bBC) * seg(t, C.res + 0.05 + i * 0.1, C.res + 0.3 + i * 0.1)); dim(r, isP ? 1 : lerp(0.35, 1, oth));
        q(this.host, '.trr' + i).setAttribute('stroke', isP && t < C.others ? COL.p : INK); q(this.host, '.trr' + i).setAttribute('stroke-width', isP && t < C.others ? 12 : 6);
        const v = this.tv[i]; if (isP) { v.textContent = t > C.one6 - 0.1 ? '1.6' : ''; v.setAttribute('fill', RED); } else { v.textContent = oth > 0.3 ? '…' : ''; v.setAttribute('fill', MUTE); } });
      pop(this.tt, tx, totY, 1, 0, t, C.others + 0.1); out(this.tt, t, 99, 100); vis(this.tt, (V ? tS : bBC) * seg(t, C.others + 0.1, C.others + 0.4)); this.ttv.textContent = t > C.others + 0.6 ? '3.3' : '?'; this.ttv.setAttribute('fill', t > C.others + 0.6 ? RED : GREY);
      // ---- the formula, one piece at a time
      let fx0 = V ? [220, 650] : [1040, 1215], fwx = V ? 650 : 1500, fy = V ? 800 : 470;
      const stage2 = sg(t, C.x - 0.3, C.x + 0.2), fadeAll = 1 - seg(t, C.others - 0.4, C.others);
      const f4s = V ? lerp(1, 0.58, stage2) : 1, f4x = V ? lerp(540, 200, stage2) : 1040;
      pop(this.f4, f4x, fy, f4s, 0, t, C.four - 0.2); pop(this.fx, V ? 410 : 1195, fy, 1, 0, t, C.x - 0.15); pop(this.fw, V ? 770 : 1540, fy, 1, 0, t, C.w - 0.3);
      pop(this.fe, V ? 540 : 1380, V ? 1230 : 800, 1, 0, t, C.one6 - 0.2);
      if (!V) { vis(this.f4, +this.f4.style.opacity * 1); }
      [this.f4, this.fx, this.fw, this.fe].forEach((e) => { dim(e, bBC); out(e, t, C.others - 0.45, C.others - 0.1); });
      // ---- end: the name of the method
      pop(this.nm1, V ? 540 : 1380, V ? 560 : 400, 1, 0, t, C.name - 0.3); pop(this.nm2, V ? 540 : 1380, V ? 700 : 530, 1, 0, t, C.name + 0.1); pop(this.nm3, V ? 540 : 1380, V ? 830 : 690, 1, 0, t, C.weighted - 0.2);
      if (V) { [this.nm1, this.nm3].forEach((e) => (e.style.opacity = 0)); pop(this.nm2, 540, 330, 1, 0, t, C.weighted - 0.3); pop(this.lab3, 540, 440, 1, 0, t, C.four - 0.5); out(this.lab3, t, C.others - 0.5, C.others - 0.2); } else vis(this.lab3, 0);
    },
  };

  // =========================================================================================== 4 total: 3.3 / 3.1 / 3.0 then "what does the profit score stand on?"
  CF.scenes.total = {
    init(host, api) {
      const T = HEARD(api, 'total'), W = api.W, H = api.H, V = H > W;
      this.C = { a: T('รับจองได้สามจุดสาม', 'รับจองได้'), b: T('ชุดมื้อด่วนสามจุดหนึ่ง', 'ชุดมื้อด่วน'), c: T('ส่งออฟฟิศสามจุดศูนย์', 'ส่งออฟฟิศ'), but: T('แต่คะแนนกำไร', 'แต่คะแนน'), on: T('ตั้งอยู่บนอะไร', 'บนอะไร'), know: T('เรารู้หรือยัง', 'รู้หรือยัง'), come: T('จะมารับครบ', 'มารับครบ') };
      const body = (V ? GT('ttl', 'คะแนนรวม', 96, INK) : '') + NAMES.map((n, i) => rowSVG('r' + i, n, V ? 64 : 62, V ? 150 : 150, V ? 340 : 480, BARCOL[i])).join('') +
        GT('q1', V ? 'กำไร 4 ตั้งอยู่' : 'กำไร 4 ของรับจอง', V ? 100 : 78, COL.p) + GT('q2', V ? 'บนอะไร?' : 'ตั้งอยู่บนอะไร?', V ? 120 : 110, INK) + GT('q3', 'คนจองจะ', V ? 120 : 112, INK) + GT('q4', 'มารับครบ?', V ? 120 : 112, INK) +
        shadow('sh', 100) + PERSON('ld', cast.lead) + GT('qm', '?', 150, GREY) + (V ? '' : GT('bv', '3.3', 380, INK));
      mount(this, host, W, H, body); this.ld = person(host, 'ld'); grab(this, host, ['ttl', 'r0', 'r1', 'r2', 'q1', 'q2', 'q3', 'q4', 'sh', 'qm', 'bv']);
    },
    render(t) {
      const C = this.C, V = this.V, cues = [C.a, C.b, C.c], vals = [3.3, 3.1, 3.0], ai = cues.filter((c) => t >= c - 0.15).length - 1, ques = seg(t, C.but - 0.3, C.but + 0.1);
      const mx = V ? 400 : 480, bx = V ? 340 : 330;
      const ys = V ? [520, 820, 1120] : [330, 580, 830], rx = V ? 80 : 100;
      if (V) pop(this.ttl, 540, 200, 1, 0, t, 0.1);
      [0, 1, 2].forEach((i) => { const r = this['r' + i], u = sg(t, cues[i] - 0.15, cues[i] + 0.55); pop(r, rx, ys[i], 1, 0, t, cues[i] - 0.25);
        rowSet(this.host, 'r' + i, bx, vals[i] / 3.5 * mx * u, '', 0, u > 0.75 ? vals[i].toFixed(1) : ''); q(r, '.r' + i + 'v').setAttribute('fill', i === 0 && ques > 0 ? RED : INK);
        dim(r, ques > 0 ? (i === 0 ? 1 : lerp(1, 0.3, ques)) : (ai < 0 ? 1 : lerp(0.55, 1, i === ai ? 1 : 0))); if (ques === 0 && t > C.c + 0.8) vis(r, 0.9); });
      const qx = V ? 540 : 1480, tQ1 = C.but - 0.1, tQ2 = C.come - 0.9;
      if (V) {
        pop(this.q1, qx, 1500, 1, 0, t, tQ1); pop(this.q2, qx, 1650, 1, 0, t, tQ1 + 0.1); out(this.q1, t, tQ2 - 0.3, tQ2); out(this.q2, t, tQ2 - 0.3, tQ2);
        pop(this.q3, qx, 1500, 1, 0, t, tQ2); pop(this.q4, qx, 1650, 1, 0, t, tQ2 + 0.1);
        [this.sh, this.qm].forEach((e) => (e.style.opacity = 0)); this.ld.show(0);
      } else {
        pop(this.q1, qx, 260, 1, 0, t, tQ1); pop(this.q2, qx, 430, 1, 0, t, tQ1 + 0.1); out(this.q1, t, tQ2 - 0.3, tQ2); out(this.q2, t, tQ2 - 0.3, tQ2);
        pop(this.q3, qx, 330, 1, 0, t, tQ2); pop(this.q4, qx, 480, 1, 0, t, tQ2 + 0.1);
        if (ai >= 0 && ques === 0) { setTxt(this.bv, vals[ai].toFixed(1)); const tt = cues[ai]; pop(this.bv, 1450, 540, 0.85 + 0.15 * eob(seg(t, tt - 0.1, tt + 0.3), 1.8), 0, 99, 0); out(this.bv, t, C.but - 0.35, C.but - 0.05); } else vis(this.bv, 0);
        const lv = seg(t, C.but - 0.1, C.but + 0.3); standP(this.ld, 1560, 1030, 0.95, -1, t, 3, lv); this.ld.look(-0.8, 0.1); this.ld.face('curious' === 'x' ? 'smile' : 'flat', 1, 0); this.sh.setAttribute('transform', 'translate(1560 1036)'); vis(this.sh, lv);
        pop(this.qm, 1420, 700, 1, 6, t, C.but + 0.1);
      }
    },
  };

  // =========================================================================================== 5 flip: profit score 4 -> 3, 3.3 - 0.4 = 2.9, lunch set leads, scores do not decide for us
  CF.scenes.flip = {
    init(host, api) {
      const T = HEARD(api, 'flip'), W = api.W, H = api.H, V = H > W;
      this.C = { lunch: T('ชุดมื้อด่วนขึ้นนำ', 'ชุดมื้อด่วน'), cut: T('ลองลดคะแนนกำไร', 'ลดคะแนนกำไร'), from: T('จากสี่'), to: T('เป็นสาม'), left: T('ยอดรับจองเหลือ', 'เหลือสอง'), nine: T('สองจุดเก้า', 'จุดเก้า'), lead: T('ชุดมื้อด่วนขึ้นนำ', 'ขึ้นนำ'), nodec: T('ไม่ได้ฟันธง'), point: T('ต้องไปพิสูจน์', 'พิสูจน์'), which: T('สมมติฐานไหน', 'สมมติฐาน') };
      const body = (V ? GT('ttl', 'ลองลดคะแนนกำไร', 92, INK) : '') + GT('lab', V ? 'คะแนนกำไร · รับจอง' : 'คะแนนกำไร ของรับจอง', V ? 66 : 64, COL.p) + GT('o4', '4', V ? 560 : 380, INK) + GT('ar', '→', V ? 200 : 200, MUTE) + GT('o3', '3', V ? 560 : 380, COL.p) +
        GT('s4', '', 1, INK) + '<path class="sk" d="M-60 40 L60 -40" stroke="' + RED + '" stroke-width="16" stroke-linecap="round" style="opacity:0"/>' +
        GT('fa', '3.3 − 0.4', V ? 200 : 170, INK) + GT('fb', '= 2.9', V ? 380 : 300, RED) + NAMES.map((n, i) => rowSVG('r' + i, n, V ? 60 : 58, V ? 130 : 150, V ? 340 : 330, BARCOL[i])).join('') + crown('cw') +
        crown('cw2') + GT('cmp', '2.9 < 3.1', V ? 200 : 165, RED) + G('hy', (V ? RC(900, 600, '#fff', INK, 7, 28) : '') + TX('สมมติฐาน', 64, MUTE).replace('y="22.4"', 'y="' + (V ? -190 : -150) + '"') + TX('คนจองจะ', V ? 128 : 116, INK).replace('y="' + ((V ? 128 : 116) * 0.35).toFixed(1) + '"', 'y="' + (V ? -40 : -20) + '"') + TX('มารับครบ?', V ? 128 : 116, INK).replace('y="' + ((V ? 128 : 116) * 0.35).toFixed(1) + '"', 'y="' + (V ? 120 : 130) + '"')) + (V ? GT('ttl2', 'ต้องพิสูจน์อะไร?', 92, INK) : '');
      mount(this, host, W, H, body); grab(this, host, ['ttl', 'ttl2', 'lab', 'o4', 'ar', 'o3', 'sk', 'fa', 'fb', 'r0', 'r1', 'r2', 'cw', 'cw2', 'cmp', 'hy']);
    },
    render(t) {
      const C = this.C, V = this.V, vals = [3.3, 3.1, 3.0], shrink = sg(t, C.left - 0.2, C.nine + 0.2), vb = lerp(3.3, 2.9, shrink), tF1 = C.left - 0.5, tCmp = C.lead - 0.3, tHyp = C.point - 0.5;
      const A = 1 - seg(t, tF1, tF1 + 0.3), B = seg(t, tF1 + 0.15, tF1 + 0.4) * (1 - seg(t, tCmp - 0.3, tCmp)), R2 = seg(t, tCmp - 0.2, tCmp + 0.1) * (1 - seg(t, tHyp - 0.3, tHyp - 0.05)), HY = seg(t, tHyp - 0.1, tHyp + 0.2);
      // ---- step 1: the profit score 4 becomes 3
      const ox = V ? [330, 545, 760] : [1250, 1510, 1770], oy = V ? 900 : 540;
      pop(this.lab, V ? 540 : 1510, V ? 480 : 260, 1, 0, t, C.cut - 0.3); pop(this.o4, ox[0], oy, 1, 0, t, C.from - 0.3); pop(this.ar, ox[1], oy, 1, 0, t, C.to - 0.5); pop(this.o3, ox[2], oy, 1, 0, t, C.to - 0.25);
      this.sk.setAttribute('transform', 'translate(' + ox[0] + ' ' + oy + ')'); vis(this.sk, seg(t, C.to - 0.5, C.to - 0.25)); dim(this.o4, lerp(1, 0.4, seg(t, C.to - 0.5, C.to - 0.25)));
      [this.lab, this.o4, this.ar, this.o3, this.sk].forEach((e) => dim(e, A));
      // ---- step 2: 3.3 - 0.4 = 2.9
      pop(this.fa, V ? 540 : 1450, V ? 760 : 400, 1, 0, t, C.left - 0.3); pop(this.fb, V ? 540 : 1450, V ? 1250 : 720, 1, 0, t, C.nine - 0.3); [this.fa, this.fb].forEach((e) => dim(e, B));
      // ---- chart rows (desktop: always on the left; mobile: only for the comparison)
      const ys = V ? [560, 820, 1080] : [330, 580, 830], mx = V ? 400 : 480, bx = V ? 340 : 330, rx = V ? 80 : 100, vShow = V ? R2 : 1, leadU = sg(t, C.lead - 0.3, C.lead + 0.2);
      [0, 1, 2].forEach((i) => { const r = this['r' + i], v = i === 0 ? vb : vals[i]; pop(r, rx, ys[i], 1, 0, t, 0.15 + i * 0.1); rowSet(this.host, 'r' + i, bx, v / 3.5 * mx, '', 0, v.toFixed(1)); q(r, '.r' + i + 'v').setAttribute('fill', i === 0 && shrink > 0.5 ? RED : INK);
        if (V) { vis(r, vShow * seg(t, 0, 1)); out(r, t, tHyp - 0.3, tHyp - 0.05); } else { dim(r, i === 1 ? 1 : lerp(1, 0.5, leadU * 1)); if (t > tHyp) dim(r, 0.6); } });
      pop(this.cw, rx + bx + 44, ys[0] - 92, 1.1, -6, t, 1.0); dim(this.cw, (1 - seg(shrink, 0.2, 0.5)) * (V ? 0 : 1));
      pop(this.cw2, rx + bx + 44, ys[1] - 92, 1.1, -6, t, C.lunch - 0.15); if (V) { dim(this.cw2, vShow); out(this.cw2, t, tHyp - 0.3, tHyp - 0.05); } else if (t > tHyp) dim(this.cw2, 0.6);
      // ---- step 3: the comparison; step 4: the hypothesis to prove
      pop(this.cmp, V ? 540 : 1480, V ? 1500 : 560, 1, 0, t, tCmp); dim(this.cmp, R2);
      pop(this.hy, V ? 540 : 1500, V ? 1000 : 560, 1, 0, t, tHyp); dim(this.hy, HY);
      if (V) { vis(this.ttl, 0); setTxt(this.ttl, 'ลองลดคะแนนกำไร'); pop(this.ttl, 540, 200, 1, 0, t, 0.1); out(this.ttl, t, tHyp - 0.3, tHyp - 0.05); pop(this.ttl2, 540, 200, 1, 0, t, tHyp - 0.1); }
    },
  };

  // =========================================================================================== 6 close: small trial checklist, the chef raises a hand before "open", next episode
  CF.scenes.close = {
    init(host, api) {
      const T = HEARD(api, 'close'), W = api.W, H = api.H, V = H > W;
      this.C = { trial: T('ลองรับจองวงเล็ก', 'วงเล็ก'), got: T('มารับ'), left: T('ของเหลือ'), prof: T('และกำไร', 'กำไร'), again: T('กลับมาให้คะแนนใหม่', 'ให้คะแนนใหม่'), before: T('ก่อนกดเปิด', 'กดเปิด'), chef: T('หัวหน้าครัวขอคิด', 'ขอคิด'), fail: T('วันที่แผนพัง', 'แผนพัง'), ep: T('ตอนหน้า'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      const rows = ['มารับจริง', 'ของเหลือ', 'กำไร'], fs = V ? 100 : 80;
      const ICON = [
        [-14, 10, 0].map((r, i) => '<rect x="' + (-34 + i * 10) + '" y="' + (-40 + i * 6) + '" width="62" height="78" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="5" transform="rotate(' + (r === 10 ? 6 : r === -14 ? -10 : 0) + ')"/>').join('') + '<path d="M-14 -4 H26 M-14 12 H14" stroke="' + INK + '" stroke-width="4" opacity=".5"/>',
        '<g transform="translate(0 40)">' + R.box(110, 70, '#D9A86C') + '</g><circle cx="-24" cy="-22" r="14" fill="#E5402F" stroke="' + INK + '" stroke-width="4"/><circle cx="20" cy="-30" r="14" fill="#E5402F" stroke="' + INK + '" stroke-width="4"/>',
        '<circle r="42" fill="#FFC21A" stroke="' + INK + '" stroke-width="6"/><text y="14" text-anchor="middle" font-size="46" font-weight="700" fill="' + INK + '">฿</text>'];

      const body = GT('ttl', V ? 'ลองรับจองวงเล็ก' : 'ลองรับจองวงเล็ก', V ? 96 : 100, INK, V ? 'middle' : 'start') + rows.map((n, i) => G('k' + i, '<rect x="' + (V ? -380 : -300) + '" y="-44" width="88" height="88" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="7"/><path class="tk' + i + '" d="M' + (V ? -362 : -282) + ' 0 L' + (V ? -338 : -258) + ' 26 L' + (V ? -304 : -224) + ' -26" fill="none" stroke="#2B7A4B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" style="opacity:0"/>' + TX(n, fs, INK, 'start').replace('<text ', '<text x="' + (V ? -250 : -170) + '" ') + G('ic' + i, ICON[i]).replace('style="opacity:0"', 'transform="translate(' + (V ? 330 : 270) + ' 0)" style="opacity:0"'))).join('') +
        GT('ag', '↻ กลับมาให้คะแนนใหม่', V ? 70 : 64, MUTE) + G('hq', RC(V ? 520 : 420, V ? 120 : 100, '#fff', COL.p, 7, 30) + TX('กำไร 4 → ?', V ? 70 : 60, COL.p)) + G('btn', RC(V ? 800 : 560, V ? 240 : 170, '#2B7A4B', INK, 7, 28, 'bf') + TX('เปิดรับจอง', V ? 92 : 78, '#fff')) + GT('fl', 'ขอคิดวันที่แผนพัง', V ? 104 : 90, INK) + shadow('sh0', 90) + shadow('sh1', 90) + PERSON('ow', cast.owner) + PERSON('ch', cast.chef);
      host.insertAdjacentHTML('beforeend', svgOpen(this, W, H, body) + '<div class="endc" style="position:absolute;inset:0;background:rgba(243,238,228,.97);opacity:0"></div>' + KIT.nextCard(V, 'cl-next', 'Pre-mortem', 'คิดย้อนจากวันที่มัน “ไปไม่รอด” ก่อนเริ่มจริง') + KIT.siteBlock(V, 'Decision Analysis'));
      this.svg = q(host, 'svg.w'); this.host = host; this.ow = person(host, 'ow'); this.ch = person(host, 'ch'); grab(this, host, ['ttl', 'k0', 'k1', 'k2', 'ag', 'hq', 'btn', 'fl', 'sh0', 'sh1', 'endc', 'bf']);
    },
    render(t) {
      const C = this.C, V = this.V, out0 = C.ep - 0.5, cues = [C.got, C.left, C.prof], mode2 = V ? seg(t, C.before - 0.6, C.before - 0.25) : seg(t, C.before - 0.8, C.before - 0.4), mode3 = V ? seg(t, C.before - 0.35, C.before - 0.05) : mode2;
      const ky = V ? [560, 790, 1020] : [340, 510, 680], kx = V ? 540 : 460;
      if (V) { setTxt(this.ttl, t < C.before - 0.6 ? 'ลองรับจองวงเล็ก' : 'ก่อนกดเปิด'); pop(this.ttl, 540, 200, 1, 0, t, 0.1); }
      else { pop(this.ttl, 130, 190, 1, 0, t, C.trial - 0.4); dim(this.ttl, 1 - 0.6 * mode2); }
      [0, 1, 2].forEach((i) => { const k = this['k' + i]; pop(k, kx, ky[i], 1, 0, t, cues[i] - 0.25); q(k, '.tk' + i).style.opacity = seg(t, cues[i] + 0.2, cues[i] + 0.4); { const ic = q(k, '.ic' + i); pop(ic, V ? 330 : 270, 0, 1, 0, t, cues[i] + 0.1); } dim(k, V ? 1 - mode2 : 1 - 0.65 * mode2); });
      pop(this.ag, V ? 540 : 460, V ? 1250 : 830, 1, 0, t, C.again - 0.3); dim(this.ag, V ? 1 - mode2 : 1 - 0.65 * mode2); pop(this.hq, V ? 540 : 460, V ? 1400 : 950, 1, 0, t, C.again + 0.2); dim(this.hq, V ? 1 - mode2 : 1 - 0.65 * mode2);
      // ---- the open button; the owner reaches toward it, the chef raises a hand to stop him
      const bx = V ? 540 : 1500, by = V ? 820 : 450, ox = V ? 250 : 1280, oy = V ? 1740 : 990, cx2 = V ? 830 : 1740, s = V ? 1.0 : 0.95, vv = mode3 * (1 - seg(t, out0 - 0.3, out0));
      pop(this.btn, bx, by, 1, 0, t, V ? C.before - 0.35 : C.before - 0.8); this.bf.setAttribute('fill', t > C.chef ? '#8A8F99' : '#2B7A4B');
      const reach = sg(t, C.before - 0.4, C.before + 0.6) * (1 - sg(t, C.chef + 0.6, C.chef + 1.1)), stopH = sg(t, C.chef - 0.3, C.chef + 0.4);
      [0, 1].forEach((i) => { const sh = this['sh' + i]; sh.setAttribute('transform', 'translate(' + (i ? cx2 : ox) + ' ' + ((V ? 1746 : 996)) + ')'); vis(sh, vv); });
      standP(this.ow, ox, oy, s, 1, t, 0, vv); arm(this.ow, reach, 90, -320); this.ow.look(0.9, t > C.chef ? 0.3 : 0.1); this.ow.face(t > C.fail ? 'worry' : 'smile', t > C.fail ? 1 : 0, 0);
      standP(this.ch, cx2, oy, s, -1, t, 1, vv); this.ch.reach(1, lerp(56, 120, stopH), lerp(-110, -310, stopH), 1); this.ch.look(-0.9, 0.2); this.ch.face('flat', stopH > 0.5 ? 1 : 0, 0);
      pop(this.fl, V ? 540 : 1500, V ? 1130 : 250, 1, 0, t, C.fail - 0.3); out(this.fl, t, out0 - 0.3, out0);
      [this.btn].forEach((e) => out(e, t, out0 - 0.3, out0));
      this.endc.style.opacity = seg(t, out0, out0 + 0.3).toFixed(2);
      KIT.endRender(this.host, t, V, C.ep - 0.1, C.see < 1 ? C.nm - 0.8 : C.see, C.nm);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
