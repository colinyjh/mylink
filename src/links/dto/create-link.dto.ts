import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  MinLength,
} from 'class-validator';

export class CreateLinkDto {
  @ApiProperty({
    example: 'GitHub 프로필',
    description: '링크 제목',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  title: string;

  @ApiProperty({
    example: 'https://github.com/my-profile',
    description: '링크 대상 URL',
  })
  @IsUrl({}, { message: '올바른 URL 형식이어야 합니다. (http:// 또는 https:// 포함)' })
  url: string;

  @ApiPropertyOptional({
    example: '개인 오픈소스 프로젝트 및 코드 저장소',
    description: '링크 상세 설명',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({
    example: '개발',
    default: '기타',
    description: '링크 카테고리 (예: 개발, 블로그, SNS, 업무, 참고자료 등)',
  })
  @IsString()
  @IsOptional()
  category?: string;

  @ApiPropertyOptional({
    example: ['github', 'portfolio', 'opensource'],
    description: '태그 목록',
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @ApiPropertyOptional({
    example: 'code',
    description: '아이콘 명칭 또는 이모지',
  })
  @IsString()
  @IsOptional()
  icon?: string;

  @ApiPropertyOptional({
    example: 'gh',
    description: '단축 URL 슬러그 (/l/:slug 로 접근 가능)',
  })
  @IsString()
  @IsOptional()
  slug?: string;

  @ApiPropertyOptional({
    example: false,
    default: false,
    description: '상단 고정 여부',
  })
  @IsBoolean()
  @IsOptional()
  isPinned?: boolean;

  @ApiPropertyOptional({
    example: true,
    default: true,
    description: '공개 표시 여부',
  })
  @IsBoolean()
  @IsOptional()
  isVisible?: boolean;

  @ApiPropertyOptional({
    example: 0,
    default: 0,
    description: '표시 순서 (낮을수록 먼저 표시)',
  })
  @IsNumber()
  @IsOptional()
  order?: number;
}
