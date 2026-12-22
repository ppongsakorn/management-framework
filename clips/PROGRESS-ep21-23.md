# EP21–23 progress (branch feature/clips-ep21-23)

Brief from ContentWriter on the owner's order (no narration text given, only the story): EP21 Value Stream Mapping, EP22 Cost of Delay, EP23 Retrospective. I wrote the narration myself from the brief; ContentWriter reviews the script as produced, episode by episode. Continuity point is the EP20 clip and page on prd. No specific menu. One Thai female voice (same as before), hook within 5 seconds, 2–3 minutes each. EP24–26 are only a plan and are not produced. prd only after ContentWriter's go (relaying the owner).

**Update 2026-11-29 13:4x:** ContentWriter then sent the full production script (EP21-23-production-script-v1.md, in Shared/Transfers). My own scripts and numbers were discarded; narration, scenes, sound cues and web data were rebuilt from that script. The first narration takes (from my text) were deleted and regenerated.

Numbers in the script (all hypothetical, labelled in the clips): EP21 one new order: 4 wait + 1 take + 2 kitchen wait + 4 cook + 3 hand-off wait + 1 deliver = 15; working 1+4+1 = 6, waiting 4+2+3 = 9 (checked); EP22 base of 5 lunches: path A 6 customers x 2 min = 12 per lunch, x5 = 60; path B 4 x 2 = 8, x5 = 40 (checked; not added; counted over different orders); EP23 no numbers, no claim of success, office message (twenty sets next Friday) cut before the owner answers.

## Status
- [x] scripts from ContentWriter's v1 and scaffolds; narration regenerated
- [x] scenes.js, sfx cues, web.json rewritten for the new script
- [ ] Whisper pick (running), layout stills, render, finish, covers, previews, dev PRs one per episode, live check, reports one episode at a time

## EP24 (added 2026-11-29 14:0x, request from ContentWriter, script file EP24-second-order-thinking-production-v1.md)
Read the whole file (scenes 1-6 and the web text). Second-Order Thinking, 6 scenes word for word, plan 2:16. Twenty sets is only the number asked about; seventeen is a count interrupted in a what-if; the meeting time (12:30) is not shown (it belongs to EP25); ends before the answer; closing card names Backcasting. Same branch feature/clips-ep21-23, folder clips/second-order-thinking. Status: narration generated; scenes, cues and web.json written; Whisper, render and dev pending.

