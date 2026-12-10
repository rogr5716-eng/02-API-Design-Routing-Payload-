import { BadRequestException } from '@nestjs/common';
import {
  type FieldRules, isIntegerInRange, isTextLength,
  validateCreateBody, validateUpdateBody,
} from '../common/body-validation.js';
import type { CreateBookingDto } from './dto/create-booking.dto.js';
import type { UpdateBookingDto } from './dto/update-booking.dto.js';
import { ROOMS } from './bookings.data.js';

const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; // กุมภาพันธ์รับถึง 29

// ต้องตรงรูปแบบ YYYY-MM-DD และเป็นวันที่ที่เป็นไปได้ (เดือน 01-12, วันไม่เกินจำนวนวันของเดือน)
export function isValidDate(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return false;
  const month = Number(m[2]);
  const day = Number(m[3]);
  return month >= 1 && month <= 12 && day >= 1 && day <= DAYS_IN_MONTH[month - 1];
}

const bookingRules: FieldRules = {
  room: (v) => (ROOMS as readonly unknown[]).includes(v)
    ? null : `room ต้องเป็นหนึ่งใน ${ROOMS.join(', ')}`,
  bookedBy: (v) => isTextLength(v, 1, 80) ? null : 'bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ',
  date: (v) => isValidDate(v) ? null : 'date ต้องเป็นวันที่รูปแบบ YYYY-MM-DD',
  startHour: (v) => isIntegerInRange(v, 8, 18) ? null : 'startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18',
  hours: (v) => isIntegerInRange(v, 1, 4) ? null : 'hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4',
};

export const validateCreate = (body: unknown) =>
  validateCreateBody<CreateBookingDto>(body, bookingRules);
export const validateUpdate = (body: unknown) =>
  validateUpdateBody<UpdateBookingDto>(body, bookingRules);

// ตัวกรอง date ที่ส่งมาแล้วไม่ตรงรูปแบบ YYYY-MM-DD ต้องคืน 400
export function parseDateQuery(value: unknown): string | undefined {
  if (value === undefined) return undefined;
  if (!isValidDate(value)) {
    throw new BadRequestException('date ต้องเป็นวันที่รูปแบบ YYYY-MM-DD');
  }
  return value as string;
}
