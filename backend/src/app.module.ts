import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GeraiModule } from './gerai/gerai.module';

@Module({
  imports: [GeraiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
