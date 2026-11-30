# Remake batch A (EP.4, 6, 7, 8): 90-second review versions (30 พ.ย. 2026)

สถานะ: งานผลิตเพื่อรีวิวภายใน ยังไม่ merge / deploy / ลงทะเบียนเว็บ ไม่ทับไฟล์ prd ผลงานส่งไว้ที่ `Shared/Remake-90s/output/EPxx/` (MP4 สองขนาด, ปก, เสียงพากย์ล้วน, ซอร์ส, รายงานตรวจ)

## ซอร์ส
- เวทีใหม่ที่ใช้ร่วมกัน: `clips/_shared/stage.js` (คน แขนสองท่อน สายตา เดิน ของในมือ ส่งของ กล้อง), `stage-scene.js` (ฉากแบบข้อมูล + การ์ดปิด), `stage-kit.js` (ท่าช่วย), `sfx-lib.py` (เสียงประกอบจาก `sfx.json`), `voice-only.py`, `cover-batch.mjs`
- ตอน: `clips/pareto-remake`, `eisenhower-remake`, `delegation-remake`, `raci-remake` (`trimmed.txt` = บทที่ใช้, `scenes.js`, `sfx.json`, `voice/` = take ที่เลือก, `clip.json`)
- เครื่องมือเร็ว: `pick_fast.py` เลือก take (เฉพาะ EP4, 6, 7, 8 ผ่านโดยไม่ต้องถอยไป CPU ยกเว้น EP4 ฉาก 3 ที่มีตัวเลข) และ `render_par.mjs` 8 ตัวต่อขนาด

## ผลย่อ (วัดจากไฟล์สุดท้าย)
| ตอน | ความยาว | LUFS |
| --- | --- | --- |
| EP4 Pareto | 77.3 s | -15.2 |
| EP6 Eisenhower | 81.5 s | -15.1 |
| EP7 Delegation | 83.0 s | -15.0 |
| EP8 RACI | 83.9 s | -15.5 |

ยังไม่ได้ฟังเสียงด้วยหู และไม่ได้ดูวิดีโอเล่นต่อเนื่อง (ดูแผ่นเฟรมกับวัดตัวเลข)

## v2 (30 พ.ย. 2026, รอบแก้ตาม ContentWriter)
- ตัวละครใหม่ (หน้า คิ้ว ปาก ผม เครื่องแต่งกาย แขนสองท่อน) พอร์ตจากชุด EP27-v2 เข้าเวที `clips/_shared/stage.js`; ฉากเต็มจอทั้งสองขนาด; กล้องจับกลุ่มคนที่ลงมือ (`focus` ต่อฉาก); ข้อความบนจอเหลือเฉพาะตัวเลข ชื่อ Framework ป้ายบนวัตถุ (`core: true`)
- v1 เก็บไว้ที่ tag `remake-batch-a-v1` (commit be71340) และโฟลเดอร์ `Shared/Remake-90s/output/EPxx-v1`
- ถอดรหัสทั้งไฟล์ (ffmpeg ภาพ+เสียง) ผ่านทั้ง 8 ไฟล์: EP4 77.3 s (2319 เฟรม), EP6 81.5 s (2443), EP7 83.0 s (2489), EP8 83.9 s (2515)
