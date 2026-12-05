
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGeraiDto } from './dto/create-gerai.dto';
import { UpdateGeraiDto } from './dto/update-gerai.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class GeraiService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createGeraiDto: CreateGeraiDto) {
    return this.prisma.gerai.create({
      data: createGeraiDto,
    });
  }

  async findAll() {
    return this.prisma.gerai.findMany();
  }

  async findOne(id: number) {
    const gerai = await this.prisma.gerai.findUnique({
      where: { id },
    });

    if (!gerai) {
      throw new NotFoundException(
        `Gerai dengan ID ${id} tidak ditemukan`,
      );
    }

    return gerai;
  }

  async update(id: number, updateGeraiDto: UpdateGeraiDto) {
    await this.findOne(id);

    return this.prisma.gerai.update({
      where: { id },
      data: updateGeraiDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.gerai.delete({
      where: { id },
    });
  }

  //optional
  async filterByWilayah(wilayah: string) {
    return this.prisma.gerai.findMany({
      where: {
        wilayah: {
          contains: wilayah,
          mode: 'insensitive',
        },
      },
    });
  }
}
