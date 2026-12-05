import { PartialType } from '@nestjs/mapped-types';
import { CreateGeraiDto } from './create-gerai.dto';

export class UpdateGeraiDto extends PartialType(CreateGeraiDto) {}
