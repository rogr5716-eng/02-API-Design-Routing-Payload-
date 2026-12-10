import {
  Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { EQUIPMENT_STATUSES, EQUIPMENT_TYPES } from './equipments.data.js';
import { EquipmentsService } from './equipments.service.js';
import {
  parseEnumQuery, parseLimit, parsePage, parseSearchQuery,
  validateCreate, validateUpdate,
} from './equipments.validation.js';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  // GET /v1/equipments?type=&status=&page=&limit=
  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.equipmentsService.findAll(
      parseEnumQuery('type', type, EQUIPMENT_TYPES),
      parseEnumQuery('status', status, EQUIPMENT_STATUSES),
      parsePage(page),
      parseLimit(limit),
    );
  }

  // ต้องประกาศไว้ก่อน ':id' เสมอ ไม่เช่นนั้น 'search' จะถูกอ่านเป็นค่าของ id
  // GET /v1/equipments/search?q=
  @Get('search')
  search(@Query('q') q?: string) {
    return { data: this.equipmentsService.search(parseSearchQuery(q)) };
  }

  // GET /v1/equipments/3
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  // POST /v1/equipments  (NestJS คืน 201 ให้เองกับ POST)
  @Post()
  create(@Body() body: unknown) {
    return this.equipmentsService.create(validateCreate(body));
  }

  // PATCH /v1/equipments/3
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    // ตรวจ Body ก่อนค้นหารายการ ถ้า Body ผิดจะได้ 400 ไม่ว่ารหัสจะมีอยู่หรือไม่
    return this.equipmentsService.update(id, validateUpdate(body));
  }

  // DELETE /v1/equipments/3
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}
