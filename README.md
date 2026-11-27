# 마이링크 (MyLink) 🔗

> **Nest.js**와 **TypeScript**로 개발된 현대적이고 직관적인 링크 관리 & 단축 URL 바로가기 서비스입니다.

---

## 🌟 프로젝트 특징

- **Nest.js 10 & TypeScript** 기반의 모듈형 엔터프라이즈 아키텍처
- **RESTful API** 설계 및 **Swagger (OpenAPI 3.0)** 자동 문서화 (`/docs`)
- **실시간 반응형 웹 대시보드** 내장 (`/` 접속 시 브라우저에서 바로 사용 가능)
- **단축 URL 리다이렉트** (`/l/:slug` 접근 시 원본 주소로 이동 및 클릭 수 자동 집계)
- **카테고리 및 태그 기반 링크 분류 및 검색**
- **DTO 유효성 검사** (`class-validator`, `class-transformer` 적용)
- **단위 테스트 (Unit Test)** 포함 (`LinksService` 테스트 코드 제공)

---

## 📁 프로젝트 구조

```text
mylink/
├── src/
│   ├── links/                    # 마이링크 도메인 모듈
│   │   ├── dto/
│   │   │   ├── create-link.dto.ts  # 링크 생성 DTO (유효성 검사)
│   │   │   ├── update-link.dto.ts  # 링크 수정 DTO
│   │   │   └── query-link.dto.ts   # 검색 및 필터 DTO
│   │   ├── entities/
│   │   │   └── link.entity.ts      # 링크 인터페이스 & 통계 모델
│   │   ├── links.controller.ts   # 링크 REST 컨트롤러
│   │   ├── links.module.ts       # 링크 모듈 정의
│   │   ├── links.service.ts      # 비즈니스 로직 & 메모리 저장소
│   │   └── links.service.spec.ts # 단위 테스트
│   ├── app.controller.ts         # 루트 대시보드 & /l/:slug 리다이렉트
│   ├── app.module.ts             # 루트 모듈
│   ├── app.service.ts            # 시스템 헬스체크 서비스
│   └── main.ts                   # 부트스트랩, Swagger 설정, ValidationPipe
├── .env                          # 환경변수 파일
├── .env.example
├── .gitignore
├── nest-cli.json
├── package.json                  # 프로젝트 이름: "mylink"
├── tsconfig.json                 # TypeScript 컴파일러 설정
├── tsconfig.build.json
└── README.md
```

---

## 🚀 빠른 시작 가이드 (Getting Started)

### 1. 패키지 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run start:dev
```

서버가 구동되면 콘솔에 접속 가능한 URL이 표시됩니다:
- **웹 대시보드 UI**: [http://localhost:3000](http://localhost:3000)
- **Swagger API 문서**: [http://localhost:3000/docs](http://localhost:3000/docs)
- **헬스 체크**: [http://localhost:3000/health](http://localhost:3000/health)

### 3. 프로덕션 빌드 & 실행

```bash
npm run build
npm run start:prod
```

### 4. 단위 테스트 실행

```bash
npm run test
```

---

## 📡 API 엔드포인트 요약

| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `GET` | `/` | 내장 마이링크 반응형 웹 대시보드 |
| `GET` | `/docs` | Swagger 인터랙티브 API 명세서 |
| `GET` | `/health` | 서버 동작 상태 점검 |
| `GET` | `/l/:slug` | 단축 슬러그 URL 리다이렉트 및 클릭수 기록 |
| `GET` | `/api/links` | 링크 목록 조회 (필터, 정렬, 검색 지원) |
| `POST` | `/api/links` | 새 링크 등록 |
| `GET` | `/api/links/:id` | 링크 상세 정보 조회 |
| `PATCH` | `/api/links/:id` | 링크 정보 수정 |
| `DELETE`| `/api/links/:id` | 링크 삭제 |
| `POST` | `/api/links/:id/click` | 링크 클릭 수 1 증가 |
| `GET` | `/api/links/stats/summary`| 전체 링크 수, 클릭 수 및 인기 TOP5 통계 |
| `GET` | `/api/links/meta/categories`| 카테고리별 링크 수 조회 |

---

## 💡 기본 제공 예시 링크 (초기 시드 데이터)

앱 시작 시 바로 테스트해볼 수 있도록 아래 링크들이 기본 등록되어 있습니다:
- **GitHub 프로필** (`/l/github` 로 단축 이동 가능)
- **기술 블로그** (`/l/blog` 로 단축 이동 가능)
- **포트폴리오 웹사이트** (`/l/portfolio` 로 단축 이동 가능)
- **링크드인 (LinkedIn)** (`/l/linkedin` 로 단축 이동 가능)
- **노션 대시보드** (`/l/notion` 로 단축 이동 가능)
