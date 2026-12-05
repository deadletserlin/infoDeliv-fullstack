import { IsBoolean, IsNumber, IsString, MinLength } from 'class-validator';

export class CreateGeraiDto {
  @IsString()
  @MinLength(3)
  nama: string;

  @IsString()
  @MinLength(3)
  wilayah: string;

  @IsNumber()
  ongkir: number;

  @IsBoolean()
  tersedia: boolean;

  @IsString()
  @MinLength(5)
  alamat: string;
}