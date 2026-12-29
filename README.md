<p align="center">
  <a href="https://likaraynah.github.io/Product3D-TH/"><img src="public/favicon.svg" width="96" alt="Product3D-TH logo"></a>
</p>

<h1 align="center">Product3D-TH</h1>

<p align="center">
  <em>หมุนดูรอบตัว AURA One ปรับแสง แล้วเลือกสีและวัสดุที่ใช่</em>
</p>

<p align="center">
  <a href="https://likaraynah.github.io/Product3D-TH/"><img src="https://img.shields.io/badge/Live%20Demo-Product3D--TH-111111?style=flat-square" alt="Live Demo"></a>
  <img src="https://img.shields.io/badge/React-19-111111?style=flat-square" alt="React-19">
  <img src="https://img.shields.io/badge/_-TypeScript-111111?style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/_-Three.js-111111?style=flat-square" alt="Three.js">
  <img src="https://img.shields.io/badge/_-Vite-111111?style=flat-square" alt="Vite">
</p>

<p align="center">
  <a href="https://likaraynah.github.io/Product3D-TH/"><img src="assets/screenshot.png" width="880" alt="หน้า Product3D-TH: โมเดล 3 มิติของหูฟัง AURA One สีดำมิดไนท์ และแผงเลือกสี วัสดุ และแสงด้านขวา"></a>
</p>

<p align="center">
  <strong>ดูได้รอบตัว · ปรับแสง · เลือกสีและวัสดุ · ใช้ได้ทั้งเดสก์ท็อปและมือถือ</strong>
</p>

---

## คืออะไร

Product3D-TH คือหน้าแสดงสินค้าตัวอย่าง **AURA One** หูฟังไร้สายที่ดูได้แบบ 3 มิติในเบราว์เซอร์ หมุนกล้องรอบสินค้า ปรับแสง และเปลี่ยนสีกับวัสดุได้แบบเรียลไทม์

A static, Thai-first 3D product viewer with orbit controls, lighting, colors, and materials.

## ฟีเจอร์

- โมเดลหูฟัง 3 มิติ ลากเมาส์หรือลากนิ้วเพื่อหมุนกล้องรอบสินค้าได้อย่างลื่นไหล
- ซูมด้วยล้อเมาส์ หยิกนิ้ว หรือปุ่ม + / − และรีเซ็ตกล้องกลับมุมเริ่มต้น
- หมุนอัตโนมัติและปรับความเร็วได้ หยุดชั่วคราวเมื่อผู้ใช้โต้ตอบ แล้วหมุนต่อ
- สีให้เลือก 6 สี พร้อมวัสดุตัวเครื่อง 5 แบบ (ด้าน เงา โลหะ หนัง ผ้า) และเลือกวัสดุเบาะแยกได้ วัสดุเปลี่ยนแบบค่อย ๆ ไล่ระดับ
- ชุดแสง 5 แบบ: สตูดิโอ กลางวัน ดรามาติก โทนอุ่น และแกลเลอรี พร้อมปรับความสว่าง มุมแสง เงาบนพื้น และค่าแสง
- เดสก์ท็อปแสดงแผงสินค้าด้านข้าง ส่วนมือถือแสดงแคนวาสด้านบนและแผงด้านล่างที่ขยายได้

## เริ่มใช้งาน

ต้องมี Node.js และ npm

```bash
git clone https://github.com/likaraynah/Product3D-TH.git
cd Product3D-TH
npm ci
npm run dev
```

เปิด URL ที่ Vite แสดง โดยปกติคือ [http://localhost:5173](http://localhost:5173)

| คำสั่ง | การทำงาน |
| --- | --- |
| `npm run dev` | เปิดเซิร์ฟเวอร์สำหรับพัฒนา |
| `npm run build` | ตรวจชนิดข้อมูลด้วย `tsc -b` แล้วสร้างไฟล์ด้วย `vite build` |
| `npm run preview` | เปิดดูไฟล์ที่ build แล้ว |
| `npm run lint` | ตรวจโค้ดด้วย oxlint |

สร้างไฟล์สำหรับ GitHub Pages:

```bash
npx vite build --base=/Product3D-TH/
```

| การกระทำ | เดสก์ท็อป | มือถือ |
| --- | --- | --- |
| หมุน | ลากเมาส์ | ลากนิ้ว |
| ซูม | ล้อเมาส์ หรือปุ่ม + / − | หยิกนิ้ว หรือปุ่ม + / − |
| รีเซ็ตกล้อง | ปุ่มรีเซ็ต หรือคีย์ `R` / `Home` | ปุ่มรีเซ็ต |
| หมุนอัตโนมัติ | ปุ่มบนแถบควบคุม หรือ `Space` | ปุ่มบนแถบควบคุม |

## ทำงานอย่างไร

React 19 + TypeScript + Vite + Three.js + React Three Fiber + drei + Tailwind CSS

โมเดลหูฟัง แสงในสตูดิโอ และเท็กซ์เจอร์สร้างขึ้นด้วยโค้ดใน `src/three/` ทั้งหมด จึงไม่ต้องดาวน์โหลดไฟล์โมเดล 3 มิติจากภายนอก กล้องใช้ OrbitControls จาก drei ส่วนข้อมูลสินค้า สี วัสดุ และชุดแสงอยู่ใน `src/data/product.ts`

GitHub Pages ให้บริการไฟล์ที่ build แล้วจาก branch `gh-pages`

## FAQ

**ต้องติดตั้งแอปหรือล็อกอินไหม**
ไม่ต้อง เปิด [Live Demo](https://likaraynah.github.io/Product3D-TH/) ในเบราว์เซอร์ที่รองรับ WebGL ได้เลย

**กดใส่ตะกร้าแล้วสั่งซื้อได้จริงไหม**
ไม่ได้ นี่เป็นหน้าตัวอย่าง ไม่มีระบบสั่งซื้อหรือชำระเงินจริง

**ทำไมหูฟังไม่หมุนอัตโนมัติ**
ถ้าอุปกรณ์ตั้งค่าลดการเคลื่อนไหวไว้ แอปจะไม่หมุนอัตโนมัติ และระหว่างที่ลากหรือซูม การหมุนจะหยุดชั่วคราว

**รีเฟรชแล้วสีที่เลือกยังอยู่ไหม**
ไม่อยู่ แอปจะกลับไปใช้สี วัสดุ และแสงเริ่มต้น

---

<p align="center">
  <sub>
    <a href="https://likaraynah.github.io/likaraynah/">Portfolio</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/likaraynah/Product3D-TH">GitHub Repo</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/likaraynah">@likaraynah</a>
  </sub>
</p>
