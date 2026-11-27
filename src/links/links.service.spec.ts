import { Test, TestingModule } from '@nestjs/testing';
import { LinksService } from './links.service';

describe('LinksService', () => {
  let service: LinksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LinksService],
    }).compile();

    service = module.get<LinksService>(LinksService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should have initial default seed links', () => {
    const links = service.findAll();
    expect(links.length).toBeGreaterThan(0);
  });

  it('should create a new link', () => {
    const newLink = service.create({
      title: '테스트 링크',
      url: 'https://example.com',
      category: '테스트',
      slug: 'test-slug',
    });

    expect(newLink.id).toBeDefined();
    expect(newLink.title).toBe('테스트 링크');
    expect(newLink.clickCount).toBe(0);

    const found = service.findOne(newLink.id);
    expect(found.title).toBe('테스트 링크');
  });

  it('should increment click count on click', () => {
    const links = service.findAll();
    const target = links[0];
    const prevClicks = target.clickCount;

    const res = service.recordClick(target.id);
    expect(res.clickCount).toBe(prevClicks + 1);
  });
});
