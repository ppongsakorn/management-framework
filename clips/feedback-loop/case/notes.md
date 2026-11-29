# EP.27 Feedback Loop (feedback-loop-episode) — production notes (CodeClip.2, branch feature/prod-ep27-cc2)

- Source: ContentWriter's EP27-feedback-loop-production-v1 (6 scenes: hook, card, walk, msg, book, close). Narration text = the "เสียง" lines word for word; tags added only as delivery hints ([curious], [warm], [confident]).
- Voice: eleven_v4, voice Mind (same as earlier episodes), 2 takes per scene, best take by Whisper large-v3 CER vs the script (0.017–0.133; Whisper reads number words as digits, so CER on scenes 2, 4 and 5 is not a real error signal). Listen to the names and numbers by ear before it goes live.
- Site name is scripted exactly as "เข็มทิศ… กรอบ… ความคิด…" in scene 6.
- Numbers (story's own): 10 + 10 = 20 sets in two pickups; second pickup leaves 12:14 and reaches the room at 12:24 (told by the meeting organiser, kept apart from the shop clock); message draft shows 11:50 and 12:15. No profit figure, no conclusion about a new branch. The result of the new message is not known yet; the repeat booking is one booking.
- Closing scene ends on the broker's message (noon next Friday) beside the second-pickup ticket, linking to EP.28 Opportunity Cost.
- Layout check: notes limited to a max width after the first stills pass (one note ran off the right edge on desktop, one touched the edge on mobile).
- Page text (from the script): footer question "รอบล่าสุดคุณฟังใครอยู่ แล้วใครเป็นคนลงมือทำตามสิ่งที่คุณเปลี่ยน?"; web.json holds the six cards and the five-step flow diagram.
- Not done here: site registration (video:add), data/series, changelog, docs/videos, frameworks.json. CodeClip.1 merges these into dev.

## Result (render + finish)
- desktop 1920x1080 and mobile 1080x1920, 166.7 s, -14.6 LUFS, VP9 + Opus. WebM 6,074,605 / 5,983,790 bytes. Cover (revised after ContentWriter's review): the opening scene at 15 s with its own note and question hidden, plus the cover text "ชมว่าอร่อย = สั่งซ้ำ?" on both sizes (praise chat beside the empty booking slot; side by side on desktop, stacked on mobile). Made with `cover-text.mjs`; the webm files were not re-rendered, so the cover frame is not part of the video.

- Web card 3 corrected: the friend who came for the first round tells the two-chat story; the meeting organiser went down for the second round (scene 3).
