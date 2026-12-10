import { BadRequestException } from '@nestjs/common';
import {
  type FieldRules, isIntegerInRange, isTextLength,
  validateCreateBody, validateUpdateBody,
} from '../common/body-validation.js';
import { toInteger } from '../common/query-parsers.js';
import type { CreateMenuDto } from './dto/create-menu.dto.js';
import type { UpdateMenuDto } from './dto/update-menu.dto.js';
import { MENU_CATEGORIES } from './menus.data.js';

const menuRules: FieldRules = {
  name: (v) => isTextLength(v, 1, 120) ? null : 'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ',
  shop: (v) => isTextLength(v, 1, 60) ? null : 'shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ',
  category: (v) => (MENU_CATEGORIES as readonly unknown[]).includes(v)
    ? null : `category ต้องเป็นหนึ่งใน ${MENU_CATEGORIES.join(', ')}`,
  price: (v) => isIntegerInRange(v, 10, 500) ? null : 'price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500',
  spicyLevel: (v) => isIntegerInRange(v, 0, 5) ? null : 'spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5',
};

export const validateCreate = (body: unknown) => validateCreateBody<CreateMenuDto>(body, menuRules);
export const validateUpdate = (body: unknown) => validateUpdateBody<UpdateMenuDto>(body, menuRules);

// maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป ไม่ส่งมาคือไม่กรอง
export function parseMaxPrice(value: unknown): number | undefined {
  if (value === undefined) return undefined;
  const n = toInteger(value);
  if (!Number.isSafeInteger(n)) {
    throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
  }
  return n;
}
