// EP23 scene 1 starts where EP22 scene 6 ends: chef x~940 (stays at 960), waiter_a 1240, waiter_b 1340 standing, plate on the counter untouched.
// Order kept (chef left, waiter A, waiter B) so nobody crosses; the waiters only turn and step a little toward the slip.
(() => { const a = STAGE.defs.s1.actors;
  a.ch.x = [[0, 960]]; a.ch.flip = 1;
  a.wa.x = [[0, 1240], ['chef', 1235], ['look-0.4', 1232], ['who', 1230]]; a.wa.flip = -1;
  a.wb.x = [[0, 1340], ['chef', 1342], ['look-0.4', 1346], ['who', 1350]];
  STAGE.defs.s1.props.plate.track = [[0, 1095, 625, 1, 0, 1]]; // same x as the plate at the end of EP22
})();
