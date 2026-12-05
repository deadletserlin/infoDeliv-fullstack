import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGeraiDto } from './dto/create-gerai.dto';
import { UpdateGeraiDto } from './dto/update-gerai.dto';
import { Gerai } from './entities/gerai.entity';

@Injectable()
export class GeraiService {
  private gerai: Gerai[] = [
    {
      id: 1,
      nama: 'Warung Sugema',
      wilayah: 'Bandung',
      ongkir: 0,
      tersedia: true,
      alamat: 'Jl. Sukapura No. 10',
    },
    {
      id: 2,
      nama: 'Lestari',
      wilayah: 'Bandung',
      ongkir: 1000,
      tersedia: true,
      alamat: 'Jl. Telekomunikasi No. 5',
    },
  ];

  create(createGeraiDto: CreateGeraiDto) {
    const geraiBaru: Gerai = {
      id: this.gerai.length + 1,
      ...createGeraiDto,
    };

    this.gerai.push(geraiBaru);
    return geraiBaru;
  }

  findAll() {
    return this.gerai;
  }

  findOne(id: number) {
    const gerai = this.gerai.find((item) => item.id === id);

    if (!gerai) {
      throw new NotFoundException(`Gerai dengan ID ${id} tidak ditemukan`);
    }

    return gerai;
  }

  update(id: number, updateGeraiDto: UpdateGeraiDto) {
    const gerai = this.findOne(id);

    Object.assign(gerai, updateGeraiDto);

    return gerai;
  }

  remove(id: number) {
    const index = this.gerai.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException(`Gerai dengan ID ${id} tidak ditemukan`);
    }

    const geraiDihapus = this.gerai[index];
    this.gerai.splice(index, 1);

    return geraiDihapus;
  }
}