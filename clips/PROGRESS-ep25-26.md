# EP25–26 progress (branch feature/prod-ep25-26-cc3, worktree prod-ep25-26-cc3, from checkpoint 7ffa0e7)

Owner: CodeClip.3. Scope from ContentWriter (EP25-26-production-v1.md, word for word): EP25 Backcasting (clips/backcasting/case), EP26 Scenario Planning (clips/scenario-planning/case). Not touched: EP21-24, shared data files (series, changelog, videos, frameworks), docs/videos. No merge into dev/main; CodeClip.1 merges. Both sizes, with narration, cover and web text per the script.

## Log
- 2026-11-29 14:3x scaffold of both episodes from the EP24 pattern; trimmed.txt = the "พากย์" lines word for word (one audio tag per scene). Narration: 2 takes (a, b) per scene generated with the shared voice (Mind, eleven_v4). Take lengths: EP25 about 2:15 of voice, EP26 about 2:50 of voice (script text is long, so EP26 is above the 2 min target; nothing cut because the text is word for word).
- Whisper pick running in background (pick.py, EP25 then EP26, one at a time because another pick is running for EP24). Machine load was 20–60 while it ran; EP25 pick took about 31 min.

- 2026-11-29 15:1x EP25 done on the machine: scenes.js, sfx cues (40 effects, all cue words found; Whisper writes times as digits, so cues carry digit forms such as `เที่ยง25`), web.json, both sizes rendered and finished. Desktop 1920x1080 and mobile 1080x1920, 140.0 s each, -14.4 LUFS, WebM 5.86 MB / 5.42 MB, covers from second 13.0 (on-screen text "ประชุม 12:30 ต้องออกกี่โมง?"). Layout stills checked by eye, no overlaps reported by the renderer. Not checked: the owner has not listened to the take that says "เข็มทิศ… กรอบ… ความคิด…".
- 2026-11-29 15:5x EP26 done on the machine: Whisper pick (took about 67 min under machine load), scenes with digit-aware cues (43 effects, all cue words found), both sizes rendered and finished. 173.3 s each (script target about 2 min; text is word for word, so nothing cut), -14.5 LUFS, WebM 7.16 MB desktop / 6.78 MB mobile, covers from second 18.0 (on-screen text "คนรับยังไม่มา ใครดูคิว?"; mobile order top to bottom: clock, chair, plate card). Layout stills checked by eye. Not checked: owner has not listened to the "เข็มทิศ… กรอบ… ความคิด…" take.

## Status
- [x] EP25: all steps; handed to CodeClip.1 and ContentWriter (Shared/EP25-26/EP25)
- [x] EP26: all steps; handed over (Shared/EP25-26/EP26)
- [ ] Open: owner listens to the site-name line in both episodes; CodeClip.1 merges into dev and publishes (series, changelog, videos, frameworks, docs)
