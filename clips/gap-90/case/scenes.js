/* Gap Analysis, episode 18 of the restaurant series, 90-second remake for ContentWriter's batch D brief (EP18, six scenes, narration word for word).
   People with arms and eyes (rig.js, same cast and shop as EP27): the owner and the head of shop, the chef, a few guests. One camera over the shop.
   Story: the booking board says 20 booked, 19 picked up, and a ticket for table six is still waiting (hook); the head of shop times the first ten guests,
   ten tickets, 150 minutes, 15 on average against a target of 10 (goal); the owner sets 15 beside 10 and measures the gap of 5 with a ruler, then the name (gap);
   the chef lines up the long-wait tickets and the owner marks the band where pick-ups arrive together: a clue from one day, not a cause (clue);
   a notebook splits no-shows from minutes waited, the head of shop takes the stopwatch (team); a two-slot pick-up card against a stove, the owner holds his
   bank card and does not swipe it (close). Facts only from the brief: 20/19, 10 tickets summing to 150, 150/10=15, target average <= 10, gap 5 min per person.
   No menu names, no prices. Cues are spoken words; Whisper writes numbers as digits so digit forms come first. */
(() => {
  const CF = window.CF, K = CF.K, { seg, lerp } = K, R = window.RIG, INK = '#1D2430', at = R.at, kf = R.kf;
  const HEARD = (api, id) => {
    const sc = api.scene(id), nm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, ''), heard = sc.concat || '', say = nm(sc.say || '');
    return (...alts) => { const a = alts.find((w) => heard.includes(nm(w))) || alts.find((w) => say.includes(nm(w))); return a ? api.T('w:' + a, id) : 0.5; };
  };
  const q = (h, c) => h.querySelector(c);
  const atp = (x, y) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
  const FLOOR = 820, put = CF.put;
  const svgOpen = (W, H, body) => '<svg class="w" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;overflow:hidden">' + body + '</svg>';
  const sec = (self, W, H, body) => { self.W = W; self.H = H; self.V = H > W; return svgOpen(W, H, body); };
  const finish = (host, self) => { self.svg = q(host, 'svg.w'); };
  const camSet = (self, t, desk, mob) => { const c = kf(t, self.V ? mob : desk); R.camSet(self.svg, self.V, self.W, self.H, c[0], c[1], c[2]); };
  const bob = (t, k) => Math.sin(t * 2.1 + (k || 0)) * 2.5;
  const setOp = (el, v) => { el.style.opacity = Math.max(0, Math.min(1, v)).toFixed(2); };
  const A = (v, a, b) => seg(v, a, b);                                  // 0..1 progress of v between a and b
  const mix = (a, b, k) => a + (b - a) * k;
  const T = (txt, x, y, fs, fill, extra) => '<text x="' + x + '" y="' + y + '" font-size="' + fs + '" font-weight="700" fill="' + (fill || INK) + '" ' + (extra || '') + '>' + txt + '</text>';
  // central character reference v1 (Shared/Character-Reference-v1/cast-all.json via cast-central.js, rig-reference.js + rig-extensions.js).
  // Local ids map to central ids; values are never edited here. g3 is the table-six guest (cust_t6) in scene 1 only;
  // the three pick-up guests of scene 2 are customer_a/b/c (scene 2 passes its own map). The buyer is our own purchaser, not the stove seller.
  const CC = window.CENTRAL_CAST;
  const CAST = { ow: 'owner', hs: 'lead', ck: 'chef', by: 'buyer', g1: 'customer_a', g2: 'customer_b', g3: 'cust_t6' };
  const people = (...ks) => ks.map((k) => R.personSVG(k, CC[CAST[k]])).join('');
  const peopleAs = (map) => Object.keys(map).map((k) => R.personSVG(k, CC[map[k]])).join('');
  const chefHat = () => {};   // the central chef carries his own hat (rig-reference.js, hat: 'chef')
  const reachW = (p, i, wx, wy, bend) => { const l = p.toL(wx, wy); return p.reach(i, l[0], l[1], bend === undefined ? 1 : bend); };
  // props (all drawn around their own origin, placed with put / setAttribute)
  const pen = (cls, col) => '<g class="' + cls + '"><path d="M0 0 L-10 -58" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L-2 -12" stroke="' + (col || '#E5402F') + '" stroke-width="9" stroke-linecap="round"/></g>';
  const bag = (cls) => '<g class="' + cls + '"><path d="M-30 -66 H30 L26 0 H-26 Z" fill="#E2B57A" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><path d="M-14 -66 Q-14 -92 0 -92 Q14 -92 14 -66" fill="none" stroke="' + INK + '" stroke-width="5"/></g>';
  const stopwatch = (cls) => '<g class="' + cls + '"><rect x="-8" y="-62" width="16" height="12" rx="3" fill="' + INK + '"/><circle r="38" fill="#fff" stroke="' + INK + '" stroke-width="6"/><line class="' + cls + '-h" x1="0" y1="0" x2="0" y2="-28" stroke="#E5402F" stroke-width="6" stroke-linecap="round"/><circle r="5" fill="' + INK + '"/></g>';
  const wallClock = (cls) => '<g class="' + cls + '"><circle r="62" fill="#fff" stroke="' + INK + '" stroke-width="7"/>' + [0, 90, 180, 270].map((a) => '<rect x="-3" y="-54" width="6" height="12" rx="3" fill="' + INK + '" transform="rotate(' + a + ')"/>').join('') + '<line class="' + cls + '-h" x1="0" y1="0" x2="0" y2="-44" stroke="#E5402F" stroke-width="7" stroke-linecap="round"/><circle r="7" fill="' + INK + '"/></g>';
  const smallTable = (cls) => '<g class="' + cls + '"><rect x="-96" y="-168" width="192" height="22" rx="8" fill="#C7791A" stroke="' + INK + '" stroke-width="5"/><rect x="-70" y="-146" width="16" height="146" fill="' + INK + '"/><rect x="54" y="-146" width="16" height="146" fill="' + INK + '"/></g>';
  const ticketTxt = (cls, w, h, big, small, bg, fg) => '<g class="' + cls + '"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (bg || '#FFF4E3') + '" stroke="' + INK + '" stroke-width="5"/>' + T(big, 0, small ? h * 0.12 : h * 0.18, h * (small ? 0.46 : 0.56), fg || '#E5402F', 'text-anchor="middle"') + (small ? T(small, 0, h * 0.38, h * 0.17, INK, 'text-anchor="middle"') : '') + '</g>';
  const siteBlock = (V) => '<p class="t red ec-h" style="font-size:' + (V ? 92 : 110) + 'px;line-height:1.05">Gap Analysis</p>' +
    '<p class="cl-name" style="position:absolute;left:0;top:0;font-weight:700;font-size:' + (V ? 80 : 76) + 'px;background:var(--ink);color:#fff;padding:10px 40px 22px;border-radius:22px;box-shadow:12px 12px 0 var(--main);white-space:nowrap;transform-origin:0 50%">เข็มทิศกรอบความคิด</p>' +
    '<p class="t mute cl-url" style="font-size:' + (V ? 32 : 30) + 'px">ppongsakorn.github.io/management-framework</p>' +
    '<p class="t mute cl-org" style="font-size:26px;font-weight:600">แนวคิดจาก: Strategic Planning · Management Consulting</p><p class="t mute cl-ai" style="font-size:24px;font-weight:600">คลิปนี้ทำด้วยเครื่องมือ AI</p>';
  const endCard = (self, t, nm) => {
    const V = self.V, ec = A(t, nm - 0.5, nm - 0.1); setOp(self.endc, ec);
    const P = V ? { h: [80, 700], name: [80, 850], url: [80, 1030], org: [80, 1078], ai: [80, 1122] } : { h: [110, 330], name: [110, 500], url: [110, 680], org: [110, 740], ai: [110, 800] };
    CF.pop(self.h, t, nm - 0.4, undefined, atp(P.h[0], P.h[1]), -2); CF.pop(self.name, t, nm, undefined, atp(P.name[0], P.name[1]), -2);
    CF.pop(self.url, t, nm + 0.4, undefined, atp(P.url[0], P.url[1])); CF.pop(self.org, t, nm + 0.6, undefined, atp(P.org[0], P.org[1])); CF.pop(self.ai, t, nm + 0.8, undefined, atp(P.ai[0], P.ai[1]));
  };
  const WAITS = [12, 18, 9, 21, 14, 19, 11, 16, 13, 17];                // ten first guests, sum 150, table six is the sixth (19)

  // =========================================================================================== 1 hook: 20 booked, 19 picked up, and a ticket for table six
  CF.scenes.hook = {
    init(host, api) {
      const Tt = HEARD(api, 'hook'), W = api.W, H = api.H;
      this.C = { tw: Tt('20', 'ยี่สิบ', 'จอง'), n19: Tt('19', 'สิบเก้า'), almost: Tt('เกือบครบ'), but: Tt('แต่ทำไม'), t6: Tt('โต๊ะ6', 'โต๊ะหก'), good: Tt('ยอดมารับดี', 'ยอดมา'), food: Tt('ได้อาหารทัน', 'อาหารทัน') };
      let dots = ''; for (let i = 0; i < 20; i++) dots += '<circle class="d' + i + '" cx="' + (-207 + (i % 10) * 46) + '" cy="' + (-24 + Math.floor(i / 10) * 56) + '" r="18" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path class="k' + i + '" d="M' + (-217 + (i % 10) * 46) + ' ' + (-24 + Math.floor(i / 10) * 56) + ' l7 8 l14 -17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>';
      const board = '<g class="bd"><rect x="-260" y="-150" width="520" height="300" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/>' + T('จอง 20', -240, -92, 46, INK, 'class="bj"') + T('มารับ 19', 30, -92, 46, '#2B7A4B', 'class="bm"') + dots +
        '<rect x="-96" y="82" width="192" height="52" rx="10" fill="#fff" stroke="#B9AFA2" stroke-width="5" stroke-dasharray="10 8"/>' + T('ผ่าน?', 0, 118, 34, '#B9AFA2', 'text-anchor="middle"') + '</g>';
      const clip = '<g class="cb"><rect x="-56" y="-76" width="112" height="152" rx="10" fill="#C7B08A" stroke="' + INK + '" stroke-width="5"/><rect x="-44" y="-62" width="88" height="124" rx="4" fill="#fff"/><rect x="-20" y="-84" width="40" height="18" rx="5" fill="' + INK + '"/>' + T('ผ่าน?', 0, 20, 26, INK, 'text-anchor="middle"') + '<path class="cbk" d="M-30 36 l14 16 l36 -38" fill="none" stroke="#2B7A4B" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0"/></g>';
      const body = R.shopBG(0) + '<g transform="translate(1250 270)">' + wallClock('wc') + '</g><g transform="translate(1790 820)">' + smallTable('t6') + '</g>' + '<g class="bdw" transform="translate(640 400)">' + board + '</g>' +
        people('ow', 'hs', 'g3') + clip + pen('pn') + ticketTxt('tk', 150, 124, '6', 'โต๊ะ 6 · ยังรอ', '#FFF4E3', '#E5402F');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this);
      this.ow = new R.Person(host, 'ow'); this.hs = new R.Person(host, 'hs'); this.g3 = new R.Person(host, 'g3');
      Object.assign(this, { host, wch: q(host, '.wc-h'), cb: q(host, '.cb'), cbk: q(host, '.cbk'), pn: q(host, '.pn'), tk: q(host, '.tk'), bj: q(host, '.bj'), bm: q(host, '.bm') });
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, hs = this.hs, g3 = this.g3, host = this.host;
      const pan = A(t, C.t6 - 0.5, C.t6 - 0.0), back = A(t, C.good - 0.2, C.good + 0.6), cam = pan * (1 - back);
      camSet(this, t, [[0, 820, 540, 1.2], [C.t6 - 0.5, 820, 540, 1.2], [C.t6 + 0.1, 1330, 540, 1.15], [C.good - 0.2, 1330, 540, 1.15], [C.good + 0.6, 880, 540, 1.2]],
        [[0, 740, 600, 1.45], [C.but, 740, 600, 1.45], [C.t6 - 0.5, 1050, 620, 1.35], [C.t6 + 0.1, 1500, 620, 1.2], [C.good - 0.2, 1500, 620, 1.2], [C.good + 0.6, 1000, 620, 1.3]]);
      // board: 20 circles, 19 ticks one by one
      for (let i = 0; i < 20; i++) {
        const o = A(t, C.tw - 0.1 + i * 0.03, C.tw + 0.2 + i * 0.03); const d = q(host, '.d' + i), k = q(host, '.k' + i);
        d.setAttribute('opacity', o.toFixed(2)); if (i < 19) { const on = A(t, C.n19 - 0.9 + i * 0.045, C.n19 - 0.75 + i * 0.045); d.setAttribute('fill', on > 0.5 ? '#2B7A4B' : '#fff'); k.setAttribute('opacity', on.toFixed(2)); }
      }
      this.bj.setAttribute('opacity', A(t, C.tw - 0.2, C.tw + 0.1).toFixed(2)); this.bm.setAttribute('opacity', A(t, C.n19 - 0.2, C.n19 + 0.1).toFixed(2));
      this.wch.setAttribute('transform', 'rotate(' + (t * 22).toFixed(1) + ')');
      // owner: clipboard with "ผ่าน?" in the left hand, pen in the right, about to tick; he stops when the ticket of table six is put down
      ow.place(1000, FLOOR, { flip: -1, bob: bob(t, 0) });
      const ticking = A(t, C.almost - 0.3, C.almost + 0.6), stopped = t > C.t6 - 0.2;
      const cbh = reachW(ow, 0, 905, 650, 1); put(this.cb, cbh[0] - 8, cbh[1] - 8, 1, -4, 99, 0); this.cb.style.opacity = 1;
      const pw = stopped ? 0.55 : ticking; const ptx = 905 + 22 - 28 * pw, pty = 640 - 8 + 18 * pw;
      const ph = reachW(ow, 1, ptx, pty, 1); this.pn.setAttribute('transform', at(ph[0], ph[1]) + ' rotate(' + (-20 + 6 * Math.sin(t * 12) * (ticking > 0 && !stopped ? 1 : 0)) + ')'); this.pn.style.opacity = t > 0.6 ? 1 : 0;
      this.cbk.setAttribute('opacity', 0);
      ow.look(stopped ? 1 : -0.4, stopped ? 0.2 : 0.5); ow.face(stopped ? 'open' : (t < C.almost ? 'smile' : 'smile'), stopped ? 2 : 0, stopped ? -3 : 0);
      // head of shop: walks in from the right with the ticket of table six and sets it on the counter edge beside the owner
      const wk = A(t, C.almost + 0.1, C.t6 - 0.1), hx = mix(1760, 1230, wk), put6 = A(t, C.t6 - 0.2, C.t6 + 0.5);
      hs.place(hx, FLOOR, { flip: -1, bob: bob(t, 1) }); hs.walk(t * 9, wk > 0 && wk < 1 ? 22 : 0);
      const hh = reachW(hs, 1, hx - 95 - 60 * put6, 590 + 55 * put6, 1); hs.rest(0, 0);
      const tkx = wk >= 1 ? 1150 : hh[0] - 14, tky = wk >= 1 ? 600 : hh[1] - 18;
      put(this.tk, tkx, tky, 0.9, wk >= 1 ? -3 : 6, 99, 0); this.tk.style.opacity = t > C.almost ? 1 : 0;
      hs.look(-1, 0.3); hs.face(wk < 1 && t > C.almost ? 'flat' : 'worry', 1, 0);
      // table six: the guest still waits, eyes on the wall clock
      g3.place(1790, FLOOR, { flip: -1, bob: bob(t, 2) }); g3.rest(0, 0); g3.rest(1, 0); g3.look(-0.2 - 0.2 * Math.sin(t * 1.6), -0.9); g3.face('worry', 1, 0);
    },
  };

  // =========================================================================================== 2 goal: guests queue and are served, a ticket is written for each, ten tickets, 150 minutes, 15 on average
  CF.scenes.goal = {
    init(host, api) {
      const Tt = HEARD(api, 'goal'), W = api.W, H = api.H;
      this.C = { agree: Tt('ทีมตกลง'), ten: Tt('ไม่เกิน10', 'ไม่เกินสิบ', 'เฉลี่ยไม่เกิน'), from: Tt('ตั้งแต่เข้าคิว', 'เข้าคิว'), to: Tt('ได้อาหาร'), first: Tt('10คนแรก', 'สิบคนแรก', 'คนแรก'), sum: Tt('150', 'ร้อยห้าสิบ'), div: Tt('หารสิบ', 'หาร10'), avg: Tt('สิบห้านาที', '15นาที') };
      let tks = ''; for (let i = 0; i < 10; i++) tks += ticketTxt('k' + i, 88, 112, String(WAITS[i]), 'นาที', i === 5 ? '#F7C6BD' : '#FFF4E3', i === 5 ? '#E5402F' : '#245FA6');
      const rail = '<g class="rl"><rect x="-420" y="-8" width="840" height="16" rx="8" fill="' + INK + '"/></g>';
      const sum = '<g class="sm"><rect x="-210" y="-82" width="420" height="164" rx="18" fill="#fff" stroke="' + INK + '" stroke-width="6"/>' + T('รวม 150 นาที', 0, -26, 42, INK, 'text-anchor="middle" class="s1"') + T('÷ 10 = 15 นาที', 0, 44, 52, '#E5402F', 'text-anchor="middle" class="s2"') + '</g>';
      const note = '<g class="nt"><rect x="-120" y="-70" width="240" height="140" rx="8" fill="#FFE680" stroke="' + INK + '" stroke-width="5"/>' + T('เฉลี่ย', 0, -14, 34, INK, 'text-anchor="middle"') + T('≤ 10 นาที', 0, 38, 46, '#2B7A4B', 'text-anchor="middle"') + '</g>';
      // exits are drawn first so a guest walking away passes behind the ones still waiting
      const body = R.shopBG(0) + '<g transform="translate(1000 300)">' + rail + '</g>' + peopleAs({ g1: 'customer_a', g2: 'customer_b', g3: 'customer_c', ow: 'owner', hs: 'lead' }) + tks + sum + note + '<g transform="translate(1340 200)">' + wallClock('wc') + '</g>' + stopwatch('sw') + pen('pn', '#245FA6') + bag('b0') + bag('b1') + bag('b2');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this);
      this.ow = new R.Person(host, 'ow'); this.hs = new R.Person(host, 'hs'); this.g1 = new R.Person(host, 'g1'); this.g2 = new R.Person(host, 'g2'); this.g3 = new R.Person(host, 'g3');
      Object.assign(this, { host, sw: q(host, '.sw'), swh: q(host, '.sw-h'), pn: q(host, '.pn'), sm: q(host, '.sm'), nt: q(host, '.nt'), s1: q(host, '.s1'), s2: q(host, '.s2'), wch: q(host, '.wc-h'), bags: [q(host, '.b0'), q(host, '.b1'), q(host, '.b2')], ks: [...Array(10).keys()].map((i) => q(host, '.k' + i)) });
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, hs = this.hs, gs = [this.g1, this.g2, this.g3];
      camSet(this, t, [[0, 880, 540, 1.15], [C.first - 0.3, 880, 540, 1.15], [C.first + 0.4, 1000, 520, 1.2], [C.sum + 0.3, 1000, 480, 1.25]],
        [[0, 445, 600, 1.4], [C.ten, 445, 600, 1.4], [C.first - 0.5, 445, 600, 1.4], [C.first + 0.5, 975, 600, 1.1], [C.sum + 0.3, 975, 560, 1.1]]);   // fix2: 9:16 opens at 445/1.4 so the head of shop's head (x 735-825) is inside the frame, was 400/1.5; then wide enough for the owner (x 542) and all ten tickets (to x 1395); was 1000 at 1.2, which cut the owner at the left edge
      const PS = 430, FRONT = FLOOR, BACK = FLOOR - 24;                       // pick-up spot for guests, floor lines of the queue and of the exits
      // owner serves at the pick-up spot (faces left); before that he sticks the target note on the wall at "ไม่เกินสิบนาที"
      ow.place(600, FLOOR, { flip: -1, bob: bob(t, 0) });
      // fix2: the target note goes on the wall above head height (faces sit at y 440-560), held at arm's length to the left of the owner's face
      const NX = 410, NY = 370, NS = 0.72, up = A(t, C.ten - 1.0, C.ten - 0.5), st = A(t, C.ten - 0.5, C.ten + 0.1), down = A(t, C.ten + 0.2, C.ten + 0.7), noteDone = st >= 1;
      // serve times: guest 1 at "ได้อาหาร", guests 2 and 3 in the quick run after "สิบคนแรก"
      const serve = [C.to, C.first + 0.2, C.first + 1.0], arrive = serve.map((v) => v - 0.9), leave = serve.map((v) => v + 0.5);
      const handing = serve.map((v) => A(t, v - 0.45, v)), after = serve.map((v) => t > v);
      let owHand;
      const hi = serve.findIndex((v, i) => t > v - 0.7 && t < v + 0.3);
      if (!noteDone || hi < 0) {
        const hx = noteDone ? mix(500, 520, down) : mix(580, 500, up), hy = noteDone ? mix(462, 640, down) : mix(610, 462, up);
        const nh = reachW(ow, 1, hx, hy, 1); owHand = nh;
        put(this.nt, noteDone ? NX : mix(nh[0] - 86, NX, st), noteDone ? NY : mix(nh[1] - 78, NY, st), NS, noteDone ? -2 : mix(-6, -2, st), 99, 0); setOp(this.nt, A(t, C.ten - 0.5, C.ten - 0.35));   // appears only once the arm is up, clear of the first guest's face
        ow.rest(0, 0);
      } else { owHand = reachW(ow, 1, PS + 80, 625, 1); ow.rest(0, 0); put(this.nt, NX, NY, NS, -2, 99, 0); this.nt.style.opacity = 1; }
      ow.look(hi >= 0 ? -1 : -0.9, hi >= 0 ? 0.3 : 0.1); ow.face('smile', 0, 0);
      // the three guests: step up to the spot, take a bag from the owner's hand, then walk off to the left behind the others
      const wait = [PS - 90, PS - 200, PS - 300];
      gs.forEach((g, i) => {
        const a = A(t, arrive[i], arrive[i] + 0.7), lv = A(t, leave[i], leave[i] + 1.8);
        const start = i === 0 ? wait[0] : wait[i];
        const x = t < leave[i] ? mix(start, PS, a) : mix(PS, -160, lv);
        const walking = (a > 0 && a < 1) || (lv > 0 && lv < 1);
        g.place(x, t < leave[i] ? FRONT : BACK, { flip: t < leave[i] ? 1 : -1, bob: bob(t, 2 + i) }); g.walk(t * 10, walking ? 20 : 0);
        const h = t >= serve[i] - 0.05 && t < leave[i] + 1.9 ? reachW(g, 1, x + (t < leave[i] ? 96 : -96), 640, 1) : (g.rest(1, 0), null); g.rest(0, 0);
        g.look(t < leave[i] ? 0.9 : -0.9, 0.1); g.face(after[i] ? 'smile' : 'flat', 0, 0);
        const bg = this.bags[i]; const give = handing[i];
        if (t > serve[i] - 0.5 && t < leave[i] + 1.9) { const pos = give < 1 ? owHand : (h || [x + 96, 640]); put(bg, pos[0] + (give < 1 ? -4 : 4), pos[1] + 36, 0.8, 0, 99, 0); bg.style.opacity = 1; } else bg.style.opacity = 0;
      });
      // head of shop with the stopwatch (runs from "เข้าคิว", stops with the first serve) walks along under the rail writing the tickets
      const tw0 = C.to + 0.35, gaps = (i) => (i === 0 ? tw0 : C.first - 0.1 + (i - 1) * 0.27 + 0.1);
      const pos = (i) => 640 + i * 80 - 70;
      let idx = 0; for (let i = 0; i < 10; i++) if (t >= gaps(i)) idx = i + 1;
      const cur = Math.max(0, idx - 1), nxt = Math.min(9, idx), tt0 = gaps(cur), tt1 = idx >= 10 ? tt0 + 0.3 : gaps(nxt);
      const f = idx === 0 ? 0 : Math.min(1, (t - tt0) / Math.max(0.12, tt1 - tt0));
      const hx = idx === 0 ? mix(780, pos(0), A(t, C.from - 0.3, tw0)) : mix(pos(cur), pos(nxt), idx >= 10 ? 0 : Math.min(1, f * 1.2));
      const hX = Math.min(1330, hx) - 10;
      hs.place(hX, FLOOR, { flip: 1, bob: bob(t, 1) }); hs.walk(t * 10, (idx > 0 && idx < 10) || (idx === 0 && t > C.from) ? 14 : 0);
      // fix2: tickets hang above head height (y 315-405), so the pen writes from below: hand near y 455-470, pen tip at the ticket's lower edge
      const writing = t > tw0 - 0.2 && idx < 10; const tgt = [hX + 95, 478 - (writing ? 14 * Math.sin(Math.min(1, f) * Math.PI) : 0)];
      const hh = reachW(hs, 1, tgt[0], tgt[1] - 8, 1), lh = reachW(hs, 0, hX + 70, 640, 1);
      const runs = t > C.from && t < tw0 + 0.1; put(this.sw, lh[0] + 2, lh[1] - 30, 0.8, 0, 99, 0); this.sw.style.opacity = t > C.from - 0.4 ? 1 : 0; this.swh.setAttribute('transform', 'rotate(' + (runs ? (t - C.from) * 160 : 360 * 0.6).toFixed(0) + ')');
      this.pn.setAttribute('transform', at(hh[0], hh[1]) + ' rotate(-16)'); this.pn.style.opacity = writing ? 1 : 0;
      hs.look(0.8, -0.2); hs.face('smile', 0, 0);
      this.ks.forEach((k, i) => { const a0 = gaps(i); const o = A(t, a0, a0 + 0.12); put(k, 640 + i * 80, 360, 0.8, (i % 2 ? 1 : -1) * 1.5, t, a0 - 0.1); k.style.opacity = o.toFixed(2); });
      // wall clock: slow while the first guest waits, a time-lapse once the run of ten begins
      this.wch.setAttribute('transform', 'rotate(' + (t < C.first ? t * 14 : C.first * 14 + (t - C.first) * 150).toFixed(1) + ')');
      put(this.sm, 1000, 185, 1, 0, t, C.sum - 0.4);   // fix2: above the raised ticket rail (was 300)
      setOp(this.s1, A(t, C.sum - 0.3, C.sum)); setOp(this.s2, A(t, C.div - 0.2, C.div + 0.2));
    },
  };

  // =========================================================================================== 3 gap: 15 now, target 10, a ruler for the 5, then the name
  CF.scenes.gap = {
    init(host, api) {
      const Tt = HEARD(api, 'gap'), W = api.W, H = api.H;
      this.C = { now: Tt('ตอนนี้15', 'ตอนนี้สิบห้า', 'ตอนนี้'), tgt: Tt('เป้า10', 'เป้าสิบ', 'เป้า'), gap: Tt('ห่าง5', 'ห่างห้า', 'ห่าง'), name: Tt('GapAnalysis', 'แก๊ปอะนาลิซิส', 'แก๊ป'), where: Tt('อยู่ตรงไหน', 'วัดว่า'), goal: Tt('อยากไปถึงไหน'), same: Tt('หน่วยและวิธีวัดเดียวกัน', 'หน่วยและวิธี', 'เดียวกัน') };
      const plate = (cls, big, top, bg, fg) => '<g class="' + cls + '"><rect x="-80" y="-130" width="160" height="130" rx="14" fill="' + bg + '" stroke="' + INK + '" stroke-width="6"/>' + T(top, 0, -96, 28, '#5A6270', 'text-anchor="middle"') + T(big, 0, -34, 78, fg, 'text-anchor="middle"') + T('นาที/คน', 0, -4, 24, '#5A6270', 'text-anchor="middle"') + '</g>';
      const ruler = '<g class="rl"><rect x="-130" y="-16" width="260" height="32" rx="5" fill="#FFC21A" stroke="' + INK + '" stroke-width="5"/>' + [...Array(14).keys()].map((i) => '<path d="M' + (-117 + i * 18) + ' -16 v' + (i % 5 === 0 ? 17 : 10) + '" stroke="' + INK + '" stroke-width="3"/>').join('') + '</g>';
      const br = '<g class="br"><path d="M-130 -14 v-26 h260 v26" fill="none" stroke="#E5402F" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -40 V-130" stroke="#E5402F" stroke-width="5" stroke-dasharray="8 8"/><rect x="-110" y="-206" width="220" height="76" rx="16" fill="#fff" stroke="#E5402F" stroke-width="6"/>' + T('ห่าง 5', 0, -150, 56, '#E5402F', 'text-anchor="middle"') + '</g>';
      const body = R.shopBG(0) + plate('p15', '15', 'ตอนนี้', '#F7C6BD', '#E5402F') + plate('p10', '10', 'เป้า', '#BFE5CC', '#2B7A4B') + people('ow', 'hs') + ruler + br + '<text class="gn" x="900" y="215" text-anchor="middle" font-size="88" font-weight="700" fill="#E5402F" opacity="0">Gap Analysis</text>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this);
      this.ow = new R.Person(host, 'ow'); this.hs = new R.Person(host, 'hs');
      Object.assign(this, { host, p15: q(host, '.p15'), p10: q(host, '.p10'), rl: q(host, '.rl'), br: q(host, '.br'), gn: q(host, '.gn') });
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, hs = this.hs;
      camSet(this, t, [[0, 900, 540, 1.15], [C.gap - 0.4, 900, 540, 1.15], [C.gap + 0.4, 900, 520, 1.2]], [[0, 900, 600, 1.7], [C.gap - 0.4, 900, 600, 1.7], [C.gap + 0.4, 900, 580, 1.7]]);
      // owner between the plates: left hand sets 15 on the counter, right hand sets 10; then both hands hold the ruler between them
      ow.place(900, FLOOR, { flip: 1, bob: bob(t, 0) });
      const a1 = A(t, C.now - 0.6, C.now + 0.1), a2 = A(t, C.tgt - 0.6, C.tgt + 0.1), rl = A(t, C.gap - 0.6, C.gap + 0.1);
      const L = reachW(ow, 0, mix(840, 730, a1), mix(560, 612, a1), -1), Rr = reachW(ow, 1, mix(960, 1070, a2), mix(560, 612, a2), 1);
      put(this.p15, a1 < 1 ? L[0] : 700, a1 < 1 ? L[1] + 4 : 622, 1, a1 < 1 ? -6 : -2, 99, 0); this.p15.style.opacity = t > C.now - 0.7 ? 1 : 0;
      put(this.p10, a2 < 1 ? Rr[0] : 1100, a2 < 1 ? Rr[1] + 4 : 622, 1, a2 < 1 ? 6 : 2, 99, 0); this.p10.style.opacity = t > C.tgt - 0.7 ? 1 : 0;
      // ruler laid between the plates, bracket "ห่าง 5" above it
      const rx = 900, ry = mix(560, 640, rl);
      const lh2 = reachW(ow, 0, rx - 100, ry, -1), rh2 = reachW(ow, 1, rx + 100, ry, 1);
      this.rl.setAttribute('transform', at(rx, ry) + ' scale(' + (0.8 + 0.2 * rl).toFixed(2) + ' 1)'); this.rl.style.opacity = A(t, C.gap - 0.6, C.gap - 0.4);
      if (rl < 1 || t < C.name) { /* arms stay on the ruler */ } else ow.rest(0, 0);
      put(this.br, rx, 520, 1, 0, t, C.gap - 0.1);
      ow.look(a2 < 1 ? 0.8 : 0, a2 < 1 ? 0.5 : 0.7); ow.face('smile', 0, 0);
      // head of shop watches from the right and nods when the name comes
      hs.place(1360, FLOOR, { flip: -1, bob: bob(t, 1) }); hs.rest(0, 0); hs.rest(1, 0); hs.look(-0.9, 0.1); hs.face('smile', 0, t > C.name ? Math.sin((t - C.name) * 7) * 3 * Math.exp(-(t - C.name) * 0.8) : 0);
      const gn = A(t, C.name - 0.1, C.name + 0.4); this.gn.setAttribute('opacity', gn.toFixed(2)); this.gn.setAttribute('transform', 'translate(0 ' + (-30 * (1 - gn)).toFixed(1) + ')');
    },
  };

  // =========================================================================================== 4 clue: long waits near the pick-up rush; a clue from one day, not a cause
  CF.scenes.clue = {
    init(host, api) {
      const Tt = HEARD(api, 'clue'), W = api.W, H = api.H;
      this.C = { many: Tt('หลายใบ'), same: Tt('ตรงกับช่วงคนจอง', 'ช่วงคนจอง'), clue: Tt('เบาะแสวันเดียว', 'เบาะแส'), not: Tt('ยังไม่ใช่ข้อสรุป', 'ยังไม่ใช่'), where: Tt('ติดที่ไหน'), tmr: Tt('พรุ่งนี้'), again: Tt('ตรวจอีกครั้ง', 'อีกครั้ง') };
      const TK = [[2, 8], [6, 9], [10, 11], [14, 10], [18, 19], [20, 22], [22, 20], [25, 18], [28, 21], [32, 11], [38, 9], [44, 10], [50, 8], [55, 9]];
      let bars = ''; TK.forEach(([m, w], i) => { const x = -260 + m * 8.4, hgt = w * 9; bars += '<rect class="b' + i + '" x="' + (x - 11) + '" y="' + (112 - hgt) + '" width="22" height="' + hgt + '" rx="4" fill="' + (w >= 15 ? '#E5402F' : '#BFD6F2') + '" stroke="' + INK + '" stroke-width="3" opacity="0"/>'; });
      const board = '<g class="tl"><rect x="-300" y="-160" width="600" height="320" rx="14" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/>' + T('ช่วงเที่ยง', -280, -118, 30, '#5A6270') +
        '<rect class="bd" x="-96" y="-60" width="0" height="176" rx="6" fill="#FFE680" opacity=".75"/>' + bars + '<path d="M-270 114 H270" stroke="' + INK + '" stroke-width="5"/>' + T('11:45', -270, 146, 22, '#5A6270', 'text-anchor="middle"') + T('12:15', 0, 146, 22, '#5A6270', 'text-anchor="middle"') + T('12:45', 270, 146, 22, '#5A6270', 'text-anchor="middle"') +
        '<g class="qm" opacity="0">' + T('เบาะแส?', -10, -86, 36, '#C7791A', 'text-anchor="middle"') + '</g></g>';
      let spike = '<g class="sp"><rect x="-190" y="-8" width="380" height="14" rx="6" fill="' + INK + '"/>'; for (let i = 0; i < 4; i++) spike += ticketTxt('s' + i, 78, 100, String([21, 19, 22, 20][i]), 'นาที', '#F7C6BD', '#E5402F').replace('<g class="s' + i + '">', '<g class="s' + i + '" transform="translate(' + (-140 + i * 92) + ' 60)">'); spike += '</g>';
      const marker = '<g class="mk"><path d="M0 0 L-14 -56" stroke="#FFC21A" stroke-width="16" stroke-linecap="round"/><path d="M0 0 L-3 -12" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/></g>';
      const body = R.shopBG(0) + '<g class="tlw" transform="translate(1180 450)">' + board + '</g>' + people('ck', 'ow', 'hs') + marker + '<g class="row">' + [0, 1, 2, 3].map((i) => ticketTxt('r' + i, 78, 100, String([21, 19, 22, 20][i]), 'นาที', '#F7C6BD', '#E5402F')).join('') + '</g>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); chefHat(host);
      this.ck = new R.Person(host, 'ck'); this.ow = new R.Person(host, 'ow'); this.hs = new R.Person(host, 'hs');
      Object.assign(this, { host, bd: q(host, '.bd'), mk: q(host, '.mk'), qm: q(host, '.qm'), rows: [0, 1, 2, 3].map((i) => q(host, '.r' + i)), bars: TK.map((_, i) => q(host, '.b' + i)), tl: q(host, '.tl') });
      this.TK = TK;
    },
    render(t) {
      const C = this.C, V = this.V, ck = this.ck, ow = this.ow, hs = this.hs;
      camSet(this, t, [[0, 760, 540, 1.15], [C.same - 0.5, 760, 540, 1.15], [C.same, 1050, 520, 1.2], [C.tmr + 0.5, 1050, 520, 1.15]], [[0, 700, 620, 1.35], [C.same - 0.5, 700, 620, 1.35], [C.same, 1080, 600, 1.35], [C.tmr + 0.5, 1080, 600, 1.35]]);
      // chef lines up the tickets that waited long along the counter edge, one by one
      ck.place(540, FLOOR, { flip: 1, bob: bob(t, 0) });
      this.rows.forEach((r, i) => { const a = A(t, C.many - 0.4 + i * 0.5, C.many + 0.1 + i * 0.5); const rx = 620 + i * 96, ry = 596; put(r, rx, ry - 30 * (1 - a), 0.9, (i % 2 ? 2 : -2), 99, 0); r.style.opacity = A(t, C.many - 0.4 + i * 0.5, C.many - 0.2 + i * 0.5); });
      const cur = Math.min(3, Math.max(0, Math.floor((t - (C.many - 0.4)) / 0.5))), ca = Math.min(1, ((t - (C.many - 0.4)) / 0.5) - cur);
      const tx = 620 + cur * 96, ch = reachW(ck, 1, mix(tx - 40, tx, Math.min(1, ca * 2)), mix(560, 600, Math.min(1, ca * 2)) + (t > C.many + 1.9 ? 0 : 0), 1); ck.rest(0, 0);
      ck.look(0.9, 0.3); ck.face('flat', 0, 0);
      // owner marks the band where pick-ups arrive together on the timeline
      const m0 = A(t, C.same - 0.2, C.same + 1.6), oxm = mix(960, 1090, m0); ow.place(oxm, FLOOR, { flip: 1, bob: bob(t, 1) });
      const mx = oxm + 112, my = 540 - 14 * Math.sin(m0 * 14) * (m0 > 0 && m0 < 1 ? 1 : 0);
      const mh = reachW(ow, 1, mx, my, 1); ow.rest(0, 0); this.mk.setAttribute('transform', at(mh[0], mh[1]) + ' rotate(24)'); this.mk.style.opacity = t > C.same - 0.5 ? 1 : 0;
      this.bd.setAttribute('width', (170 * m0).toFixed(1)); this.bd.setAttribute('x', -96);
      setOp(this.qm, A(t, C.clue - 0.1, C.clue + 0.3));
      this.TK.forEach((_, i) => this.bars[i].setAttribute('opacity', A(t, C.many - 0.3 + i * 0.05, C.many + i * 0.05).toFixed(2)));
      ow.look(m0 < 1 ? 0.2 : -0.6, 0.2); ow.face(t > C.not - 0.1 ? 'flat' : 'smile', t > C.not ? 1 : 0, 0);
      // head of shop watches and writes nothing down yet: arms folded in rest pose, looking at the board, then at the owner
      hs.place(1580, FLOOR, { flip: -1, bob: bob(t, 2) }); hs.rest(0, 0); hs.rest(1, 0); hs.look(t > C.tmr ? -1 : -0.7, 0); hs.face('smile', 0, 0);
    },
  };

  // =========================================================================================== 5 team: notebook, no-shows apart from minutes waited, the stopwatch changes hands
  CF.scenes.team = {
    init(host, api) {
      const Tt = HEARD(api, 'team'), W = api.W, H = api.H;
      this.C = { split: Tt('ทีมแยกยอด', 'แยกยอด'), from: Tt('ออกจากนาที', 'ออกจาก'), lead: Tt('หัวหน้าร้านดูเรื่องคิว', 'ดูเรื่องคิว'), note: Tt('จดเวลาคู่เดิม', 'จดเวลา'), mark: Tt('ทำเครื่องหมายคิวชน', 'เครื่องหมาย'), back: Tt('กลับมาดู'), gap: Tt('ช่องว่างเปลี่ยนไหม', 'ช่องว่าง') };
      const nb = '<g class="nb"><rect x="-250" y="-130" width="500" height="260" rx="12" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><path d="M0 -130 V130" stroke="' + INK + '" stroke-width="4"/>' +
        T('คนที่ไม่มารับ', -125, -86, 32, '#5A6270', 'text-anchor="middle"') + T('นาทีที่รอ', 125, -86, 32, '#5A6270', 'text-anchor="middle"') +
        '<g class="xl" opacity="0">' + T('1 คน', -125, -10, 54, '#7B8696', 'text-anchor="middle"') + '</g><g class="xr" opacity="0"><rect x="30" y="-40" width="190" height="34" rx="6" fill="#BFD6F2" stroke="' + INK + '" stroke-width="4"/><rect x="30" y="8" width="130" height="34" rx="6" fill="#F7C6BD" stroke="' + INK + '" stroke-width="4"/>' + T('15 → ?', 125, 100, 46, '#E5402F', 'text-anchor="middle" class="gp"') + '</g>' +
        '<path class="cx" d="M-165 70 l50 50 M-115 70 l-50 50" stroke="#E5402F" stroke-width="9" stroke-linecap="round" opacity="0"/>' + '<g class="st" opacity="0">' + T('✱', 205, -4, 60, '#C7791A', 'text-anchor="middle"') + '</g></g>';
      const body = R.shopBG(0) + '<g class="nbw" transform="translate(800 540)">' + nb + '</g>' + people('ow', 'hs', 'ck') + stopwatch('sw') + pen('pn') + ticketTxt('ct', 150, 100, 'ครัว', 'เวลาครัว', '#E3F3EA', '#2B7A4B');
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body)); finish(host, this); chefHat(host);
      this.ow = new R.Person(host, 'ow'); this.hs = new R.Person(host, 'hs'); this.ck = new R.Person(host, 'ck');
      Object.assign(this, { host, ct: q(host, '.ct'), sw: q(host, '.sw'), swh: q(host, '.sw-h'), pn: q(host, '.pn'), xl: q(host, '.xl'), xr: q(host, '.xr'), st: q(host, '.st'), nbw: q(host, '.nbw'), gp: q(host, '.gp') });
    },
    render(t) {
      const C = this.C, V = this.V, ow = this.ow, hs = this.hs, ck = this.ck;
      camSet(this, t, [[0, 900, 540, 1.2], [C.back - 0.4, 900, 540, 1.2], [C.back + 0.3, 820, 500, 1.55]], [[0, 800, 600, 1.4], [C.mark - 0.5, 800, 600, 1.4], [C.mark + 0.3, 980, 600, 1.3], [C.back - 0.4, 980, 600, 1.3], [C.back + 0.3, 1000, 570, 1.45]]);   // 9:16 push-in ends on the notebook, the head of shop and the chef (x 1250) whole; was 880, which cut the chef in half
      setOp(this.xl, A(t, C.split - 0.1, C.split + 0.3)); setOp(this.xr, A(t, C.from - 0.1, C.from + 0.3));
      this.nbw.setAttribute('transform', 'translate(800 540)');
      q(this.host, '.cx').setAttribute('opacity', A(t, C.split + 0.2, C.split + 0.6).toFixed(2));
      setOp(this.st, A(t, C.mark + 0.4, C.mark + 0.7));
      // stopwatch: owner holds it, passes it to the head of shop when she takes the queue
      const pass = A(t, C.lead - 0.5, C.lead + 0.3), ox = 470, hx = 1130;
      ow.place(ox, FLOOR, { flip: 1, bob: bob(t, 0) }); hs.place(hx, FLOOR, { flip: -1, bob: bob(t, 1) });
      const oh = reachW(ow, 1, mix(ox + 60, ox + 125, pass), 640 - 20 * Math.sin(pass * 3.14), 1); ow.rest(0, 0);
      const hh = reachW(hs, 1, hx - 120, 600, 1), hl = reachW(hs, 0, hx - 70, 640, 1);
      const handed = t > C.lead + 0.3;
      const swp = handed ? hl : oh; put(this.sw, swp[0] + (handed ? 2 : 8), swp[1] - 32, 0.8, 0, 99, 0); this.sw.style.opacity = 1; this.swh.setAttribute('transform', 'rotate(' + (t * 80).toFixed(0) + ')');
      // her pen on the notebook: writes the minutes, then marks the collision queue
      const wr = t > C.note - 0.3 ? 1 : 0, px = mix(840, 960, A(t, C.note - 0.2, C.mark + 0.8)), py = 600 + 5 * Math.sin(t * 13) * wr;
      reachW(hs, 1, px, py, 1); this.pn.setAttribute('transform', at(px, py) + ' rotate(18)'); this.pn.style.opacity = t > C.note - 0.4 ? 1 : 0;
      ow.look(0.5, 0.3); ow.face('smile', 0, 0); hs.look(-0.8, 0.5); hs.face(t > C.lead ? 'smile' : 'flat', 0, 0);
      // chef points at the time of his own ticket (kitchen minutes), looking at the same page as the others
      const cw = A(t, C.mark - 0.6, C.mark + 0.1); ck.place(mix(1420, 1250, cw), FLOOR, { flip: -1, bob: bob(t, 2) }); ck.walk(t * 9, cw > 0 && cw < 1 ? 18 : 0);
      const ch = reachW(ck, 1, mix(1420, 1250, cw) - 112, 590, 1); ck.rest(0, 0); put(this.ct, ch[0] - 40, ch[1] - 6, 0.85, -4, 99, 0); this.ct.style.opacity = t > C.mark - 0.7 ? 1 : 0;
      ck.look(-0.9, 0.35); ck.face('flat', 0, 0);
    },
  };

  // =========================================================================================== 6 close: two-slot pick-up card against a stove; the bank card stays in the owner's hand
  CF.scenes.close = {
    init(host, api) {
      const Tt = HEARD(api, 'close'), W = api.W, H = api.H;
      this.C = { again: Tt('ถ้าคิวชนกันอีก', 'คิวชนกัน'), split: Tt('แบ่งรอบรับ', 'แบ่งรอบ'), stove: Tt('ซื้อเตาเพิ่ม', 'เตาเพิ่ม'), one: Tt('ทางหนึ่ง'), tmr: Tt('พรุ่งนี้เปลี่ยนได้', 'พรุ่งนี้'), hard: Tt('ถอยยาก', 'ติดตั้งแล้ว'), wrong: Tt('ถ้าเลือกผิด'), undo: Tt('ย้อนกลับยังไง', 'ย้อนกลับ'), nm: Tt('เข็มทิศ') };
      const slotCard = '<g class="sc"><rect x="-110" y="-84" width="220" height="168" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="6"/><rect x="-96" y="-70" width="92" height="140" rx="8" fill="#BFE5CC"/><rect x="4" y="-70" width="92" height="140" rx="8" fill="#FFE680"/>' + T('รอบ 1', -50, 6, 28, INK, 'text-anchor="middle"') + T('รอบ 2', 50, 6, 28, INK, 'text-anchor="middle"') + '</g>';
      const stoveP = '<g class="sv"><rect x="-96" y="-120" width="192" height="120" rx="12" fill="#8E99A8" stroke="' + INK + '" stroke-width="6"/>' + [-52, 52].map((x) => '<circle cx="' + x + '" cy="-92" r="26" fill="#2B3240" stroke="' + INK + '" stroke-width="4"/>').join('') + [-52, 0, 52].map((x) => '<circle cx="' + x + '" cy="-34" r="11" fill="#E6EBF0" stroke="' + INK + '" stroke-width="3"/>').join('') + '<g transform="translate(70 -130) rotate(10)"><rect x="-44" y="-30" width="88" height="56" rx="8" fill="#FFF4E3" stroke="' + INK + '" stroke-width="5"/>' + T('ราคา', 0, 8, 30, '#E5402F', 'text-anchor="middle"') + '</g></g>';
      const bank = '<g class="bk"><rect x="-44" y="-28" width="88" height="56" rx="8" fill="#245FA6" stroke="' + INK + '" stroke-width="5"/><rect x="-34" y="-10" width="22" height="16" rx="3" fill="#FFC21A"/></g>';
      const reader = '<g class="rd"><rect x="-44" y="-86" width="88" height="86" rx="10" fill="#2B3240" stroke="' + INK + '" stroke-width="5"/><rect x="-32" y="-74" width="64" height="26" rx="4" fill="#BFE5CC"/><rect x="-36" y="-34" width="72" height="12" rx="4" fill="#5A6270"/></g>';
      const body = R.shopBG(0) + '<g transform="translate(1000 622)">' + reader + '</g>' + people('hs', 'ow', 'by') + slotCard + stoveP + bank + '<text class="qm" x="1000" y="330" text-anchor="middle" font-size="110" font-weight="700" fill="#E5402F" opacity="0">?</text>';
      host.insertAdjacentHTML('beforeend', sec(this, W, H, body) + '<div class="endc" style="position:absolute;inset:0;background:rgba(243,238,228,.94);opacity:0"></div>' + siteBlock(this.V)); finish(host, this);
      this.hs = new R.Person(host, 'hs'); this.ow = new R.Person(host, 'ow'); this.by = new R.Person(host, 'by');
      Object.assign(this, { host, sc: q(host, '.sc'), sv: q(host, '.sv'), bk: q(host, '.bk'), qm: q(host, '.qm'), endc: q(host, '.endc'), h: q(host, '.ec-h'), name: q(host, '.cl-name'), url: q(host, '.cl-url'), org: q(host, '.cl-org'), ai: q(host, '.cl-ai') });
    },
    render(t) {
      const C = this.C, V = this.V, hs = this.hs, ow = this.ow, by = this.by;
      camSet(this, t, [[0, 1000, 540, 1.1], [C.wrong - 0.5, 1000, 540, 1.1], [C.wrong, 1000, 510, 1.3], [C.undo + 0.8, 1000, 510, 1.3]], [[0, 1000, 600, 1.2], [C.wrong - 0.5, 1000, 600, 1.2], [C.wrong, 1000, 580, 1.35]]);
      // three at the counter: head of shop (left) with the pick-up card, owner (middle) with his bank card above the reader, buyer (right) with the stove
      hs.place(700, FLOOR, { flip: 1, bob: bob(t, 0) }); ow.place(1000, FLOOR, { flip: 1, bob: bob(t, 1) }); by.place(1310, FLOOR, { flip: -1, bob: bob(t, 2) });
      const show1 = A(t, C.split - 0.5, C.split + 0.1), show2 = A(t, C.stove - 0.5, C.stove + 0.1);
      const sh = reachW(hs, 1, mix(700, 810, show1), mix(700, 560, show1), 1); hs.rest(0, 0);
      put(this.sc, sh[0] + 52, sh[1] - 6, 0.82, -4, 99, 0); this.sc.style.opacity = t > C.split - 0.6 ? 1 : 0;
      const bh = reachW(by, 1, mix(1310, 1200, show2), mix(700, 580, show2), 1); by.rest(0, 0);
      put(this.sv, bh[0] - 62, bh[1] + 112, 0.85, 3, 99, 0); this.sv.style.opacity = t > C.stove - 0.6 ? 1 : 0;
      // owner: card moves toward the reader, hesitates, pulls back at "ถ้าเลือกผิด"
      const toward = A(t, C.hard - 0.3, C.hard + 0.7), back = A(t, C.wrong - 0.1, C.wrong + 0.5), reach = toward * (1 - back);
      const bkh = reachW(ow, 1, mix(1075, 1010, reach), mix(580, 590, reach) , 1); ow.rest(0, 0);
      put(this.bk, bkh[0] + 6, bkh[1] - 4, 0.8, -8, 99, 0); this.bk.style.opacity = 1;
      const look = t < C.stove ? 0 : (t < C.hard ? 1 : 0.2);
      ow.look(t < C.split - 0.3 ? 0.5 : (t < C.stove - 0.3 ? -0.9 : (t < C.hard ? 0.9 : 0.6)), 0.2); ow.face(t > C.wrong ? 'worry' : 'flat', t > C.wrong ? 2 : 0, t > C.wrong ? -4 : 0);
      hs.look(0.8, 0.2); hs.face('smile', 0, 0); by.look(-0.8, 0.2); by.face('smile', 0, 0);
      setOp(this.qm, A(t, C.undo - 0.2, C.undo + 0.3) * (1 - A(t, C.nm - 0.6, C.nm - 0.2)));
      this.qm.setAttribute('transform', 'translate(0 ' + (6 * Math.sin(t * 5)).toFixed(1) + ')');
      endCard(this, t, C.nm);
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
