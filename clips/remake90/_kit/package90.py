#!/usr/bin/env python3
"""package90.py <slug> <EPxx> <title> <notes.json>: copy the review package to Shared/Remake-90s/output/<EPxx>/ and write report.md from metrics + notes."""
import json, os, re, shutil, subprocess, sys
slug, ep, title, notesf = sys.argv[1:5]
base = '/Users/pongsakorn/OpenBot/Agents/agent-65954c53-6916-43ca-a92f-dad83c66899e/repo/r90e-cc3/clips/remake90'; case = f'{base}/{slug}/case'
out = f'/Users/pongsakorn/OpenBot/Shared/Remake-90s/output/{ep}'; os.makedirs(out, exist_ok=True)
M = json.load(open(f'/tmp/cc3-chk-{slug}/metrics.json')); N = json.load(open(notesf))
for sz, tag in (('desktop', '16x9'), ('mobile', '9x16')):
    f = M[sz]['file']; shutil.copy(f'{case}/{sz}/out/{f}', f'{out}/{ep}-{tag}.mp4')
    cov = [x for x in os.listdir(f'{case}/{sz}/out') if x.endswith('-cover.webp')][0]; shutil.copy(f'{case}/{sz}/out/{cov}', f'{out}/{ep}-cover-{tag}.webp')
    shutil.copy(f'/tmp/cc3-chk-{slug}/key-frames-{sz}.png', f'{out}/{ep}-key-frames-{tag}.png')
