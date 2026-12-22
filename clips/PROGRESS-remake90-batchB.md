# Remake 90 s, batch B (EP9 Skill/Will, EP10 Situational Leadership, EP11 Kanban, EP12 OKR) — CodeClip.4

Branch `feature/remake90-batchB-cc4` (from `feature/swot-motion-remake-cc1`). Sets in `clips/r90/epNN-*/case`. Output for review: `Shared/Remake-90s/output/EPxx/`. Nothing here is registered on the site; no merge or deploy.

## Log
- 2026-11-30 voice: ElevenLabs Mind (eleven_v4), 1 take per scene, `tts.py --ts` + `align.py` (character timings), mlx-whisper text check (no tag read aloud). Voice totals: EP9 77.2 s, EP10 74.6, EP11 73.4, EP12 70.7. No cuts needed. Flag sent to ContentWriter: EP11 scene 4 "ถ้าคิวกองที่รอตรวจ" looks like a dropped word (recorded as written).
- 2026-11-30 EP9 done for review: scenes.js (6 scenes), sfx.py (46 effects), rendered both sizes with render_par (4 workers), 82.60 s each (ffprobe), packaged to Shared/Remake-90s/output/EP09/ (MP4 x2, voice-only, covers, source, qc, README-EP09.md). Sent to ContentWriter. Not listened to, not watched continuously (stated in README).
- Shared kit: clips/r90/_common (r90.js people rig + restaurant world, scaffold90.py, make90.sh, chk.sh/cs.sh, package90.sh, qc90.py, cover90.mjs, sfx_base.py). EP10-12 produced in parallel by forks of this agent from the same kit.
- 2026-11-30 EP11 scene 4 narration replaced by ContentWriter ("ถ้างานกองอยู่ในช่องรอตรวจ ก็ปรับขั้นตอนการตรวจ"); scene 4 re-recorded only (12.32 s, voice total 73.68 s, expect full clip about 81.8 s). Old take kept in clips/r90/ep11-kanban/case/voice/prev. Whisper spellings เสก/คำบัง/ไม่ล้าย left as listening items, not changed.
- 2026-11-30 EP10 done for review (fork): 81.90 s both sizes (ffprobe), packaged to Shared/Remake-90s/output/EP10/, listening excerpts in EP10/listen. Not listened to, not watched continuously.
- 2026-11-30 EP9 round 2 (ContentWriter review): mobile scene 5 camera split per task (close on new hire + machine, notebook with dots, helpers sticking the steps card, final wide shot), dot move retimed; both sizes re-rendered, 82.60 s each; before/after stills and listen excerpts (framework name, next-episode line, site name) added to output/EP09.
- 2026-11-30 EP10 round 2: 9:16 cover shifted down 210 px (COVER_DY in cover90.mjs) so the "?" and tick are not behind the title band; README states spoken voice 74.56 s vs voice-only file 81.867 s (EP9: 77.2 vs 82.60).

## 2026-11-30 — พักงานตามที่ผู้ใช้สั่ง (ผ่าน ContentWriter)
- ส่งแล้ว: EP9, EP10 (ไป ContentWriter) — ไฟล์ใน Shared/Remake-90s/output/EP09, EP10
- EP11: ยังไม่ส่ง. บทฉาก 4 ใหม่ + เสียงอัดใหม่แล้ว; ยังไม่ได้เรนเดอร์รอบสุดท้ายที่ตรวจแล้ว, ไม่มี README-EP11, ไม่มี listen/
- EP12: ยังไม่ส่ง. ฉบับใน output/EP12 เป็นรอบแรก (ก่อนแก้). ค้าง 5 ข้อ: ตัวเลขผลลัพธ์ถูกแขน/ปากกาบัง, ภาพแนวตั้งฉาก 3 ตัดขอบกราฟ/แขกขวา, ข้อความ "ชิม/ทวน" เปลี่ยนเป็นไอคอน, ปก 16:9 ครอปให้คนใหญ่ขึ้น, README แก้รอบ 2
- ไม่มีงานเบื้องหลังของผมรันอยู่ ณ จุดนี้ (ตรวจแล้ว). ไม่ merge/deploy/แก้ทะเบียน
- ไฟล์ case ของ EP11/EP12 ที่ commit รอบนี้คือสถานะกลางงาน (WIP) ยังไม่ผ่านการตรวจ

