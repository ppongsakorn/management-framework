> THIS COPY (feedback-loop-v2-thaivoice) is the ThaiVoice comparison set: voice = ThaiVoice mind-lora-v2-step200 (VoxCPM2 + Mind LoRA), take a, level matched. The notes below are CodeClip.3's, written for the ElevenLabs set; picture, rig, cues and sound effects are identical. `pick.log` is also from the ElevenLabs set. The ThaiVoice facts are in the review README (Shared/EP27-thaivoice-mind-lora-v2-step200-review).

# EP.27 Feedback Loop, illustrated version for review (feedback-loop-v2-episode) — CodeClip.3, branch feature/prod-ep27-v2-cc3

Made from ContentWriter's EP27-production-brief.md (six scenes, narration word for word, 75-85 s target, 90 s ceiling). Separate from the earlier cards-only version (clips/feedback-loop, CodeClip.2); nothing here is registered on the site.

- Look: people with arms, eyes and props (rig.js), two places (shop, office lift lobby) on one wide world, a camera that follows the action (whip pans at the hook and when the pass scene moves to the shop; push-ins on the two chats and the ticket). Same series voice (Mind, eleven_v4) and music.
- Narration: `trimmed.txt` = the brief's "พากย์" lines word for word, with one or two delivery tags per scene ([excited], [curious], [warm], [confident], [sighs]) taken from "กำกับเสียง"; the tags are not read aloud. 2 takes per scene, best take by Whisper large-v3 (pick_fast.py). Whisper writes numbers and "ศุกร์" in its own spellings, so CER is not a quality measure here.
- Length: 76.9 s of timeline (voice 68.7 s + leads/tails); the last scene holds 3.0 s after the site name for the end card. Nothing was sped up or cut.
- Story facts kept: praise chat and the blank "next Friday" slot, two chats on one phone, the organiser coming down to take the boxes, one pinned message, questions on the back of the card with the result box left empty, one new booking, no claim that the message worked ("ทดลอง ยังรอดูผล"), and the seam to EP.28: broker 12:00 against second pickup 12:15 (the chips collide, then the site-name end card).
- No menu, company name, money figure or new branch. Numbers on screen: 20, 11:50, 12:15, 12:00 (the story's own).
- Files: scenes.js (choreography per scene, cues are spoken words, digit forms first because Whisper writes digits), rig.js (people, props, backdrops, camera), sfx.py (37 effects from the shared library), clip.json per size, voice/ (chosen takes + words.json).

## Round 2 (2026-11-30)
- Scene 3 no longer has the bubble that repeated the spoken question. Covers for both sizes come from cover.html + cover.mjs (headline "คนกินชม แล้วคนรับล่ะ?", receiver at the lift with boxes and phone, two chats, praise bubble). The trial tag in scene 5 is larger and stays about 5 s ("ข้อความใหม่ · กำลังทดลอง ยังรอดูผล").
