import { Test, TestingModule } from '@nestjs/testing';
import { GeraiController } from './gerai.controller';
import { GeraiService } from './gerai.service';

describe('GeraiController', () => {
  let controller: GeraiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GeraiController],
      providers: [GeraiService],
    }).compile();

    controller = module.get<GeraiController>(GeraiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
