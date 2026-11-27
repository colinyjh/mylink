import { ValidationPipe, Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('MyLinkBootstrap');
  const app = await NestFactory.create(AppModule);

  // CORS 활성화
  app.enableCors();

  // 글로벌 DTO 유효성 검사 파이프
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Swagger (OpenAPI) 설정
  const swaggerConfig = new DocumentBuilder()
    .setTitle('마이링크 (MyLink) API')
    .setDescription(
      'Nest.js 및 TypeScript 기반의 링크 모음, 카테고리 분류, 단축 링크 및 클릭 통계 API',
    )
    .setVersion('1.0.0')
    .addTag('Links (마이링크 관리)', '링크 등록, 조회, 수정, 삭제 및 클릭 수 집계')
    .addTag('System & Redirect (시스템 및 리다이렉트)', '헬스체크 및 단축 링크 리다이렉트')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document, {
    customSiteTitle: '마이링크 (MyLink) - Swagger API Docs',
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);

  logger.log(`=======================================================`);
  logger.log(`🚀 마이링크 (MyLink) 서버가 성공적으로 시작되었습니다!`);
  logger.log(`🔗 대시보드 웹페이지: http://localhost:${port}`);
  logger.log(`📖 Swagger API 문서:  http://localhost:${port}/docs`);
  logger.log(`⚡ 단축 링크 포맷:    http://localhost:${port}/l/:slug`);
  logger.log(`=======================================================`);
}

bootstrap();
