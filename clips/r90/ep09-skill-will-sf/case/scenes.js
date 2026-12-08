/* EP.9 Skill / Will Matrix, 90-second remake, STORY-FOCUS version (CodeClip.2, brief EP09-Skill-Will-story-focus-production-brief-v1).
   Same recorded voice and words as round 3 (CodeClip.4); new storytelling. One restaurant world (r90.js) filmed by PANELS:
   the world is drawn once inside <defs> and each panel is a nested <svg> with its own camera (<use> of the world), so 16:9 can show
   two events side by side (or three) while 9:16 cuts from one full-frame shot to the next. A person is never framed by two panels at once.
   Story facts kept: the trainee is keen but writes the wrong dish, the experienced staff is fluent but hesitates at more work while his hands
   are already full, the owner talks with each one, the help differs (practice with a trainer / listen first and change the plan together),
   stock counting is split and followed up, the chef gets a clear goal and chooses his own way, readiness changes by task, the record is by task.
   No scores, no new numbers, no labels on people. Cues are spoken words from the recorded voice. */
(() => {
  const R = window.R90, CF = window.CF, K = CF.K, { seg, lerp, eio } = K, INK = '#1D2430', F = R.FLOOR, DESK = R.DESK, kl = R.kl, op = R.op;
  const clamp = K.clamp01, GROUND = '#F3EEE4';
  const OWN = R.CAST.owner, TRN = R.CAST.trainee, EXP = R.CAST.experienced_staff, LEAD = R.CAST.lead, CHEF = R.CAST.chef, WA = R.CAST.waiter_a, CUS = R.CAST.customer_b;
  const sw = (w) => ' stroke="' + INK + '" stroke-width="' + w + '"';

  // ============================================================================================ panel scaffold
  const HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : (console.warn('cue not heard', id, alts), 0.5); };
  };
  /** frame rectangles: desktop two panels / three panels, mobile full frame */
  const M = 28, G = 28;
  const RECT = {
    D: { full: [0, 0, 1920, 1080], L: [M, M, (1920 - 2 * M - G) / 2, 1080 - 2 * M], R: [M + (1920 - 2 * M - G) / 2 + G, M, (1920 - 2 * M - G) / 2, 1080 - 2 * M],
      t0: [M, M, (1920 - 2 * M - 2 * G) / 3, 1080 - 2 * M], t1: [M + (1920 - 2 * M - 2 * G) / 3 + G, M, (1920 - 2 * M - 2 * G) / 3, 1080 - 2 * M], t2: [M + 2 * ((1920 - 2 * M - 2 * G) / 3 + G), M, (1920 - 2 * M - 2 * G) / 3, 1080 - 2 * M],
      c0: [960, M, 0, 1080 - 2 * M] },
    V: { full: [0, 0, 1080, 1920] },
  };
  /** a panel track: entries [t, rect, cam [cx, cy, z], dim, op, dur]: at t the panel starts moving to that state over dur (0 = cut) */
  const track = (...ents) => {
    const out = []; let prev = null;
    for (const e of ents) {
      const [t, r, c, dim = 0, o = 1, dur = 0] = e, st = [...r, ...c, dim, o];
      if (prev) out.push([t, ...prev]);
      out.push([prev ? t + Math.max(0.01, dur) : t, ...st]); prev = st;
    }
    return out;
  };
  const NP = 3;
  /** cameras with the floor line at a fixed frame height: D half panel (floor at y 880), D full frame (y 900), V full frame (y 1470) */
  const cD = (x, z) => [x, F - 340 / z, z], cF = (x, z) => [x, F - 360 / z, z], cV = (x, z) => [x, F - 510 / z, z];
  /** story-focus v2: no room. A plain ground and a plain floor; only the people and the things the story talks about */
  const PLAIN = '<rect x="-4000" y="-3000" width="10000" height="' + (3000 + F) + '" fill="' + GROUND + '"/><rect x="-4000" y="' + F + '" width="10000" height="1500" fill="#E8DFCF"/><rect x="-4000" y="' + (F - 3) + '" width="10000" height="6" fill="#D6CBB6"/>';
  /** a plain counter (order desk) standing on the floor at x, drawn in front of the people behind it */
  const COUNTER = (x, w) => { w = w || 500; return '<g transform="translate(' + x + ' ' + F + ')"><rect x="' + (-w / 2 + 20) + '" y="-112" width="' + (w - 40) + '" height="112" fill="#B98B5E"' + sw(6) + '/><rect x="' + (-w / 2) + '" y="-140" width="' + w + '" height="30" rx="4" fill="#D9AC7A"' + sw(6) + '/></g>'; };
  /** R.sceneP(id, spec): like R.scene (r90.js) but filmed by panels. spec.panels(C, V) -> [track, track, track] (null = unused);
      spec.fx(V): svg drawn in frame pixels over the panels; spec.overlay(V): html over everything */
  const sceneP = (id, spec) => {
    CF.scenes[id] = {
      init(host, api) {
        const W = api.W, H = api.H, V = H > W, T = HEARD(api, id); Object.assign(this, { W, H, V, host, id });
        this.C = spec.cues(T, V);
        let body = PLAIN + (spec.back ? spec.back(V) : '');
        for (const o of spec.order) {
          if (o[0] === 'd') { const [, x, w] = o.split(':'); body += COUNTER(+x, w ? +w : 0); }
          else if (o[0] === 'p') body += R.personSVG(o.slice(2), spec.people[o.slice(2)]);
          else if (o[0] === 'r') body += '<g class="pr pr-' + o.slice(2) + '" style="opacity:0">' + spec.props[o.slice(2)] + '</g>';
        }
        let pn = '';
        for (let i = 0; i < NP; i++) pn += '<g class="pn pn' + i + '" style="display:none"><rect class="phl" fill="none" stroke="#FFC21A" stroke-width="16"/><svg class="pv" preserveAspectRatio="none"><rect x="-5000" y="-5000" width="12000" height="12000" fill="' + GROUND + '"/><use href="#wd-' + id + '"/></svg><rect class="pdim" fill="' + GROUND + '"/><rect class="pbd" fill="none" stroke="#CFC5B3" stroke-width="4"/></g>';
        host.insertAdjacentHTML('beforeend', '<svg class="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:hidden"><defs><g id="wd-' + id + '">' + body + '</g></defs>' +
          '<rect width="' + W + '" height="' + H + '" fill="' + GROUND + '"/>' + pn + '<g class="fx">' + (spec.fx ? spec.fx(V) : '') + '</g></svg>' +
          (spec.overlay ? spec.overlay(V) : '') + (spec.end ? '<div class="endc" style="position:absolute;inset:0;background:rgba(243,238,228,.95);opacity:0"></div>' + KIT.nextCard(V, 'cl-next', spec.end.title, spec.end.sub) + KIT.siteBlock(V, spec.end.org) : ''));
        this.svg = host.querySelector('svg.w'); this.p = {}; this.e = {};
        for (const k of Object.keys(spec.people || {})) this.p[k] = new R.Person(host, k);
        for (const k of Object.keys(spec.props || {})) this.e[k] = host.querySelector('.pr-' + k);
        this.pn = [...host.querySelectorAll('.pn')].map((g) => ({ g, v: g.querySelector('.pv'), d: g.querySelector('.pdim'), b: g.querySelector('.pbd'), h: g.querySelector('.phl') }));
        this.P = spec.panels(this.C, V);
      },
      render(t) {
        const S = this, C = this.C, V = this.V;
        S.hide = () => Object.values(S.e).forEach((el) => { el.style.opacity = 0; });
        S.put = (k, x, y, s, r, t0) => R.put(S.e[k], x, y, s, r, t, t0); S.q = (sel) => S.host.querySelector(sel); S.t = t;
        S.hide(); Object.values(S.p).forEach((p) => p.blink(t));
        spec.frame(t, S, C, V);
        let vis = 0; const st = [];
        for (let i = 0; i < NP; i++) { const tr = this.P[i]; if (!tr) { st.push(null); continue; } const s = R.kf(t, tr); st.push(s); if (s[9] > 0.01 && s[2] > 2) vis++; }
        st.forEach((s, i) => {
          const P = this.pn[i]; if (!s || s[9] <= 0.01 || s[2] <= 2) { P.g.style.display = 'none'; return; }
          const [x, y, w, h, cx, cy, z, dim, o] = s; P.g.style.display = ''; P.g.style.opacity = o.toFixed(3);
          const full = w >= this.W - 1 && h >= this.H - 1;
          for (const el of [P.v, P.d, P.b]) { el.setAttribute('x', x.toFixed(1)); el.setAttribute('y', y.toFixed(1)); el.setAttribute('width', w.toFixed(1)); el.setAttribute('height', h.toFixed(1)); }
          P.h.setAttribute('x', (x - 5).toFixed(1)); P.h.setAttribute('y', (y - 5).toFixed(1)); P.h.setAttribute('width', (w + 10).toFixed(1)); P.h.setAttribute('height', (h + 10).toFixed(1));
          const vw = w / z, vh = h / z; P.v.setAttribute('viewBox', (cx - vw / 2).toFixed(1) + ' ' + (cy - vh / 2).toFixed(1) + ' ' + vw.toFixed(1) + ' ' + vh.toFixed(1));
          P.d.style.opacity = (dim * 0.62).toFixed(3); P.b.style.display = full ? 'none' : '';
          P.h.style.opacity = 0;   // v2: no yellow highlight frame
        });
        if (spec.end) {
          const E = spec.end, tn = E.next(C), tname = E.name(C), tsee = tname - 0.9; S.q('.endc').style.opacity = clamp((t - (tn - 0.5)) / 0.4).toFixed(2);
          KIT.endRender(S.host, t, V, tn, tsee, tname);
        }
      },
    };
  };

  // ============================================================================================ small helpers
  const hold = (S, name, p, i, dx, dy, sc, r) => S.put(name, p.hw[i][0] + p.st.flip * dx, p.hw[i][1] + dy, sc || 1, (r || 0) * p.st.flip);
  /** html chip centred at (x, y) in frame pixels; kind: q (yellow question sticker), k (dark pill), n (note) */
  const chip = (cls, text, fs, kind) => {
    const base = kind === 'q' ? 'sticker' : kind === 'n' ? 'note' : 'pill';
    return '<p class="' + base + ' ' + cls + '" style="font-size:' + fs + 'px;opacity:0;transform-origin:50% 50%' + (kind === 'n' ? ';white-space:nowrap;padding:14px 30px 20px;border:5px solid ' + INK + ';border-radius:16px' : '') + '">' + text + '</p>';
  };
  const popAt = (S, sel, t0, t1, x, y, rot) => CF.pop(S.q(sel), S.t, t0, t1, 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%)', rot || 0);
  const talk = (p, t, a, b) => { p.face(t > a && t < b && Math.sin(t * 17) > -0.2 ? 'open' : 'smile', 0, 0); };   // mouth moves while the person speaks
  const nod = (t, a, b) => (t > a && t < b ? Math.sin((t - a) * 7) * 4 : 0);

  // ============================================================================================ props (world units)
  const RICE = '<g><path d="M-40 6 H40 Q36 36 0 38 Q-36 36 -40 6 Z" fill="#7FB3D5"' + sw(4) + '/><path d="M-32 6 Q-28 -26 0 -28 Q28 -26 32 6 Z" fill="#fff"' + sw(4) + '/><circle cx="-10" cy="-8" r="3.5" fill="#C9C1B3"/><circle cx="8" cy="-15" r="3.5" fill="#C9C1B3"/><circle cx="15" cy="-2" r="3.5" fill="#C9C1B3"/><circle cx="-18" cy="-2" r="3.5" fill="#C9C1B3"/></g>';
  const NOODLE = '<g><ellipse rx="46" ry="14" cy="10" fill="#fff"' + sw(4) + '/><path d="M-32 6 q8 -14 16 0 t16 0 t16 0 t16 0 M-26 -6 q7 -13 14 0 t14 0 t14 0 t14 0" stroke="#E8A33A" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="24" cy="-6" r="7" fill="#E5402F"' + sw(2) + '/><circle cx="-22" cy="0" r="6" fill="#2B7A4B"/></g>';
  const OKB = (cls, x, y, r) => '<g class="' + cls + '" transform="translate(' + x + ' ' + y + ') scale(' + (r || 1) + ')"><circle r="26" fill="#2B7A4B"' + sw(4) + '/><path d="M-13 0 l9 10 l17 -20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
  /** the order slip "ข้าวผัด" with a rice picture, origin top centre */
  const SLIP = (cls) => '<g class="' + cls + '"><rect x="-75" y="0" width="150" height="190" rx="8" fill="#FFF4E3"' + sw(5) + '/><text y="32" text-anchor="middle" font-size="22" font-weight="700" fill="#5A6270">ออร์เดอร์</text>' +
    '<g transform="translate(0 92) scale(1.1)">' + RICE + '</g><text y="170" text-anchor="middle" font-size="36" font-weight="700" fill="' + INK + '">ข้าวผัด</text>' + OKB(cls + '-ok', 66, 10) + '</g>';
  const DISH = (cls) => '<g class="' + cls + '"><g transform="scale(1.45)">' + NOODLE + '</g></g>';
  const MENU = '<g><rect x="-200" y="-100" width="400" height="200" rx="12" fill="#2F3A33"' + sw(6) + '/><text y="-62" text-anchor="middle" font-size="30" font-weight="700" fill="#FFE9C0">เมนู</text>' +
    '<rect class="mn-hl" x="-188" y="-42" width="178" height="132" rx="12" fill="none" stroke="#FFC21A" stroke-width="7" opacity="0"/>' +
    '<g transform="translate(-99 4) scale(.85)">' + RICE + '</g><text x="-99" y="72" text-anchor="middle" font-size="32" font-weight="700" fill="#fff">ข้าวผัด</text>' +
    '<g transform="translate(99 6) scale(.85)">' + NOODLE + '</g><text x="99" y="72" text-anchor="middle" font-size="32" font-weight="700" fill="#fff">ผัดไทย</text></g>';
  const smallSlip = (fill, r) => '<g transform="rotate(' + (r || 0) + ')"><rect x="-24" y="0" width="48" height="66" rx="3" fill="' + (fill || '#FFF4E3') + '"' + sw(3) + '/><rect x="-15" y="12" width="30" height="5" rx="2" fill="' + INK + '"/><rect x="-15" y="26" width="24" height="5" rx="2" fill="#B9AFA2"/><rect x="-15" y="38" width="28" height="5" rx="2" fill="#B9AFA2"/></g>';
  /** the ticket rail of pending orders (kitchen wall), origin at the rail centre */
  const RAIL = '<g><rect x="-180" y="-7" width="360" height="14" rx="6" fill="#8D97A5"' + sw(4) + '/>' + [-140, -84, -28, 28, 84].map((x, i) => '<g transform="translate(' + x + ' 4)">' + smallSlip('#FFF4E3', [-3, 2, -2, 3, -1][i]) + '</g>').join('') + '</g>';
  const NEWSLIP = '<g>' + smallSlip('#FFE680', 3) + '<rect x="-30" y="-30" width="60" height="28" rx="8" fill="#E5402F"' + sw(3) + '/><text y="-9" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">ใหม่</text></g>';
  const TRAY = '<g><rect x="-74" y="-6" width="148" height="14" rx="5" fill="#B9AFA2"' + sw(4) + '/><g transform="translate(-34 -12) scale(.55)">' + RICE + '</g><g transform="translate(34 -12) scale(.55)">' + NOODLE + '</g></g>';
  const DUTY = '<g><rect x="-122" y="-84" width="244" height="168" rx="10" fill="#fff"' + sw(5) + '/><text y="-44" text-anchor="middle" font-size="32" font-weight="700" fill="' + INK + '">หน้าที่</text>' +
    '<circle cx="-92" cy="0" r="15" fill="#7BC47F"' + sw(3) + '/><text x="-66" y="11" font-size="28" font-weight="700" fill="' + INK + '">รับออร์เดอร์</text><circle cx="-92" cy="48" r="15" fill="#8A5A2B"' + sw(3) + '/><text x="-66" y="59" font-size="28" font-weight="700" fill="' + INK + '">งานครัว</text></g>';
  const BOOK = (label, c) => '<g><rect x="-62" y="-40" width="124" height="80" rx="6" fill="' + (c || '#245FA6') + '"' + sw(4) + '/><rect x="-50" y="-28" width="100" height="56" rx="4" fill="#fff" opacity=".9"/><text y="9" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + label + '</text></g>';
  const BOOKS = '<g><g transform="translate(4 30) rotate(-2)">' + BOOK('คู่มือ', '#4E89C4') + '</g><g transform="translate(-3 6) rotate(2)">' + BOOK('คู่มือ', '#2B7A4B') + '</g><g transform="translate(0 -18)">' + BOOK('คู่มือ', '#245FA6') + '</g></g>';
  const MANUAL = '<g><rect x="-58" y="-74" width="116" height="148" rx="8" fill="#245FA6"' + sw(5) + '/><rect x="-44" y="-50" width="88" height="62" rx="5" fill="#fff"/><text y="-24" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">คู่มือ</text><text y="2" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">อบรม</text></g>';
  /** a high table front for the staff-room talks (drawn over the people, so they read as sitting behind it) */
  const TABLE = (x0, x1, top) => '<g><rect x="' + x0 + '" y="' + top + '" width="' + (x1 - x0) + '" height="22" rx="8" fill="#D9AC7A"' + sw(5) + '/><rect x="' + (x0 + 16) + '" y="' + (top + 22) + '" width="' + (x1 - x0 - 32) + '" height="' + (F - top - 22) + '" fill="#B98B5E"' + sw(5) + '/></g>';
  const STOOL = '<g><rect x="-60" y="-150" width="120" height="18" rx="6" fill="#D9AC7A"' + sw(4) + '/><rect x="-46" y="-132" width="14" height="132" fill="#8F623B"/><rect x="32" y="-132" width="14" height="132" fill="#8F623B"/></g>';
  /** the work rota on the staff-room wall: one row is packed, origin at the sheet centre */
  const ROTA = '<g><rect x="-230" y="-130" width="460" height="260" rx="12" fill="#FFFDF6"' + sw(6) + '/><text y="-90" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">ตารางงาน</text>' +
    '<path d="M-210 -66 H210 M-140 -66 V112 M-70 -66 V112 M0 -66 V112 M70 -66 V112 M140 -66 V112 M-210 -6 H210 M-210 54 H210" stroke="#D9D2C4" stroke-width="3"/>' +
    '<circle cx="-180" cy="-36" r="14" fill="#8A5A2B"' + sw(3) + '/><circle cx="-180" cy="24" r="14" fill="#7BC47F"' + sw(3) + '/><circle cx="-180" cy="84" r="14" fill="#F4EBDD"' + sw(3) + '/>' +
    [-105, -35, 35, 105, 175].map((x) => '<rect' + (x === 175 ? ' class="rt-mv"' : '') + ' x="' + (x - 30) + '" y="-60" width="60" height="48" rx="6" fill="#F7C6BD"' + sw(3) + '/>').join('') +
    [-105, 35].map((x) => '<rect x="' + (x - 30) + '" y="0" width="60" height="48" rx="6" fill="#BFE5CC"' + sw(3) + '/>').join('') +
    [-35, 105].map((x) => '<rect x="' + (x - 30) + '" y="60" width="60" height="48" rx="6" fill="#BFD6F2"' + sw(3) + '/>').join('') + '</g>';
  const BLOCK = '<g><rect x="-30" y="-24" width="60" height="48" rx="6" fill="#F7C6BD"' + sw(3) + '/></g>';
  const PEN = R.pen;

  // ============================================================================================ 1 hook: two people, two different troubles, one question
  sceneP('hook', {
    people: { st: EXP, tr: TRN, cu: CUS, ow: OWN },
    order: ['r:rail', 'r:nslip', 'p:st', 'r:tray', 'r:ms', 'p:tr', 'p:cu', 'd:1730', 'p:ow', 'r:dish', 'r:slip', 'r:pen', 'r:duty', 'r:xx'],
    props: { rail: RAIL, nslip: NEWSLIP, tray: TRAY, ms: smallSlip('#FFF4E3', 0), dish: DISH('dh'), slip: SLIP('sl'), pen: PEN('pn-i'), duty: DUTY, xx: R.mark('xx-i', '✕', 120) },
    overlay: (V) => chip('hq', 'ช่วยเหมือนกันได้ไหม?', V ? 76 : 64, 'q'),
    cues: (T) => ({ nw: T('คนใหม่'), wrong: T('ผิด'), vt: T('คนเก่า'), no: T('ไม่อยากรับงานเพิ่ม'), duty: T('หน้าที่'), why: T('ทำไม') }),
    panels: (C, V) => {
      const cut1 = C.vt - 0.15, cut2 = C.duty - 0.25;
      if (V) {   // one event at a time, centred and close: the wrong dish, the full hands, the owner with the duties
        const f = RECT.V.full;
        return [track([0, f, cV(1730, 2.25)], [cut1, f, cV(545, 2.6)], [cut2, f, cV(1235, 2.5)]), null, null];
      }
      // 16:9: the two troubles side by side (trainee | experienced staff), then one wide shot: the owner between them asks
      const D = RECT.D, kit = cD(510, 1.45), desk = cD(1765, 1.45), wide = cF(1180, 1.12);
      return [
        track([0, D.L, kit, 0.55], [cut1, D.L, kit, 0, 1, 0.3], [cut2, D.L, kit, 0], [cut2 + 0.01, D.full, wide, 0, 1, 0.55]),
        track([0, D.R, desk, 0], [cut1, D.R, desk, 0.55, 1, 0.3], [cut2, D.R, desk, 0.55], [cut2 + 0.01, D.R, desk, 0, 0, 0.3]),
        null];
    },
    frame(t, S, C, V) {
      const { st, tr, cu, ow } = S.p;
      // --- the trainee at the order desk: writes eagerly, serves a dish, the slip says something else; calls for help
      tr.move(t, [[0, 1590]], F, 1);
      const wig = Math.sin(t * 15) * 7, plateIn = t > 1.55, slipUp = seg(t, C.wrong - 0.15, C.wrong + 0.3);
      tr.hands(t, {
        l: [[0.05, 1630, 640], [C.wrong - 0.15, 1630, 640], [C.wrong + 0.3, 1660, 565], [9.6, 1660, 565]],
        r: [[0.05, 1660, 590], [0.4, 1660 + wig, 586], [1.45, 1660 + wig, 586], [1.6, 1640, 650], [2.3, 1770, 660], [C.wrong + 0.1, 1765, 664], [C.wrong + 0.55, 1650, 430], [C.vt + 1.0, 1655, 420], [C.vt + 1.6, 1650, 600], [9.6, 1650, 600]] });
      hold(S, 'slip', tr, 0, lerp(30, 40, slipUp), lerp(-50, -150, slipUp), lerp(0.55, 0.85, slipUp), -3); S.q('.sl-ok').style.opacity = 0;
      if (t < 1.5) hold(S, 'pen', tr, 1, 6, 4, 0.8, 50);
      if (plateIn) { if (t < 2.32) hold(S, 'dish', tr, 1, 0, 4, 1, 0); else S.put('dish', 1770, DESK - 10, 1, 0); }
      S.put('xx', 1800, DESK - 25, 1, 0, C.wrong + 0.05); op(S.e.xx, R.fade(t, C.wrong + 0.05, C.vt + 1.2));
      const calls = t > C.wrong + 0.45 && t < C.vt + 1.4;
      tr.lookAt(calls ? 1300 : t > 1.5 && t < C.wrong ? 1770 : t > C.wrong ? 1700 : 1660, calls ? 430 : t > C.wrong ? 440 : 600);
      tr.face(t < 1.5 ? 'grin' : t < C.wrong ? 'smile' : calls ? 'open' : 'worry', t > C.wrong ? 1 : 0, calls ? -6 : 0);
      // the customer: looks at the dish, then at the slip
      cu.move(t, [[0, V ? 1880 : 1935]], F, -1);
      cu.hands(t, { l: null, r: [[C.wrong - 0.1, 1830, 640], [C.wrong + 0.3, 1800, 640], [C.wrong + 1.2, 1800, 640], [C.wrong + 1.6, 1760, 520], [C.vt + 1.4, 1760, 520]] });
      cu.lookAt(t < C.wrong + 1.2 ? 1770 : 1690, t < C.wrong + 1.2 ? 660 : 450); cu.face(t < C.wrong ? 'smile' : 'flat', t > C.wrong ? 1 : 0, 0);
      // --- the experienced staff in the kitchen: hands full, pending slips on the rail, takes them one after another; a new slip comes; he stops
      const back = seg(t, C.no + 0.25, C.no + 0.95);
      st.move(t, [[0, 560], [C.no + 0.25, 560], [C.no + 0.95, 590]], F, -1);
      S.put('rail', 500, 395, 1, 0);
      const kfs = []; for (let k = 0.05; k < C.no - 0.3; k += 0.95) kfs.push([k, 470, 455], [k + 0.42, 440, 640], [k + 0.82, 470, 455]);
      const hes = [[C.no - 0.2, 500, 520], [C.no + 0.9, 515, 540], [C.no + 1.6, 520, 600]];
      st.hands(t, { l: [[0.05, 650, 600], [11.5, 650, 600]], r: t < C.no - 0.25 ? kfs : hes });
      hold(S, 'tray', st, 0, -6, -6, 1, 0);
      const cyc = ((t - 0.05) % 0.95) / 0.95; if (t < C.no - 0.3 && cyc < 0.5) hold(S, 'ms', st, 1, 0, -10, 0.9, 0);
      const ns = seg(t, C.no - 0.25, C.no + 0.25); if (t > C.no - 0.3) S.put('nslip', lerp(780, 660, eio(ns)), 399, 1, 0);
      const seeNew = t > C.no + 0.1 && t < C.no + 1.0, seeTray = t >= C.no + 1.0 && t < C.no + 1.8;
      st.lookAt(seeNew ? 680 : seeTray ? 660 : t < C.no ? (cyc < 0.45 ? 470 : 440) : 640, seeNew ? 430 : seeTray ? 600 : t < C.no ? (cyc < 0.45 ? 450 : 640) : 430);
      st.face(t < C.no ? 'smile' : 'flat', t > C.no ? 1 : 0, t > C.no + 1.0 ? -4 * back : 0);
      // --- the owner: duties are clear on the board; looks at the kitchen, then at the desk; the question
      const lookK = t > C.duty + 0.5 && t < C.duty + 1.15, lookD = t >= C.duty + 1.15 && t < C.why - 0.2;
      ow.move(t, [[0, 1235]], F, lookK ? -1 : 1);
      ow.hands(t, { l: t > C.why - 0.1 ? [[C.why - 0.1, ow.st.x + ow.st.flip * 40, 560], [12, ow.st.x + ow.st.flip * 40, 560]] : null, r: [[C.duty - 0.4, ow.st.x + ow.st.flip * 66, 650], [C.duty + 0.1, ow.st.x + ow.st.flip * 70, 630], [C.why - 0.3, ow.st.x + ow.st.flip * 70, 630], [C.why + 0.3, ow.st.x + ow.st.flip * 62, 645], [12, ow.st.x + ow.st.flip * 62, 645]] });
      if (t > C.duty - 0.45) hold(S, 'duty', ow, 1, V ? 30 : 60, 0, 0.8, 0);
      ow.lookAt(lookK ? 600 : lookD ? 1700 : t > C.why - 0.2 ? ow.st.x + 200 : ow.st.x + 120, lookK || lookD ? 470 : t > C.why ? 520 : 560);
      ow.face(t > C.why ? 'flat' : 'smile', t > C.why ? 1 : 0, t > C.why ? -5 : 0);
      popAt(S, '.hq', C.why + 0.1, undefined, V ? 540 : 960, V ? 1640 : 1000, -2);
    },
  });

  // ============================================================================================ shared for scenes 2-6
  const SY = F + 50;                                                     // y of a person sitting behind the staff-room table
  /** mouth moves while the person speaks inside one of the ranges */
  const speak = (p, t, ranges, base, brow, tilt) => { const on = ranges.some(([a, b]) => t > a && t < b); p.face(on && Math.sin(t * 17) > -0.2 ? 'open' : (base || 'smile'), brow || 0, tilt || 0); };
  /** a world prop that pops at t0 and is hidden after t1 */
  const popW = (S, k, x, y, s, t0, t1) => { if (S.t < t0 - 0.01 || (t1 !== undefined && S.t > t1)) return; S.put(k, x, y, s, 0, t0); };
  const BOOKSF = '<g>' + [['#2B7A4B', 0], ['#4E89C4', -28], ['#245FA6', -56]].map(([c, y]) => '<rect x="-66" y="' + (y - 28) + '" width="132" height="28" rx="5" fill="' + c + '"' + sw(4) + '/>').join('') +
    '<text y="-63" text-anchor="middle" font-size="21" font-weight="700" fill="#fff">คู่มือ</text></g>';
  /** the short 2x2 (no faces): the axes are the two questions, the cells are kinds of help */
  const G4 = (V) => {
    const w = V ? 900 : 860, h = V ? 700 : 660, fs = V ? 40 : 40, gx = V ? 110 : 96, gy = 22, gw = w - gx - 26, gh = h - gy - (V ? 100 : 86), cw = (gw - 14) / 2, chh = (gh - 14) / 2;
    const cell = (i, j, txt, col) => '<div style="position:absolute;left:' + (gx + i * (cw + 14)) + 'px;top:' + (gy + j * (chh + 14)) + 'px;width:' + cw + 'px;height:' + chh + 'px;background:' + col + ';border:5px solid ' + INK + ';border-radius:16px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:' + fs + 'px;text-align:center;line-height:1.2;padding:0 10px">' + txt + '</div>';
    return '<div class="g4" style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;opacity:0;background:#fff;border:6px solid ' + INK + ';border-radius:24px;box-shadow:12px 14px 0 rgba(0,0,0,.18);transform-origin:50% 50%">' +
      cell(0, 0, 'ฟังก่อน', '#FFE680') + cell(1, 0, 'ให้ไว้ใจ', '#BFE5CC') + cell(0, 1, 'คุย + นัดติดตาม', '#F7C6BD') + cell(1, 1, 'ฝึก + มีคนช่วย', '#BFD6F2') +
      '<p style="position:absolute;left:' + gx / 2 + 'px;top:' + (gy + gh / 2) + 'px;transform:translate(-50%,-50%) rotate(-90deg);white-space:nowrap;font-weight:700;font-size:' + (fs - 2) + 'px;color:' + INK + '">ทำเป็นไหม →</p>' +
      '<p style="position:absolute;left:' + (gx + gw / 2) + 'px;top:' + (h - (V ? 52 : 44)) + 'px;transform:translate(-50%,-50%);white-space:nowrap;font-weight:700;font-size:' + (fs - 2) + 'px;color:' + INK + '">อยากทำไหม →</p></div>';
  };

  // ============================================================================================ 2 name: ask two questions, look at the work and listen, one person at a time
  sceneP('name', {
    people: { tr: TRN, ow: OWN, st: EXP },
    order: ['r:rail', 'r:nslip', 'p:tr', 'p:ow', 'p:st', 'r:tbl', 'r:books', 'r:bt', 'r:bs'],
    props: { rail: RAIL, nslip: NEWSLIP, tbl: TABLE(-1250, -430, F - 160), books: BOOKSF,
      bt: R.bubble('bt-i', 'ขอฝึกเพิ่มได้ไหม?', 32, '#fff', 1), bs: R.bubble('bs-i', 'ช่วงนี้งานแน่นมาก', 32, '#fff', 1) },
    fx: (V) => V ? '' : '<path class="qline" d="M640 1000 H1280" stroke="' + INK + '" stroke-width="6" stroke-dasharray="16 12" opacity="0"/>',
    overlay: (V) => R.tagHTML('Skill / Will Matrix', V) + chip('q1', 'งานนี้ทำเป็นไหม?', V ? 56 : 46, 'q') + chip('q2', 'อยากทำไหม?', V ? 56 : 46, 'q') + G4(V),
    cues: (T) => ({ nm: T('สกิล'), two: T('สองเรื่อง'), can: T('ทำเป็นไหม'), want: T('อยากทำไหม'), real: T('งานจริง'), tell: T('สิ่งที่เขาเล่า'), help: T('ความช่วยเหลือ'), judge: T('ตัดสิน'), kind: T('คนแบบไหน') }),
    panels: (C, V) => {
      if (V) {   // the owner sits down with the two, then one talk at a time, close
        const f = RECT.V.full;
        return [track([0, f, [-850, 700, 1.62]], [C.two - 0.05, f, cV(-980, 2.6)], [C.help - 0.1, f, cV(-980, 2.6), 0.9, 1, 0.3],
          [C.judge - 0.05, f, cV(-750, 2.45), 0], [C.kind + 0.3, f, [505, 450, 2.6], 0]), null, null];
      }
      // 16:9: one room, the questions under it; when the staff speaks, his cause (the rail of slips) beside him
      const D = RECT.D, room = cF(-845, 1.5);
      return [
        track([0, D.R, [505, 450, 2.1], 0, 0], [C.judge - 0.05, D.R, [505, 450, 2.1], 0.55, 1, 0.4], [C.kind + 0.2, D.R, [505, 450, 2.1], 0, 1, 0.3]),
        track([0, D.full, room], [C.help - 0.15, D.full, room, 0.9, 1, 0.3], [C.judge - 0.05, D.full, room, 0, 1, 0.3], [C.judge + 0.05, D.L, cD(-700, 1.45), 0, 1, 0.5]),
        null];
    },
    frame(t, S, C, V) {
      const { tr, ow, st } = S.p;
      S.put('tbl', 0, 0, 1, 0); S.put('rail', 500, 395, 1, 0); S.put('nslip', 660, 399, 1, 0);
      // the owner came with manuals, pulls them back, sets them aside and sits down to listen
      // 9:16 seats the two a little closer to the owner so each talk fits one close frame
      const TX = V ? -1080 : -1130, SX = V ? -620 : -560, BX = V ? -705 : -700, sit = eio(seg(t, 1.9, 2.25));
      ow.move(t, [[0, -800], [1.55, -800], [1.95, -880]], lerp(F, SY, sit), [[0, -1], [1.05, 1], [1.6, -1], [C.help - 0.1, 1]]);
      if (t < 1.75) ow.hands(t, { l: null, r: [[0.1, -920, 600], [0.9, -920, 600], [1.0, -860, 640], [1.1, BX - 25, 640], [1.45, BX, 650], [1.55, BX, 650]] });
      else { const ox = ow.st.x, of = ow.st.flip; ow.hands(t, { l: [[2.05, ox - of * 25, 652], [14, ox - of * 25, 652]], r: [[2.05, ox + of * 60, 650], [14, ox + of * 60, 650]] }); }
      if (t < 1.5) hold(S, 'books', ow, 1, 0, 10, 0.8, 0); else S.put('books', BX, 660, 0.8, 0);
      ow.lookAt(t < 1.0 ? TX : t < 1.6 ? BX - 20 : t < C.help ? TX : SX, t < 1.0 ? 560 : t < 1.6 ? 640 : 560);
      ow.face('smile', 0, nod(t, C.tell, C.help) + nod(t, C.judge + 0.4, C.kind + 1.5));
      // the trainee tells what he wants (more practice); the staff tells that work is heavy now
      tr.move(t, [[0, TX]], SY, 1);
      tr.hands(t, { l: [[0.1, TX + 50, 652], [14, TX + 50, 652]], r: [[0.1, TX + 80, 650], [C.tell - 0.2, TX + 80, 650], [C.tell + 0.2, TX + 105, 605], [C.help - 0.2, TX + 105, 605], [C.help + 0.2, TX + 80, 650], [14, TX + 80, 650]] });
      tr.lookAt(t < C.help + 0.3 ? -880 : SX - 80, 560);
      speak(tr, t, [[C.two + 0.3, C.real - 0.3], [C.tell, C.help]]);
      if (t > C.tell - 0.05 && t < C.help) S.put('bt', V ? TX + 70 : TX + 20, 440, 1, 0, C.tell);
      st.move(t, [[0, SX]], SY, -1);
      st.hands(t, { l: [[0.1, SX + 40, 652], [14, SX + 40, 652]], r: [[0.1, SX - 80, 650], [C.judge, SX - 80, 650], [C.judge + 0.4, SX - 105, 605], [C.kind + 1.6, SX - 105, 605], [C.kind + 2.0, SX - 80, 650]] });
      st.lookAt(t < C.help ? TX + 130 : -880, 560);
      speak(st, t, [[C.judge + 0.1, C.kind + 1.8]], 'flat');
      if (t > C.judge) S.put('bs', V ? SX - 110 : SX - 40, 440, 1, 0, C.judge + 0.1);
      // the two questions; the name after the talk is seen; a short 2x2 with help in the cells and no faces
      R.tagRender(S, t, C.two - 0.05, C.real - 0.3);
      popAt(S, '.q1', C.can - 0.05, C.help - 0.25, V ? 540 : 487, V ? 1600 : 1000, -2);
      popAt(S, '.q2', C.want - 0.05, C.help - 0.25, V ? 540 : 1433, V ? 1725 : 1000, 2);
      if (!V) S.q('.qline').style.opacity = R.fade(t, C.want + 0.1, C.help - 0.25).toFixed(2);
      popAt(S, '.g4', C.help - 0.05, C.judge - 0.15, V ? 540 : 960, V ? 960 : 520, 0);
    },
  });

  // ============================================================================================ 3 help: practise with a trainer / listen first and change the plan together
  sceneP('help', {
    people: { ld: LEAD, tr: TRN, ow: OWN, st: EXP },
    order: ['r:menu', 'r:rail', 'r:nslip', 'r:rota', 'p:ld', 'p:tr', 'd:1640', 'd:960:360', 'r:dish', 'r:slipw', 'r:xx', 'p:ow', 'p:st', 'r:man', 'r:blk', 'r:slip', 'r:ok', 'r:bt', 'r:bs'],
    props: { menu: MENU, rail: RAIL, nslip: NEWSLIP, rota: ROTA, dish: DISH('dh'), slipw: SLIP('sw'), xx: R.mark('xx-i', '✕', 90), man: MANUAL, blk: BLOCK, slip: SLIP('sl'),
      ok: R.mark('ok-i', '✓', 110, '#2B7A4B'), bt: R.bubble('bt-i', 'ข้าวผัด ใช่ไหม?', 30, '#fff', -1), bs: R.bubble('bs-i', 'ช่วงนี้งานแน่นมาก', 30, '#fff', 1) },
    overlay: (V) => chip('c1', 'ยังไม่เป็น → ฝึกพร้อมคนช่วย', V ? 44 : 40, 'k') + chip('c2', 'ทำเป็นแต่หมดแรง → ฟังก่อน แล้วปรับวิธีช่วย', V ? 42 : 40, 'k'),
    cues: (T) => ({ want: T('อยากทำแต่'), train: T('ฝึก'), help: T('มีคนช่วย'), skilled: T('ส่วนคนที่ทำเป็น'), tired: T('หมดแรง'), listen: T('ลองฟัง'), heavy: T('งานหนัก'), meaning: T('ไม่เห็นความหมาย'), not: T('ไม่ได้ต้องการ'), train2: T('อบรมเพิ่ม') }),
    panels: (C, V) => {
      const ev = cD(960, 2.3), rail = [505, 450, 2.1], desk = cD(1650, 1.45), room = cD(-770, 1.45), cut = C.skilled - 0.05;
      if (V) {   // cause, then the help, one at a time: the wrong slip -> practice at the desk; the rail -> listening at the rota
        const f = RECT.V.full;
        return [track([0, f, cV(960, 2.6)], [C.want + 0.9, f, cV(1610, 2.35)], [cut, f, [505, 450, 2.6]], [C.tired + 0.4, f, cV(-760, 1.8)]), null, null];
      }
      // 16:9: two parts only, cause | help: wrong slip | practice with a trainer, then the rail of slips | listening and moving a block
      const D = RECT.D;
      return [
        track([0, D.L, ev, 0], [C.train, D.L, ev, 0.55, 1, 0.3], [cut, D.L, rail, 0.55], [C.tired - 0.1, D.L, rail, 0, 1, 0.25], [C.listen, D.L, rail, 0.55, 1, 0.3]),
        track([0, D.R, desk, 0.55], [C.want + 0.2, D.R, desk, 0, 1, 0.3], [cut, D.R, room, 0.55], [C.listen - 0.2, D.R, room, 0, 1, 0.3]),
        null];
    },
    frame(t, S, C, V) {
      const { ld, tr, ow, st } = S.p;
      S.put('menu', 1590, 320, 0.75, 0); S.q('.mn-hl').style.opacity = R.fade(t, C.want + 0.3, C.skilled).toFixed(2);
      S.put('rail', 500, 395, 1, 0); S.put('nslip', 660, 399, 1, 0);
      S.put('dish', 900, DESK - 14, 1, 0); S.put('slipw', 1030, DESK - 186, 0.95, 0); S.put('xx', 900, DESK - 70, 1, 0);   // the evidence on a small counter of its own
      S.put('rota', -740, 520, 0.7, 0); S.q('.sw-ok').style.opacity = 0; S.q('.sl-ok').style.opacity = 0;
      // --- A: the desk. The lead reads the slip against the menu, hands it over; the trainee repeats it back
      ld.move(t, [[0, 1470]], F, 1); tr.move(t, [[0, 1740]], F, -1);
      ld.hands(t, { l: [[0.1, 1450, 660], [13, 1450, 660]], r: [[0.1, 1530, 640], [C.want, 1530, 640], [C.want + 0.4, 1525, 470], [C.train - 0.7, 1525, 470], [C.train - 0.3, 1600, 610], [C.train + 0.1, 1600, 610], [C.train + 0.5, 1540, 650], [13, 1540, 650]] });
      tr.hands(t, { l: [[0.1, 1775, 668], [13, 1775, 668]], r: [[C.train - 0.5, 1665, 625], [C.train - 0.2, 1612, 612], [C.train + 0.1, 1612, 612], [C.train + 0.5, 1660, 630], [13, 1660, 630]] });
      const handed = t > C.train;
      if (!handed) hold(S, 'slip', ld, 1, 35, -20, 0.55, 0); else hold(S, 'slip', tr, 1, 0, -20, 0.55, 0);
      ld.lookAt(t < C.want ? 1560 : t < C.train - 0.2 ? 1520 : 1740, t < C.want ? 640 : t < C.train - 0.2 ? 340 : 510);
      tr.lookAt(t < C.want + 0.2 ? 1560 : t < C.train - 0.2 ? 1520 : t < C.train + 0.6 ? 1620 : 1470, t < C.want + 0.2 ? 640 : t < C.train - 0.2 ? 340 : t < C.train + 0.6 ? 640 : 510);
      speak(ld, t, [[C.want + 0.3, C.train - 0.4]], 'smile', 0, nod(t, C.skilled - 0.6, C.skilled));
      speak(tr, t, [[C.train + 0.2, C.skilled - 0.6]]);
      popW(S, 'bt', V ? 1680 : 1745, 385, 1, C.train + 0.2, C.skilled - 0.55); popW(S, 'ok', 1745, 400, 1, C.skilled - 0.5, C.skilled - 0.05);
      // --- B: the staff room. The owner holds a training manual, sets it down first and listens; they move one packed block together
      ow.move(t, [[0, -930]], F, 1); st.move(t, [[0, -555]], F, -1);
      ow.hands(t, { l: [[0.1, -990, 660], [C.listen - 0.2, -990, 660], [C.listen + 0.25, -1020, 640], [C.listen + 0.5, -1020, 640]],
        r: [[C.not - 0.1, -860, 620], [C.not + 0.3, -790, 560], [C.train2 + 1.0, -790, 560]] });
      if (t < C.listen + 0.4) hold(S, 'man', ow, 0, 0, -34, 0.6, 0); else S.put('man', -1020, 626, 0.6, 0);
      const pick = seg(t, C.not + 0.1, C.not + 0.9), by = lerp(495, 579, eio(pick));
      st.hands(t, { l: null, r: [[C.tired, -605, 520], [C.heavy - 0.2, -617, 505], [C.heavy + 0.8, -617, 505], [C.meaning, -640, 620], [C.not - 0.3, -640, 620], [C.not, -617, 500], [C.not + 0.1, -617, 500], [C.not + 0.9, -617, 584], [C.not + 1.3, -617, 584], [C.not + 1.7, -640, 640]] });
      if (t > C.not - 0.05) { S.put('blk', -617, by, 0.7, 0); S.q('.rt-mv').style.opacity = 0; } else S.q('.rt-mv').style.opacity = 1;
      ow.lookAt(t < C.heavy - 0.2 ? -555 : t < C.meaning ? -617 : t < C.not ? -555 : -617, t < C.heavy - 0.2 ? 500 : t < C.meaning ? 495 : t < C.not ? 500 : by);
      st.lookAt(t < C.heavy - 0.2 ? -930 : t < C.meaning ? -617 : t < C.not ? -930 : -617, t < C.heavy - 0.2 ? 500 : t < C.meaning ? 495 : t < C.not ? 500 : by);
      ow.face(t > C.not + 0.9 ? 'smile' : 'flat', 0, nod(t, C.listen + 0.3, C.not) + nod(t, C.not + 1.0, C.not + 2.0));
      speak(st, t, [[C.tired, C.listen + 1.0], [C.meaning, C.not - 0.2]], 'flat');
      popW(S, 'bs', V ? -690 : -640, 395, 1, C.tired + 0.1, C.meaning);
      // phase chips
      popAt(S, '.c1', C.want - 0.1, C.skilled - 0.2, V ? 540 : 960, V ? 1620 : 1000, 0);
      popAt(S, '.c2', C.tired - 0.1, undefined, V ? 540 : 960, V ? 1620 : 1000, 0);
    },
  });

  // ============================================================================================ 4 trust: split the task and follow up / clear goal, own way, step back
  const TASK = '<g><rect x="-80" y="-56" width="160" height="112" rx="10" fill="#FFF4E3"' + sw(5) + '/><text y="12" text-anchor="middle" font-size="32" font-weight="700" fill="' + INK + '">นับสต็อก</text></g>';
  const SUBC = (txt) => '<g><rect x="-52" y="-24" width="104" height="48" rx="8" fill="#FFE680"' + sw(4) + '/><text y="9" text-anchor="middle" font-size="23" font-weight="700" fill="' + INK + '">' + txt + '</text></g>';
  const CAL = '<g><rect x="-100" y="-80" width="200" height="160" rx="10" fill="#FFFDF6"' + sw(5) + '/><rect x="-100" y="-80" width="200" height="40" rx="10" fill="#E5402F"' + sw(5) + '/><path d="M-70 -24 V70 M-30 -24 V70 M10 -24 V70 M50 -24 V70 M-90 6 H90 M-90 40 H90" stroke="#D9D2C4" stroke-width="3"/>' +
    '<circle class="cal-r" cx="30" cy="22" r="24" fill="none" stroke="#E5402F" stroke-width="7" pathLength="100" stroke-dasharray="100 100" stroke-dashoffset="100"/><text y="-50" text-anchor="middle" font-size="25" font-weight="700" fill="#fff">นัดติดตาม</text></g>';
  const GOAL = '<g><rect x="-62" y="-80" width="124" height="160" rx="10" fill="#FFFDF6"' + sw(6) + '/><rect x="-62" y="-80" width="20" height="160" rx="8" fill="#E5402F"' + sw(5) + '/><circle cx="8" cy="-8" r="38" fill="none"' + sw(6) + '/><circle cx="8" cy="-8" r="22" fill="none" stroke="#E5402F" stroke-width="6"/><circle cx="8" cy="-8" r="7" fill="#E5402F"/><text x="8" y="62" text-anchor="middle" font-size="26" font-weight="700" fill="' + INK + '">เป้าหมาย</text></g>';
  const KEYB = '<g><rect x="-96" y="-27" width="192" height="54" rx="27" fill="#2B7A4B"' + sw(4) + '/><text y="10" text-anchor="middle" font-size="27" font-weight="700" fill="#fff">เลือกวิธีเอง</text></g>';
  const PANR = '<g><path d="M8 0 H-70" stroke="#59606E" stroke-width="12" stroke-linecap="round"/><ellipse cx="50" cy="0" rx="54" ry="16" fill="#3A3F4A"' + sw(4) + '/><g class="pn-f"><circle cx="66" cy="-8" r="9" fill="#E5402F"/><circle cx="44" cy="-12" r="8" fill="#2B7A4B"/><circle cx="30" cy="-6" r="8" fill="#FFC21A"/></g></g>';
  const STEAM = '<g fill="none" stroke="#B9AFA2" stroke-width="6" stroke-linecap="round"><path d="M-30 0 q-10 -24 0 -48"/><path d="M0 0 q-10 -24 0 -48"/><path d="M30 0 q-10 -24 0 -48"/></g>';
  const PIN = R.pin('pin-i');
  sceneP('trust', {
    people: { ld: LEAD, wa: WA, ow: OWN, ch: CHEF },
    order: ['r:cal', 'p:ld', 'p:wa', 'p:ow', 'p:ch', 'r:goal', 'r:pin', 'r:task', 'r:s1', 'r:s2', 'r:s3', 'r:pan', 'r:steam', 'r:key', 'r:bw'],
    props: { cal: CAL, goal: GOAL, pin: PIN, task: TASK, s1: SUBC('ชั้นบน'), s2: SUBC('ชั้นกลาง'), s3: SUBC('ชั้นล่าง'), pan: PANR, steam: STEAM, key: KEYB, bw: R.bubble('bw-i', 'เริ่มตรงไหนดี?', 30, '#fff', -1) },
    overlay: (V) => [['k1', 'คุยอุปสรรค'], ['k2', 'แบ่งงานเล็ก'], ['k3', 'นัดติดตาม'], ['k4', 'เป้าหมายชัด'], ['k5', 'อำนาจที่เหมาะ'], ['k6', 'ไม่ยืนคุมทุกขั้น']].map(([c, s]) => chip(c, s, V ? 44 : 36, 'k')).join(''),
    cues: (T) => ({ neither: T('ถ้ายังทำไม่เป็น'), obst: T('คุยอุปสรรค'), split: T('แบ่งงานเล็ก'), follow: T('นัดติดตาม'), both: T('ส่วนคนที่ทั้ง'), goal: T('เป้าหมายชัด'), auth: T('อำนาจ'), back: T('ไม่ต้องยืนคุม') }),
    panels: (C, V) => {
      const A = cD(110, 1.45), B = cD(800, 1.45);
      if (V) { const f = RECT.V.full; return [track([0, f, cV(80, 2.15)], [C.both - 0.1, f, cV(742, 2.3)]), null, null]; }
      const D = RECT.D;
      return [track([0, D.L, A, 0], [C.both - 0.15, D.L, A, 0.55, 1, 0.3]), track([0, D.R, B, 0.55], [C.both - 0.15, D.R, B, 0, 1, 0.3]), null];
    },
    frame(t, S, C, V) {
      const { ld, wa, ow, ch } = S.p;
      // --- A: by the stock shelf. One big task "count the stock"; where to start?; split in three; the first small step; a follow-up date
      S.put('cal', V ? -70 : -100, 560, 0.65, 0); S.q('.cal-r').setAttribute('stroke-dashoffset', (100 * (1 - seg(t, C.follow + 0.2, C.follow + 1.0))).toFixed(1));
      ld.move(t, [[0, 60]], F, 1); wa.move(t, [[0, 250]], F, -1);
      const sp = eio(seg(t, C.split - 0.1, C.split + 0.5)), take = t > C.split + 1.0;
      ld.hands(t, { l: [[C.follow - 0.2, -10, 610], [C.follow + 0.1, -40, 570], [C.follow + 1.4, -40, 570], [C.follow + 1.8, 0, 640]],
        r: [[0.1, 140, 610], [C.split - 0.2, 140, 610], [C.split + 0.3, 125, 640], [C.split + 0.8, 125, 640]] });
      wa.hands(t, { l: null, r: [[C.split + 0.6, 185, 615], [C.split + 1.0, 160, 612], [C.split + 1.3, 175, 630], [C.split + 1.8, 200, 650], [C.both + 4, 200, 650]] });
      if (t > C.neither - 0.2 && t < C.split + 0.2) { S.put('task', 155, 600, 0.6, 0, C.neither - 0.2); S.e.task.style.opacity = (1 - sp).toFixed(2); }
      if (t > C.split - 0.1) {
        S.put('s1', 155, lerp(600, 505, sp), 0.9 * Math.max(0.3, sp), 0); S.put('s2', 155, lerp(600, 555, sp), 0.9 * Math.max(0.3, sp), 0);
        if (!take) S.put('s3', 155, lerp(600, 605, sp), 0.9 * Math.max(0.3, sp), 0); else hold(S, 's3', wa, 1, 0, -8, 0.9, 0);
      }
      popW(S, 'bw', V ? 190 : 270, 410, 1, C.neither + 0.4, C.split - 0.1);
      ld.lookAt(t < C.obst ? 250 : t < C.split + 1.0 ? 155 : t < C.follow - 0.2 ? 200 : -120, t < C.obst ? 500 : t < C.follow - 0.2 ? 580 : 560);
      wa.lookAt(t < C.obst ? 60 : t < C.split + 1.2 ? 155 : t < C.follow ? 150 : t < C.follow + 1.6 ? -120 : 160, t < C.obst ? 500 : t < C.split + 1.2 ? 580 : t < C.follow ? 700 : t < C.follow + 1.6 ? 560 : 700);
      speak(ld, t, [[C.obst, C.split + 0.4], [C.follow - 0.1, C.follow + 1.2]]);
      speak(wa, t, [[C.neither + 0.4, C.obst + 0.4]], t < C.split + 1.0 ? 'flat' : 'smile');
      // --- B: by the stove. The owner hands over a clear goal; the chef pins it and cooks his own way; the owner starts to point, stops and steps back
      const pinT = C.goal + 1.0;
      ow.move(t, [[0, 590], [C.back, 590], [C.back + 0.7, 575]], F, 1); ch.move(t, [[0, 760]], F, [[0, -1], [C.goal + 0.8, 1]]);
      ow.hands(t, { l: null, r: t < C.goal + 0.6 ? [[C.both + 0.2, 700, 612], [C.goal + 0.3, 702, 612]] : [[C.back - 0.9, 650, 620], [C.back - 0.6, 732, 522], [C.back - 0.05, 728, 526], [C.back + 0.4, 655, 650]] });
      const cook = t > C.auth + 0.6, wg = Math.sin(t * 9);
      ch.hands(t, { l: null, r: t < pinT + 0.8 ? [[C.goal - 0.2, 720, 620], [C.goal + 0.2, 708, 612], [C.goal + 0.6, 740, 600], [C.goal + 0.9, 860, 560], [pinT, 880, 484], [pinT + 0.5, 880, 484]] : [[pinT + 0.8, 850, 620], [C.auth + 0.6, 860, 618], [C.back + 3, 860, 618]].map(([a, x, y]) => [a, x + (cook ? wg * 12 : 0), y + (cook ? Math.cos(t * 9) * 7 : 0)]) });
      if (t > C.both + 0.1) {
        if (t < C.goal + 0.3) hold(S, 'goal', ow, 1, 20, -30, 0.7, 4);
        else if (t < pinT + 0.4) hold(S, 'goal', ch, 1, 20, -30, 0.7, -4);
        else { S.put('goal', 900, 440, 0.7, 0); S.put('pin', 900, 395, 0.8, 0); }
      }
      popW(S, 'key', V ? 850 : 1012, V ? 380 : 520, 0.85, C.auth);
      if (cook) { S.put('pan', ch.hw[1][0] + 4, ch.hw[1][1] + 4, 1, 0); S.e.pan.querySelector('.pn-f').setAttribute('transform', 'translate(0 ' + (-Math.abs(wg) * 14).toFixed(1) + ')'); S.put('steam', ch.hw[1][0] + 50, ch.hw[1][1] - 24, 1, 0); S.e.steam.style.opacity = (0.4 + 0.4 * Math.sin(t * 5)).toFixed(2); }
      ow.lookAt(t < C.goal + 0.6 ? 760 : t < C.back ? 900 : 900, t < C.goal + 0.6 ? 520 : 600);
      ch.lookAt(t < C.goal + 0.5 ? 590 : t < pinT + 0.6 ? 890 : 910, t < C.goal + 0.5 ? 500 : t < pinT + 0.6 ? 440 : 610);
      speak(ow, t, [[C.both + 0.3, C.goal + 0.8]], 'smile', 0, t > C.back ? -3 * seg(t, C.back, C.back + 0.6) : 0);
      ch.face(cook ? 'smile' : 'flat', 0, 0);
      // spoken-word chips under each panel
      const kx = V ? [540, 540, 540, 540, 540, 540] : [207, 487, 767, 1120, 1410, 1720], ky = V ? [1560, 1660, 1760, 1560, 1660, 1760] : [985, 985, 985, 985, 985, 985];
      [[C.obst, C.both - 0.2], [C.split, C.both - 0.2], [C.follow, C.both - 0.2], [C.goal, undefined], [C.auth, undefined], [C.back, undefined]].forEach(([a, b], i) => popAt(S, '.k' + (i + 1), a - 0.05, V ? b : undefined, kx[i], ky[i], 0));
      if (!V) ['.k1', '.k2', '.k3'].forEach((c) => { const el = S.q(c); if (t > C.both - 0.15) el.style.opacity = (+el.style.opacity * 0.45).toFixed(2); });
    },
  });

  // ============================================================================================ 5 change: same person, another task; readiness moves; the record is by task
  const MACHINE = '<g><rect x="-52" y="-150" width="104" height="150" rx="10" fill="#8D97A5"' + sw(6) + '/><rect x="-38" y="-132" width="76" height="62" rx="6" fill="#1D2430"/><rect class="mc-scr" x="-34" y="-128" width="68" height="54" rx="4" fill="#245FA6"/><circle cx="-24" cy="-48" r="8" fill="#FFC21A"/><circle cx="0" cy="-48" r="8" fill="#E5402F"/><circle cx="24" cy="-48" r="8" fill="#2B7A4B"/><rect x="-30" y="-28" width="60" height="14" rx="4" fill="#59606E"/><rect x="-28" y="-176" width="56" height="28" rx="8" fill="#FFC21A"' + sw(4) + ' transform="rotate(-6)"/><text x="0" y="-155" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '" transform="rotate(-6)">ใหม่</text></g>';
  const PROP = '<g><rect x="-75" y="-55" width="150" height="110" rx="10" fill="#FFFDF6"' + sw(5) + '/><text y="-20" text-anchor="middle" font-size="26" font-weight="700" fill="' + INK + '">ข้อเสนอ</text>' +
    '<rect x="-52" y="2" width="30" height="24" rx="4" fill="#F7C6BD"' + sw(3) + '/><path d="M-14 14 H14" stroke="' + INK + '" stroke-width="4"/><path d="M8 7 L16 14 L8 21" stroke="' + INK + '" stroke-width="4" fill="none"/><rect x="22" y="2" width="30" height="24" rx="4" fill="#BFE5CC"' + sw(3) + '/></g>';
  const REC = (V) => {
    const fs = V ? 40 : 40;
    const row = (k, a, cls, col) => '<div style="display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:14px"><span style="font-weight:700;font-size:' + fs + 'px">' + k + '</span><span class="pill ' + cls + '" style="position:static;font-size:' + (fs - 4) + 'px;background:' + col + ';color:' + INK + ';border:4px solid ' + INK + '">' + a + '</span></div>';
    return '<div class="card rec" style="opacity:0;width:' + (V ? 700 : 680) + 'px;padding:20px 34px 26px"><p style="font-weight:700;font-size:' + (fs - 6) + 'px;color:#5A6270">บันทึกตามงาน</p>' +
      row('รับออร์เดอร์', 'ทำได้', 'r1', '#BFE5CC') + row('เครื่องใหม่', '<span class="r2a">ยังไม่เคย</span><span class="r2b" style="display:none">กำลังฝึก</span>', 'r2', '#FFE680') + '</div>' +
      '<div class="lbl" style="position:absolute;left:0;top:0;opacity:0;transform-origin:50% 50%"><p class="pill" style="position:relative;font-size:' + (V ? 50 : 50) + 'px;background:#5A6270">เก่ง / ขี้เกียจ</p><div class="lbx" style="position:absolute;left:-6%;top:50%;height:10px;width:0;background:#E5402F;border-radius:5px;transform:rotate(-8deg);transform-origin:0 50%"></div></div>';
  };
  sceneP('change', {
    people: { st: EXP, ow: OWN, tr: TRN, ld: LEAD, cu: CUS },
    order: ['p:st', 'p:ow', 'r:tbl', 'r:prop', 'p:tr', 'p:ld', 'd:1640', 'r:mach', 'r:slip', 'r:pen', 'p:cu', 'r:ok', 'r:q', 'r:bt', 'r:bq'],
    props: { tbl: TABLE(-1250, -430, F - 160), prop: PROP, mach: MACHINE, slip: SLIP('sl'), pen: PEN('pn-i'), ok: R.mark('ok-i', '✓', 100, '#2B7A4B'), q: R.mark('q-i', '?', 100),
      bt: R.bubble('bt-i', 'ข้าวผัด ใช่ไหม?', 28, '#fff', -1), bq: R.bubble('bq-i', 'สาธิตให้ดู\nหน่อยได้ไหม?', 28, '#fff', -1) },
    overlay: (V) => chip('cn', 'คนเดิม · งานใหม่', V ? 50 : 42, 'q') + REC(V),
    cues: (T) => ({ same: T('คนเดียวกัน'), good1: T('คล่องงานหนึ่ง'), learn: T('ต้องฝึกอีกงาน'), ready: T('ความพร้อมเปลี่ยนได้'), back: T('กลับมาคุย'), result: T('ดูผล'), notuse: T('ไม่ใช้ตาราง'), good: T('เก่ง'), lazy: T('ขี้เกียจ') }),
    panels: (C, V) => {
      if (V) { const f = RECT.V.full, dk = cV(1745, 2.25); return [track([0, f, cV(1470, 2.4)], [C.learn - 0.1, f, dk], [C.back - 0.1, f, cV(-720, 2.25)], [C.result + 0.5, f, dk], [C.notuse - 0.1, f, dk, 0.5, 1, 0.3]), null, null]; }
      // 16:9: the desk as one shot (same order done, then the new machine); then two parts, proposal | trying the machine with the lead;
      // from the record on both parts get shorter, so the card sits on plain floor below them and covers nobody
      const D = RECT.D, b = C.back - 0.15, h = 700, LS = [D.L[0], M, D.L[2], h], RS = [D.R[0], M, D.R[2], h], cS = (x, z) => [x, F - 290 / z, z];
      return [
        track([0, D.full, cF(1615, 1.7)], [b, D.full, cF(1615, 1.7)], [b + 0.01, D.R, cD(1760, 1.45), 0, 1, 0.45], [C.result - 0.5, RS, cS(1760, 1.3), 0, 1, 0.4], [C.notuse - 0.1, RS, cS(1760, 1.3), 0.7, 1, 0.3]),
        track([0, D.L, cD(-720, 1.45), 0, 0], [b, D.L, cD(-720, 1.45), 0, 0], [b + 0.01, D.L, cD(-720, 1.45), 0, 1, 0.45], [C.result - 0.5, LS, cS(-720, 1.6), 0.55, 1, 0.4], [C.notuse - 0.1, LS, cS(-720, 1.6), 0.7, 1, 0.3]),
        null];
    },
    frame(t, S, C, V) {
      const { st, ow, tr, ld, cu } = S.p;
      // --- at the desk: repeats the order, the customer confirms (done task); turns to the new machine and asks for a demo (new task)
      S.put('mach', 1810, DESK, 1, 0); S.put('tbl', 0, 0, 1, 0);
      // still learning: no tick on the machine. The trainee presses, the lead points at the screen beside him; the screen only blinks
      const tries = t > C.result - 0.2 && t < C.good + 1.2, tap = tries && ((t - C.result) % 0.6) < 0.25;
      S.q('.mc-scr').setAttribute('fill', tap || (t > C.ready + 0.3 && t < C.ready + 0.9) ? '#4E89C4' : '#245FA6');
      const turn = t > C.learn - 0.1, wig = Math.sin(t * 15) * 6;
      tr.move(t, [[0, 1590]], F, turn ? 1 : -1);
      const taps = [[C.result - 0.7, 1700, 620]]; for (let k = C.result - 0.2; k < C.good + 1.2; k += 0.6) taps.push([k, 1762, 632], [k + 0.3, 1756, 612]);
      tr.hands(t, turn ? { l: [[C.learn, 1560, 668], [13, 1560, 668]], r: taps }
        : { l: [[0.1, 1620, 668], [3, 1620, 668]], r: [[0.1, 1545, 640], [0.3, 1545 + wig, 636], [C.good1 - 0.3, 1545 + wig, 636], [C.good1, 1540, 650]] });
      S.put('slip', V ? 1560 : 1540, 585, 0.5, 0); S.q('.sl-ok').style.opacity = seg(t, C.good1, C.good1 + 0.2).toFixed(2);
      if (t < C.good1 - 0.25) hold(S, 'pen', tr, 1, 4, 4, 0.8, -50);
      cu.move(t, [[0, 1320], [C.good1 + 0.9, 1320], [C.learn + 0.4, 880]], F, [[0, 1], [C.good1 + 0.8, -1]]);   // the customer leaves with the order cu.hands(t, { l: null, r: [[0.1, 1380, 640], [13, 1380, 640]] });
      cu.lookAt(t < C.learn ? 1590 : 1540, t < C.learn ? 500 : 620); cu.face(t > C.good1 - 0.3 ? 'grin' : 'smile', 0, nod(t, 0.9, C.good1 + 0.4));
      popW(S, 'ok', 1320, 410, 1, C.good1, C.good1 + 0.9);
      popW(S, 'bt', V ? 1520 : 1600, 400, 1, 0.25, C.good1 + 0.2);
      popW(S, 'q', 1810, 470, 1, C.learn + 0.1, C.ready + 0.2);
      popW(S, 'bq', 1600, 390, 1, C.learn + 0.6, C.ready + 0.4);
      tr.lookAt(!turn ? (t < C.good1 ? 1330 : 1540) : 1800, !turn ? (t < C.good1 ? 500 : 620) : t < C.result - 0.7 ? 560 : 590);
      speak(tr, t, [[0.25, C.good1 - 0.2], [C.learn + 0.6, C.ready + 0.2]], t > C.learn && t < C.ready ? 'flat' : 'smile');
      ld.move(t, [[0, 1900]], F, -1);
      ld.hands(t, { l: [[0.1, 1945, 668], [13, 1945, 668]], r: [[C.ready - 0.2, 1850, 640], [C.ready + 0.2, 1812, 590], [C.ready + 0.9, 1812, 590], [C.ready + 1.3, 1850, 650], [C.result - 0.6, 1850, 650], [C.result - 0.2, 1842, 522], [13, 1842, 522]] });
      ld.lookAt(t < C.learn ? 1700 : t < C.ready ? 1600 : t < C.result - 0.3 ? 1810 : 1790, t < C.ready ? 500 : t < C.result - 0.3 ? 580 : 600); ld.face('smile', 0, nod(t, C.ready - 0.6, C.ready));
      popAt(S, '.cn', C.ready - 0.05, C.back - 0.2, V ? 540 : 960, V ? 1610 : 1000, -2);
      // --- the staff room: come back to talk; the staff brings a proposal to change the process; the owner reads it
      st.move(t, [[0, -560]], SY, -1); ow.move(t, [[0, -880]], SY, 1);
      const pass2 = t > C.back + 0.8;
      st.hands(t, { l: [[0.1, -520, 652], [13, -520, 652]], r: [[C.back - 0.4, -660, 645], [C.back + 0.2, -700, 642], [C.back + 0.8, -720, 642], [C.back + 1.2, -650, 650]] });
      ow.hands(t, { l: [[0.1, -905, 652], [13, -905, 652]], r: [[C.back + 0.4, -800, 650], [C.back + 0.8, -738, 642], [C.back + 1.4, -790, 600], [C.notuse + 3, -790, 600]] });
      if (t > C.back - 0.4) { if (!pass2) hold(S, 'prop', st, 1, 10, -30, 0.7, 0); else hold(S, 'prop', ow, 1, 20, -40, 0.7, 0); }
      st.lookAt(-880, 560); ow.lookAt(t < C.back + 0.8 ? -560 : -770, t < C.back + 0.8 ? 560 : 560);
      speak(st, t, [[C.back - 0.2, C.result + 0.6]]); ow.face('smile', 0, nod(t, C.back + 1.4, C.result + 1.0));
      // --- the record is by task and is edited; a label on a person is crossed out
      const rx = V ? 540 : 960, ry = V ? 1610 : 905;
      popAt(S, '.rec', C.result - 0.4, undefined, rx, ry, 0);
      const ed = t > C.result + 0.3; S.q('.r2a').style.display = ed ? 'none' : ''; S.q('.r2b').style.display = ed ? '' : 'none';
      popAt(S, '.lbl', C.notuse - 0.05, undefined, V ? 540 : 960, V ? 280 : 150, -3);
      S.q('.lbx').style.width = (112 * eio(seg(t, C.good, C.lazy + 0.3))).toFixed(1) + '%';
    },
  });

  // ============================================================================================ 6 close: teach / listen / trust; the owner lowers the pointing hand, steps back, goes to the one who asks
  /** the three kinds of help as one row, in spoken order; all three are on screen together, each turns dark when it is said */
  const WSUM = (V) => { const fs = V ? 46 : 50, it = (c, w) => '<span class="' + c + '" style="display:inline-block;padding:4px 24px 10px;border-radius:999px;border:5px solid ' + INK + ';background:#fff;color:' + INK + '">' + w + '</span>', ar = '<span style="color:' + INK + '">→</span>';
    return '<div class="wsum" style="position:absolute;left:0;top:0;opacity:0;display:flex;align-items:center;gap:' + (V ? 12 : 18) + 'px;white-space:nowrap;font-weight:700;font-size:' + fs + 'px;transform-origin:50% 50%">' + it('ws1', 'การสอน') + ar + it('ws2', 'การรับฟัง') + ar + it('ws3', 'ความไว้ใจ') + '</div>'; };
  sceneP('close', {
    people: { tr: TRN, ld: LEAD, ow: OWN, st: EXP, ch: CHEF },
    order: ['r:menu', 'r:rota', 'r:goal', 'r:pin', 'p:ch', 'p:ow', 'p:st', 'p:ld', 'p:tr', 'd:1815', 'r:slip', 'r:pan', 'r:steam', 'r:bt'],
    props: { menu: MENU, rota: ROTA, goal: GOAL, pin: R.pin('pin-i'), slip: SLIP('sl'), pan: PANR, steam: STEAM, bt: R.bubble('bt-i', 'สอนอีกทีได้ไหม?', 30, '#fff', 1) },
    overlay: (V) => WSUM(V) + chip('cq', 'ช่วยแค่ไหน · ถอยเมื่อไหร่?', V ? 60 : 52, 'q'),
    end: { title: 'ภาวะผู้นำตามสถานการณ์', sub: 'Situational Leadership', org: 'Paul Hersey · Ken Blanchard', next: (C) => C.next, name: (C) => C.nm },
    cues: (T) => ({ ask: T('ลองถาม'), teach: T('การสอน'), listen: T('การรับฟัง'), trust: T('ความไว้ใจ'), help: T('หัวหน้าควรช่วย'), back: T('เมื่อไหร่ควรถอย'), next: T('ตอนหน้า'), nm: T('เข็มทิศ') }),
    panels: (C, V) => {
      const cut = C.help - 0.3, f = V ? RECT.V.full : RECT.D.full;
      // one full frame in both sizes: teach (desk) -> listen (rota) -> trust (chef) -> the owner by the chef, steps back, turns to the trainee
      if (V) return [track([0, f, [1820, 600, 2.5]], [C.listen - 0.1, f, cV(-760, 2.15)], [C.trust - 0.1, f, cV(440, 2.25)], [cut, f, cV(600, 2.0)]), null, null];
      return [track([0, f, [1800, 540, 1.6]], [C.teach + 0.6, f, [1810, 520, 1.75], 0, 1, 0.5], [C.listen - 0.1, f, cF(-760, 1.6)], [C.trust - 0.1, f, cF(430, 1.8)], [cut, f, cF(560, 1.65)],
        [C.back + 0.6, f, cF(560, 1.65)], [C.back + 0.61, f, cF(1360, 1.4), 0, 1, 0.01]), null, null];
    },
    frame(t, S, C, V) {
      const { tr, ld, ow, st, ch } = S.p, cut = C.help - 0.3;
      S.put('menu', 1830, 300, 0.7, 0); S.put('rota', -760, 420, 0.6, 0); S.q('.sl-ok').style.opacity = 0;
      // teach: the trainee asks to be shown again; the lead reads the slip with him against the menu
      tr.move(t, [[0, 1745]], F, [[0, 1], [C.back + 1.2, -1]]); ld.move(t, [[0, 1890]], F, -1);
      tr.hands(t, { l: [[0.1, 1715, 668], [18, 1715, 668]], r: [[0.1, 1805, 640], [18, 1805, 640]] });
      hold(S, 'slip', tr, 1, 20, -30, 0.5, 0);
      ld.hands(t, { l: null, r: t < cut ? [[C.teach - 0.3, 1840, 600], [C.teach + 0.1, 1785, 420], [C.listen + 0.6, 1785, 420], [C.listen + 1.0, 1835, 610], [cut, 1835, 610]] : null });
      tr.lookAt(t < C.teach ? 1890 : t < cut ? 1790 : t < C.back + 1.0 ? 1805 : 1300, t < C.teach ? 500 : t < cut ? 330 : t < C.back + 1.0 ? 620 : 500);
      ld.lookAt(t < C.teach ? 1745 : 1790, t < C.teach ? 500 : 340);
      speak(tr, t, [[C.ask - 0.1, C.teach + 0.2]]); speak(ld, t, [[C.teach + 0.2, C.listen + 0.9]]);
      popW(S, 'bt', V ? 1790 : 1745, 385, 1, C.ask, C.teach + 0.6);
      // listen: the staff points at the packed row; the owner listens
      st.move(t, [[0, -590]], F, -1);
      st.hands(t, { l: null, r: [[C.listen - 0.4, -660, 520], [C.listen, -680, 465], [cut, -680, 465]] });
      st.lookAt(t < C.listen ? -930 : -700, t < C.listen ? 500 : 420); speak(st, t, [[C.listen - 0.2, cut]], 'flat');
      // trust: the chef starts his own work (his goal pinned beside him)
      ch.move(t, [[0, 420]], F, 1); const GX = V ? 265 : 290; S.put('goal', GX, 440, 0.7, 0); S.put('pin', GX, 395, 0.8, 0);
      const cook = t > C.trust - 0.2, wg = Math.sin(t * 9);
      ch.hands(t, { l: null, r: cook ? [[C.trust - 0.2, 530 + wg * 12, 618 + Math.cos(t * 9) * 7], [18, 530 + wg * 12, 618 + Math.cos(t * 9) * 7]] : null });
      if (cook) { S.put('pan', ch.hw[1][0] + 4, ch.hw[1][1] + 4, 1, 0); S.e.pan.querySelector('.pn-f').setAttribute('transform', 'translate(0 ' + (-Math.abs(wg) * 14).toFixed(1) + ')'); S.put('steam', ch.hw[1][0] + 50, ch.hw[1][1] - 24, 1, 0); S.e.steam.style.opacity = (0.4 + 0.4 * Math.sin(t * 5)).toFixed(2); }
      ch.lookAt(cook ? 590 : 290, cook ? 620 : 470); ch.face('smile', 0, 0);
      // the owner: in the staff room he listens; then by the chef he starts to point, lowers the hand, steps back and turns to the trainee who asked
      if (t < cut) {
        ow.move(t, [[0, -930]], F, 1); ow.hands(t, { l: null, r: null });
        ow.lookAt(t < C.listen ? -590 : -700, t < C.listen ? 500 : 430); ow.face('smile', 0, nod(t, C.listen + 0.4, cut));
      } else {
        ow.move(t, [[cut, 700], [C.back, 700], [C.back + 0.6, 790]], F, [[cut, -1], [C.back + 0.85, 1]]);
        ow.hands(t, { l: null, r: [[C.help - 0.1, 670, 610], [C.help + 0.3, 610, 540], [C.back - 0.1, 612, 542], [C.back + 0.5, 670, 650]] });
        const lk = t < C.back + 0.85;
        ow.lookAt(lk ? 560 : 1600, lk ? 610 : 500); ow.face(t > C.back + 0.85 ? 'smile' : 'flat', 0, t > C.back && lk ? -4 : 0);
      }
      // the summary row: complete from "การสอน" on, each word dark from the moment it is said; the closing question above
      popAt(S, '.wsum', C.teach - 0.1, C.next - 0.7, V ? 540 : 960, V ? 1610 : 1000, 0);
      [C.teach, C.listen, C.trust].forEach((a, i) => { const el = S.q('.ws' + (i + 1)), on = t > a - 0.05; el.style.background = on ? INK : '#fff'; el.style.color = on ? '#fff' : INK; });
      popAt(S, '.cq', C.help + 0.1, C.next - 0.7, V ? 540 : 960, V ? 300 : 110, -2);
    },
  });

  R.mount();
})();
