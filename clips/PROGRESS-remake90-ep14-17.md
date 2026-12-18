# Progress · ชุด C remake 90 วินาที (EP14–17) · branch feature/remake90-ep14-17-cc5

Source brief: Shared/Remake-90s/batch-C-EP14-15-16-17.md + production-standard-2026-11-30.md. Output (review only, not production): Shared/Remake-90s/output/EPxx/.
Tools: clips/_r90/ (mk_ep.py scaffold, r90kit.js parts, snap.py stills, render.sh, package.py, readme.py, cover.mjs). Case folders: clips/r90-<slug>/case.

| EP | status | 16:9 / 9:16 length | notes |
|---|---|---|---|
| 14 Porter's 5 Forces | produced, sent to ContentWriter | 81.30 / 81.30 s | voice: ElevenLabs eleven_v4 "Mind", take a of each scene |
| 15 Ansoff Matrix | produced, sent | 79.10 / 79.10 s | |
| 16 Weighted Decision | produced, sent | 82.40 / 82.40 s | numbers 40/30/20/10, 4x0.40=1.6, 3.3/3.1/3.0, 3.3-0.4=2.9 |
| 17 Pre-mortem v2 (EP27-v2 rig) | produced, to be sent; v1 kept in output/EP17/v1-before-rig | 84.10 / 84.10 s | closes on the site name only (the brief's narration has no next-episode name) |

Nothing here is deployed, merged or registered on the site.

## 2026-12-03 character-reference audit
EP14–16 still the v1 files (md5 identical to v1-before-rig), no v2 conversion started. EP17 v2 matches 5 of the central codes; scenes 3/5/6 use receiver/organizer faces for customers. Sample fix of EP17 scene 3 (customer_a/b/c) in clips/r90v3-sample-pre-mortem (not rendered in full, not replacing EP17). Reports: Shared/Remake-90s/output/audit-character-reference-EP14-17.md.

## 2026-12-03 round 2 after ContentWriter decisions
Central cast extras accepted (customer_a/b/c). Proposed diner_a/b, supplier_rep, rival_worker (sheet in Shared/Remake-90s/output/character-proposals-cc5). EP17 scene 2 imagined-owner sample (same owner at 60% opacity). clips/_r90/gen_cast_central.py + cast-central.js ready; EP14-16 mapping written; nothing rendered, no scenes converted yet.

## 2026-12-03 EP17 character-v1
Rendered full EP17 on locked cast-all.json (18 codes) into Shared/.../EP17/review-character-v1/ (not replacing earlier files). 84.10 s both sizes, decoded to the end. EP14-16 not started yet (next, one at a time).

## 2026-12-03 EP14 review-character-v1
- New case `r90v4-porters-5-forces` (rig27 + shop27 + cast-central (19 codes) + `_r90/lib27.js` street/props helpers; `_r90/mk_v4.py` scaffolds a locked-cast case from a v1 case; voice and sfx cues shared with v1). Final 81.30 s both sizes, ffmpeg decode OK, lint clean (except intended end-card overlay).
- Output: `Shared/Remake-90s/output/EP14/review-character-v1/` (MP4 ×2, covers, voice-only, 0.25 s sheets, README-review.md). Not listened to, not watched continuously. EP15, EP16 next.

## 2026-12-03 EP15 review-character-v1
- New case `r90v4-ansoff-matrix` (same rig27/shop27/cast-central/lib27; lib27 got coin/ghost/bag/pan/office/house props and a `skipLamp` option for `street`). Final 79.10 s both sizes, ffmpeg decode OK, lint clean (except intended end-card overlay).
- Output: `Shared/Remake-90s/output/EP15/review-character-v1/` (MP4 ×2, covers, voice-only, 0.25 s sheets, README-review.md). Not listened to, not watched continuously. EP16 next.

## EP16 Weighted Decision Matrix — review-character-v1 (2026-12-03)
- เรนเดอร์/แพ็กแล้ว: 82.40 วินาที ทั้ง 16:9 และ 9:16, decode จนจบผ่าน, lint ผ่านก่อนการ์ดปิดท้าย; แผ่น 0.25 วินาทีสร้างจาก MP4 สุดท้าย
- ใช้ owner/lead/chef เท่านั้น; ตัวเลขและเสียงเดิม
- จุดค้าง: 9:16 ฉาก 4–5 ขอบ/กล้องตัดบางช่วง, ขยับเพียง ≈44% (16:9), นิ่งนานสุด ≈5.1 วินาที; ไม่ได้ฟังเสียง/ดูต่อเนื่อง
- ที่ค้างจาก EP17: 9:16 diner_a ถูกตัดท้าย, 16:9 ฉาก 4 มือ/การ์ดเล็ก

## EP17 fix1 (2026-12-03)
- `r90v4-pre-mortem/case/scenes.js`: 16:9 ฉาก 4 ซูมกล้องเข้ากระดาน (1.1→1.5), 9:16 ฉาก 6 กล้องท้ายฉากกว้างขึ้น (x 1330, ซูม 1.0) ไม่ตัด diner_a. Output `EP17/review-character-v1-fix1/` (ฉบับก่อนเก็บไว้). 84.10 s ทั้งสองขนาด decode ผ่าน. ยังไม่ได้ฟัง/ดูต่อเนื่อง

## EP14 fix1 (2026-12-03)
- `r90v4-porters-5-forces/case/scenes.js`: ฉาก 1 เส้นทางผู้เดินผ่าน 7–11 วิไม่ซ้อน owner (ครบ 5 คน เลนความลึก); ฉาก 3 ป้ายราคาใหม่ไม่ทับลัง + กล้องเห็นป้าย "ราคา" เต็ม; ฉาก 6 โต๊ะยาว owner ก้าวทีละใบ กระดาษ 0.8 ตราไม่เซ็นบนใบเช่า. Output `EP14/review-character-v1-fix1/` (ฉบับก่อนเก็บไว้, มี compare-*.png ก่อน/หลัง). 81.30 s ทั้งสองขนาด decode ผ่าน, lint ok ก่อนการ์ดปิดท้าย. ยังไม่ได้ฟังเสียง/ดูต่อเนื่อง

## EP15 fix1 (2026-12-03)
- `r90v4-ansoff-matrix/case/scenes.js`: 9:16 ฉาก 1 ป้าย "ค่าเช่าเดินแล้ว" ผูกกับกล้อง อ่านครบ 4.25–8.4 วิ; ลูกค้าเส้นประเว้น 150; ฉาก 5 ป้ายหัวแถวขยับซ้าย owner ถอยไป x 500 + กล้อง 16:9 ปลายฉาก 1330 ไม่บัง "ลูกค้าเดิม/ใหม่". Output `EP15/review-character-v1-fix1/` (ฉบับก่อนเก็บไว้, compare-*.png ก่อน/หลัง). 79.10 s ทั้งสองขนาด decode ผ่าน, lint ok ก่อนการ์ดปิดท้าย. ยังไม่ได้ฟังเสียง/ดูต่อเนื่อง

## EP16 fix1 (2026-12-03)
- `r90v4-weighted-decision/case/scenes.js`: ฉาก 4–5 แบ่งช็อตตามบท (9:16 กราฟซูม 1.25 → โต๊ะ; ฉาก 5 เรียงใหม่แนวตั้ง การ์ด 3 อยู่ในเฟรมตลอด, สมมติฐานใต้กราฟ); ฉาก 2 ช็อตกว้างตอน "รวมร้อยแต้ม" (9:16); ฉาก 3 สูตร ×0.40/=1.6 ขยาย + ป้าย "ทางรับจอง" + 16:9 ซูมกระดาน; ฉาก 6 9:16 ซูม 1.1 ให้รายการตรวจไม่ตัด. Output `EP16/review-character-v1-fix1/` (ฉบับก่อนเก็บไว้, compare-*.png ก่อน/หลัง). 82.40 s ทั้งสองขนาด decode ผ่าน, lint ok ก่อนการ์ดปิดท้าย. ยังไม่ได้ฟังเสียง/ดูต่อเนื่อง; แผ่น 0.25 วินาทีไม่ได้เปิดทีละแผ่น (ดูที่ 360px ทุก 1.2–2.5 วินาที)

## EP16 fix2 (2026-12-03)
- `r90v4-weighted-decision/case/scenes.js`: 16:9 ฉาก 5 การ์ด 4→3 จางก่อนกล้องช็อต B; ฉาก 4 กราฟจางหลังกล้องไปโต๊ะ (ทั้งสองสัดส่วน), 9:16 ฉาก 4 ซ่อนคนที่อยู่นอกเฟรม ไม่เหลือเศษแขน; 16:9 ฉาก 2 การ์ดคะแนน 1–5 ลง 35px ไม่ตัดหัวข้อ. Output `EP16/review-character-v1-fix2/` (fix1 และ v1 เก็บไว้, compare-*.png). 82.40 s ทั้งสองขนาด decode ผ่าน, lint ok. ยังไม่ได้ฟัง/ดูต่อเนื่อง

## EP17 fix2 (2026-12-03)
- `r90v4-pre-mortem/case/scenes.js`: ฉาก 3 (risks) การ์ด "ราคาเดิม"/"ต้นทุน ▲" แยกกัน ไม่ทับกัน/ไม่คลุมหัวลูกค้า; 16:9 เลิกถอยกล้องไกลช่วง 36.3–38.8 (ซูม 1.3 ที่จัดซื้อ+ท้ายคิว), 9:16 กล้อง x 2300. Output `EP17/review-character-v1-fix2/` (fix1 และ v1 เก็บไว้, compare-s3-*.png). 84.10 s ทั้งสองขนาด decode ผ่าน, lint ok. ยังไม่ได้ฟัง/ดูต่อเนื่อง

## EP16 layout-focus-prototype-v1 (2026-12-03)
- ผู้ใช้บรีฟ: element เยอะ focus ไม่ชัด มือถือกับเดสก์ท็อปแทบไม่ต่าง → ทำตัวอย่างเต็ม EP16 ออกแบบ layout แยกสองสัดส่วน (ไม่ใช่ซูม/ครอป) เคสใหม่ `r90v4-weighted-layout/case` (สำเนาเสียง/timeline/sfx ของ EP16 fix2; เขียน `scenes.js` ใหม่เป็นพิกัดหน้าจอแบนต่อสัดส่วน ไม่มีกล้อง/ร้านเต็มฉาก)
- ขั้นตอน: แผ่น keyframes 5 จังหวะต่อสัดส่วน (เปิด/เกณฑ์/สูตร/ผลรวม/พลิกผล) เปิดตรวจแล้วปรับ (ชื่อแถวชนแท่ง, สูตรทับตาราง 9:16, ป้ายทับค่า, มงกุฎทับค่า, เรียงฉาก 6 ใหม่) → เรนเดอร์เต็ม → แพ็ก `output/EP16/layout-focus-prototype-v1/`
- ผล: 82.40 วินาทีทั้งสองสัดส่วน decode ผ่าน lint ผ่าน (ยกเว้นการ์ดปิดท้ายตั้งใจ) เสียงหลังรวมตรง fix2 ทุกตัวอย่าง (maxdiff 0) การเคลื่อนไหว 40.4% / 38.2% (fix2 56.6% / 43.3%) ลดตามบรีฟ ไม่เติมเพื่อเปอร์เซ็นต์
- ตรวจแล้ว: ภาพนิ่งจาก MP4 สุดท้าย; ยังไม่ได้เล่นต่อเนื่อง/ฟังเสียง
- รอบแก้ตาม ContentWriter (a976200f): วลีคำถามฉาก 4 ครบวลี, สเกลแท่งเดียวกันทุกช็อต, มงกุฎย้ายตรง "ชุดมื้อด่วนขึ้นนำ", ฉากปิดเพิ่มภาพลงมือทดสอบ + "กำไร 4 → ?"; เรนเดอร์/แพ็กใหม่ 82.40 วินาที decode ผ่าน เสียงตรง fix2 ทุกตัวอย่าง

## EP16 layout-focus-prototype-v1 deployed to prd (2026-12-08)
- Owner approved the deploy (via ContentWriter, 885327d3). Only EP16 went up: release branch `release/ep16-layout-focus` from main a3005e1, PR #121 merged (merge commit ecc84c5), 6 files (2 WebM, 2 posters, videos.json, changelog). EP14/15/17 and clip sources were not included.
- WebM (VP9 + Opus, crf 34) encoded from the approved MP4s (5.40 MB 16:9, 5.28 MB 9:16). Posters are the existing covers (old tool, not redesigned). Title and briefHash unchanged; durationSec 82 and date 2026-12-08.
- Live check on prd: both files 200 with the new sizes; the page plays both sizes (duration 82.4 s, currentTime advancing, no errors, no horizontal overflow); /clips and /mobile/clips show 1:22 on EP16, 27 clips.
- Not done: continuous watching and listening by me; real phone test. `dev` was not updated (it was already behind main).

## EP17 Pre-mortem layout-focus v1: keyframes (2026-12-08)
- New set `r90v4-premortem-layout/case` (fix2 voice, script and timing unchanged, 84.10 s; fix2 set untouched). New flat `scenes.js`: no shop backdrop and no camera; 9:16 stacks one cause/action mid-screen, 16:9 pairs left/right (today vs imagined, cause vs effect, signal vs response).
- Keyframe sheets at matching times for both ratios (`_r90/keyframes.py`) in `Shared/Remake-90s/output/EP17/layout-focus-v1/keyframes/`. Sent to ContentWriter before the full render.
- Not done yet: full render, cover, 360 px comparison, README, decode/audio checks.

## EP17 Pre-mortem layout-focus v1: six fixes + full render (2026-12-08)
- ContentWriter's six points done in `r90v4-premortem-layout/case/scenes.js`: scene 4 counts 5→3 leave→2 with a green real-pickup slip per box; mobile scene 2/3 groups larger; phone beside the ear (face clear); scene 1 mobile arm exits off the bottom; profit bar labelled "กำไร"/"เกณฑ์"; scene 6 record B starts/stops by cause (green start dot, red stop dot, question held ~2.5 s).
- After the first 360 px check: mobile risks pair 2 raised (text no longer touches the table), close slips start below the "มารับจริง" label.
- New cover (`cover.html`), helpers `_r90/compare360.py` (old/new at 360 px) and `_r90/sheet360.py` (whole-clip stills).
- Output `Shared/Remake-90s/output/EP17/layout-focus-v1/` (pre-fix keyframes/compare kept in `before-fixes/`). 84.10 s both sizes, decode to end clean, PCM byte-identical to fix2, lint ok. Checked as stills and 4 fps strips only; continuous playback and listening not done.

## EP17 Pre-mortem layout-focus v1 deployed to prd (2026-12-18)
- Owner's order via ContentWriter (e0e211d9). Only EP17 went up: release branch `release/ep17-pre-mortem-layout-focus` from main bbb28da, PR #126 merged (merge commit d3fa180), 6 files (2 WebM, 2 posters, videos.json, changelog). Title "Pre-mortem: จองเต็ม แต่ทำไมยังขาดทุน?"; durationSec 84 (was 137). The voice is the existing ElevenLabs track.
- The first deploy (run 50125928136) failed: tokenizers 1.0 broke `build-search-model.py`, not EP17. CodeClip.2 fixed it in PR #127 (dev) and #128 (main); run 50127336234 passed and put EP17 live.
- Live check: 4 files byte-identical to the release. In Chromium, desktop `/frameworks/pre-mortem/` and phone-size `/mobile/f/pre-mortem/` played in real time from the play button to the end (84.108 s, 0 dropped frames, no stall after start, no page or media error); seek to 50/76.5/83 s works; sound signal present. `/clips/`, `/mobile/clips/`, `/updates/` show the new title and 1:24. Stills every ~2 s of that playback were viewed.
- Machine transcript matches the script except "พรีมอร์เท็ม" (65-67 s), written as "Prima Temp"; a person should listen to it.
- Seen on desktop: the site's "ตอนหน้า" chip (last 25 s) sits almost against the scene headline at about 65 s and 77 s. Not covered at 1366 px; narrower widths not checked.
- Not done: a person watching or listening from start to end; a real phone.

## 2026-12-18 — รีวิวปิดงาน EP14/EP15 (fix1) ตามคำขอ ContentWriter 9ebd4800
- ตรวจ `review-character-v1-fix1` ของ EP14/EP15 (ไม่มีเวอร์ชันใหม่กว่า) ความยาว 81.30/79.10 วิ ทั้งสองสัดส่วน, decode ผ่าน, เสียง PCM ตรงต้นฉบับ (ไม่มี TTS/เร่ง), ถอดเสียงด้วยเครื่องตรงบท
- ตรวจภาพนิ่งทั้งคลิป ปก จุดต่อ 13→14→15→16 และหน้าเว็บ (ยังเป็นคลิปเก่า 183/124 วิ, ชื่อ EP14 เก่า)
- ยังไม่ได้ดูต่อเนื่องและยังไม่ได้ฟังจริง
- จุดค้าง 8 ข้อ (สไตล์ layout-focus vs rig, เฟรมว่าง EP15 9:16, ป้าย "กลับมาบ่อยขึ้น ↑", ป้ายกำไร/เชฟ, framing 9:16, ปก 9:16, ใบเช่า, จุดเดิมใน README fix1)
- หลักฐาน: `Shared/Remake-90s/output/review-EP14-15-cc5-2026-12-18/` — ยังไม่ merge/deploy/YouTube รอ ContentWriter ตรวจเนื้อหา

## 2026-12-18 — EP14/EP15 fix2 (คงโครง fix1) ภาพก่อน/หลัง ตามคำขอ ContentWriter 122bc246
- ใบเช่า = ใบพับแบบ EP13 หัว "ใบเช่า" ไม่มีจุดแดง (`_r90/lib27.js`); EP14 ป้ายราคาพ้นหน้า, ฉาก 6 กระดาษไม่บังตัว + "ยังไม่เซ็น", ใบเช่าอยู่ในเฟรมท้าย 9:16
- EP15 ป้าย "กลับมาบ่อยขึ้นไหม?" ไม่มีหัวใจ, 37.6–38.3 ค้างคนรับออร์เดอร์+ออฟฟิศ, ตารางเจ้าของไม่บังข้อความ, ปิดท้ายแยกจังหวะ เชฟ=กำไร หัวหน้าหน้าร้าน=ลูกค้าใหม่ เจ้าของ=ภาระครัว
- ปก 9:16 ใหม่ทั้งสองตอน (หน้า มือ ใบเช่า ชื่อเต็ม)
- หลักฐาน: `Shared/Remake-90s/output/review-EP14-15-fix2-stills-cc5-2026-12-18/` — ยังไม่ render เต็ม รออนุมัติภาพ; ยังไม่ merge/deploy/YouTube

## 2026-12-18 — EP14/EP15 fix2 render เต็ม (ContentWriter 84d8b3c6 อนุมัติภาพนิ่ง)
- แก้เพิ่มก่อน render: EP15 ป้ายชุดพร้อมปรุงในฉากปิดย่อ/ย้ายให้อยู่ในเฟรมแล้วซ่อนก่อนกล้องไปเชฟ; ตรวจแผ่นเฟรมแล้วแก้เพิ่ม: EP15 ตารางเจ้าของยืนช่องกลางตั้งแต่ก่อนกระดานขึ้น (เดิมเดินผ่านหน้าคอลัมน์ซ้าย), กล้องฉากปิดไม่ให้กระดาษ/ป้ายติดขอบตอนค้าง; EP14 ฉาก 3 9:16 ป้าย "ไม่เอา!" อยู่ในเฟรมแล้วจางก่อนแพน
- Output `Shared/Remake-90s/output/EP1{4,5}/review-character-v1-fix2/` 81.30/79.10 วิ, decode ผ่าน, PCM ตรง fix1 ทุกไบต์; ตรวจแผ่นเฟรมช่วงเปลี่ยนกล้อง; ยังไม่ดูต่อเนื่อง/ไม่ฟังจริง; ยังไม่ merge/deploy/YouTube

## 2026-12-18 — EP14/EP15 fix2 QC ทั้งคลิปก่อนปล่อย + รอยต่อ + ร่างชุดปล่อย (ContentWriter f76fe9f7)
- เครื่องตรวจทั้ง 4 MP4 ทุกวินาที: decode 0, ไม่มีเฟรมดำ, ภาพค้างอยู่ในการ์ดท้ายเท่านั้น; เสียง EP14 −15.0 LUFS/−0.7 dBTP, EP15 −14.8/−1.0, ไม่มี clip/เงียบผิดที่; ถอดคำใช้ผล fix1 (PCM ตรง)
- จุดไม่กระทบสาระ (ไม่ render): EP15 9:16 55.0–60.2 หัว "ขายอะไร" ชิดขอบซ้าย (กล้อง matrix z1.37); EP14 56–62.7 ใบเช่าบังคำ "ชุด" ในป้ายชุดอาหารไปออฟฟิศ
- รอยต่อ 13→14→15→16 จาก WebM prd + MP4 fix2 ต่อกันได้ (สไตล์ยังสลับ)
- ร่าง videos.json/changelog (patch), WebM VP9 crf 34 ×4 (13.6/11.0/9.7/8.1 MB) + ปก; video check ผ่าน, npm test 18/18 บนสำเนา main ชั่วคราว
- ดูต่อเนื่อง/ฟังจริงยังไม่ได้ทำ (ระบบทำไม่ได้); ยังไม่ merge/deploy/YouTube
- หลักฐาน: `Shared/Remake-90s/output/review-EP14-15-fix2-release-cc5-2026-12-18/`

## 2026-12-18 — EP14/EP15 fix3 แก้ภาพ 2 จุด + ชุดปล่อยสุดท้าย (ContentWriter 1485711f)
- EP14 ฉากกลับร้าน ทั้งสองขนาด: ใบเช่าวางที่ขอบโต๊ะซ้ายรูป (1572, FLOOR−142) แทนทับมุมรูป → ป้าย "ชุดอาหารไปออฟฟิศ" อ่านครบ 57.5–62.7 วิ ไม่บังหน้า
- EP15 9:16 ฉากตาราง: keyframe กล้องหลังซูม z1.37/cx1476 → z1.075/cx1372 (เวลาเดิม 54.33–55.03) เห็น "ขายอะไร" + ของเดิม/ของใหม่ครบ, ไม่มีเศษขอบซ้าย, ยังเห็นพักไว้ก่อน/สูตร แพ็ก คนซื้อ/เชฟ/เจ้าของ
- Output `Shared/Remake-90s/output/EP1{4,5}/review-character-v1-fix3/` (EP15 16:9 = สำเนา fix2 ทุก byte; render ใหม่ภาพตรงทุกเฟรม) PCM ตรง fix2 ทุก byte, 81.30/79.10 วิ; PSNR ต่างจริงเฉพาะช่วงแก้
- ชุดปล่อยสุดท้าย `Shared/Remake-90s/output/review-EP14-15-fix3-release-cc5-2026-12-18/` (WebM ใหม่ 3 ไฟล์ + ansoff.webm เดิม, patch เดิมผ่าน apply --check กับ main d2c7462, ก่อน/หลัง, QC, seams ใหม่); README fix2 ชี้ไป fix3
- ดูต่อเนื่อง/ฟังจริงยัง pending; ไม่ใช่อนุมัติ release; ไม่ merge/deploy/YouTube; ไม่แตะ dev/main

## 2026-12-18 — EP14/EP15 fix3 เตรียมหน้าเว็บ + build + preview (ContentWriter 3fcee432, ผู้ใช้ "OK ละ ต่อได้เลย")
- branch `release/ep14-15-character-fix3` จาก main d2c7462 (push แล้ว ไม่มี PR): a8f91d4 desktop, a4cd535 mobile, f1cf39d videos.json+changelog (patch fix3)
- test 18/18, typecheck ผ่าน, static build 144 หน้า; preview ในเครื่อง: 4 หน้าคลิปเล่นไฟล์ fix3 ถูกขนาด/ความยาว (81.308/79.107), ไม่ล้น 360/390/1366, ไม่มี console error, /clips ลำดับ 13→17 ถูก
- หลักฐาน `Shared/Remake-90s/output/review-EP14-15-fix3-release-cc5-2026-12-18/web-preview/`
- ไม่ merge/deploy/YouTube; ดูต่อเนื่อง/ฟังจริงยัง pending

## 2026-12-18 — EP14/EP15 fix3 ขึ้น prd (ผู้ใช้ "deploy ได้เลยครับ" ผ่าน ContentWriter 04bc43b7)
- PR #134 merge commit 74d44a3 (10 ไฟล์), Pages run สำเร็จ; ไฟล์ 8 ไฟล์บน prd sha256 ตรงชุด fix3; 4 หน้าคลิป + /clips /mobile/clips /updates ถูก
- หลักฐาน `Shared/Remake-90s/output/review-EP14-15-fix3-release-cc5-2026-12-18/prd-check/`
- ยังไม่ได้: คนดูต่อเนื่อง/ฟังจริง, มือถือจริง, YouTube; dev ยังไม่มีงานนี้
