import Link from 'next/link';

export function SiteHeader({ username }: { username: string | null }) {
  return (
    <header className="mt-2 pb-2 text-center">
      <div
        className="d-flex justify-content-end mb-2"
        style={{ maxWidth: 800, margin: '0 auto', padding: '0 15px' }}
      >
        {username ? (
          <div className="dropdown">
            <button
              className="btn btn-link dropdown-toggle p-2"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              style={{ border: 'none', color: '#4b5ae4' }}
            >
              <span className="d-none d-md-inline">{username}</span>
              <i className="fas fa-user-circle d-md-none" />
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li>
                <Link className="dropdown-item" href="/dashboard">
                  <i className="fas fa-tachometer-alt me-2" />
                  대시보드
                </Link>
              </li>
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <Link className="dropdown-item" href="/logout" prefetch={false}>
                  <i className="fas fa-sign-out-alt me-2" />
                  로그아웃
                </Link>
              </li>
            </ul>
          </div>
        ) : (
          <div className="auth-buttons d-flex gap-2">
            <Link
              href="/login"
              className="btn btn-link text-decoration-none px-3 py-2"
              style={{ color: '#4b5ae4', fontWeight: 500 }}
            >
              <span className="d-none d-md-inline">로그인</span>
              <i className="fas fa-sign-in-alt d-md-none" />
            </Link>
            <Link
              href="/register"
              className="btn btn-primary px-4 py-2 rounded-pill"
              style={{
                fontWeight: 500,
                border: 'none',
                backgroundColor: '#4b5ae4',
                boxShadow: '0 2px 4px rgba(75, 90, 228, 0.2)',
              }}
            >
              <span className="d-none d-md-inline">회원가입</span>
              <i className="fas fa-user-plus d-md-none" />
            </Link>
          </div>
        )}
      </div>

      <div className="logo-container">
        <Link href="/" className="text-decoration-none">
          <h1 className="display-5 fw-bold" style={{ color: 'var(--primary)' }}>
            숏.한국
          </h1>
        </Link>
      </div>
      {username ? (
        <p className="text-success mb-0">
          <i className="fas fa-check-circle me-1" />
          회원 전용 기능: 영구 URL (
          <strong>
            {process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://숏.한국'}/
            {username}/코드
          </strong>
          )
        </p>
      ) : (
        <>
          <p className="text-muted mb-0">
            단축 기간을 24시간, 48시간, 1주일, 1개월 중 선택할 수 있습니다.
          </p>
          <p className="text-primary small mb-0" style={{ color: '#4b5ae4 !important' }}>
            <i className="fas fa-info-circle me-1" />
            회원가입 시 <strong>영구적인</strong> 단축 URL을 생성할 수 있습니다!
          </p>
        </>
      )}
    </header>
  );
}
