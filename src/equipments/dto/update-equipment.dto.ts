import type { EquipmentStatus, EquipmentType } from '../equipments.data.js';

// ข้อมูลสำหรับ PATCH ส่งมาเฉพาะเขตข้อมูลที่ต้องการแก้ จึงเป็น optional ทั้งหมด
export class UpdateEquipmentDto {
  name?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  pricePerDay?: number;
  year?: number;
}
