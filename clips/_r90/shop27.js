/* shop27.js: the restaurant on the EP27-v2 rig (rig27.js): the same shop colours, a kitchen with a pass, a front counter, a stock corner, a door,
   dining tables, and small props. Back layer (walls, windows, kitchen wall, shelves, door) is drawn under the people, front layer
   (counter fronts, pass ledge, tables' fronts) over them, so people can stand behind a counter. All coordinates are world units (floor y = 820). */
(() => {
  const R = window.RIG, INK = '#1D2430', FLOOR = 820;
  const S = (window.SHOP = {});
  S.FLOOR = FLOOR;
  S.cast = {
    owner: { shirt: '#245FA6', glasses: true, hair: 'short', hairColor: '#2A2A33' },
    lead: { shirt: '#F4EBDD', apron: '#2B7A4B', hair: 'bun', hairColor: '#3B2A22', skin: '#E9B98F' },
    chef: { shirt: '#FFFFFF', apron: '#5A6270', hat: 'chef', hair: 'short', hairColor: '#4A3426', skin: '#D9A073' },
    buyer: { shirt: '#2A9D8F', lanyard: true, hair: 'short', hairColor: '#2A2A33', skin: '#E9B98F' },
    waiter: { shirt: '#F4EBDD', apron: '#8CBF9B', hair: 'short', hairColor: '#5A3A22', skin: '#D9A073' },
    guest1: { shirt: '#C7791A', hair: 'short', hairColor: '#4A3426', skin: '#D9A073' },
    guest2: { shirt: '#6B3FA0', tie: '#FFC21A', glasses: true, hair: 'long', hairColor: '#2A2A33', skin: '#F3CFAE' },
  };
  const r = (x, y, w, h, f, extra) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (extra || '') + '/>';
  const win = (cx, cy, w, h) => '<g transform="translate(' + cx + ' ' + cy + ')"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="14" fill="#CFE6F2" stroke="' + INK + '" stroke-width="7"/><path d="M0 ' + -h / 2 + ' V' + h / 2 + ' M' + -w / 2 + ' 0 H' + w / 2 + '" stroke="' + INK + '" stroke-width="6"/><path d="M' + (-w / 2 + 20) + ' ' + (-h / 2 + 20) + ' L' + (-w / 2 + 130) + ' ' + (-h / 2 + 130) + '" stroke="#fff" stroke-width="10" opacity=".55" stroke-linecap="round"/></g>';
  // L: { x0, x1, windows:[x..], hood:x, hatch:[a,b], stock:[a,b], door:x, menu:x }
  S.back = (L) => {
    let s = r(L.x0, -1500, L.x1 - L.x0, 2320, '#EFE6D6') + r(L.x0, 560, L.x1 - L.x0, 260, '#E6D9C2') + r(L.x0, 820, L.x1 - L.x0, 1500, '#CDBFA6') + r(L.x0, 808, L.x1 - L.x0, 16, '#B9A98C');
    (L.windows || []).forEach((x) => { s += win(x, 330, 360, 330); });
    if (L.hatch) { const [a, b] = L.hatch, c = (a + b) / 2;                                   // kitchen: wall opening onto the pass, hood, hanging pots, shelf
      s += r(a - 30, 250, b - a + 60, 400, '#D8CDB8', ' stroke="' + INK + '" stroke-width="6" rx="12"') + r(a, 300, b - a, 300, '#8A6A4A') + r(a, 300, b - a, 300, 'url(#hatchfade)', ' opacity=".0"') +
        '<g transform="translate(' + c + ' 300)"><path d="M' + -(b - a) / 2 + ' 0 H' + (b - a) / 2 + '" stroke="' + INK + '" stroke-width="8"/>' + [-1, 0, 1].map((k) => '<g transform="translate(' + k * (b - a) * 0.28 + ' 0)"><path d="M0 0 V50" stroke="' + INK + '" stroke-width="5"/><ellipse cy="86" rx="38" ry="38" fill="#9AA6B3" stroke="' + INK + '" stroke-width="5"/><path d="M-38 70 H38" stroke="' + INK + '" stroke-width="5"/></g>').join('') + '</g>' +
        r(a + 20, 520, b - a - 40, 20, '#B98B5E', ' stroke="' + INK + '" stroke-width="4"') +
        '<g transform="translate(' + (L.hood !== undefined ? L.hood : c) + ' 180)"><path d="M-190 0 H190 L130 -130 H-130 Z" fill="#B9C2CC" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/><rect x="-150" y="0" width="300" height="30" rx="8" fill="#8E99A8" stroke="' + INK + '" stroke-width="5"/></g>'; }
    if (L.stock) { const [a, b] = L.stock, c = (a + b) / 2, w = b - a;
      s += '<g transform="translate(' + c + ' 820)"><rect x="' + -w / 2 + '" y="-560" width="' + w + '" height="560" rx="8" fill="#C9B79A" stroke="' + INK + '" stroke-width="6"/>' + [-380, -210, -40].map((y) => '<rect x="' + (-w / 2 + 10) + '" y="' + y + '" width="' + (w - 20) + '" height="14" fill="#8E7A5A"/>').join('') +
        [[-0.3, -394], [0.05, -394], [0.28, -394], [-0.22, -224], [0.2, -224], [-0.05, -54], [0.3, -54]].map(([k, y], i) => '<g transform="translate(' + k * w + ' ' + (y + 14) + ')">' + R.box(88 + (i % 2) * 20, 70 + (i % 3) * 14, i % 2 ? '#E2B57A' : '#D9A86C') + '</g>').join('') + '</g>'; }
    if (L.door !== undefined) { const x = L.door;
      s += '<g transform="translate(' + x + ' 820)"><rect x="-130" y="-600" width="260" height="600" rx="10" fill="#B8613C" stroke="' + INK + '" stroke-width="8"/><rect x="-96" y="-560" width="192" height="330" rx="8" fill="#CFE6F2" stroke="' + INK + '" stroke-width="6"/><circle cx="92" cy="-250" r="12" fill="#FFC21A" stroke="' + INK + '" stroke-width="4"/><text y="-610" text-anchor="middle" font-size="34" font-weight="700" fill="' + INK + '">ทางเข้า</text></g>'; }
    if (L.menu !== undefined) s += '<g transform="translate(' + L.menu + ' 360)"><rect x="-150" y="-110" width="300" height="220" rx="12" fill="#FFFDF6" stroke="' + INK + '" stroke-width="6"/><text y="-50" text-anchor="middle" font-size="40" font-weight="700" fill="' + INK + '">เมนู</text><text y="40" text-anchor="middle" font-size="70">🍜</text></g>';
    return s;
  };
  const counter = (a, b, top) => r(a, top, b - a, 820 - top, '#B98B5E', ' stroke="' + INK + '" stroke-width="6" rx="10"') + r(a - 14, top - 18, b - a + 28, 30, '#D9AC7A', ' stroke="' + INK + '" stroke-width="6" rx="8"') +
    '<path d="' + [1, 2, 3].map((i) => 'M' + (a + (b - a) * i / 4) + ' ' + (top + 26) + ' V810').join(' ') + '" stroke="' + INK + '" stroke-width="3" opacity=".22"/>';
  S.front = (L) => {
    let s = '';
    (L.counters || []).forEach(([a, b]) => { s += counter(a, b, 640); });
    if (L.hatch) { const [a, b] = L.hatch; s += counter(a - 30, b + 30, 640); }               // the pass counter in front of the kitchen
    (L.plants || []).forEach((x) => { s += '<g transform="translate(' + x + ' 820)"><rect x="-44" y="-70" width="88" height="70" rx="10" fill="#B8613C" stroke="' + INK + '" stroke-width="5"/><path d="M0 -70 Q-70 -170 -40 -250 Q-10 -190 0 -70 Q10 -200 60 -260 Q70 -160 0 -70 Q40 -150 100 -170 Q80 -90 0 -70" fill="#4C9A5F" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/></g>'; });
    return s;
  };
  // props -----------------------------------------------------------------------------
  S.pad = (cls) => '<g class="' + cls + '"><rect x="-34" y="-46" width="68" height="92" rx="7" fill="#FFFDF6" stroke="' + INK + '" stroke-width="5"/><path d="M-20 -22 H20 M-20 -4 H20 M-20 14 H8" stroke="' + INK + '" stroke-width="3" opacity=".4"/><rect x="-34" y="-46" width="68" height="14" rx="5" fill="#E5402F"/></g>';
  S.pencil = (cls) => '<g class="' + cls + '"><path d="M0 0 L10 -64" stroke="#FFC21A" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L2 -12" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/></g>';
  S.sticky = (cls, c) => '<g class="' + cls + '"><rect x="-34" y="-34" width="68" height="68" fill="' + (c || '#FFE680') + '" stroke="' + INK + '" stroke-width="3"/><path d="M-20 -12 H18 M-20 4 H10" stroke="' + INK + '" stroke-width="3" opacity=".45"/></g>';
  S.sign = (cls, text, fs, fill) => R.bubble(cls, text, fs, fill || '#fff', 0).replace(/<path d="M[^"]*" fill="[^"]*" stroke="[^"]*" stroke-width="5" stroke-linejoin="round"\/>.*?<text/s, '<text');
  S.frame = (cls, x, y, w, h, label) => '<g class="' + cls + '" transform="translate(' + x + ' ' + y + ')"><rect width="' + w + '" height="' + h + '" rx="30" fill="rgba(255,255,255,.28)" stroke="#8A8F99" stroke-width="8" stroke-dasharray="20 14"/><g transform="translate(34 0)"><rect x="0" y="-26" width="' + (label.length * 24 + 44) + '" height="52" rx="26" fill="#8A8F99"/><text x="' + (label.length * 12 + 22) + '" y="10" text-anchor="middle" font-size="32" font-weight="700" fill="#fff">' + label + '</text></g></g>';
  S.plate = (cls) => '<g class="' + cls + '"><ellipse rx="46" ry="12" cy="0" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path d="M-26 -4 Q0 -34 26 -4 Z" fill="#E2B57A" stroke="' + INK + '" stroke-width="3"/></g>';
  S.cloud = (cls) => '<g class="' + cls + '"><path d="M-70 10 Q-96 -26 -50 -34 Q-40 -76 8 -66 Q56 -86 74 -40 Q112 -30 90 10 Z" fill="#B9C6D6" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' + [-50, -10, 30, 70].map((x, i) => '<path d="M' + x + ' ' + (26 + (i % 2) * 8) + ' l-8 26" stroke="#4E89C4" stroke-width="6" stroke-linecap="round"/>').join('') + '</g>';
  S.clock = (cls) => '<g class="' + cls + '"><circle r="34" fill="#fff" stroke="' + INK + '" stroke-width="6"/><path d="M0 0 V-22 M0 0 L16 8" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/></g>';
  S.tag = (cls, text, color) => '<g class="' + cls + '"><rect x="-80" y="-26" width="160" height="52" rx="26" fill="' + color + '" stroke="' + INK + '" stroke-width="4"/><text y="10" text-anchor="middle" font-size="30" font-weight="700" fill="#fff">' + text + '</text></g>';
  S.card = (cls, emoji, text, fill) => '<g class="' + cls + '"><rect x="-110" y="-70" width="220" height="140" rx="16" fill="' + (fill || '#fff') + '" stroke="' + INK + '" stroke-width="6"/><text y="-8" text-anchor="middle" font-size="64">' + emoji + '</text><text y="48" text-anchor="middle" font-size="30" font-weight="700" fill="' + INK + '">' + text + '</text></g>';
})();
