(() => {
  // EP26 review fix 1 (CodeClip.3): (a) 9:16 scene 2 camera eases left as the queue fills so customer_b is not cut by the left edge;
  // (b) scene 3 office_backup stops further left so he no longer overlaps organizer (her free hand and badge side stay visible).
  STAGE.defs.s2.cam.m = [[0, 1980, 535, 1.05], ['busy-0.6', 1980, 535, 1.05], ['busy+0.3', 1880, 535, 1.05]];
  STAGE.defs.s3.actors.rb.x = [[0, 3150], ['ask+0.6', 3150], ['ask+2.4', 2560]];
})();
