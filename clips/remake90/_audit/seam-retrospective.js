// proposal only: EP23 scene 1 starts where EP22 scene 6 ends. EP22 end: chef 940, waiters 1270 and 1410 standing, plate on the counter untouched.
// Order kept (chef left, then waiter A, then waiter B) so nobody crosses; waiters only turn and step a little toward the slip.
(() => { const a = STAGE.defs.s1.actors;
  a.ch.x = [[0, 960]]; a.ch.flip = 1;
  a.wa.x = [[0, 1270], ['chef', 1255], ['look-0.4', 1240], ['who', 1235]]; a.wa.flip = -1;
  a.wb.x = [[0, 1410], ['chef', 1400], ['look-0.4', 1380], ['who', 1370]];
  STAGE.defs.s1.props.plate.track = [[0, 1110, 625, 1, 0, 1]]; // plate stays on the counter, nobody holds it, as at the end of EP22
})();
