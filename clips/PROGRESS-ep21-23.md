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

## EP.13 SWOT motion remake (review only, 2026-11-30)
- Source: `clips/swot-remake/case` on branch `feature/swot-motion-remake-cc1` (from `feature/gap-motion-remake`, so it uses `clips/_shared/kit.js`). 6 scenes, 76.6 s, both sizes. Narration is the brief's "พากย์คำต่อคำ" verbatim (checked by script). Not on the site: `data/videos.json` and `public/videos` untouched; no changelog entry until it is approved.
- Tools: kit `tts.py --ts` + `align.py` (no Whisper pass for timing), my own mlx Whisper pass only to print CER, `make-episode.sh render` (RENDER_WORKERS=6), `lint.mjs`, `cover.py --at 8.9`. Extras made for it: flat shop drawing, backgrounds (`decor`), a camera pan in scene 2, ambience sounds copied from EP.62.
- Timings: voice 23 s (6 scenes, one take each); render 35 s and finish 102 s for both sizes (machine otherwise idle, load about 5); whole render command 2 m 20 s including the cover.
- Open: nobody has listened to it; 43 % on screen comes from the original EP.13 facts and is not in the new narration; cover has no text yet.
- 2026-11-30 (v2, after ContentWriter's review): removed the 43 % counter from scene 2; added a cover with «ร้านพร้อมขยายหรือยัง?» (`cover.html`, measured: no overlap with figures or paper objects, inside the phone safe zone, readable at 400 px wide). Render 50 s, finish 133 s (machine busy, load about 27). Review folder: Shared/EP13-swot-review-v2. v1 folder marked superseded.

## EP.21 Value Stream Mapping, 90-second remake (batch D, review only, 2026-11-30)
- `clips/vsm-90/case` on branch `feature/remake90-ep21-cc1` (from `feature/swot-motion-remake-cc1`, with the EP27 rig). Six scenes on ContentWriter's new script, ElevenLabs Mind, one take each. 84.30 s both sizes (target 75–85, ceiling 90). People with arms and hands follow one order (12:00 → 12:15, working 6 + waiting 9). Not registered, not on the site.
- Out: Shared/Remake-90s/output/EP21/ (MP4 x2, voice-only, covers, frame sheets, timing, sources, README-review.md). Nobody listened; video not watched in motion.
- 2026-11-30 (revision 2, ContentWriter's review): queue stretch 0–22 s respaced in `scenes.js` only (same voice, takes, word times, script; decoded audio identical to v1). Queue is now 3 people 160–185 px apart, cut under the white flash at "วันถัดมา", exits/entrances toward the camera with a fade, no sideways crossings; scenes 3–6 spacing fixed too. Body-box overlap check every 0.25 s on both sizes: v1 112 / 72 problem samples, now 0 / 0 (whole clip every 0.1 s: 0 / 0, tightest gap 6 px). Still 84.300 s both sizes. Previous version kept in Shared/Remake-90s/output/EP21/v1-before/. Nobody listened; video not watched in motion.
