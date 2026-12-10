export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;
export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับไข่ดาว', shop: 'ร้านป้าสมศรี', category: 'rice', price: 50, spicyLevel: 3 },
  { id: 2, name: 'ข้าวมันไก่', shop: 'ครัวคุณยาย', category: 'rice', price: 45, spicyLevel: 0 },
  { id: 3, name: 'ข้าวผัดปู', shop: 'ครัวคุณยาย', category: 'rice', price: 70, spicyLevel: 1 },
  { id: 4, name: 'ก๋วยเตี๋ยวเรือหมู', shop: 'ก๋วยเตี๋ยวเรือ', category: 'noodle', price: 40, spicyLevel: 2 },
  { id: 5, name: 'ผัดซีอิ๊วเส้นใหญ่', shop: 'ร้านป้าสมศรี', category: 'noodle', price: 55, spicyLevel: 0 },
  { id: 6, name: 'ต้มยำเส้นเล็ก', shop: 'ก๋วยเตี๋ยวเรือ', category: 'noodle', price: 60, spicyLevel: 4 },
  { id: 7, name: 'ชาเย็น', shop: 'ร้านน้ำชาชื่นใจ', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 8, name: 'กาแฟโบราณ', shop: 'ร้านน้ำชาชื่นใจ', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 9, name: 'บัวลอยไข่หวาน', shop: 'ครัวคุณยาย', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 10, name: 'ข้าวเหนียวมะม่วง', shop: 'ร้านป้าสมศรี', category: 'dessert', price: 80, spicyLevel: 0 },
];
