    import { BadRequestException } from '@nestjs/common';
import type { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import type { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import {
  EQUIPMENT_STATUSES,
  EQUIPMENT_TYPES,
} from './equipments.data.js';
import type { EquipmentStatus, EquipmentType } from './equipments.data.js';

export const MAX_LIMIT = 50;

// ---------------------------------------------------------------------
// ส่วนที่ 1 ตัวช่วยตรวจค่าจาก Query String
// ค่าที่อ่านได้จาก Query String เป็นข้อความเสมอ และอาจเป็นอาเรย์ได้
// เมื่อผู้เรียกใช้ส่งชื่อเดียวกันซ้ำ เช่น ?page=1&page=2 จึงต้องตรวจชนิดก่อนใช้
// ---------------------------------------------------------------------

function toInteger(value: unknown): number {
  // รับเฉพาะข้อความที่เป็นตัวเลขล้วน ไม่รับ '1e1', '0x10', ' ', '-3' หรือ '2.5'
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

// ตัวกรองที่เลือกได้จากรายการที่กำหนด ไม่ส่งมา (undefined) คือไม่กรอง
// แต่ถ้าส่งมาแล้วไม่อยู่ในรายการ (รวมถึงส่งค่าว่าง) ต้องคืน 400
export function parseEnumQuery<T extends string>(
  name: string,
  value: unknown,
  allowed: readonly T[],
): T | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !(allowed as readonly string[]).includes(value)) {
    throw new BadRequestException(`${name} ต้องเป็นหนึ่งใน ${allowed.join(', ')}`);
  }
  return value as T;
}

export function parseSearchQuery(value: unknown): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
  }
  return value.trim();
}

// ---------------------------------------------------------------------
// ส่วนที่ 2 ตัวตรวจ Body ของ POST และ PATCH
// Class ใน DTO เป็นเพียงชนิดข้อมูลของ TypeScript ซึ่งหายไปตอนสั่งทำงานจริง
// จึงไม่ช่วยตรวจค่าที่ส่งมา ต้องตรวจเองที่นี่
// ---------------------------------------------------------------------

function isIntegerInRange(value: unknown, min: number, max: number): boolean {
  return typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max;
}

// กติกาของแต่ละเขตข้อมูล คืนข้อความผิดพลาด หรือ null เมื่อค่าถูกต้อง
const fieldRules = {
  name: (v: unknown) =>
    typeof v === 'string' && v.trim().length >= 1 && v.trim().length <= 120
      ? null
      : 'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ',
  type: (v: unknown) =>
    (EQUIPMENT_TYPES as readonly unknown[]).includes(v)
      ? null
      : `type ต้องเป็นหนึ่งใน ${EQUIPMENT_TYPES.join(', ')}`,
  status: (v: unknown) =>
    (EQUIPMENT_STATUSES as readonly unknown[]).includes(v)
      ? null
      : `status ต้องเป็นหนึ่งใน ${EQUIPMENT_STATUSES.join(', ')}`,
  pricePerDay: (v: unknown) =>
    isIntegerInRange(v, 0, 5000) ? null : 'pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000',
  year: (v: unknown) =>
    isIntegerInRange(v, 2550, 2569) ? null : 'year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569',
};

type FieldName = keyof typeof fieldRules;
const FIELD_NAMES = Object.keys(fieldRules) as FieldName[];

function readBody(body: unknown): Record<string, unknown> {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new BadRequestException('Body ต้องเป็นอ็อบเจกต์ JSON');
  }
  return body as Record<string, unknown>;
}

// POST: ต้องมีครบทั้งห้าเขตข้อมูล และทุกค่าต้องถูกต้อง
// เขตข้อมูลอื่นที่ส่งมาเกิน เช่น id จะถูกทิ้ง ไม่ถูกนำไปบันทึก
export function validateCreate(body: unknown): CreateEquipmentDto {
  const input = readBody(body);
  const errors: string[] = [];

  for (const field of FIELD_NAMES) {
    if (input[field] === undefined) {
      errors.push(`ต้องระบุ ${field}`);
      continue;
    }
    const error = fieldRules[field](input[field]);
    if (error) errors.push(error);
  }

  if (errors.length > 0) {
    throw new BadRequestException(errors.join('; '));
  }

  return {
    name: (input.name as string).trim(),
    type: input.type as EquipmentType,
    status: input.status as EquipmentStatus,
    pricePerDay: input.pricePerDay as number,
    year: input.year as number,
  };
}

// PATCH: ส่งมาเฉพาะเขตข้อมูลที่ต้องการแก้ อย่างน้อยหนึ่งเขตข้อมูล
// เขตข้อมูลที่ส่งมาต้องถูกต้อง ส่วนเขตข้อมูลที่ไม่รู้จัก (รวมถึง id) จะถูกทิ้ง
export function validateUpdate(body: unknown): UpdateEquipmentDto {
  const input = readBody(body);
  const errors: string[] = [];
  const changes: Record<string, unknown> = {};

  for (const field of FIELD_NAMES) {
    const value = input[field];
    if (value === undefined) continue;

    const error = fieldRules[field](value);
    if (error) {
      errors.push(error);
    } else {
      changes[field] = field === 'name' ? (value as string).trim() : value;
    }
  }

  if (errors.length > 0) {
    throw new BadRequestException(errors.join('; '));
  }
  if (Object.keys(changes).length === 0) {
    throw new BadRequestException(
      `ต้องส่งอย่างน้อยหนึ่งเขตข้อมูลที่แก้ไขได้ คือ ${FIELD_NAMES.join(', ')}`,
    );
  }

  return changes as UpdateEquipmentDto;
}
