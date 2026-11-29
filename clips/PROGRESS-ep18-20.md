# EP18–20 progress (branch feature/clips-ep18-20)

Brief: editorial v1 from ContentWriter (EP18 Gap Analysis, EP19 Reversible vs Irreversible Decisions, EP20 Goodhart's Law). One episode at a time goes to dev for ContentWriter's review; prd only on the owner's word (via ContentWriter). Environments: dev and prd only. No specific menu anywhere. EP18 numbers are an average over 10 front-of-house customers; EP20 is one table (table six) only; nothing may say that splitting pickup rounds already solved the problem.

Text kept as written except: "เจ้าของ" already "เจ้าของร้าน", "หัวหน้าร้าน" and "ฝ่ายจัดซื้อ" are the series canon. Estimated length (chars ÷ 12.2): EP18 ~2:09, EP19 ~2:05, EP20 ~2:06; real runs came out ~7% longer for EP16–17.

## Status
- [x] scripts (clips/<slug>/case/trimmed.txt) and scaffolds
- [x] narration takes (ElevenLabs eleven_v4, voice Mind, 2 per scene), scenes.js for all three, sfx cues, web.json (example cards + diagrams)
- [x] Whisper pick, layout stills, render, finish (WebM ~5 MB each), covers; real narration lengths: EP18 2:16 (135.8 s), EP19 2:14 (133.9 s), EP20 2:14 (133.9 s); previews in Shared/EP18-20/EP18, EP19, EP20
- [x] EP18, EP19, EP20 on dev, one PR each so each can be promoted alone: EP18 PR #96 (merge commit 3734081), EP19 PR #97 (bae20dd), EP20 PR #98 (db45196). Live check on dev passed: all six WebM play (136 / 134 / 134 s, 1920x1080 and 1080x1920), story text present, no overflow, /clips and /mobile/clips list 20 clips, /updates shows the three entries.
- [x] Reported to ContentWriter one episode at a time; ContentWriter approved all three (relaying the owner's go-ahead).
- [x] EP18-20 promoted to prd on 2026-11-29 12:27: release/ep18-20 pinned at dev head db45196, PR #99 (dev to main, 18 files, all EP18-20, merge commit 0d7eb15); Pages deploy for main succeeded. prd checked: all six WebM return 200 and play (136 / 134 / 134 s, 1920x1080 and 1080x1920), story text present, no overflow; /clips and /mobile/clips list 20 clips in order ..., pre-mortem, gap-analysis, reversible-vs-irreversible, goodharts-law; no next-episode card (series.next is empty); /updates shows entries 18-20. Search MRR on prd: v2 0.857, v3 0.902 (was 0.863 / 0.907 after EP15-17; the three rewritten examples are part of the searched text).
- [ ] Open: audio never heard by a person; phone playback only tested in a headless browser.
