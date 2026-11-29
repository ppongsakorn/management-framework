# สร้างคลิปโดยไม่มี skill `claude-motion-clip`

ใช้ตอนทำคลิป Pareto 80/20 (27 พ.ย. 2026) ในเครื่องที่ไม่มี skill ใช้ `runtime.js` และ `finish.sh` ตัวเดียวกับคลิปอื่น

| ไฟล์ | ทำอะไร |
| --- | --- |
| `tts.py` | สร้างเสียงพากย์จาก `desktop/clip.json` ด้วย ElevenLabs ลง `voice/raw/s<N>_<take>.mp3` (ต้องมี `ELEVENLABS_API_KEY`) เช่น `python3 tts.py 1:a 1:b` (รันในโฟลเดอร์ชุดคลิป) |
| `pick.py` | ให้ Whisper large-v3 (`faster-whisper`) ฟังทุก take วัด CER เทียบบท เลือก take ที่ดีที่สุดเป็น `voice/s<N>.flac` และเขียน `voice/words.json` |
| `build.py` | แทน `build.py` ของ skill: `timeline.json` + `audio.m4a` (เสียงพากย์ + เพลงลดเสียงตอนพูด) ของโฟลเดอร์ขนาดหนึ่ง |
| `render.mjs` | แทน `render.js`: เปิดหน้าด้วย Chromium (Playwright) วาดทีละเฟรมผ่าน `__frameAt` ส่งเข้า ffmpeg ได้ `out/<slug>.mp4` ใส่เวลาคั่นด้วย `,` เป็นอาร์กิวเมนต์ที่ 2 เพื่อถ่ายภาพนิ่งลง `check/` แทน |

```bash
SET=clips/pareto-80-20/case
for size in desktop mobile; do
  python3 clips/_shared/no-skill/build.py $SET/$size
  node clips/_shared/no-skill/render.mjs $SET/$size
done
clips/_shared/finish.sh $SET 3.0
```

## เพิ่มเติม (ตอน 7–11)

| ไฟล์ | ทำอะไร |
| --- | --- |
| `cover.py` | ภาพปกแบบ best shot: เลือกเฟรมที่มีเนื้อหามากที่สุด (ข้ามการ์ดปิด) หรือ `--at <วินาที>` ถ้าภาพที่เลือกเฉลยตอนจบ ใช้หลัง `finish.sh` ทุกครั้ง |
| `stills.sh` | ภาพนิ่งท้ายทุกฉากทั้ง 2 ขนาด + contact sheet ใช้ตรวจ layout ก่อนเรนเดอร์จริง |
| `publish/apply-examples.js` | เขียน `exampleSteps` + `example` แบบแบน + `diagram` (และ `how`/`steps`/`origin`) ลง `data/frameworks.json` |
| `publish/diagram-overlap.mjs` | นับข้อความที่ทับกันในแผนภาพหนึ่งตัวด้วยฟอนต์จริง |
| `publish/verify-live.mjs` | ตรวจหน้าเว็บจริง (prd/stg/dev): ข้อความเรื่อง คลิปเล่นได้ ขนาด ความยาว ไม่ล้น ทั้งจอคอมและ iPhone 13 |
| `publish/clips-page-check.mjs` | ตรวจหน้า `/clips` และ `/mobile/clips` |

ขั้นตอนเต็มและบทเรียนทั้งหมด: `docs/videos/production.md` ในเว็บ (branch `dev`)

`clips/<slug>/case/web.json` คือร่างเนื้อหาเว็บของตอนนั้น (`exampleSteps`, `diagram` และ `how`/`steps`/`origin` ถ้าเปลี่ยน) ใช้กับ `publish/apply-examples.js` ตอนขึ้นเว็บ

## เร็วขึ้น + คลังชิ้นส่วน (2026-11-29)

คำสั่งเดียวต่อตอน: `make-episode.sh <set> voice|check|render|all [--at วินาทีปก]` (บันทึกเวลาแต่ละขั้นไว้ที่ `<set>/out-timings.txt`)

| ขั้น | เดิม | ใหม่ |
|---|---|---|
| เสียง | `tts.py` แล้ว Whisper large-v3 (`pick.py`) หาเวลาคำ | `tts.py --ts` ได้เวลาทีละตัวอักษรจาก ElevenLabs `/with-timestamps` → `align.py` สร้าง `words.json` ทันที; Whisper ใช้แค่ตรวจคำ (`--check large-v3`, ปิดด้วย `none`) |
| เช็กเลย์เอาต์ | ดูภาพนิ่งด้วยตา | `lint.mjs <size dir>`: ทุกท้ายฉาก รายงานกล่องทับกัน หลุดเฟรม และล้ำ safe zone มือถือ (ยกเว้น `data-lint="overlay"` / `"skip"`) |
| เรนเดอร์ | หน้าเดียวต่อขนาด | `render.mjs` แบ่งเฟรมให้ `RENDER_WORKERS` หน้า (ค่าเริ่ม 2) แล้วต่อไฟล์โดยไม่เข้ารหัสใหม่ |
| WebM | VP9 สองรอบ ทีละขนาด | VP9 รอบเดียว `-cpu-used 4` ทั้งสองขนาดพร้อมกัน (`VP9_TWO_PASS=1` กลับไปแบบเดิม) |

คลังชิ้นส่วนภาพ `clips/_shared/kit.js` (`window.KIT`): คน (`who`, `people.*`, `walk`, `bubble`), ของในร้าน (`clock`, `counter`, `shelf`, `icon`),
กราฟ (`bars`, `timeline`, `progress`, `meter`), ไดอะแกรม (`gap`, `fork`, `flow`, `grid`) และตอนจบ (`nextCard`, `siteBlock`, `endRender`, `mount`).
โหลดหลัง `cf.js` ก่อน `scenes.js` (symlink `kit.js` ในโฟลเดอร์ตอนและแต่ละขนาด). ดูทุกชิ้นได้ที่ `clips/_shared/kit-gallery.html`
(`node no-skill/kit-gallery.mjs` เขียน `kit-gallery.png`). ตัวอย่างการใช้เต็มตอน: `clips/gap-analysis/case/scenes.js`.
หลักออกแบบ: ทุกฉากต้องมีภาพของร้านที่ขยับตามคำพูด (คน ของ ตัวเลขที่โตขึ้น) ไม่ใช่การ์ดตัวหนังสือบนพื้นว่าง