## 2026-12-03 — ตรวจตัวละคร EP09–12 เทียบ Character-Reference-v1 (ContentWriter สั่ง)
- รายงาน/ภาพ: Shared/Remake-90s/audit-batch-B/ (audit-character-reference.md, compare/, sheets/, fix-sample-EP11/)
- ผล: owner/lead ตรง; chef ต้องแก้ทุกตอน; newbie/veteran/ลูกค้า/HP ไม่มีในชุด (veteran ชน receiver, guest ชน organizer)
- ไม่เรนเดอร์จริง ไม่แก้ซอร์ส; ตัวอย่างแก้ทำจากสำเนาซอร์สที่ส่งแล้วนอก repo
- รอ ContentWriter ตัดสินรหัสใหม่/บทบาทก่อนเรนเดอร์จริง

## 2026-12-03 fork B — EP11 central cast re-render done: review-character-v1/ (81.9 s both, 0 decode errors, edge-cut 0/0, covers 400/180, README). Next: EP12.

## 2026-12-03 · fork A · EP9 + EP10 รอบตัวละครกลาง (review-character-v1)
- EP9: render ใหม่ 82.60 วินาที ทั้ง 16:9/9:16, ถอดรหัส 0 ข้อผิดพลาด, edgecheck 0.25 วินาที: 16:9 ถูกตัด 3 เฟรม, 9:16 24 เฟรม (เฟรมเดี่ยวตอนกล้องแพน) → `output/EP09/review-character-v1/` พร้อม README-EP09.md
- EP10: render ใหม่ 81.90 วินาที ทั้งสองขนาด, ถอดรหัส 0 ข้อผิดพลาด, edgecheck: 16:9 4 เฟรม, 9:16 10 เฟรม (ไม่เกิน 0.75 วินาทีต่อครั้ง) แก้กล้องฉาก 6 แนวตั้งแล้ว (เชฟเคยถูกตัด 70.75–72.5) → `output/EP10/review-character-v1/` พร้อม README-EP10.md
- ตรวจพิกเซล MP4 เทียบเฟรมเรนเดอร์ 10 เฟรมต่อตอน: ตรงกัน (ต่าง ≤ 1.35/255 เมื่อจัดเฟรมให้ตรง) ยังไม่มีใครดูต่อเนื่อง/ฟังด้วยหู ไม่ได้ commit
- 2026-12-03 fork B — EP12 central cast re-render done (review-character-v1/): customer_b guest, kit silhouettes painted over, 9:16 static/hard-cut cameras, chart raised 45 so the desk no longer hides 15%, outlines instead of pen on digits, icon-only method cards. 78.80 s both sizes, 0 decode errors, edge-cut 0/0, safe-zone faces 0. NOT watched/listened. check_cast.mjs currently throws a TypeError (cast-all.json now 19 codes) — parent to look.

## 2026-12-03 · fork A · รอบ 2 EP9/EP10 (เกณฑ์ใหม่: คน/มือ/ของที่บทพูดถึงต้องชัด ไม่มีหน้าถูกบัง)
- สำรองรอบ 1 ไว้ที่ `output/EP09|EP10/review-character-v1-round1/` แล้ว render ใหม่จากซอร์สที่ผู้ประสานงานแก้ (EP9 ฉาก 5; EP10 ฉาก 1 แนวตั้ง, ฉาก 6)
- EP9 82.60 วินาที, EP10 81.90 วินาที ทั้งสองขนาด, ถอดรหัส 0 ข้อผิดพลาด; edgecheck 0.25 วินาที EP9: 3 / 27 เฟรม, EP10: 4 / 23 เฟรม (16:9 / 9:16)
- EP10 ฉาก 6 แนวตั้งผมเลื่อนกล้องท้ายฉาก −280→−310 (แขนคนใหม่ถูกขอบตัด 87% ค้าง 4 วินาที หลังคนใหม่ถอยไป x=−500)
- README ทั้งสองตอนมีหัวข้อ "ตรวจตามบทรายช่วง (รอบ 2)" และใช้ 19 รหัสกลาง ยังไม่มีใครดูต่อเนื่อง/ฟังด้วยหู ไม่ได้ commit

