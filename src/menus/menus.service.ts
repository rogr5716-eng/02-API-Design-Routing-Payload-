import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateMenuDto } from './dto/create-menu.dto.js';
import type { UpdateMenuDto } from './dto/update-menu.dto.js';
import { menus } from './menus.data.js';
import type { Menu } from './menus.data.js';

@Injectable()
export class MenusService {
  private items: Menu[] = menus.map((m) => ({ ...m }));
  private nextId = Math.max(...menus.map((m) => m.id)) + 1;

  // กรองด้วย shop และ maxPrice พร้อมกันได้ ตัวที่ไม่ได้ส่งมาไม่นำมากรอง
  findAll(shop: string | undefined, maxPrice: number | undefined, page: number, limit: number) {
    const shopKey = shop?.toLowerCase();
    const filtered = this.items.filter(
      (m) =>
        (shopKey === undefined || m.shop.toLowerCase() === shopKey) &&
        (maxPrice === undefined || m.price <= maxPrice),
    );
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: { page, limit, total: filtered.length, totalPages: Math.ceil(filtered.length / limit) },
    };
  }

  // ค้นจากชื่ออาหารและชื่อร้าน ไม่แยกตัวพิมพ์ใหญ่เล็ก
  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((m) => `${m.name} ${m.shop}`.toLowerCase().includes(k));
  }

  findOne(id: number): Menu {
    const menu = this.items.find((m) => m.id === id);
    if (!menu) throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    return menu;
  }

  create(input: CreateMenuDto): Menu {
    const { name, shop, category, price, spicyLevel } = input;
    const menu: Menu = { id: this.nextId++, name, shop, category, price, spicyLevel };
    this.items.push(menu);
    return menu;
  }

  update(id: number, changes: UpdateMenuDto): Menu {
    const menu = this.findOne(id);
    Object.assign(menu, changes);
    return menu;
  }

  remove(id: number): void {
    const menu = this.findOne(id);
    this.items.splice(this.items.indexOf(menu), 1);
  }
}
