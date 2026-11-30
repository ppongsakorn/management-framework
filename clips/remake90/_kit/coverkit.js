/* Cover composer for the Remake-90s episodes: one still built with the same kit as the clip (people, props, shop or lobby), plus the headline.
   COVER.run({ bg, props:(V)=>[{svg,x,y,s,r}], actors:{k:{style,x,flip,arm0:[mode,x,y],arm1:[...],look:[lx,ly],face:[mouth,brow,tilt],s}}, head:{tag,l1,l2}, cam:{d:[cx,cy,z],m:[cx,cy,z]} }) */
(() => {
  const R = window.RIG, INK = '#1D2430', LOB = 2600, FLOOR = 820;
  window.COVER = { run: async (cfg) => {
    await document.fonts.ready;
    const W = innerWidth, H = innerHeight, V = H > W, stage = document.getElementById('stage');
    const bgs = { shop: R.shop2(0), lobby: R.lobbyBG(LOB) + '<g transform="translate(' + (LOB + 900) + ' ' + FLOOR + ')">' + R.lift('lfx') + '</g>' };
    const ps = cfg.props(V), as = typeof cfg.actors === 'function' ? cfg.actors(V) : cfg.actors;
    let people = ''; for (const k of Object.keys(as)) people += R.personSVG('a_' + k, as[k].style);
    const pr = ps.map((p, i) => '<g class="pp' + i + '">' + p.svg + '</g>').join('');
    const hd = typeof cfg.head === 'function' ? cfg.head(V) : cfg.head, fs = V ? (hd.fsm || 94) : (hd.fsd || 104);
    stage.innerHTML = '<svg class="w" width="' + W + '" height="' + H + '" style="position:absolute;left:0;top:0">' + bgs[cfg.bg || 'shop'] + people + pr + '</svg>' +
      '<p class="pill" style="font-size:' + (V ? 34 : 34) + 'px;left:50%;top:' + (V ? 70 : 24) + 'px;transform:translateX(-50%)">' + hd.tag + '</p>' +
      '<p class="sticker" style="font-size:' + fs + 'px;line-height:1.12;white-space:normal;text-align:center;width:' + (V ? 920 : 1560) + 'px;left:50%;top:' + (V ? 140 : 76) + 'px;transform:translateX(-50%) rotate(-2deg)">' + hd.l1 + '<br>' + hd.l2 + '</p>';
    const svg = stage.querySelector('svg'), c = cfg.cam[V ? 'm' : 'd']; R.camSet(svg, V, W, H, c[0], c[1], c[2]); if (cfg.bg === 'lobby') R.liftSet(stage, 'lfx', 0, true);
    ps.forEach((p, i) => stage.querySelector('.pp' + i).setAttribute('transform', 'translate(' + p.x + ' ' + p.y + ') rotate(' + (p.r || 0) + ') scale(' + (p.s || 1) + ')'));
    for (const [k, a] of Object.entries(as)) { const P = new R.Person(stage, 'a_' + k); P.place(a.x, FLOOR, { flip: a.flip || 1, s: a.s || 1 });
      for (let i = 0; i < 2; i++) { const t = a['arm' + i]; if (!t) P.rest(i); else if (t[0] === 'w') { const l = P.toL(t[1], t[2]); P.reach(i, l[0], l[1], 1); } else P.reach(i, t[1], t[2], 1); }
      const lk = a.look || [0.3, 0.1]; P.look(lk[0], lk[1]); const f = a.face || ['smile', 0, 0]; P.face(f[0], f[1], f[2]); }
    window.__coverReady = true;
  } };
})();
