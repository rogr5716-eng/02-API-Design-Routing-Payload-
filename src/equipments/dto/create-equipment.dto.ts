import type { EquipmentStatus, EquipmentType } from '../equipments.data.js';

// ข้อมูลที่ผู้เรียกใช้ต้องส่งมาเมื่อสร้างอุปกรณ์ใหม่ ต้องครบทุกเขตข้อมูล
// ไม่มี id เพราะระบบเป็นผู้กำหนดรหัสเอง
// เครื่องหมาย ! บอก TypeScript ว่าทุกเขตข้อมูลจะมีค่าแน่นอน
// โดยมี validateCreate ในไฟล์ equipments.validation.ts เป็นผู้รับประกัน
export class CreateEquipmentDto {
  name!: string;
  type!: EquipmentType;
  status!: EquipmentStatus;
  pricePerDay!: number;
  year!: number;
}
