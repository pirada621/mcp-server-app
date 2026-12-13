import { type ResourceMetadata } from "xmcp";

export const metadata: ResourceMetadata = {
  name: "employee-manual",
  title: "คู่มือพนักงาน POS",
  description: "คู่มือการใช้งานระบบ POS สำหรับพนักงานขาย",
  mimeType: "text/markdown"
};

export default function handler() {
  return `
    # คู่มือพนักงาน ระบบ POS

    ## เครื่องสแกนไม่ทำงาน ทำอย่างไร
    **แก้ไข**
    1. ตรวจสอบสาย USB ว่าแน่นหรือไม่
    2. ลองถอดแล้วเสียบใหม่
    3. รีสตาร์ทเครื่อง POS
  `;
}