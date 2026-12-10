// ชนิดที่อนุญาตของ type และ status กำหนดไว้ที่เดียว
// ทั้งตัวตรวจค่าและ TypeScript ใช้ชุดเดียวกัน จึงไม่มีโอกาสกำหนดไม่ตรงกัน
export const EQUIPMENT_TYPES = ['camera', 'laptop', 'sensor', 'projector'] as const;
export const EQUIPMENT_STATUSES = ['available', 'borrowed', 'repair'] as const;

export type EquipmentType = (typeof EQUIPMENT_TYPES)[number];
export type EquipmentStatus = (typeof EQUIPMENT_STATUSES)[number];

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'กล้องดิจิทัล Canon EOS 90D', type: 'camera',
    status: 'available', pricePerDay: 450, year: 2564 },
  { id: 2, name: 'กล้องมิเรอร์เลส Sony Alpha A7 III', type: 'camera',
    status: 'borrowed', pricePerDay: 600, year: 2565 },
  { id: 3, name: 'โน้ตบุ๊ก Dell Latitude 5420', type: 'laptop',
    status: 'available', pricePerDay: 300, year: 2564 },
  { id: 4, name: 'โน้ตบุ๊ก Lenovo ThinkPad T14', type: 'laptop',
    status: 'borrowed', pricePerDay: 350, year: 2566 },
  { id: 5, name: 'โน้ตบุ๊ก ASUS ROG สำหรับงานกราฟิก', type: 'laptop',
    status: 'repair', pricePerDay: 500, year: 2562 },
  { id: 6, name: 'ชุดเซนเซอร์วัดอุณหภูมิ DHT22', type: 'sensor',
    status: 'available', pricePerDay: 50, year: 2565 },
  { id: 7, name: 'ชุดเซนเซอร์ตรวจจับการเคลื่อนไหว PIR', type: 'sensor',
    status: 'available', pricePerDay: 40, year: 2566 },
  { id: 8, name: 'Raspberry Pi Sensor Kit', type: 'sensor',
    status: 'repair', pricePerDay: 120, year: 2567 },
  { id: 9, name: 'โปรเจกเตอร์ Epson EB-X06', type: 'projector',
    status: 'available', pricePerDay: 250, year: 2563 },
  { id: 10, name: 'โปรเจกเตอร์ BenQ MW535', type: 'projector',
    status: 'borrowed', pricePerDay: 280, year: 2566 },
];
