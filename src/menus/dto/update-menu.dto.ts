import type { MenuCategory } from '../menus.data.js';

// PATCH ส่งเฉพาะเขตข้อมูลที่ต้องการแก้ จึงเป็น optional ทั้งหมด
export class UpdateMenuDto {
  name?: string;
  shop?: string;
  category?: MenuCategory;
  price?: number;
  spicyLevel?: number;
}
