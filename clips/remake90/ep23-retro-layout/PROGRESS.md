# EP23 Retrospective · layout-focus v1 · progress

Branch `feature/ep23-retro-layout-cc3` (no merge, no deploy, no site or YouTube this round).

- 2026-12-08 step 1 done: scenes.js for both ratios on the flat CF/R90 framework; voice/clip.json copied from review-character-v1 unchanged (md5 of the six FLACs identical).
  Keyframes at 360px for review: `Shared/Remake-90s/output/EP23/layout-focus-v1/keyframes/` (8 beats, both sizes, full-size frames in `full/`).
  Geometry check (edgecheck, every 0.25 s, whole timeline): no person cut by the frame edge in either size; no 9:16 face in the platform UI zones.
- Next, only after the keyframes are approved: full MP4 both sizes, covers, old vs new comparison, README, QC (duration from final MP4s, decode to end, PCM vs original, continuous viewing).
- 2026-12-09 keyframes round 2 (feedback 3 points): flip finishes before the plate is lifted, owner seated level and writing on the paper, readable sheet labels, plate and ticket beside the chef in 9:16. Evidence: `output/EP23/layout-focus-v1/keyframes-r2/`.
- 2026-12-09 full production done: MP4 both sizes 83.40 s (video 2500 frames), decoded to the end, PCM MD5 equal to the original in both sizes; covers "เห็นทั้งคู่ แล้วใครรับ?" (cover-only pose via `window.__cover` in s1, never used in the video); before/after 9 points; script/timing; README; qc/. End fix after the first full render: the whole scene fades with the end veil (the owner used to vanish first and leave the phone floating).
- Not done: continuous viewing and listening (nobody has watched or listened). EP22-end vs EP23-start comparison waits for EP22.
- 2026-12-09 v1.1 (feedback 9687537a, shared EP22/EP23 pass staging): s1 opens in EP22's end state (chef, hung "โต๊ะ 4" ticket, plate waiting, both waiters present from frame 0; no zip slip, no re-hang, nobody fades in). Same left-to-right order in both ratios: chef -> ticket -> plate -> waiter_a -> waiter_b (9:16: chef 165, ticket 370, plate 720, waiter_a 720/1590, waiter_b 935/1500). The chef points at the ticket on "หัวหน้าครัว"; the green "รางใหม่" tag from EP22 pops on "บัตรไปเร็วขึ้น". s3 9:16 closing beat: waiter_a on the plate's side; plate moved onto the shelf (675). Voice and effects unchanged (PCM MD5 equal to the original). Output: `output/EP23/layout-focus-v1.1/` (v1 kept).
