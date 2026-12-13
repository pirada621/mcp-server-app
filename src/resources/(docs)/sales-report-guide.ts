import { type ResourceMetadata } from "xmcp";

export const metadata: ResourceMetadata = {
  name: "sales-report-guide",
  title: "คู่มือสรุปยอดขายประจำวัน",
  description: "คู่มือการสรุปยอดขายประจำวันและวิเคราะห์ผลประกอบการสำหรับระบบ POS",
  mimeType: "text/markdown"
};

export default function handler() {
  return `
    # คู่มือสรุปยอดขายประจำวัน

    ## เกณฑ์ประเมินผลประกอบการ
    ถ้า อัตรากำไร มากกว่า 40% ให้ประเมินว่า "ดีมาก"
  `;
}