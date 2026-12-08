#!/usr/bin/env python3
"""Sound effects for EP9 (90 s remake): python3 sfx.py <size dir> <in.mp4> <out.mp4>. Library sounds on spoken words (cues are the words as recorded)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '_common'))
from sfx_base import run
CUES = [
 ('hook', 'pop_2', 0.3, 'คนใหม่'), ('hook', 'ding_1', 0.3, 'ตั้งใจ'), ('hook', 'bonk_2', 0.4, 'ผิด'), ('hook', 'pop_1', 0.3, 'คนเก่า'), ('hook', 'bonk_1', 0.35, 'ไม่อยากรับ'), ('hook', 'pop_2', 0.3, 'หน้าที่'), ('hook', 'bonk_2', 0.4, 'ทำไม'),
 ('name', 'tada_1', 0.3, 'สกิล'), ('name', 'pop_1', 0.3, 'สองเรื่อง'), ('name', 'ding_1', 0.3, 'ทำเป็นไหม'), ('name', 'ding_2', 0.3, 'อยากทำไหม'), ('name', 'page_flip', 0.5, 'งานจริง'), ('name', 'pop_2', 0.3, 'เล่า'), ('name', 'ding_1', 0.3, 'ความช่วยเหลือ'),
 ('help', 'pop_1', 0.3, 'อยากทำแต่'), ('help', 'ding_1', 0.3, 'ฝึก'), ('help', 'pop_2', 0.3, 'มีคนช่วย'), ('help', 'pop_1', 0.3, 'ส่วนคนที่ทำเป็น'), ('help', 'bonk_1', 0.35, 'หมดแรง'), ('help', 'pop_2', 0.3, 'ลองฟัง'), ('help', 'page_flip', 0.5, 'ไม่ได้ต้องการ'), ('help', 'ding_2', 0.3, 'อบรมเพิ่ม'),
 ('trust', 'pop_1', 0.3, 'คุยอุปสรรค'), ('trust', 'pop_2', 0.3, 'แบ่งงานเล็ก'), ('trust', 'ding_1', 0.3, 'นัดติดตาม'), ('trust', 'pop_1', 0.3, 'ส่วนคนที่ทั้ง'), ('trust', 'ding_2', 0.3, 'เป้าหมายชัด'), ('trust', 'ding_1', 0.3, 'อำนาจ'), ('trust', 'pop_2', 0.3, 'ไม่ต้องยืนคุม'),
 ('change', 'ding_1', 0.3, 'คล่องงานหนึ่ง'), ('change', 'bonk_1', 0.35, 'ต้องฝึกอีกงาน'), ('change', 'pop_1', 0.3, 'ความพร้อมเปลี่ยนได้'), ('change', 'pop_2', 0.3, 'กลับมาคุย'), ('change', 'ding_2', 0.3, 'ดูผล'), ('change', 'pop_1', 0.3, 'ไม่ใช้ตาราง'),
 ('close', 'pop_1', 0.3, 'การสอน'), ('close', 'pop_2', 0.3, 'การรับฟัง'), ('close', 'pop_1', 0.3, 'ความไว้ใจ'), ('close', 'bonk_1', 0.3, 'เมื่อไหร่ควรถอย'), ('close', 'tada_1', 0.4, 'ตอนหน้า'), ('close', 'tada_2', 0.45, 'เข็มทิศ'),
]
run(CUES)
