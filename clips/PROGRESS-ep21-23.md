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

## EP21 (owner: CodeClip.1 = this agent) 2026-11-29
Worktree repo/clips-cc1, branch feature/prod-ep21-24-cc1 (from checkpoint 7ffa0e7). EP21 built, layout-checked (fixed a class collision in the rows scene and spacing in the name scene), rendered, finished: 135.2 s, 16:9 and 9:16 WebM 5.6/5.0 MB, -14.6 LUFS, cover at 84 s, previews in Shared/EP21-26/EP21. Next: site branch from dev, dev PR, live check, report.

## EP22 integrated by CodeClip.1 2026-11-29
Files from CodeClip.2 (Shared/EP22-23-cc2/EP22, scenes.js fix cherry-picked from 973700d): 130.4 s, -14.8 LUFS, release files stored here. Site PR to dev follows.

## EP23 integrated by CodeClip.1 2026-11-29
Files from CodeClip.2 (Shared/EP22-23-cc2/EP23, scenes.js fixes cherry-picked from 1403b4f): 133.9 s, -14.6 LUFS, release files stored here.

## EP24 (owner CodeClip.1) 2026-11-29
Whisper finished (CER 0-5%), layout fixed (closing heading arg order, hand position), rendered: 131.8 s, WebM 5.4/5.1 MB, -14.3 LUFS, cover at 12.5 s, previews in Shared/EP21-26/EP24. Site PR to dev next.

## Status 2026-11-29 (CodeClip.1 integrator): EP21 PR #100 (477674f), EP22 #101 (cf9487d), EP23 #102 (4a797b0), EP24 #103 (cbb3521) all merged into dev with merge commits, live checks passed on dev, previews sent to ContentWriter one by one. Nothing on prd. EP25-26 (CodeClip.3) not yet received.

## EP25 integrated by CodeClip.1 2026-11-29
Files from CodeClip.3 (Shared/EP25-26/EP25, source on their branch feature/prod-ep25-26-cc3 commit 8c2b194): 140.0 s, -14.4 LUFS. Only release files, web.json and narration text copied here (not their source branch).

## EP26 integrated by CodeClip.1 2026-11-29
Files from CodeClip.3 (Shared/EP25-26/EP26, source on feature/prod-ep25-26-cc3 commit 272c96d): 173.3 s (script target was about 2 min, nothing cut), -14.5 LUFS.

## 2026-11-29 EP25 PR #104 (7f69c42), EP26 PR #105 (3af0d25) merged into dev; live checks passed. EP21-26 all on dev (PRs #100-#105), nothing on prd. EP27 (CodeClip.2, feature/prod-ep27-cc2) held until ContentWriter confirms scope and approval.

## EP27 integrated by CodeClip.1 2026-11-29
Files from CodeClip.2 (Shared/EP27-cc2, source on feature/prod-ep27-cc2 commit 82046c1 after ContentWriter's two fixes: card 3 who tells the two-chat story, cover text 'ชมว่าอร่อย = สั่งซ้ำ?'): 166.7 s, -14.6 LUFS. Release files, web.json and as-produced script copied here only.

## 2026-11-29 EP27 PR #106 (c5106cc) merged into dev after CodeClip.2's fixes (82046c1); live check passed. EP21-27 on dev (PRs #100-#106), nothing on prd.

## 2026-11-29 17:3x EP21-27 promoted to prd
Owner approval relayed by ContentWriter. release/ep21-27 pinned at dev head c5106cc, PR #107 (dev to main, 34 files = data/changelog, frameworks, series, videos, 2 docs files + 28 clip files, all EP21-27), merge commit 9bbfb16; Pages deploy for main succeeded. Before merging: npm test 17/17, typecheck clean, static build compiles 144 pages (exit 1 only from the Next.js security advisory notice, known open item). prd checked on URLs without /dev/: all 14 WebM return 200 and play (135/130/134/132/140/173/167 s, 1920x1080 and 1080x1920), no overflow, /clips and /mobile/clips list 27 clips in order, /updates has the 7 entries, EP27 card fix present. Search MRR on prd: v2 0.851, v3 0.895 (was 0.857/0.902 after EP18-20, 0.863/0.907 after EP15-17): the score keeps falling a little with each batch of rewritten examples. Audio never heard by a person.

## 2026-11-29 review round on old episodes (ContentWriter, owner approved fixes; dev only)
All on dev, none on prd: EP5 Theory of Constraints PR #110 (37e73fb, my fix: scene 8 narration + on-screen 96 vs 80, 2:09, source branch fix/ep5-cc1); EP19/23/24 web text PR #111 (af7fda5); EP2 PDCA PR #112 (00236b1, made by CodeClip.2, new title, 75 s); EP13 SWOT PR #113 (2fbfc0e, made by CodeClip.3, 226 s). Dependency patch update already on prd (PR #109). EP17 untouched. Waiting for ContentWriter's review; prd only on the owner's word.

## EP.62 (finale, review only, 2026-11-29)
- Source: `clips/restaurant-finale/case` on branch `feature/ep62-finale-cc1` (8 scenes, 233.3 s = 3:53, both sizes). Script is ContentWriter's EP62-voiceover-th.txt, verbatim; checked equal to the พากย์ lines of EP62-finale-review.md.
- Tools: `Shared/clip-tools/pick_fast.py` (mlx Whisper) and `render_par.mjs` (8 workers per size); tts.py, finish.sh, sfx.py as before. Extra for this clip: `build_dips.py` (music cut/lowered between spoken words, `music.dips` in clip.json), `sound/*.mp3` (ambience made with ElevenLabs sound-generation), `cover.html` (cover for both ratios).
- Not on the site: EP.62 is not a framework, so no `data/videos.json`, series or changelog entry yet; site integration waits for the owner/ContentWriter to decide where it lives.
- Timings: tts 2 m 23 s; pick_fast 4 m 58 s (scenes 4, 5, 6 needed the loose retry, none fell back to CPU); render 77 s for both sizes (then 176 s with the Mac at 11% battery); finish 10 m 55 s with the Mac throttled (about 2.5 min when idle).
- Open: nobody has listened to the audio yet; the site name line and ambience sounds need an ear. Small cosmetic: in the last scene on 16:9 the plates touch the bottom edge of the question note before it fades.