## 2026-12-03 EP9 round 3
- help scene: pad (padS) held 30 px above the hand instead of 108 (it covered the mouths of lead and trainee 26.5-30.5 s, ContentWriter 29.75-30.5 s). Rendered both sizes: 82.60/82.60 s, 0 decode errors, edge cut counts unchanged (16:9 3, 9:16 27). Round-2 package kept at output/EP09/review-character-v1-round2/; new = review-character-v1/ (windows-round3 before/after).
- web: OKR exampleTag + closing note (branch feature/web-okr-sample-label-cc4 in repo/web-okr, 0334a21), web.json 70457e2; static build exits 1 because of the Next.js security gate (not changed).

## 2026-12-03 EP11 round 2 (fork B)
- 9:16 recomposed: static cameras per shot with hard cuts (hook 2.92/4.34/5.66, scene 4 at 46.61, close at 68.31) instead of pans; closer on whoever works with board/notebook; sn "?" list and owner notebooks moved off faces. Round 1 kept at output/EP11/review-character-v1-round1/; round 2 in review-character-v1/.
- 81.90/81.90 s, 0 decode errors, edgecheck CUT 0 / safe-zone faces 0 (both sizes); scene 4 audio verified as the approved new take. Still small: hook wide shot, scenes 2/3/5; ~25-30% bare floor; team out of frame after 68.5 s in close. Not watched continuously, not listened.

## 2026-12-03 EP12 round 2 (fork B)
- 9:16 only: hook board 1.3 / table 1.7 (owner hidden in board shots), method board 1.4 / counter 1.45 (cut at res-0.37 so no frame lands inside the 0.001 s camera blend), result 1.18, close 1.2, content moved lower. 16:9 and voice-only md5 identical to round 1. Round 1 kept at output/EP12/review-character-v1-round1/.
- 78.80/78.80 s, 0 decode errors, edgecheck CUT 0 / safe-zone faces 0 (both sizes). Still small: result/close people (zoom limited by group width), 30-40% empty wall on top; empty chairs, no seated silhouettes. Not watched continuously, not listened.

## 2026-12-08 EP12 OKR layout-focus v1
- New case `clips/r90/ep12-okr-layout/` (EP16 layout-focus approach): 6 flat scenes, one focus at a time, people working with objects; 16:9 side by side (base/target, target/result), 9:16 one metric at a time. Hypothetical numbers labelled "ตัวอย่างสมมติ": 30/80/12 → 45/95/16 → 43/96/15, row 2 "สัดส่วนได้อาหารภายใน 15 นาที", only on-time meets target; no branch opening. Cover mode via `window.__cover` (cover.mjs) only.
- Voice reused from `ep12-okr/case/voice` (no new TTS). 78.80/78.80 s, 2364 frames, 0 decode errors; decoded PCM md5 identical to review-character-v1 both sizes; edgecheck CUT 0 / safe-zone faces 0.
- Package: Shared/Remake-90s/output/EP12/layout-focus-v1/ (README-layout-focus.md). review-character-v1 untouched. Not watched continuously, not listened. Not pushed.

## 2026-12-08 EP12 OKR layout-focus v2 (ContentWriter's 6 keyframe notes)
- Summary wording "ถึงเป้า / ยังไม่ถึงเป้า"; result items hold full until the next one (hard swap), summary from ~55.8 s (~6 s); quality clipboard beside the chef at chest height; goal text written phrase by phrase; 16:9 table without the tiny status, bigger target/result; plate hand-over with hands meeting (method and 16:9 close), waiting clock.
- 78.80/78.80 s, 2364 frames, 0 decode errors, PCM md5 identical; edgecheck CUT 0 / safe-zone faces 0. Package output/EP12/layout-focus-v2/ (v1 kept). Not watched continuously, not listened. Not pushed.

## 2026-12-08 EP12 OKR layout-focus v3 (ContentWriter's 2 notes on v2)
- Goal text fades in whole phrase by phrase (ลูกค้า / อยากกลับมา / เติบโต / อย่างมีกำไร as tspans) instead of a clip mask sweeping through Thai glyphs; 9:16 close: owner hidden after part A (his last faded opacity used to stick behind the team); 16:9 close: plate hand-off lowered from face to chest height.
- 78.80/78.80 s, 2364 frames, 0 decode errors, PCM md5 identical; edgecheck CUT 0 / safe-zone faces 0. Package output/EP12/layout-focus-v3/ (v2, v1 kept). Not watched continuously, not listened. Not pushed.

