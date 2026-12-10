import type { Room } from '../bookings.data.js';

// ต้องส่งครบทุกเขตข้อมูล ไม่มี id เพราะระบบกำหนดเอง
export class CreateBookingDto {
  room!: Room;
  bookedBy!: string;
  date!: string;
  startHour!: number;
  hours!: number;
}
