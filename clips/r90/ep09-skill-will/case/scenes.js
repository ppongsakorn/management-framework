/* EP.9 Skill / Will Matrix, 90-second remake (CodeClip.4). Six scenes, narration word for word from batch-B-EP9-10-11-12.md.
   One restaurant world (r90.js); people with arms, eyes and props that follow the hands; a camera that follows the action.
   Story facts kept: the new hire is keen but writes the order wrong, the veteran is fast but steps back from the new task, the owner talks to each
   one separately, a notebook with two axes (can do this? want to do this?), a trainer demonstrates and the new hire repeats, a tight rota is changed together,
   the grid is never used to label a person. No scores, no menu names, no new numbers. Cues are spoken words from the recorded voice. */
(() => {
  const R = window.R90, CF = window.CF, K = CF.K, { seg, lerp, eio } = K, INK = '#1D2430', F = R.FLOOR, kf = R.kf, kl = R.kl, op = R.op;
  const DESK = R.DESK;                        // top surface of the order desk
  const OWN = R.CAST.owner, NEW = R.CAST.newbie, VET = R.CAST.veteran, SEN = R.CAST.senior, CHEF = R.CAST.chef;
  const tickets = (cls) => R.ticket(cls, { w: 96, h: 120 });
  const lerp2 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

  // =========================================================================================== 1 hook: keen but wrong / fast but backing off
  R.scene('hook', {
    people: { vt: VET, nw: NEW, ow: OWN }, front: false,
    order: ['p:vt', 'p:nw', 'front', 'p:ow', 'r:tkW', 'r:tkV1', 'r:tkV2', 'r:pad', 'r:cb', 'r:q', 'r:xx'],
    props: {
      tkW: tickets('tkW-i'), tkV1: tickets('tkV1-i'), tkV2: tickets('tkV2-i'), pad: R.pen('pad-i'),
      cb: '<g><rect x="-52" y="-70" width="104" height="140" rx="10" fill="#FFF4E3" stroke="' + INK + '" stroke-width="6"/><rect x="-22" y="-82" width="44" height="22" rx="6" fill="' + INK + '"/><rect x="-36" y="-34" width="72" height="30" rx="6" fill="#FFC21A" stroke="' + INK + '" stroke-width="4"/><text y="-12" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">งานใหม่</text><rect x="-34" y="18" width="60" height="8" rx="4" fill="#B9AFA2"/><rect x="-34" y="38" width="44" height="8" rx="4" fill="#B9AFA2"/></g>',
      q: R.mark('q-i', '?', 110), xx: R.mark('xx-i', '✕', 90),
    },
    cues: (T) => ({ nw: T('คนใหม่'), keen: T('ตั้งใจ'), wrong: T('ผิด'), vt: T('คนเก่า'), fast: T('ทำคล่อง'), no: T('ไม่อยากรับงานเพิ่ม'), duty: T('หน้าที่'), why: T('ทำไม'), same: T('วิธีเดียวกัน') }),
    cam: (C, V) => V
      ? [[0, 1640, 560, 1.15], [C.nw - 0.3, 1760, 540, 1.55], [C.vt - 0.5, 1760, 540, 1.55], [C.vt + 0.2, 1480, 540, 1.5], [C.no, 1400, 560, 1.4], [C.duty, 1520, 560, 1.15], [C.why, 1520, 560, 1.15]]
      : [[0, 1560, 540, 1.3], [C.nw - 0.3, 1720, 520, 1.6], [C.vt - 0.5, 1720, 520, 1.6], [C.vt + 0.2, 1500, 520, 1.6], [C.no, 1400, 520, 1.45], [C.duty, 1500, 540, 1.3], [C.why, 1500, 540, 1.3]],
    frame(t, S, C, V) {
      const { nw, vt, ow } = S.p;
      // new hire: smiles, takes the order, writes quickly, then the wrong ticket gets a red cross
      nw.move(t, [[0, 1780]], F, -1); const wr = seg(t, C.nw, C.nw + 0.6);
      const hx = 1712 + Math.sin(t * 14) * 7 * wr, hy = DESK - 118 + Math.sin(t * 19) * 3 * wr;
      nw.hands(t, { l: [[0.1, 1700, DESK - 70], [C.wrong + 4, 1700, DESK - 70]], r: [[0.1, 1730, DESK - 100], [C.nw, hx, hy], [C.wrong + 0.6, hx, hy], [C.wrong + 0.8, 1740, DESK - 110]] });
      nw.lookAt(1700, DESK - 80); nw.face(t > C.wrong ? 'smile' : 'grin', 0, 0);
      S.put('tkW', nw.hw[0][0], nw.hw[0][1] - 112, 1, -4, 0); op(S.e.tkW, 1);
      S.put('pad', nw.hw[1][0] + 4, nw.hw[1][1] + 6, 0.8, 24); op(S.e.pad, 1);
      S.put('xx', nw.hw[0][0], nw.hw[0][1] - 50, 1, 0, C.wrong - 0.05);
      // veteran: takes tickets off the rail one after another without looking; backs off from the new task
      const away = seg(t, C.no - 0.2, C.no + 0.6), vx = lerp(1480, 1570, eio(away));
      vt.move(t, [[0, vx]], F, -1);
      const cyc = (t * 0.8) % 1, take = Math.min(1, cyc * 2), put = Math.max(0, cyc * 2 - 1), busy = t < C.no - 0.3 ? 1 : 0;
      vt.hands(t, { l: null, r: busy ? [[0, 1560, DESK - 150], [0.4, 1540, DESK - 60], [0.8, 1590, DESK - 24], [1.2, 1560, DESK - 150], [1.6, 1540, DESK - 60], [2.0, 1590, DESK - 24], [2.4, 1560, DESK - 150], [2.8, 1540, DESK - 60], [3.2, 1590, DESK - 24], [3.6, 1560, DESK - 150], [4.0, 1540, DESK - 60], [C.no - 0.3, 1590, DESK - 24]] : [[C.no - 0.1, 1650, DESK - 210], [C.no + 0.5, 1660, DESK - 230], [C.no + 9, 1660, DESK - 230]] }, [-1, 1]);
      const slide = (a, b, u) => lerp2(a, b, eio(u));
      const p1 = slide([1500, DESK - 118], [1590, DESK - 6], take);
      if (busy) { S.put('tkV1', p1[0], p1[1], 1, 3); op(S.e.tkV1, 1 - put * 0); }
      vt.lookAt(busy ? 1560 : 1250, busy ? DESK - 30 : 540); vt.face(busy ? 'smile' : 'flat', busy ? 0 : -1, busy ? 0 : -4);
      // owner: holds the "new task" board towards the veteran, looks from one to the other
      ow.move(t, [[0, 1240]], F, 1);
      const ext = seg(t, C.no - 0.8, C.no - 0.1);
      ow.hands(t, { l: null, r: [[C.fast - 0.2, 1330, 560], [C.no + 0.1, 1360, 540], [C.no + 0.4, 1330, 560], [C.no + 4, 1330, 600]] });
      const hnd = ow.hand[1], wh = ow.toW(hnd[0], hnd[1]);
      if (ext > 0 || t > C.fast - 0.2) { S.put('cb', wh[0] + 22, wh[1] - 12, 0.9, 4, 0); op(S.e.cb, seg(t, C.fast - 0.2, C.fast + 0.2)); }
      const look = t < C.nw ? [1500, 500] : t < C.vt ? [1700, 540] : t < C.no + 0.4 ? [1480, 520] : [1700, 540];
      ow.lookAt(t > C.why ? 1560 : look[0], t > C.why ? 540 : look[1]); ow.face(t > C.why ? 'worry' : 'flat', t > C.why ? 2 : 0, t > C.why ? -4 : 0);
      if (t > C.why) ow.hands(t, { l: [[C.why - 0.2, 1230, 470], [C.why + 4, 1230, 470]], r: [[C.why - 0.2, 1330, 560], [C.why + 4, 1330, 560]] });
      S.put('q', 1240, 300, 1, 0, C.why + 0.1);
    },
  });

  R.mount();
})();
