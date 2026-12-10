import {
  Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import {
  parseEnumQuery, parseLimit, parsePage, parseSearchQuery,
} from '../common/query-parsers.js';
import { ROOMS } from './bookings.data.js';
import { BookingsService } from './bookings.service.js';
import { parseDateQuery, validateCreate, validateUpdate } from './bookings.validation.js';

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  // GET /v1/bookings?room=&date=&page=&limit=
  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.bookingsService.findAll(
      parseEnumQuery('room', room, ROOMS),
      parseDateQuery(date),
      parsePage(page),
      parseLimit(limit),
    );
  }

  // ต้องอยู่ก่อน ':id' เสมอ
  @Get('search')
  search(@Query('q') q?: string) {
    return { data: this.bookingsService.search(parseSearchQuery(q)) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() body: unknown) {
    return this.bookingsService.create(validateCreate(body));
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return this.bookingsService.update(id, validateUpdate(body));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}
