import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import type { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { equipments } from './equipments.data.js';
import type { Equipment, EquipmentStatus, EquipmentType } from './equipments.data.js';

@Injectable()
export class EquipmentsService {
  // คัดลอกอ็อบเจกต์ทีละรายการ เพื่อให้การแก้ไขไม่ไปเปลี่ยนข้อมูลตั้งต้นในไฟล์ data
  private items: Equipment[] = equipments.map((e) => ({ ...e }));
  private nextId = Math.max(...equipments.map((e) => e.id)) + 1;

  // กรองด้วย type และ status พร้อมกันได้ ตัวที่ไม่ได้ส่งมา (undefined) ไม่นำมากรอง
  findAll(
    type: EquipmentType | undefined,
    status: EquipmentStatus | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter(
      (e) => (!type || e.type === type) && (!status || e.status === status),
    );

    const start = (page - 1) * limit;

    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  // ค้นจากชื่ออุปกรณ์ โดยแปลงทั้งสองฝั่งเป็นตัวพิมพ์เล็กก่อนเทียบ
  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((e) => e.name.toLowerCase().includes(k));
  }

  findOne(id: number): Equipment {
    const equipment = this.items.find((e) => e.id === id);
    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return equipment;
  }

  create(input: CreateEquipmentDto): Equipment {
    // ดึงเฉพาะห้าเขตข้อมูลออกมาทีละตัว แล้วกำหนด id เอง
    // ไม่ใช้ ...input เพื่อไม่ให้ id หรือเขตข้อมูลแปลกปลอมหลุดเข้ามาได้
    const { name, type, status, pricePerDay, year } = input;
    const equipment: Equipment = {
      id: this.nextId++, name, type, status, pricePerDay, year,
    };
    this.items.push(equipment);
    return equipment;
  }

  update(id: number, changes: UpdateEquipmentDto): Equipment {
    const equipment = this.findOne(id);
    Object.assign(equipment, changes);
    return equipment;
  }

  remove(id: number): void {
    const equipment = this.findOne(id);
    this.items.splice(this.items.indexOf(equipment), 1);
  }
}