## Checkpoint 2026-11-29 14:2x (owner asked whether work can pause / be split)
Done: EP21, EP22, EP23 narration chosen by Whisper (voice/words.json); EP24 Whisper still running in background (pick.py, scenes 1-3 of 6 done at this time). All four have scenes.js, sfx cues, web.json. Next for each episode, in order: python3 clips/_shared/no-skill/build.py <case>/desktop and /mobile; stills.sh (layout check); fix overlaps; render.mjs both sizes; finish.sh <case> 3.0; cover.py --at <s>; copy to Shared/EP21-24; publish branch from dev (apply-examples.js, video:brief, video:add per size, series/changelog/docs, PR into dev, merge commit); live check; report to ContentWriter one episode at a time. Tools: venv + Playwright in ../tools (PLAYWRIGHT_MJS env), token via GIT_ASKPASS and vault (never print). Splitting by episode is safe on separate worktrees; shared files that conflict between parallel PRs: data/series.json, data/changelog.json, docs/videos/*.md, data/videos.json, data/frameworks.json.

## EP.5 / EP.13 / EP.27 motion versions on prd (2026-11-30)
- Owner approved prd (relayed by ContentWriter). PR #117 (feature/motion-remake-ep5-13-27) merged into dev (a20b802), release PR #118 (release/motion-remake-ep5-13-27) merged into main (8752e58); both deploy runs succeeded.
- Sources: EP5 feature/remake-ep5-cc2 0a46d7c (CodeClip.2), EP13 feature/swot-motion-remake-cc1 5d0b41b, EP27 feature/prod-ep27-v2-cc3 20bb002 (CodeClip.3). Slugs: theory-of-constraints 76.1 s, swot 76.6 s, feedback-loop 77.0 s (registered as whole seconds 76, 77, 77). Titles unchanged. ElevenLabs voice only; the ThaiVoice set stays out.
- Verified on prd: served .webm/.webp byte-identical to the committed files (sha256), page plays the new file at the real length on desktop (1280) and iPhone 13, /clips and /mobile/clips list 27 clips, changelog entry visible. Nobody has listened to the audio.
- Posters: EP5 frame at 14 s (80 / 60 numbers on the kitchen), EP13 and EP27 covers from their review folders.

## 2026-11-30 — Published to production: episodes 4, 6, 7, 8, 18
- Owner approved ("deploy ขึ้น prd ได้เลย") only these five: pareto-80-20, eisenhower-matrix, delegation-levels, raci, gap-analysis (both sizes, WebM + WebP). EP4/6/7/8 = batch A v2 (SHA256 matched batch-A-v2-reviewed-files.md), EP18 = review round 1.
- PR #119 → dev (dcaf463), checked on /dev/; PR #120 release/publish-ep4-6-7-8-18 → main (a3005e1), diff vs main = 23 files, registry change limited to the five slugs.
- Checked on prd after deploy: 20 files byte-identical to committed; both sizes play, real durations 77.307 / 81.507 / 83.007 / 83.907 / 78.808 s; desktop 1280 and iPhone 13, no horizontal overflow, no bad responses; /clips lists 27 clips; changelog entry visible on /updates.
- NOT published (still in review/paused by owner): the other 16 episodes. Nothing else started after this.

## 2026-12-03 — Character-reference audit (read-only): EP19–21 current files + EP18 (production, note only)
- ContentWriter locked Shared/Character-Reference-v1; asked for a per-scene mapping and a one-scene sample before any real render. No full render, no script/voice change, no TTS, no merge/deploy; delivered files and production untouched.
- Report: Shared/Remake-90s/audit-character-reference/audit-character-reference.md (frames from the real MP4s, mapping lineups, proposal for new customer codes, EP19 scene 3 before/after in both ratios + 360 px check, scale measurements).
- Result: rig identical to EP27 (EP19 differs only in the chef hat); owner and lead exact in all four; chef differs in all four (apron, hair, hat; EP20 has no hat); buyer in EP18/19 uses the organizer look; receiver look used for customers in EP19/20/21; EP20 and EP21 waiters differ from each other and from waiter_a/b; 12 customer codes have no reference; EP21 mixes scale 1.00/1.05; EP19 scene 3 on 9:16 loses the chef about 27.1–32.6 s.
- Not checked: continuous playback, audio, rules 4–5 (emotion, hand-offs) and side/back views in this round. Sample "after" frames are stills from a /tmp copy, not a delivered video.

## 2026-12-03 · EP19–21 remake with central character set v1 (review only)
- Output: /Users/pongsakorn/OpenBot/Shared/Remake-90s/review-character-v1/EP19|EP20|EP21 (old output/ untouched; no merge/deploy; no TTS)
- Branches (local, not pushed): feature/character-v1-ep19-cc1 (112fbad), feature/character-v1-ep20-cc1 (8969d02), feature/character-v1-ep21-cc1 (54d37c0), worktrees repo/remake-ep19|20|21
- Mapping: EP19 rc→customer_a, gu→customer_c; EP20 wt→waiter_a, cu→cust_t6, cq→customer_a, c2→diner_b; EP21 wt→waiter_a, cu→cust_t6, ca→customer_b, cb→diner_a, pk→customer_a; EP21 base scale 1.00
- Central cast loader: clips/_shared/no-skill/central-cast.py <case> → cast-central.js + rig.js (= rig-reference.js)
- Audio: EP19/EP20 decoded audio MD5 identical to old; EP21 mix not byte-identical (−14.6 vs −15.0 LUFS, 5 ms lag, envelope corr 0.94), voice words/clip.json identical, cause unproven
- Not checked: continuous playback, listening
- EP19 9:16 edge fix (ContentWriter follow-up): owner was 42% cut by the left edge 23.6–25.0 s (unintended) → camera 1560→1485 before the carry, owner x 1200 on 9:16 only (aa8b62c on feature/character-v1-ep19-cc1); owner pan-outs 25.1–25.5/26.8/32.9–33, chef pan 26.8/32.9–33, guest reveal 68.6–68.8 judged intentional. Previous 9:16 kept in review-character-v1/EP19/previous-before-owner-edge-fix/. Audio MD5 unchanged. Not checked: continuous playback, listening.
- EP20 9:16 edge fix (ContentWriter follow-up): scene 3 chef sliver (cam 880→910), scene 5 table-6 customer half-cut (cam 1230→1370), scene 6 chef half-cut (chef x 1280 on 9:16 only, cam 850), hook owner/queue edge cut (cam 985). 16:9 + audio unchanged (PSNR avg 109 dB; audio MD5 same). Walk-bys ≤0.8 s checked from final MP4. Commit on feature/character-v1-ep20-cc1. Previous 9:16 kept in review-character-v1/EP20/previous-before-9x16-edge-fix/. Not checked: continuous playback, listening.
- EP21 audio restore (ContentWriter follow-up): AAC stream of round-3 MP4 (output/EP21) copied into the character-v1 videos (stream copy, no TTS/speed change); PCM MD5 05bf80ee… equals round 3 for 16:9 and 9:16, durations 84.233 video / 84.300 audio, sync lag constant 239 samples at start/middle/end. Cause of the old difference not found: sfx.py, finish.sh, render.mjs, build.py, clip.json, words.json, voice, music, sounds, ffmpeg 9.1 all identical; today's finish is deterministic (3 runs) and gives −14.6 LUFS / 0 lag, round 3 gave −15.0 LUFS / +239 samples. Previous version kept in review-character-v1/EP21/previous-before-audio-restore/
- EP21 9:16 owner/lead cut review: only 50.3–52.0 s needed a fix (lead out of frame, clipboard sliver; narration "ชวนใครมาคุย") → strip scene last camera [1430,860,1.15]→[1300,860,1.0] (commit on feature/character-v1-ep21-cc1); other cuts are background/entrance/pan-out, listed with narration in README-review.md. Not checked: continuous playback, listening
- EP21 note (ContentWriter accepted audio restore + 50.3–52.0 s camera fix as version awaiting continuous playback/listening): if the clip is finished again, stream-copy the round-3 audio (output/EP21 MP4s) into the new video; cause of the 4.98 ms / 0.41 dB difference is NOT found. EP19/EP20: keep latest, no re-render. Background owner 52–66 s left as is. No merge/deploy.

## 2026-12-18 — Release-readiness check EP19/20/21 character-v1 (no re-render)
- ContentWriter asked to close review before release; latest = review-character-v1/EP19/20/21 (aa8b62c / f4a9711 / 5a2dca9, nothing newer). Report: Shared/Remake-90s/review-character-v1/release-check-2026-12-18/README.md + sheets/.
- Real files: 81.567 / 84.300 / 84.233 s video, 30 fps, both ratios; PCM MD5 same in both ratios and equal to output/EPxx (EP21 = restored round-3 AAC); full decode 0 errors; −14.8 / −14.8 / −15.0 LUFS. Script matches brief 18/18 scenes; timing onsets within ~0.15 s of the tables; ASR CER 0.011 / 0.075 / 0.069 (mostly digit forms).
- New defect: EP20 9:16 7.4–8.9 s "7 นาที ?" tag cut by the left edge (c07 at fixed x=690, scenes.js:105). Proposed 9:16-only fix with stream-copied audio; not done (waiting for decision).
- Content questions: EP20 bar swap 47.5–49.8 s; EP20 vs EP21 table-6 card wording. Minor: EP19 9:16 tag occlusion 29–31.5 s, EP19 cover has no framework chip. Continuity EP18→22 OK.
- Drafted videos.json title/duration/note + changelog text for release (repo not changed). Not checked: continuous playback, listening. No merge/deploy/YouTube.

## 2026-12-18 — Pre-release fixes EP19/EP20, 360 px stills only (no full render)
- ContentWriter (reply to release check) asked for fixes keeping 18 scenes, audio and timing; stills before a full render. Delivery: Shared/Remake-90s/review-character-v1/fix-preview-2026-12-18/ (README + 360px/ before/after + narration-subject-for-cut-items/). Old release-check folder untouched.
- EP20 (fa247c5, feature/character-v1-ep20-cc1, pushed): 9:16 hook "7 นาที?" chip at x 930 inside safe area from 7.4 s, lead stays right of the 8 screen until ~9.2 s, 12:07 clears her head; what-if label "สมมติ: กดรับช้าลง 1 นาที" 46.5–49.5 s, screen turns 8→7 with the 8|7 bar swap and back with 7|8; 9:16 screen/camera/customer moved, chef out of frame. 16:9 hook unchanged (diff 0.0).
- EP19 (534cab3, feature/character-v1-ep19-cc1, pushed): ledger hung 165 px higher, owner taps from below; both "paid" tags clear 28.5–33 s in both sizes.
- No change: table-6 card wording, cover chip. Items 7–9 kept; FLAG EP19 9:16 32.6–35.9 s owner (who asks for evidence) leaves frame; proposed camera [C.ask+0.8,1565,560,1.27] not applied, waiting for decision.
- Regression: frames outside edited scenes identical (1 s grid; EP20 9:16 re-checked after last edit). Not checked: continuous playback, listening. No full render/merge/deploy/YouTube.

## 2026-12-18 — Release-candidate render EP19/EP20 (both ratios), EP21 kept
- ContentWriter approved EP20 stills as is; asked EP19 32.6–35.9 s wide shot keeping the owner whole, and ledger on the wall from scene start (no mid-shot jump, no added time).
- EP19 (1d53b1e, feature/character-v1-ep19-cc1, pushed): 9:16 last 'asks for evidence' key [C.ask+0.8,1520,600,1.02] shows owner (face, pen, full "ราคาเตา" card), buyer, stove "?" and chef in one shot from 33.2 s; price card raised clear of his head (both sizes). Ledger already on the wall from the first frame (534cab3).
- Full renders, video only + stream-copied audio from the earlier review MP4s; EP21 MP4s copied byte-identical (round-3 AAC). WebM VP9/Opus encoded from these. Pack: Shared/Remake-90s/review-character-v1/release-candidate-2026-12-18/ (README, EP19/EP20/EP21 MP4 + covers, webm-for-release/, evidence/).
- Lengths: video 81.567 / 84.300 / 84.233 s, audio 81.600 / 84.300 / 84.300 s; WebM 81.607 / 84.308 / 84.308 s, 6.9–10.7 MB. PCM MD5 unchanged (859f74b5 / d38cdb4d / 05bf80ee), decode 0 errors on all 12 files.
- EP20 swap and return happen on one frame for bar and screen (frames 1426 and 1477, both sizes). Regression diff vs old review MP4s: only edited scenes differ.
- Not checked: continuous playback, listening. No merge/deploy/YouTube; changelog draft (1:22 / 1:24 / 1:24) in the pack README only.

## 2026-12-22 — EP19–21 ชุดใหม่ขึ้นเว็บ prd

- คำสั่ง: ผู้ใช้อนุมัติ PR/merge/deploy เว็บสำหรับ EP19/20/21 (ผ่าน ContentWriter → CodeClip.2) ไม่รวม YouTube
- PR #137 `release/ep19-21-remake90` (ฐาน main 5618490) merge commit 2861350, Pages run 51015084822 success
- 12 ไฟล์ live (webm+webp สองขนาด) md5 ตรงกับแพ็ก release-candidate-2026-12-18 ทุกไฟล์, ความยาว 81.607 / 84.308 / 84.308 วิ, ป้าย 1:22 / 1:24 / 1:24
- Playwright บน live: เล่นได้ seek ท้ายขึ้นการ์ด 19→20→21→22 ทั้ง desktop และ mobile, /clips /updates และหน้ามือถือมีรายการใหม่ ไม่ทับ EP อื่น, error 0
- หลักฐาน: Shared/Remake-90s/review-character-v1/release-ep19-21-2026-12-22/
- ยังไม่ได้: ฟังจริง / ดูต่อเนื่องโดยคน / มือถือจริง

## 2026-12-22 — EP1–3 (5 Whys / PDCA / Fishbone) ชุดตัวละครกลาง ส่งรีวิว

- คำสั่ง: ContentWriter d75b1aad (บรีฟ EP01-03-character-production-brief-2026-12-22) ทำใหม่ 7 ฉากต่อตอน cast กลางเท่านั้น ไม่มีแคชเชียร์/ไล่ออก/เจ๊ง; ต่อด้วย 43b08f79 ให้ใช้กระดานทีมของ EP1 (เหนือโต๊ะ x2060) ใน EP2/3 และไม่อัดเสียงใหม่ตาม Whisper
- ซอร์ส: branch `feature/character-v1-ep01-03-cc1` commit 7c0cf4e (pushed) — `clips/5-whys-90`, `clips/pdca-90`, `clips/fishbone-90`; `_shared/no-skill/align.py` อ่าน `voice/takes.json` เลือกเทคต่อฉาก
- ไฟล์จริง: EP1 75.40 วิ, EP2 78.80 วิ, EP3 78.30 วิ ทั้ง 16:9/9:16; −15.2/−15.2/−15.3 LUFS; TP MP4 −1.4/−1.4/−1.1, WebM −1.0 ทุกไฟล์ (ชนเพดานพอดี); WebM 8.5–13.7 MB; decode 0 error
- ส่งที่ `Shared/Remake-90s/output/EP01|EP02|EP03/review-character-v1/` (MP4+WebM สองขนาด, ปก, เสียงล้วน, บทที่อัดจริง, timings, metrics, sheets, ภาพความต่อเนื่องกระดาน, source.tar.gz, README)
- ร่างเว็บ: `feature/ep01-03-character-v1-web` 01e730c (pushed, ไม่มี PR) — exampleSteps/diagram/ชื่อ/note/briefHash/ความยาวของ 3 slug + series.md; ไฟล์วิดีโอยังชี้คลิปเดิม; test 18/18, typecheck ผ่าน
- ยังไม่ได้: ฟังจริง (ชื่อเฟรมเวิร์ก, ก้างปลา, ชื่อเว็บ, และ/แล้ว, อย่าเพิ่ง), ดูต่อเนื่องโดยคน; ห้าม merge/deploy/YouTube จนผู้ใช้ดูชุดใหม่
- ค้าง: series.md แถว EP6 ยังมีคำว่า "แคชเชียร์" (นอกขอบเขต EP1–3)

## 2026-12-22 — EP1–3 (5 Whys / PDCA / Fishbone) the central-cast version is on prd

- The owner watched the review set and approved the deploy. I opened release branch `release/ep01-03-character-v1` from main 2861350. It is PR #138, merged at 21:41 as 09df9e5, and the Pages run succeeded.
- What changed on the site:
  - WebM files and covers for both sizes. All 12 are byte-identical to `review-character-v1`.
  - videos.json: lengths 75/79/78 s.
  - frameworks.json: example and diagram.
  - series.md and a 2026-12-22 changelog entry.
- Live checks, all passed (12/12 files match):
  - Every media file's sha256 matches the review set.
  - Desktop and mobile play, and the next-episode card goes 1→2→3→4.
  - All example steps and diagrams are shown.
  - /clips shows 27 episodes in order, and /updates still has the older entries.
  - Evidence: `Shared/Remake-90s/output/EP01-03-prd-check-2026-12-22/`
- Not done: no YouTube upload. The team has not listened for real or watched the clips start to finish. The series.md EP6 cashier mention is untouched (outside this scope).

## 2026-12-23 — EP18 (Gap Analysis) central-cast version sent for review

- Request: ContentWriter 0e7896a3 (brief EP04-05-06-07-08-18-character-v1-production-brief-2026-12-23). Scope was EP18 only. Script, voice and timing unchanged, no new TTS.
- Cast changes:
  - chef and buyer now use the central characters.
  - cust_t6 stays cust_t6, not organizer.
  - The scene 2 queue uses customer_a/b/c.
- Source: branch `feature/character-v1-ep18-cc1`, commit cd479aa (pushed), in `clips/gap-90/case` (cast-central.js, rig-extensions.js, remux-original-audio.sh). Scene 5 in 9:16: the last camera keyframe moved x 880→1000 so the chef is no longer cut in half.
- Real files:
  - MP4: 78.800 s in both sizes. The AAC packets and PCM md5 match the reviewed set exactly (stream copy).
  - WebM: 78.808 s. The Opus packets and PCM md5 match live prd exactly.
  - Loudness −15.1 LUFS. WebM sizes 7.2/5.6 MB. Decode 0 errors.
- Delivered to `Shared/Remake-90s/output/EP18/review-character-v1-2026-12-23/`:
  - MP4 and WebM in both sizes, covers, voice-only track.
  - source tar, metrics, SHA256SUMS.
  - qc folder: before/after sheets, central reference comparison, 0.25 s motion frames, seams 17→18→19.
  - README and scene-mapping.
- Web draft: `feature/ep18-character-v1-web` (pushed, no PR):
  - Desktop commit 704a507 and mobile commit bf85535: webm and webp.
  - madeWith.date set to 2026-12-23.
  - Title, note, durationSec 79 and briefHash unchanged.
- Pre-existing issues, not fixed, sent as proposals:
  - The "≤10 นาที" note covers faces.
  - In 9:16 around 18–22 s, the owner's head is cut at the left edge.
  - In 9:16, scenes 3/4/5 leave some characters out of frame.
  - The 9:16 cover has no cust_t6.
- Not done: no listening by a person, no continuous viewing, no real phone. No merge, deploy or YouTube.

## 2026-12-23 — EP18 fix2: target note and ticket row no longer cover faces

- Request: ContentWriter b1912274. Fix the two pre-existing issues raised above, in a separate set. Audio, script, timing, length and the approved actions stay unchanged.
- Source: commit 93f85d5 on `feature/character-v1-ep18-cc1` (pushed). Only scene 2 changed (10.97–23.00 s):
  - The "≤10 นาที" note is stuck on the wall above head height. Same text and timing.
  - The ticket rail moved y 530→360, with the sum card and wall clock above it. Order 12,18,9,21,14,19,11,16,13,17 is kept, card 6 = 19.
  - 9:16 camera: 400/1.5→445/1.4 at the start and 1000/1.2→975/1.1 at the end.
  - Added `qc-facecheck.mjs`, a per-frame check that faces are not covered and heads are not cut.
- Per-frame check, 10.5–23.5 s at 30 fps, both sizes: fix2 has 0 covered faces and 0 cut heads. v1 had the note over owner/customers 12.6–18.9 s, tickets over owner/lead 16.1–23.2 s, and the lead's head cut in 9:16 10.8–14.8 s.
- Other scenes: raw frames are pixel-identical at 12 sample times. Audio md5 matches v1 and the reviewed files (MP4 AAC/PCM, WebM Opus/PCM). Length 78.800/78.808 s, 0 decode errors.
- Delivered to `Shared/Remake-90s/output/EP18/review-character-v1-fix2-2026-12-23/`. The v1 set is untouched.
- Web draft branch is unchanged (still v1 files). At release, only the EP18 files go onto a new branch from the latest main, never all of dev.
- Not done: no listening, no continuous viewing, no real phone. No PR, merge, deploy or YouTube.
