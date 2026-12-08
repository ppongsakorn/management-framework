# EP22 Cost of Delay — layout-focus v1

Brief: Shared/Transfers/eeb667cd-16b1-4a0d-8d2e-6ebe4881042c/EP22-Cost-of-Delay-layout-focus-production-brief-v1.md

## Status (2026-12-09)

- Step 1 done: keyframes in both sizes, waiting for approval before the full render.
- Voice: the original 6 takes from output/review-character-v1/EP22 (md5 identical), no new TTS and no speed change; timeline 81.40 s.
- Output: Shared/Remake-90s/output/EP22/layout-focus-v1/keyframes/
  - EP22-keyframes-16x9-360px.png and EP22-keyframes-9x16-360px.png (12 beats each)
  - desktop/ and mobile/ full-size frames
  - EP22-end-vs-EP23-start-360px.png plus the seam/ frames
- Edge check (0.25 s step): 9:16 no cut people and no face in the UI zones; 16:9 one walk-off at 67.0–67.25 s (the lead leaving on the right).

## Seam with EP23 (to report)

- Matching: the pass, the plate on the right of the shelf and the rail are in the same places in both sizes.
- Not matching: EP23 opens on an empty pass (the plate only, a slip zipping past) and brings the chef and both waiters in later, hanging the "โต๊ะ 4" ticket again. EP22 ends with all three people and the ticket already hung. The end card sits between them, so it is not a hard cut, but the story repeats.
- 9:16: the plate is at x 800 (same as EP23), so it is to the right of waiter_b's line rather than between the chef and waiter_a.

## Next, after approval

Full MP4s in both sizes, covers, script/timing from the real words, per-scene comparison with the old version, README, QC (final MP4 duration <= 90 s, decode to the end, PCM against the original; still / continuous / listening reported separately).

## 2026-12-09 full production (feedback 9687537a, shared EP22/EP23 pass staging)

- s6: the plate sits between the chef and waiter_a in both ratios (left to right: chef, ticket, plate, waiter_a, waiter_b); 9:16 C-beat rebuilt on EP23 s1's layout. EP22's last frame = EP23 v1.1's first frame (seam sheets in both sizes).
- s6 16:9: the lead fades out before the right edge (was cut at 67.0–67.25 s); the log is held at hip height.
- s2 16:9 22.6 s: the owner holds the slips at chest height beside the body, face fully visible; key numbers and assumption notes enlarged in s2–s5.
- Covers "เลื่อนไป 5 มื้อ / เสียโอกาสเท่าไหร่?" (cover-only layout via `window.__cover` in s1, never in the video), no 60/40.
- MP4 both sizes 81.400 s (2442 frames), decode errors 0, PCM MD5 equal to the original in both sizes, -14.5 LUFS; edgecheck: no cut person, no 9:16 face in UI zones.
- Output: Shared/Remake-90s/output/EP22/layout-focus-v1/ (README-layout-focus.md).
- Not done: continuous viewing and listening.
