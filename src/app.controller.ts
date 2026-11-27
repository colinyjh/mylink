import {
  Controller,
  Get,
  Header,
  NotFoundException,
  Param,
  Res,
} from '@nestjs/common';
import { ApiExcludeEndpoint, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { AppService } from './app.service';
import { LinksService } from './links/links.service';

@ApiTags('System & Redirect (시스템 및 리다이렉트)')
@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly linksService: LinksService,
  ) {}

  @Get('health')
  @ApiOperation({ summary: '서버 헬스체크', description: '서비스 동작 상태를 확인합니다.' })
  getHealth() {
    return this.appService.getHealth();
  }

  @Get('l/:slug')
  @ApiOperation({
    summary: '단축 링크 리다이렉트',
    description: '등록된 슬러그 기반으로 원본 링크로 이동하며 클릭 수를 기록합니다.',
  })
  @ApiParam({ name: 'slug', description: '단축 링크 식별 슬러그 (예: github, blog 등)' })
  redirectSlug(@Param('slug') slug: string, @Res() res: Response) {
    const link = this.linksService.findBySlug(slug);
    if (!link) {
      throw new NotFoundException(`해당 단축 링크(/l/${slug})를 찾을 수 없습니다.`);
    }
    this.linksService.recordClick(link.id);
    return res.redirect(link.url);
  }

  @Get('profile')
  @ApiExcludeEndpoint()
  @Header('Content-Type', 'text/html; charset=utf-8')
  getProfilePage(): string {
    return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>윤정환 - 프로필</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Pretendard:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #f8fafc;
      font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
      padding: 24px;
    }
    .profile-card {
      width: 100%;
      max-width: 420px;
      background-color: #ffffff;
      border-radius: 24px;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.03);
      border: 1px solid #e2e8f0;
      padding: 40px 28px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .avatar {
      width: 96px;
      height: 96px;
      border-radius: 50%;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-size: 38px;
      box-shadow: 0 8px 16px -4px rgba(99, 102, 241, 0.35);
      margin-bottom: 20px;
    }
    .badge {
      display: inline-block;
      background-color: #eef2ff;
      color: #4f46e5;
      font-size: 12px;
      font-weight: 600;
      padding: 4px 12px;
      border-radius: 9999px;
      margin-bottom: 12px;
      letter-spacing: 0.02em;
    }
    .name {
      font-size: 26px;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 10px;
    }
    .bio {
      font-size: 15px;
      line-height: 1.6;
      color: #475569;
      margin-bottom: 28px;
      word-break: keep-all;
    }
    .btn-group {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 16px;
      border-radius: 12px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.2s ease;
    }
    .btn-dark {
      background-color: #0f172a;
      color: #ffffff;
    }
    .btn-light {
      background-color: #f1f5f9;
      color: #334155;
    }
  </style>
</head>
<body>
  <main class="profile-card">
    <div class="avatar">👨‍💻</div>
    <span class="badge">대학생 개발자</span>
    <h1 class="name">윤정환</h1>
    <p class="bio">배움을 즐기며 꾸준히 성장하는 대학생 개발자입니다.<br>사용자에게 가치 있는 경험을 전하는 서비스를 만들어가고 있습니다.</p>
    <div class="btn-group">
      <a href="/" class="btn btn-dark">🔗 마이링크 대시보드로 이동</a>
      <a href="mailto:contact@example.com" class="btn btn-light">✉️ 이메일 보내기</a>
    </div>
  </main>
