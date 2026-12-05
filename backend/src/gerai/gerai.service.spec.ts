import { Test, TestingModule } from '@nestjs/testing';
import { GeraiService } from './gerai.service';

describe('GeraiService', () => {
  let service: GeraiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GeraiService],
    }).compile();

    service = module.get<GeraiService>(GeraiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
