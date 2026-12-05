import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateGeraiDto } from './dto/create-gerai.dto';
import { UpdateGeraiDto } from './dto/update-gerai.dto';
import { GeraiService } from './gerai.service';

@Controller('gerai')
export class GeraiController {
  constructor(private readonly geraiService: GeraiService) { }

  @Post()
  create(@Body() createGeraiDto: CreateGeraiDto) {
    return this.geraiService.create(createGeraiDto);
  }

  @Get()
  findAll() {
    return this.geraiService.findAll();
  }

  //optional
  @Get('filter')
  filterByWilayah(@Query('wilayah') wilayah: string) {
    return this.geraiService.filterByWilayah(wilayah);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.geraiService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateGeraiDto: UpdateGeraiDto,
  ) {
    return this.geraiService.update(id, updateGeraiDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.geraiService.remove(id);
  }
}