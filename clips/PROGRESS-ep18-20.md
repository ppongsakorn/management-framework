# EP18–20 progress (branch feature/clips-ep18-20)

Brief: editorial v1 from ContentWriter (EP18 Gap Analysis, EP19 Reversible vs Irreversible Decisions, EP20 Goodhart's Law). One episode at a time goes to dev for ContentWriter's review; prd only on the owner's word (via ContentWriter). Environments: dev and prd only. No specific menu anywhere. EP18 numbers are an average over 10 front-of-house customers; EP20 is one table (table six) only; nothing may say that splitting pickup rounds already solved the problem.

Text kept as written except: "เจ้าของ" already "เจ้าของร้าน", "หัวหน้าร้าน" and "ฝ่ายจัดซื้อ" are the series canon. Estimated length (chars ÷ 12.2): EP18 ~2:09, EP19 ~2:05, EP20 ~2:06; real runs came out ~7% longer for EP16–17.

## Status
- [x] scripts (clips/<slug>/case/trimmed.txt) and scaffolds
- [x] narration takes (ElevenLabs eleven_v4, voice Mind, 2 per scene), scenes.js for all three, sfx cues, web.json (example cards + diagrams)
- [x] Whisper pick, layout stills, render, finish (WebM ~5 MB each), covers; real narration lengths: EP18 2:16 (135.8 s), EP19 2:14 (133.9 s), EP20 2:14 (133.9 s); previews in Shared/EP18-20/EP18, EP19, EP20
- [x] EP18, EP19, EP20 on dev, one PR each so each can be promoted alone: EP18 PR #96 (merge commit 3734081), EP19 PR #97 (bae20dd), EP20 PR #98 (db45196). Live check on dev passed: all six WebM play (136 / 134 / 134 s, 1920x1080 and 1080x1920), story text present, no overflow, /clips and /mobile/clips list 20 clips, /updates shows the three entries.
- [ ] Report to ContentWriter one episode at a time; wait for review; prd only on the owner's word (promote with the management-framework-clip-promotion skill: release branch pinned at the approved merge commit).
