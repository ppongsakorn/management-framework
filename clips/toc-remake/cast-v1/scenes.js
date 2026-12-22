/* Central-cast version (2026-12-23): same scenes, cues, cameras and numbers as ../case/scenes.js; the people are the central
   cast (see world.js). Scene 3: the chef walks to the pantry, the lead (who replaces the green helper) brings a tray of kits to the
   stove. Scene 4: the lead feeds tickets onto the rail from her hand. Scene 5: waiter_b is at the sink and the lead finds the
   clean-plate rack empty. Scene 6: the owner (central-cast owner) stands at the far left and is handed the overflowing notebook.
   Original note: Theory of Constraints, EP.5 remake (6 scenes, narration from ContentWriter's production brief). Every scene films the same
   little kitchen (world.js) with its own camera; the story is told by what moves: tickets pile up at the stove, a cook walks
   away from his burners, kits arrive at his hand, the order taker holds tickets back, a fourth burner is added and the
   clean plates run out. On-screen text is limited to story objects, numbers and the framework name. Cues are words of the
   spoken line (T('คำ')); a word the transcript does not contain is placed by its position in the text. */
(() => {
  const CF = window.CF, K = CF.K, { clamp01, seg, eo, eio, eob, lerp } = K, WD = CF.world, G = WD.G, { INK, CREAM, RED, YEL, GRN, BLU } = WD;
  const LAY = (W, H) => {
    const V = H > W;
    return V ? { V, W, H, tx: 80, tapeY: 262, ty: 372, mid: 74, vp: { x: 40, y: 664, w: 1000, h: 826 } }
             : { V, W, H, tx: 110, tapeY: 120, ty: 250, mid: 84, vp: { x: 760, y: 60, w: 1100, h: 960 } };
  };
  const at = (x, y, extra) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)' + (extra || '');
  const q = (host, c) => host.querySelector(c);
  const kp = (cls, text, size, color) => '<p class="t ' + (color || '') + ' ' + cls + '" style="font-size:' + size + 'px">' + text + '</p>';
  const pin = WD.pinArt;
  const put = CF.put;
  const keys = (arr) => arr.map(([t, cx, cy, z]) => ({ t, cx, cy, z }));
  const KROW = (L, i) => L.ty + i * L.mid * 1.3;
  // shared scene shell: tape, key numbers on the left (top on a phone), the framed kitchen
  const shell = (host, api, id, sim, extra, opts, kpiHtml) => {
    const L = LAY(api.W, api.H);
    host.insertAdjacentHTML('beforeend', CF.tape(L, id + '-tape') + kpiHtml);
    const W = WD.build(host, L, Object.assign({ id, sim, extra }, opts || {}));
    return { L, W };
  };
  const arrEvery = (from, step, n) => Array.from({ length: n }, (_, i) => from + step * i);

  // =========================================================================================== 1 hook
  CF.scenes.hook = {
    init(host, api) {
      const T = CF.heard(api, 'hook');
      const C = this.C = { add: T('เพิ่มคนเสิร์ฟ', 'เพิ่ม'), why: T('ทำไม'), ready: T('พร้อมยกจาน', 'พร้อม'), stove: T('หน้าเตา', 'เต่า', 'เตา'), queue: T('ต่อคิว', 'ออเดอร์') };
      const sim = WD.runSim({ arr: arrEvery(0.2, 0.9, 10), block: [[0, 3.2]], rate: () => 60, wash: { w0: 0, dw: 0.96 } });
      const extra = pin('p-new', 'เสิร์ฟใหม่ +2', 36, YEL, INK) + pin('p-why', '?', 78, '#fff', RED);
      const s = shell(host, api, 'hk', sim, extra, undefined, kp('hk-k1', 'เสิร์ฟ +2 คน', 0, '') + kp('hk-k2', 'ลูกค้ายังรอ?', 0, 'red'));
      Object.assign(this, s, { k1: q(host, '.hk-k1'), k2: q(host, '.hk-k2'), pn: q(host, '.p-new'), pw: q(host, '.p-why') });
      this.k1.style.fontSize = (s.L.V ? 80 : 84) + 'px'; this.k2.style.fontSize = (s.L.V ? 66 : 70) + 'px';
      // fix 2: the stove shot sits a little right and wider so the server taking a plate at the pass keeps the head in frame
      this.cam = keys([[0, 1520, 470, 1.1], [C.stove - 0.8, 1520, 470, 1.1], [C.stove + 0.2, 1010, 430, 1.05]]);
    },
    render(t) {
      const L = this.L, C = this.C;
      WD.update(this.W, t, { cam: WD.camAt(t, this.cam), hopeful: 0.3, lead: { hide: 1 } });
      CF.pop(this.k1, t, C.add, undefined, at(L.tx, KROW(L, 0)), -1);
      CF.pop(this.k2, t, C.why, undefined, at(L.tx, KROW(L, 1)), 1);
      put(this.pn, 1632, 394, 1, -3, t, C.add); put(this.pw, 1240, 262, 1, 6 * Math.sin(t * 9) * (t > C.why ? 1 : 0), t, C.why);
    },
  };

  // =========================================================================================== 2 limit (80 ordered, 60 cooked)
  const POSTER = [1850, 236];  // on the wall above the tables, clear of the four servers (x 1370-1685)
  CF.scenes.limit = {
    init(host, api) {
      const T = CF.heard(api, 'limit');
      const C = this.C = { eighty: T('แปดสิบ', '80'), sixty: T('หกสิบ', '60'), every: T('ทุกจาน'), here: T('ตรงนี้', 'ผ่าน'), more: T('เพิ่มคนปลายทาง', 'เพิ่มคน', 'ปลายทาง'), no: T('ไม่ได้') };
      const sim = WD.runSim({ arr: arrEvery(-1.8, 0.9, 14), rate: () => 60, wash: { w0: 0, dw: 0.96 } });
      const extra = pin('p-ord', 'สั่ง 80 จาน/ชม.', 36, YEL, INK) + pin('p-stv', 'เตา 60 จาน/ชม.', 36, RED, '#fff') +
        '<ellipse class="ring" cx="925" cy="520" rx="250" ry="150" style="fill:none;stroke:' + RED + ';stroke-width:9;stroke-dasharray:22 14;opacity:0"/>' +
        '<path class="route" pathLength="100" d="M745 300 Q850 360 925 440 T1230 500" style="fill:none;stroke:' + RED + ';stroke-width:9;stroke-dasharray:100 100;stroke-dashoffset:100;stroke-linecap:round;opacity:0"/>' +
        // the fix "add servers" is a wall poster with faceless stand-in figures, set apart from the real staff; the cross goes on the poster, never on a person
        '<g class="fixp" style="opacity:0"><rect x="-130" y="-92" width="260" height="184" rx="16" style="fill:' + CREAM + ';stroke:' + INK + ';stroke-width:6"/>' +
        '<text y="-42" style="font-size:36px;font-weight:700;fill:' + INK + ';text-anchor:middle">เพิ่มคนเสิร์ฟ</text>' +
        [-62, 0, 62].map((x) => '<g transform="translate(' + x + ' 0)"><circle cy="4" r="14" style="fill:#9AA1AD"/><path d="M-19 72 V36 Q-19 22 -5 22 H5 Q19 22 19 36 V72 Z" style="fill:#9AA1AD"/></g>').join('') + '</g>' +
        '<g class="xx" style="opacity:0"><path d="M-92 -12 L92 84 M92 -12 L-92 84" style="fill:none;stroke:' + RED + ';stroke-width:24;stroke-linecap:round"/></g>';
      const s = shell(host, api, 'li', sim, extra, undefined, kp('li-k1', 'สั่ง 80', 0, '') + kp('li-u', 'จานต่อชั่วโมง', 0, 'mute') + kp('li-k2', 'เตา 60', 0, 'red'));
      Object.assign(this, s, { k1: q(host, '.li-k1'), u: q(host, '.li-u'), k2: q(host, '.li-k2'), po: q(host, '.p-ord'), ps: q(host, '.p-stv'), ring: q(host, '.ring'), route: q(host, '.route'), xx: q(host, '.xx'), fixp: q(host, '.fixp') });
      const V = s.L.V; this.k1.style.fontSize = (V ? 84 : 92) + 'px'; this.u.style.fontSize = (V ? 40 : 40) + 'px'; this.k2.style.fontSize = (V ? 84 : 92) + 'px';
      this.cam = keys([[0, 1100, 430, 0.8], [C.eighty - 0.4, 1100, 430, 0.8], [C.eighty + 0.3, 900, 400, 1.15], [C.sixty - 0.4, 900, 400, 1.15], [C.sixty + 0.3, 960, 440, 1.2], [C.every - 0.1, 960, 440, 1.2], [C.every + 0.6, 1060, 430, 0.85],
        [C.more - 0.3, 1060, 430, 0.85], [C.more + 0.5, 1620, 470, 0.95]]);
    },
    render(t) {
      const L = this.L, C = this.C;
      WD.update(this.W, t, { cam: WD.camAt(t, this.cam), lead: { hide: 1 }, newHop: C.more });
      CF.pop(this.k1, t, C.eighty, undefined, at(L.tx, KROW(L, 0)), -1); CF.pop(this.u, t, C.eighty + 0.1, undefined, at(L.tx, KROW(L, 0) + (L.V ? 86 : 94)));
      CF.pop(this.k2, t, C.sixty, undefined, at(L.tx, KROW(L, 0) + (L.V ? 160 : 170)), 1);
      put(this.po, 700, 228, 1, -2, t, C.eighty); put(this.ps, 1040, 286, 1, 2, t, C.sixty);
      this.ring.style.opacity = (seg(t, C.every, C.every + 0.3) * (0.6 + 0.4 * Math.sin(t * 8))).toFixed(2);
      const rp = eo(seg(t, C.every, C.here + 0.4)); this.route.style.opacity = seg(t, C.every, C.every + 0.1); this.route.style.strokeDashoffset = (100 * (1 - rp)).toFixed(1);
      put(this.fixp, POSTER[0], POSTER[1], 1, -2, t, C.more + 0.4); put(this.xx, POSTER[0], POSTER[1], 1, -2, t, C.no - 0.1);
    },
  };

  // =========================================================================================== 3 kits (60 -> 72)
  CF.scenes.kits = {
    init(host, api) {
      const T = CF.heard(api, 'kits');
      const C = this.C = { prep: T('เตรียมของ', 'เตรียม'), set: T('เป็นชุด', 'ชุด'), stir: T('ผัดต่อ'), walk: T('ไม่ต้องเดิน', 'เดินไป', 'เดิน'), sixty: T('จากหกสิบ', 'หกสิบ', '60'), seventy: T('เจ็ดสิบสอง', '72') };
      const back = this.back = Math.max(2.9, C.prep + 1.5);
      const sim = WD.runSim({ arr: arrEvery(-1.5, 0.9, 14), block: [[0, back]], rate: (t) => (t < back + 0.4 ? 60 : 72), wash: { w0: 0, dw: 0.96 } });
      const extra = '<path class="foot" pathLength="100" d="M930 676 H560" style="fill:none;stroke:' + RED + ';stroke-width:9;stroke-dasharray:14 14;opacity:0"/>' +
        '<text class="xx" x="745" y="738" style="font-size:96px;font-weight:700;fill:' + RED + ';text-anchor:middle;opacity:0">✕</text>';
      const s = shell(host, api, 'kt', sim, extra, undefined, kp('kt-k', 'เตา 60', 0, 'red') + kp('kt-u', 'จานต่อชั่วโมง', 0, 'mute'));
      Object.assign(this, s, { k: q(host, '.kt-k'), u: q(host, '.kt-u'), foot: q(host, '.foot'), xx: q(host, '.xx'), fixp: q(host, '.fixp') });
      this.k.style.fontSize = (s.L.V ? 84 : 92) + 'px'; this.u.style.fontSize = '40px';
      this.cam = keys([[0, 800, 450, 1.0], [1.0, 640, 450, 1.0], [back - 0.2, 760, 450, 1.0], [C.stir + 0.2, 930, 440, 1.2]]);
    },
    render(t) {
      const L = this.L, C = this.C, back = this.back, pantry = 650, sim = this.W.sim;
      // the chef walks back to the burner of the dish before the first one he cooks, so the world takes over without a jump
      if (this.home === undefined) { const p0 = sim.P.find((p) => p.s >= back - 1e-6); this.home = p0 && p0.k > 0 ? G.BURN[(p0.k - 1) % 3] - 34 : G.COOK; }
      const home = this.home, ta = 0.15, tb = 1.05, tc = C.prep + 0.7;      // leaves, reaches the pantry, picks a tub, comes back at `back`
      let cx, walk = 0, flip = 1, reach = null;
      if (t < ta) cx = home;
      else if (t < tb) { cx = lerp(home, pantry, eio(seg(t, ta, tb))); walk = 1; flip = -1; }
      else if (t < tc) { cx = pantry; flip = -1; if (t < tb + 0.35) reach = [596, 500]; }
      else if (t < back) { cx = lerp(pantry, home, eio(seg(t, tc, back))); walk = 1; }
      else cx = undefined;
      // the lead: starts left of the pantry holding a tray, loads three kits from the shelf at "เตรียม", follows the chef to the
      // stove once he is on his way back, sets the tray down at the stove's left end and returns to the ticket rail
      const l0 = 430, l1 = 676, tw0 = tc + 0.25, tw1 = back + 0.45, put0 = tw1 + 0.05, put1 = put0 + 0.35, rt0 = put1 + 0.3, rt1 = rt0 + 0.5;
      const n = [0, 1, 2].reduce((a, i) => a + (t >= C.prep - 0.1 + i * 0.3 ? 1 : 0), 0);
      let lx = l0, lw = 0, lf = 1, tray, lreach = null, lreach0 = null, lface = 'smile';
      if (t < tw0) { lx = l0; if (t > C.prep - 0.4 && t < C.prep + 0.75) lreach0 = [512 + 8 * Math.sin(t * 10), 500]; }
      else if (t < tw1) { lx = lerp(l0, l1, eio(seg(t, tw0, tw1))); lw = 1; }
      else if (t < rt0) lx = l1;
      else if (t < rt1) { lx = lerp(l1, G.TAKER, eio(seg(t, rt0, rt1))); lw = 1; lf = -1; }
      else lx = G.TAKER;
      const down = eio(seg(t, put0, put1));
      if (t < put0 + 0.01) { tray = { x: lx + 40, y: 548, n }; }
      else tray = { x: lerp(l1 + 40, 730, down), y: lerp(548, 516, down), n: 3 };
      if (t < put1 + 0.1) { lreach = [tray.x + 22, tray.y + 6]; if (!lreach0) lreach0 = [tray.x - 18, tray.y + 6]; }
      const num = Math.round(lerp(60, 72, eo(seg(t, C.seventy - 0.1, C.seventy + 0.5))));
      WD.update(this.W, t, { cam: WD.camAt(t, this.cam), cookX: cx, cookWalk: walk, cookFlip: flip, cookReach: reach, tub: t > tb + 0.35 && t < back - 0.2, tray,
        lead: { x: lx, flip: lf, walk: lw, reach: lreach, reach0: lreach0, face: lface, look: [1, 0.4] } });
      this.k.textContent = 'เตา ' + num; this.k.style.color = num > 60 ? 'var(--d)' : '';
      CF.pop(this.k, t, C.sixty, undefined, at(L.tx, KROW(L, 0)), -1); CF.pop(this.u, t, C.sixty + 0.1, undefined, at(L.tx, KROW(L, 0) + (L.V ? 86 : 94)));
      this.foot.style.opacity = seg(t, C.walk - 0.1, C.walk + 0.3).toFixed(2); this.foot.style.strokeDashoffset = (100 * (1 - eo(seg(t, C.walk, C.walk + 0.8)))).toFixed(1);
      this.xx.style.opacity = seg(t, C.walk + 0.5, C.walk + 0.8).toFixed(2);
    },
  };

  // =========================================================================================== 4 pace (the order taker holds tickets back; TOC)
  CF.scenes.pace = {
    init(host, api) {
      const T = CF.heard(api, 'pace');
      const C = this.C = { front: T('หน้าร้าน'), rhythm: T('จังหวะ'), all: T('ทุกคน'), slow: T('ช้าที่สุด', 'จุดที่ช้า'), theory: T('ทฤษฎีข้อจำกัด', 'ทฤษฎี'), toc: T('TOC', 'ทีโอซี', 'โอซี') };
      const sim = WD.runSim({ limit: { n0: 4, first: [-3.0, -2.2, -1.4, -0.6], max: 2, gap: 0.35, total: 14 }, origin: [G.TAKER + 50, 516], rate: () => 72, wash: { w0: 0, dw: 0.96 } });
      const arrow = (x1, y1, x2, y2, c) => '<path class="' + c + '" d="M' + x1 + ' ' + y1 + ' Q' + ((x1 + x2) / 2) + ' ' + (Math.min(y1, y2) - 70) + ' ' + x2 + ' ' + y2 + '" style="fill:none;stroke:' + YEL + ';stroke-width:12;stroke-linecap:round;stroke-dasharray:18 12;opacity:0"/>';
      const extra = '<ellipse class="halo" cx="925" cy="525" rx="285" ry="140" style="fill:none;stroke:' + YEL + ';stroke-width:12;opacity:0"/>' +
        pin('p-gap', 'ว่างแล้วค่อยส่ง', 32, '#BFE5CC', INK);
      const s = shell(host, api, 'pc', sim, extra, undefined, kp('pc-k1', 'TOC', 0, '') + kp('pc-k2', 'Theory of Constraints', 0, 'mute'));
      Object.assign(this, s, { k1: q(host, '.pc-k1'), k2: q(host, '.pc-k2'), halo: q(host, '.halo'), pg: q(host, '.p-gap') });
      this.k1.style.fontSize = (s.L.V ? 150 : 170) + 'px'; this.k2.style.fontSize = (s.L.V ? 50 : 52) + 'px';
      this.cam = keys([[0, 880, 440, 1.0], [C.all - 0.3, 880, 440, 1.0], [C.all + 0.5, 1000, 440, 0.85], [C.theory, 1000, 440, 0.85], [C.theory + 0.6, 935, 430, 1.1]]);
    },
    render(t) {
      const L = this.L, C = this.C;
      // the lead holds the next tickets and lets one go onto the rail only when a place opens
      let rel = -1e9; this.W.sim.P.forEach((p) => { if (p.a <= t) rel = Math.max(rel, p.a); });
      const lift = Math.exp(-Math.max(0, t - rel) * 6), left = this.W.sim.P.filter((p) => p.a > t).length;
      WD.update(this.W, t, { cam: WD.camAt(t, this.cam), tray: { x: 730, y: 516, n: 3 },
        lead: { x: G.TAKER, reach: [G.TAKER + 50 + 8 * lift, 524 - 26 * lift], reach0: [G.TAKER + 34, 534], held: left > 0 ? [G.TAKER + 44, 530] : null, look: [1, -0.6 * lift] } });
      put(this.pg, G.TAKER, 408, 1, -2, t, C.rhythm);
      const h = seg(t, C.all, C.all + 0.4) * (0.7 + 0.3 * Math.sin(t * 7)); this.halo.style.opacity = h.toFixed(2);
      CF.slam(this.k2, t, C.theory, at(L.tx, KROW(L, 0) + (L.V ? 190 : 210)), 0, 1.5);
      CF.slam(this.k1, t, C.toc, at(L.tx, KROW(L, 0) - 6), -2, 1.8);
    },
  };

  // =========================================================================================== 5 moved (4th burner, clean plates run out)
  // waiter_b leaves her serving spot (HOME[1]) at the start of scene 5 and walks to the sink; she only washes once she is there
  const WALK_B = [0.1, 4.3];  // crosses the whole kitchen view (behind the stove) while the camera holds wide, before "เพิ่มเตา"
  CF.scenes.moved = {
    init(host, api) {
      const T = CF.heard(api, 'moved');
      const C = this.C = { fix: T('ปรับวิธีทำงาน', 'ปรับ'), add: T('เพิ่มเตา', 'เพิ่ม'), n96: T('96', 'เก้าสิบหก'), but: T('แต่คราวนี้', 'คราวนี้', 'แต่'), clean: T('จานสะอาด', 'สะอาด'), empty: T('กลับหมด', 'หมด'), neck: T('คอขวดย้าย', 'คอขวด'), wash: T('งานล้าง', 'ล้าง') };
      // washing is drawn slower than the stove (no number is said for it); pick the washing pace and the starting stock of
      // clean plates so that the rack runs dry just as "หมด" is said
      let best = null;
      for (const dw of [1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.8, 1.9, 2.0]) {
        for (let r0 = 2; r0 <= 12; r0++) {
          const sm = WD.runSim({ arr: arrEvery(-1.2, 0.9, 20), rate: (t) => (t < C.add + 0.5 ? 72 : 96), rack0: r0, wash: { w0: WALK_B[1], dw }, dirty0: 5, servers: [0, 2, 3] });
          let t0 = null; for (let t = 0.5; t < 20; t += 0.05) { if (WD.racked(sm, t) === 0) { t0 = t; break; } }
          if (t0 !== null && (!best || Math.abs(t0 - (C.empty - 0.05)) < best.d)) best = { r0, d: Math.abs(t0 - (C.empty - 0.05)), sm };
        }
      }
      const sim = this.sim = best ? best.sm : WD.runSim({ arr: arrEvery(-1.2, 0.9, 20), rate: (t) => (t < C.add + 0.5 ? 72 : 96), rack0: 6, wash: { w0: WALK_B[1], dw: 1.5 }, dirty0: 5, servers: [0, 2, 3] });
      const extra = pin('p-h4', 'เตาหัวที่ 4', 38, YEL, INK) + pin('p-out', 'หมด!', 56, RED, '#fff') +
        '<ellipse class="ring" cx="128" cy="545" rx="104" ry="118" style="fill:none;stroke:' + RED + ';stroke-width:10;stroke-dasharray:22 14;opacity:0"/>';
      const s = shell(host, api, 'mv', sim, extra, { sinkB: 1, ledge: 1 }, kp('mv-k1', 'เตา 72', 0, '') + kp('mv-k2', 'จานสะอาด 0', 0, ''));
      Object.assign(this, s, { k1: q(host, '.mv-k1'), k2: q(host, '.mv-k2'), p4: q(host, '.p-h4'), po: q(host, '.p-out'), ring: q(host, '.ring') });
      const V = s.L.V; this.k1.style.fontSize = (V ? 84 : 92) + 'px'; this.k2.style.fontSize = (V ? 66 : 70) + 'px';
      this.cam = keys([[0, 935, 440, 1.15], [C.add - 0.5, 935, 440, 1.15], [C.add + 0.2, 935, 430, 1.3], [C.n96 - 0.5, 960, 440, 1.1], [C.but - 0.1, 960, 440, 1.1], [C.but + 0.9, 400, 480, 1.25],
        [C.neck - 0.1, 400, 480, 1.25], [C.neck + 0.8, 190, 470, 1.2]]);
      this.sim = sim;
    },
    render(t) {
      const L = this.L, C = this.C;
      // the lead goes for clean plates as "แต่คราวนี้" is said and finds the rack empty; waiter_b at the sink cannot keep up
      // first she parks the ticket stack on the side board (so the ticket work is paused, not carried along), then walks
      const p0 = C.but - 0.8, p1 = C.but - 0.3, pk = eio(seg(t, p0, p1)), parked = t >= p1;
      const held = [lerp(G.TAKER + 44, 676, pk), lerp(530, 500, pk) - 14 * Math.sin(Math.PI * pk)];
      const w0 = C.but + 0.1, w1 = Math.max(w0 + 0.6, C.clean - 0.1), lx = lerp(G.TAKER, 412, eio(seg(t, w0, w1))), walking = t > w0 && t < w1;
      const r = eo(seg(t, w1 - 0.05, w1 + 0.3)), worried = t > C.empty - 0.15;
      const hand = t < p1 ? { reach: [held[0] + 6, held[1] - 6], reach0: t < p0 ? [G.TAKER + 34, 534] : null } : { reach: r > 0.01 ? [lerp(lx - 30, 364, r), lerp(560, 538, r)] : null };
      const info = WD.update(this.W, t, { cam: WD.camAt(t, this.cam), hob4: eob(seg(t, C.add - 0.1, C.add + 0.5), 1.4), tray: { x: 730, y: 516, n: 3 },
        lead: Object.assign({ x: lx, flip: t > w0 ? -1 : 1, walk: walking ? 1 : 0, held: parked ? [676, 500] : held, face: worried ? 'worry' : 'smile', brow: worried ? 1 : 0, look: t < p1 ? [1, 0.4] : [1, 0.5] }, hand),
        washWalk: { t0: WALK_B[0], t1: WALK_B[1], from: G.HOME[1] }, washFace: t > C.neck - 0.2 ? 'worry' : 'flat', washBrow: t > C.neck - 0.2 ? 1 : 0.5 });
      const num = Math.round(lerp(72, 96, eo(seg(t, C.add + 0.4, C.add + 1.4))));
      this.k1.textContent = 'เตา ' + num; this.k1.style.color = num > 72 ? 'var(--d)' : '';
      CF.pop(this.k1, t, 0.3, undefined, at(L.tx, KROW(L, 0)), -1);
      this.k2.textContent = 'จานสะอาด ' + info.rack; this.k2.style.color = info.rack === 0 ? 'var(--main)' : '';
      CF.pop(this.k2, t, C.but, undefined, at(L.tx, KROW(L, 0) + (L.V ? 110 : 120)), 1);
      put(this.p4, 1070, 392, 1, -3, t, C.add);
      put(this.po, 320, 336, 1, 4 * Math.sin(t * 10), t, C.empty - 0.1); this.po.style.opacity = (+this.po.style.opacity * (1 - seg(t, C.neck + 0.2, C.neck + 0.5))).toFixed(2);
      this.ring.style.opacity = (seg(t, C.neck + 0.3, C.neck + 0.6) * (0.65 + 0.35 * Math.sin(t * 8))).toFixed(2);
    },
  };

  // =========================================================================================== 6 close (the whole loop, the owner, next: Eisenhower)
  const OWN_X = -195;  // far left of the kitchen, left of waiter_b at the sink: the servers walk between the pass and the tables, so nobody crosses the owner
  CF.scenes.close = {
    init(host, api) {
      const L = LAY(api.W, api.H), V = L.V, T = CF.heard(api, 'close');
      const C = this.C = { one: T('ปรับหนึ่งจุด', 'ปรับ'), sys: T('ทั้งระบบ'), pile: T('งานกอง', 'กอง'), where: T('รออยู่ตรงไหน', 'ตรงไหน'), fast: T('ร้านเร็วขึ้น'), owner: T('ร้านเร็วขึ้น', 'เร็วขึ้น', 'ร้านเร็ว'), over: T('เริ่มล้น', 'ล้น'), next: T('ตอนหน้า'), eis: T('ไอเซนฮาวร์', 'ไอเซ็น'), name: T('เข็มทิศ', 'เข็ม') };
      this.sim = WD.runSim({ arr: arrEvery(-1.0, 0.9, 16), rate: () => 75, wash: { w0: 0, dw: 0.96 }, pile: 12, servers: [0, 2, 3] });
      // the tracer: one plate walks the whole loop (stove, pass, table, back dirty to the sink, wash, rack, stove)
      const wp = this.wp = [[0.6, 1070, 500], [1.1, 1230, 492], [1.6, 1870, 540], [1.9, 1870, 700], [2.7, 130, 700], [3.0, 120, 470], [3.4, 320, 536], [4.3, 1070, 500]];
      const d = 'M' + wp.map((p) => p[1] + ' ' + p[2]).join(' L');
      const note = (i) => '<g class="nt nt' + i + '" style="opacity:0"><rect x="-32" y="-32" width="64" height="64" rx="6" style="fill:' + WD.notes(i) + ';stroke:' + INK + ';stroke-width:4"/><rect x="-20" y="-14" width="40" height="6" rx="3" style="fill:' + INK + '"/><rect x="-20" y="2" width="28" height="6" rx="3" style="fill:#7B8494"/></g>';
      const extra = '<path class="trail" pathLength="100" d="' + d + '" style="fill:none;stroke:' + RED + ';stroke-width:7;stroke-dasharray:100 100;stroke-dashoffset:100;stroke-linejoin:round;stroke-linecap:round;opacity:.7"/>' +
        '<g class="tr" style="opacity:0"><circle r="44" style="fill:none;stroke:' + RED + ';stroke-width:8"/><ellipse rx="30" ry="9" style="fill:#fff;stroke:' + INK + ';stroke-width:4"/><ellipse rx="17" ry="6" cy="-3" style="fill:' + RED + '"/></g>' +
        pin('q1', '?', 120, '#fff', RED) + pin('q2', '?', 120, '#fff', RED) + pin('q3', '?', 120, '#fff', RED) +
        '<g class="own" style="opacity:0"><g transform="scale(' + WD.SC + ')">' + WD.castSVG('p_own', 'owner') + '</g></g>' +
        [0, 1, 2, 3, 4, 5, 6, 7].map(note).join('') +
        '<g class="bk" style="opacity:0"><rect x="-46" y="-58" width="92" height="116" rx="8" style="fill:' + YEL + ';stroke:' + INK + ';stroke-width:7"/><path d="M0 -42 V42 M-30 0 H30" style="stroke:' + INK + ';stroke-width:6"/><rect x="-34" y="-34" width="28" height="28" style="fill:' + RED + ';opacity:.85"/></g>';
      const mini = (cls) => '<svg class="' + cls + '" width="' + (V ? 210 : 190) + '" height="' + (V ? 210 : 190) + '" viewBox="0 0 200 200" style="flex:none"><rect x="6" y="6" width="188" height="188" rx="14" style="fill:#fff;stroke:#1D2430;stroke-width:7"/><path d="M100 10 V190 M10 100 H190" style="stroke:#1D2430;stroke-width:6"/><rect x="108" y="14" width="80" height="80" style="fill:#F7C6BD"/><rect x="14" y="14" width="80" height="80" style="fill:#FFE680"/><rect x="108" y="106" width="80" height="80" style="fill:#BFD6F2"/><rect x="14" y="106" width="80" height="80" style="fill:#E6E1D6"/></svg>';
      host.insertAdjacentHTML('beforeend', CF.tape(L, 'cl-tape'));
      const W = WD.build(host, L, { id: 'cl', sim: this.sim, extra, sinkB: 1 });
      this.owner = new window.RIG.Person(W.root, 'p_own');
      host.insertAdjacentHTML('beforeend',
        '<p class="stamp cl-pd" style="font-size:' + (V ? 140 : 120) + 'px;opacity:0">TOC</p>' +
        '<div class="cl-next" style="position:absolute;left:0;top:0;width:' + (V ? 880 : 800) + 'px;padding:30px 36px 34px;background:var(--accent);color:var(--ink);border-radius:20px;border:7px solid var(--ink);box-shadow:12px 14px 0 rgba(0,0,0,.25);transform-origin:50% 50%;opacity:0;display:flex;align-items:center;gap:30px">' +
          '<div><p style="font-weight:700;font-size:' + (V ? 40 : 36) + 'px;color:var(--main)">ตอนหน้า</p><p style="font-weight:700;font-size:' + (V ? 70 : 62) + 'px;line-height:1.08">Eisenhower<br>Matrix ▶</p><p style="font-weight:700;font-size:' + (V ? 34 : 32) + 'px;margin-top:8px">แยกงานเจ้าของเป็น 4 ช่อง</p></div>' + mini('cl-mini') + '</div>' +
        kp('cl-see', 'ดูวิธีเต็ม ๆ ได้ที่เว็บ', V ? 44 : 40) +
        '<p class="cl-name" style="position:absolute;left:0;top:0;font-weight:700;font-size:' + (V ? 88 : 80) + 'px;background:var(--ink);color:#fff;padding:10px 40px 22px;border-radius:22px;box-shadow:12px 12px 0 var(--main);white-space:nowrap;transform-origin:0 50%;opacity:0">เข็มทิศกรอบความคิด</p>' +
        '<p class="t mute cl-url" style="font-size:' + (V ? 34 : 32) + 'px">ppongsakorn.github.io/management-framework</p>' +
        '<p class="t mute cl-org" style="font-size:' + (V ? 28 : 26) + 'px;font-weight:600">แนวคิดจาก: Operations Management · Eliyahu M. Goldratt</p>' +
        '<p class="t mute cl-ai" style="font-size:' + (V ? 26 : 24) + 'px;font-weight:600">คลิปนี้ทำด้วยเครื่องมือ AI</p>');
      Object.assign(this, { L, W, trail: q(host, '.trail'), tr: q(host, '.tr'), qs: [q(host, '.q1'), q(host, '.q2'), q(host, '.q3')], own: q(host, '.own'), nts: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => q(host, '.nt' + i)), bk: q(host, '.bk'),
        vp: W.root, pd: q(host, '.cl-pd'), next: q(host, '.cl-next'), see: q(host, '.cl-see'), name: q(host, '.cl-name'), url: q(host, '.cl-url'), org: q(host, '.cl-org'), ai: q(host, '.cl-ai') });
      this.ownerCam = { cx: OWN_X + 90, cy: 430, z: 0.95 }; this.wide = { cx: 1030, cy: 430, z: 0.48 };
    },
    render(t) {
      const L = this.L, C = this.C, V = L.V, wp = this.wp;
      // tracer along the loop
      let x = wp[0][1], y = wp[0][2], prog = 0;
      for (let i = 0; i < wp.length - 1; i++) if (t >= wp[i][0] && t <= wp[i + 1][0]) { const u = eio(seg(t, wp[i][0], wp[i + 1][0])); x = lerp(wp[i][1], wp[i + 1][1], u); y = lerp(wp[i][2], wp[i + 1][2], u); prog = (i + u) / (wp.length - 1); }
      if (t > wp[wp.length - 1][0]) { x = wp[wp.length - 1][1]; y = wp[wp.length - 1][2]; prog = 1; }
      put(this.tr, x, y - 10, 1, 0, t, wp[0][0] - 0.1); this.tr.style.opacity = t < wp[0][0] - 0.1 ? 0 : (1 - seg(t, wp[wp.length - 1][0] + 0.4, wp[wp.length - 1][0] + 0.8)).toFixed(2);
      this.trail.style.strokeDashoffset = (100 * (1 - prog)).toFixed(1);
      // the camera follows the plate round the loop, then pulls back to show the piles, then goes to the owner
      const tEnd = wp[wp.length - 1][0], lag = Math.max(wp[0][0], t - 0.12);
      let lx = wp[0][1]; for (let i = 0; i < wp.length - 1; i++) if (lag >= wp[i][0] && lag <= wp[i + 1][0]) lx = lerp(wp[i][1], wp[i + 1][1], eio(seg(lag, wp[i][0], wp[i + 1][0])));
      if (lag > tEnd) lx = wp[wp.length - 1][1];
      const fol = { cx: Math.min(1500, Math.max(470, lx)), cy: 470, z: 0.8 }, wd = this.wide, ow = this.ownerCam, wk = eio(seg(t, tEnd + 0.1, tEnd + 1.0)), ok = eio(seg(t, C.owner - 0.2, C.owner + 0.8));
      const c1 = { cx: lerp(fol.cx, wd.cx, wk), cy: lerp(fol.cy, wd.cy, wk), z: lerp(fol.z, wd.z, wk) };
      this.trail.style.opacity = (0.7 * (1 - 0.65 * wk)).toFixed(2);
      WD.update(this.W, t, { cam: { cx: lerp(c1.cx, ow.cx, ok), cy: lerp(c1.cy, ow.cy, ok), z: lerp(c1.z, ow.z, ok) }, tray: { x: 730, y: 516, n: 3 } });
      const qp = [[960, 262], [120, 372], [320, 338]];
      this.qs.forEach((el, i) => { put(el, qp[i][0], qp[i][1], 1, 5 * Math.sin(t * 9 + i), t, C.pile + i * 0.4); el.style.opacity = (+el.style.opacity * (1 - seg(t, C.owner - 0.3, C.owner + 0.1))).toFixed(2); });
      // the owner and the sticky notes that keep arriving
      put(this.own, OWN_X, 640, 1.08, 0, t, C.owner); this.own.style.opacity = seg(t, C.owner, C.owner + 0.2).toFixed(2);
      this.nts.forEach((n, i) => {
        const t0 = C.owner + 0.35 + i * 0.3, u = eo(seg(t, t0, t0 + 0.45)), col = i % 3, row = Math.floor(i / 3), wob = Math.sin(t * 5 + i) * 3 * seg(t, C.over, C.over + 0.4);
        n.setAttribute('transform', 'translate(' + (OWN_X + (col - 1) * 62 + wob) + ' ' + (lerp(150, 330 - row * 68, u)) + ') rotate(' + ((i * 37) % 21 - 10) + ')'); n.style.opacity = clamp01((t - t0) / 0.1).toFixed(2);
      });
      // the owner looks up at the notes as they pile up and holds the notebook that has started to overflow
      const ob = OWN_X + 78, oy = 548, has = t >= C.next - 1.0, ow2 = this.owner, k = 1 / (1.08 * WD.SC);
      put(this.bk, ob, oy, 0.85, -6, t, C.next - 1.0);
      if (has) { ow2.reach(1, (ob - 18 - OWN_X) * k, (oy + 30 - 640) * k, 1); ow2.reach(0, (ob - 40 - OWN_X) * k, (oy + 10 - 640) * k, 1); }
      else { ow2.rest(0, 2 * Math.sin(t * 2)); ow2.rest(1, 2 * Math.sin(t * 2 + 1)); }
      const over = t > C.over - 0.1; ow2.look(has ? 1 : 0.3, has ? 0.6 : -0.9); ow2.face(over ? 'worry' : 'flat', over ? 1 : 0.4, 0);
      // hand over to the end card at "ตอนหน้า"
      const out = seg(t, C.next - 0.1, C.next + 0.35);
      this.vp.style.opacity = (1 - out).toFixed(2); this.W.root.parentNode.querySelector('.cl-tape').style.opacity = 1;
      // fix 2 (9:16): the name plate is ~175 px tall with its shadow, so the URL now starts below it instead of under it
      const P = V ? { pd: [80, 300], next: [520, 860], see: [80, 1110], name: [80, 1180], url: [80, 1392], org: [80, 1442], ai: [80, 1487] }
                  : { pd: [110, 150], next: [1370, 360], see: [110, 560], name: [110, 650], url: [110, 830], org: [110, 890], ai: [110, 970] };
      CF.slam(this.pd, t, C.next, at(P.pd[0], P.pd[1]), -4, 1.6);
      CF.pop(this.next, t, C.next, undefined, at(P.next[0], P.next[1]) + ' translate(-50%,-50%)', -2);
      CF.pop(this.see, t, C.eis + 1.2, undefined, at(P.see[0], P.see[1]));
      CF.pop(this.name, t, C.name, undefined, at(P.name[0], P.name[1]), -2);
      CF.pop(this.url, t, C.name + 0.4, undefined, at(P.url[0], P.url[1]));
      CF.pop(this.org, t, C.name + 0.6, undefined, at(P.org[0], P.org[1]));
      CF.pop(this.ai, t, C.name + 0.8, undefined, at(P.ai[0], P.ai[1]));
    },
  };

  window.clipSetup = (api) => {
    for (const [id, sc] of Object.entries(CF.scenes)) {
      const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]');
      if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; }
    }
  };
  window.clipFrame = (t, api) => {
    for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id));
  };
})();
