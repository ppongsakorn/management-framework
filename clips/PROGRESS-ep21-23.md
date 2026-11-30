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

## EP.19 Reversible vs Irreversible, 90 s remake for review (batch D, 2026-11-30)
- `clips/reversible-90/case` on branch `feature/remake90-ep19-cc1` (from `feature/swot-motion-remake-cc1`), rig.js copied from the EP27 illustrated version plus a chef hat option. Narration = brief word for word, ElevenLabs Mind take a, character timings from ElevenLabs (no Whisper timing).
- 81.6 s both sizes (voice 73.6 s, nothing cut or sped up). Voice 18 s, render 23 s, finish 75 s. Output: Shared/Remake-90s/output/EP19/. Nothing merged, deployed or registered.
- Nobody has listened to it or watched it in motion; checks were ffprobe, ebur128, envelope correlation, frame differences, frame sheets every 2 s, Whisper CER.
- EP.19 revision round 2 (ContentWriter's review, 2026-11-30): same narration and voice takes. Scene 1 on 9:16: raised cards now 123-128 px from the left edge at closest (84-90 px before; they were not clipped before either, measured every 0.25 s, 92 samples). Scenes 5-6 on 9:16: closer camera, larger round cards / target plate / 0:00 screen / clock, short labels ("เข้าคิว", "ได้อาหาร", "ยืนรออยู่", "ยังไม่กดรับ"), stop paddle held by the lead. 81.600 s both sizes, 2447 frames. Listening excerpts of scene 6 cut. Nobody listened, not watched in motion.
