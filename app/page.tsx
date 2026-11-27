import React from 'react';

export default function ProfilePage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8fafc',
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Pretendard', sans-serif",
        padding: '24px',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '420px',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.03)',
          border: '1px solid #e2e8f0',
          padding: '40px 28px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* 프로필 아바타 */}
        <div
          style={{
            width: '96px',
            height: '96px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            fontSize: '38px',
            boxShadow: '0 8px 16px -4px rgba(99, 102, 241, 0.35)',
            marginBottom: '20px',
          }}
        >
          👨‍💻
        </div>

        {/* 뱃지 */}
        <span
          style={{
            display: 'inline-block',
            backgroundColor: '#eef2ff',
            color: '#4f46e5',
            fontSize: '12px',
            fontWeight: '600',
            padding: '4px 12px',
            borderRadius: '9999px',
            marginBottom: '12px',
            letterSpacing: '0.02em',
          }}
        >
          대학생 개발자
        </span>

        {/* 이름 */}
        <h1
          style={{
            fontSize: '26px',
            fontWeight: '700',
            color: '#0f172a',
            margin: '0 0 10px 0',
            letterSpacing: '-0.02em',
          }}
        >
          윤정환
        </h1>

        {/* 소개글 */}
        <p
          style={{
            fontSize: '15px',
            lineHeight: '1.6',
            color: '#475569',
            margin: '0 0 28px 0',
            wordBreak: 'keep-all',
          }}
        >
          배움을 즐기며 꾸준히 성장하는 대학생 개발자입니다.
          <br />
          사용자에게 가치 있는 경험을 전하는 서비스를 만들어가고 있습니다.
        </p>

        {/* 링크 / 소셜 버튼 영역 */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '12px 16px',
              backgroundColor: '#0f172a',
              color: '#ffffff',
              borderRadius: '12px',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'all 0.2s ease',
            }}
          >
            <span>GitHub 방문하기</span>
          </a>

          <a
            href="mailto:contact@example.com"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '12px 16px',
              backgroundColor: '#f1f5f9',
              color: '#334155',
              borderRadius: '12px',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'all 0.2s ease',
            }}
          >
            <span>이메일 보내기</span>
          </a>
        </div>
      </div>
    </main>
  );
}
