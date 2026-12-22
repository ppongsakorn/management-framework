/* stage-kit.js: small authoring helpers shared by the remake episodes (loaded after stage.js and stage-scene.js). */
(() => {
  const CF = window.CF, SD = CF.stage, { actor, prop, pin, show, head, hand, at, SC, C } = SD;
  const eio = CF.K.eio;
  const Kit = {
    // an actor reaches out (pose "give"), the prop travels from its hand to `slot`, the hand relaxes
    place(a, h, p, t0, t1, slot, arc) { a.pose(h, t0 - 0.3, 'give', 0.3); p.go(t0, t1, slot, arc === undefined ? 34 : arc); a.pose(h, t1, 'down', 0.3); },
    // hand a prop over: giver reaches, receiver reaches, prop goes from giver's hand to receiver's hand
    pass(giver, gh, taker, th, p, t0, t1, hd) { giver.pose(gh, t0 - 0.3, 'give', 0.3); taker.pose(th, t0 - 0.2, 'give', 0.3); p.go(t0, t1, hd, 18); giver.pose(gh, t1 + 0.1, 'down', 0.3); taker.pose(th, t1 + 0.3, 'hold', 0.3); },
    // a prop picked up from where it lies by `a` (reach, then it follows the hand)
    take(a, h, p, t0, t1, hd) { a.pose(h, t0 - 0.3, 'give', 0.3); p.go(t0, t1, hd, 20); a.pose(h, t1, 'hold', 0.3); },
    // walk and face the direction of travel
    go(a, t0, t1, x, face) { const fx = a.x.last(); a.turn(t0 - 0.2, face === undefined ? (x >= fx ? 1 : -1) : face, 0.2); a.walk(t0, t1, x); return a; },
    // a spinning clock above an actor's head (waiting)
    clockUpdate: (el, t) => { const h = el.pi.querySelector('.hand'); if (h) h.setAttribute('transform', 'rotate(' + (t * 220).toFixed(1) + ')'); },
    flick: (el, t) => { const s = el.pi.querySelector('.spk'); if (s) s.style.opacity = (0.5 + 0.5 * Math.sin(t * 40)).toFixed(2); },
    board: (x, y, w, h) => SC && (SD.R(x, y, w, h, '#fff', ';stroke:' + C.INK + ';stroke-width:6') + SD.R(x - 8, y + h, w + 16, 12, C.WOOD, ';stroke:' + C.INK + ';stroke-width:4')),
    sign: (label, o) => Object.assign({ label, fs: 26 }, o || {}),
    colors: { tub: C.GRN, pan: C.ORG, ticket: C.RED },
  };
  CF.kit = Kit;
})();
