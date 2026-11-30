#!/usr/bin/env python3
"""Sound effects for EP10 Situational Leadership (90 s remake): library sounds on spoken words. python3 sfx.py <size dir> <in.mp4> <out.mp4>"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '_common'))
from sfx_base import run
CUES = [
    ('hook', 'pop_2', 0.3, 'เพิ่งสอน'), ('hook', 'ding_1', 0.3, 'เสร็จ'), ('hook', 'pop_1', 0.3, 'เจ้าของก็ไป'), ('hook', 'bonk_2', 0.4, 'พี่ครับ'), ('hook', 'bonk_1', 0.4, 'มานาน'), ('hook', 'pop_2', 0.3, 'ตั้งใจช่วย'), ('hook', 'bonk_2', 0.4, 'ทำไม'),
    ('name', 'tada_1', 0.3, 'ภาวะผู้นำ'), ('name', 'pop_1', 0.3, 'ชี้แนะ'), ('name', 'pop_2', 0.3, 'สนับสนุน'), ('name', 'pop_1', 0.3, 'คนใหม่'), ('name', 'bonk_1', 0.3, 'ทำไม่เป็น'), ('name', 'pop_2', 0.3, 'ขั้นตอนชัด'), ('name', 'ding_2', 0.35, 'ลองทำ'),
    ('retry', 'bonk_1', 0.4, 'ผิด'), ('retry', 'bonk_2', 0.4, 'เสียความมั่นใจ'), ('retry', 'pop_1', 0.3, 'ให้เหตุผล'), ('retry', 'pop_2', 0.3, 'สาธิต'), ('retry', 'ding_1', 0.3, 'ให้กำลังใจ'), ('retry', 'ding_2', 0.3, 'ทำได้ดีขึ้น'), ('retry', 'pop_1', 0.3, 'คำแนะนำ'), ('retry', 'pop_2', 0.3, 'แรงสนับสนุน'),
    ('ask', 'pop_1', 0.3, 'ไม่กล้า'), ('ask', 'bonk_2', 0.4, 'ถ้าเป็นเรา'), ('ask', 'pop_2', 0.3, 'ตัดสินใจ'), ('ask', 'ding_1', 0.3, 'ในกรอบ'), ('ask', 'pop_1', 0.3, 'คนที่พร้อม'), ('ask', 'pop_2', 0.3, 'เป้าหมาย'), ('ask', 'ding_2', 0.3, 'ขอบเขต'), ('ask', 'pop_1', 0.3, 'เลือกวิธี'),
    ('stock', 'pop_1', 0.3, 'สต็อกใหม่'), ('stock', 'bonk_1', 0.4, 'ไม่เป็น'), ('stock', 'pop_2', 0.3, 'กลับมาสอน'), ('stock', 'ding_1', 0.3, 'เราเลือกวิธี'), ('stock', 'pop_1', 0.3, 'ความพร้อม'), ('stock', 'ding_2', 0.3, 'งานที่กำลังทำ'), ('stock', 'pop_2', 0.3, 'ตำแหน่ง'),
    ('close', 'pop_1', 0.3, 'ทำเองได้'), ('close', 'ding_1', 0.3, 'ความพร้อมเปลี่ยน'), ('close', 'pop_2', 0.3, 'ไม่ยืนคุม'), ('close', 'bonk_2', 0.4, 'งานถึงไหน'), ('close', 'pop_1', 0.3, 'เห็นงานร่วมกัน'), ('close', 'bonk_1', 0.4, 'ได้ยังไง'), ('close', 'tada_1', 0.4, 'ตอนหน้า'), ('close', 'tada_2', 0.45, 'เข็มทิศ'),
]
run(CUES)