## 2026-12-08 EP12 OKR layout-focus v3 deployed to prd (owner approval relayed by ContentWriter)
- Site: PR #122 (release/ep12-okr-layout-focus from main ecc84c5; commits b420143 desktop, 958dacd mobile, 38e3762 changelog), merge 24f75f9, Pages run 48097528433 success. Only okr.webm/.webp, okr-mobile.webm/.webp, videos.json (title, 79 s, date) and changelog changed; 0334a21, EP09, EP17 not included; no YouTube.
- Live check (headless Chromium, muted): /frameworks/okr/ desktop plays okr.webm 1920×1080, 78.81 s; phone (390 px) redirects to /mobile/f/okr/ and plays okr-mobile.webm 1080×1920, 78.81 s; both advance and reach the end, overflow 0, no console errors; /clips and /mobile/clips show "1:19". Live webm sizes match (7586305 / 7113307 B), posters md5-identical. Still not watched continuously by a person, not listened.

## 2026-12-18 — ปิดรีวิว EP10/EP11 (ContentWriter สั่ง, ไม่ผลิตใหม่)
- ใช้ `output/EP10/review-character-v1` (รอบ 2) และ `output/EP11/review-character-v1` (รอบ 3, 9:16 ใหม่กว่า round2); sha256 ตรง manifest 3 ธ.ค.; ไม่พบฉบับใหม่กว่า
- ตรวจเครื่อง: 81.900 s ทั้ง 4 ไฟล์, decode 0 error, บทคำต่อคำตรง brief, PCM เสียงเดิม, ตัวละครกลาง 19 รหัสตรง, ปก/การ์ดตอนถัดไป/series ถูก, รอยต่อ EP09→12 บทต่อกัน
- พบใหม่: EP10 สมุดบังหน้าเจ้าของ 12.4–18.5 s และ 65.75–68.75 s (เสนอแก้ scenes.js บรรทัด 94–95, 277–278, ยังไม่ทำ); EP11 คลิปบอร์ดบังหน้าชั่วครู่ 6.25–6.5 s
- ชุดรีวิว: `Shared/Remake-90s/review-pack-EP10-11-2026-12-18/` (REVIEW-EP10-11.md, manifest.json, sheets/seams/covers/check)
- ยังไม่มีคนดูต่อเนื่องหรือฟังจริง; ไม่ merge/deploy/YouTube

## 2026-12-18 — EP10/EP11 รอบ 3: แก้ฉาก (ภาพนิ่งเท่านั้น รออนุมัติก่อน render)
- EP10: สมุดลงข้างตัว/ระดับเอวช่วง 12.4–18.5 และ 65.75–68.75 ทั้งสองขนาด; 9:16 retry ภาพกว้าง→cut ใกล้, ask 46.75 หน้าไม่ทับ UI, close จัดตำแหน่งใหม่; ฉากครัวคงเดิม
- EP11: คลิปบอร์ดต่ำ 6.25–6.5; hook ใช้ hard cut แทนเดินผ่านหน้า (16:9 1.08/2.92/4.34/5.66, 9:16 เพิ่ม 1.08); ไม้ชี้ไม่ผ่านหน้า; กองการ์ด/การ์ดย้ายลดต่ำกว่าหน้า; 9:16 close จัดใหม่
- เครื่องตรวจใหม่ `_common/facecheck.mjs` (หน้าโดนบัง), `_common/cues.mjs`; edgecheck/facecheck/cues ออก exit 2 เมื่อหน้าเว็บ error
- EP11 edgecheck/facecheck 0 ทั้งสองขนาด; EP10 เหลือจุดค้าง (16:9 46.5–47.5 ขอบ, 9:16 72.25, 52.5 ถาด 31%) และ EP11 การ์ดผ่านหน้า ≤0.1 s
- ภาพก่อน/หลัง 360 px + diff เว็บ 3 ไฟล์ (ยังไม่ commit เว็บ): `Shared/Remake-90s/review-pack-EP10-11-round3-preview/`
- ยังไม่ render MP4, ไม่มีคนดู/ฟังจริง; ไม่ merge/deploy/YouTube

