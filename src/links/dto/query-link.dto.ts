import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';

export enum LinkSortBy {
  ORDER = 'order',
  CREATED_AT = 'createdAt',
  CLICKS = 'clicks',
  TITLE = 'title',
}

export class QueryLinkDto {
  @ApiPropertyOptional({
    description: '카테고리 필터',
    example: '개발',
  })
  @IsString()
  @IsOptional()
  category?: string;

  @ApiPropertyOptional({
    description: '태그 필터',
    example: 'github',
  })
  @IsString()
  @IsOptional()
  tag?: string;

  @ApiPropertyOptional({
    description: '제목/설명 검색 키워드',
    example: '블로그',
  })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({
    description: '공개된 링크만 조회할지 여부',
    example: true,
  })
  @Type(() => Boolean)
  @IsBoolean()
  @IsOptional()
  visibleOnly?: boolean;

  @ApiPropertyOptional({
    description: '정렬 기준',
    enum: LinkSortBy,
    default: LinkSortBy.ORDER,
  })
  @IsEnum(LinkSortBy)
  @IsOptional()
  sortBy?: LinkSortBy = LinkSortBy.ORDER;

  @ApiPropertyOptional({
    description: '정렬 방향 (asc / desc)',
    default: 'asc',
    enum: ['asc', 'desc'],
  })
  @IsOptional()
  sortOrder?: 'asc' | 'desc' = 'asc';
}
