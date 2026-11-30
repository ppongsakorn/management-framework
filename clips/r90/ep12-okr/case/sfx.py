#!/usr/bin/env python3
"""Sound effects for ep12 (90 s remake): python3 sfx.py <size dir> <in.mp4> <out.mp4>"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '_common'))
from sfx_base import run
CUES = [
    ('hook', 'pop_2', 0.3, 'งานเสร็จ'), ('hook', 'bonk_2', 0.4, 'แต่ลูกค้า'), ('hook', 'bonk_1', 0.4, 'กำไร'), ('hook', 'pop_1', 0.3, 'เราทำได้เยอะ'), ('hook', 'bonk_2', 0.4, 'ยังไม่ได้ทำ'), ('hook', 'ding_1', 0.3, 'เป้าหมาย'),
    ('name', 'tada_1', 0.3, 'โอเคอาร์'), ('name', 'pop_1', 0.3, 'เป้าหมาย'), ('name', 'pop_2', 0.3, 'ลูกค้าอยากกลับมา'), ('name', 'ding_1', 0.3, 'เติบโต'), ('name', 'pop_1', 0.3, 'ผลลัพธ์'), ('name', 'ding_2', 0.3, 'เข้าใกล้'),
    ('numbers', 'pop_2', 0.3, 'ซื้อซ้ำ'), ('numbers', 'pop_1', 0.3, 'สามสิบ'), ('numbers', 'ding_1', 0.3, 'สี่สิบห้า'), ('numbers', 'pop_2', 0.3, 'ได้อาหารใน'), ('numbers', 'pop_1', 0.3, 'แปดสิบ'), ('numbers', 'ding_1', 0.3, 'เก้าสิบห้า'), ('numbers', 'pop_2', 0.3, 'อัตรากำไร'), ('numbers', 'pop_1', 0.3, 'สิบสอง'), ('numbers', 'ding_2', 0.3, 'สิบหก'),
    ('method', 'pop_1', 0.3, 'อบรมครบ'), ('method', 'bonk_1', 0.4, 'เหมือนเดิม'), ('method', 'bonk_2', 0.4, 'ถึงเป้า'), ('method', 'pop_2', 0.3, 'เป็นวิธี'), ('method', 'ding_1', 0.3, 'เกิดกับ'), ('method', 'pop_1', 0.3, 'ทุกสัปดาห์'), ('method', 'ding_1', 0.3, 'ทบทวน'), ('method', 'pop_2', 0.3, 'ปรับวิธี'),
    ('result', 'pop_1', 0.3, 'สามเดือน'), ('result', 'pop_2', 0.3, 'สี่สิบสาม'), ('result', 'ding_2', 0.35, 'เก้าสิบหก'), ('result', 'pop_1', 0.3, 'สิบห้า'), ('result', 'bonk_1', 0.4, 'ถึงทุกเป้า'), ('result', 'ding_1', 0.3, 'ดีขึ้น'), ('result', 'pop_2', 0.3, 'ต้องทำต่อ'),
    ('close', 'pop_1', 0.3, 'งานเสร็จ'), ('close', 'pop_2', 0.3, 'ผลที่อยากเห็น'), ('close', 'ding_1', 0.3, 'ร้านดีขึ้น'), ('close', 'pop_1', 0.3, 'คิดขยาย'), ('close', 'bonk_2', 0.4, 'พร้อมจริง'), ('close', 'tada_1', 0.3, 'ตอนหน้า'), ('close', 'tada_2', 0.45, 'เข็มทิศ'),
]
run(CUES)
