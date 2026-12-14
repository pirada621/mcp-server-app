# mcp-server-app

MCP server สำหรับระบบ POS สร้างด้วย [xmcp](https://xmcp.dev) เชื่อมต่อกับ backend `https://backend.codingthailand.com`

## Tools

| Tool | หน้าที่ |
| --- | --- |
| `get_today_sales` | ดูสรุปยอดขายประจำวันนี้ (ออเดอร์ รายได้ ต้นทุน กำไร) |
| `get_product_by_barcode` | ค้นหาสินค้าด้วยบาร์โค้ด 13 หลัก |
| `create_order` | สร้างคำสั่งซื้อใหม่ (`paymentType`, `items`, `notes`) |
| `greet` | ตัวอย่างจาก template |

## Prompts

- `summarize-sales` — สรุปยอดขายประจำวัน พร้อมวิเคราะห์และให้คำแนะนำ (ปิดการวิเคราะห์ได้ด้วย `includeRecommendation: false`)

## Resources

- `employee-manual` — คู่มือพนักงาน POS
- `sales-report-guide` — คู่มือสรุปยอดขายและเกณฑ์ประเมินผล

## การใช้งาน

ต้องใช้ Node.js 20 ขึ้นไป

```bash
npm install
npm run dev      # โหมดพัฒนา
npm run build    # build สำหรับ production
npm start        # รัน HTTP server จาก dist/
```

## ตั้งค่า

| ตัวแปร | ค่าเริ่มต้น | ความหมาย |
| --- | --- | --- |
| `BACKEND_URL` | `https://backend.codingthailand.com` | URL ของ backend |

การเรียก API ทุกครั้งมี timeout 10 วินาที (ตั้งใน `src/config.ts`)

## โครงสร้าง

```
src/
  config.ts       ค่าที่ใช้ร่วมกัน (BASE_URL, apiFetch)
  tools/          MCP tools
  prompts/        MCP prompts
  resources/      MCP resources
```
