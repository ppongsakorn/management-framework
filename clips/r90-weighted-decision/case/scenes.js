/* Weighted Decision Matrix, episode 16 of the restaurant series: 90-second remake on ContentWriter's batch C brief (batch-C-EP14-15-16-17.md).
   Story shown by people: the three papers from EP15 lie on the table and two team members each crown a different one (profit, new
   customers) until the owner turns them face down; the team gives out 100 points (40/30/20/10) and the scale is 1 to 5; each person
   scores alone, the scores are averaged, and the owner points at 4 x 0.40 = 1.6 in the profit cell of the booking row only, then the
   total 3.3; the three totals 3.3 / 3.1 / 3.0 appear and the lead taps the booking slips ("do they all come to collect?"); the owner
   lowers the profit score 4 to 3 only (3.3 - 0.4 = 2.9) and the lunch set moves ahead of booking at 3.1; the team picks a small trial
   and the chef raises a hand before the owner presses open.
   Numbers only from the brief: weights 40+30+20+10 = 100; 4 x 0.40 = 1.6; totals 3.3 / 3.1 / 3.0; 3.3 - 0.4 = 2.9 < 3.1. No other
   sub-scores are shown (the cells that the brief does not give stay as dots). Cues are spoken words.
   Built on clips/_shared/kit.js and _r90/r90kit.js. */
