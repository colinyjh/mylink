import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateLinkDto } from './dto/create-link.dto';
import { QueryLinkDto, LinkSortBy } from './dto/query-link.dto';
import { UpdateLinkDto } from './dto/update-link.dto';
import { Link, LinkStatsSummary } from './entities/link.entity';

@Injectable()
export class LinksService {
  private links: Map<string, Link> = new Map();

  constructor() {
    this.seedDefaultLinks();
  }

  private seedDefaultLinks() {
    const seedData: Array<Omit<Link, 'id' | 'createdAt' | 'updatedAt'>> = [
      {
        title: 'GitHub 프로필',
        url: 'https://github.com',
        description: '개인 코드 저장소 및 오픈소스 기여',
        category: '개발',
        tags: ['github', 'git', 'opensource'],
        icon: '💻',
        slug: 'github',
        clickCount: 42,
        isPinned: true,
        isVisible: true,
        order: 1,
      },
      {
        title: '기술 블로그',
        url: 'https://velog.io',
        description: '개발 지식 및 문제 해결 과정 기록',
        category: '블로그',
        tags: ['blog', 'tech', 'study'],
        icon: '📝',
        slug: 'blog',
        clickCount: 78,
        isPinned: true,
        isVisible: true,
        order: 2,
      },
      {
        title: '포트폴리오 웹사이트',
        url: 'https://portfolio.example.com',
        description: '수행한 프로젝트 및 기술 스택 소개',
        category: '포트폴리오',
        tags: ['portfolio', 'resume', 'projects'],
        icon: '🚀',
        slug: 'portfolio',
        clickCount: 56,
        isPinned: true,
        isVisible: true,
        order: 3,
      },
      {
        title: '링크드인 (LinkedIn)',
        url: 'https://linkedin.com',
        description: '전문 커리어 및 네트워킹 프로필',
        category: 'SNS',
        tags: ['linkedin', 'career', 'network'],
        icon: '💼',
        slug: 'linkedin',
        clickCount: 19,
        isPinned: false,
        isVisible: true,
        order: 4,
      },
      {
        title: '노션 업무 & 스터디 대시보드',
        url: 'https://notion.so',
        description: '개인 목표 및 프로젝트 관리 워크스페이스',
        category: '업무',
        tags: ['notion', 'productivity', 'study'],
        icon: '📋',
        slug: 'notion',
        clickCount: 31,
        isPinned: false,
        isVisible: true,
        order: 5,
      },
    ];

    const now = new Date();
    seedData.forEach((item, index) => {
      const id = randomUUID();
      this.links.set(id, {
        id,
        ...item,
        createdAt: new Date(now.getTime() - (5 - index) * 3600000),
        updatedAt: now,
      });
    });
  }

  create(createLinkDto: CreateLinkDto): Link {
    if (createLinkDto.slug) {
      const existing = this.findBySlug(createLinkDto.slug);
      if (existing) {
        throw new BadRequestException(
          `이미 사용 중인 단축 슬러그(${createLinkDto.slug})입니다.`,
        );
      }
    }

    const id = randomUUID();
    const now = new Date();
    const newLink: Link = {
      id,
      title: createLinkDto.title,
      url: createLinkDto.url,
      description: createLinkDto.description || '',
      category: createLinkDto.category?.trim() || '기타',
      tags: createLinkDto.tags || [],
      icon: createLinkDto.icon || '🔗',
      slug: createLinkDto.slug?.trim().toLowerCase() || undefined,
      clickCount: 0,
      isPinned: createLinkDto.isPinned ?? false,
      isVisible: createLinkDto.isVisible ?? true,
      order: createLinkDto.order ?? this.links.size + 1,
      createdAt: now,
      updatedAt: now,
    };

    this.links.set(id, newLink);
    return newLink;
  }

