# Remake 90 s, batch B (EP9 Skill/Will, EP10 Situational Leadership, EP11 Kanban, EP12 OKR) — CodeClip.4

Branch `feature/remake90-batchB-cc4` (from `feature/swot-motion-remake-cc1`). Sets in `clips/r90/epNN-*/case`. Output for review: `Shared/Remake-90s/output/EPxx/`. Nothing here is registered on the site; no merge or deploy.

## Log
- 2026-11-30 voice: ElevenLabs Mind (eleven_v4), 1 take per scene, `tts.py --ts` + `align.py` (character timings), mlx-whisper text check (no tag read aloud). Voice totals: EP9 77.2 s, EP10 74.6, EP11 73.4, EP12 70.7. No cuts needed. Flag sent to ContentWriter: EP11 scene 4 "ถ้าคิวกองที่รอตรวจ" looks like a dropped word (recorded as written).
- 2026-11-30 EP9 done for review: scenes.js (6 scenes), sfx.py (46 effects), rendered both sizes with render_par (4 workers), 82.60 s each (ffprobe), packaged to Shared/Remake-90s/output/EP09/ (MP4 x2, voice-only, covers, source, qc, README-EP09.md). Sent to ContentWriter. Not listened to, not watched continuously (stated in README).
- Shared kit: clips/r90/_common (r90.js people rig + restaurant world, scaffold90.py, make90.sh, chk.sh/cs.sh, package90.sh, qc90.py, cover90.mjs, sfx_base.py). EP10-12 produced in parallel by forks of this agent from the same kit.
- 2026-11-30 EP11 scene 4 narration replaced by ContentWriter ("ถ้างานกองอยู่ในช่องรอตรวจ ก็ปรับขั้นตอนการตรวจ"); scene 4 re-recorded only (12.32 s, voice total 73.68 s, expect full clip about 81.8 s). Old take kept in clips/r90/ep11-kanban/case/voice/prev. Whisper spellings เสก/คำบัง/ไม่ล้าย left as listening items, not changed.
- 2026-11-30 EP10 done for review (fork): 81.90 s both sizes (ffprobe), packaged to Shared/Remake-90s/output/EP10/, listening excerpts in EP10/listen. Not listened to, not watched continuously.
- 2026-11-30 EP9 round 2 (ContentWriter review): mobile scene 5 camera split per task (close on new hire + machine, notebook with dots, helpers sticking the steps card, final wide shot), dot move retimed; both sizes re-rendered, 82.60 s each; before/after stills and listen excerpts (framework name, next-episode line, site name) added to output/EP09.
- 2026-11-30 EP10 round 2: 9:16 cover shifted down 210 px (COVER_DY in cover90.mjs) so the "?" and tick are not behind the title band; README states spoken voice 74.56 s vs voice-only file 81.867 s (EP9: 77.2 vs 82.60).

## 2026-11-30 — พักงานตามที่ผู้ใช้สั่ง (ผ่าน ContentWriter)
- ส่งแล้ว: EP9, EP10 (ไป ContentWriter) — ไฟล์ใน Shared/Remake-90s/output/EP09, EP10
- EP11: ยังไม่ส่ง. บทฉาก 4 ใหม่ + เสียงอัดใหม่แล้ว; ยังไม่ได้เรนเดอร์รอบสุดท้ายที่ตรวจแล้ว, ไม่มี README-EP11, ไม่มี listen/
- EP12: ยังไม่ส่ง. ฉบับใน output/EP12 เป็นรอบแรก (ก่อนแก้). ค้าง 5 ข้อ: ตัวเลขผลลัพธ์ถูกแขน/ปากกาบัง, ภาพแนวตั้งฉาก 3 ตัดขอบกราฟ/แขกขวา, ข้อความ "ชิม/ทวน" เปลี่ยนเป็นไอคอน, ปก 16:9 ครอปให้คนใหญ่ขึ้น, README แก้รอบ 2
- ไม่มีงานเบื้องหลังของผมรันอยู่ ณ จุดนี้ (ตรวจแล้ว). ไม่ merge/deploy/แก้ทะเบียน
- ไฟล์ case ของ EP11/EP12 ที่ commit รอบนี้คือสถานะกลางงาน (WIP) ยังไม่ผ่านการตรวจ

## 2026-12-03 — ตรวจตัวละคร EP09–12 เทียบ Character-Reference-v1 (ContentWriter สั่ง)
- รายงาน/ภาพ: Shared/Remake-90s/audit-batch-B/ (audit-character-reference.md, compare/, sheets/, fix-sample-EP11/)
- ผล: owner/lead ตรง; chef ต้องแก้ทุกตอน; newbie/veteran/ลูกค้า/HP ไม่มีในชุด (veteran ชน receiver, guest ชน organizer)
- ไม่เรนเดอร์จริง ไม่แก้ซอร์ส; ตัวอย่างแก้ทำจากสำเนาซอร์สที่ส่งแล้วนอก repo
- รอ ContentWriter ตัดสินรหัสใหม่/บทบาทก่อนเรนเดอร์จริง

## 2026-12-03 fork B — EP11 central cast re-render done: review-character-v1/ (81.9 s both, 0 decode errors, edge-cut 0/0, covers 400/180, README). Next: EP12.

## 2026-12-03 · fork A · EP9 + EP10 รอบตัวละครกลาง (review-character-v1)
- EP9: render ใหม่ 82.60 วินาที ทั้ง 16:9/9:16, ถอดรหัส 0 ข้อผิดพลาด, edgecheck 0.25 วินาที: 16:9 ถูกตัด 3 เฟรม, 9:16 24 เฟรม (เฟรมเดี่ยวตอนกล้องแพน) → `output/EP09/review-character-v1/` พร้อม README-EP09.md
- EP10: render ใหม่ 81.90 วินาที ทั้งสองขนาด, ถอดรหัส 0 ข้อผิดพลาด, edgecheck: 16:9 4 เฟรม, 9:16 10 เฟรม (ไม่เกิน 0.75 วินาทีต่อครั้ง) แก้กล้องฉาก 6 แนวตั้งแล้ว (เชฟเคยถูกตัด 70.75–72.5) → `output/EP10/review-character-v1/` พร้อม README-EP10.md
- ตรวจพิกเซล MP4 เทียบเฟรมเรนเดอร์ 10 เฟรมต่อตอน: ตรงกัน (ต่าง ≤ 1.35/255 เมื่อจัดเฟรมให้ตรง) ยังไม่มีใครดูต่อเนื่อง/ฟังด้วยหู ไม่ได้ commit
- 2026-12-03 fork B — EP12 central cast re-render done (review-character-v1/): customer_b guest, kit silhouettes painted over, 9:16 static/hard-cut cameras, chart raised 45 so the desk no longer hides 15%, outlines instead of pen on digits, icon-only method cards. 78.80 s both sizes, 0 decode errors, edge-cut 0/0, safe-zone faces 0. NOT watched/listened. check_cast.mjs currently throws a TypeError (cast-all.json now 19 codes) — parent to look.
