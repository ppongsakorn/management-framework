/* stage-scene.js: scene factory on top of stage.js. A scene is `CF.stage.defScene(id, (ctx) => ({ bg, fg, actors, props, pins, cam, kpis, update, end }))`.
   ctx = { L, V, T, api, SD } with T(...alts) the time of a spoken word (scene-local seconds).
   kpis: big key text on the left (top on a phone): { text|fn(t), t, row, color, size }.
   end: the closing card { stamp, next:{small,big,sub,icon}, origin, tNext, tName }: the viewport fades out at tNext. */
(() => {
  const CF = window.CF, K = CF.K, { clamp01, seg, eo, eio } = K, SD = CF.stage;
  const at = (x, y, extra) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)' + (extra || '');
  // full-bleed stage for both sizes; the tape and the few key words sit on top (vertical: below the top safe zone)
  const LAYOUT = (W, H) => {
    const V = H > W;
    return V ? { V, W, H, tx: 70, tapeY: 262, ty: 345, mid: 72, vp: { x: 0, y: 0, w: W, h: H }, full: true }
             : { V, W, H, tx: 90, tapeY: 56, ty: 150, mid: 78, vp: { x: 0, y: 0, w: W, h: H }, full: true };
  };
  SD.defScene = (id, def) => {
    CF.scenes[id] = {
      init(host, api) {
        const L = LAYOUT(api.W, api.H), V = L.V, T = CF.heard(api, id);
        const d = def({ L, V, T, api, SD });
        this.L = L; this.d = d; this.id = id;
        host.insertAdjacentHTML('beforeend', CF.tape(L, id + '-tape'));
        this.k = (d.kpis || []).filter((k) => k.core).map((k, i) => {
          host.insertAdjacentHTML('beforeend', '<p class="t ' + (k.color || '') + ' ' + id + '-k' + i + '" style="font-size:' + (k.size || (V ? 80 : 88)) + 'px;text-shadow:0 3px 0 rgba(243,238,228,.9),0 0 18px rgba(243,238,228,.9);' + (k.css || '') + '">' + (k.text || '') + '</p>');
          return host.querySelector('.' + id + '-k' + i);
        });
        this.S = SD.finish(SD.build(host, L, { id, bg: d.bg, fg: d.fg, actors: d.actors, props: d.props, pins: d.pins, cam: d.cam, focus: d.focus, gf: d.gf, update: d.update, zk: d.zk, cyoff: d.cyoff }));
        if (d.end) {
          const e = d.end, P = V ? { pd: [80, 300], next: [520, 860], see: [80, 1130], name: [80, 1195], url: [80, 1360], org: [80, 1410], ai: [80, 1455] }
                                 : { pd: [110, 150], next: [1370, 360], see: [110, 560], name: [110, 650], url: [110, 830], org: [110, 890], ai: [110, 970] };
          this.P = P;
          host.insertAdjacentHTML('beforeend',
            '<p class="stamp ' + id + '-pd" style="font-size:' + (V ? 140 : 120) + 'px;opacity:0">' + e.stamp + '</p>' +
            '<div class="' + id + '-next" style="position:absolute;left:0;top:0;width:' + (V ? 880 : 800) + 'px;padding:30px 36px 34px;background:var(--accent);color:var(--ink);border-radius:20px;border:7px solid var(--ink);box-shadow:12px 14px 0 rgba(0,0,0,.25);transform-origin:50% 50%;opacity:0;display:flex;align-items:center;gap:30px">' +
              '<div><p style="font-weight:700;font-size:' + (V ? 40 : 36) + 'px;color:var(--main)">ตอนหน้า</p><p style="font-weight:700;font-size:' + (V ? 70 : 62) + 'px;line-height:1.08">' + e.next.big + '</p>' + (e.next.sub ? '<p style="font-weight:700;font-size:' + (V ? 34 : 32) + 'px;margin-top:8px">' + e.next.sub + '</p>' : '') + '</div>' + (e.next.icon || '') + '</div>' +
            '<p class="t ' + id + '-see" style="font-size:' + (V ? 44 : 40) + 'px">ดูวิธีเต็ม ๆ ได้ที่เว็บ</p>' +
            '<p class="' + id + '-name" style="position:absolute;left:0;top:0;font-weight:700;font-size:' + (V ? 88 : 80) + 'px;background:var(--ink);color:#fff;padding:10px 40px 22px;border-radius:22px;box-shadow:12px 12px 0 var(--main);white-space:nowrap;transform-origin:0 50%;opacity:0">เข็มทิศกรอบความคิด</p>' +
            '<p class="t mute ' + id + '-url" style="font-size:' + (V ? 34 : 32) + 'px">ppongsakorn.github.io/management-framework</p>' +
            '<p class="t mute ' + id + '-org" style="font-size:' + (V ? 28 : 26) + 'px;font-weight:600">แนวคิดจาก: ' + e.origin + '</p>' +
            '<p class="t mute ' + id + '-ai" style="font-size:' + (V ? 26 : 24) + 'px;font-weight:600">คลิปนี้ทำด้วยเครื่องมือ AI</p>');
          const q = (s) => host.querySelector('.' + id + '-' + s);
          this.E = { pd: q('pd'), next: q('next'), see: q('see'), name: q('name'), url: q('url'), org: q('org'), ai: q('ai') };
        }
      },
      render(t) {
        const L = this.L, d = this.d, V = L.V;
        SD.update(this.S, t);
        (d.kpis || []).filter((k) => k.core).forEach((k, i) => {
          const el = this.k[i];
          if (k.fn) el.textContent = k.fn(t);
          if (k.color2) el.style.color = k.color2(t) || '';
          CF.pop(el, t, k.t, undefined, at(L.tx + (k.x || 0), L.ty + (k.row || 0) * L.mid * 1.25 + (k.dy || 0)), k.rot === undefined ? -1 : k.rot);
          if (k.out !== undefined) el.style.opacity = (+el.style.opacity * (1 - seg(t, k.out, k.out + 0.3))).toFixed(2);
        });
        if (d.end) {
          const e = d.end, E = this.E, P = this.P, out = seg(t, e.tNext - 0.1, e.tNext + 0.35);
          this.S.root.style.opacity = (1 - out).toFixed(2);
          this.k.forEach((el, i) => { el.style.opacity = (+el.style.opacity * (1 - out)).toFixed(2); });
          CF.slam(E.pd, t, e.tNext, at(P.pd[0], P.pd[1]), -4, 1.6);
          CF.pop(E.next, t, e.tNext, undefined, at(P.next[0], P.next[1]) + ' translate(-50%,-50%)', -2);
          CF.pop(E.see, t, e.tName - 1.2, undefined, at(P.see[0], P.see[1]));
          CF.pop(E.name, t, e.tName, undefined, at(P.name[0], P.name[1]), -2);
          CF.pop(E.url, t, e.tName + 0.4, undefined, at(P.url[0], P.url[1]));
          CF.pop(E.org, t, e.tName + 0.6, undefined, at(P.org[0], P.org[1]));
          CF.pop(E.ai, t, e.tName + 0.8, undefined, at(P.ai[0], P.ai[1]));
        }
      },
    };
  };
  window.clipSetup = (api) => {
    for (const [sid, sc] of Object.entries(CF.scenes)) {
      const host = api.stage.querySelector('section.scene[data-scene="' + sid + '"]');
      if (host && api.scene(sid)) { sc.init(host, api); sc.ready = true; }
    }
  };
  window.clipFrame = (t, api) => { for (const [sid, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, sid)); };
})();
