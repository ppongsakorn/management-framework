# EP.22 Cost of Delay (cod-episode) — production notes (CodeClip.2, branch feature/prod-ep22-23-cc2)

- Source: ContentWriter's EP21-23-production-script-v1, EP.22 section. Narration: the 6 chosen scenes in `voice/` (not regenerated), timings in `voice/words.json`.
- Built from commit 7ffa0e7: build.py, stills.sh layout check, render.mjs (both sizes), finish.sh 3.0, cover.py --at 62 (frame where the estimate label is on screen).
- Layout fix after the stills check: the red estimate stamp in scene 3 was too tight for two lines (text touched the border); added top padding and line-height in `scenes.js`.
- Result: desktop 1920x1080 and mobile 1080x1920, 130.4 s, -14.8 LUFS, VP9 + Opus. WebM 4,960,086 / 4,514,628 bytes.
- Numbers (hypothetical, labelled in the clip): path A 6 customers x 2 min = 12 per lunch, x5 = 60; path B 4 x 2 = 8, x5 = 40; counted over different orders, never added; "estimate if the queue stays similar, not a trial result".
- Not done here: site registration (video:add), data/series, changelog, docs/videos, frameworks.json. CodeClip.1 merges these into dev.
