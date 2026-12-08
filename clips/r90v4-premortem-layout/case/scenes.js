/* Pre-mortem, episode 17 — LAYOUT-FOCUS v1 (same voice and script as review-character-v1-fix2; only the picture is redesigned, following the EP16 layout-focus
   direction the user approved). Flat screen coordinates, no camera, no shop backdrop, one focus per beat.
   9:16  the main point sits mid-screen and the story runs top to bottom, one cause or action at a time.
   16:9  left / right pairs: today vs the imagined future, the feared cause vs its effect, the signal vs the response; the pair being spoken about is lit.
   People (locked central cast: owner, lead, chef, buyer; pickup customers customer_a/b/c; diners diner_a/b) appear only while they write, act or react.
   Imagined things carry a dashed frame or a dashed "สมมติ" tag (never a greyed-out owner). No invented numbers: no amounts, no threshold or waiting
   target values; 6 months is imagined; booked is never shown as picked up. Cues are spoken words (HEARD). */
(() => {
  const L = window.L27, { CF, K, R, S, INK, seg, lerp, sg, put, HEARD, svgOpen, q } = L;
  const PERSON = R.personSVG, CAST = window.CAST;
  const RED = '#E5402F', GREEN = '#2B7A4B', BLUE = '#245FA6', ORANGE = '#C7791A', GREY = '#8A8F99', MUTE = '#5A6270', TEAL = '#2A9D8F', PAPER = '#FFFDF6', YEL = '#FFE680';
  const ROLES = [['lead', 'หน้าร้าน', GREEN, '#BFE5CC'], ['chef', 'ครัว', INK, '#FFE680'], ['buyer', 'จัดซื้อ', TEAL, '#BFE3DF']];
  // ---------------------------------------------------------------- drawing helpers (origin of every piece = its visual centre unless noted)
  const G = (cls, inner) => '<g class="' + cls + '" style="opacity:0">' + inner + '</g>';
  const g = (cls, inner, tr) => '<g class="' + cls + '"' + (tr ? ' transform="' + tr + '"' : '') + '>' + inner + '</g>';
  const at = (x, y, r, s) => 'translate(' + x + ' ' + y + ')' + (r ? ' rotate(' + r + ')' : '') + (s ? ' scale(' + s + ')' : '');
  const TX = (str, fs, fill, anchor, x, y) => '<text x="' + (x || 0) + '" y="' + ((y || 0) + fs * 0.35).toFixed(1) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + fs + '" font-weight="700" fill="' + (fill || INK) + '">' + str + '</text>';
  const RC = (x, y, w, h, fill, sw, rx, extra) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx === undefined ? 12 : rx) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw === undefined ? 6 : sw) + '"' + (extra || '') + '/>';
  const RCc = (w, h, fill, sw, rx, extra) => RC(-w / 2, -h / 2, w, h, fill, sw, rx, extra);
  const PA = (d, stroke, sw, fill, extra) => '<path d="' + d + '" stroke="' + (stroke || INK) + '" stroke-width="' + (sw || 6) + '" fill="' + (fill || 'none') + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  const GT = (cls, str, fs, fill, anchor) => G(cls, TX(str, fs, fill, anchor));
  const tw = (str, fs) => str.replace(/[ัิ-ฺ็-๎]/g, '').length * fs * 0.58;
  // a pill: solid (white text) or dashed (grey text, for "imagined")
  const PILL = (str, fs, col, dashed) => { const w = tw(str, fs) + fs * 1.3, h = fs * 1.6; return '<rect x="' + (-w / 2).toFixed(1) + '" y="' + (-h / 2) + '" width="' + w.toFixed(1) + '" height="' + h + '" rx="' + h / 2 + '" fill="' + (dashed ? 'rgba(255,255,255,.75)' : col) + '" stroke="' + (dashed ? col : INK) + '" stroke-width="5"' + (dashed ? ' stroke-dasharray="14 9"' : '') + '/>' + TX(str, fs, dashed ? col : '#fff'); };
  // a one-line phrase whose second part fades in later (tspans keep the line centred where it ends up)
  const LINE = (cls, a, b, fs, fill) => G(cls, '<text text-anchor="middle" y="' + (fs * 0.35).toFixed(1) + '" font-size="' + fs + '" font-weight="700" fill="' + (fill || INK) + '"><tspan class="' + cls + 'a">' + a + '</tspan><tspan class="' + cls + 'b" fill-opacity="0">' + b + '</tspan></text>');
  const pl = (el, x, y, s, r) => el.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + (s || 1).toFixed(3) + ') rotate(' + (r || 0) + ')');
  const vis = (el, v) => { el.style.opacity = Math.max(0, Math.min(1, v)).toFixed(2); };
  const pop = (el, x, y, s, r, t, t0) => put(el, x, y, s || 1, r || 0, t, t0);
  const out = (el, t, a, b) => { el.style.opacity = (+el.style.opacity * (1 - seg(t, a, b))).toFixed(2); };
  const dim = (el, f) => { el.style.opacity = (+el.style.opacity * f).toFixed(2); };
  const win = (t, a, b, f) => { f = f || 0.3; return seg(t, a, a + f) * (1 - seg(t, b - f, b)); };
  const txt = (el, xy, t, t0, t1) => { pop(el, xy[0], xy[1], 1, 0, t, t0); if (t1 !== undefined) out(el, t, t1 - 0.25, t1); };
  const panel = (el, p, v) => { pl(el, p[0], p[1], p[2] || 1, 0); vis(el, v); };
  const bobv = (t, k) => Math.sin(t * 2.1 + k) * 2.5;
  const person = (host, k) => new R.Person(host, k);
  const standP = (p, x, y, s, flip, t, k, v) => { p.place(x, y, { s, flip, bob: bobv(t, k || 0) }); p.walk(0, 0); L.rest(p, 0); p.show(v === undefined ? 1 : v); };
  const mount = (self, host, W, H, body, extra) => { host.insertAdjacentHTML('beforeend', svgOpen(self, W, H, body) + (extra || '')); self.svg = q(host, 'svg.w'); self.host = host; };
  const grab = (self, host, list) => list.forEach((c) => (self[c] = q(host, '.' + c)));
  const fillOp = (host, cls, v) => q(host, '.' + cls).setAttribute('fill-opacity', Math.max(0, Math.min(1, v)).toFixed(2));
  const ang = (a, r) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)];
  // ---------------------------------------------------------------- props
  const SLIP = (w, h, col) => RCc(w, h, PAPER, 4, 8) + RC(-w / 2, -h / 2, w, h * 0.28, col || BLUE, 4, 8) + PA('M' + (-w * 0.3) + ' ' + (h * 0.06) + ' H' + (w * 0.3) + ' M' + (-w * 0.3) + ' ' + (h * 0.27) + ' H' + (w * 0.1), INK, 4, 'none', ' opacity=".4"');
  const FBOX = (w, slip) => { const h = w * 0.6; return '<path d="M' + (-w / 2) + ' ' + (-h / 2) + ' H' + (w / 2) + ' L' + (w * 0.42) + ' ' + (h / 2) + ' H' + (-w * 0.42) + ' Z" fill="#E2B57A" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' + RC(-w / 2 - 6, -h / 2 - 14, w + 12, 20, '#D9A86C', 5, 6) + (slip ? '<g transform="translate(0 ' + (h * 0.1) + ') rotate(-6)">' + SLIP(w * 0.46, h * 0.5, BLUE) + '</g>' : ''); };
  const SHEET = (w, h, n) => { let s = RCc(w, h, PAPER, 6, 14) + RC(-w / 2, -h / 2, w, h * 0.15, BLUE, 6, 14); const top = -h / 2 + h * 0.22, dy = h * 0.72 / n;
    for (let i = 0; i < n; i++) { const y = top + dy * (i + 0.5); s += RC(-w / 2 + 20, y - 15, 30, 30, '#fff', 4, 6) + PA('M' + (-w / 2 + 25) + ' ' + y + ' l8 9 l15 -18', GREEN, 6) + PA('M' + (-w / 2 + 66) + ' ' + y + ' H' + (w / 2 - 22), INK, 5, 'none', ' opacity=".35"'); }
    return s; };
  const BOOK = (w, h) => RC(-w / 2 - 12, -h / 2 - 10, w + 24, h + 20, RED, 6, 14) + RC(-w / 2, -h / 2, w / 2, h, '#fff', 5, 6) + RC(0, -h / 2, w / 2, h, '#fff', 5, 6) +
    PA('M' + (-w / 2 + 20) + ' ' + (-h * 0.25) + ' H-20 M' + (-w / 2 + 20) + ' ' + (-h * 0.05) + ' H-20 M' + (-w / 2 + 20) + ' ' + (h * 0.15) + ' H' + (-w * 0.2), INK, 5, 'none', ' opacity=".35"') +
    '<path d="M' + (w * 0.2) + ' 0 L' + (w * 0.3) + ' ' + (h * 0.12) + ' L' + (w / 2 - 16) + ' ' + (h * 0.34) + ' V0 Z" fill="#F7C6BD"/>' + PA('M14 0 H' + (w / 2 - 12), MUTE, 4, 'none', ' stroke-dasharray="10 8"') +
    PA('M18 ' + (-h * 0.3) + ' L' + (w * 0.13) + ' ' + (-h * 0.16) + ' L' + (w * 0.3) + ' ' + (h * 0.12) + ' L' + (w / 2 - 16) + ' ' + (h * 0.34), RED, 8);
  const PHONE = (cls, w, h, label) => { const sx = -w / 2 + 18, sw = w - 36, sy = -h / 2 + 44, sh = h - 96, gw = (sw - 40) / 3; let s = RCc(w, h, INK, 0, 40) + RC(sx, sy, sw, sh, '#F4F7F2', 0, 18) + RC(-30, -h / 2 + 16, 60, 10, '#3A4258', 0, 5);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = sx + 20 + c * gw, y = sy + 26 + r * 74; s += RC(x, y, gw - 8, 62, '#BFE5CC', 4, 10) + PA('M' + (x + gw / 2 - 18) + ' ' + (y + 32) + ' l10 11 l18 -22', GREEN, 6); }
    return g(cls, s + g(cls + 'b', RC(sx + 20, sy + sh - 110, sw - 40, 84, GREEN, 5, 22) + TX(label || 'เปิดรับจอง', 38, '#fff', 'middle', 0, sy + sh - 68)) + '<circle class="' + cls + 'r" cx="0" cy="' + (sy + sh - 68) + '" r="60" fill="none" stroke="' + YEL + '" stroke-width="10" style="opacity:0"/>'); };
  // a pointing hand, origin = the fingertip, pointing up (rotate to aim)
  const HAND = (cls, sleeve, skin) => g(cls, RC(-48, 168, 96, 460, sleeve, 6, 34) + RC(-54, 160, 108, 40, sleeve, 6, 16) + RC(-42, 86, 84, 96, skin, 5, 32) + RC(16, 104, 30, 54, skin, 5, 15, ' transform="rotate(-24 31 131)"') + RC(-13, 0, 28, 118, skin, 5, 14));
  const CLOCK = (cls, r, aT) => { let s = '<circle r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="8"/>';
    if (aT) { const p = ang(aT, r - 6), pi = ang(aT, r - 34), po = ang(aT, r + 18); s += '<path d="M0 0 L0 ' + (-(r - 6)) + ' A' + (r - 6) + ' ' + (r - 6) + ' 0 ' + (aT > 180 ? 1 : 0) + ' 1 ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ' Z" fill="#DDF0E4"/>' + PA('M' + pi[0].toFixed(1) + ' ' + pi[1].toFixed(1) + ' L' + po[0].toFixed(1) + ' ' + po[1].toFixed(1), RED, 12); }
    else s += '<path class="' + cls + 'w" d="M0 0" fill="#F8E7CC"/>';
    for (let i = 0; i < 12; i++) { const a = ang(i * 30, r - 12), b = ang(i * 30, r - (i % 3 ? 22 : 30)); s += PA('M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1), INK, i % 3 ? 4 : 7); }
    return s + '<g class="' + cls + 'h">' + PA('M0 14 V' + (-(r - 30)), INK, 11) + '</g><circle r="11" fill="' + INK + '"/>'; };
  const clockSet = (host, cls, a, over) => { const h = q(host, '.' + cls + 'h'); h.setAttribute('transform', 'rotate(' + a.toFixed(1) + ')'); h.firstChild.setAttribute('stroke', over ? RED : INK); };
  const sweepSet = (host, cls, r, a) => { const w = q(host, '.' + cls + 'w'); if (a < 1) { w.setAttribute('d', 'M0 0'); return; } const p = ang(Math.min(a, 359.9), r - 6); w.setAttribute('d', 'M0 0 L0 ' + (-(r - 6)) + ' A' + (r - 6) + ' ' + (r - 6) + ' 0 ' + (a > 180 ? 1 : 0) + ' 1 ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ' Z'); };
  const RAIN = (cls) => g(cls, '<path d="M-110 20 Q-150 -36 -80 -50 Q-64 -116 12 -100 Q88 -130 116 -62 Q172 -48 140 20 Z" fill="#B9C6D6" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/><g class="' + cls + 'd">' + [...Array(10)].map(() => PA('M0 0 l-9 28', '#4E89C4', 7)).join('') + '</g>');
  const rainSet = (host, cls, t, len) => q(host, '.' + cls + 'd').querySelectorAll('path').forEach((p, i) => { const y = 40 + ((t * 380 + i * 71) % len), x = -120 + i * 27; p.setAttribute('transform', 'translate(' + (x - (y - 40) * 0.25).toFixed(1) + ' ' + y.toFixed(1) + ')'); p.style.opacity = (1 - (y - 40) / len).toFixed(2); });
  const GHOST = (w, h) => '<rect x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + h + '" rx="' + w * 0.45 + '" fill="rgba(255,255,255,.35)" stroke="' + GREY + '" stroke-width="7" stroke-dasharray="20 12"/>' + TX('?', 76, GREY, 'middle', 0, -h * 0.55);
  const MENU = (w, h) => RCc(w, h, '#fff', 6, 18) + '<path d="M-80 ' + (-h * 0.2) + ' H80 Q76 ' + (-h * 0.2 + 74) + ' 0 ' + (-h * 0.2 + 80) + ' Q-76 ' + (-h * 0.2 + 74) + ' -80 ' + (-h * 0.2) + ' Z" fill="#F4EBDD" stroke="' + INK + '" stroke-width="6"/>' +
    '<path d="M-64 ' + (-h * 0.2) + ' Q0 ' + (-h * 0.2 - 44) + ' 64 ' + (-h * 0.2) + '" fill="#E2B57A" stroke="' + INK + '" stroke-width="5"/>' + g('mt', RC(-w * 0.36, h * 0.12, w * 0.72, h * 0.24, YEL, 5, 16) + TX('฿', 58, INK, 'middle', -w * 0.2, h * 0.24) + PA('M' + (-w * 0.04) + ' ' + (h * 0.24) + ' H' + (w * 0.24), INK, 16));
  const RECEIPT = (cls, w, h) => { let z = 'M' + (-w / 2) + ' ' + (-h / 2) + ' H' + (w / 2) + ' V' + (h / 2); const n = 8; for (let i = 0; i < n; i++) z += ' L' + (w / 2 - (i + 0.5) * w / n) + ' ' + (h / 2 - 16) + ' L' + (w / 2 - (i + 1) * w / n) + ' ' + (h / 2); z += ' Z';
    return g(cls, '<path d="' + z + '" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>' + TX('฿', 52, INK, 'middle', -w * 0.28, -h * 0.36) + PA('M' + (-w * 0.08) + ' ' + (-h * 0.36) + ' H' + (w * 0.34), INK, 5, 'none', ' opacity=".4"') +
      PA('M' + (-w * 0.36) + ' ' + (h * 0.34) + ' H' + (w * 0.36), INK, 5) + '<rect class="' + cls + 'r" x="' + (-w * 0.2) + '" y="0" width="' + (w * 0.26) + '" height="0" fill="#F7C6BD" stroke="' + RED + '" stroke-width="6"/>' +
      g(cls + 'u', PA('M0 40 V-40 M-26 -14 L0 -40 L26 -14', RED, 12), at(w * 0.27, h * 0.05)) ); };
  const receiptSet = (host, cls, h, u) => { const r = q(host, '.' + cls + 'r'), hh = lerp(h * 0.12, h * 0.56, u); r.setAttribute('y', (h * 0.34 - hh).toFixed(1)); r.setAttribute('height', hh.toFixed(1)); };
  const GAUGE = (cls, w, h, th) => g(cls, RCc(w, h, '#fff', 6, 18) + '<rect class="' + cls + 'f" x="' + (-w / 2 + 12) + '" width="' + (w - 24) + '" y="0" height="0" rx="10" fill="' + GREEN + '"/>' + PA('M' + (-w / 2 - 30) + ' ' + th + ' H' + (w / 2 + 30), RED, 8, 'none', ' stroke-dasharray="18 12"') + TX('กำไร', 56, INK, 'middle', 0, -h / 2 - 50) + TX('เกณฑ์', 48, RED, 'start', w / 2 + 40, th));
  const gaugeSet = (host, cls, h, u, th) => { const f = q(host, '.' + cls + 'f'), top = h / 2 - 12 - u * (h - 24); f.setAttribute('y', top.toFixed(1)); f.setAttribute('height', (h / 2 - 12 - top).toFixed(1)); f.setAttribute('fill', top > th ? RED : GREEN); };
  const POSTER = (cls, w, h) => g(cls, RCc(w, h, '#FFF4E3', 6, 14) + RC(-w / 2, -h / 2, w, h * 0.2, ORANGE, 6, 14) + TX('฿', h * 0.34, INK, 'middle', 0, -h * 0.02) + PA('M' + (-w * 0.3) + ' ' + (h * 0.26) + ' H' + (w * 0.3) + ' M' + (-w * 0.3) + ' ' + (h * 0.38) + ' H' + (w * 0.1), INK, 5, 'none', ' opacity=".35"') +
    g(cls + 'p', '<circle r="' + (w * 0.3) + '" fill="#fff" stroke="' + INK + '" stroke-width="6"/>' + RC(-w * 0.12, -w * 0.14, w * 0.08, w * 0.28, INK, 0, 4) + RC(w * 0.04, -w * 0.14, w * 0.08, w * 0.28, INK, 0, 4), 'translate(' + (w * 0.32) + ' ' + (-h * 0.34) + ')'));
  const TBL = (w) => RC(-w / 2 + 14, 6, w - 28, 150, '#D9AC7A', 6, 8) + RC(-w / 2, -18, w, 28, '#B98B5E', 6, 8);
  const PLATE = (food) => '<ellipse rx="50" ry="13" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' + (food ? '<path d="M-30 -5 Q0 -40 30 -5 Z" fill="#E2B57A" stroke="' + INK + '" stroke-width="4"/>' : '');
  const TRAYB = (w, label, fs) => (label ? TX(label, fs, INK, 'middle', 0, -165) : '') + RC(-w / 2 + 10, -70, w - 20, 70, '#B39C7A', 0, 8);
  const TRAYF = (w) => RC(-w / 2, -26, w, 86, '#C9B79A', 6, 12);
  const NOTE = (k) => { const f = ROLES[k][3]; let p = '';
    if (k === 0) p = '<g transform="translate(0 -34) scale(.62)">' + RAIN('x').replace('class="xd"', '') + '</g>' + PA('M-60 4 l-8 22 M-20 4 l-8 22 M20 4 l-8 22 M60 4 l-8 22', '#4E89C4', 6) + '<g transform="translate(0 70)">' + FBOX(96, true) + '</g>';
    if (k === 1) p = [-1, 0, 1].map((i) => '<g transform="' + at(-30 + i * 34, -20, i * 10) + '">' + SLIP(80, 56, BLUE) + '</g>').join('') + '<g transform="translate(52 52) scale(.8)">' + CLOCK('nx', 44, 0).replace('<g class="nxh">', '<g class="nxh" transform="rotate(130)">') + '</g>';
    if (k === 2) p = '<g transform="translate(-36 4) scale(.5)">' + RECEIPT('ny', 180, 240).replace('height="0"', 'height="120" y="-38"') + '</g><g transform="translate(52 -40)">' + PA('M0 30 V-30 M-20 -10 L0 -30 L20 -10', RED, 10) + '</g>';
    return RCc(230, 230, f, 5, 8) + '<path d="M115 75 L75 115 L115 115 Z" fill="rgba(0,0,0,.1)"/>' + p; };
  const OWNERSKIN = CAST.owner.skin;

  // =========================================================================================== 1 open: "imagine the plan failed", before today's start
  CF.scenes.open = {
    init(host, api) {
      const T = HEARD(api, 'open'), W = api.W, H = api.H, V = H > W;
      this.C = { full: T('ยอดจองเต็ม'), loss: T('แต่ร้านขาดทุน', 'ขาดทุน'), sup: T('สมมติอีกหกเดือน', 'สมมติ'), today: T('ก่อนเริ่มวันนี้', 'ก่อนเริ่ม'), listen: T('ลองฟัง'), crash: T('แผนพัง') };
      const fw = 820, fh = 640, lab = 'สมมติอีก 6 เดือน', lfs = 54, lw = tw(lab, lfs) + lfs * 1.3;
      const body = G('td', g('tg', PILL('วันนี้', 58, BLUE), at(0, -350)) + PHONE('ph', 300, 540) + HAND('hd', BLUE, OWNERSKIN)) +
        G('fu', '<rect x="' + -fw / 2 + '" y="' + -fh / 2 + '" width="' + fw + '" height="' + fh + '" rx="34" fill="rgba(255,255,255,.4)" stroke="' + GREY + '" stroke-width="8" stroke-dasharray="22 14"/>' +
          '<g transform="translate(' + (-fw / 2 + 36 + lw / 2).toFixed(1) + ' ' + -fh / 2 + ')">' + '<rect x="' + (-lw / 2).toFixed(1) + '" y="' + (-lfs * 0.8) + '" width="' + lw.toFixed(1) + '" height="' + lfs * 1.6 + '" rx="' + lfs * 0.8 + '" fill="' + GREY + '"/>' + TX(lab, lfs, '#fff') + '</g>' +
          '<g transform="' + at(-250, -120, -4) + '">' + SHEET(200, 280, 6) + '</g>' + RC(-380, 196, 520, 26, '#B98B5E', 6, 8) + RC(-360, 222, 18, 86, INK, 0, 4) + RC(100, 222, 18, 86, INK, 0, 4) +
          [[-300, 148], [-170, 148], [-40, 148], [-235, 74], [-105, 74]].map(([x, y]) => '<g transform="translate(' + x + ' ' + y + ')">' + FBOX(120, true) + '</g>').join('') + PERSON('fl', CAST.lead) + g('bk', BOOK(200, 130))) +
        GT('s1', 'สมมติว่าแผนพัง', V ? 104 : 92, INK) + GT('s2', 'ก่อนเริ่มวันนี้', V ? 104 : 92, INK);
      mount(this, host, W, H, body); this.fl = person(host, 'fl'); grab(this, host, ['td', 'tg', 'ph', 'hd', 'fu', 'bk', 's1', 's2']);
    },
    render(t) {
      const C = this.C, V = this.V, tB = C.loss - 0.2, tC = C.today - 0.15;
      const P = V ? { td: [540, 880, 1.35], fu: [540, 880, 1.18], s1: [540, 1590], s2: [540, 1590] } : { td: [470, 590, 1], fu: [1400, 560, 1], s1: [1400, 990], s2: [470, 150] };
      panel(this.td, P.td, V ? seg(t, 0, 0.3) * (1 - win(t, tB, tC + 0.1, 0.3)) : seg(t, 0, 0.3) * lerp(1, 0.4, win(t, tB, tC, 0.3)));
      panel(this.fu, P.fu, V ? win(t, tB, tC, 0.3) : seg(t, tB, tB + 0.35) * lerp(1, 0.35, seg(t, tC, tC + 0.3)));
      vis(this.tg, 1 - seg(t, tC - 0.2, tC + 0.1));
      // the owner's finger hovers over "open booking" (never presses), then draws back to listen
      const hin = sg(t, 0.1, 0.8), w = sg(t, C.listen - 0.1, C.listen + 0.6);
      pl(this.hd, lerp(lerp(300, 46, hin), V ? 260 : 250, w), lerp(lerp(520, 176, hin), V ? 860 : 300, w) + Math.sin(t * 3) * 5 * (1 - w), 1, lerp(-38, -26, w));
      // imagined: the lead stands by uncollected boxes holding the red profit book (line under zero)
      standP(this.fl, 300, 300, 0.85, -1, t, 1, 1); const hb = this.fl.reach(1, 80, -186, 1); this.fl.reach(0, 30, -150, 1); this.fl.look(0.9, 0.6); this.fl.face('worry', 1, 0);
      pl(this.bk, hb[0] - 36, hb[1] - 26, 1, -6);
      txt(this.s1, P.s1, t, C.sup - 0.1, tC); txt(this.s2, P.s2, t, tC);
    },
  };

  // =========================================================================================== 2 silent: write alone first, one role at a time; the owner holds back
  CF.scenes.silent = {
    init(host, api) {
      const T = HEARD(api, 'silent'), W = api.W, H = api.H, V = H > W;
      this.C = { all: T('ทีมให้แต่ละคน', 'แต่ละคน'), write: T('เขียนเงียบ'), talk: T('ก่อนคุย'), r0: T('หน้าร้าน'), r1: T('ครัว'), r2: T('จัดซื้อ'), angle: T('เห็นคนละมุม', 'คนละมุม'), owner: T('ถ้าเจ้าของตอบก่อน', 'เจ้าของ'), hear: T('เราอาจได้ยิน', 'ได้ยิน'), ans: T('คำตอบที่ทุกคน') };
      const bw = V ? 800 : 620, bh = V ? 300 : 380; this.bw = bw; this.bh = bh;
      let body = GT('ttl', 'เขียนก่อนคุย', V ? 104 : 92, INK, V ? 'middle' : 'start') + G('bd', RCc(bw, bh, '#FBF6EC', 6, 26) + RC(-bw / 2 - 12, bh / 2 - 8, bw + 24, 24, '#B98B5E', 5, 8));
      ROLES.forEach(([k, nm, col, fill], i) => {
        body += G('wr' + i, PA('M70 115 V280', INK, 8) + RC(10, 272, 120, 14, INK, 0, 6) + PERSON('w' + i, CAST[k]) +
          g('nt' + i, RCc(230, 230, fill, 4, 6) + [0, 1, 2, 3].map((j) => '<path class="wr' + i + 's' + j + '" d="M-80 ' + (-60 + j * 40) + ' h' + (j === 3 ? 90 : 160) + '" pathLength="100" stroke="' + INK + '" stroke-width="7" stroke-linecap="round" fill="none" stroke-dasharray="100 100" stroke-dashoffset="100" opacity=".55"/>').join(''), at(70, -10)) +
          S.pencil('pc' + i) + g('chip' + i, PILL(nm, 58, col), at(70, -228)));
        body += G('fd' + i, RCc(150, 150, fill, 4, 6) + '<path d="M75 35 L35 75 L75 75 Z" fill="rgba(0,0,0,.12)"/>');
      });
      body += G('tb', TBL(300)) + (V ? G('op', R.phone('', '#E3F3EA').replace('<g class="">', '<g>')) : G('op', S.pencil('').replace('<g class="">', '<g>'))) + PERSON('ow', CAST.owner);
      mount(this, host, W, H, body); this.pw = [0, 1, 2].map((i) => person(host, 'w' + i)); this.ow = person(host, 'ow');
      grab(this, host, ['ttl', 'bd', 'wr0', 'wr1', 'wr2', 'nt0', 'nt1', 'nt2', 'pc0', 'pc1', 'pc2', 'chip0', 'chip1', 'chip2', 'fd0', 'fd1', 'fd2', 'tb', 'op']);
      this.lines = [0, 1, 2].map((i) => [0, 1, 2, 3].map((j) => q(host, '.wr' + i + 's' + j)));
    },
    render(t) {
      const C = this.C, V = this.V, sw = [C.all - 0.1, C.r1 - 0.25, C.r2 - 0.25], ew = [C.r1 - 0.25, C.r2 - 0.25, C.owner - 0.55];
      const P = V ? { wr: [560, 900, 1.62], bd: [540, 1610, 1.0], ttl: [540, 200] } : { wr: [470, 600, 1.12], bd: [1300, 520, 1.0], ttl: [120, 130] };
      pop(this.ttl, P.ttl[0], P.ttl[1], 1, 0, t, C.write - 0.15);
      pop(this.bd, P.bd[0], P.bd[1], 1, 0, t, 0.25);
      const slots = V ? [-260, 0, 260] : [-195, 0, 195], cs = V ? 1.2 : 1.05;
      [0, 1, 2].forEach((i) => {
        const el = this['wr' + i], p = this.pw[i], s = P.wr[2]; panel(el, P.wr, win(t, sw[i], ew[i] + 0.15, 0.2));
        standP(p, -130, 280, 1.05, 1, t, i, 1);
        const wEnd = ew[i] - 0.4, wu = seg(t, sw[i] + 0.1, wEnd), writing = t > sw[i] && t < wEnd;
        this.lines[i].forEach((ln, j) => ln.setAttribute('stroke-dashoffset', (100 - 100 * seg(wu, j / 4, (j + 1) / 4)).toFixed(1)));
        const hx = writing ? 4 + 16 * (0.5 + 0.5 * Math.sin(t * 13 + i)) : -20, hy = writing ? lerp(-50, 40, Math.min(1, wu)) + 4 * Math.sin(t * 21) : 60;
        const h = p.reach(1, (hx + 130) / 1.05, (hy - 280) / 1.05, 1); pl(this['pc' + i], h[0] - 4, h[1] + 22, 1.1, 8); vis(this['pc' + i], writing ? 1 : 0);
        p.look(0.9, 0.5); p.face('flat', 0, 0);
        vis(this['chip' + i], win(t, C['r' + i] - 0.1, ew[i] + 0.1, 0.15));
        // the written note leaves face-down for the shared board (answers stay hidden)
        const fly = sg(t, wEnd, wEnd + 0.55), nx = P.wr[0] + 70 * s, ny = P.wr[1] - 10 * s, bx = P.bd[0] + slots[i], by = P.bd[1];
        vis(this['nt' + i], t < wEnd ? 1 : 0);
        const fd = this['fd' + i]; pl(fd, lerp(nx, bx, fly), lerp(ny, by, fly) - 140 * Math.sin(fly * Math.PI), lerp(230 * s / 150, cs, fly), lerp(0, (i - 1) * 4, fly)); vis(fd, t < wEnd ? 0 : seg(t, wEnd, wEnd + 0.08));
      });
      // the owner: puts the phone (9:16) or pen (16:9) down at "if the owner answers first", then only listens
      const tO = C.owner - 0.6, vO = seg(t, tO, tO + 0.3), u = sg(t, C.owner - 0.05, C.owner + 0.7), back = sg(t, C.owner + 0.8, C.owner + 1.3);
      // same staging in both ratios (9:16 mid-screen, 16:9 in the left space the writers used); the board with the face-down notes stays in view
      const O = V ? { x: 420, y: 1300, s: 1.5, tb: [660, 1080, 1.3] } : { x: 400, y: 1000, s: 1.25, tb: [630, 820, 1.2] };
      standP(this.ow, O.x, O.y, O.s, 1, t, 0, vO); pl(this.tb, O.tb[0], O.tb[1], O.tb[2], 0); vis(this.tb, vO);
      const hold = [90, -250], down = [112, -166], rest = [56, -110], tgt = u < 1 ? [lerp(hold[0], down[0], u), lerp(hold[1], down[1], u)] : [lerp(down[0], rest[0], back), lerp(down[1], rest[1], back)];
      const hp = this.ow.reach(1, tgt[0], tgt[1], 1), dp = [O.x + down[0] * O.s, O.y + down[1] * O.s];
      const ph = u < 1 ? hp : dp; pl(this.op, ph[0], ph[1] - (V ? 30 : 6), V ? 1.25 : 1.3, V ? lerp(-8, 0, u) : lerp(20, 90, u)); vis(this.op, vO);
      this.ow.look(u < 1 ? 0.8 : 0.9, u < 1 ? 0.7 : (V ? 0.6 : -0.1)); this.ow.face('flat', 0, back * Math.sin(t * 2.4) * 2);
    },
  };

  // =========================================================================================== 3 risks: three imagined failures, cause -> feared effect, one pair at a time
  CF.scenes.risks = {
    init(host, api) {
      const T = HEARD(api, 'risks'), W = api.W, H = api.H, V = H > W;
      this.C = { k1: T('หน้าร้านกลัว'), rain: T('ฝนตก'), noshow: T('ไม่มารับ', 'คนไม่มารับ'), k2: T('ครัวกลัว'), all2: T('ทุกคนมาพร้อมกัน', 'ทุกคน'), tog: T('มาพร้อมกัน', 'พร้อมกัน'), cust: T('ลูกค้าในร้าน', 'ในร้านรอ'), wait: T('ร้านรอ'),
        k3: T('จัดซื้อกลัว'), cost: T('ของแพงขึ้น', 'แพงขึ้น'), same: T('ขายราคาเดิม', 'ราคาเดิม'), all: T('ทั้งหมดคือความเสี่ยง', 'ทั้งหมด'), prep: T('เตรียมรับมือ') };
      const shelf = (n) => RC(-340, 150, 460, 24, '#B98B5E', 6, 8) + RC(-320, 174, 18, 110, INK, 0, 4) + RC(84, 174, 18, 110, INK, 0, 4) + [[-270, 102], [-140, 102], [-10, 102], [-205, 28], [-75, 28]].slice(0, n).map(([x, y]) => '<g transform="translate(' + x + ' ' + y + ')">' + FBOX(120, true) + '</g>').join('');
      let body = G('c1', g('rn', RAIN('rnr'), at(0, -190, 0, 1.25)) + PA('M-330 262 H330', '#B9A98C', 10) + '<g transform="translate(-130 258)">' + GHOST(130, 290) + '</g><g transform="translate(120 258)">' + GHOST(130, 290) + '</g>') +
        G('e1', shelf(5) + PERSON('rl', CAST.lead)) +
        G('c2', RC(250, 110, 130, 174, '#B98B5E', 6, 10) + RC(236, 96, 158, 24, '#D9AC7A', 6, 8) + ['customer_a', 'customer_b', 'customer_c'].map((k, i) => PERSON('cu' + i, CAST[k]) + g('cs' + i, SLIP(84, 58, BLUE))).join('')) +
        G('e2', g('ck2', CLOCK('ckh', 96, 120), at(280, -60)) + PERSON('da', CAST.diner_a) + PERSON('db', CAST.diner_b) + '<g transform="translate(-50 150)">' + TBL(400) + '<g transform="translate(-60 -18)">' + PLATE(false) + '</g><g transform="translate(70 -18)">' + PLATE(false) + '</g></g>') +
        G('c3', PERSON('rb', CAST.buyer) + RECEIPT('rc', 240, 330)) +
        G('e3', MENU(300, 380)) +
        G('tag', PILL('สมมติ', V ? 56 : 54, GREY, true)) + [0, 1, 2].map((k) => G('n' + k, NOTE(k))).join('');
      if (V) body += GT('a1', 'ไม่มารับ →', 84) + GT('b1', 'ของเหลือ', 84) + GT('a2', 'มาพร้อมกัน →', 84) + GT('b2', 'คนในร้านรอ', 84) + GT('a3', 'ต้นทุนขึ้น ·', 84) + GT('b3', 'ราคาขายเดิม', 84);
      else body += GT('a1', 'ไม่มารับ', 92) + GT('b1', 'ของเหลือ', 92) + GT('a2', 'มาพร้อมกัน', 92) + GT('b2', 'คนในร้านรอ', 92) + GT('a3', 'ต้นทุนขึ้น', 92) + GT('b3', 'ราคาขายเดิม', 92) + GT('ar1', '→', 92, MUTE) + GT('ar2', '→', 92, MUTE) + GT('ar3', '·', 92, MUTE);
      mount(this, host, W, H, body); this.rl = person(host, 'rl'); this.cu = [0, 1, 2].map((i) => person(host, 'cu' + i)); this.da = person(host, 'da'); this.db = person(host, 'db'); this.rb = person(host, 'rb');
      grab(this, host, ['c1', 'e1', 'c2', 'e2', 'c3', 'e3', 'tag', 'n0', 'n1', 'n2', 'cs0', 'cs1', 'cs2', 'mt', 'rcu', 'm1', 'm2', 'm3', 'a1', 'b1', 'a2', 'b2', 'a3', 'b3', 'ar1', 'ar2', 'ar3']);
    },
    render(t) {
      const C = this.C, V = this.V, s1 = 0.25, e1 = C.k2 - 0.3, s2 = C.k2 - 0.2, e2 = C.k3 - 0.3, s3 = C.k3 - 0.2, e3 = C.all - 0.25;
      const P = V ? { c: [540, 670, 1.15], e: [540, 1220, 1.15], c2: [480, 620, 1.3], e2: [500, 1190, 1.3], tag: [540, 190], m: [540, 1690], m2: [540, 1790] } : { c: [480, 640, 1.15], e: [1440, 640, 1.15], tag: [150, 64], a: [480, 180], b: [1440, 180], ar: [960, 180] };
      pop(this.tag, P.tag[0], P.tag[1], 1, 0, t, 0.15);
      // ---- pair 1: rain, booked guests don't come -> boxes left on the pickup shelf
      panel(this.c1, P.c, win(t, s1, e1)); rainSet(this.host, 'rnr', t, 210); vis(q(this.host, '.rnrd'), seg(t, C.rain - 0.2, C.rain + 0.2));
      panel(this.e1, P.e, win(t, C.noshow - 0.2, e1));
      standP(this.rl, 240, 284, 0.9, -1, t, 1, 1); this.rl.reach(0, 40, -170, 1); this.rl.reach(1, 30, -160, 1); this.rl.look(V ? 0.4 : 0.9, V ? -0.8 : 0); this.rl.face('worry', 1, V ? -4 : 0);
      // ---- pair 2: pickup customers arrive together -> diners wait for their plates
      panel(this.c2, P.c2 || P.c, win(t, s2, e2)); panel(this.e2, P.e2 || P.e, win(t, C.cust - 0.25, e2));
      const walk = sg(t, C.all2 - 0.4, C.tog + 0.3), mv = t > C.all2 - 0.4 && t < C.tog + 0.3;
      this.cu.forEach((p, i) => { const x = lerp(-620, 0, walk) + [-250, -80, 90][i]; p.place(x, 284, { s: 0.85, flip: 1, bob: mv ? -Math.abs(Math.sin(t * 11 + i)) * 7 : bobv(t, i) }); p.walk(mv ? t * 11 + i * 2 : 0, mv ? 26 : 0); L.rest(p, 0); p.show(1);
        const hs = p.reach(1, 86, -236, 1); pl(this['cs' + i], hs[0] + 10, hs[1] - 30, 1, 6 - i * 6); p.look(0.8, -0.2); p.face('smile', 0, 0); });
      const aC = lerp(40, 220, sg(t, C.cust - 0.1, C.wait + 1.0)), over = aC > 120;
      clockSet(this.host, 'ckh', aC, over);
      [[this.da, -140, 1], [this.db, 40, -1]].forEach(([p, x, f], i) => { standP(p, x, 300, 0.8, f, t, i + 2, 1); p.look(f > 0 ? 0.6 : -0.3, -0.5); p.face(over ? 'worry' : 'flat', over ? 1 : 0, 0); });
      // ---- pair 3: the cost slip rises next to the unchanged menu price
      panel(this.c3, P.c2 || P.c, win(t, s3, e3)); panel(this.e3, P.e2 || P.e, win(t, C.same - 0.25, e3));
      standP(this.rb, -230, 290, 0.9, 1, t, 4, 1); L.P(this.rb, 1, -140, 120, 1); this.rb.look(0.9, -0.3); this.rb.face('worry', 1, 0);
      const ru = sg(t, C.cost - 0.15, C.cost + 0.7); receiptSet(this.host, 'rc', 330, ru); vis(this.rcu, seg(t, C.cost + 0.2, C.cost + 0.45));
      pl(this.mt, 0, 0, 1, 0);
      // ---- texts, one pair at a time
      const tA = [C.noshow, C.tog, C.cost], tB = [C.noshow + 0.55, C.cust, C.same], sE = [e1, e2, e3];
      if (V) [1, 2, 3].forEach((k) => { txt(this['a' + k], P.m, t, tA[k - 1] - 0.1, sE[k - 1]); txt(this['b' + k], P.m2, t, tB[k - 1] - 0.1, sE[k - 1]); });
      else [1, 2, 3].forEach((k) => { txt(this['a' + k], P.a, t, tA[k - 1] - 0.1, sE[k - 1]); txt(this['ar' + k], P.ar, t, tB[k - 1] - 0.2, sE[k - 1]); txt(this['b' + k], P.b, t, tB[k - 1] - 0.1, sE[k - 1]); });
      // ---- "all of these are risks": the three pictures become three notes
      const NP = V ? [[230, 900], [540, 900], [850, 900]] : [[500, 580], [960, 580], [1420, 580]], ns = V ? 1.25 : 1.6;
      [0, 1, 2].forEach((k) => pop(this['n' + k], NP[k][0], NP[k][1], ns, (k - 1) * 3, t, C.all - 0.1 + k * 0.2));
    },
  };

  // =========================================================================================== 4 owners: who sees it first, and what can they do? the lead confirms pickup times; booked != picked up
  CF.scenes.owners = {
    init(host, api) {
      const T = HEARD(api, 'owners'), W = api.W, H = api.H, V = H > W;
      this.C = { pick: T('ทีมเลือกสามเรื่อง', 'สามเรื่อง'), ask: T('แล้วถามว่า', 'ถามว่า'), who: T('ใครจะเห็นก่อน', 'เห็นก่อน'), what: T('ทำอะไรได้'), lead: T('หน้าร้านยืนยัน', 'หน้าร้าน'), conf: T('ยืนยันเวลารับ', 'ยืนยัน'), split: T('แยกยอดจอง', 'แยกยอด'), real: T('ยอดมารับจริง', 'มารับจริง'), left: T('ของเหลือ'), sold: T('ขายหมด') };
      const tw0 = V ? 400 : 320;
      let body = [0, 1, 2].map((k) => G('n' + k, NOTE(k) + g('pn' + k, R.pin(''), at(0, -112)))).join('') + GT('qq', 'ใครเห็นก่อน?', V ? 104 : 92, INK) + GT('tx', 'หน้าร้าน: ยืนยันเวลารับ', V ? 80 : 76, INK) +
        G('lp', PERSON('ol', CAST.lead) + g('lph', R.phone('', '#E3F3EA').replace('<g class="">', '<g>')) + g('lsl', SLIP(190, 124, BLUE) + g('lck', '<circle r="34" fill="#fff" stroke="' + INK + '" stroke-width="6"/>' + PA('M0 0 V-20 M0 0 L14 8', INK, 6), at(64, -66)) + g('lok', '<circle r="26" fill="' + GREEN + '" stroke="' + INK + '" stroke-width="5"/>' + PA('M-11 1 L-3 10 L13 -9', '#fff', 7), at(-70, 40)))) +
        G('sh', RC(-300, 0, 600, 26, '#B98B5E', 6, 8) + RC(-280, 26, 18, 90, INK, 0, 4) + RC(262, 26, 18, 90, INK, 0, 4)) + [0, 1, 2, 3, 4].map((i) => G('b' + i, FBOX(104, true) + '<rect class="lo' + i + '" x="-70" y="-52" width="140" height="104" rx="18" fill="none" stroke="' + ORANGE + '" stroke-width="7" stroke-dasharray="14 9" style="opacity:0"/>')).join('') +
        G('ty0', TRAYB(tw0, 'จอง', V ? 72 : 64)) + G('ty1', TRAYB(tw0, 'มารับจริง', V ? 72 : 64)) + [0, 1, 2, 3, 4].map((i) => G('js' + i, SLIP(110, 74, BLUE))).join('') + [0, 1, 2].map((i) => G('rs' + i, SLIP(110, 74, GREEN))).join('') +
        G('tf0', TRAYF(tw0)) + G('tf1', TRAYF(tw0)) + GT('ne', '≠', V ? 96 : 88, RED) + G('so', PILL('ขายหมด', 48, RED));
      mount(this, host, W, H, body); this.ol = person(host, 'ol');
      grab(this, host, ['n0', 'n1', 'n2', 'pn0', 'pn1', 'pn2', 'qq', 'tx', 'lp', 'lph', 'lsl', 'lck', 'lok', 'sh', 'b0', 'b1', 'b2', 'b3', 'b4', 'ty0', 'ty1', 'tf0', 'tf1', 'js0', 'js1', 'js2', 'js3', 'js4', 'rs0', 'rs1', 'rs2', 'ne', 'so']);
      this.lo = [0, 1, 2, 3, 4].map((i) => q(host, '.lo' + i));
    },
    render(t) {
      const C = this.C, V = this.V, tF = C.ask - 0.1, tL = V ? C.lead - 0.45 : C.what - 0.1;
      const P = V ? { row: [[230, 900], [540, 900], [850, 900]], rs: 1.25, one: [540, 800, 1.55], qq: [540, 1230], tx: [540, 250], lp: [470, 640, 1.25], sh: [540, 1150], ty: [[290, 1580], [790, 1580]], ne: [540, 1415] }
        : { row: [[520, 580], [960, 580], [1400, 580]], rs: 1.25, one: [370, 470, 1.5], qq: [370, 840], tx: [1360, 110], lp: [1040, 560, 1.15], sh: [1580, 470], ty: [[1390, 930], [1740, 930]], ne: [1565, 765] };
      // the three chosen notes (pinned), then only the no-show risk stays
      const mvU = sg(t, tF, tF + 0.5);
      [0, 1, 2].forEach((k) => { const n = this['n' + k], a = P.row[k];
        if (k === 0) { const b = P.one; pl(n, lerp(a[0], b[0], mvU), lerp(a[1], b[1], mvU), lerp(P.rs, b[2], mvU), lerp(-3, 0, mvU)); vis(n, V ? 1 - seg(t, tL - 0.3, tL) : lerp(1, 0.75, seg(t, C.lead - 0.3, C.lead))); }
        else { pl(n, a[0], a[1], P.rs, (k - 1) * 3); vis(n, 1 - seg(t, tF - 0.1, tF + 0.25)); }
        put(this['pn' + k], 0, -112, 1, 0, t, C.pick + 0.1 + k * 0.25); });
      txt(this.qq, P.qq, t, C.who - 0.1, V ? tL : C.lead - 0.1);
      // the lead: raises a hand ("I see it first"), calls to confirm the pickup time
      panel(this.lp, P.lp, seg(t, tL, tL + 0.3));
      const ol = this.ol, call = sg(t, C.lead - 0.3, C.lead + 0.2), raise = sg(t, tL, tL + 0.4) * (1 - call);
      standP(ol, -120, 280, 1.0, 1, t, 0, 1);
      const ph = ol.reach(0, lerp(-60, -76, call), lerp(-112, -272, call), 1); pl(this.lph, ph[0] + 8, ph[1] - 38, 0.8, -6); vis(this.lph, call);
      const hs = ol.reach(1, lerp(70, 104, call), lerp(-170, -176, call) - 200 * raise, 1); pl(this.lsl, hs[0] + 88, hs[1] - 12, 1, -3); vis(this.lsl, seg(t, C.lead - 0.2, C.lead + 0.1));
      vis(this.lok, seg(t, C.conf + 0.3, C.conf + 0.5)); ol.look(call > 0.5 ? 0.8 : 0.2, call > 0.5 ? 0.4 : -0.3); ol.face(call > 0.5 ? 'open' : 'smile', 0, 0);
      txt(this.tx, P.tx, t, C.lead - 0.1);
      // the record: every booking slip in "จอง"; only collected boxes add a green slip to "มารับจริง"; two boxes stay
      const tS = C.split - 0.3; pop(this.sh, P.sh[0], P.sh[1], 1, 0, t, tS - 0.2);
      const bx = [-220, -110, 0, 110, 220], go = [0, 2, 3];
      const tGo = (k) => C.real + 0.05 + k * 0.55, exitX = V ? 1200 : 2040;
      [0, 1, 2, 3, 4].forEach((i) => { const b = this['b' + i], gi = go.indexOf(i), tg = tGo(gi), u = gi < 0 ? 0 : sg(t, tg, tg + 0.4), x0 = P.sh[0] + bx[i];
        pop(b, lerp(x0, exitX, u), P.sh[1] - 44 - 40 * Math.sin(u * Math.PI), 1, 0, t, tS - 0.1 + i * 0.05); dim(b, 1 - seg(u, 0.35, 0.8));
        vis(this.lo[i], gi < 0 ? seg(t, C.left - 0.2, C.left + 0.1) : 0); });
      [0, 1].forEach((k) => { pop(this['ty' + k], P.ty[k][0], P.ty[k][1], 1, 0, t, tS); pop(this['tf' + k], P.ty[k][0], P.ty[k][1], 1, 0, t, tS); });
      [0, 1, 2, 3, 4].forEach((i) => pop(this['js' + i], P.ty[0][0] - 112 + i * 56, P.ty[0][1] - 52 - (i % 2) * 10, 1, (i - 2) * 7, t, tS + 0.15 + i * 0.08));
      [0, 1, 2].forEach((k) => { const tg = tGo(k), u = sg(t, tg + 0.15, tg + 0.4), zx = P.ty[1][0] - 70 + k * 70, zy = P.ty[1][1] - 52;
        pl(this['rs' + k], zx, lerp(zy - 30, zy, u), 1, (k - 1) * 8); vis(this['rs' + k], seg(t, tg + 0.15, tg + 0.25)); });
      pop(this.ne, P.ne[0], P.ne[1], 1, 0, t, C.real - 0.1);
      pop(this.so, P.ty[0][0], P.ty[0][1] + 18, 1, -4, t, C.sold - 0.1);
    },
  };

  // =========================================================================================== 5 plans: signal -> response; kitchen pair, then buying pair
  CF.scenes.plans = {
    init(host, api) {
      const T = HEARD(api, 'plans'), W = api.W, H = api.H, V = H > W;
      this.C = { split: T('ครัวแบ่งรอบรับ', 'แบ่งรอบ'), inwait: T('ถ้าคนในร้านรอ', 'คนในร้าน'), over: T('รอเกินเป้า', 'เกินเป้า'), stop: T('หยุดเพิ่มยอด', 'หยุดเพิ่ม'), that: T('ในรอบนั้น', 'รอบนั้น'),
        buy: T('จัดซื้อเช็กราคา', 'จัดซื้อ'), before: T('ก่อนเปิดจอง'), low: T('กำไรต่ำกว่าเกณฑ์', 'ต่ำกว่าเกณฑ์'), talk: T('ต้องคุยก่อน', 'คุยก่อน'), ann: T('ประกาศราคา') };
      let body = G('kr', ['รอบ 1', 'รอบ 2', 'รอบ 3'].map((s, i) => TX(s, 46, MUTE, 'middle', -220 + i * 220, -292)).join('') + RC(-340, -250, 680, 26, '#8E99A8', 5, 10) + PA('M-110 -240 V90 M110 -240 V90', GREY, 5, 'none', ' stroke-dasharray="14 10"') +
          [0, 1, 2, 3, 4].map((i) => g('k' + i, SLIP(120, 82, BLUE) + '<circle cy="-41" r="8" fill="' + INK + '"/>')).join('') + g('kb', RC(-104, -16, 208, 32, RED, 5, 10) + RC(-80, -54, 30, 40, RED, 4, 6) + RC(50, -54, 30, 40, RED, 4, 6)) + PERSON('kc', CAST.chef)) +
        G('kw', g('kk', CLOCK('kkh', 108, 150), at(220, -150)) + PERSON('kd', CAST.diner_a) + '<g transform="translate(-60 150)">' + TBL(380) + '<g transform="translate(0 -18)">' + PLATE(false) + '</g></g>') +
        G('bg', PERSON('bb', CAST.buyer) + RECEIPT('br', 150, 210) + GAUGE('gg', 120, 400, 60) + g('bq', R.bubble('', '…', 72, '#fff', 1).replace('<g class="">', '<g>'))) +
        G('bo', PERSON('bw', CAST.owner) + POSTER('pp', 190, 250) + g('oq', R.bubble('', '…', 72, '#fff', -1).replace('<g class="">', '<g>')));
      if (V) body += GT('ka', 'รอเกินเป้า →', 84) + GT('kb2', 'หยุดเพิ่มยอดรอบนี้', 84) + GT('ba', 'กำไรต่ำกว่าเกณฑ์ →', 84) + GT('bb2', 'คุยก่อนประกาศราคา', 84);
      else body += GT('ka', 'รอเกินเป้า', 92) + GT('kar', '→', 92, MUTE) + GT('kb2', 'หยุดเพิ่มยอดรอบนี้', 92) + GT('ba', 'กำไรต่ำกว่าเกณฑ์', 92) + GT('bar', '→', 92, MUTE) + GT('bb2', 'คุยก่อนประกาศราคา', 92);
      mount(this, host, W, H, body); this.kc = person(host, 'kc'); this.kd = person(host, 'kd'); this.bb = person(host, 'bb'); this.bw = person(host, 'bw');
      grab(this, host, ['kr', 'kw', 'bg', 'bo', 'k0', 'k1', 'k2', 'k3', 'k4', 'kb', 'br', 'gg', 'bq', 'pp', 'ppp', 'oq', 'ka', 'kar', 'kb2', 'ba', 'bar', 'bb2']);
    },
    render(t) {
      const C = this.C, V = this.V, tK1 = C.buy - 0.4;
      const P = V ? { a: [540, 680, 1.05], b: [540, 1230, 1.0], t1: [540, 1640], t2: [540, 1750] } : { a: [1440, 640, 1.08], b: [480, 640, 1.08], ta: [470, 180], tar: [960, 180], tb: [1470, 180] };
      // ---- kitchen: chef sorts pickups into rounds; the diners' clock passes the target; the next slip is held out of that round
      const KR = V ? P.a : P.a, KW = V ? P.b : P.b;
      panel(this.kr, KR, win(t, C.split - 0.3, tK1)); panel(this.kw, KW, win(t, C.inwait - 0.2, tK1));
      const kc = this.kc; standP(kc, -330, 330, 0.95, 1, t, 0, 1); kc.look(0.6, -0.6);
      const dst = [[-220, -170], [-220, -80], [0, -170], [0, -80], [220, -170]], tk = [C.split + 0.1, C.split + 0.45, C.split + 0.8, C.split + 1.15, C.stop + 0.55];
      const hand = kc.reach(1, 90, -150 - 40 * Math.sin(t * 6) * (t < C.split + 1.5 ? 1 : 0), 1);
      [0, 1, 2, 3, 4].forEach((i) => { const u = sg(t, tk[i], tk[i] + 0.4), el = this['k' + i], hold = i === 4 && t < tk[i];
        const sx = hand[0] + 30, sy = hand[1] - 30; pl(el, lerp(sx, dst[i][0], u), lerp(sy, dst[i][1], u) - 80 * Math.sin(u * Math.PI), 1, lerp(-10, 0, u));
        vis(el, i === 4 ? seg(t, C.over, C.over + 0.2) : seg(t, tk[i] - 0.2, tk[i])); if (i < 4 && t < tk[i] - 0.2) vis(el, 0); if (hold && t > C.over) vis(el, 1); });
      const stopU = sg(t, C.stop - 0.15, C.stop + 0.25); pl(this.kb, 0, lerp(-330, 20, stopU), 1, 0); vis(this.kb, stopU);
      kc.reach(0, lerp(-40, 60, stopU), lerp(-110, -330, stopU) + 60 * seg(t, C.stop + 0.9, C.stop + 1.3), 1); kc.face(stopU > 0.5 ? 'flat' : 'smile', stopU > 0.5 ? 1 : 0, 0);
      const aK = lerp(20, 205, sg(t, C.inwait, C.over + 0.3)), ov = aK > 150; clockSet(this.host, 'kkh', aK, ov);
      standP(this.kd, -60, 250, 0.8, 1, t, 2, 1); this.kd.look(0.7, -0.7); this.kd.face(ov ? 'worry' : 'flat', ov ? 1 : 0, 0);
      // ---- buying: buyer checks prices, profit falls under the line; the owner holds the price announcement and they talk first
      const tB = C.buy - 0.3, tE = 13;
      const BG = V ? P.a : P.b, BO = V ? P.b : P.a;
      panel(this.bg, BG, seg(t, tB, tB + 0.3)); panel(this.bo, BO, seg(t, C.low - 0.2, C.low + 0.1));
      const bb = this.bb; standP(bb, -250, 300, 0.95, 1, t, 3, 1); const bh = L.P(bb, 1, -150, 100, 1); pl(this.br, bh[0] + 50, bh[1] - 40, 1, -4); bb.look(0.9, -0.4);
      const gu = lerp(0.78, 0.22, sg(t, C.before + 0.2, C.low + 0.4)); gaugeSet(this.host, 'gg', 400, gu, 60); pl(this.gg, 170, -40, 1, 0); bb.face(gu < 0.42 ? 'worry' : 'flat', gu < 0.42 ? 1 : 0, 0);
      const bw = this.bw; standP(bw, 200, 300, 0.95, -1, t, 1, 1); const hold = sg(t, C.talk - 0.2, C.talk + 0.4);
      const ph = bw.reach(1, lerp(96, 70, hold), lerp(-200, -110, hold), 1); bw.reach(0, lerp(70, 40, hold), lerp(-220, -150, hold), 1); pl(this.pp, ph[0] - 60, ph[1] - lerp(70, -10, hold), 1, lerp(0, -12, hold));
      vis(this.ppp, hold); bw.look(0.9, 0.1); bw.face(hold > 0.5 ? 'open' : 'flat', 0, 0);
      pl(this.bq, -120, -200, 1, 0); vis(this.bq, seg(t, C.talk + 0.1, C.talk + 0.3)); pl(this.oq, 130, -200, 1, 0); vis(this.oq, seg(t, C.talk + 0.5, C.talk + 0.7));
      // ---- texts (one pair at a time)
      if (V) { txt(this.ka, P.t1, t, C.over - 0.1, tK1); txt(this.kb2, P.t2, t, C.stop - 0.1, tK1); txt(this.ba, P.t1, t, C.low - 0.1); txt(this.bb2, P.t2, t, C.talk - 0.1); }
      else { txt(this.ka, P.ta, t, C.over - 0.1, tK1); txt(this.kar, P.tar, t, C.stop - 0.3, tK1); txt(this.kb2, P.tb, t, C.stop - 0.1, tK1); txt(this.ba, P.ta, t, C.low - 0.1); txt(this.bar, P.tar, t, C.talk - 0.3); txt(this.bb2, P.tb, t, C.talk - 0.1); }
    },
  };

  // =========================================================================================== 6 close: Pre-mortem; the owner opens the trial; two records: actual pickups, queue-to-food time
  const siteBlock = (V) => '<p class="t red ec-h" style="font-size:' + (V ? 92 : 110) + 'px;line-height:1.05">Pre-mortem</p>' +
    '<p class="cl-name" style="position:absolute;left:0;top:0;font-weight:700;font-size:' + (V ? 80 : 76) + 'px;background:var(--ink);color:#fff;padding:10px 40px 22px;border-radius:22px;box-shadow:12px 12px 0 var(--main);white-space:nowrap;transform-origin:0 50%">เข็มทิศกรอบความคิด</p>' +
    '<p class="t mute cl-url" style="font-size:' + (V ? 32 : 30) + 'px">ppongsakorn.github.io/management-framework</p>' +
    '<p class="t mute cl-org" style="font-size:26px;font-weight:600">แนวคิดจาก: Risk Management · Gary Klein</p><p class="t mute cl-ai" style="font-size:24px;font-weight:600">คลิปนี้ทำด้วยเครื่องมือ AI</p>';
  CF.scenes.close = {
    init(host, api) {
      const T = HEARD(api, 'close'), W = api.W, H = api.H, V = H > W;
      this.C = { pm: T('พรีมอร์เท็ม'), think: T('คิดวันที่แผนพัง', 'วันที่แผนพัง'), before: T('ก่อนเริ่ม'), team: T('เตรียมคนรับมือ', 'คนรับมือ'), day1: T('วันแรก'), ask: T('ถามใหม่'), plates: T('มารับจริงกี่จาน', 'กี่จาน'), eat: T('ยังได้กินทันไหม', 'กินทันไหม'), nm: T('เข็มทิศ') };
      const body = GT('pm', 'Pre-mortem', V ? 150 : 160, RED) + GT('p1', 'คิดวันแผนพัง ก่อนเริ่ม', V ? 88 : 92, INK) + ['lead', 'chef', 'buyer'].map((k, i) => PERSON('q' + i, CAST[k])).join('') +
        G('cp', PHONE('cph', 300, 540) + HAND('chd', BLUE, OWNERSKIN)) +
        G('ra', TRAYB(380, 'มารับจริง', 60) + [0, 1, 2, 3].map((i) => g('rr' + i, SLIP(120, 80, GREEN))).join('') + TRAYF(380)) +
        G('rb', g('ck', CLOCK('cw', 120, 0) + g('cks', '<circle r="17" fill="' + GREEN + '" stroke="' + INK + '" stroke-width="5"/>' + PA('M-5 -8 L8 0 L-5 8 Z', '#fff', 3, '#fff'), at(0, -120)) +
          g('cke', '<circle r="17" fill="' + RED + '" stroke="' + INK + '" stroke-width="5"/>' + RC(-6, -6, 12, 12, '#fff', 0, 2)), at(60, -70)) +
          g('lq', TX('เข้าคิว', 54, MUTE, 'middle', -10, 120)) + TX('→', 54, MUTE, 'middle', 90, 120) + g('lf', TX('ได้อาหาร', 54, MUTE, 'middle', 210, 120)) + PERSON('rd', CAST.diner_b) + '<g transform="translate(-200 170)">' + TBL(300) + '</g>' + g('rp', PLATE(true), at(-150, 40))) +
        GT('ta', 'มารับจริงกี่จาน?', V ? 88 : 88, INK) + GT('tb', 'คนในร้านได้กินทันไหม?', V ? 84 : 84, INK);
      mount(this, host, W, H, body, '<div class="endc" style="position:absolute;inset:0;background:rgb(243,238,228);opacity:0"></div>' + siteBlock(V));
      this.q = [0, 1, 2].map((i) => person(host, 'q' + i)); this.rd = person(host, 'rd');
      grab(this, host, ['pm', 'p1', 'cp', 'cph', 'cphb', 'cphr', 'chd', 'ra', 'rr0', 'rr1', 'rr2', 'rr3', 'rb', 'rp', 'ta', 'tb', 'endc', 'cks', 'cke', 'lq', 'lf']);
      ['ec-h', 'cl-name', 'cl-url', 'cl-org', 'cl-ai'].forEach((c) => (this[c.replace('-', '')] = q(host, '.' + c)));
    },
    render(t) {
      const C = this.C, V = this.V, tX = C.day1 - 0.45, tR = C.plates - 0.35, ec = C.nm + 0.55;
      const P = V ? { pm: [540, 600], p1: [540, 790], ppl: [[250, 1420], [540, 1420], [830, 1420]], ps: 0.95, cp: [540, 880, 1.35], ra: [540, 720, 1.5], rb: [560, 1380, 1.25], ta: [540, 290], tb: [540, 1060] }
        : { pm: [960, 300], p1: [960, 480], ppl: [[640, 1010], [960, 1010], [1280, 1010]], ps: 0.85, cp: [960, 560, 1.05], ra: [480, 680, 1.35], rb: [1430, 600, 1.2], ta: [480, 200], tb: [1430, 200] };
      txt(this.pm, P.pm, t, C.pm - 0.1, tX); txt(this.p1, P.p1, t, C.think - 0.1, tX);
      this.q.forEach((p, i) => { const tq = C.team - 0.1 + i * 0.15, v = seg(t, tq, tq + 0.3) * (1 - seg(t, tX - 0.3, tX)); standP(p, P.ppl[i][0], P.ppl[i][1], P.ps, i === 2 ? -1 : 1, t, i, v); p.look(i === 2 ? 0.4 : 0.3, 0.1); p.face('smile', 0, 0);
        if (v > 0) p.reach(1, 60, -200 + 30 * Math.sin(t * 3 + i), 1); });
      // the owner opens the trial: the hand reaches the button and presses it
      panel(this.cp, P.cp, win(t, C.day1 - 0.2, tR + 0.1));
      const reach = sg(t, C.day1, C.ask - 0.3), press = seg(t, C.ask - 0.3, C.ask - 0.1) * (1 - seg(t, C.ask + 0.1, C.ask + 0.3));
      pl(this.chd, lerp(300, 44, reach), lerp(560, 166, reach) + 10 * press, 1, -36);
      const pressed = t > C.ask - 0.2; q(this.cphb, 'rect').setAttribute('fill', pressed ? '#1F5C38' : GREEN); this.cphr.style.opacity = (seg(t, C.ask - 0.2, C.ask) * (1 - seg(t, C.ask + 0.1, C.ask + 0.7))).toFixed(2);
      this.cphr.setAttribute('r', (50 + 60 * seg(t, C.ask - 0.2, C.ask + 0.7)).toFixed(1));
      // two records, the one being asked about is lit
      const onA = seg(t, tR, tR + 0.3), onB = seg(t, C.eat - 0.7, C.eat - 0.4);
      panel(this.ra, P.ra, onA * lerp(1, 0.45, onB)); panel(this.rb, P.rb, V ? onB : onA * lerp(0.4, 1, onB));
      [0, 1, 2, 3].forEach((i) => { const t0 = C.plates + 0.1 + i * 0.45, u = sg(t, t0, t0 + 0.4); pl(this['rr' + i], -90 + i * 60, lerp(-62, -30 - (i % 2) * 8, u), 1, (i - 1.5) * 7 * u); vis(this['rr' + i], seg(t, t0, t0 + 0.1)); });
      // record B, by cause: the diner walks in and joins the queue -> the timer starts (green); the plate lands -> it stops (red)
      const tW0 = C.eat - 0.5, tW1 = C.eat + 0.1, tS = C.eat + 0.15, tE = C.eat + 1.25, aStop = 260;
      const aW = aStop * sg(t, tS, tE); sweepSet(this.host, 'cw', 120, aW); clockSet(this.host, 'cw', aW, false);
      const rd = this.rd, wu = sg(t, tW0, tW1), mv = t > tW0 && t < tW1;
      rd.place(lerp(-430, -200, wu), 300, { s: 0.85, flip: 1, bob: mv ? -Math.abs(Math.sin(t * 11)) * 7 : bobv(t, 2) }); rd.walk(mv ? t * 11 : 0, mv ? 26 : 0); L.rest(rd, 0); rd.show(seg(t, tW0, tW0 + 0.15));
      const got = seg(t, tE - 0.15, tE); rd.look(got > 0.5 ? 0.3 : 0.8, got > 0.5 ? 0.6 : -0.3); rd.face(got > 0.5 ? 'smile' : 'flat', 0, 0); vis(this.rp, got); pl(this.rp, -150, lerp(110, 152, got), 1.1, 0);
      put(this.cks, 0, -120, 1, 0, t, tS); const pe = ang(aStop, 120); put(this.cke, pe[0], pe[1], 1, 0, t, tE);
      q(this.lq, 'text').setAttribute('fill', t > tS ? GREEN : MUTE); q(this.lf, 'text').setAttribute('fill', t > tE ? RED : MUTE);
      txt(this.ta, P.ta, t, C.plates - 0.15); dim(this.ta, lerp(1, 0.6, onB)); txt(this.tb, P.tb, t, C.eat - 0.6);
      // end card: the site name as spoken
      vis(this.endc, seg(t, ec, ec + 0.3));
      const Pp = V ? { h: [80, 700], name: [80, 850], url: [80, 1030], org: [80, 1078], ai: [80, 1122] } : { h: [110, 330], name: [110, 500], url: [110, 680], org: [110, 740], ai: [110, 800] }, atp = L.atp;
      CF.pop(this.ech, t, ec + 0.05, undefined, atp(Pp.h[0], Pp.h[1]), -2); CF.pop(this.clname, t, ec + 0.2, undefined, atp(Pp.name[0], Pp.name[1]), -2);
      CF.pop(this.clurl, t, ec + 0.5, undefined, atp(Pp.url[0], Pp.url[1])); CF.pop(this.clorg, t, ec + 0.65, undefined, atp(Pp.org[0], Pp.org[1])); CF.pop(this.clai, t, ec + 0.8, undefined, atp(Pp.ai[0], Pp.ai[1]));
    },
  };

  window.clipSetup = (api) => { for (const [id, sc] of Object.entries(CF.scenes)) { const host = api.stage.querySelector('section.scene[data-scene="' + id + '"]'); if (host && api.scene(id)) { sc.init(host, api); sc.ready = true; } } };
  window.clipFrame = (t, api) => { for (const [id, sc] of Object.entries(CF.scenes)) if (sc.ready) sc.render(api.local(t, id)); };
})();