(() => {
  const CF = window.CF, KIT = window.KIT, R = window.R90, K = CF.K, { seg, lerp, eio, eob, eo } = K;
  const { HEARD, LAY, at, mid, q, box, endRender } = KIT;
  const { place, fadeAfter, bob, stand, pose, hand, held, mix, step, phase } = R;
  const FL = R.FLOOR;
  const P = (x, y, w, face) => ({ x, y, w, face });
  const clampU = (t, a, b) => eio(seg(t, a, b));
  const pop2 = (t, t0, d) => 1 + (d || 0.15) * Math.exp(-(t - t0) * 4) * (t > t0 ? Math.abs(Math.sin((t - t0) * 8)) : 0);
  const sc = (el, v) => { el.style.transform += ' scale(' + v.toFixed(3) + ')'; };
  const COL = { profit: '#2B7A4B', newc: '#245FA6', money: '#C7791A', load: '#6B3FA0' };
  const NAMES = [['รับจอง', '🔁'], ['ชุดมื้อด่วน', '🍱'], ['ส่งออฟฟิศ', '🏢']];

  // =========================================================================================== 1 open: two winners, then the papers go face down
  CF.scenes.open = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'open'); this.host = host;
      this.C = { mine1: T('ของผมชนะถ้าวัดลูกค้าใหม่', 'ลูกค้าใหม่'), mine2: T('วัดกำไร'), notry: T('ยังไม่ทันลอง'), team: T('ทั้งทีมก็ได้ผู้ชนะ', 'ผู้ชนะ'), each: T('คนละทาง'), nodeal: T('ยังไม่ตกลง'), what: T('จะวัดอะไร', 'วัดอะไร') };
      const W = 2400, gw = V ? 200 : 215, cardCss = 'transform-origin:50% 50%';
      host.insertAdjacentHTML('beforeend', R.world('o-wd', W, R.decor('in', W, { x0: 100, gap: 640 }) + R.floor('o-fl', W) + R.person('o-o', 'owner', gw) + R.table('o-tb', 860) +
        NAMES.map(([n, e], i) => R.lbl('o-p' + i, e, n, V ? 28 : 30, '#fff') + '<div class="card o-b' + i + '" style="position:absolute;left:0;top:0;width:150px;height:110px;background:#CFC6B8;text-align:center;opacity:0;' + cardCss + '"><p style="font-weight:700;font-size:60px;color:#8A8F99;line-height:110px">?</p></div>').join('') +
        R.icon('o-cr0', '👑', 70) + R.icon('o-cr2', '👑', 70) + R.pill('o-k0', '💰 กำไร', V ? 30 : 34, '#2B7A4B') + R.pill('o-k2', '👥 ลูกค้าใหม่', V ? 30 : 34, '#245FA6') +
        R.person('o-ch', 'chef', gw) + R.person('o-l', 'lead', gw) + R.icon('o-q', '❓', 110)));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('o-wd'), fl: g('o-fl'), tb: g('o-tb'), ps: [0, 1, 2].map((i) => g('o-p' + i)), bs: [0, 1, 2].map((i) => g('o-b' + i)), cr0: g('o-cr0'), cr2: g('o-cr2'), k0: g('o-k0'), k2: g('o-k2'), ch: g('o-ch'), l: g('o-l'), o: g('o-o'), qm: g('o-q') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gw = V ? 200 : 215;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      const top = R.tbl(this.tb, 1200, FL, 860), cardY = top - 56, xs = [1010, 1200, 1390];
      const fl = (i) => clampU(t, C.nodeal - 0.2 + i * 0.35, C.nodeal + 0.5 + i * 0.35);
      this.ps.forEach((e, i) => { const u = fl(i); place(e, t, 0.1 + i * 0.1, mid(xs[i], cardY), (i - 1) * 2); sc(e, Math.max(0.01, Math.abs(Math.cos(u * Math.PI / 2 * 2 / 2 * 1))) ); e.style.opacity = (u < 0.5 ? +e.style.opacity : 0).toFixed(2); const b = this.bs[i]; place(b, t, 0.1 + i * 0.1, mid(xs[i], cardY), (i - 1) * 2); sc(b, Math.max(0.01, Math.abs(Math.sin(Math.min(1, u) * Math.PI / 2)))); b.style.opacity = (u >= 0.5 ? +b.style.opacity : 0).toFixed(2); });
      // lead (right) claims the office set for "new customers"; chef (left) claims booking for "profit"; both get a crown
      const PC = P(700, FL, gw, 1), PL = P(1700, FL, gw, -1), pc = clampU(t, C.mine2 - 0.5, C.mine2 + 0.2) * (1 - clampU(t, C.nodeal - 0.3, C.nodeal + 0.2)), pl = clampU(t, C.mine1 - 0.9, C.mine1 - 0.3) * (1 - clampU(t, C.nodeal - 0.3, C.nodeal + 0.2));
      pose(this.ch, 'o-ch', { f: mix([8, 6], R.reach(PC, xs[0], cardY - 10), pc), b: [-8, 4], look: [4, 1] }); stand(this.ch, t, 0.0, 700, FL, 1);
      pose(this.l, 'o-l', { f: mix([8, 6], R.reach(PL, xs[2], cardY - 10), pl), b: [-8, 4], look: [-4, 1] }); stand(this.l, t, 0.0, 1700, FL, -1);
      place(this.cr2, t, C.mine1 - 0.2, mid(xs[2], cardY - 120 + bob(t, 4, 5)), 8); place(this.k2, t, C.mine1 - 0.1, mid(xs[2], cardY - 190), 3);
      place(this.cr0, t, C.mine2 - 0.1, mid(xs[0], cardY - 120 + bob(t, 4, 5)), -8); place(this.k0, t, C.mine2, mid(xs[0], cardY - 190), -3);
      [this.cr0, this.cr2, this.k0, this.k2].forEach((e) => fadeAfter(e, t, C.nodeal + 0.6, 0.3));
      // the owner behind the table looks from one to the other, then sweeps his hand over the papers and turns them face down
      const sw = clampU(t, C.nodeal - 0.3, C.nodeal + 1.5), PO = P(1200, FL, gw, 1), oTgt = [lerp(1010, 1400, sw), cardY - 6];
      pose(this.o, 'o-o', { f: sw > 0 && sw < 1 ? R.reach(PO, oTgt[0], oTgt[1]) : (sw >= 1 ? mix(R.reach(PO, 1400, cardY - 6), [8, 6], clampU(t, C.nodeal + 1.6, C.nodeal + 2.0)) : [8, 6]), b: [-8, 4], look: [t < C.mine2 ? 4 : (t < C.mine2 + 1 ? -4 : 4) * Math.sign(Math.sin(t * 2)), 0] }); stand(this.o, t, 0.0, 1200, FL, 1);
      place(this.qm, t, C.what - 0.2, mid(1290, FL - R.height('owner', gw) - 60 + bob(t, 6, 5)), 5);
      const cam = R.path(t, V ? [[0, 1200], [C.mine1 - 0.8, 1450], [C.mine2 - 0.6, 950], [C.nodeal - 0.4, 1200], [C.what + 1, 1200]] : [[0, 1200, 1], [C.what + 1, 1230, 1.06]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 2 weights: 100 points shared 40 / 30 / 20 / 10, scale 1 to 5
  CF.scenes.weights = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'weights'); this.host = host;
      this.C = { p: T('กำไรสี่สิบ', 'กำไร'), n: T('ลูกค้าใหม่สามสิบ', 'ลูกค้าใหม่'), m: T('ใช้เงินน้อย'), k: T('เบาภาระครัว', 'เบาภาระ'), sum: T('รวมร้อยแต้ม', 'ร้อยแต้ม'), scale: T('หนึ่งถึงห้า', 'ตกลงว่า'), better: T('ยิ่งดี'), high: T('คะแนนยิ่งสูง', 'ยิ่งสูง') };
      const W = 2600, gw = V ? 190 : 200, SEG = [['💰 กำไร', 40, COL.profit], ['👥 ลูกค้าใหม่', 30, COL.newc], ['💸 ใช้เงินน้อย', 20, COL.money], ['🍳 เบาครัว', 10, COL.load]];
      host.insertAdjacentHTML('beforeend', R.world('w-wd', W, R.decor('in', W, { x0: 120, gap: 700 }) + R.floor('w-fl', W) +
        '<div class="w-bar" style="position:absolute;left:0;top:0;width:1200px;height:100px;border:7px solid var(--ink);border-radius:18px;background:#fff;opacity:0"></div>' +
        SEG.map(([n, v, c], i) => '<div class="w-s' + i + '" style="position:absolute;left:0;top:0;width:' + (v * 12 - 6) + 'px;height:88px;background:' + c + ';border:5px solid var(--ink);border-radius:12px;color:#fff;text-align:center;opacity:0;transform-origin:50% 50%;overflow:hidden"><p style="font-weight:700;font-size:' + (V ? 28 : 30) + 'px;line-height:1.1;margin-top:6px;white-space:nowrap">' + n + '</p><p style="font-weight:700;font-size:' + (V ? 36 : 40) + 'px;line-height:1">' + v + '</p></div>').join('') +
        '<p class="card w-sum" style="position:absolute;left:0;top:0;padding:4px 22px 10px;background:#fff;font-weight:700;font-size:' + (V ? 36 : 40) + 'px;white-space:nowrap;opacity:0">= 100 แต้ม ✔</p>' +
        '<div class="card w-sc" style="position:absolute;left:0;top:0;padding:10px 22px 14px;background:#fff;opacity:0;white-space:nowrap;text-align:center"><p style="font-weight:700;font-size:' + (V ? 30 : 32) + 'px;margin-bottom:4px">คะแนน</p><p style="font-weight:700;font-size:' + (V ? 54 : 58) + 'px;line-height:1">' + [1, 2, 3, 4, 5].map((n) => '<span class="w-n' + n + '" style="display:inline-block;width:' + (V ? 74 : 80) + 'px;height:' + (V ? 74 : 80) + 'px;line-height:' + (V ? 70 : 76) + 'px;border:5px solid var(--ink);border-radius:50%;margin:0 6px;background:#F3EEE4">' + n + '</span>').join('') + '</p><p class="w-arr" style="font-weight:700;font-size:' + (V ? 30 : 32) + 'px;color:var(--main);margin-top:6px">ยิ่งดี → คะแนนยิ่งสูง</p></div>' +
        R.person('w-a', 'chef', gw) + R.person('w-b', 'lead', gw) + R.person('w-c', 'buyer', gw) + R.person('w-d', 'waiter', gw) + R.person('w-o', 'owner', gw)));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('w-wd'), fl: g('w-fl'), bar: g('w-bar'), ss: [0, 1, 2, 3].map((i) => g('w-s' + i)), sum: g('w-sum'), sc: g('w-sc'), ns: [1, 2, 3, 4, 5].map((n) => g('w-n' + n)), ps: ['w-a', 'w-b', 'w-c', 'w-d'].map((c) => g(c)), o: g('w-o'), SEG });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gw = V ? 190 : 200, x0 = 760, by = FL - 470;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      place(this.bar, t, C.p - 1.0, at(x0 - 6, by - 6), 0); this.bar.style.transform = at(x0 - 6, by - 6); this.bar.style.opacity = seg(t, C.p - 1.0, C.p - 0.7).toFixed(2);
      const ts = [C.p, C.n, C.m, C.k], cum = [0, 40, 70, 90], px = [900, 1360, 1700, 1940], roles = ['w-a', 'w-b', 'w-c', 'w-d'];
      this.ss.forEach((e, i) => { const u = seg(t, ts[i] - 0.1, ts[i] + 0.45), fall = 1 - eob(Math.min(1, u), 1.4); e.style.opacity = seg(t, ts[i] - 0.1, ts[i]).toFixed(2); e.style.transform = at(x0 + cum[i] * 12 + 3, by + 6 - fall * 220); });
      this.ps.forEach((e, i) => { const P_ = P(px[i], FL, gw, 1), cx = x0 + (cum[i] + this.SEG[i][1] / 2) * 12, pt = clampU(t, ts[i] - 0.5, ts[i] - 0.1) * (1 - clampU(t, ts[i] + 0.7, ts[i] + 1.2));
        pose(e, roles[i], { f: mix([8, 6], R.reach(P_, cx, by + 40), pt), b: [-8, 4], look: [3, -3] }); stand(e, t, -0.3 + i * 0.1, px[i], FL, 1); });
      place(this.sum, t, C.sum - 0.2, mid(x0 + 1200 + 150, by + 50), 2); this.sum.style.transform = mid(x0 + 1200 + 150, by + 50) + ' scale(' + (this.sum.style.opacity > 0 ? 1 : 0.4) + ') rotate(2deg)'; this.sum.style.opacity = seg(t, C.sum - 0.2, C.sum + 0.1).toFixed(2);
      // the scale 1..5, the owner points at it
      place(this.sc, t, C.scale - 0.2, mid(x0 + 480, by - 180), -1);
      this.ns.forEach((e, i) => { const on = t > C.high - 0.3 + i * 0.12; e.style.background = on ? ['#F7C6BD', '#F7E1BD', '#F5EDB0', '#CFE8C0', '#9ED7A6'][i] : '#F3EEE4'; });
      const PO = P(1160, FL, gw, 1), po = clampU(t, C.scale - 0.4, C.scale + 0.3);
      pose(this.o, 'w-o', { f: mix([8, 6], R.reach(PO, x0 + 480, by - 150), po), b: [-8, 4], look: [4, -3] }); stand(this.o, t, -0.3, 1160, FL, 1);
      const cam = R.path(t, V ? [[0, 1000], [C.p, 1100], [C.m, 1500], [C.k + 0.5, 1650], [C.sum, 1500], [C.scale, 1250], [C.high + 1, 1250]] : [[0, 1300, 1], [C.high + 1, 1330, 1.06]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 3 score: each scores alone, average, 4 x 0.40 = 1.6, then 3.3
  CF.scenes.score = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'score'); this.host = host;
      this.C = { alone: T('ประเมินแยก', 'แต่ละคน'), avg: T('ค่อยเฉลี่ย'), res: T('ทางรับจอง', 'รับจอง'), four: T('กำไรสี่', 'สี่'), x: T('คูณน้ำหนัก', 'คูณ'), w: T('สี่สิบเปอร์เซ็นต์', 'สี่สิบ'), one6: T('หนึ่งจุดหก', 'จุดหก'), others: T('รวมกับเกณฑ์อื่น', 'เกณฑ์อื่น'), name: T('ตารางตัดสินใจ'), weighted: T('ถ่วงน้ำหนัก') };
      const W = 3000, gw = V ? 160 : 170, cw = V ? 100 : 190, tw = V ? 500 : 1020, hdr = ['💰 กำไร<br>40%', '👥 ลูกค้าใหม่<br>30%', '💸 ใช้เงินน้อย<br>20%', '🍳 เบาครัว<br>10%', 'รวม'];
      const cellCss = 'display:inline-block;width:' + cw + 'px;text-align:center;font-weight:700;vertical-align:top';
      host.insertAdjacentHTML('beforeend', R.world('s-wd', W, R.decor('in', W, { x0: 100, gap: 700 }) + R.floor('s-fl', W) +
        [0, 1, 2, 3].map((i) => R.lbl('s-n' + i, '✏️', '', V ? 20 : 22, '#FFF4E3')).join('') + R.icon('s-box', '📥', 130, 'เฉลี่ย', 30) + R.paper('s-avg', 'กำไร = 4', V ? 36 : 40, '#E3F3EA') +
        '<div class="card s-tb" style="position:absolute;left:0;top:0;width:' + (tw + (V ? 110 : 190) + 30) + 'px;padding:10px 14px 16px;background:#fff;transform-origin:0 50%;opacity:0"><div style="white-space:nowrap;font-size:' + (V ? 17 : 24) + 'px;line-height:1.15;margin-left:' + (V ? 110 : 190) + 'px">' + hdr.map((h) => '<span style="' + cellCss + '">' + h + '</span>').join('') + '</div>' +
        '<div style="white-space:nowrap;margin-top:8px;height:' + (V ? 110 : 120) + 'px"><span style="display:inline-block;width:' + (V ? 110 : 190) + 'px;font-weight:700;font-size:' + (V ? 24 : 32) + 'px;vertical-align:top">🔁 รับจอง</span>' +
        '<span style="' + cellCss + ';font-size:' + (V ? 38 : 48) + 'px;line-height:1"><span class="s-c1" style="opacity:0">4</span><br><span class="s-c1b" style="font-size:' + (V ? 20 : 26) + 'px;color:var(--main);opacity:0;white-space:nowrap">×0.40<br>=1.6</span></span>' +
        [2, 3, 4].map((i) => '<span style="' + cellCss + ';font-size:' + (V ? 40 : 48) + 'px;color:#B9AFA2" class="s-d' + i + '">…</span>').join('') +
        '<span class="s-tot" style="' + cellCss + ';font-size:' + (V ? 44 : 54) + 'px;color:#B9AFA2">?</span></div></div>' +
        R.pill('s-wn', 'Weighted Decision Matrix', V ? 28 : 34, '#1D2430') +
        [0, 1, 2, 3].map((i) => R.person('s-p' + i, ['chef', 'lead', 'buyer', 'waiter'][i], gw)).join('') + R.person('s-o', 'owner', V ? 200 : 215)));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('s-wd'), fl: g('s-fl'), ns: [0, 1, 2, 3].map((i) => g('s-n' + i)), box: g('s-box'), avg: g('s-avg'), tb: g('s-tb'), c1: g('s-c1'), c1b: g('s-c1b'), ds: [2, 3, 4].map((i) => g('s-d' + i)), tot: g('s-tot'), wn: g('s-wn'), ps: [0, 1, 2, 3].map((i) => g('s-p' + i)), o: g('s-o'), tw, cw });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gw = V ? 160 : 170, ow = V ? 200 : 215;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      // four people, each with their own note, scoring on their own
      const roles = ['s-p0', 's-p1', 's-p2', 's-p3'], px = [330, 530, 730, 930], bx = 1230, by = FL - 130;
      this.ps.forEach((e, i) => { const wr = Math.sin(t * 5 + i) * 0.5 + 0.5, P_ = P(px[i], FL, gw, 1), put = clampU(t, C.avg - 0.2 + i * 0.12, C.avg + 0.8 + i * 0.12), arm = mix(mix([62, 74], [36, 62], wr * (t < C.avg ? 1 : 0)), [96, 6], put);
        pose(e, roles[i], { f: arm, b: [-8, 4], look: [4, 3] }); stand(e, t, -0.3 + i * 0.1, px[i], FL, 1);
        const hp = hand(P_, 'f', arm), nx = put > 0 ? lerp(hp[0] + 20, bx, put) : hp[0] + 22, ny = put > 0 ? lerp(hp[1] - 24, by - 70, put) - 60 * Math.sin(put * Math.PI) : hp[1] - 24;
        place(this.ns[i], t, C.alone - 0.5 + i * 0.15, mid(nx, ny), (i - 1.5) * 4); if (put >= 1) this.ns[i].style.opacity = 0; });
      place(this.box, t, C.avg - 0.6, mid(bx, by), 0);
      place(this.avg, t, C.avg + 1.2, mid(bx, by - 150), -2);
      // the board with the booking row: only the profit cell is filled
      const tbx = V ? 1750 : 1900, tby = FL - 380, tw = this.tw;
      this.tb.style.opacity = seg(t, C.res - 0.5, C.res - 0.2).toFixed(2); this.tb.style.transform = at(tbx, tby - 40);
      this.c1.style.opacity = seg(t, C.four - 0.1, C.four + 0.2).toFixed(2); this.c1b.style.opacity = seg(t, C.one6 - 0.3, C.one6 + 0.1).toFixed(2);
      this.tot.style.color = t > C.others + 0.5 ? '#E5402F' : '#B9AFA2'; this.tot.textContent = t > C.others + 0.5 ? '3.3' : '?';
      this.ds.forEach((e, i) => { e.style.color = t > C.others + i * 0.15 ? '#5A6270' : '#B9AFA2'; });
      // the owner at the board points at the cell that is being calculated
      const OX = tbx - (V ? 40 : 60), PO = P(OX, FL, ow, 1), cell = [tbx + (V ? 110 : 190) + this.cw * 0.5 + 10, tby + (V ? 120 : 110)], pt = clampU(t, C.res - 0.3, C.res + 0.3);
      pose(this.o, 's-o', { f: mix([8, 6], R.reach(PO, cell[0], cell[1]), pt), b: [-8, 4], look: [4, -2] }); stand(this.o, t, -0.3, OX, FL, 1);
      place(this.wn, t, C.name - 0.2, mid(tbx + (tw + (V ? 110 : 190) + 30) / 2, tby - 100), -1);
      const cam = R.path(t, V ? [[0, 780], [C.avg, 1000], [C.avg + 1.6, 1250], [C.res - 0.4, 1850], [C.others + 1.5, 2000]] : [[0, 950], [C.avg + 0.4, 1150], [C.res - 0.5, 1500], [C.others + 1.5, 1600]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // chart of totals used by scenes 4 and 5
  const chartHtml = (cls, V) => '<div class="card ' + cls + '" style="position:absolute;left:0;top:0;width:' + (V ? 700 : 820) + 'px;padding:14px 22px 18px;background:#fff;opacity:0;transform-origin:0 50%"><p style="font-weight:700;font-size:' + (V ? 28 : 30) + 'px;color:var(--ink2);margin-bottom:6px">คะแนนรวม</p>' +
    NAMES.map(([n, e], i) => '<div style="display:flex;align-items:center;gap:12px;margin:8px 0;height:' + (V ? 66 : 74) + 'px"><p style="width:' + (V ? 190 : 230) + 'px;font-weight:700;font-size:' + (V ? 28 : 32) + 'px;white-space:nowrap">' + e + ' ' + n + '</p><div style="position:relative;flex:1;height:100%"><div class="' + cls + '-b' + i + '" style="position:absolute;left:0;top:0;bottom:0;width:0;background:' + ['#BFE5CC', '#FFE680', '#BFD6F2'][i] + ';border:5px solid var(--ink);border-radius:10px"></div><p class="' + cls + '-v' + i + '" style="position:absolute;top:50%;transform:translateY(-50%);font-weight:700;font-size:' + (V ? 40 : 46) + 'px;white-space:nowrap;opacity:0">0</p><p class="' + cls + '-c' + i + '" style="position:absolute;top:-30px;font-size:44px;opacity:0">👑</p></div></div>').join('') + '</div>';
  const chartRender = (host, cls, V, vals, shown, crown, t) => {
    const full = V ? 330 : 410, mx = 3.5;
    [0, 1, 2].forEach((i) => { const b = q(host, '.' + cls + '-b' + i), v = q(host, '.' + cls + '-v' + i), c = q(host, '.' + cls + '-c' + i), w = vals[i] / mx * full * Math.min(1, shown[i]);
      b.style.width = w + 'px'; v.style.left = (w + 14) + 'px'; v.style.opacity = shown[i] > 0.6 ? 1 : 0; v.textContent = vals[i].toFixed(1); c.style.opacity = crown === i ? 1 : 0; c.style.left = (w + (V ? 130 : 150)) + 'px'; });
  };

  // =========================================================================================== 4 total: three totals, then "do they all come to collect?"
  CF.scenes.total = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'total'); this.host = host;
      this.C = { a: T('รับจองได้สามจุดสาม', 'รับจองได้'), b: T('ชุดมื้อด่วนสามจุดหนึ่ง', 'ชุดมื้อด่วน'), c: T('ส่งออฟฟิศสามจุดศูนย์', 'ส่งออฟฟิศ'), but: T('แต่คะแนนกำไร', 'แต่คะแนน'), on: T('ตั้งอยู่บนอะไร', 'บนอะไร'), know: T('เรารู้หรือยัง', 'รู้หรือยัง'), come: T('จะมารับครบ', 'มารับครบ') };
      const W = 2800, gw = V ? 200 : 215;
      host.insertAdjacentHTML('beforeend', R.world('t-wd', W, R.decor('in', W, { x0: 120, gap: 700 }) + R.floor('t-fl', W) + chartHtml('t-ch', V) + R.table('t-tb', 560) +
        [0, 1, 2].map((i) => R.lbl('t-s' + i, '🧾', 'จอง', V ? 24 : 26, '#fff')).join('') + R.paper('t-pk', 'มารับจริง?', V ? 32 : 36, '#FFE680', 'border-style:dashed') + R.icon('t-q', '❓', 120) +
        R.person('t-o', 'owner', gw) + R.person('t-c', 'chef', gw) + R.person('t-l', 'lead', gw)));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('t-wd'), fl: g('t-fl'), ch: g('t-ch'), tb: g('t-tb'), ss: [0, 1, 2].map((i) => g('t-s' + i)), pk: g('t-pk'), qm: g('t-q'), o: g('t-o'), c: g('t-c'), l: g('t-l') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gw = V ? 200 : 215;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      const cx = 1020, cy = FL - 440; this.ch.style.opacity = seg(t, C.a - 0.7, C.a - 0.4).toFixed(2); this.ch.style.transform = at(cx - 410, cy - 100);
      const sh = [seg(t, C.a - 0.3, C.a + 0.9), seg(t, C.b - 0.3, C.b + 0.9), seg(t, C.c - 0.3, C.c + 0.9)].map(eo);
      chartRender(this.host, 't-ch', V, [3.3, 3.1, 3.0], sh, t > C.c + 1.2 ? 0 : -1, t);
      // owner reads the chart; chef beside him
      pose(this.o, 't-o', { f: mix([8, 6], R.reach(P(560, FL, gw, 1), cx - 330, cy + 20), clampU(t, C.a - 0.4, C.a + 0.2) * (1 - clampU(t, C.but - 0.3, C.but + 0.2))), b: [-8, 4], look: [4, -2] }); stand(this.o, t, -0.3, 560, FL, 1);
      // the booking slips on a table and the lead's tap on "do they all come to collect?"
      const top = R.tbl(this.tb, 2050, FL, 560);
      this.ss.forEach((e, i) => place(e, t, C.but - 0.2 + i * 0.1, mid(1900 + i * 100, top - 40 - i * 4), (i - 1) * 5));
      place(this.pk, t, C.on - 0.2, mid(2200, top - 130), -2);
      const PL = P(1620, FL, gw, 1), tap = clampU(t, C.know - 0.3, C.know + 0.3) * (1 - clampU(t, C.come + 0.9, C.come + 1.4));
      pose(this.l, 't-l', { f: mix([8, 6], R.reach(PL, 2190, top - 100 + 14 * Math.sin(t * 7) * (t > C.know ? 1 : 0)), tap), b: [-8, 4], look: [4, 1] }); stand(this.l, t, C.but - 0.5, 1620, FL, 1);
      const look = t > C.on - 0.3 ? 4 : -2; pose(this.c, 't-c', { f: [8, 6], b: [-8, 4], look: [look, 0] }); stand(this.c, t, C.a - 0.3, 1560, FL, t > C.on - 0.3 ? 1 : -1);
      place(this.qm, t, C.know + 0.2, mid(2060, top - 280 + bob(t, 6, 5)), 6);
      const cam = R.path(t, V ? [[0, 960], [C.c + 0.5, 1000], [C.but, 1250], [C.on - 0.5, 1850], [C.come + 1, 1950]] : [[0, 1050], [C.but - 0.4, 1200], [C.on - 0.5, 1550], [C.come + 1, 1550]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 5 flip: change only profit 4 -> 3 and the lunch set moves ahead
  CF.scenes.flip = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'flip'); this.host = host;
      this.C = { cut: T('ลองลดคะแนนกำไร', 'ลดคะแนนกำไร'), from: T('จากสี่'), to: T('เป็นสาม'), left: T('ยอดรับจองเหลือ', 'เหลือสอง'), nine: T('สองจุดเก้า', 'จุดเก้า'), lead: T('ชุดมื้อด่วนขึ้นนำ', 'ขึ้นนำ'), nodec: T('ไม่ได้ฟันธง'), point: T('ต้องไปพิสูจน์', 'พิสูจน์'), which: T('สมมติฐานไหน', 'สมมติฐาน') };
      const W = 2600, gw = V ? 200 : 215;
      host.insertAdjacentHTML('beforeend', R.world('f-wd', W, R.decor('in', W, { x0: 120, gap: 700 }) + R.floor('f-fl', W) + chartHtml('f-ch', V) +
        '<div class="card f-cell" style="position:absolute;left:0;top:0;padding:8px 22px 12px;background:#E3F3EA;text-align:center;white-space:nowrap;transform-origin:50% 50%"><p style="font-weight:700;font-size:' + (V ? 26 : 28) + 'px">💰 กำไร ของรับจอง</p><p class="f-num" style="font-weight:700;font-size:' + (V ? 70 : 80) + 'px;line-height:1;color:var(--ink)">4</p></div>' +
        R.paper('f-eq', '3.3 − 0.4 = 2.9', V ? 38 : 44, '#FFF4E3') + R.paper('f-h', 'สมมติฐาน: มารับครบ?', V ? 30 : 34, '#FFE680', 'border-style:dashed') + R.icon('f-sp', '💥', 110) +
        R.person('f-o', 'owner', gw) + R.person('f-l', 'lead', gw) + R.icon('f-q', '❓', 120)));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('f-wd'), fl: g('f-fl'), ch: g('f-ch'), cell: g('f-cell'), num: g('f-num'), eq: g('f-eq'), h: g('f-h'), sp: g('f-sp'), o: g('f-o'), l: g('f-l'), qm: g('f-q') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gw = V ? 200 : 215, LX = V ? 1900 : 1950;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      const cx = V ? 1380 : 1250, cy = FL - 440, OXf = V ? 900 : 760; this.ch.style.opacity = 1; this.ch.style.transform = at(cx - 410, cy - 100);
      // booking total drops 3.3 -> 2.9 when the profit score goes 4 -> 3; the lunch set (3.1) is crowned
      const dn = eio(seg(t, C.left - 0.2, C.nine + 0.2)), v0 = lerp(3.3, 2.9, dn);
      chartRender(this.host, 'f-ch', V, [v0, 3.1, 3.0], [1, 1, 1], dn > 0.98 ? 1 : 0, t);
      q(this.host, '.f-ch-v0').textContent = (dn > 0.98 ? 2.9 : v0).toFixed(1);
      // the owner holds the profit cell card and swaps 4 for 3 (only that cell)
      const PO = P(OXf, FL, gw, 1), cell = [OXf + 250, FL - 560], chg = clampU(t, C.from - 0.3, C.to + 0.3);
      place(this.cell, t, C.cut - 0.4, mid(cell[0] - 130, cell[1] + 40), -2); this.num.textContent = t > C.to - 0.05 ? '3' : '4'; this.num.style.color = t > C.to - 0.05 ? '#E5402F' : 'var(--ink)';
      sc(this.cell, pop2(t, C.to - 0.05, 0.14));
      pose(this.o, 'f-o', { f: mix([8, 6], R.reach(PO, cell[0] - 130, cell[1] + 90), clampU(t, C.cut - 0.4, C.cut + 0.2)), b: [-8, 4], look: [4, -2] }); stand(this.o, t, -0.3, OXf, FL, 1);
      place(this.eq, t, C.left - 0.2, mid(cx + (V ? 180 : 350), cy - 190), 2);
      place(this.sp, t, C.to + 0.05, mid(cell[0] + 10, cell[1] - 70), 8); fadeAfter(this.sp, t, C.to + 0.7, 0.3);
      // the lead looks at the new order; the hypothesis tag; a question mark
      pose(this.l, 'f-l', { f: [8, 6], b: [-8, 4], look: [-4, -2] }); stand(this.l, t, C.left - 0.4, LX, FL, -1);
      place(this.h, t, C.point - 0.2, mid(LX - 300, FL - 190), -2); place(this.qm, t, C.which - 0.1, mid(LX, FL - R.height('lead', gw) - 70 + bob(t, 6, 5)), 5);
      const cam = R.path(t, V ? [[0, 1280, 0.88], [C.point - 0.5, 1300, 0.88], [C.point + 0.3, 1700, 0.9], [C.which + 1, 1700, 0.9]] : [[0, 1250, 1], [C.which + 1, 1350, 1.07]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 6 close: a small trial, the chef raises a hand before "open", next episode
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close'); this.host = host;
      this.C = { trial: T('ลองรับจองวงเล็ก', 'วงเล็ก'), got: T('มารับ'), left: T('ของเหลือ'), prof: T('และกำไร', 'กำไร'), again: T('กลับมาให้คะแนนใหม่', 'ให้คะแนนใหม่'), before: T('ก่อนกดเปิด', 'กดเปิด'), chef: T('หัวหน้าครัวขอคิด', 'ขอคิด'), fail: T('วันที่แผนพัง', 'แผนพัง'), ep: T('ตอนหน้า'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      const W = 2400, gw = V ? 205 : 220;
      host.insertAdjacentHTML('beforeend', R.world('c-wd', W, R.decor('in', W, { x0: 140, gap: 700 }) + R.floor('c-fl', W) + R.person('c-o', 'owner', gw) + R.table('c-tb', V ? 900 : 800) +
        '<div class="card c-cl" style="position:absolute;left:0;top:0;padding:10px 22px 14px;background:#fff;transform-origin:50% 50%;white-space:nowrap"><p style="font-weight:700;font-size:' + (V ? 30 : 32) + 'px;margin-bottom:4px">🧪 รับจองวงเล็ก</p>' +
        ['มารับจริง', 'ของเหลือ', 'กำไร'].map((n, i) => '<p class="c-r' + i + '" style="font-weight:700;font-size:' + (V ? 28 : 30) + 'px;margin:2px 0;opacity:0;white-space:nowrap">☐ ' + n + '</p>').join('') + '</div>' +
        '<div class="card c-ph" style="position:absolute;left:0;top:0;padding:8px 18px 12px;background:#fff;text-align:center;white-space:nowrap;transform-origin:50% 50%"><p style="font-size:' + (V ? 60 : 66) + 'px;line-height:1">📱</p><p class="c-btn" style="font-weight:700;font-size:' + (V ? 28 : 30) + 'px;background:var(--d);color:#fff;border-radius:10px;padding:2px 14px 6px;margin-top:4px">เปิดรับจอง</p></div>' +
        R.icon('c-stop', '✋', 110) + R.icon('c-q', '❓', 110) +
        R.person('c-ch', 'chef', gw)) +
        KIT.nextCard(V, 'cl-next', 'Pre-mortem', 'คิดย้อนจากวันที่มัน “ไปไม่รอด” ก่อนเริ่มจริง') + KIT.siteBlock(V, 'Decision Analysis'));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('c-wd'), fl: g('c-fl'), tb: g('c-tb'), cl: g('c-cl'), rs: [0, 1, 2].map((i) => g('c-r' + i)), ph: g('c-ph'), btn: g('c-btn'), stop: g('c-stop'), qm: g('c-q'), o: g('c-o'), ch: g('c-ch') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gw = V ? 205 : 220, out = C.ep - 0.5;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      const OXs = V ? 1020 : 880, CLX = V ? 1250 : 1190, PHX = V ? 1540 : 1480, CHX = V ? 1780 : 1750, top = R.tbl(this.tb, V ? 1300 : 1200, FL, V ? 900 : 800), PO = P(OXs, FL, gw, 1);
      place(this.cl, t, C.trial - 0.4, mid(CLX, top - 110), -2);
      [C.got, C.left, C.prof].forEach((tt, i) => { this.rs[i].style.opacity = seg(t, tt - 0.2, tt + 0.1).toFixed(2); if (t > tt + 0.2) this.rs[i].textContent = this.rs[i].textContent.replace('☐', '☑'); });
      place(this.ph, t, C.before - 0.8, mid(PHX, top - 66), 2);
      // the owner's finger goes toward the open button (phone) and stops when the chef raises a hand
      const reach = clampU(t, C.before - 0.4, C.before + 0.7) * (1 - clampU(t, C.chef + 0.6, C.chef + 1.1)), stopH = clampU(t, C.chef - 0.3, C.chef + 0.4);
      const bt = [PHX, top - 40], arm0 = R.reach(PO, bt[0] - 40, bt[1] - 20);
      pose(this.o, 'c-o', { f: mix([8, 6], arm0, reach), b: [-8, 4], look: [4, t > C.chef ? -2 : 0] }); stand(this.o, t, -0.3, OXs, FL, 1);
      const PC = P(CHX, FL, gw, -1);
      pose(this.ch, 'c-ch', { f: mix([8, 6], [160, 8], stopH), b: [-8, 4], look: [-4, 0] }); stand(this.ch, t, C.chef - 0.7, CHX, FL, -1);
      place(this.stop, t, C.chef + 0.1, mid(CHX - 60, FL - R.height('chef', gw) - 20 + bob(t, 4, 4)), -6); fadeAfter(this.stop, t, C.ep - 0.6, 0.3);
      place(this.qm, t, C.fail + 0.2, mid(960, FL - R.height('owner', gw) - 70 + bob(t, 6, 5)), 5); fadeAfter(this.qm, t, C.ep - 0.6, 0.3);
      this.btn.style.background = t > C.chef ? '#8A8F99' : 'var(--d)';
      const cam = R.path(t, V ? [[0, 1400, 0.78], [C.ep, 1400, 0.78]] : [[0, 1250, 1], [C.ep, 1300, 1.06]]);
      R.cam(this.wd, V, cam.cx, cam.z);
      this.wd.style.opacity = (1 - seg(t, out, out + 0.3)).toFixed(2);
      endRender(this.host, t, V, C.ep - 0.1, C.see < 1 ? C.nm - 0.8 : C.see, C.nm);
    },
  };

  R.mount();
})();
