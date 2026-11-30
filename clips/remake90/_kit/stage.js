/* Declarative scene runner for the Remake-90s episodes. A scene is data: backdrop, actors with tracks (position, arms, gaze, face, talk windows),
   props with tracks or attached to a hand, a camera per size, and an optional fx(t, ctx) for anything bespoke.
   Times are numbers (seconds in the scene) or 'cue', 'cue+0.4', 'cue-0.3' where cue is a spoken word found in the narration (Whisper word times). */
(() => {
  const K = CF.K, R = window.RIG, kf = R.kf, seg = K.seg, clamp = K.clamp01, ease = K.eio, INK = '#1D2430';
  const FLOOR = 820, LOB = 2600;
  const HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : 0.5; };
  };
  const q = (h, c) => h.querySelector(c);
  const STAGE = (window.STAGE = { missing: [] });
  STAGE.at = (x, y) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
  const siteBlock = (V, head, org) => '<p class="t red ec-h" style="font-size:' + Math.min(V ? 92 : 110, Math.floor((V ? 900 : 1500) / (head.length * 0.56))) + 'px;line-height:1.05;white-space:nowrap">' + head + '</p>' +
    '<p class="cl-name" style="position:absolute;left:0;top:0;font-weight:700;font-size:' + (V ? 80 : 76) + 'px;background:var(--ink);color:#fff;padding:10px 40px 22px;border-radius:22px;box-shadow:12px 12px 0 var(--main);white-space:nowrap;transform-origin:0 50%">เข็มทิศกรอบความคิด</p>' +
    '<p class="t mute cl-url" style="font-size:' + (V ? 32 : 30) + 'px">ppongsakorn.github.io/management-framework</p>' +
    '<p class="t mute cl-org" style="font-size:26px;font-weight:600">แนวคิดจาก: ' + org + '</p><p class="t mute cl-ai" style="font-size:24px;font-weight:600">คลิปนี้ทำด้วยเครื่องมือ AI</p>';

  STAGE.defs = {};
  STAGE.define = (id, def) => {
    STAGE.defs[id] = def;
    CF.scenes[id] = {
      init(host, api) {
        const W = api.W, H = api.H, V = H > W; Object.assign(this, { W, H, V, host, def });
        const sc0 = api.scene(id), nm0 = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard0 = sc0.concat || '', say0 = nm0(sc0.say || '');
        const T = (...alts) => { const a = alts.find((w) => heard0.includes(nm0(w))); if (a) return api.T('w:' + a, id); const b = alts.find((w) => say0.includes(nm0(w))); STAGE.missing.push(id + ':' + alts[0] + ' (guessed from the script text, not from the word times)'); return b ? api.T('w:' + b, id) : 0.5; };
        this.cue = {};
        for (const [k, alts] of Object.entries(def.cues || {})) { this.cue[k] = T(...alts); if (this.cue[k] === 0.5) STAGE.missing.push(id + ':' + k + ' (not found at all)'); }
        this.tm = (s) => { if (typeof s === 'number') return s; const m = /^([A-Za-z0-9_]+)([+-][0-9.]+)?$/.exec(s); if (!m) throw new Error('bad time ' + s); return this.cue[m[1]] + (m[2] ? parseFloat(m[2]) : 0); };
        const bgs = { shop: R.shop2(0), lobby: R.lobbyBG(LOB) + '<g transform="translate(' + (LOB + 900) + ' ' + FLOOR + ')">' + R.lift('lfx') + '</g>', both: R.shop2(0) + R.lobbyBG(LOB) + '<g transform="translate(' + (LOB + 900) + ' ' + FLOOR + ')">' + R.lift('lfx') + '</g>' };
        let back = '', front = '';
        for (const [n, p] of Object.entries(def.props || {})) { const svg = typeof p.svg === 'function' ? p.svg(V) : p.svg; const g = '<g class="pp-' + n + '" style="opacity:0">' + svg + '</g>'; if (p.back) back += g; else front += g; }
        let people = ''; for (const [n, a] of Object.entries(def.actors || {})) people += R.personSVG('a_' + n, a.style);
        const extra = typeof def.extra === 'function' ? def.extra(V) : (def.extra || '');
        host.insertAdjacentHTML('beforeend', '<svg class="w" width="' + W + '" height="' + H + '" style="position:absolute;left:0;top:0;overflow:hidden">' + bgs[def.bg || 'shop'] + extra + back + people + front + '</svg>' + (def.overlay ? def.overlay(V) : '') +
          (def.endCard ? '<div class="endc" style="position:absolute;inset:0;background:rgba(243,238,228,.95);opacity:0"></div>' + siteBlock(V, def.endCard.head, def.endCard.org) : ''));
        this.svg = q(host, 'svg.w'); this.A = {}; this.P = {}; this.pos = {};
        for (const n of Object.keys(def.actors || {})) { this.A[n] = new R.Person(host, 'a_' + n); this.A[n].keyx = n; }
        for (const n of Object.keys(def.props || {})) this.P[n] = q(host, '.pp-' + n);
        if (def.endCard) this.ec = { dim: q(host, '.endc'), h: q(host, '.ec-h'), name: q(host, '.cl-name'), url: q(host, '.cl-url'), org: q(host, '.cl-org'), ai: q(host, '.cl-ai') };
        if (def.init) def.init(this, host, api);
      },
      render(t) {
        const S = this, def = S.def, V = S.V, tm = S.tm, host = S.host;
        const cams = (def.cam || {})[V ? 'm' : 'd'] || [[0, 900, 540, 1.2]];
        const srt = (l) => l.sort((a, b) => a[0] - b[0]); const c = kf(t, srt(cams.map((e) => [tm(e[0])].concat(e.slice(1))))); R.camSet(S.svg, V, S.W, S.H, c[0], c[1], c[2]);
        if (def.lift) { const o = def.lift(t, S); R.liftSet(host, 'lfx', o[0], o[1]); }
        // props with their own track first (hands may aim at them)
        const setProp = (n, x, y, s, r, op) => { const el = S.P[n]; el.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + r.toFixed(2) + ') scale(' + s.toFixed(3) + ')'); el.style.opacity = op.toFixed(2); S.pos[n] = [x, y]; };
        const defProps = def.props || {};
        for (const [n, p] of Object.entries(defProps)) if (p.track) {
          const v = kf(t, srt(p.track.map((e) => [tm(e[0])].concat(e.slice(1))))); const d = [0, 0, 1, 0, 1]; for (let i = 0; i < 5; i++) if (v[i] === undefined || Number.isNaN(v[i])) v[i] = d[i];
          let s = v[2], op = v[4]; if (p.pop !== undefined) { const t0 = tm(p.pop), a = clamp((t - t0) / 0.36), e = K.eob(a, 1.8); op *= clamp((t - t0) / 0.1); s *= 0.35 + 0.65 * e; }
          setProp(n, v[0], v[1], s, v[3], op);
        }
        // actors
        for (const [n, a] of Object.entries(def.actors || {})) {
          const P = S.A[n], xs = srt(a.x.map((e) => [tm(e[0]), e[1]])), x = kf(t, xs)[0], v = (kf(t + 0.1, xs)[0] - kf(t - 0.1, xs)[0]) / 0.2;
          let flip = a.flip === undefined ? 1 : a.flip; if (Array.isArray(flip)) { const fl = a.flip.slice().sort((p, q2) => tm(p[0]) - tm(q2[0])); flip = fl[0][1]; for (const e of fl) if (tm(e[0]) <= t) flip = e[1]; } if (Math.abs(v) > 35 && !Array.isArray(a.flip)) flip = v > 0 ? 1 : -1;
          if (S['f_' + n] === undefined) S['f_' + n] = flip; if (Math.abs(v) > 35 || Array.isArray(a.flip)) S['f_' + n] = flip; flip = S['f_' + n];
          const y = a.y ? kf(t, srt(a.y.map((e) => [tm(e[0]), e[1]])))[0] : FLOOR;
          P.place(x, y, { flip, s: a.s || 1, bob: Math.abs(v) > 35 ? 0 : Math.sin(t * 2.1 + n.length) * 2.5 }); P.walk(t * 13, Math.abs(v) > 35 ? 26 : 0);
          const vis = a.show ? kf(t, srt(a.show.map((e) => [tm(e[0]), e[1]])))[0] : 1; P.show(vis);
          for (let i = 0; i < 2; i++) {
            const list = a['arm' + i]; if (!list) { P.rest(i); continue; }
            const res = list.map((e) => { let l; const m = e[1];
              if (m === 'rest') l = [R.REST[i][0], R.REST[i][1]]; else if (m === 'l') l = [e[2], e[3]];
              else if (m === 'w') l = P.toL(e[2], e[3]); else if (m === 'p') { const pp = S.pos[e[2]] || [0, 0]; l = P.toL(pp[0] + e[3], pp[1] + e[4]); } else if (m === 'h') { const o = S.A[e[2]]; const hw = o.toW(o.hand[e[3]][0], o.hand[e[3]][1]); l = P.toL(hw[0] + e[4], hw[1] + e[5]); }
              return [tm(e[0]), l[0], l[1]]; });
            const tg = kf(t, srt(res)); P.reach(i, tg[0], tg[1], 1);
          }
          if (a.look) { const l = kf(t, srt(a.look.map((e) => [tm(e[0]), e[1], e[2]]))); P.look(l[0], l[1]); } else P.look(0.3, 0.1);
          let mouth = 'smile', brow = 0, tilt = 0;
          if (a.face) { const fs = a.face.slice().sort((p, q2) => tm(p[0]) - tm(q2[0])); let last = fs[0]; for (const e of fs) if (tm(e[0]) <= t) last = e; mouth = last[1]; const bt = kf(t, srt(a.face.map((e) => [tm(e[0]), e[2] || 0, e[3] || 0]))); brow = bt[0]; tilt = bt[1]; }
          if (a.talk) for (const w of a.talk) if (t >= tm(w[0]) && t <= tm(w[1])) mouth = Math.floor(t * 7) % 2 ? 'open' : (mouth === 'open' ? 'smile' : mouth);
          P.face(mouth, brow, tilt);
        }
        // props attached to a hand
        for (const [n, p] of Object.entries(defProps)) if (p.attach) {
          let cur = null; for (const e of p.attach.slice().sort((x, y2) => tm(x[0]) - tm(y2[0]))) if (tm(e[0]) <= t) cur = e; const el = S.P[n];
          if (!cur || cur[1] === null) { if (!p.track) el.style.opacity = 0; continue; }
          const o = S.A[cur[1]], hw = o.toW(o.hand[cur[2]][0], o.hand[cur[2]][1]); let s = cur[6] === undefined ? 1 : cur[6], op = cur[7] === undefined ? 1 : cur[7];
          if (p.pop !== undefined) { const t0 = tm(p.pop), a = clamp((t - t0) / 0.36); op *= clamp((t - t0) / 0.1); s *= 0.35 + 0.65 * K.eob(a, 1.8); }
          setProp(n, hw[0] + (cur[3] || 0), hw[1] + (cur[4] || 0), s, cur[5] || 0, op);
        }
        if (def.fx) def.fx(t, S, { kf, seg, clamp, tm, q, R, K });
        if (S.ec) { const nm = S.cue[def.endCard.cue], P = V ? def.endCard.pm : def.endCard.pd; S.ec.dim.style.opacity = seg(t, nm - 0.5, nm - 0.1).toFixed(2); const pop = (el, tt, p, r) => CF.pop(el, t, tt, undefined, STAGE.at(p[0], p[1]), r);
          pop(S.ec.h, nm - 0.4, P.h, -2); pop(S.ec.name, nm, P.name, -2); pop(S.ec.url, nm + 0.4, P.url); pop(S.ec.org, nm + 0.6, P.org); pop(S.ec.ai, nm + 0.8, P.ai); }
      },
    };
  };
  R.REST = [[-50 * 1.1, -240 + 128], [50 * 1.1, -240 + 128]];
  STAGE.endPos = { pd: { h: [110, 330], name: [110, 500], url: [110, 680], org: [110, 740], ai: [110, 800] }, pm: { h: [80, 700], name: [80, 850], url: [80, 1030], org: [80, 1078], ai: [80, 1122] } };
  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
