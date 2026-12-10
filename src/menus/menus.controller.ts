import {
  Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import {
  parseLimit, parsePage, parseSearchQuery, parseTextQuery,
} from '../common/query-parsers.js';
import { MenusService } from './menus.service.js';
import { parseMaxPrice, validateCreate, validateUpdate } from './menus.validation.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  // GET /v1/menus?shop=&maxPrice=&page=&limit=
  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.menusService.findAll(
      parseTextQuery('shop', shop),
      parseMaxPrice(maxPrice),
      parsePage(page),
      parseLimit(limit),
    );
  }

  // ต้องอยู่ก่อน ':id' เสมอ
  @Get('search')
  search(@Query('q') q?: string) {
    return { data: this.menusService.search(parseSearchQuery(q)) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(@Body() body: unknown) {
    return this.menusService.create(validateCreate(body));
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return this.menusService.update(id, validateUpdate(body));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}