## 2026-12-18 — EP10/EP11 รอบ 3: render เต็ม (ContentWriter อนุมัติให้ render ยังไม่ใช่ release)
- ก่อน render แก้เฉพาะทางเดินพร็อพ (d16ca10): EP10 ถาดลงถึงโต๊ะก่อนแล้วเลื่อน ผ่านใต้คางเชฟที่ 52.5; 9:16 เจ้าของ/เชฟไปที่กลุ่มตรง cut เดิม 71.73 ไม่เดินผ่านโซน UI ที่ 72.25; EP11 การ์ด 29.4/30.3/53.0/57.4/65.5 จุดกลาง 615→665 และอยู่หลังคนเมื่ออยู่ระดับบอร์ด จุดเริ่ม/จบ/เวลาเดิม ไม่เปลี่ยนกล้อง; เพิ่ม: ใบสั่ง hook ต่ำลง, แขนเจ้าของ 9:16 ท้ายคลิปแคบลง, การ์ด 32.3
- MP4 4 ไฟล์: `output/EP10/review-character-v1-round3/`, `output/EP11/review-character-v1-round3/` (v1 ไม่ถูกทับ, sha256 v1 เดิม); 81.900 s ทุกไฟล์, decode ถึง 1:21.90 error 0, PCM ตรง v1 (05efb4eb03f1 / 404cf156de74); README + compare/ (ก่อน/หลังจาก MP4, cut sheets, ขอบ 46.3–47.5, รอยต่อฉาก)
- ค้าง: EP10 0–0.8 ยอดกองถาดใกล้ปาก (จุดเริ่มเดิม), 55.3–56.1 "?" 17%, 16:9 46.50 หน้าเชฟครึ่งนอกขอบ ~0.2 s; EP11 43.5–44.5 รายการ "?" 19%, 9:16 0.5/9.5–12/68.3, 9:16 ฉากบอร์ดยังภาพกว้าง; ยังไม่ทำปก/WebM
- diff เว็บ 3 ไฟล์ (ข้อความ WIP, videos.json, changelog บังคับรวมคลิป+สูตร WIP; ตัดคำว่าปกใหม่ออก) apply บน origin/main d2c7462 ผ่าน, data test 9/9; ลงพร้อม WebM ใน release เดียว ยังไม่ commit เว็บ
- ยังไม่มีคนดูต่อเนื่องหรือฟังจริง (รวม "คัมบัง" และประโยคปิด); ไม่ merge/deploy/YouTube

## 2026-12-18 — EP10/EP11 รอบ 3: ชุดตรวจครบ (ContentWriter ส่งต่อ "process ต่อได้เลย", ยังไม่ใช่ release)
- ในโฟลเดอร์ round3 ทั้งสองตอน: `web/` WebM VP9+Opus จาก MP4 รอบ 3 (EP10 11.7/7.8 MB 81.908 s, EP11 15.9/7.9 MB 81.907 s, decode error 0) + poster = ปกเดิม; ปก 16x9/9x16 **ใช้ปกเดิมจาก v1** (sha ตรง, ตรงคำถามในชื่อตอน, อ่านได้ที่ 360 px); voice-only PCM ตรง v1; tarball ซอร์ส (scenes.js ตรง repo); narration/timings คัดจาก v1; SHA256SUMS.txt
- รอยต่อ EP09→10→11→12 จากไฟล์สุดท้าย (EP09/EP12 WebM บน prd): การ์ดตอนหน้าต่อกันถูก; EP12 สไตล์ layout-focus ต่างชัด
- QC เครื่องวัด: cut ตรงแผนทุกจุด (EP11 hook 1.10/2.93/4.37/5.67), ค้างเฉพาะการ์ดท้าย, ไม่มีจอดำ; จุดเสี่ยง EP10 16:9 46.53–47.30 แพนเร็ว, 9:16 65.43–65.83, 68.67 สมุดหาย 1 เฟรม (เหมือน v1); loudness -14.8/-14.7 LUFS, TP -1.2/-1.1
- diff เว็บ 2 เพิ่ม madeWith.date 2026-12-18; README preview ระบุแล้ว; ยังไม่ apply/commit เว็บ
- ยังไม่มีคนดูต่อเนื่องหรือฟังจริง; ไม่ merge/deploy/YouTube

