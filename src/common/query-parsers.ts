import { BadRequestException } from '@nestjs/common';

export const MAX_LIMIT = 50;

// ค่าจาก Query String เป็นข้อความเสมอ และอาจเป็นอาเรย์ได้เมื่อส่งชื่อซ้ำ (?page=1&page=2)
// รับเฉพาะข้อความที่เป็นตัวเลขล้วน ไม่รับ '1e1', '0x10', ' ', '-3' หรือ '2.5'
export function toInteger(value: unknown): number {
  return typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : NaN;
}

export function parsePage(value: unknown = '1'): number {
  const page = toInteger(value);
  if (!Number.isSafeInteger(page) || page < 1) {
    throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
  }
  return page;
}

export function parseLimit(value: unknown = '10'): number {
  const limit = toInteger(value);
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
    throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
  }
  return limit;
}

// ตัวกรองที่เลือกจากรายการที่กำหนด ไม่ส่งมา (undefined) คือไม่กรอง ส่งมาแล้วไม่อยู่ในรายการคือ 400
export function parseEnumQuery<T extends string>(
  name: string, value: unknown, allowed: readonly T[],
): T | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !(allowed as readonly string[]).includes(value)) {
    throw new BadRequestException(`${name} ต้องเป็นหนึ่งใน ${allowed.join(', ')}`);
  }
  return value as T;
}

// ตัวกรองที่เป็นข้อความอิสระ ไม่ส่งมาคือไม่กรอง ส่งมาแล้วต้องไม่ว่าง
export function parseTextQuery(name: string, value: unknown): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || value.trim() === '') {
    throw new BadRequestException(`${name} ต้องเป็นข้อความที่ไม่ว่าง`);
  }
  return value.trim();
}

export function parseSearchQuery(value: unknown): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
  }
  return value.trim();
}
