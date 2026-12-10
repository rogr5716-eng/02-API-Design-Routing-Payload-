import { BadRequestException } from '@nestjs/common';

// กติกาของแต่ละเขตข้อมูล: คืนข้อความผิดพลาด หรือ null เมื่อค่าถูกต้อง
export type FieldRules = Record<string, (value: unknown) => string | null>;

export function isIntegerInRange(value: unknown, min: number, max: number): boolean {
  return typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max;
}

export function isTextLength(value: unknown, min: number, max: number): boolean {
  return typeof value === 'string' && value.trim().length >= min && value.trim().length <= max;
}

function readBody(body: unknown): Record<string, unknown> {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new BadRequestException('Body ต้องเป็นอ็อบเจกต์ JSON');
  }
  return body as Record<string, unknown>;
}

// คัดลอกเฉพาะเขตข้อมูลที่อยู่ในกติกา เขตข้อมูลอื่น (รวมถึง id) ถูกทิ้ง
// ข้อความถูกตัดช่องว่างหัวท้ายก่อนบันทึก
function normalize(value: unknown): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

// POST: ต้องมีครบทุกเขตข้อมูลและทุกค่าต้องถูกต้อง
export function validateCreateBody<T>(body: unknown, rules: FieldRules): T {
  const input = readBody(body);
  const errors: string[] = [];
  const result: Record<string, unknown> = {};

  for (const [field, rule] of Object.entries(rules)) {
    if (input[field] === undefined) {
      errors.push(`ต้องระบุ ${field}`);
      continue;
    }
    const error = rule(input[field]);
    if (error) errors.push(error);
    else result[field] = normalize(input[field]);
  }
  if (errors.length > 0) throw new BadRequestException(errors.join('; '));
  return result as T;
}

// PATCH: ส่งมาเฉพาะที่ต้องการแก้ อย่างน้อยหนึ่งเขตข้อมูล และที่ส่งมาต้องถูกต้อง
export function validateUpdateBody<T>(body: unknown, rules: FieldRules): T {
  const input = readBody(body);
  const errors: string[] = [];
  const result: Record<string, unknown> = {};

  for (const [field, rule] of Object.entries(rules)) {
    if (input[field] === undefined) continue;
    const error = rule(input[field]);
    if (error) errors.push(error);
    else result[field] = normalize(input[field]);
  }
  if (errors.length > 0) throw new BadRequestException(errors.join('; '));
  if (Object.keys(result).length === 0) {
    throw new BadRequestException(
      `ต้องส่งอย่างน้อยหนึ่งเขตข้อมูลที่แก้ไขได้ คือ ${Object.keys(rules).join(', ')}`,
    );
  }
  return result as T;
}
