/* Pre-mortem, episode 17 of the restaurant series: 90-second remake on ContentWriter's batch C brief (batch-C-EP14-15-16-17.md).
   Story shown by people: the owner's finger hovers over the open-booking button (booking is full); a dashed "imagined" frame shows
   leftover food, waiting plates and a red profit notebook six months on; the owner puts the phone down and steps back while three
   people write alone; each of them points at a different imagined failure (rain, kitchen queue, price); the team picks three, puts a
   name beside each and asks "who sees it first, what can they do?"; the front calls to confirm pickup time and splits booked from
   collected; the kitchen splits pickup rounds and stops adding orders when the shop queue passes the target; purchasing checks the
   price before opening; the owner presses open on day one and asks how many plates were really collected.
   Everything imagined sits in a dashed frame labelled "สมมติ". No percentages, no profit threshold number, no chance of risk.
   The episode ends on the site name only (the brief's narration has no next-episode name). Cues are spoken words.
   Built on clips/_shared/kit.js and _r90/r90kit.js. */
(() => {
  const CF = window.CF, KIT = window.KIT, R = window.R90, K = CF.K, { seg, lerp, eio, eob, eo } = K;
  const { HEARD, LAY, at, mid, q, box } = KIT;
  const { place, fadeAfter, bob, stand, pose, hand, held, mix, step, phase } = R;
  const FL = R.FLOOR;
  const P = (x, y, w, face) => ({ x, y, w, face });
  const clampU = (t, a, b) => eio(seg(t, a, b));
  const sc = (el, v) => { el.style.transform += ' scale(' + v.toFixed(3) + ')'; };
  // an "imagined" frame: dashed border, small tag "สมมติ"
  const hypo = (cls, w, h, tag) => '<div class="' + cls + '" data-lint="skip" style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;border:7px dashed #8A8F99;border-radius:28px;background:rgba(255,255,255,.35);opacity:0;transform-origin:0 0"><p style="position:absolute;left:18px;top:-24px;background:#8A8F99;color:#fff;font-weight:700;font-size:28px;padding:0 18px 6px;border-radius:999px;white-space:nowrap">' + (tag || 'สมมติ') + '</p></div>';
  const endSite = (host, t, V, tSee, tName) => { const Q = V ? { see: [80, 960], name: [80, 1025], url: [80, 1215], org: [80, 1265], ai: [80, 1310] } : { see: [110, 560], name: [110, 650], url: [110, 830], org: [110, 890], ai: [110, 970] };
    CF.pop(q(host, '.cl-see'), t, tSee, undefined, at(Q.see[0], Q.see[1])); CF.pop(q(host, '.cl-name'), t, tName, undefined, at(Q.name[0], Q.name[1]), -2); CF.pop(q(host, '.cl-url'), t, tName + 0.4, undefined, at(Q.url[0], Q.url[1])); CF.pop(q(host, '.cl-org'), t, tName + 0.6, undefined, at(Q.org[0], Q.org[1])); CF.pop(q(host, '.cl-ai'), t, tName + 0.8, undefined, at(Q.ai[0], Q.ai[1])); };
  const phoneHtml = (cls, V) => '<div class="card ' + cls + '" style="position:absolute;left:0;top:0;padding:8px 18px 12px;background:#fff;text-align:center;white-space:nowrap;transform-origin:50% 50%"><p style="font-size:' + (V ? 56 : 62) + 'px;line-height:1">📱</p><p class="' + cls + '-f" style="font-weight:700;font-size:' + (V ? 24 : 26) + 'px;color:var(--d);margin-top:2px">จองเต็ม ✔</p><p class="' + cls + '-b" style="font-weight:700;font-size:' + (V ? 28 : 30) + 'px;background:var(--d);color:#fff;border-radius:10px;padding:2px 14px 6px;margin-top:4px">เปิดรับจอง</p></div>';

  // =========================================================================================== 1 open: booking is full, then an imagined failure six months on
  CF.scenes.open = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'open'); this.host = host;
      this.C = { full: T('ยอดจองเต็ม', 'จองเต็ม'), loss: T('ร้านขาดทุน', 'ขาดทุน'), what: T('เกิดอะไรขึ้น'), assume: T('สมมติ'), six: T('หกเดือน'), quit: T('เลิกรับจอง'), start: T('ก่อนเริ่มวันนี้', 'ก่อนเริ่ม'), listen: T('ลองฟัง'), doers: T('คนที่ต้องลงมือ', 'ลงมือ'), fail: T('แผนพังตรงไหน', 'พังตรงไหน') };
      const W = 2400, gw = V ? 200 : 215;
      host.insertAdjacentHTML('beforeend', R.world('o-wd', W, R.decor('in', W, { x0: 120, gap: 640 }) + R.floor('o-fl', W) + R.person('o-o', 'owner', gw) + R.table('o-tb', 700) + phoneHtml('o-ph', V) +
        hypo('o-hy', V ? 620 : 760, V ? 400 : 330, 'สมมติ · อีกหกเดือน') + R.icon('o-nb', '📒', 110, 'กำไร', 30) + R.icon('o-dn', '📉', 80) + R.icon('o-f1', '🍲', 100, 'อาหารเหลือ', 26) + R.icon('o-f2', '🍽️', 100, 'จานรอ', 26) + R.icon('o-q', '❓', 120) +
        R.person('o-c', 'chef', gw) + R.person('o-l', 'lead', gw) + R.person('o-b', 'buyer', gw)));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('o-wd'), fl: g('o-fl'), o: g('o-o'), tb: g('o-tb'), ph: g('o-ph'), hy: g('o-hy'), nb: g('o-nb'), dn: g('o-dn'), f1: g('o-f1'), f2: g('o-f2'), qm: g('o-q'), c: g('o-c'), l: g('o-l'), b: g('o-b') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gw = V ? 200 : 215;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      const top = R.tbl(this.tb, 1100, FL, 700), PH = [1250, top - 70];
      place(this.ph, t, 0.1, mid(PH[0], PH[1]), 2); this.ph.style.transform += ' scale(' + (1 + 0.06 * Math.sin(t * 4) * (t > C.full ? 1 : 0)).toFixed(3) + ')';
      // the owner's finger hovers over the button (it never lands)
      const PO = P(900, FL, gw, 1), hov = clampU(t, C.full - 0.6, C.full + 0.3), tgt = [PH[0] - 20, PH[1] + 20 - 10 * (0.5 + 0.5 * Math.sin(t * 3))];
      pose(this.o, 'o-o', { f: mix([8, 6], R.reach(PO, tgt[0], tgt[1] - 40), hov), b: [-8, 4], look: [4, 2] }); stand(this.o, t, -0.3, 900, FL, 1);
      place(this.qm, t, C.what - 0.2, mid(960, FL - R.height('owner', gw) - 70 + bob(t, 6, 5)), 5); fadeAfter(this.qm, t, C.assume + 0.4, 0.3);
      // the imagined frame: profit notebook in red, food left over, plates waiting
      const hx = 1100, hy = FL - 600, hw = V ? 620 : 760;
      this.hy.style.opacity = seg(t, C.loss - 0.3, C.loss).toFixed(2); this.hy.style.transform = at(hx - hw / 2, hy) + ' scale(' + (0.7 + 0.3 * eob(seg(t, C.loss - 0.3, C.loss + 0.3), 1.6)).toFixed(3) + ')';
      place(this.nb, t, C.loss + 0.1, mid(hx - hw * 0.3, hy + 160), -3); place(this.dn, t, C.loss + 0.5, mid(hx - hw * 0.3 + 70, hy + 90), 8);
      place(this.f1, t, C.six + 0.2, mid(hx, hy + 170), 3); place(this.f2, t, C.quit + 0.1, mid(hx + hw * 0.3, hy + 170), -3);
      [this.nb, this.dn, this.f1, this.f2].forEach((e) => { e.style.filter = 'grayscale(.35)'; });
      // the people who must do the work walk in while he says "listen to them"
      const wk = clampU(t, C.listen - 0.4, C.fail + 0.3);
      [[this.c, 'o-c', 'chef', 1700, 2000], [this.l, 'o-l', 'lead', 1500, 1840], [this.b, 'o-b', 'buyer', 1900, 2200]].forEach(([e, cls, role, xe, xs], i) => { const x = lerp(xs + 300, xe, clampU(t, C.listen - 0.4 + i * 0.25, C.fail + 0.3 + i * 0.2)), mv = t > C.listen - 0.4 + i * 0.25 && t < C.fail + 0.5 + i * 0.2;
        pose(e, cls, { f: [8, 6], b: [-8, 4], walk: mv ? t * 11 + i : undefined, look: [-4, 0] }); stand(e, t, C.listen - 0.5 + i * 0.25, x, FL, -1, step(t, C.listen - 0.4 + i * 0.25, C.fail + 0.5 + i * 0.2, 6)); });
      const cam = R.path(t, V ? [[0, 1050], [C.loss, 1080], [C.listen, 1250], [C.fail + 1, 1500]] : [[0, 1100, 1], [C.listen, 1250, 1.04], [C.fail + 1, 1350, 1.04]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 2 silent: everyone writes alone; the owner stays out of it
  CF.scenes.silent = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'silent'); this.host = host;
      this.C = { team: T('ทีมให้แต่ละคน', 'แต่ละคน'), quiet: T('เขียนเงียบ ๆ', 'เงียบ'), before: T('ก่อนคุย'), front: T('หน้าร้าน'), kit: T('ครัว'), buy: T('จัดซื้อ'), angle: T('คนละมุม'), ifo: T('ถ้าเจ้าของตอบก่อน', 'เจ้าของตอบก่อน'), hear: T('ได้ยินแต่คำตอบ', 'ได้ยินแต่'), want: T('อยากฟัง') };
      const W = 2500, gw = V ? 190 : 205;
      host.insertAdjacentHTML('beforeend', R.world('s-wd', W, R.decor('in', W, { x0: 120, gap: 650 }) + R.floor('s-fl', W) +
        R.person('s-o', 'owner', gw) + R.icon('s-ph', '📱', 76) +
        [['🏪', 'หน้าร้าน'], ['🍳', 'ครัว'], ['📦', 'จัดซื้อ']].map(([e, n], i) => R.lbl('s-st' + i, e, n, V ? 26 : 28, '#fff') + R.icon('s-pad' + i, '📝', 70) + R.icon('s-n' + i, '🟨', 56)).join('') +
        R.person('s-p0', 'lead', gw) + R.person('s-p1', 'chef', gw) + R.person('s-p2', 'buyer', gw) +
        '<div class="card s-board" style="position:absolute;left:0;top:0;width:360px;height:230px;background:#fff;opacity:0;transform-origin:50% 50%"><p style="font-weight:700;font-size:28px;color:var(--ink2);margin:8px 14px">เหตุที่แผนพัง</p><p class="s-bw" style="font-weight:700;font-size:34px;margin:8px 14px;opacity:0">ตามที่เจ้าของว่า</p></div>' +
        '<div class="s-gh" style="position:absolute;left:0;top:0;opacity:0;filter:grayscale(1);transform-origin:50% 100%"></div>' + R.icon('s-q', '❓', 110)));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('s-wd'), fl: g('s-fl'), o: g('s-o'), ph: g('s-ph'), sts: [0, 1, 2].map((i) => g('s-st' + i)), pads: [0, 1, 2].map((i) => g('s-pad' + i)), ns: [0, 1, 2].map((i) => g('s-n' + i)), ps: [0, 1, 2].map((i) => g('s-p' + i)), board: g('s-board'), bw: g('s-bw'), gh: g('s-gh'), qm: g('s-q') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gw = V ? 190 : 205;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      // the owner puts the phone down and steps back with hands behind him
      const PO = P(1250, FL, gw, 1), dn = clampU(t, 0.2, 1.0);
      pose(this.o, 's-o', { f: mix([60, 80], [-6, 6], dn), b: [-6, 4], look: [4, 0], still: dn > 0.9 }); stand(this.o, t, -0.3, 1250, FL, 1);
      const hp = hand(PO, 'f', mix([60, 80], [-6, 6], dn)); place(this.ph, t, 0.0, mid(lerp(hp[0] + 8, 1330, dn), lerp(hp[1] - 14, FL - 60, dn)), 20 * (1 - dn));
      // three stations, three people writing alone (pad in one hand, pen hand moving)
      const sx = [550, 1000, 1900], roles = ['s-p0', 's-p1', 's-p2'], tw = [C.front, C.kit, C.buy];
      this.ps.forEach((e, i) => { const P_ = P(sx[i], FL, gw, 1), wr = Math.sin(t * 7 + i * 2) * 0.5 + 0.5, on = clampU(t, C.quiet - 0.4 + i * 0.2, C.quiet + 0.2 + i * 0.2);
        const arm = mix([8, 6], mix([60, 90], [48, 100], wr), on);
        pose(e, roles[i], { f: arm, b: mix([-8, 4], [66, 62], on), look: [3, 4] }); stand(e, t, -0.2 + i * 0.1, sx[i], FL, 1);
        place(this.sts[i], t, tw[i] - 0.3, mid(sx[i] + 20, FL - R.height(['lead', 'chef', 'buyer'][i], gw) - 90), (i - 1) * 3);
        const hb = hand(P_, 'b', [66, 62]); place(this.pads[i], t, C.quiet - 0.4 + i * 0.2, mid(hb[0] + 4, hb[1] - 14), 4);
        place(this.ns[i], t, C.before + 0.2 + i * 0.5, mid(sx[i] + 170, FL - 110 - 4 * i), (i - 1) * 6); });
      // if the owner answered first: a grey ghost of him writes the answer on the board and the notes bend toward it
      const gx = lerp(1250, 1520, clampU(t, C.ifo - 0.2, C.ifo + 1.0)), bx = 1400, by = FL - 520;
      this.board.style.opacity = seg(t, C.ifo - 0.2, C.ifo + 0.2).toFixed(2); this.board.style.transform = at(bx - 180, by - 115) + ' scale(' + (0.6 + 0.4 * eob(seg(t, C.ifo - 0.2, C.ifo + 0.3), 1.5)).toFixed(3) + ')';
      this.bw.style.opacity = seg(t, C.hear - 0.1, C.hear + 0.3).toFixed(2);
      place(this.qm, t, C.want - 0.1, mid(1400, FL - 470 + bob(t, 6, 5) + 330), 5);
      this.ns.forEach((e) => { e.style.filter = t > C.hear ? 'grayscale(.9)' : ''; });
      const cam = R.path(t, V ? [[0, 1250], [C.quiet, 1000], [C.angle, 1500], [C.ifo, 1400], [C.want + 1, 1450]] : [[0, 1250, 1], [C.want + 1, 1300, 1.05]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 3 risks: three imagined failures, one per person
  CF.scenes.risks = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'risks'); this.host = host;
      this.C = { f: T('หน้าร้านกลัว', 'หน้าร้าน'), rain: T('ฝนตก'), nocome: T('ไม่มารับ'), k: T('ครัวกลัว', 'ครัว'), same: T('มาพร้อมกัน'), wait: T('ลูกค้าในร้านรอ', 'ในร้านรอ'), b: T('จัดซื้อกลัว', 'จัดซื้อ'), up: T('ของแพงขึ้น'), old: T('ราคาเดิม'), all: T('ทั้งหมดคือความเสี่ยง', 'ความเสี่ยง'), prep: T('ต้องเตรียมรับมือ', 'เตรียมรับมือ') };
      const W = 3300, gw = V ? 190 : 205;
      host.insertAdjacentHTML('beforeend', R.world('r-wd', W, R.decor('in', W, { x0: 120, gap: 650 }) + R.floor('r-fl', W) +
        hypo('r-h0', 640, 560) + hypo('r-h1', 700, 560) + hypo('r-h2', 700, 560) +
        R.icon('r-door', '🚪', 190) + R.icon('r-rain', '🌧️', 150) + R.table('r-sh', 380) + [0, 1, 2].map((i) => R.icon('r-bx' + i, '🍱', 80)).join('') + R.paper('r-nc', 'ไม่มีคนมารับ', 28, '#fff') +
        [0, 1, 2].map((i) => R.icon('r-tk' + i, '🧾', 70)).join('') + R.icon('r-clk', '⏰', 80) + R.paper('r-wt', 'ลูกค้าในร้านรอ', 28, '#fff') +
        R.lbl('r-pn', '🏷️', 'ต้นทุนใหม่ ▲', V ? 26 : 28, '#FFE0DA') + R.lbl('r-po', '🍜', 'ราคาเดิม', V ? 26 : 28, '#FFF4E3') + R.icon('r-ne', '≠', 80) +
        R.person('r-l', 'lead', gw) + R.person('r-c', 'chef', gw) + R.person('r-g', 'guest', gw, '#245FA6') + R.person('r-b', 'buyer', gw) +
        '<div class="r-sum" style="position:absolute;left:0;top:0;display:flex;gap:16px;opacity:0">' + [['🌧️', 'ฝน/ไม่มารับ'], ['⏳', 'คิวชนกัน'], ['💸', 'ของแพง']].map(([e, n]) => '<div class="card" style="position:relative;padding:6px 18px 10px;background:#fff;text-align:center;white-space:nowrap"><p style="font-size:50px;line-height:1">' + e + '</p><p style="font-weight:700;font-size:26px">' + n + '</p></div>').join('') + '</div>'));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('r-wd'), fl: g('r-fl'), h: [0, 1, 2].map((i) => g('r-h' + i)), door: g('r-door'), rain: g('r-rain'), sh: g('r-sh'), bx: [0, 1, 2].map((i) => g('r-bx' + i)), nc: g('r-nc'), tk: [0, 1, 2].map((i) => g('r-tk' + i)), clk: g('r-clk'), wt: g('r-wt'), pn: g('r-pn'), po: g('r-po'), ne: g('r-ne'), l: g('r-l'), c: g('r-c'), g: g('r-g'), b: g('r-b'), sum: g('r-sum') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gw = V ? 190 : 205;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      const pf = (el, x, w, t0) => { el.style.opacity = seg(t, t0 - 0.3, t0).toFixed(2); el.style.transform = at(x - w / 2, FL - 590) + ' scale(' + (0.7 + 0.3 * eob(seg(t, t0 - 0.3, t0 + 0.3), 1.6)).toFixed(3) + ')'; };
      pf(this.h[0], 600, 640, C.f); pf(this.h[1], 1620, 700, C.k); pf(this.h[2], 2660, 700, C.b);
      // 1 front of shop: rain, boxes nobody collects, the lead points at them
      place(this.door, t, C.f - 0.1, mid(780, FL - 110), 0); place(this.rain, t, C.rain - 0.2, mid(780, FL - 330 + bob(t, 8, 5)), 0);
      const topS = R.tbl(this.sh, 520, FL, 380); this.bx.forEach((e, i) => place(e, t, C.f + 0.2 + i * 0.15, mid(430 + i * 100, topS - 44), (i - 1) * 4)); place(this.nc, t, C.nocome - 0.2, mid(530, topS - 150), -3);
      const PL = P(300, FL, gw, 1), pl = clampU(t, C.f - 0.2, C.f + 0.5) * (1 - clampU(t, C.k - 0.4, C.k));
      pose(this.l, 'r-l', { f: mix([8, 6], R.reach(PL, 480, topS - 50), pl), b: [-8, 4], look: [4, 1] }); stand(this.l, t, C.f - 0.5, 300, FL, 1);
      // 2 kitchen: booking tickets and in-store customers arrive together, the shop customer waits
      this.tk.forEach((e, i) => { const u = eio(seg(t, C.same - 0.5 + i * 0.15, C.same + 0.6 + i * 0.15)); place(e, t, C.same - 0.5 + i * 0.15, mid(lerp(1350 + i * 20, 1640 + (i - 1) * 60, u), FL - 300 - 30 * Math.sin(u * 3.14)), (i - 1) * 8); });
      const PC = P(1450, FL, gw, 1), pc = clampU(t, C.k - 0.2, C.k + 0.5) * (1 - clampU(t, C.b - 0.4, C.b));
      pose(this.c, 'r-c', { f: mix([8, 6], R.reach(PC, 1640, FL - 290), pc), b: [-8, 4], look: [4, 2] }); stand(this.c, t, C.k - 0.5, 1450, FL, 1);
      const PG = P(1900, FL, gw, -1); pose(this.g, 'r-g', { f: [8, 6], b: [-8, 4], look: [-4, 0] }); stand(this.g, t, C.wait - 0.5, 1900, FL, -1);
      place(this.clk, t, C.wait - 0.2, mid(1900, FL - R.height('guest', gw) - 60 + bob(t, 5, 6)), 6); place(this.wt, t, C.wait + 0.1, mid(1900, FL - R.height('guest', gw) - 150), -2);
      // 3 purchasing: the cost label goes up but the menu price stays
      const PB = P(2480, FL, gw, 1), pb = clampU(t, C.b - 0.2, C.b + 0.5);
      pose(this.b, 'r-b', { f: mix([8, 6], R.reach(PB, 2680, FL - 330), pb), b: [-8, 4], look: [4, 1] }); stand(this.b, t, C.b - 0.5, 2480, FL, 1);
      place(this.pn, t, C.up - 0.2, mid(2640, FL - 400 - 10 * Math.sin(t * 5) * (t > C.up ? 1 : 0)), -3); place(this.ne, t, C.old - 0.4, mid(2760, FL - 400), 0); place(this.po, t, C.old - 0.2, mid(2900, FL - 400), 3);
      // the three imagined failures gather at the end
      const gx = V ? 1650 : 1650; this.sum.style.opacity = seg(t, C.all - 0.2, C.all + 0.3).toFixed(2); this.sum.style.transform = at(gx - (V ? 330 : 380), FL - 800 + 20 * (1 - eo(seg(t, C.all - 0.2, C.all + 0.4))));
      const cam = R.path(t, V ? [[0, 650], [C.nocome, 700], [C.k - 0.4, 1000], [C.k + 0.6, 1650], [C.b - 0.4, 1900], [C.b + 0.6, 2650], [C.all - 0.3, 2600], [C.all + 0.6, 1650], [C.prep + 1, 1650]] : [[0, 800], [C.k - 0.5, 900], [C.k + 0.5, 1500], [C.b - 0.5, 1700], [C.b + 0.5, 2300], [C.all - 0.3, 2300], [C.all + 0.7, 1650], [C.prep + 1, 1650]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 4 owners: three picked, a name beside each, confirm pickup, split booked from collected
  CF.scenes.owners = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'owners'); this.host = host;
      this.C = { pick: T('เลือกสามเรื่อง', 'สามเรื่อง'), ask: T('ใครจะเห็นก่อน'), what: T('ทำอะไรได้'), front: T('หน้าร้านยืนยัน', 'ยืนยันเวลา'), split: T('แยกยอดจอง'), real: T('ยอดมารับจริง', 'มารับจริง'), left: T('ของเหลือ'), gone: T('หายไป'), sold: T('ขายหมด') };
      const W = 3000, gw = V ? 190 : 205, cards = [['🌧️', 'ฝน/ไม่มารับ', '🏪 หน้าร้าน'], ['⏳', 'คิวชนกัน', '🍳 ครัว'], ['💸', 'ของแพง', '📦 จัดซื้อ']];
      host.insertAdjacentHTML('beforeend', R.world('w-wd', W, R.decor('in', W, { x0: 120, gap: 650 }) + R.floor('w-fl', W) + cards.map(([e, n, o], i) => R.lbl('w-c' + i, e, n, V ? 26 : 28, '#fff') + R.pill('w-o' + i, o, V ? 26 : 28, ['#245FA6', '#1D2430', '#6B3FA0'][i])).join('') + R.icon('w-q', '❓', 120) +
        R.person('w-l', 'lead', gw) + R.icon('w-tel', '📞', 80) + R.icon('w-clk', '🕐', 90) + R.paper('w-ct', 'ยืนยันเวลารับ', V ? 28 : 30, '#E3F3EA') +
        '<div class="card w-led" style="position:absolute;left:0;top:0;padding:10px 20px 14px;background:#fff;opacity:0;white-space:nowrap;transform-origin:50% 50%"><div style="display:flex;gap:28px;text-align:center"><div><p style="font-weight:700;font-size:' + (V ? 26 : 28) + 'px">ยอดจอง</p><p style="font-size:' + (V ? 44 : 50) + 'px;line-height:1.05">🍽️🍽️🍽️🍽️<br>🍽️🍽️🍽️🍽️</p></div><div><p style="font-weight:700;font-size:' + (V ? 26 : 28) + 'px">มารับจริง</p><p style="font-size:' + (V ? 44 : 50) + 'px;line-height:1.05">🍽️🍽️🍽️<br><span style="opacity:.25">🍽️🍽️🍽️🍽️🍽️</span></p></div></div></div>' +
        R.table('w-tb', 420) + [0, 1, 2].map((i) => R.icon('w-lf' + i, '🍲', 80)).join('') + box('w-sign', '<div style="background:#E5402F;color:#fff;font-weight:700;font-size:' + (V ? 40 : 46) + 'px;padding:6px 26px 14px;border:6px solid var(--ink);border-radius:16px;white-space:nowrap">ขายหมด</div>') + R.person('w-w', 'waiter', gw)));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('w-wd'), fl: g('w-fl'), cs: [0, 1, 2].map((i) => g('w-c' + i)), os: [0, 1, 2].map((i) => g('w-o' + i)), qm: g('w-q'), l: g('w-l'), tel: g('w-tel'), clk: g('w-clk'), ct: g('w-ct'), led: g('w-led'), tb: g('w-tb'), lf: [0, 1, 2].map((i) => g('w-lf' + i)), sign: g('w-sign'), w: g('w-w') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gw = V ? 190 : 205;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      // three chosen risks on the wall, a name placed beside each
      const cx = [780, 1000, 1220], cy = FL - 520;
      this.cs.forEach((e, i) => { place(e, t, C.pick + i * 0.35 - 0.2, mid(cx[i] - 20 + i * 40, cy + (i % 2) * 8), (i - 1) * 3); place(this.os[i], t, C.ask + i * 0.45 - 0.2, mid(cx[i] - 20 + i * 40, cy + 110), (i - 1) * 2); });
      place(this.qm, t, C.what - 0.3, mid(1000, cy - 150 + bob(t, 6, 5)), 5); fadeAfter(this.qm, t, C.front, 0.3);
      // the front-of-house lead phones to confirm the pickup time
      const PL = P(1700, FL, gw, 1), ph = clampU(t, C.front - 0.5, C.front + 0.4) * (1 - clampU(t, C.split, C.split + 0.5)), lArm = mix([8, 6], [140, 42], ph);
      pose(this.l, 'w-l', { f: lArm, b: [-8, 4], look: [4, 0] }); stand(this.l, t, C.pick - 0.4, 1700, FL, 1);
      const hl = hand(PL, 'f', lArm); place(this.tel, t, C.front - 0.4, mid(hl[0] + 4, hl[1] - 10), -20); this.tel.style.opacity = (+this.tel.style.opacity * (1 - clampU(t, C.split, C.split + 0.4))).toFixed(2);
      place(this.clk, t, C.front + 0.1, mid(1760, FL - R.height('lead', gw) - 70 + bob(t, 4, 5)), 4); place(this.ct, t, C.front + 0.2, mid(1920, FL - R.height('lead', gw) - 150), 2);
      // booked vs really collected, side by side
      this.led.style.opacity = seg(t, C.split - 0.2, C.split + 0.2).toFixed(2); this.led.style.transform = mid(2150, FL - 520) + ' scale(' + (0.7 + 0.3 * eob(seg(t, C.split - 0.2, C.split + 0.4), 1.5)).toFixed(3) + ')';
      // leftovers hide behind a "sold out" sign; the waiter lifts the sign away
      const topT = R.tbl(this.tb, 2550, FL, 420); this.lf.forEach((e, i) => place(e, t, C.left - 0.2 + i * 0.12, mid(2460 + i * 90, topT - 44), (i - 1) * 4));
      const hide = clampU(t, C.gone - 0.5, C.gone + 0.2) * (1 - clampU(t, C.sold + 0.5, C.sold + 1.2)), PW = P(2800, FL, gw, -1), lift = clampU(t, C.sold + 0.3, C.sold + 1.1);
      const wArm = mix([8, 6], R.reach(PW, 2560, topT - 70), lift);
      pose(this.w, 'w-w', { f: wArm, b: [-8, 4], look: [-4, 2] }); stand(this.w, t, C.left - 0.3, 2800, FL, -1);
      const sx = lerp(2560, 2700, lift), sy = lerp(topT - 60, topT - 150, lift); place(this.sign, t, C.gone - 0.4, mid(sx, sy), lerp(0, -14, lift));
      const cam = R.path(t, V ? [[0, 1000], [C.ask, 1000], [C.front - 0.4, 1500], [C.split, 1900], [C.left, 2400], [C.sold + 1, 2500]] : [[0, 1100], [C.ask, 1150], [C.front - 0.4, 1500], [C.split, 1750], [C.left, 2100], [C.sold + 1, 2150]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 5 plans: pickup rounds that stop adding orders; price checked before opening
  CF.scenes.plans = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'plans'); this.host = host;
      this.C = { k: T('ครัวแบ่งรอบรับ', 'แบ่งรอบ'), over: T('เกินเป้า'), stop: T('หยุดเพิ่มยอด'), buyer: T('จัดซื้อเช็กราคา', 'เช็กราคา'), under: T('ต่ำกว่าเกณฑ์'), talk: T('ต้องคุยก่อน', 'คุยก่อน'), ann: T('ประกาศราคา') };
      const W = 3000, gw = V ? 190 : 205;
      host.insertAdjacentHTML('beforeend', R.world('p-wd', W, R.decor('in', W, { x0: 120, gap: 650 }) + R.floor('p-fl', W) +
        [['รอบ ก', 0], ['รอบ ข', 1], ['รอบ ค', 2]].map(([n, i]) => R.lbl('p-r' + i, '🎫', n, V ? 26 : 28, i === 1 ? '#fff' : '#E3F3EA')).join('') + R.icon('p-stp', '🛑', 100) + R.paper('p-stt', 'หยุดเพิ่มยอดรอบนี้', V ? 26 : 28, '#FFE0DA') +
        '<div class="card p-gauge" style="position:absolute;left:0;top:0;width:' + (V ? 360 : 420) + 'px;padding:10px 18px 14px;background:#fff;transform-origin:50% 50%"><p style="font-weight:700;font-size:' + (V ? 26 : 28) + 'px;margin-bottom:8px">คนในร้านรอ</p><div style="position:relative;height:40px;border:5px solid var(--ink);border-radius:10px;background:#F3EEE4"><div class="p-fill" style="position:absolute;left:0;top:0;bottom:0;width:0;background:#E5402F;border-radius:5px"></div><div style="position:absolute;left:62%;top:-12px;bottom:-12px;border-left:6px dashed var(--ink)"></div></div><p style="font-weight:700;font-size:' + (V ? 22 : 24) + 'px;color:var(--ink2);margin:4px 0 0 ' + (V ? 190 : 230) + 'px">เป้า</p></div>' +
        R.table('p-tb', 480) + R.icon('p-calc', '🧮', 90) + R.paper('p-pr', 'ราคาที่จะประกาศ', V ? 26 : 28, '#FFF4E3') +
        '<div class="card p-g2" style="position:absolute;left:0;top:0;width:' + (V ? 360 : 420) + 'px;padding:10px 18px 14px;background:#fff;transform-origin:50% 50%"><p style="font-weight:700;font-size:' + (V ? 26 : 28) + 'px;margin-bottom:8px">💰 กำไร</p><div style="position:relative;height:40px;border:5px solid var(--ink);border-radius:10px;background:#F3EEE4"><div class="p-f2" style="position:absolute;left:0;top:0;bottom:0;width:0;background:#2B7A4B;border-radius:5px"></div><div style="position:absolute;left:55%;top:-12px;bottom:-12px;border-left:6px dashed var(--ink)"></div></div><p style="font-weight:700;font-size:' + (V ? 22 : 24) + 'px;color:var(--ink2);margin:4px 0 0 ' + (V ? 170 : 210) + 'px">เกณฑ์</p></div>' +
        R.icon('p-talk', '💬', 90) + R.paper('p-tt', 'คุยก่อนประกาศ', V ? 26 : 28, '#FFE680') + R.icon('p-hold', '✋', 90) +
        R.person('p-c', 'chef', gw) + R.person('p-b', 'buyer', gw) + R.person('p-o', 'owner', gw)));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('p-wd'), fl: g('p-fl'), rs: [0, 1, 2].map((i) => g('p-r' + i)), stp: g('p-stp'), stt: g('p-stt'), gauge: g('p-gauge'), fill: g('p-fill'), tb: g('p-tb'), calc: g('p-calc'), pr: g('p-pr'), g2: g('p-g2'), f2: g('p-f2'), talk: g('p-talk'), tt: g('p-tt'), hold: g('p-hold'), c: g('p-c'), b: g('p-b'), o: g('p-o') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gw = V ? 190 : 205;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      // kitchen: pickup round cards are handed out; the in-shop wait gauge climbs past the target and the next round is stopped
      const rx = [560, 780, 1000], ry = FL - 330;
      this.rs.forEach((e, i) => place(e, t, C.k - 0.2 + i * 0.35, mid(rx[i], ry), (i - 1) * 3));
      const PC = P(360, FL, gw, 1), hand_ = clampU(t, C.k - 0.4, C.k + 0.4) * (1 - clampU(t, C.over - 0.6, C.over - 0.1)), cArm = mix([8, 6], R.reach(PC, rx[1], ry), hand_ * (0.7 + 0.3 * Math.sin(t * 3)));
      const stopA = clampU(t, C.stop - 0.6, C.stop - 0.1) * (1 - clampU(t, C.stop + 1.4, C.stop + 1.9));
      pose(this.c, 'p-c', { f: mix(cArm, R.reach(PC, rx[2], ry - 10), stopA), b: [-8, 4], look: [4, 0] }); stand(this.c, t, C.k - 0.6, 360, FL, 1);
      place(this.gauge, t, C.k + 1.0, mid(rx[1] + 40, FL - 560), -1);
      this.fill.style.width = (62 * 0 + 20 + 62 * eio(seg(t, C.k + 1.2, C.over + 0.1)) + 8 * eio(seg(t, C.over + 0.1, C.stop))).toFixed(0) + '%';
      place(this.stp, t, C.stop - 0.2, mid(rx[2], ry - 120 + bob(t, 4, 6)), 8); place(this.stt, t, C.stop, mid(rx[2], ry + 110), 2);
      this.rs[2].style.filter = t > C.stop ? 'grayscale(.8)' : '';
      // purchasing: checks the price against the profit line before booking opens; below the line means talk first
      const topB = R.tbl(this.tb, 2100, FL, 480);
      place(this.calc, t, C.buyer - 0.4, mid(2040, topB - 46), -4); place(this.pr, t, C.buyer - 0.2, mid(2230, topB - 44), 2);
      const PB = P(1800, FL, gw, 1), chk = clampU(t, C.buyer - 0.5, C.buyer + 0.3), bArm = mix([8, 6], R.reach(PB, 2030, topB - 50 + 8 * Math.sin(t * 6) * (t < C.under ? 1 : 0)), chk);
      pose(this.b, 'p-b', { f: bArm, b: [-8, 4], look: [4, 2] }); stand(this.b, t, C.buyer - 0.7, 1800, FL, 1);
      place(this.g2, t, C.buyer, mid(2130, FL - 560), 1); this.f2.style.width = (lerp(70, 38, eio(seg(t, C.buyer + 0.6, C.under + 0.2)))).toFixed(0) + '%'; this.f2.style.background = t > C.under ? '#E5402F' : '#2B7A4B';
      place(this.talk, t, C.talk - 0.2, mid(2380, FL - 330 + bob(t, 5, 5)), 4); place(this.tt, t, C.talk, mid(2380, FL - 430), -2);
      const PO = P(2700, FL, gw, -1), hp = clampU(t, C.ann - 0.4, C.ann + 0.3);
      pose(this.o, 'p-o', { f: mix([8, 6], [150, 14], hp), b: [-8, 4], look: [-4, 0] }); stand(this.o, t, C.talk - 0.4, 2700, FL, -1);
      place(this.hold, t, C.ann + 0.1, mid(2630, FL - R.height('owner', gw) - 10 + bob(t, 4, 4)), -6);
      const cam = R.path(t, V ? [[0, 700], [C.over, 800], [C.stop + 1.4, 900], [C.buyer - 0.6, 1900], [C.ann + 1, 2200]] : [[0, 800], [C.stop + 1.4, 900], [C.buyer - 0.6, 1850], [C.ann + 1, 2000]]);
      R.cam(this.wd, V, cam.cx, cam.z);
    },
  };

  // =========================================================================================== 6 close: the owner presses open on day one and asks the new question
  CF.scenes.close = {
    init(host, api) {
      const L = this.L = LAY(api.W, api.H), V = L.V, T = HEARD(api, 'close'); this.host = host;
      this.C = { this_: T('นี่คือพรีมอร์เท็ม', 'พรีมอร์เท็ม'), before: T('วันที่แผนพัง', 'แผนพัง'), team: T('เตรียมคนรับมือ', 'คนรับมือ'), day1: T('วันแรก'), ask: T('ถามใหม่'), plates: T('มารับจริงกี่จาน', 'กี่จาน'), eat: T('ยังได้กินทันไหม', 'กินทันไหม'), see: T('ดูวิธี'), nm: T('เข็มทิศ') };
      const W = 2400, gw = V ? 205 : 220;
      host.insertAdjacentHTML('beforeend', R.world('c-wd', W, R.decor('in', W, { x0: 140, gap: 700 }) + R.floor('c-fl', W) + R.person('c-o', 'owner', gw) + R.table('c-tb', V ? 900 : 800) + phoneHtml('c-ph', V) +
        '<div class="card c-cl" style="position:absolute;left:0;top:0;padding:10px 22px 14px;background:#fff;white-space:nowrap;transform-origin:50% 50%"><p style="font-weight:700;font-size:' + (V ? 26 : 28) + 'px;margin-bottom:4px">📋 แผนที่เตรียมไว้</p>' + ['🌧️ หน้าร้าน', '⏳ ครัว', '💸 จัดซื้อ'].map((n, i) => '<p class="c-r' + i + '" style="font-weight:700;font-size:' + (V ? 26 : 28) + 'px;margin:2px 0;opacity:0">' + n + ' ✔</p>').join('') + '</div>' +
        '<div class="card c-day" style="position:absolute;left:0;top:0;padding:10px 22px 14px;background:#fff;white-space:nowrap;transform-origin:50% 50%"><p style="font-weight:700;font-size:' + (V ? 26 : 28) + 'px;color:var(--ink2);margin-bottom:6px">วันแรก</p><p style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px;margin:4px 0">🍽️ มารับจริง <span style="display:inline-block;width:90px;border-bottom:5px solid var(--ink)">&nbsp;</span> จาน</p><p style="font-weight:700;font-size:' + (V ? 32 : 36) + 'px;margin:4px 0">⏱️ เข้าคิว → ได้อาหาร <span style="display:inline-block;width:70px;border-bottom:5px solid var(--ink)">&nbsp;</span></p></div>' +
        R.icon('c-q', '❓', V ? 130 : 150)) + KIT.siteBlock(V, 'Risk Management · Gary Klein'));
      const g = (c) => q(host, '.' + c);
      Object.assign(this, { wd: g('c-wd'), fl: g('c-fl'), o: g('c-o'), tb: g('c-tb'), ph: g('c-ph'), cl: g('c-cl'), rs: [0, 1, 2].map((i) => g('c-r' + i)), day: g('c-day'), qm: g('c-q'), btn: g('c-ph-b') });
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, gw = V ? 205 : 220, out = C.nm - 1.3, tw = V ? 900 : 800;
      this.fl.style.opacity = 1; this.fl.style.transform = at(0, FL);
      const top = R.tbl(this.tb, V ? 1300 : 1200, FL, tw), OX = V ? 1020 : 880, PHX = V ? 1540 : 1450, PH = [PHX, top - 70];
      place(this.cl, t, C.this_ - 0.3, mid(V ? 1260 : 1150, top - 120), -2); [C.before, C.team, C.team + 0.6].forEach((tt, i) => { this.rs[i].style.opacity = seg(t, tt - 0.2, tt + 0.1).toFixed(2); });
      place(this.ph, t, 0.1, mid(PH[0], PH[1]), 2);
      // day one: the owner's hand reaches the button and presses it (it turns to "open")
      const PO = P(OX, FL, gw, 1), reach = clampU(t, C.day1 - 0.3, C.day1 + 0.6) * (1 - clampU(t, C.ask + 0.2, C.ask + 0.7)), press = t > C.day1 + 0.6;
      pose(this.o, 'c-o', { f: mix([8, 6], R.reach(PO, PH[0] - 30, PH[1] + 26 - (press ? 6 : 0)), reach), b: [-8, 4], look: [4, 1] }); stand(this.o, t, -0.3, OX, FL, 1);
      this.btn.textContent = press ? 'เปิดแล้ว' : 'เปิดรับจอง'; this.btn.style.background = press ? '#1D2430' : 'var(--d)';
      sc(this.ph, 1 + 0.05 * Math.exp(-(t - C.day1 - 0.6) * 5) * (press ? 1 : 0));
      // the new question on a board: how many plates were really collected, can the shop customers still eat in time
      place(this.day, t, C.ask - 0.2, mid(V ? 1340 : 1260, FL - 560), 2);
      place(this.qm, t, C.eat - 0.2, mid(V ? 1500 : 1480, FL - 330 + bob(t, 7, 4)), 6); fadeAfter(this.qm, t, out, 0.3);
      const cam = R.path(t, V ? [[0, 1300, 0.9], [C.ep || 99, 1320, 0.9]] : [[0, 1200, 1], [C.eat + 1, 1260, 1.05]]);
      R.cam(this.wd, V, cam.cx, cam.z);
      this.wd.style.opacity = (1 - seg(t, out, out + 0.3)).toFixed(2);
      endSite(this.host, t, V, C.nm - 0.8, C.nm);
    },
  };

  R.mount();
})();
