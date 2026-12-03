// EP22 scene 6: both waiters stand a little closer (x 1240 / 1340) so waiter_b is fully inside the 9:16 frame (frame ends ~x1467); plate stays on the counter at 1095, nobody holds it.
(() => { const a = STAGE.defs.s6.actors; a.wa.x = [[0, 1240]]; a.wb.x = [[0, 1340]]; })();
