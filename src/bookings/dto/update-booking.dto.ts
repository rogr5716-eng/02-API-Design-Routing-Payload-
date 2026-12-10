import type { Room } from '../bookings.data.js';

// PATCH ส่งเฉพาะเขตข้อมูลที่ต้องการแก้ จึงเป็น optional ทั้งหมด
export class UpdateBookingDto {
  room?: Room;
  bookedBy?: string;
  date?: string;
  startHour?: number;
  hours?: number;
}
