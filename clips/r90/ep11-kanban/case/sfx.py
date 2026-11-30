#!/usr/bin/env python3
"""Sound effects for EP11 Kanban (90 s remake): library sounds from clips/_shared/sound on the spoken words.
   python3 sfx.py <size dir> <in.mp4> <out.mp4>"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '_common'))
from sfx_base import run
CUES = [
 ('hook', 'pop_2', 0.3, 'สต็อก'), ('hook', 'pop_1', 0.3, 'อบรม'), ('hook', 'pop_2', 0.3, 'ซ่อมเตา'), ('hook', 'bonk_1', 0.35, 'ทุกคนยุ่ง'), ('hook', 'bonk_2', 0.4, 'ไม่มีอะไรเสร็จ'), ('hook', 'ding_1', 0.3, 'มีคนรับผิดชอบ'), ('hook', 'bonk_2', 0.4, 'มองไม่เห็น'),
 ('board', 'pop_1', 0.3, 'คัมบัง'), ('board', 'pop_2', 0.28, 'ยังไม่เริ่ม'), ('board', 'pop_2', 0.28, 'กำลังทำ'), ('board', 'pop_2', 0.28, 'รอตรวจ'), ('board', 'pop_2', 0.28, 'และเสร็จ'), ('board', 'ding_1', 0.3, 'แต่ละใบ'), ('board', 'pop_1', 0.3, 'วางตามจริง'), ('board', 'ding_2', 0.35, 'สิบสอง'), ('board', 'bonk_2', 0.4, 'เสร็จยังว่าง'),
 ('limit', 'pop_1', 0.3, 'ทีมตกลง'), ('limit', 'ding_2', 0.35, 'สามงาน'), ('limit', 'ding_1', 0.35, 'เต็มแล้ว'), ('limit', 'pop_2', 0.3, 'ปิดงานเดิม'), ('limit', 'ding_1', 0.3, 'มีที่ว่าง'), ('limit', 'pop_1', 0.3, 'ดึงงานสำคัญ'), ('limit', 'bonk_1', 0.35, 'เริ่มมากขึ้น'), ('limit', 'bonk_2', 0.4, 'ไม่ได้แปลว่า'),
 ('blocked', 'bonk_1', 0.35, 'งานที่ติด'), ('blocked', 'pop_2', 0.3, 'ข้อมูลผู้ขาย'), ('blocked', 'pop_1', 0.3, 'ยังเห็น'), ('blocked', 'pop_2', 0.3, 'รออะไร'), ('blocked', 'ding_1', 0.35, 'ใครช่วยได้'), ('blocked', 'bonk_2', 0.4, 'ตัวเลขสวย'), ('blocked', 'pop_1', 0.3, 'ถ้างานกอง'), ('blocked', 'ding_2', 0.35, 'ปรับขั้นตอน'),
 ('done', 'pop_1', 0.3, 'อบรมจบ'), ('done', 'bonk_1', 0.35, 'เสร็จหรือยัง'), ('done', 'ding_1', 0.35, 'รับออร์เดอร์ได้ถูก'), ('done', 'pop_2', 0.3, 'ปิดงาน'), ('done', 'pop_1', 0.3, 'จำนวนงานเสร็จ'), ('done', 'pop_1', 0.3, 'เวลาที่ใช้'), ('done', 'pop_2', 0.3, 'จุดที่งานต้องรอ'),
 ('close', 'pop_1', 0.3, 'งานเริ่มไหล'), ('close', 'reveal_1', 0.4, 'เปิดยอด'), ('close', 'bonk_1', 0.4, 'ทำไมลูกค้า'), ('close', 'bonk_2', 0.4, 'ไม่ได้บอก'), ('close', 'tada_1', 0.4, 'ตอนหน้า'), ('close', 'tada_2', 0.45, 'เข็มทิศ'),
]
run(CUES)
