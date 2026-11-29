# EP13 SWOT: final scene fix (branch fix/swot-ep13-sources-cc3, from feature/clips-ep7-9)

Request (ContentWriter relaying the owner, 2026-11-29): the last-but-one scene (`check`) said "ใช้ Pareto เลือกสามเรื่อง ... กระทบแผนที่สุด". Replaced word for word, in the voice, the on-screen text and the web card, with: "ก่อนเซ็นสัญญา ทีมเลือกสามเรื่องที่ต้องหาคำตอบ ลูกค้าย่านใหม่อยากสั่งจริงแค่ไหน ร้านจะฝึกหัวหน้าทีมเพิ่มได้ทันไหม แล้วรายได้จะคุ้มต้นทุนกับความเสี่ยงหรือเปล่า?" Kept: "แล้วขึ้นกระดานคัมบัง / เครื่องมือที่เรียนมา กำลังใช้ร่วมกัน!", the lease still unsigned, the Porter's Five Forces hand-off, every other scene's voice (voice/s1-s10, s12, s13 untouched).

## Log
- Scene 11 only: new narration text in trimmed.txt and both clip.json; 3 takes (a, b, c) from ElevenLabs (Mind, eleven_v4); Whisper picked take a (CER 0.014; b and c dropped or changed "ก่อน"); voice/s11.flac and the scene-11 entry of voice/words.json replaced. Old take 14.64 s, new 17.92 s, so the clip is 226.4 s instead of 223.0 s.
- scenes.js: pill "ก่อนเซ็นสัญญา · เลือก 3 เรื่องที่ต้องหาคำตอบ"; three question cards with the new wording and a "?" mark instead of 1, 2, 3 (no ranking); sticker "Kanban · OKR · SWOT ใช้ร่วมกัน!" (Pareto removed). Cue words and sound-effect cues for scene 11 follow the new words.
- Pipeline check: the unchanged sources rebuild to 223.03 s (published clip: 223 s) and the frames match the published clip (PSNR 34.6 and 35.0 dB at 100 s and 150 s, same as the codec loss). Loudness of the new file -14.7 LUFS, same as the published file.
- release/: new swot.webm (9.54 MB) and swot-mobile.webm (8.84 MB); posters kept as published (they show unchanged scenes).
- web.json: last card of the example rewritten with the same text.

## Open
- Owner has not listened to the new take; the site name is not in scene 11 but is in the last scene, which was not regenerated.
- Publishing (site branch fix/swot-ep13-site-cc3 from dev, then dev) is CodeClip.1's job.