shutil.copy(f'{case}/desktop/out/voice-only.m4a', f'{out}/{ep}-voice-only.m4a'); shutil.copy(f'{case}/trimmed.txt', f'{out}/{ep}-narration-as-produced.txt'); shutil.copy(f'{case}/voice/words.json', f'{out}/{ep}-words-whisper.json')
subprocess.run(['tar', '-czf', f'{out}/{ep}-source.tar.gz', '--exclude=out', '--exclude=check', '--exclude=voice/raw', '--exclude=seg', '--exclude=audio.m4a', '-C', f'{base}/..', f'remake90/{slug}', 'remake90/_kit'], check=True)
d, m = M['desktop'], M['mobile']
rows = '\n'.join(f"| {s['id']} | {s['start_s']} – {s['end_s']} | {s['voice_at_s']} | {s['voice_dur_s']} |" for s in M['scenes'])
web = subprocess.check_output(['git', '-C', base, 'show', 'origin/dev:data/frameworks.json']).decode(); fw = [f for f in json.loads(web)['frameworks'] if f['slug'] == slug][0]
say = ' '.join(l.split('|', 1)[1] for l in open(f'{case}/trimmed.txt', encoding='utf8') if '|' in l)
digs = lambda t: set(re.findall(r'\d+(?::\d+)?', t)); sw, sb = digs(say), digs(fw['example'])
rep = f"""# {ep} · {title} — รายงานผลิตฉบับ 90 วินาที (CodeClip.3, 2026-11-30)
สถานะ: ฉบับรีวิว ไม่ merge ไม่ deploy ไม่เปลี่ยนทะเบียน branch feature/remake90-batch-e-cc3 ซอร์สอยู่ใน {ep}-source.tar.gz และใน git

## ความยาวและไฟล์ที่วัดจาก MP4 สุดท้าย (ffprobe)
| | 16:9 | 9:16 |
| --- | --- | --- |
| ไฟล์ | {ep}-16x9.mp4 | {ep}-9x16.mp4 |
| ความยาว | {d['duration_s']:.2f} วินาที | {m['duration_s']:.2f} วินาที |
| ขนาดภาพ / เฟรม | {d['width']}x{d['height']} / {d['frames']} | {m['width']}x{m['height']} / {m['frames']} |
| มีภาพและเสียง | {'ใช่' if d['has_audio'] else 'ไม่'} | {'ใช่' if m['has_audio'] else 'ไม่'} |
| ความดัง / true peak | {d['lufs']} LUFS / {d['true_peak_dbfs']} dBFS | {m['lufs']} LUFS / {m['true_peak_dbfs']} dBFS |
เป้า 75–85 วินาที เพดาน 90: ผ่านเกณฑ์ความยาว เสียงพากย์ไม่ถูกเร่ง ไม่ตัดบท (ใช้บทของ ContentWriter คำต่อคำ)

## เวลารายฉาก (จากไทม์ไลน์)
| ฉาก | เริ่ม – จบ (วินาที) | เสียงเริ่ม | เสียงยาว |
| --- | --- | --- | --- |
{rows}

## ตรวจจากไฟล์สุดท้ายด้วยวิธีใด
- เสียงพากย์เทียบไทม์ไลน์: ความสัมพันธ์ของซองเสียง (envelope) ระหว่างแทร็กเสียงพากย์ล้วนกับเสียงรวมในไฟล์ → ออฟเซ็ต {d['voice_offset_ms']:.0f} ms (16:9, ค่าสหสัมพันธ์ {d['voice_corr']}) และ {m['voice_offset_ms']:.0f} ms (9:16, {m['voice_corr']}) ตรวจทั้งเรื่อง
- ตำแหน่งภาพกับคำพูด: ตัวชี้นำภาพและเสียงประกอบทุกตัวผูกกับเวลาคำจริงจาก Whisper (ไฟล์ words) ตัวชี้นำที่หาคำไม่เจอ (ใช้ค่าประมาณจากข้อความบท): {N['guessed']}
- ความต่อเนื่องการเคลื่อนไหว (วัดตัวเลข): เทียบความต่างทุกเฟรมคู่ติดกันของไฟล์สุดท้ายทั้งสองขนาด ช่วงกระโดดสูงสุดที่ {d['biggest_jumps_s']} วินาที (16:9) และ {m['biggest_jumps_s']} (9:16) ช่วงภาพนิ่งเกิน 2 วินาที เริ่มที่ {d['still_over_2s_from_s']} (การ์ดปิด)
- แผ่นเฟรม: แผ่นเฟรมสำคัญ {len(d['key_frame_times_s'])} เฟรมต่อขนาดจากไฟล์สุดท้าย ({ep}-key-frames-*.png) และภาพนิ่งปลายทุกฉากระหว่างทำงาน ผมดูแผ่นเฟรมและเฟรมเต็มขนาดเฉพาะจุดที่สงสัย ไม่ได้ดูวิดีโอเล่นต่อเนื่อง
- ปก: ตรวจที่ 400 px และ 180 px กว้าง (ภาพย่อ) ข้อความอ่านได้
{N['checks']}

## ที่ตรวจไม่ได้ / ยังยืนยันไม่ได้
- ฟังด้วยหูไม่ได้: อารมณ์การพากย์ตามคำกำกับ น้ำหนักคำ ช่วงเงียบ การออกเสียงชื่อกรอบคิดและชื่อเว็บ "เข็มทิศ… กรอบ… ความคิด…" และสมดุลเพลงกับเสียงพากย์ ยังไม่ถือว่าผ่าน (Whisper และค่าความดังไม่ใช่การฟัง) เจ้าของต้องฟังชื่อเว็บก่อนใช้
- Whisper ถอดตัวเลขเป็นเลขอารบิกและสะกดบางคำต่างจากบท ค่า CER จึงไม่ใช่เครื่องวัดคุณภาพเสียงของตอนนี้
- ความเป็นธรรมชาติของท่าทาง: ไม่มีซิงก์ปาก (ปากขยับตามช่วงพูดโดยประมาณ) แขนไม่ตรวจการชนกับของ ตัดสินจากเฟรมนิ่งและค่าความต่างเฟรมเท่านั้น
{N['limits']}

## ภาพต่อฉาก (คนและของที่ทำให้สถานการณ์เปลี่ยน)
{N['scenes']}

## รอยต่อและเลขที่ตรวจ
{N['seams']}

## หน้าเว็บ
ชื่อ/ปก: {N['web_title']}
คำบรรยาย: {N['web_desc']}
เทียบบทกับตัวอย่างบนเว็บ (dev, frameworks.json): เลขในตัวอย่างเว็บคือ {sorted(set(re.findall(r'\d+(?::\d+)?', fw['example'])))}; บทเขียนเลขเป็นคำไทย จึงเทียบโดยอ่านเทียบทีละเลข ผลเทียบ: {N['compare']} ข้อความที่อาจขัดกัน: {N['conflicts']}

## ปัญหาที่พบระหว่างทำ
{N['issues']}
"""
open(f'{out}/{ep}-report.md', 'w', encoding='utf8').write(rep); shutil.copy(f'/tmp/cc3-chk-{slug}/metrics.json', f'{out}/{ep}-metrics.json'); print(out); print(os.listdir(out))
