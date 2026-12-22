/* EP.10 Situational Leadership, 90-second remake (CodeClip.4 fork). Six scenes, narration word for word from batch-B-EP9-10-11-12.md.
   One restaurant world (r90.js): the owner teaches the new hire, then "teaches" the head chef who already knows the job; the framework name and the two dials
   (guidance, support) are written in the owner's notebook; the new hire is shown the steps on a machine and then tries with the owner watching; a wrong ticket in the
   lunch rush is corrected by reason, demonstration and encouragement (no magic fix); the capable-but-unsure hire is asked "what would you do?" and decides inside a
   taped frame, the ready head chef only gets a goal card and a taped boundary; the same head chef is stuck on the NEW stock tablet, so the owner helps with the first
   step only; finally the owner no longer stands over hands but walks between people asking where the work is, and the team points at the empty wall (seam to EP11).
   No numbers, no menu names. Cues are spoken words from the recorded voice. */
(() => {
  const R = window.R90, CF = window.CF, K = CF.K, { seg, lerp, eio } = K, INK = '#1D2430', F = R.FLOOR, kf = R.kf, op = R.op;
  const DESK = R.DESK, TOP = F - 184;                 // order desk surface / prep table surface
  const OWN = R.CAST.owner, NEW = R.CAST.trainee, CHEF = R.CAST.chef;   // central codes (Character-Reference-v1)
  const sw = (a) => ' stroke="' + INK + '" stroke-width="' + a + '"';
  const clamp = K.clamp01;

  // ---------------------------------------------------------------- props (origin at the natural hold point)
  const tub = (c) => '<rect x="-30" y="-50" width="60" height="50" rx="8" fill="' + c + '"' + sw(5) + '/><rect x="-36" y="-62" width="72" height="14" rx="5" fill="#fff"' + sw(4) + '/>';
  const mach = '<rect x="-80" y="-26" width="160" height="26" rx="8" fill="#59606E"' + sw(5) + '/><rect x="-60" y="-132" width="120" height="110" rx="14" fill="#8D97A5"' + sw(5) + '/><ellipse cx="0" cy="-134" rx="50" ry="11" fill="#2F343E"/>' +
    '<g class="mach-lid"><path d="M-52 -134 Q0 -190 52 -134 Z" fill="#C9D1DB"' + sw(5) + ' stroke-linejoin="round"/><circle cy="-170" r="7" fill="' + INK + '"/></g>' +
    '<circle class="mach-led" cx="0" cy="-66" r="15" fill="#B9AFA2"' + sw(5) + '/><circle cx="-34" cy="-66" r="8" fill="#E5402F"/>';
  const nb = '<rect x="-150" y="-104" width="300" height="208" rx="14" fill="#FFF4E3"' + sw(6) + '/><path d="M0 -104 V104" stroke="' + INK + '" stroke-width="4"/>' +
    '<text x="-76" y="-60" text-anchor="middle" font-size="25" font-weight="700" fill="' + INK + '">Situational</text><text x="-76" y="-32" text-anchor="middle" font-size="25" font-weight="700" fill="#E5402F">Leadership</text>' +
    [0, 1].map((r) => '<text x="14" y="' + (-44 + r * 78) + '" font-size="24" font-weight="700" fill="' + INK + '">' + (r ? 'สนับสนุน' : 'ชี้แนะ') + '</text>' +
      [0, 1, 2, 3].map((k) => '<rect class="nb-' + 'ab'[r] + k + '" x="' + (14 + k * 34) + '" y="' + (-30 + r * 78) + '" width="28" height="30" rx="6" fill="#fff"' + sw(4) + '/>').join('')).join('') +
    '<rect x="-132" y="-8" width="112" height="20" rx="6" fill="#E9DFD0"/><rect x="-132" y="26" width="86" height="20" rx="6" fill="#E9DFD0"/><rect x="-132" y="60" width="100" height="20" rx="6" fill="#E9DFD0"/>';
  const tablet = '<rect x="-3" y="60" width="6" height="200" fill="#59606E"/><ellipse cx="0" cy="262" rx="60" ry="12" fill="#59606E"' + sw(4) + '/><rect x="-92" y="-64" width="184" height="128" rx="16" fill="' + INK + '"/><rect x="-80" y="-52" width="160" height="104" rx="8" fill="#F7F2E7"/>' +
    '<rect x="-80" y="-52" width="160" height="22" fill="#FFC21A"/><rect class="tab-b0" x="-68" y="-22" width="136" height="24" rx="8" fill="#BFD6F2"' + sw(3) + '/><rect class="tab-b1" x="-68" y="8" width="136" height="24" rx="8" fill="#BFD6F2"' + sw(3) + '/>' +
    '<g class="tab-ok" opacity="0"><circle cy="6" r="34" fill="#2B7A4B"' + sw(4) + '/><path d="M-16 6 l12 14 l24 -28" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>';
  const tapeFrame = (w, h) => '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="6" fill="rgba(255,194,26,.18)" stroke="#FFC21A" stroke-width="10" stroke-dasharray="26 14"/>';
  const cart = '<rect x="-110" y="-190" width="220" height="12" rx="5" fill="#C9D1DB"' + sw(4) + '/><rect x="-100" y="-96" width="200" height="10" rx="5" fill="#C9D1DB"' + sw(4) + '/><path d="M-100 -190 V0 M100 -190 V0" stroke="#59606E" stroke-width="8"/><circle cx="-90" cy="-6" r="10" fill="' + INK + '"/><circle cx="90" cy="-6" r="10" fill="' + INK + '"/>';
  const T = (cls, title, o) => R.ticket(cls, Object.assign({ w: 96, h: 120 }, o || {}, title ? { title } : {}));

  // =========================================================================================== 1 hook: the owner "teaches" someone who already knows
  const itemX = { s: [560, 560, 560], g: [480, 440, 410] }, itemCol = ['#E5402F', '#E8A317', '#2B7A4B'];
  R.scene('hook', {
    people: { nw: NEW, ch: CHEF, ow: OWN },
    order: ['p:nw', 'p:ch', 'p:ow', 'r:tk0', 'r:t0', 'r:t1', 'r:t2', 'r:ok', 'r:ex', 'r:q'],
    props: { tk0: T('tk0-i', '', { w: 88, h: 110 }), t0: tub(itemCol[0]), t1: tub(itemCol[1]), t2: tub(itemCol[2]), ok: R.mark('ok-i', '✓', 100, '#2B7A4B'), ex: R.mark('ex-i', '!', 120), q: R.mark('q-i', '?', 120) },
    cues: (T) => ({ done: T('เสร็จ'), go: T('เจ้าของก็ไป'), chef: T('หัวหน้าครัว'), bro: T('พี่ครับ'), long: T('มานาน'), help: T('ตั้งใจช่วย'), why: T('ทำไม'), block: T('ขวาง') }),
    cam: (C, V) => V
      ? [[0, 345, 640, 1.6], [C.chef - 0.05, 345, 640, 1.6], [C.chef - 0.049, 470, 640, 1.9], [C.why - 0.3, 470, 640, 1.9], [C.why - 0.299, 350, 640, 1.62], [C.block + 3, 350, 640, 1.62]]   // round 3: cuts instead of pans, so nobody is half out of the frame
      : [[0, 240, 590, 1.55], [C.go - 0.2, 240, 590, 1.55], [C.go + 1.4, 400, 590, 1.55], [C.bro - 0.5, 470, 580, 1.8], [C.help - 0.2, 470, 580, 1.8], [C.why - 0.3, 360, 590, 1.4]],
    frame(t, S, C) {
      const { nw, ch, ow } = S.p;
      // --- new hire (left): proud of the ticket he has just been taught to write, nods
      nw.move(t, [[0, 100]], F, 1);
      nw.hands(t, { l: [[0.2, 150, TOP - 40], [C.chef + 3, 150, TOP - 40]], r: null });
      // round 3: the ticket is held a little lower (was hand - 100) so it does not cover his cheek
      S.put('tk0', nw.hw[0][0] + 8, nw.hw[0][1] - 60, 1, 5); op(S.e.tk0, 1);
      S.put('ok', 120, 405, 0.9, 0, C.done + 0.1);
      const nod = Math.sin(t * 3.2) * (t < C.done ? 5 : 2);
      nw.lookAt(t < C.done ? 220 : 330, 560); nw.face('grin', 0, nod);
      // --- owner: finishes teaching, turns, walks to the head chef, reaches in to "teach" him
      const arrive = C.go + 1.2, ox = [[0, 255], [C.go, 255], [arrive, 330], [C.why + 4, 330]];
      ow.move(t, ox, F, [[0, -1], [C.go + 0.1, 1]]);
      const reachIn = seg(t, arrive - 0.2, arrive + 0.4);
      ow.hands(t, { l: t > C.help - 0.2 ? [[C.help - 0.2, 330, 560], [C.why - 0.2, 380, 540], [C.why + 4, 380, 540]] : null,
        r: [[0.2, 205, TOP - 50], [C.done - 0.3, 215, TOP - 75], [C.done + 0.1, 190, TOP - 20], [C.go, 190, TOP - 20], [arrive, 440, TOP - 40], [C.bro, 468, TOP - 40], [C.help - 0.4, 468, TOP - 40], [C.why - 0.2, 360, 360], [C.why + 4, 360, 360]] });
      const ownerLook = t < C.go ? [150, 560] : t < C.bro ? [470, TOP - 20] : [610, 480];
      ow.lookAt(ownerLook[0], ownerLook[1]);
      ow.face(t < C.go ? 'smile' : (t < C.why ? (t > C.help - 0.2 ? 'worry' : 'smile') : 'worry'), t > C.help - 0.2 ? 1 : 0, t > C.why ? -4 : 0);
      // --- head chef: sorts tubs fluently with one hand; stops at "พี่ครับ", palm up
      ch.move(t, [[0, 590]], F, -1);
      const k0 = [0.5, 1.9, 3.3], key = [];
      k0.forEach((a, k) => { const sx = itemX.s[k], sy = TOP - 26 - (2 - k) * 36, gx = itemX.g[k], gy = TOP - 26; key.push([a - 0.35, sx, sy - 14], [a, sx, sy - 14], [a + 0.4, sx, gy - 14], [a + 0.9, gx, gy - 14]); });
      const stopT = C.bro - 0.3, palm = seg(t, stopT, stopT + 0.3);
      ch.hands(t, { l: null, r: t < stopT ? key : [[stopT, 480, TOP - 40], [stopT + 0.35, 430, 430], [C.why + 4, 430, 430]] });
      for (let k = 0; k < 3; k++) {
        const a = k0[k], u = eio(clamp((t - a) / 0.9)), sx = itemX.s[k], sy = TOP - 26 - (2 - k) * 36, gx = itemX.g[k], gy = TOP - 26;
        S.put('t' + k, lerp(sx, gx, eio(clamp((u - 0.3) / 0.7))), lerp(sy, gy, eio(clamp(u * 2.5))), 1, 0); op(S.e['t' + k], 1);
      }
      ch.lookAt(t < stopT ? 470 : 330, t < stopT ? TOP - 20 : 460);
      ch.face(t < stopT ? 'smile' : 'flat', t < stopT ? 0 : -2, t < stopT ? 0 : 3);
      S.put('ex', 735, 470, 1, 0, C.bro + 0.2);
      S.put('q', 340, 395, 1, 0, C.why + 0.1);
    },
  });

  // =========================================================================================== 2 name: guidance and support, steps shown, then "you try, I watch"
  R.scene('name', {
    people: { ow: OWN, nw: NEW },
    order: ['r:mach', 'p:ow', 'p:nw', 'r:veg', 'r:veg2', 'r:nb', 'r:q', 'r:ok'],
    props: { mach: mach, veg: '<circle r="14" fill="#2B7A4B"' + sw(4) + '/><circle cx="-4" cy="-4" r="4" fill="#7DD29B"/>', veg2: '<circle r="14" fill="#E8A317"' + sw(4) + '/><circle cx="-4" cy="-4" r="4" fill="#F6D27A"/>', nb: nb, q: R.mark('q-i', '?', 110), ok: R.mark('ok-i', '✓', 100, '#2B7A4B') },
    cues: (T) => ({ name: T('ภาวะผู้นำ'), adj: T('ปรับ'), guide: T('ชี้แนะ'), sup: T('สนับสนุน'), nw: T('คนใหม่'), cant: T('ทำไม่เป็น'), steps: T('ขั้นตอนชัด'), watch: T('มีคนดู'), tryit: T('ลองทำ') }),
    cam: (C, V) => V
      ? [[0, 230, 600, 2.0], [C.nw + 0.2, 230, 600, 2.0], [C.nw + 0.201, 520, 600, 2.0], [C.tryit + 2, 520, 600, 2.0]]   // round 3: closer, the notebook held at his side stays whole
      : [[0, 330, 590, 1.45], [C.nw - 0.3, 480, 590, 1.7], [C.steps - 1.2, 510, 590, 1.85], [C.tryit + 2, 510, 590, 1.85]],
    frame(t, S, C) {
      const { nw, ow } = S.p, MX = 520, OX = 360, NX = 680, NBX = OX - 200;
      S.put('mach', MX, TOP, 1, 0); op(S.e.mach, 1);
      // owner holds the notebook beside him at the name; the two dials fill with "ชี้แนะ" and "สนับสนุน"; then he puts it away and demonstrates three steps
      ow.move(t, [[0, OX]], F, 1);
      const s1 = C.steps - 1.0, s2 = C.steps - 0.1, s3 = C.steps + 0.8;       // lid up, ingredient in, press
      const showNb = seg(t, C.name - 0.2, C.name + 0.3) * (1 - seg(t, C.nw - 0.2, C.nw + 0.2));
      const demoR = [[s1 - 0.6, 440, TOP - 60], [s1, 505, 475], [s1 + 0.5, 508, 470], [s2 - 0.5, 450, 560], [s2, 508, 480], [s2 + 0.5, 470, 530], [s3 - 0.4, 480, 540], [s3, 520, 568], [s3 + 0.5, 470, 560], [s3 + 1.0, 440, TOP - 60]];
      ow.hands(t, { l: t < C.nw ? [[C.name - 0.4, NBX + 110, 690], [C.nw - 0.5, NBX + 110, 690]] : (t > C.watch - 0.3 ? [[C.watch - 0.3, 445, 470], [C.watch + 4, 445, 470]] : null), r: t < C.nw - 0.5 ? [[C.name - 0.4, OX + 40, 690], [C.nw - 0.5, OX + 40, 690]] : (t < C.nw + 0.5 ? null : demoR) });
      S.put('nb', NBX, 650, 1.0, 0); op(S.e.nb, showNb);      // round 3: held at his side, below the chin (was in front of the face)
      [0, 1].forEach((r) => [0, 1, 2, 3].forEach((k) => { const el = S.q('.nb-' + 'ab'[r] + k); if (el) el.setAttribute('fill', t > (r ? C.sup : C.guide) + k * 0.12 ? (r ? '#245FA6' : '#E5402F') : '#fff'); }));
      // machine: lid and light (owner's demonstration, then the new hire's try)
      const tr = C.watch + 0.1, n1 = tr + 0.4, n2 = tr + 1.1, n3 = tr + 1.8;
      const lidOpen = Math.max(seg(t, s1, s1 + 0.4) * (1 - seg(t, s3 - 0.5, s3 - 0.15)), seg(t, n1, n1 + 0.4) * (1 - seg(t, n3 - 0.4, n3 - 0.1)));
      S.q('.mach-lid').setAttribute('transform', 'rotate(' + (lidOpen * 75).toFixed(1) + ' 52 -134)');
      const ledOn = (t > s3 + 0.05 && t < s3 + 1.5) || t > n3 + 0.05;
      S.q('.mach-led').setAttribute('fill', ledOn ? '#2B7A4B' : '#B9AFA2');
      // ingredient: from the owner's hand into the bowl at step 2; the new hire's own ingredient later
      const vu = seg(t, s2 - 0.45, s2 + 0.05);
      if (t > s2 - 0.5 && t < s2 + 0.35) { S.put('veg', lerp(ow.hw[1][0] + 8, MX, vu), lerp(ow.hw[1][1] + 6, TOP - 140, vu), 1, 0); op(S.e.veg, t < s2 + 0.2 ? 1 : 1 - seg(t, s2 + 0.2, s2 + 0.35)); }
      const vu2 = seg(t, n2 - 0.4, n2 + 0.05);
      if (t > n2 - 0.5 && t < n2 + 0.35) { S.put('veg2', lerp(nw.hw[1][0] - 8, MX, vu2), lerp(nw.hw[1][1] + 6, TOP - 140, vu2), 1, 0); op(S.e.veg2, t < n2 + 0.2 ? 1 : 1 - seg(t, n2 + 0.2, n2 + 0.35)); }
      // new hire: puzzled in front of the machine, then watches the steps, then repeats them while the owner watches
      nw.move(t, [[0, NX]], F, -1);
      const stuck = t < C.steps - 1.3;
      nw.hands(t, { l: null, r: stuck ? [[0.2, 640, 560], [C.nw - 0.3, 640, 560], [C.nw + 0.3, 590, 470], [C.nw + 1.2, 640, 470], [C.steps - 1.3, 650, 540]] : (t >= tr - 0.4 ? [[tr - 0.4, 580, TOP - 60], [n1, 575, 478], [n1 + 0.5, 575, 474], [n2 - 0.5, 580, 560], [n2, 575, 482], [n2 + 0.5, 560, 540], [n3 - 0.4, 560, 545], [n3, 528, 568], [n3 + 0.5, 570, 560]] : null) });
      const lookT = stuck ? [MX, TOP - 120] : (t < tr ? [ow.hw[1][0], ow.hw[1][1]] : [MX, TOP - 100]);
      nw.lookAt(lookT[0], lookT[1]); nw.face(stuck ? 'worry' : 'smile', stuck ? 1 : 0, stuck ? 5 : 0);
      ow.lookAt(t < C.nw ? NBX + 40 : (t < C.steps - 1.4 ? 690 : (t < tr ? MX : 680)), t < C.nw ? 680 : (t < tr ? TOP - 80 : 520)); ow.face('smile', 0, 0);
      S.put('q', 690, 395, 1, 0, C.nw + 0.7); if (t > C.steps - 1.2) op(S.e.q, 0);
      S.put('ok', 520, 400, 0.9, 0, n3 + 0.4);
    },
  });

  const deskFront = '<g transform="translate(1630 ' + F + ')"><rect x="-230" y="-150" width="460" height="150" fill="#B98B5E"' + sw(6) + '/><rect x="-250" y="-176" width="500" height="30" fill="#D9AC7A"' + sw(6) + '/><path d="M-150 -130 V-10 M0 -130 V-10 M150 -130 V-10" stroke="' + INK + '" stroke-width="3" opacity=".22"/></g>';
  const G1 = R.CAST.customer_a, G2 = R.CAST.customer_b, G3 = R.CAST.customer_c;   // three different customers (central codes), none of them dressed like the cast
  const padX = 1690, padY = DESK - 128;

  // =========================================================================================== 3 retry: wrong ticket in the rush → reason, demonstration, encouragement
  R.scene('retry', {
    people: { g3: G3, g2: G2, g1: G1, ow: OWN, nw: NEW },
    order: ['r:tkA', 'r:tkB', 'r:tkC', 'p:g3', 'p:g2', 'p:g1', 'p:ow', 'p:nw', 'h:' + deskFront, 'r:ring', 'r:xx', 'r:ok', 'r:pen', 'r:heart'],
    props: { tkA: T('tkA-i', '', { w: 96, h: 120 }), tkB: T('tkB-i', '', { w: 96, h: 120 }), tkC: T('tkC-i', '', { w: 96, h: 120 }), ring: '<ellipse rx="46" ry="12" fill="none" stroke="#E5402F" stroke-width="7"/>', xx: R.mark('xx-i', '✕', 80), ok: R.mark('ok-i', '✓', 100, '#2B7A4B'), pen: R.pen('pen-i'), heart: R.heart('heart-i', 1) },
    cues: (T) => ({ wrong: T('ผิด'), lost: T('เสียความมั่นใจ'), norep: T('อย่าสั่งซ้ำ'), loud: T('ดังขึ้น'), reason: T('ให้เหตุผล'), demo: T('สาธิต'), enc: T('ให้กำลังใจ'), better: T('ทำได้ดีขึ้น'), advice: T('คำแนะนำ'), supp: T('แรงสนับสนุน') }),
    cam: (C, V) => V
      ? [[0, 1900, 640, 1.25], [C.lost - 0.05, 1900, 640, 1.25], [C.lost - 0.049, 1668, 620, 2.2], [C.advice + 4, 1668, 620, 2.2]]   // round 3: the rush, then a cut close on the ticket, the owner and the new hire
      : [[0, 1665, 590, 1.7], [C.advice + 4, 1665, 590, 1.7]],
    frame(t, S, C, V) {
      const { nw, ow, g1, g2, g3 } = S.p, gx = V ? 100 : 0;   // round 3 (9:16): the guests stand a little further right, out of the close shot on the desk
      // guests wait in a line looking at the desk; one folds arms, one checks the time; the first smiles when the right ticket is done
      g1.move(t, [[0, 1930 + gx]], F, -1); g1.hands(t, { l: null, r: null }); g1.lookAt(padX, DESK - 80); g1.face(t > C.better + 1.9 ? 'smile' : 'flat', 0, 0);
      g2.move(t, [[0, 2030 + gx]], F, -1); g2.hands(t, { l: [[0.2, 1990 + gx, 540], [C.advice + 4, 1990 + gx, 540]], r: [[0.2, 2060 + gx, 560], [C.advice + 4, 2060 + gx, 560]] }); g2.lookAt(padX, DESK - 80); g2.face('flat', 0, 0);
      g3.move(t, [[0, 2130 + gx]], F, -1); const chk = Math.max(0, Math.sin(t * 0.9)); g3.hands(t, { l: null, r: [[0.2, 2100 + gx, 480], [C.advice + 4, 2100 + gx, 480]] }); g3.lookAt(2100 + gx, 480 + 20); g3.face('flat', 1, 2);
      // new hire: writes fast and cheerfully, the ticket is wrong, confidence drops, watches, then writes again carefully
      const w1 = t < C.wrong + 0.3, w2 = t > C.better - 0.3 && t < C.better + 2.0, jig = Math.sin(t * 15) * 6;
      nw.move(t, [[0, 1790]], F, -1);
      nw.hands(t, { l: [[0.2, 1835, DESK - 40], [C.advice + 4, 1835, DESK - 40]], r: w1 ? [[0.2, padX + 4, padY + 70], [C.wrong, padX + jig, padY + 70 + Math.abs(jig)], [C.wrong + 0.3, padX + 4, padY + 70]] : (w2 ? [[C.better - 0.3, padX + 4, padY + 56], [C.better + 0.5, padX + 14, padY + 76], [C.better + 1.0, padX + 4, padY + 94], [C.better + 1.6, padX + 12, padY + 88]] : null) });
      nw.lookAt(padX, padY + 60);
      const sad = t > C.wrong + 0.3 && t < C.enc, happy = t >= C.enc;
      nw.face(sad ? 'worry' : (happy ? 'smile' : 'grin'), sad ? 2 : 0, sad ? 8 : (happy ? -2 : 0));
      // owner: calm, points to the wrong line, explains, demonstrates on a new ticket, hand on the shoulder, nods
      ow.move(t, [[0, 1570]], F, 1);
      const pointA = [[C.norep - 0.1, 1640, padY + 30], [C.reason + 0.2, padX - 28, padY + 58], [C.demo - 0.4, padX - 28, padY + 58]];
      const demoK = [[C.demo - 0.3, padX - 30, padY + 100], [C.demo + 0.4, padX - 12, padY + 70], [C.demo + 0.9, padX + 2, padY + 84], [C.demo + 1.4, padX - 6, padY + 100], [C.enc - 0.6, padX - 24, padY + 110]];
      const rA = t < C.demo - 0.4 ? pointA : (t < C.enc - 0.5 ? demoK : [[C.better + 2.0, padX - 40, padY + 112], [C.advice + 4, padX - 40, padY + 112]]);
      ow.hands(t, { l: null, r: t > C.norep - 0.4 ? rA : null });
      S.put('pen', ow.hw[1][0] + 4, ow.hw[1][1] + 6, 0.8, 22); op(S.e.pen, t > C.norep - 0.2 ? 1 : 0);
      ow.lookAt(t < C.wrong ? 1700 : padX, t < C.wrong ? 540 : padY + 60);
      ow.face(t < C.wrong ? 'flat' : 'smile', 0, 0);
      // tickets: wrong one (with ring), the owner's demonstration, the new hire's second try (right, ✓)
      const showA = t < C.demo - 0.2, showB = t >= C.demo - 0.2 && t < C.better - 0.4, showC = t >= C.better - 0.4;
      S.put('tkA', padX, padY, 1, 0); op(S.e.tkA, showA ? 1 : 0); S.put('tkB', padX, padY, 1, 0); op(S.e.tkB, showB ? 1 : 0); S.put('tkC', padX, padY, 1, 0); op(S.e.tkC, showC ? 1 : 0);
      S.put('xx', padX + 8, padY - 38, 0.9, 0, C.wrong + 0.1); if (t > C.reason) op(S.e.xx, 0);
      S.put('ring', padX - 8, padY + 60, 1, 0, C.reason - 0.2); if (t > C.demo - 0.3) op(S.e.ring, 0);
      S.put('ok', padX + 8, padY - 36, 0.9, 0, C.better + 1.7);
      S.put('heart', 1690, 395, 1, 0, C.enc + 0.1); if (t > C.better + 0.8) op(S.e.heart, 0);
    },
  });

  // =========================================================================================== 4 ask: "what would you do?" then decide inside a frame; the ready head chef gets only goal and boundary
  const tkSlots = [1664, 1716, 1768], RX = 1716, RY = DESK - 140;
  R.scene('ask', {
    people: { nw: NEW, ow: OWN, ch: CHEF },
    order: ['p:nw', 'h:' + deskFront, 'r:frame', 'r:rail', 'r:k0', 'r:k1', 'r:k2', 'p:ow', 'r:cart', 'p:ch', 'r:floor', 'r:tubA', 'r:tubB', 'r:tubC', 'r:card', 'r:q'],
    props: { frame: '<g transform="scale(1 .3)">' + tapeFrame(250, 150).replace('stroke-width="10"', 'stroke-width="16"').replace('rgba(255,194,26,.18)', 'rgba(255,194,26,.35)') + '</g>',
      rail: '<rect x="-120" y="-8" width="240" height="12" rx="5" fill="#59606E"' + sw(3) + '/><rect x="-116" y="-8" width="10" height="136" fill="#59606E"/><rect x="106" y="-8" width="10" height="136" fill="#59606E"/>',
      k0: T('k0-i', '', { w: 50, h: 70 }), k1: T('k1-i', '', { w: 50, h: 70 }), k2: T('k2-i', '', { w: 50, h: 70 }), cart: cart, floor: '<g transform="scale(1 .2)">' + tapeFrame(420, 260).replace('stroke-width="10"', 'stroke-width="16"') + '</g>',
      card: T('card-i', 'เป้าหมาย', { w: 108, h: 76, fs: 22, ty: 44 }), tubA: tub('#E5402F'), tubB: tub('#E8A317'), tubC: tub('#2B7A4B'), q: R.mark('q-i', '?', 110) },
    cues: (T) => ({ able: T('คนที่ทำได้'), nerve: T('ไม่กล้า'), ask: T('ลองถามว่า'), what: T('ถ้าเป็นเรา'), how: T('จะทำยังไง'), decide: T('ตัดสินใจ'), frame: T('ในกรอบ'), ready: T('คนที่พร้อม'), goal: T('เป้าหมาย'), bound: T('ขอบเขต'), own: T('เลือกวิธี') }),
    cam: (C, V) => V
      ? [[0, 1720, 640, 1.8], [C.ready - 0.4, 1720, 640, 1.8], [C.ready + 1.0, 1130, 640, 1.55], [C.own + 3, 1135, 640, 1.55]]
      : ((t) => {   // round 4 (16:9 only): same start, end and times as before; smootherstep ease (no jolt at the start or the stop, ~60% of the cubic's peak speed) and a short zoom-out mid-pan, so the chef enters whole
        const a = C.ready - 0.4, b = C.ready + 1.0;
        if (t <= a) return [1690, 590, 1.8];
        if (t >= b) return R.kf(t, [[b, 1130, 590, 1.55], [C.own + 3, 1135, 590, 1.55]]);
        const u = (t - a) / (b - a), e = u * u * u * (u * (6 * u - 15) + 10), w = 4 * u * (1 - u);
        return [1690 - 560 * e, 590, 1.8 - 0.25 * e - 0.18 * w * w];
      }),
    frame(t, S, C, V) {
      const { nw, ow, ch } = S.p;
      S.put('rail', RX, RY, 1, 0); op(S.e.rail, 1); S.put('frame', RX, DESK - 4, 1, 0, C.frame - 0.1); if (t > C.ready - 0.2) op(S.e.frame, 0);
      // new hire: can do the job but hesitates; thinks in the silence; then re-orders the tickets on the rail his way
      nw.move(t, [[0, 1850]], F, -1); nw.show(1 - (V ? seg(t, C.ready - 0.35, C.ready - 0.05) : seg(t, C.ready + 0.9, C.ready + 1.2)));   // left behind after the pan to the kitchen: no half person at the edge
      const hes = t < C.decide - 0.4;
      // ticket k slides along the rail to a new slot, one after another
      [0, 1, 2].forEach((k) => { const u = eio(clamp((t - (C.decide - 0.1 + k * 0.5)) / 0.6)), tx = lerp(tkSlots[k], tkSlots[(k + 1) % 3], u); S.put('k' + k, tx, RY + 6, 1, (k - 1) * 2, 0); op(S.e['k' + k], 1); });
      nw.hands(t, { l: hes ? [[0.2, 1890, DESK - 60], [C.decide + 4, 1890, DESK - 60]] : [[C.decide + 4, 1890, DESK - 60]], r: hes ? [[0.2, 1840, 560], [C.ask, 1820, 520], [C.decide - 0.4, 1830, 540]] : [[C.decide - 0.4, 1780, RY + 66], [C.decide + 0.4, 1730, RY + 66], [C.decide + 1.0, 1680, RY + 66], [C.decide + 1.6, 1750, RY + 66], [C.decide + 2.2, 1700, RY + 66], [C.own - 0.6, 1700, RY + 66]] });
      nw.lookAt(t < C.ask ? RX : (t < C.how + 0.6 ? 1620 : (t < C.decide - 0.3 ? 1830 : RX)), t < C.ask ? RY + 40 : (t < C.how + 0.6 ? 500 : (t < C.decide - 0.3 ? 330 : RY + 60)));
      nw.face(hes ? 'worry' : 'smile', hes ? 1 : 0, hes ? 5 : 0);
      // owner at the desk: asks with an open palm, listens with a hand on the chin; then walks to the kitchen side
      const leave = C.ready - 0.2, arriveB = leave + 1.4, ox = [[0, 1550], [leave, 1550], [arriveB, 1290], [C.goal + 1.2, 1290], [C.goal + 2.2, 1335], [C.own + 4, 1335]];
      ow.move(t, ox, F, [[0, 1], [leave + 0.1, -1]]);
      const handoff = [[C.goal - 0.4, 1262, 590], [C.goal + 0.1, 1220, 580], [C.goal + 1.2, 1222, 580], [C.goal + 1.6, 1330, 640]];
      ow.hands(t, { l: t < C.ask - 0.2 ? null : (t < leave ? [[C.ask - 0.1, 1610, 520], [C.how, 1610, 520], [C.decide - 0.2, 1590, 580], [C.decide + 0.5, 1590, 470], [leave - 0.2, 1590, 470]] : null),
        r: t < leave ? null : (t < C.goal + 1.9 ? handoff : null) }, [-1, 1]);
      ow.lookAt(t < leave ? RX : (t < C.goal + 1.9 ? 1170 : 1050), t < leave ? RY + 40 : 560);
      ow.face(t < C.decide ? 'flat' : 'smile', 0, 0);
      S.put('q', 1550, 395, 1, 0, C.what + 0.2); if (t > C.how + 0.3) op(S.e.q, 0);
      // kitchen side: the ready head chef receives only the goal and the boundary, then arranges the cart his own way
      ch.show(V ? seg(t, C.ready - 0.3, C.ready) : seg(t, C.ready - 0.04, C.ready + 0.21));   // round 4 (16:9): fades in only once his whole head is inside the wider pan
      const turn = C.goal + 1.5, mine = C.goal + 1.7;
      ch.move(t, [[0, 1140]], F, [[0, 1], [turn, -1]]);
      ch.hands(t, { l: null, r: t < turn ? [[C.goal - 0.4, 1185, 590], [C.goal + 0.2, 1222, 580], [C.goal + 1.3, 1190, 600]] : [[mine - 0.3, 1040, 580], [mine + 0.4, 1010, 600], [mine + 1.0, 1070, 590], [mine + 1.6, 1110, 600], [mine + 2.2, 1050, 590], [C.own + 4, 1060, 600]] });
      ch.lookAt(t < turn ? 1240 : 1050, t < turn ? 580 : 600); ch.face('smile', 0, 0);
      S.put('cart', 1010, F, 1, 0); op(S.e.cart, seg(t, C.ready - 0.3, C.ready));
      S.put('floor', 1060, F + 12, 1, 0, C.bound - 0.1);
      // card moves from the owner's hand to the chef, then lies on the cart
      const cu = seg(t, C.goal + 0.1, C.goal + 0.8);
      if (t > C.goal - 0.4 && t < turn) { S.put('card', lerp(ow.hw[1][0], ch.hw[1][0], cu), lerp(ow.hw[1][1], ch.hw[1][1], cu) - 44, 0.9, -4); op(S.e.card, 1); }
      else if (t >= turn) { S.put('card', 1100, F - 200 - 24, 0.8, -3); op(S.e.card, 1); }
      ['tubA', 'tubB', 'tubC'].forEach((k, i) => { const a = mine + i * 0.5, u = eio(clamp((t - a) / 0.6)); S.put(k, lerp([1130, 1040, 960][i], [960, 1090, 1040][i], u) , F - 192 - Math.sin(Math.PI * u) * 50, 0.9, 0); op(S.e[k], t > turn - 0.2 ? 1 : 0); });
    },
  });

  // =========================================================================================== 5 stock: the same head chef is stuck on the NEW stock tablet → help with the first step only
  const TX = 330, itemX5 = { s: [545, 545, 545], g: [630, 656, 680] };
  const tabH = '<rect x="-92" y="-64" width="184" height="128" rx="16" fill="' + INK + '"/><rect x="-80" y="-52" width="160" height="104" rx="8" fill="#F7F2E7"/><rect x="-80" y="-52" width="160" height="22" fill="#FFC21A"/><rect class="tab-b0" x="-68" y="-22" width="136" height="24" rx="8" fill="#9BD6AE"' + sw(3) + '/><rect class="tab-b1" x="-68" y="8" width="136" height="24" rx="8" fill="#9BD6AE"' + sw(3) + '/>';
  R.scene('stock', {
    people: { ch: CHEF, ow: OWN },
    order: ['r:tab', 'p:ch', 'p:ow', 'r:t0', 'r:t1', 'r:t2', 'r:q'],
    props: { tab: tablet, t0: tub(itemCol[0]), t1: tub(itemCol[1]), t2: tub(itemCol[2]), q: R.mark('q-i', '?', 110) },
    cues: (T) => ({ chef: T('หัวหน้าครัว'), news: T('สต็อกใหม่'), cant: T('ไม่เป็น'), teach: T('กลับมาสอน'), pick: T('เราเลือกวิธี'), ready: T('ความพร้อม'), work: T('งานที่กำลังทำ'), pos: T('ตำแหน่ง'), ten: T('อายุงาน') }),
    cam: (C, V) => V
      ? [[0, 380, 640, 1.6], [C.news - 0.2, 365, 640, 1.6], [C.work + 2, 365, 640, 1.6]]
      : [[0, 400, 590, 1.55], [C.news - 0.2, 340, 590, 1.6], [C.work + 2, 340, 590, 1.6]],
    frame(t, S, C) {
      const { ch, ow } = S.p;
      S.put('tab', TX, F - 262, 1, 0); op(S.e.tab, 1);
      // head chef: sorts the tubs quickly (he is good at this), walks to the new stock tablet, is stuck, then taps the next steps himself
      const walkT = C.news - 0.4;
      ch.move(t, [[0, 600], [walkT, 600], [walkT + 0.7, 480]], F, -1);
      const k0 = [0.3, 1.2, 2.1], key = [];
      k0.forEach((a, k) => { const sx = itemX5.s[k], sy = TOP - 26 - (2 - k) * 36, gx = itemX5.g[k], gy = TOP - 26; key.push([a - 0.3, sx, sy - 14], [a, sx, sy - 14], [a + 0.36, sx, gy - 14], [a + 0.8, gx, gy - 14]); });
      const stuck0 = C.news + 0.5, tapA = C.teach + 1.6, tapB = C.teach + 2.4, tapC = C.work + 0.6;
      ch.hands(t, { l: t > stuck0 && t < C.teach - 0.2 ? [[stuck0, 505, 470], [C.teach - 0.4, 505, 470]] : null,
        r: t < walkT ? key : (t < C.teach - 0.2 ? [[walkT + 0.7, 400, 600], [C.teach - 0.3, 405, 590]] : [[C.teach + 1.0, 420, 580], [tapA, 372, 578], [tapA + 0.35, 395, 584], [tapB, 372, 560], [tapB + 0.35, 395, 568], [tapC - 0.3, 410, 585], [tapC, 368, 552], [tapC + 0.35, 395, 562], [C.ten + 1.5, 420, 585]]) });
      // round 3: each tub drops to the table first, then slides across, so it passes below the chef's chin (was an arc over his face)
      for (let k = 0; k < 3; k++) {
        const a = k0[k], u = eio(clamp((t - a) / 0.8)), sx = itemX5.s[k], sy = TOP - 26 - (2 - k) * 36, gx = itemX5.g[k], gy = TOP - 26;
        S.put('t' + k, lerp(sx, gx, eio(clamp((u - 0.3) / 0.7))), lerp(sy, gy, eio(clamp(u * 2.5))), 1, 0); op(S.e['t' + k], 1);
      }
      const stuck = t > stuck0 - 0.3 && t < tapA - 0.5;
      ch.lookAt(t < walkT ? 500 : TX + 20, t < walkT ? TOP - 10 : 560); ch.face(stuck ? 'worry' : (t < walkT ? 'smile' : 'smile'), stuck ? 2 : 0, stuck ? 5 : 0);
      S.put('q', 470, 395, 1, 0, C.cant + 0.2); if (t > C.teach - 0.3) op(S.e.q, 0);
      // owner: watches from a distance with hands down, steps in, taps ONLY the first button, steps back
      const stepIn = C.teach - 0.6, back = C.teach + 1.0;
      ow.move(t, [[0, 150], [stepIn, 150], [stepIn + 0.7, 185], [back, 185], [back + 0.8, 150]], F, 1);
      ow.hands(t, { l: null, r: [[C.teach + 0.1, 205, 575], [C.teach + 0.5, 262, 552], [C.teach + 0.75, 276, 552], [back - 0.1, 220, 575]] });
      const b0 = t > C.teach + 0.6;
      S.q('.tab-b0').setAttribute('fill', b0 ? '#2B7A4B' : '#BFD6F2'); S.q('.tab-b1').setAttribute('fill', t > tapA ? '#2B7A4B' : '#BFD6F2');
      S.q('.tab-ok').setAttribute('opacity', seg(t, tapB + 0.4, tapB + 0.7).toFixed(2));
      ow.lookAt(t < stepIn ? 480 : (t < back ? 300 : TX + 120), t < stepIn ? 560 : 552); ow.face(t < stepIn ? 'flat' : 'smile', 0, 0);
    },
  });

  // =========================================================================================== 6 close: no one stands over hands any more; the owner walks and asks; the team points at the empty wall
  R.scene('close', {
    people: { nw: NEW, ow: OWN, ch: CHEF },
    order: ['p:nw', 'p:ch', 'p:ow', 'r:tabH', 'r:clip', 'r:nb', 'r:pen', 'r:q'],
    props: { tabH: tabH, clip: '<rect x="-56" y="-72" width="112" height="144" rx="10" fill="#B98B5E"' + sw(5) + '/><rect x="-44" y="-58" width="88" height="124" rx="4" fill="#FFF4E3"/><rect x="-20" y="-80" width="40" height="18" rx="5" fill="' + INK + '"/><rect x="-32" y="-30" width="64" height="8" rx="4" fill="#B9AFA2"/><rect x="-32" y="-8" width="50" height="8" rx="4" fill="#B9AFA2"/><rect x="-32" y="14" width="58" height="8" rx="4" fill="#B9AFA2"/>', nb: nb, pen: R.pen('pen-i'), q: R.mark('q-i', '?', 120) },
    end: { title: 'คัมบัง', sub: 'Kanban', org: 'Leadership Studies · Paul Hersey & Ken Blanchard', next: (C) => C.next, name: (C) => C.nm },
    cues: (T) => ({ own: T('ทำเองได้'), adj: T('ปรับ'), shift: T('ความพร้อมเปลี่ยน'), stand: T('ไม่ยืนคุม'), ask: T('เดินถาม'), where: T('งานถึงไหน'), joint: T('เห็นงานร่วมกัน'), how: T('ได้ยังไง'), next: T('ตอนหน้า'), nm: T('เข็มทิศ') }),
    cam: (C, V) => V
      ? [[0, 50, 640, 1.3], [C.own + 0.6, 50, 640, 1.3], [C.adj - 0.4, -95, 640, 1.9], [C.ask + 0.1, -95, 640, 1.9], [C.ask + 0.101, 160, 640, 1.75], [C.where + 0.5, 160, 640, 1.75], [C.where + 0.501, -380, 640, 1.5], [C.how + 3, -380, 640, 1.5]]   // round 3: close on the notebook, then on the question, then the group
      : [[0, 40, 590, 1.35], [C.ask - 0.4, 40, 590, 1.35], [C.where + 0.4, -120, 590, 1.4], [C.joint + 0.2, -280, 590, 1.35], [C.how + 3, -280, 590, 1.35]],
    frame(t, S, C, V) {
      const { nw, ow, ch } = S.p, NE = V ? -460 : -500, OE = V ? -290 : -280, CE = V ? -150 : -80;   // round 3 (9:16): the end group stands closer so the close shot keeps all three whole, in front of the empty wall) fills in his training sheet on his own; chef taps his stock tablet on his own
      nw.move(t, [[0, -280], [C.joint - 1.5, -280], [C.joint - 0.4, NE]], F, [[0, 1], [C.joint - 0.4, -1]]);
      const wob = Math.sin(t * 12) * 5, nx = nw.st.x;
      nw.hands(t, { l: [[0.2, nx + 40, 600], [C.how + 4, nx + 40, 600]], r: t < C.joint + 0.3 ? [[0.2, nx + 30, 595], [C.stand, nx + 40 + wob, 600 + Math.abs(wob)], [C.where + 1, nx + 35, 600], [C.joint + 0.3, nx + 35, 600]] : [[C.joint + 0.5, nx - 140, 400], [C.joint + 1.0, nx - 240, 380], [C.how + 4, nx - 240, 380]] });
      // round 3: the sheet is held lower, below his chin
      S.put('clip', nw.hw[0][0] + 12, nw.hw[0][1] + 34, 0.9, 4); op(S.e.clip, 1);
      S.put('pen', nw.hw[1][0] + 4, nw.hw[1][1] + 4, 0.7, 24); op(S.e.pen, t < C.joint ? 1 : 0);
      nw.lookAt(t < C.joint ? nx + 40 : nx - 300, t < C.joint ? 600 : 400); nw.face('smile', 0, 0);
      // owner: hands behind his back at first (notebook only to adjust a dial), then walks and asks each one where the work is
      const toChef = C.ask + 0.2, back = C.where - 0.2, ox = V
        ? [[0, -60], [toChef, -60], [toChef + 1.0, 190], [C.where + 0.5, 190], [C.where + 0.501, OE], [C.how + 4, OE]]
        : [[0, -60], [toChef, -60], [toChef + 1.0, 190], [back, 190], [C.joint - 0.6, -150], [C.joint + 0.5, OE], [C.how + 4, OE]];
      // round 3 (9:16): owner and chef are already at the group on the cut at where+0.5, so nobody walks in through the UI zone
      ow.move(t, ox, F, [[0, 1], [back + 0.05, -1], [C.joint + 0.3, -1]]);
      const nbOn = t > C.adj - 0.5 && t < C.stand + 0.2;
      const nbx = ow.st.x + 90, nby = 662;
      ow.hands(t, { l: nbOn ? [[C.adj - 0.5, nbx - 85, 680], [C.stand + 0.1, nbx - 85, 680]] : null, r: nbOn ? [[C.adj - 0.5, nbx + 5, 680], [C.stand + 0.1, nbx + 5, 680]] : (t > C.ask ? (t < back ? [[toChef + 0.9, 250, 520], [toChef + 1.6, 250, 500], [back - 0.3, 250, 500]] : (t > C.joint - 0.2 ? [[C.joint + 0.5, OE - 60, 440], [C.joint + 1.0, OE - (V ? 95 : 150), V ? 430 : 390], [C.how + 4, OE - (V ? 95 : 150), V ? 430 : 390]] : null)) : null) });
      S.put('nb', nbx, nby, 0.8, 0); op(S.e.nb, nbOn ? seg(t, C.adj - 0.5, C.adj - 0.2) : 0);   // round 3: held low in front of him, below the chin (was over the face)
      // the dials change when readiness changes: less guidance, support stays
      [0, 1].forEach((r) => [0, 1, 2, 3].forEach((k) => { const el = S.q('.nb-' + 'ab'[r] + k); if (el) { const lv = r ? 3 : (t > C.shift ? 1 : 3); el.setAttribute('fill', k < lv ? (r ? '#245FA6' : '#E5402F') : '#fff'); } }));
      const lk0 = t < C.ask ? [[nw.hw[1][0], 560], [330, 540]][Math.max(0, Math.floor(t / 1.6)) % 2] : (t < back ? [330, 540] : (t < C.joint ? [-200, 540] : [-640, 400]));
      const lk = nbOn ? [nbx, nby] : lk0; ow.lookAt(lk[0], lk[1]); ow.face(t < C.ask ? 'smile' : (t > C.where + 0.6 ? 'worry' : 'flat'), t > C.where + 0.6 ? 1 : 0, 0);
      S.put('q', OE, 395, 1, 0, C.joint + 0.9);
      // head chef: works the tablet himself, shows it when asked, then joins the group
      const goL = C.where + 0.2;
      ch.move(t, V ? [[0, 330], [C.where + 0.5, 330], [C.where + 0.501, CE], [C.how + 4, CE]] : [[0, 330], [goL, 330], [C.joint + 0.6, CE], [C.how + 4, CE]], F, [[0, 1], [goL, -1]]);
      const cx = ch.st.x, rel = (dx, dy) => [cx + dx, dy];
      ch.hands(t, { l: [[0.2, cx - 40, 590], [C.how + 4, cx - 40, 590]],
        r: t < C.where ? [[0.2, cx + 30, 575], [0.9, cx + 42, 560], [1.5, cx + 34, 578], [2.6, cx + 42, 560], [3.4, cx + 34, 578], [C.stand + 0.4, cx + 42, 560], [C.ask + 1.0, cx + 42, 560]] : (t < C.joint + 0.4 ? [[C.where, cx + 30, 575], [C.joint + 0.4, cx + 30, 575]] : [[C.joint + 0.8, cx - 60, 540], [C.joint + 1.2, cx - 80, 520], [C.how + 4, cx - 80, 520]]) });
      S.put('tabH', cx + 4, 612, 0.9, 3); op(S.e.tabH, 1);
      ch.lookAt(t < C.where ? cx - 20 : (t < C.joint ? -100 : -600), t < C.where ? 590 : (t < C.joint ? 520 : 400)); ch.face('smile', 0, 0);
    },
  });

  R.mount();
})();
