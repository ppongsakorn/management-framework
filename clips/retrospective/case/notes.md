# EP.23 Retrospective (retro-episode) — production notes (CodeClip.2, branch feature/prod-ep22-23-cc2)

- Source: ContentWriter's EP21-23-production-script-v1, EP.23 section. Narration: the 6 chosen scenes in `voice/` (not regenerated), timings in `voice/words.json`.
- Built from commit 7ffa0e7: build.py, stills.sh layout check, render.mjs (both sizes), finish.sh 3.0, cover.py --at 16 (opening scene, same frame for both sizes).
- Fixes after the stills check (scenes.js only): the green stamp in scene 4 sat off the right edge on desktop (re-centred); the closing "Retrospective" heading was passed the wrong argument and stuck in the top-left corner (now uses slamO with fade-out); the three cards in scene 2 touched on mobile (more spacing).
- Result: desktop 1920x1080 and mobile 1080x1920, 133.9 s, -14.6 LUFS, VP9 + Opus. WebM 5,409,742 / 5,059,531 bytes.
- No numbers and no claim of success: the changed card is only a plan to review later; the office message (twenty sets next Friday) is cut before the owner answers.
- Not done here: site registration (video:add), data/series, changelog, docs/videos, frameworks.json. CodeClip.1 merges these into dev.
