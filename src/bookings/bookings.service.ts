import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateBookingDto } from './dto/create-booking.dto.js';
import type { UpdateBookingDto } from './dto/update-booking.dto.js';
import { bookings } from './bookings.data.js';
import type { Booking, Room } from './bookings.data.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = bookings.map((b) => ({ ...b }));
  private nextId = Math.max(...bookings.map((b) => b.id)) + 1;

  // กรองด้วย room และ date พร้อมกันได้ ตัวที่ไม่ได้ส่งมาไม่นำมากรอง
  findAll(room: Room | undefined, date: string | undefined, page: number, limit: number) {
    const filtered = this.items.filter(
      (b) => (!room || b.room === room) && (!date || b.date === date),
    );
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: { page, limit, total: filtered.length, totalPages: Math.ceil(filtered.length / limit) },
    };
  }

  // ค้นจากชื่อผู้จอง ไม่แยกตัวพิมพ์ใหญ่เล็ก
  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((b) => b.bookedBy.toLowerCase().includes(k));
  }

  findOne(id: number): Booking {
    const booking = this.items.find((b) => b.id === id);
    if (!booking) throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    return booking;
  }

  create(input: CreateBookingDto): Booking {
    const { room, bookedBy, date, startHour, hours } = input;
    const booking: Booking = { id: this.nextId++, room, bookedBy, date, startHour, hours };
    this.items.push(booking);
    return booking;
  }

  update(id: number, changes: UpdateBookingDto): Booking {
    const booking = this.findOne(id);
    Object.assign(booking, changes);
    return booking;
  }

  remove(id: number): void {
    const booking = this.findOne(id);
    this.items.splice(this.items.indexOf(booking), 1);
  }
}