// ---- shared looks and helpers for the five episodes
(() => {
  const S = (window.STAGE.S = {
    OW: { shirt: '#245FA6', glasses: true, hair: 'short', hairColor: '#2A2A33' },
    HS: { shirt: '#F4EBDD', apron: '#2B7A4B', hair: 'bun', hairColor: '#3B2A22', skin: '#E9B98F' },
    CH: { shirt: '#FFFFFF', apron: '#E7E1D4', hat: 'chef', hair: 'short', hairColor: '#4A3426', skin: '#D9A073' },
    WA: { shirt: '#2A9D8F', apron: '#26302F', hair: 'short', hairColor: '#2A2A33', skin: '#E9B98F' },
    WB: { shirt: '#B5485D', apron: '#26302F', hair: 'long', hairColor: '#3B2A22', skin: '#D9A073' },
    RC: { shirt: '#C7791A', lanyard: true, hair: 'short', hairColor: '#4A3426', skin: '#D9A073' },
    OG: { shirt: '#6B3FA0', tie: '#FFC21A', glasses: true, hair: 'long', hairColor: '#2A2A33', skin: '#F3CFAE' },
    RB: { shirt: '#2A9D8F', lanyard: true, hair: 'short', hairColor: '#2A2A33', skin: '#E9B98F' },
  });
  const INK = '#1D2430';
  // a small card standing on the counter: title + sub line
  window.STAGE.cardBox = (a, b, col, w) => '<rect x="' + -(w || 160) / 2 + '" y="-62" width="' + (w || 160) + '" height="124" rx="12" fill="' + (col || '#fff') + '" stroke="' + INK + '" stroke-width="5"/><text y="-6" text-anchor="middle" font-size="32" font-weight="700" fill="' + INK + '">' + a + '</text><text y="36" text-anchor="middle" font-size="25" font-weight="600" fill="#5A6270">' + b + '</text>';
  window.STAGE.pen = () => '<g transform="rotate(18)"><path d="M0 0 L-10 -58" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L-2 -12" stroke="#E5402F" stroke-width="9" stroke-linecap="round"/></g>';
  window.STAGE.phone = (scr) => '<g><rect x="-30" y="-56" width="60" height="112" rx="12" fill="' + INK + '"/><rect x="-24" y="-48" width="48" height="94" rx="6" fill="' + (scr || '#fff') + '"/></g>';
})();