## 2026-12-22 — EP10 รอบ 4 + release candidate EP10–11 (ContentWriter สั่งต่อจากผู้ใช้ "ลุยต่อได้เลย")
- EP10 16:9 แพนไปหาเชฟ (46.23–47.63): เร่ง/ผ่อนแบบ smootherstep + ถอยกล้องกลางแพน, เชฟจางเข้าเมื่อหัวอยู่ในกรอบ (commit 5df38b1, a8e60f4; r90.js รับกล้องเป็นฟังก์ชันได้). เวลา บท เสียงเดิม.
- ตรวจทุกเฟรม 45.8–48.2: เชฟถูกตัด 9 → 0 เฟรม; 9:16 เฟรม 73/73 เหมือนเดิม จึงใช้ MP4 รอบ 3 (ไบต์ตรงกัน).
- ส่งที่ output/EP10/review-character-v1-round4/ (81.90 วินาที ทั้งสองขนาด, PCM = v1, compare/ + README + SHA256SUMS).
- EP11 ไม่แก้ (คง cut). ตรวจภาพนิ่ง 1.08/2.92/4.34/5.66, 9:16 46.61/68.31, บอร์ด, ปก 360 px; ปก 16:9 ชื่อเล็กกว่าตอนอื่น รอตัดสิน.
- RC: output/release-candidate-EP10-11-round4-cc4-2026-12-22/ (webm×4, patch, bundle บน main 74d44a3, หลักฐาน). Preview worktree repo/web-ep10-11 branch preview/ep10-11-round4-cc4 (ไม่ push): test 18/18, typecheck, static build ผ่าน, Playwright เดสก์ท็อป/390/360 เล่นได้ 81.9 วินาที ไม่ล้น.
- ยังไม่มีคนดูต่อเนื่องหรือฟังจริง. ไม่ merge/deploy/YouTube.

## 2026-12-22 — EP11 รอบ 4 (ContentWriter: ชื่องานบนการ์ด 9:16 + ปก 16:9)
- 9:16: ชื่องาน สต็อก/อบรม/ซ่อมเตา เป็นป้ายแยกเฉพาะแนวตั้ง ตัว 24 (ซ่อมเตา 21) + แถบสี; WIP 3 ×1.2, เต็ม ขยับขวา. 16:9 ไม่เปลี่ยน (164/164 เฟรมเหมือน). Commit 24366b1.
- ปก 16:9: ตัวอักษร 74/50 → 104/70 (เท่า EP09/10/12), กล้องปก -695,470,1.2 ไม่บังหัวคอลัมน์ ข้อความเดิม.
- ตรวจทุกเฟรม 12–82 (2101 เฟรม): ป้ายล้นการ์ด 0, WIP ทับหน้า 0, WIP–เต็ม ทับ 3.4 px เฉพาะ 30.33–30.53 (เด้งเข้า). cut เท่าเดิม, PCM = round3, 81.90 วินาทีทั้งสองขนาด.
- ส่งที่ output/EP11/review-character-v1-round4/ (README + SHA256SUMS + compare/ ก่อน-หลัง 360 px).
- RC ใหม่: output/release-candidate-EP10r4-EP11r4-cc4-2026-12-22/ (ชุดเดิมไม่แก้). Preview branch +2 commit (095616a, 37e7d46): test 18/18, typecheck, video:check, static build, Playwright ผ่าน, เสิร์ฟไฟล์ตรง round4.
- ยังไม่มีคนดูต่อเนื่องหรือฟังจริง. ไม่ push/merge/deploy/YouTube.

## 2026-12-22 — EP10–11 ขึ้น production (ผู้ใช้อนุมัติผ่าน ContentWriter)
- PR #135 release/ep10-11-round4 → main, merge commit c34f7cd (ฐาน 74d44a3). Pages run 51007636383 build/deploy success.
- ไฟล์บน prd sha256 ตรง RC EP10r4-EP11r4 8/8. Playwright prd: หน้าเดสก์ท็อป/390/360 เล่น 81.9 วินาที, ปกใหม่, ชื่อใหม่, /clips /mobile/clips 27 ตอนเรียงถูก, /updates ผ่าน.
- หลักฐาน: output/deploy-EP10-11-prd-2026-12-22/. ส่ง main commit ให้ CodeClip.3 ทำ EP24–26 ต่อ.
- ไม่ขึ้น YouTube. ยังไม่มีการดูต่อเนื่อง/ฟังจริงโดยผม. dev ยังไม่รับ commit นี้.