  findAll(query?: QueryLinkDto): Link[] {
    let result = Array.from(this.links.values());

    if (query?.visibleOnly) {
      result = result.filter((link) => link.isVisible);
    }

    if (query?.category) {
      result = result.filter(
        (link) => link.category.toLowerCase() === query.category!.toLowerCase(),
      );
    }

    if (query?.tag) {
      result = result.filter((link) =>
        link.tags.some((t) => t.toLowerCase() === query.tag!.toLowerCase()),
      );
    }

    if (query?.search) {
      const keyword = query.search.toLowerCase();
      result = result.filter(
        (link) =>
          link.title.toLowerCase().includes(keyword) ||
          (link.description && link.description.toLowerCase().includes(keyword)) ||
          link.tags.some((t) => t.toLowerCase().includes(keyword)),
      );
    }

    const sortOrder = query?.sortOrder === 'desc' ? -1 : 1;
    const sortBy = query?.sortBy || LinkSortBy.ORDER;

    result.sort((a, b) => {
      // Pinned links always come first unless custom sort
      if (a.isPinned !== b.isPinned) {
        return a.isPinned ? -1 : 1;
      }

      switch (sortBy) {
        case LinkSortBy.CLICKS:
          return (a.clickCount - b.clickCount) * sortOrder;
        case LinkSortBy.CREATED_AT:
          return (a.createdAt.getTime() - b.createdAt.getTime()) * sortOrder;
        case LinkSortBy.TITLE:
          return a.title.localeCompare(b.title) * sortOrder;
        case LinkSortBy.ORDER:
        default:
          return (a.order - b.order) * sortOrder;
      }
    });

    return result;
  }

  findOne(id: string): Link {
    const link = this.links.get(id);
    if (!link) {
      throw new NotFoundException(`해당 ID(${id})의 링크를 찾을 수 없습니다.`);
    }
    return link;
  }

  findBySlug(slug: string): Link | undefined {
    const normalized = slug.trim().toLowerCase();
    for (const link of this.links.values()) {
      if (link.slug?.toLowerCase() === normalized) {
        return link;
      }
    }
    return undefined;
  }

  update(id: string, updateLinkDto: UpdateLinkDto): Link {
    const link = this.findOne(id);

    if (
      updateLinkDto.slug &&
      updateLinkDto.slug.toLowerCase() !== link.slug?.toLowerCase()
    ) {
      const existing = this.findBySlug(updateLinkDto.slug);
      if (existing && existing.id !== id) {
        throw new BadRequestException(
          `이미 사용 중인 단축 슬러그(${updateLinkDto.slug})입니다.`,
        );
      }
    }

    const updated: Link = {
      ...link,
      ...updateLinkDto,
      slug:
        updateLinkDto.slug !== undefined
          ? updateLinkDto.slug.trim().toLowerCase() || undefined
          : link.slug,
      updatedAt: new Date(),
    };

    this.links.set(id, updated);
    return updated;
  }

  remove(id: string): { success: boolean; id: string } {
    this.findOne(id);
    this.links.delete(id);
    return { success: true, id };
  }

  recordClick(id: string): { clickCount: number; link: Link } {
    const link = this.findOne(id);
    link.clickCount += 1;
    link.updatedAt = new Date();
    this.links.set(id, link);
    return { clickCount: link.clickCount, link };
  }

  getStats(): LinkStatsSummary {
    const all = Array.from(this.links.values());
    const totalLinks = all.length;
    const totalClicks = all.reduce((sum, link) => sum + link.clickCount, 0);

    const categoryCounts: Record<string, number> = {};
    for (const link of all) {
      categoryCounts[link.category] = (categoryCounts[link.category] || 0) + 1;
    }

    const topLinks = [...all]
      .sort((a, b) => b.clickCount - a.clickCount)
      .slice(0, 5);

    return {
      totalLinks,
      totalClicks,
      categoryCounts,
      topLinks,
    };
  }

  getCategories(): { category: string; count: number }[] {
    const all = Array.from(this.links.values());
    const map = new Map<string, number>();

    for (const link of all) {
      map.set(link.category, (map.get(link.category) || 0) + 1);
    }

    return Array.from(map.entries()).map(([category, count]) => ({
      category,
      count,
    }));
  }
}
