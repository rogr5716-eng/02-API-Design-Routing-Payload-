import type { MenuCategory } from '../menus.data.js';

// ต้องส่งครบทุกเขตข้อมูล ไม่มี id เพราะระบบกำหนดเอง
// เครื่องหมาย ! บอก TypeScript ว่าค่าจะมีแน่นอน โดย validateCreate เป็นผู้รับประกัน
export class CreateMenuDto {
  name!: string;
  shop!: string;
  category!: MenuCategory;
  price!: number;
  spicyLevel!: number;
}
