import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateLinkDto } from './dto/create-link.dto';
import { QueryLinkDto } from './dto/query-link.dto';
import { UpdateLinkDto } from './dto/update-link.dto';
import { LinksService } from './links.service';

@ApiTags('Links (마이링크 관리)')
@Controller('api/links')
export class LinksController {
  constructor(private readonly linksService: LinksService) {}

  @Post()
  @ApiOperation({
    summary: '새 링크 등록',
    description: '새로운 링크 정보를 생성합니다.',
  })
  @ApiBody({ type: CreateLinkDto })
  @ApiResponse({ status: 201, description: '링크 생성 성공' })
  @ApiResponse({ status: 400, description: '유효성 검사 실패 또는 중복 슬러그' })
  create(@Body() createLinkDto: CreateLinkDto) {
    return this.linksService.create(createLinkDto);
  }

  @Get()
  @ApiOperation({
    summary: '링크 목록 조회',
    description: '등록된 링크 목록을 조건(카테고리, 검색어, 정렬 등)에 따라 조회합니다.',
  })
  @ApiResponse({ status: 200, description: '조회 성공' })
  findAll(@Query() query: QueryLinkDto) {
    return this.linksService.findAll(query);
  }

  @Get('stats/summary')
  @ApiOperation({
    summary: '링크 통계 요약',
    description: '전체 링크 수, 총 클릭 수, 카테고리별 통계 및 인기 링크 TOP 5를 반환합니다.',
  })
  @ApiResponse({ status: 200, description: '통계 요약 반환' })
  getStats() {
    return this.linksService.getStats();
  }

  @Get('meta/categories')
  @ApiOperation({
    summary: '카테고리 목록 및 카운트',
    description: '현재 등록된 카테고리들과 각 카테고리별 링크 수를 조회합니다.',
  })
  @ApiResponse({ status: 200, description: '카테고리 목록 반환' })
  getCategories() {
    return this.linksService.getCategories();
  }

  @Get(':id')
  @ApiOperation({
    summary: '링크 상세 조회',
    description: 'ID로 특정 링크 정보를 상세 조회합니다.',
  })
  @ApiParam({ name: 'id', description: '링크 UUID' })
  @ApiResponse({ status: 200, description: '조회 성공' })
  @ApiResponse({ status: 404, description: '링크를 찾을 수 없음' })
  findOne(@Param('id') id: string) {
    return this.linksService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: '링크 수정',
    description: '기존 링크 정보를 수정합니다.',
  })
  @ApiParam({ name: 'id', description: '링크 UUID' })
  @ApiBody({ type: UpdateLinkDto })
  @ApiResponse({ status: 200, description: '수정 성공' })
  @ApiResponse({ status: 404, description: '링크를 찾을 수 없음' })
  update(@Param('id') id: string, @Body() updateLinkDto: UpdateLinkDto) {
    return this.linksService.update(id, updateLinkDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: '링크 삭제',
    description: 'ID로 링크를 삭제합니다.',
  })
  @ApiParam({ name: 'id', description: '링크 UUID' })
  @ApiResponse({ status: 200, description: '삭제 성공' })
  @ApiResponse({ status: 404, description: '링크를 찾을 수 없음' })
  remove(@Param('id') id: string) {
    return this.linksService.remove(id);
  }

  @Post(':id/click')
  @ApiOperation({
    summary: '클릭 수 증가',
    description: '링크 클릭 시 클릭 수를 1 증가시키고 최신 상태를 반환합니다.',
  })
  @ApiParam({ name: 'id', description: '링크 UUID' })
  @ApiResponse({ status: 200, description: '클릭 카운트 증가 성공' })
  recordClick(@Param('id') id: string) {
    return this.linksService.recordClick(id);
  }
}
