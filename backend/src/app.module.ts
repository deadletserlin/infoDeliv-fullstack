import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GeraiModule } from './gerai/gerai.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [GeraiModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}