## 2026-12-23 — EP07/EP08 character v1 (ผู้ใช้สั่งผ่าน ContentWriter: ปรับ EP4/5/6/7/8/18 ให้ตรงชุดเดียวกัน; ผมรับ EP07–08)
- ซอร์ส `clips/charv1-ep07-08/` (delegation-remake, raci-remake): บท เสียง จังหวะของ batch A v2 เดิม ไม่มี TTS ใหม่ ไม่เร่ง เปลี่ยนคนเป็นรหัสกลาง cast-all ตามบรีฟรายฉาก ไม่มีเจ้าของหนวด/พ่อครัวเสื้อกระดุม/ชายหมวกฟ้า.
- EP07: output/EP07/review-character-v1-2026-12-23/ 2489 เฟรม 83.0 วินาที, PCM MP4 ee162e0f555c2b10 = v2, WebM 188b70633981f222 = live.
- EP08: output/EP08/review-character-v1-2026-12-23/ 2515 เฟรม 83.833 วินาที (container 83.9), PCM MP4 0eaad4302b565511 = v2, WebM 89aaa03213adddca = live, WebM 7.3/6.9 MB.
- framecheck EP08: 16:9 ไม่มีช่วง ≥6 เฟรม; 9:16 มี 1 ช่วง (หัว supplier_rep 64.37–64.57, 7 เฟรม 8%) ที่เหลือ 1–5 เฟรมระหว่างแพน. README แต่ละตอนมีตาราง mapping ทุกฉากและ QC แยกชนิด.
- ยังไม่มีคนดูต่อเนื่องหรือฟังจริง. ไม่ merge/deploy/YouTube.

## 2026-12-23 — EP07/EP08 character v1 fix2 (ContentWriter: หัว chef ล้นระหว่างแพน, ขอบ lead/owner, วงแดง, การ์ดท้าย 9:16)
- EP07 ฉาก tell: กล้องตาม chef+owner (16:9 จาก 28.83 รวมจุดยืน lead x1260; 9:16 จาก 28.53, ป้าย "บอก" 9:16 จบ 28.53) → หัว chef ตัด 29.60–29.97 (12 เฟรม 57%) เหลือ 0 ทั้งสองขนาด.
- EP07 ฉาก ladder: lead เริ่ม x1240 (เดิม 1400) ใน 16:9 → lead ตัด 41.43–41.87 เหลือ 0. คงไว้: owner เดินเข้า 58.30 (6 เฟรม 6%), lead เดินเข้า 9:16 31.33 (6 เฟรม 6%).
- วงแดง hook: rx118/ry138 ยึดหัว owner ไม่ทับตา/ปาก. การ์ดท้าย 9:16 (stage-scene.js ใช้ร่วม): URL ลง 45 px ไม่อยู่ใต้ป้ายชื่อเว็บ.
- ส่งที่ output/EP07/review-character-v1-fix2-2026-12-23/: 2489 เฟรม 83.0 วินาที, PCM MP4 ee162e0f555c2b10, WebM 188b70633981f222 (8.2/7.3 MB), framecheck 46→41 / 84→74 runs.
- EP08 fix2: เปลี่ยนเฉพาะการ์ดท้าย 9:16; MP4 16:9 ไบต์เดิม. ส่งที่ output/EP08/review-character-v1-fix2-2026-12-23/, PCM 0eaad4302b565511, framecheck เท่าเดิม.
- ยังไม่มีคนดูต่อเนื่องหรือฟังจริง. ไม่ merge/deploy/YouTube.
- EP08 fix3 (ContentWriter เพิ่มเติม): ปก 16:9 ย้ายแถบชื่อ (x 730 กว้าง 1060, RACI x 730) ให้ ? เหนือ buyer เห็นครบ ข้อความเดิม; cover-batch.mjs รับตำแหน่งแถบชื่อแบบเลือกได้. ส่งที่ output/EP08/review-character-v1-fix3-2026-12-23/ (วิดีโอไบต์เดิมจาก fix2). ชุดปัจจุบัน: EP07 fix2, EP08 fix3.
