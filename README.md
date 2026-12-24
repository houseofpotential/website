# H.O.P. House of Potential — เว็บไซต์ houseofpotential.com

เว็บไซต์ของ H.O.P. (House of Potential) โดย BASE Playhouse ขึ้นเว็บผ่าน Cloudflare Pages

## หน้าในเว็บ

| ไฟล์ | ลิงก์บนเว็บ |
|---|---|
| `index.html` | `/` หน้าแรก |
| `courses.html` | `/courses` รวมคลาส |
| `about.html` | `/about` Our Crew: ทีมผู้สอน Class Director และทีมงาน |
| `mission.html` | `/mission` Our Mission |
| `ceo-in-charge.html` | `/ceo-in-charge` |
| `aero-builders.html` | `/aero-builders` (ซ่อนชั่วคราว: ไม่มีลิงก์ในเว็บ ไม่อยู่ใน sitemap และ `_redirects` พาไป `/courses` จนกว่าจะสั่งเปิด) |
| `first-stage.html` | `/first-stage` |
| `critical-thinking.html` | `/critical-thinking` |
| `wisdom-talk.html` | `/wisdom-talk` |

รูปทั้งหมดอยู่ใน `assets/img/` · `404.html` คือหน้าที่แสดงเมื่อพิมพ์ลิงก์ผิด

## วิธีแก้เว็บ (สำหรับทีม)

1. เปิด Claude แล้วบอกเป็นภาษาธรรมดา เช่น "เปลี่ยนวันเรียนหน้า CEO in Charge เป็น 6 ก.พ. 2027"
2. Claude แก้ไฟล์ แล้วเปิด Pull Request (PR) ให้
3. Cloudflare จะสร้าง **หน้าตัวอย่าง** ให้ทุก PR — เปิดดูทั้งบนคอมและมือถือ
4. ผู้อนุมัติกด Approve แล้ว Merge → เว็บจริงอัปเดตภายในไม่กี่นาที

แก้ตรงเข้า `main` ไม่ได้ ทุกการแก้ต้องผ่าน PR และมีคนอนุมัติ (ตั้งกฎ branch protection ไว้ที่ GitHub)

## การตั้งค่า Cloudflare Pages

- Production branch: `main`
- Build command: เว้นว่าง (ไม่มีขั้นตอน build)
- Build output directory: `/` (รากของ repo)
- ทุก PR จะได้หน้าตัวอย่างอัตโนมัติ

## ยอดคนเข้าเว็บ (Google Analytics) และคุกกี้

- ใช้ GA4 property "H.O.P. houseofpotential.com" (รหัส `G-GQYJF5Z5R1`) ในบัญชี GA ของบริษัท แยกจากยอดของ baseplayhouse.co
- ทุกหน้าโหลด `assets/consent.js` ซึ่งแสดงแถบขอความยินยอมคุกกี้ GA จะเริ่มนับก็ต่อเมื่อผู้เข้าชมกด "ยอมรับ" ถ้ากด "ไม่ยอมรับ" จะไม่โหลด GA เลย
- ยอดใน GA จึงนับเฉพาะคนที่กดยอมรับ ตัวเลขจริงจะสูงกว่าใน GA
- ผู้เข้าชมเปลี่ยนใจได้ที่ปุ่ม "ตั้งค่าคุกกี้" ท้ายเว็บ
- แก้ข้อความในแถบได้ที่ `TEXT` ใน `assets/consent.js` (ควรให้ DPO ตรวจก่อน)
- GA นับการดูหน้า การเลื่อน และการคลิกออกนอกเว็บ (เช่น ปุ่ม LINE) ให้อัตโนมัติ

## ปัญหาที่รู้แล้ว (ติดมาจากเว็บเดิม ยังไม่แก้)

- หน้าแรก ปุ่มเลื่อนคลาสไม่ทำงานที่ความกว้างจอ 761–980px (แท็บเล็ต) — เลื่อนด้วยนิ้วได้ตามปกติ
- แกลเลอรีรูปหน้าแรกเปิดด้วยคีย์บอร์ดไม่ได้

## ห้ามใส่ใน repo นี้

repo นี้เปิดสาธารณะ (public) ใครก็เห็นได้

- รหัสผ่าน คีย์ API โทเค็น
- ข้อมูลส่วนตัวของน้อง ๆ หรือผู้ปกครอง
- ราคาต้นทุน หรือเอกสารภายในบริษัท

ฟอร์มกรอกข้อมูลน้อง ๆ (`/hop/register`) **ไม่อยู่ใน repo นี้** — อยู่บน baseplayhouse.co เพราะผูกกับระบบ BASE OS และข้อความยินยอม (PDPA)
