import { Module } from '@nestjs/common';
import { GeraiService } from './gerai.service';
import { GeraiController } from './gerai.controller';

@Module({
  controllers: [GeraiController],
  providers: [GeraiService],
})
export class GeraiModule {}
