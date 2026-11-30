#!/usr/bin/env python3
"""Scaffold the 90-second remake case folders for EP14-17 (batch C) from the EP13 remake case (swot-remake/case).
   python3 mk_ep.py            writes clips/<dir>/case/{desktop,mobile}/clip.json, trimmed.txt and the symlinks
   The say strings are the brief's verbatim narration (batch-C-EP14-15-16-17.md) with ElevenLabs v4 tags in front of each
   sentence (tags carry the brief's voice direction and are not spoken; '…' after a question is the brief's pause)."""
import json, os, re, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CLIPS = os.path.dirname(HERE); SRC = os.path.join(CLIPS, 'swot-remake', 'case')
EPS = {
 'r90-porters-5-forces': ('porters', 'Porter\'s 5 Forces ตอนที่ 14 ร้านอาหาร (ฉบับ 90 วินาที)', [
  ('open', "[excited] ทำเลนี้คนเยอะ น่าเปิดร้านไหม?… [worried] เจ้าของยังไม่ทันเซ็น ก็เห็นร้านลดราคาเรียงกันเต็มถนน [confident] ขายได้เยอะ ไม่ได้แปลว่าจะเหลือกำไรเยอะ"),
  ('rivals', "[curious] พอร์เตอร์ส ไฟฟ์ ฟอร์ซิส ชวนมองแรงกดดันห้าด้าน เริ่มจากคู่แข่งเดิมที่แย่งลูกค้า และรายใหม่ที่เข้ามาได้ง่าย [curious] ร้านเรามีอะไรที่คนอื่นลอกยาก?"),
  ('suppliers', "[worried] ต่อมาคือผู้ขายวัตถุดิบ ถ้าเปลี่ยนเจ้ายาก เขาก็ต่อรองได้มาก [thoughtful] ต้นทุนขึ้น แต่ร้านอาจขึ้นราคาตามไม่ได้ จึงต้องหาทางเลือกโดยรักษาคุณภาพ"),
  ('buyers', "[confident] ฝั่งลูกค้าเทียบราคาแล้วเปลี่ยนร้านได้ง่าย… [confident] อีกแรงคือสินค้าทดแทน อาหารพร้อมทานหรือทำกินเอง แม้ไม่ใช่ร้านแบบเรา แต่ตอบโจทย์มื้อเดียวกันได้"),
  ('home', "[calm] ทั้งห้าแรงช่วยให้เห็นว่ากำไรถูกกดตรงไหน ไม่ได้ตัดสินว่าทำเลนี้ไปไม่ได้ [curious] เจ้าของจึงกลับมาถามว่า ต้องลงทุนสาขาใหม่เลย หรือใช้ร้านเดิมลองขายให้ออฟฟิศก่อน?"),
  ('close', "[curious] ตลาดของคุณ ใครกดดันกำไรมากที่สุด?… [warm] รู้แรงกดดันก่อนค่อยเลือกวิธีโต เพราะโตไม่จำเป็นต้องเริ่มจากเปิดสาขา ตอนหน้า แอนซอฟฟ์ เมทริกซ์ เข็มทิศ… กรอบ… ความคิด…"),
 ]),
 'r90-ansoff-matrix': ('ansoff', 'Ansoff Matrix ตอนที่ 15 ร้านอาหาร (ฉบับ 90 วินาที)', [
  ('open', "[curious] ถ้ายังไม่เช่าที่ใหม่ ร้านจะโตยังไง?… [warm] ค่าเช่าเริ่มทันทีที่เซ็น แต่ลูกค้ายังไม่รับปากสักคน ทีมเลยหันกลับมาดูลูกค้าที่มีอยู่ก่อน"),
  ('repeat', "[curious] ลูกค้าประจำพักเที่ยงสั้น ลองให้จองอาหารเดิมก่อนมาถึงไหม? [warm] นี่คือขายของเดิมให้ลูกค้าเดิม เพื่อให้คนที่ชอบร้านอยู่แล้ว มีโอกาสกลับมาบ่อยขึ้น"),
  ('lunchset', "[excited] อีกทางคือทำชุดมื้อด่วนให้คนกลุ่มเดิม [thoughtful] คราวนี้ลูกค้าเดิม แต่สิ่งที่ขายต้องพัฒนาใหม่ จึงต้องลองว่าชุดแบบไหนช่วยเขาได้จริง"),
  ('newmarket', "[confident] ถ้าส่งเมนูเดิมให้ออฟฟิศย่านใหม่ ก็ต้องพิสูจน์ลูกค้ากลุ่มใหม่ ส่วนชุดพร้อมปรุงสำหรับคนทำกับข้าวเอง… [confident] ทั้งของที่ขายและคนซื้อใหม่พร้อมกัน ต้องเรียนรู้ทั้งสองด้าน"),
  ('matrix', "[confident] แอนซอฟฟ์ เมทริกซ์ ใช้สองคำถาม ขายอะไร และขายให้ใคร ทีมจดสิ่งที่ยังต้องรู้ในแต่ละทาง แล้วพักชุดพร้อมปรุงไว้ก่อน เพราะยังต้องลองทั้งสูตร แพ็ก และคนซื้อ"),
  ('close', "[curious] ตอนนี้เหลือรับจอง ชุดมื้อด่วน และส่งออฟฟิศ ถ้าลองได้ทีละอย่าง จะเลือกจากกำไร ลูกค้าใหม่ หรือภาระครัว?… [warm] ตอนหน้า มาตกลงเกณฑ์ก่อนให้คะแนน เข็มทิศ… กรอบ… ความคิด…"),
 ]),
 'r90-weighted-decision': ('weighted', 'Weighted Decision Matrix ตอนที่ 16 ร้านอาหาร (ฉบับ 90 วินาที)', [
  ('open', "[excited] ของผมชนะถ้าวัดลูกค้าใหม่ ของผมชนะถ้าวัดกำไร! [curious] ยังไม่ทันลอง ทั้งทีมก็ได้ผู้ชนะคนละทาง เพราะยังไม่ตกลงกันว่าจะวัดอะไร"),
  ('weights', "[confident] ทีมให้น้ำหนักกำไรสี่สิบ ลูกค้าใหม่สามสิบ ใช้เงินน้อยยี่สิบ และเบาภาระครัวสิบ รวมร้อยแต้ม ตกลงว่าหนึ่งถึงห้า ยิ่งดีคะแนนยิ่งสูง"),
  ('score', "[calm] แต่ละคนประเมินแยกก่อนค่อยเฉลี่ย ทางรับจองได้กำไรสี่ คูณน้ำหนักสี่สิบเปอร์เซ็นต์ เป็นหนึ่งจุดหก แล้วรวมกับเกณฑ์อื่น [confident] นี่คือตารางตัดสินใจแบบถ่วงน้ำหนัก"),
  ('total', "[warm] รับจองได้สามจุดสาม ชุดมื้อด่วนสามจุดหนึ่ง ส่งออฟฟิศสามจุดศูนย์ [curious] แต่คะแนนกำไรของรับจองตั้งอยู่บนอะไร? เรารู้หรือยังว่าคนจองจะมารับครบ?"),
  ('flip', "[surprised] ลองลดคะแนนกำไรจากสี่เป็นสาม ยอดรับจองเหลือสองจุดเก้า ชุดมื้อด่วนขึ้นนำทันที [confident] คะแนนไม่ได้ฟันธงแทนเรา แต่มันชี้ว่าต้องไปพิสูจน์สมมติฐานไหน"),
  ('close', "[thoughtful] ทีมจึงลองรับจองวงเล็ก เก็บยอดมารับ ของเหลือ และกำไร แล้วกลับมาให้คะแนนใหม่ ก่อนกดเปิด หัวหน้าครัวขอคิดวันที่แผนพังสักรอบ ตอนหน้า พรีมอร์เท็ม เข็มทิศ… กรอบ… ความคิด…"),
 ]),
 'r90-pre-mortem': ('premortem', 'Pre-mortem ตอนที่ 17 ร้านอาหาร (ฉบับ 90 วินาที)', [
  ('open', "[worried] ยอดจองเต็ม แต่ร้านขาดทุน เกิดอะไรขึ้น?… [curious] สมมติอีกหกเดือนเราเลิกรับจองแล้ว ก่อนเริ่มวันนี้ ลองฟังคนที่ต้องลงมือว่าแผนพังตรงไหนได้บ้าง"),
  ('silent', "[warm] ทีมให้แต่ละคนเขียนเงียบ ๆ ก่อนคุย หน้าร้าน ครัว และจัดซื้อเห็นคนละมุม [thoughtful] ถ้าเจ้าของตอบก่อน เราอาจได้ยินแต่คำตอบที่ทุกคนคิดว่าเขาอยากฟัง"),
  ('risks', "[worried] หน้าร้านกลัวฝนตกแล้วคนไม่มารับ… [worried] ครัวกลัวทุกคนมาพร้อมกันจนลูกค้าในร้านรอ… [worried] จัดซื้อกลัวของแพงขึ้นแต่ขายราคาเดิม [confident] ทั้งหมดคือความเสี่ยงที่ยังต้องเตรียมรับมือ"),
  ('owners', "[confident] ทีมเลือกสามเรื่องสำคัญ แล้วถามว่า ใครจะเห็นก่อน และทำอะไรได้? [confident] หน้าร้านยืนยันเวลารับ แยกยอดจองกับยอดมารับจริง เพื่อไม่ให้ของเหลือหายไปในคำว่าขายหมด"),
  ('plans', "[calm] ครัวแบ่งรอบรับ ถ้าคนในร้านรอเกินเป้า ให้หยุดเพิ่มยอดในรอบนั้น [calm] จัดซื้อเช็กราคาก่อนเปิดจอง ถ้ากำไรต่ำกว่าเกณฑ์ ต้องคุยก่อนประกาศราคา"),
  ('close', "[warm] นี่คือพรีมอร์เท็ม คิดวันที่แผนพังก่อนเริ่ม แล้วเตรียมคนรับมือ [curious] วันแรกเจ้าของจึงถามใหม่ คนมารับจริงกี่จาน และคนในร้านยังได้กินทันไหม?… เข็มทิศ… กรอบ… ความคิด…"),
 ]),
}
TAIL = {'r90-porters-5-forces': 3.3, 'r90-ansoff-matrix': 3.3, 'r90-weighted-decision': 3.3, 'r90-pre-mortem': 3.3}
def main():
    base = json.load(open(os.path.join(SRC, 'desktop', 'clip.json')))
    for d, (slug, title, sc) in EPS.items():
        case = os.path.join(CLIPS, d, 'case'); os.makedirs(case, exist_ok=True)
        for sub in ('desktop', 'mobile'):
            os.makedirs(os.path.join(case, sub), exist_ok=True)
            c = dict(base); c['title'] = title; c['slug'] = f'{slug}-r90' + ('' if sub == 'desktop' else '-mobile')
            if sub == 'mobile': c['width'], c['height'] = 1080, 1920
            c['scenes'] = [{'id': i, 'say': s, 'lead': 0.3, 'tail': (TAIL[d] if k == len(sc) - 1 else 0.6)} for k, (i, s) in enumerate(sc)]
            json.dump(c, open(os.path.join(case, sub, 'clip.json'), 'w'), ensure_ascii=False, indent=1)
            for ln, tgt in (('cf.js', '../cf.js'), ('kit.js', '../kit.js'), ('index.html', '../index.html'), ('scenes.js', '../scenes.js'), ('music', '../music'), ('voice', '../voice'),
                            ('fonts', '../../../_shared/fonts'), ('runtime.js', '../../../_shared/runtime.js')):
                p = os.path.join(case, sub, ln)
                if os.path.lexists(p): os.remove(p)
                os.symlink(tgt, p)
        for ln, tgt in (('cf.js', None), ('sfx.py', None)):
            if not os.path.exists(os.path.join(case, ln)): shutil.copy(os.path.join(SRC, ln), os.path.join(case, ln))
        for ln, tgt in (('kit.js', '../../_shared/kit.js'), ('music', '../../5-whys/case/music')):
            p = os.path.join(case, ln)
            if not os.path.lexists(p): os.symlink(tgt, p)
        if not os.path.exists(os.path.join(case, 'sound')): shutil.copytree(os.path.join(SRC, 'sound'), os.path.join(case, 'sound'))
        os.makedirs(os.path.join(case, 'voice'), exist_ok=True)
        idx = open(os.path.join(SRC, 'index.html')).read()
        idx = re.sub(r'(  <section class="scene" data-scene="[a-z0-9]+"></section>\n)+', ''.join(f'  <section class="scene" data-scene="{i}"></section>\n' for i, _ in sc), idx)
        idx = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', idx).replace('<script src="kit.js"></script>', '<script src="kit.js"></script>\n<script src="r90kit.js"></script>')
        idx = re.sub(r'<!-- SWOT.*?-->', f'<!-- {title}: 90-second remake on clips/_shared/kit.js + _r90/r90kit.js; scenes in scenes.js. -->', idx, flags=re.S)
        open(os.path.join(case, 'index.html'), 'w').write(idx)
        p = os.path.join(case, 'r90kit.js')
        if not os.path.lexists(p): os.symlink('../../_r90/r90kit.js', p)
        for sub in ('desktop', 'mobile'):
            p = os.path.join(case, sub, 'r90kit.js')
            if not os.path.lexists(p): os.symlink('../r90kit.js', p)
        open(os.path.join(case, 'trimmed.txt'), 'w').write(''.join(f'{i}|{s}\n' for i, s in sc))
        print('ok', d)
main()
