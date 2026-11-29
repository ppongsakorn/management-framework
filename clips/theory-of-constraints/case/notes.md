# Theory of Constraints ตอนที่ 5 ร้านอาหาร

สถานะ: **เรนเดอร์แล้ว รอเจ้าของฟังชื่อก่อนขึ้นเว็บ** (27 พ.ย. 2026) · ยาว 125.1 วินาที

ตอนที่ 5 ของซีรีส์ร้านอาหาร เขียนตาม `docs/videos/series.md` (เส้นเรื่องหลัก กติกาความต่อเนื่อง ข้อเท็จจริงกลาง) บททั้งหมดอยู่ใน `desktop/clip.json`

## เสียง
ElevenLabs `eleven_v4` เสียง Mind ฉากละ 2 take เลือกด้วย Whisper large-v3 (CER ต่ำกว่า) เครื่องมือใน `clips/_shared/no-skill/`

| # | ฉาก | take | CER |
| --- | --- | --- | --- |
| 1 | hook | `s1_a.mp3` | 0.019 |
| 2 | puzzle | `s2_b.mp3` | 0.062 |
| 3 | idea | `s3_a.mp3` | 0.063 |
| 4 | map | `s4_a.mp3` | 0.064 |
| 5 | find | `s5_b.mp3` | 0.125 |
| 6 | exploit | `s6_a.mp3` | 0.103 |
| 7 | pace | `s7_a.mp3` | 0.051 |
| 8 | elevate | `s8_b.mp3` | 0.108 |
| 9 | moved | `s9_a.mp3` | 0.037 |
| 10 | close | `s10_b.mp3` | 0.087 |

เครดิต: ดูการ์ดท้ายคลิป · คลิปนี้ทำด้วยเครื่องมือ AI

## Fix 2026-11-29 (CodeClip.1, ContentWriter's review)
Scene 8 (elevate): narration changed to "…เจ้าของร้านดูตัวเลขแล้วลงทุน พอเพิ่มเตาหัวที่สี่ เตาก็ทำได้เก้าสิบหกจานต่อชั่วโมง มากกว่ายอดสั่งแปดสิบจานแล้ว แต่ทำไมจานสะอาดเริ่มขาด?" (the old "รับลูกค้าได้สบาย!" is gone). Only scene 8 was regenerated (two takes, Whisper pick s8_a, CER 0.136 because it writes numbers as digits); the other nine scenes keep their chosen takes. On screen: "เตา 96 / ยอดสั่ง 80 จาน/ชม." and the stamp "แต่ทำไมจานสะอาดเริ่มขาด?" (the phone version puts the numbers line above the chain). Scene 9 still reveals dishwashing at 75. New length 128.7 s (was 125.1), -14.6 LUFS, covers unchanged. Sound cues for scene 8 follow the new words.