</body>
</html>`;
  }

  @Get()
  @ApiExcludeEndpoint()
  @Header('Content-Type', 'text/html; charset=utf-8')
  getIndexPage(): string {
    return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>마이링크 (MyLink) - 링크 관리 & 바로가기</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Pretendard:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: #4f46e5;
      --primary-hover: #4338ca;
      --primary-light: #eef2ff;
      --surface: #ffffff;
      --bg: #f8fafc;
      --text: #0f172a;
      --text-muted: #64748b;
      --border: #e2e8f0;
      --radius: 14px;
      --shadow-sm: 0 1px 3px rgba(0,0,0,0.05);
      --shadow-md: 0 4px 12px rgba(0,0,0,0.06);
      --shadow-lg: 0 10px 25px -5px rgba(0,0,0,0.08);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
      min-height: 100vh;
      padding-bottom: 60px;
    }
    .header {
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: 0;
      z-index: 40;
    }
    .nav-container {
      max-width: 1080px;
      margin: 0 auto;
      padding: 14px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: inherit;
    }
    .brand-logo {
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, #4f46e5, #7c3aed);
      color: white;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      box-shadow: 0 4px 10px rgba(79, 70, 229, 0.3);
    }
    .brand-title {
      font-weight: 800;
      font-size: 20px;
      letter-spacing: -0.5px;
    }
    .brand-tag {
      font-size: 11px;
      font-weight: 700;
      background: var(--primary-light);
      color: var(--primary);
      padding: 3px 8px;
      border-radius: 20px;
      margin-left: 6px;
    }
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 9px 16px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.15s ease;
      border: none;
    }
    .btn-primary {
      background: var(--primary);
      color: white;
    }
    .btn-primary:hover {
      background: var(--primary-hover);
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.35);
    }
    .btn-secondary {
      background: white;
      color: var(--text);
      border: 1px solid var(--border);
    }
    .btn-secondary:hover {
      background: #f1f5f9;
    }
    .main-wrap {
      max-width: 1080px;
      margin: 32px auto 0;
      padding: 0 20px;
    }
    .hero {
      text-align: center;
      padding: 24px 0 32px;
    }
    .hero h1 {
      font-size: 32px;
      font-weight: 800;
      letter-spacing: -0.8px;
      margin-bottom: 8px;
    }
    .hero p {
      color: var(--text-muted);
      font-size: 16px;
    }
    .stats-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px;
      margin-bottom: 32px;
    }
    .stat-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 18px 20px;
      box-shadow: var(--shadow-sm);
    }
    .stat-label {
      font-size: 13px;
      color: var(--text-muted);
      font-weight: 600;
      margin-bottom: 4px;
    }
    .stat-value {
      font-size: 26px;
      font-weight: 800;
      color: var(--primary);
    }
    .controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 24px;
    }
    .categories-bar {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .pill {
      padding: 6px 14px;
      border-radius: 20px;
      background: white;
      border: 1px solid var(--border);
      font-size: 13px;
      font-weight: 600;
      color: var(--text-muted);
      cursor: pointer;
      transition: all 0.15s;
    }
    .pill.active {
      background: var(--primary);
      color: white;
      border-color: var(--primary);
    }
    .search-box {
      position: relative;
      min-width: 260px;
    }
    .search-box input {
      width: 100%;
      padding: 9px 14px 9px 36px;
      border-radius: 10px;
      border: 1px solid var(--border);
      font-size: 14px;
      outline: none;
      background: white;
    }
    .search-box input:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.12);
    }
    .search-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      font-size: 14px;
    }
    .link-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 20px;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 20px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.2s, box-shadow 0.2s;
      position: relative;
      box-shadow: var(--shadow-sm);
    }
    .card:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-md);
      border-color: #cbd5e1;
    }
    .card-top {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      margin-bottom: 12px;
    }
    .card-icon {
      width: 44px;
      height: 44px;
      background: var(--primary-light);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      flex-shrink: 0;
    }
    .card-info {
      flex: 1;
      overflow: hidden;
    }
    .card-header-row {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 2px;
    }
    .card-title {
      font-size: 16px;
      font-weight: 700;
      color: var(--text);
      text-decoration: none;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .pin-badge {
      font-size: 12px;
      color: #eab308;
    }
    .card-category {
      display: inline-block;
      font-size: 11px;
      font-weight: 600;
      background: #f1f5f9;
      color: var(--text-muted);
      padding: 2px 8px;
      border-radius: 4px;
      margin-bottom: 6px;
    }
    .card-desc {
      font-size: 13px;
      color: var(--text-muted);
      margin-bottom: 14px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      min-height: 38px;
    }
    .card-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      margin-bottom: 16px;
    }
    .tag {
      font-size: 11px;
      background: #f8fafc;
      border: 1px solid var(--border);
      color: var(--text-muted);
      padding: 2px 7px;
      border-radius: 6px;
    }
    .card-footer {
      border-top: 1px solid #f1f5f9;
      padding-top: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .click-badge {
      font-size: 12px;
      color: var(--text-muted);
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .card-actions {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .btn-sm {
      padding: 6px 10px;
      font-size: 12px;
      border-radius: 8px;
    }
    /* Modal styles */
    .modal-backdrop {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0,0,0,0.45);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease;
    }
    .modal-backdrop.open {
      opacity: 1;
      pointer-events: auto;
    }
    .modal-content {
      background: white;
      width: 100%;
      max-width: 480px;
      border-radius: var(--radius);
      padding: 24px;
      box-shadow: var(--shadow-lg);
    }
    .modal-title {
      font-size: 18px;
      font-weight: 700;
      margin-bottom: 16px;
    }
    .form-group {
      margin-bottom: 14px;
    }
    .form-group label {
      display: block;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 6px;
      color: #334155;
    }
    .form-group input, .form-group textarea, .form-group select {
      width: 100%;
      padding: 9px 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      font-size: 14px;
      font-family: inherit;
      outline: none;
    }
    .form-group input:focus, .form-group textarea:focus {
      border-color: var(--primary);
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 20px;
    }
  </style>
</head>
<body>
  <header class="header">
    <div class="nav-container">
      <a href="/" class="brand">
        <div class="brand-logo">🔗</div>
        <div>
          <span class="brand-title">마이링크</span>
          <span class="brand-tag">NestJS &amp; TypeScript</span>
        </div>
      </a>
      <div class="nav-actions">
        <a href="/docs" target="_blank" class="btn btn-secondary">📖 API 문서 (Swagger)</a>
        <button class="btn btn-primary" onclick="openAddModal()">+ 새 링크 추가</button>
      </div>
    </div>
  </header>

  <main class="main-wrap">
    <section class="hero" style="display: flex; flex-direction: column; align-items: center; text-align: center; margin-bottom: 28px;">
      <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #6366f1, #8b5cf6); display: flex; align-items: center; justify-content: center; font-size: 32px; box-shadow: 0 8px 16px -4px rgba(99, 102, 241, 0.35); margin-bottom: 14px;">👨‍💻</div>
      <span style="background: #eef2ff; color: #4f46e5; font-size: 12px; font-weight: 700; padding: 4px 12px; border-radius: 20px; margin-bottom: 8px;">대학생 개발자</span>
      <h1 style="font-size: 28px; font-weight: 800; color: #0f172a; margin-bottom: 8px;">윤정환</h1>
      <p style="font-size: 16px; color: #475569; max-width: 520px; line-height: 1.6; margin-bottom: 12px;">안녕하세요! 바으비 코딩을 배우고 있는 대학생입니다.</p>
      <a href="/profile" style="font-size: 13px; color: #6366f1; text-decoration: none; font-weight: 600; background: #f8fafc; border: 1px solid #e2e8f0; padding: 6px 14px; border-radius: 8px;">단독 프로필 카드 보기 ↗</a>
    </section>

    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-label">총 등록 링크</div>
        <div class="stat-value" id="stat-total-links">0</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">총 누적 클릭 수</div>
        <div class="stat-value" id="stat-total-clicks">0</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">카테고리 수</div>
        <div class="stat-value" id="stat-categories">0</div>
      </div>
    </div>

    <div class="controls">
      <div class="categories-bar" id="categories-bar">
        <button class="pill active" onclick="filterCategory('')">전체보기</button>
      </div>
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" id="search-input" placeholder="링크 이름, 설명, 태그 검색..." oninput="handleSearch(this.value)">
      </div>
    </div>

    <div class="link-grid" id="link-grid">
      <!-- 동적 로드 -->
    </div>
  </main>

  <!-- 링크 추가 모달 -->
  <div class="modal-backdrop" id="add-modal">
    <div class="modal-content">
      <h3 class="modal-title">새 링크 추가하기</h3>
      <form id="add-form" onsubmit="handleCreateLink(event)">
        <div class="form-group">
          <label>링크 제목 *</label>
          <input type="text" id="form-title" required placeholder="예: 구글 드라이브">
        </div>
        <div class="form-group">
          <label>대상 URL * (http:// 또는 https:// 포함)</label>
          <input type="url" id="form-url" required placeholder="https://drive.google.com">
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>카테고리</label>
            <input type="text" id="form-category" placeholder="개발, 업무, SNS 등" value="업무">
          </div>
          <div class="form-group">
            <label>아이콘 (이모지)</label>
            <input type="text" id="form-icon" placeholder="📁" value="🔗">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>단축 슬러그 (/l/:slug)</label>
            <input type="text" id="form-slug" placeholder="gdrive">
          </div>
          <div class="form-group">
            <label>상단 고정</label>
            <select id="form-pinned">
              <option value="false">일반</option>
              <option value="true">고정 (★)</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>설명</label>
          <textarea id="form-desc" rows="2" placeholder="링크에 대한 간단한 설명을 입력하세요"></textarea>
        </div>
        <div class="form-group">
          <label>태그 (쉼표로 구분)</label>
          <input type="text" id="form-tags" placeholder="drive, storage, cloud">
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" onclick="closeAddModal()">취소</button>
          <button type="submit" class="btn btn-primary">등록하기</button>
        </div>
      </form>
    </div>
  </div>

  <script>
    let currentCategory = '';
    let currentSearch = '';

    async function loadStats() {
      try {
        const res = await fetch('/api/links/stats/summary');
        const data = await res.json();
        document.getElementById('stat-total-links').innerText = data.totalLinks;
        document.getElementById('stat-total-clicks').innerText = data.totalClicks;
        document.getElementById('stat-categories').innerText = Object.keys(data.categoryCounts || {}).length;
      } catch (err) {
        console.error('Failed to load stats', err);
      }
    }

    async function loadCategories() {
      try {
        const res = await fetch('/api/links/meta/categories');
        const list = await res.json();
        const container = document.getElementById('categories-bar');
        container.innerHTML = '<button class="pill ' + (currentCategory === '' ? 'active' : '') + '" onclick="filterCategory(\\'\\')">전체보기</button>';
        list.forEach(c => {
          const activeClass = currentCategory === c.category ? 'active' : '';
          const btn = document.createElement('button');
          btn.className = 'pill ' + activeClass;
          btn.innerText = \`\${c.category} (\${c.count})\`;
          btn.onclick = () => filterCategory(c.category);
          container.appendChild(btn);
        });
      } catch (err) {
        console.error('Failed to load categories', err);
      }
    }

    async function loadLinks() {
      try {
        const params = new URLSearchParams();
        if (currentCategory) params.append('category', currentCategory);
        if (currentSearch) params.append('search', currentSearch);

        const res = await fetch('/api/links?' + params.toString());
        const links = await res.json();
        const grid = document.getElementById('link-grid');
        grid.innerHTML = '';

        if (!links || links.length === 0) {
          grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--text-muted); font-size: 15px;">등록된 링크가 없습니다.</div>';
          return;
        }

        links.forEach(link => {
          const card = document.createElement('div');
          card.className = 'card';
          const shortUrlText = link.slug ? \`\${window.location.origin}/l/\${link.slug}\` : '';
          card.innerHTML = \`
            <div>
              <div class="card-top">
                <div class="card-icon">\${link.icon || '🔗'}</div>
                <div class="card-info">
                  <div class="card-header-row">
                    <a href="\${link.url}" target="_blank" class="card-title" onclick="trackClick('\${link.id}')">\${escapeHtml(link.title)}</a>
                    \${link.isPinned ? '<span class="pin-badge" title="상단 고정">★</span>' : ''}
                  </div>
                  <span class="card-category">\${escapeHtml(link.category)}</span>
                </div>
              </div>
              <p class="card-desc">\${escapeHtml(link.description || '상세 설명 없음')}</p>
              <div class="card-tags">
                \${(link.tags || []).map(t => \`<span class="tag">#\${escapeHtml(t)}</span>\`).join('')}
              </div>
            </div>
            <div class="card-footer">
              <span class="click-badge">👁️ \${link.clickCount}회 방문</span>
              <div class="card-actions">
                \${link.slug ? \`<button class="btn btn-secondary btn-sm" onclick="copyText('\${shortUrlText}')" title="단축링크 복사">단축 URL 복사</button>\` : ''}
                <a href="\${link.url}" target="_blank" class="btn btn-primary btn-sm" onclick="trackClick('\${link.id}')">방문하기 ↗</a>
                <button class="btn btn-secondary btn-sm" onclick="deleteLink('\${link.id}')" style="color: #ef4444; border-color: #fee2e2;">삭제</button>
              </div>
            </div>
          \`;
          grid.appendChild(card);
        });
      } catch (err) {
        console.error('Failed to load links', err);
      }
    }

    async function trackClick(id) {
      try {
        await fetch(\`/api/links/\${id}/click\`, { method: 'POST' });
        loadStats();
      } catch (e) {
        console.error(e);
      }
    }

    async function deleteLink(id) {
      if (!confirm('이 링크를 삭제하시겠습니까?')) return;
      try {
        const res = await fetch(\`/api/links/\${id}\`, { method: 'DELETE' });
        if (res.ok) {
          refreshAll();
        } else {
          alert('삭제 실패');
        }
      } catch (e) {
        alert('삭제 중 오류가 발생했습니다.');
      }
    }

    function copyText(text) {
      navigator.clipboard.writeText(text).then(() => {
        alert('단축 링크가 클립보드에 복사되었습니다: ' + text);
      });
    }

    function filterCategory(cat) {
      currentCategory = cat;
      loadCategories();
      loadLinks();
    }

    function handleSearch(val) {
      currentSearch = val.trim();
      loadLinks();
    }

    function openAddModal() {
      document.getElementById('add-modal').classList.add('open');
    }

    function closeAddModal() {
      document.getElementById('add-modal').classList.remove('open');
      document.getElementById('add-form').reset();
    }

    async function handleCreateLink(e) {
      e.preventDefault();
      const title = document.getElementById('form-title').value.trim();
      const url = document.getElementById('form-url').value.trim();
      const category = document.getElementById('form-category').value.trim() || '기타';
      const icon = document.getElementById('form-icon').value.trim() || '🔗';
      const slug = document.getElementById('form-slug').value.trim() || undefined;
      const isPinned = document.getElementById('form-pinned').value === 'true';
      const description = document.getElementById('form-desc').value.trim() || undefined;
      const tagsRaw = document.getElementById('form-tags').value;
      const tags = tagsRaw ? tagsRaw.split(',').map(s => s.trim()).filter(Boolean) : [];

      const body = { title, url, category, icon, slug, isPinned, description, tags };

      try {
        const res = await fetch('/api/links', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });

        if (!res.ok) {
          const errData = await res.json();
          alert('등록 실패: ' + (errData.message || '입력값을 확인해주세요.'));
          return;
        }

        closeAddModal();
        refreshAll();
      } catch (err) {
        alert('요청 중 오류가 발생했습니다.');
      }
    }

    function escapeHtml(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function refreshAll() {
      loadStats();
      loadCategories();
      loadLinks();
    }

    // 초기화
    refreshAll();
  </script>
</body>
</html>`;
  }
}
