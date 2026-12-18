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

## 2026-12-08 EP9 story-focus v1 (CodeClip.2, branch feature/ep09-story-focus-cc2)
- New case `clips/r90/ep09-skill-will-sf/case/`: six scenes retold around one question (trainee vs experienced_staff), round-3 voice/music/sfx unchanged. Storyboard (23 keyframes, 9:16 at 360 px) sent to ContentWriter first.
- Rendered both sizes: 82.60/82.60 s, 2478 frames, 0 decode errors, −14.5 LUFS; decoded audio sample-identical to round 3; edgecheck CUT 0 / safe-zone faces 0. Close 16:9 opening camera 1680→1620 (half figure at the right edge).
- Output `Shared/Remake-90s/output/EP09/story-focus-v1/` (MP4s, covers, storyboard, compare vs round 3, story-beats.json, README). Stills viewed; 0.5 s frame sheets viewed; not watched in real time, not listened.

## 2026-12-08 EP9 story-focus v2 keyframes (CodeClip.2, ContentWriter review of v1 storyboard)
- Plain floor and ground in every scene (no walls, hood, stove, window, plants); only people plus the menu, order slip, rota or machine the line is about. 16:9 = one full frame or two related halves (cause | help), no three small panels, no wrong-dish hold on the left. 9:16 = one event centred in a full frame.
- Fixed: help 29.5/30.3 seam (evidence on its own counter), close 73-75 edge figures (cut instead of pan to the desk), change 60.8 record card on plain floor below short panels, no green tick on the new machine (screen blinks while the trainee taps, lead's hand on the machine, card says "กำลังฝึก"), close summary row การสอน → การรับฟัง → ความไว้ใจ complete in both sizes from 67.9 s.
- Keyframes (28 per size) in `Shared/Remake-90s/output/EP09/story-focus-v2/keyframes/`; edgecheck on the current timeline: CUT 0 both sizes, safe-zone faces 0 (screen edges only; 16:9 panel seams checked by eye on stills). No full render yet; voice unchanged (round-3, 82.60 s).
- Covers v2 (ContentWriter a7eb599c): subtitle "คนใหม่ส่งผิด · คนเก่างานล้น" (old line implied motive beyond "ช่วงนี้งานแน่นมาก"); 16:9 at 4.3 s with COVER_DY=140 so the order rail clears the title band; 9:16 at 7.9 s title on top with DY 260, duty board uncovered. Files in `story-focus-v2/covers/`, README-v2-keyframes.md. Package step will need COVER_DY for desktop too.

## 2026-12-08 EP9 story-focus v1 published on prd (user approval relayed by ContentWriter: "Skill / Will Matrix ผมโอเคละ deploy ได้เลย")
- Release branch `release/ep09-skill-will-story-focus` from main, PR #123 (6 files: skill-will-matrix(.webm/.webp, -mobile), videos.json title "Skill / Will Matrix: ทำไมช่วยสองคนนี้เหมือนกันไม่ได้?" 196→83 s, changelog), merge commit 9cb23c4, Pages run 48104583416 success. WebM: VP9 crf 34 two-pass + Opus 96k from the v1 MP4s, 82.607 s, 8.0/6.8 MB; posters = v1 covers.
- prd checked with Playwright (results + screenshots in output/EP09/story-focus-v1/prd-check/): served WebM md5 = local; both pages play, 82.607 s, seek to end fires ended + end screen to EP10; /clips and /mobile/clips show 1:23 and the new posters; 0 console errors, 0 HTTP 4xx, 0 px horizontal overflow (1440, iPhone 13, 360). Not watched continuously or listened on prd.
- v2 (plain-background revision) stays separate on feature/ep09-story-focus-cc2, not published. Not done: dev branch not synced, framework example/diagram not rewritten to the clip story, no YouTube.

## 2026-12-18 EP9 page content matched to the live v1 clip (CodeClip.2, ContentWriter ba70419d): ready, NOT live
- Branch `release/ep09-skill-will-page-content` (8e2835d, from main d3fa180): new how/steps/example/diagram for skill-will-matrix, RACI added to `related.before`, changelog entry. No file under `public/` changed. Local build checked on desktop, dark, 390 and 360: texts present, old wording gone, 0 px overflow, 0 console errors, EP8/EP10 links work. No PR yet; held until EP17 is live, as CodeClip.5 asked.
- Deploy blocker found: Pages run 50125928136 (EP17, PR #126) failed in `search:model` because CI installs tokenizers unpinned and 1.0.0 has no `Tokenizer.encode_batch`. Fix for both versions in PR #127 (dev) and #128 (main), not merged; model output byte-identical with 0.23.3 and 1.0.0 locally, not yet run on CI. Pinning in pages.yml was not possible: the token has no `workflow` scope. Waiting for CodeClip.5 to choose who merges.

## 2026-12-18 EP9 page content and deploy fix: live (supersedes "ready, NOT live" above)
- Deploy fix: PR #127 (dev, 1794d6f) and #128 (main, 5abfe91); `build-search-model.py` uses `Tokenizer.compile()` when it exists. Pages runs 50127318081 and 50127336234 success; live search scores identical to before. Run 50127336234 also put EP17 live (checked by CodeClip.5). `pip install` in pages.yml is still unpinned, so a future library release can break the build again; pinning needs a token with the `workflow` scope.
- Page content: PR #129, merge c75fcbd, Pages run 50129605266 success. Live checks (desktop light/dark, 390, 360): new texts 8/8, diagram 3/3, old wording 0, page overflow 0 px, console errors 0, 4xx 0, RACI and Situational Leadership links 200. Clip and cover md5 unchanged, 82.607 s, ended and next link work on both pages, /updates shows the entry.
- Live search after: v3 MRR 0.898 -> 0.896, hit@1 0.83 and hit@3 0.97 unchanged; one query moved ("วิธีโค้ชลูกทีมใน one on one", 2 -> 3).
- Evidence: `Shared/Remake-90s/output/EP09/page-content-live-check/`. Not done: real phone, dev content sync, `docs/videos/series.md` lines 19 and 105 (old story), `when` text unchanged. Phone diagram scrolls sideways inside its frame.

## 2026-12-18 EP9 phone diagram as cards, series doc, dev sync: live (ContentWriter 74cc5547)
- PR #130 (main, 3089696, Pages run 50131496761 success): the phone Diagram tab of skill-will-matrix shows four stacked cards built from the same diagram spec (`components/mobile/MMatrixCards.tsx`, opt-in `mobileDiagram: "cards"`, one page only; a test checks cell labels against the axes). `docs/videos/series.md` lines 19 and 105 describe story-focus v1.
- PR #131 (dev, 5c88c67, run 50131478386 success): EP09 page content, cards, series lines and two changelog entries only. dev still has the old 196 s EP09 clip and its clip record, so page text and clip differ there. Promoting dev to main later may conflict at the top of changelog.json.
- Checked live on prd and /dev at 390, 360, 320 and 360 dark: 7/7 texts, page overflow 0, inner sideways scroll 0, smallest text 13.5 px, console errors 0. Desktop 2x2 picture byte-identical, clip and cover md5 unchanged, search scores unchanged, three other phone pages unchanged. Evidence in `output/EP09/page-content-live-check/mobile-cards/`.
- Not done: real phone; clip not watched or listened to continuously. `docs/videos/production.md` line 267 still lists the old EP09 clip (3:16).

## 2026-12-18 EP9 clip on dev matches prd; production log fixed (ContentWriter fe377206)
- PR #132 (dev, merge 6437d6c, Pages run 50204202954 success): the two clips and two covers of skill-will-matrix copied byte-for-byte from main, plus main's skill-will-matrix record in `data/videos.json` and main's episode-9 clip changelog entry. No other episode's files. `docs/videos/production.md` line 267 now reads 1:23 and keeps 3:16 as the earlier clip.
- PR #133 (main, merge d2c7462, run 50204222622 success): the same production log line, docs only.
- Live md5 identical on prd and /dev: webm 0e1c3069…, mobile webm d7e3f284…, webp dccf885d…, mobile webp 5c1dc203…; both clips 82.607 s (ffprobe of the downloaded files and the browser).
- Live player check on /dev and prd, desktop 1440 and iPhone 13 size: cover loads, length 1:23, new title on page and /clips, old title absent, plays, seeking to the end ends with the EP10 card, console errors 0, HTTP errors 0, overflow 0. Evidence in `output/EP09/page-content-live-check/dev-clip-sync/`.
- Not done: nobody has watched or listened to the clip continuously; no real phone.
