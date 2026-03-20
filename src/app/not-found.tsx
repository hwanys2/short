import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container py-5">
      <div
        className="text-center p-4 mx-auto"
        style={{ maxWidth: 500, borderRadius: '1rem', boxShadow: 'var(--card-shadow)' }}
      >
        <div
          className="display-1 fw-bold mb-3"
          style={{ color: 'var(--primary)', textShadow: '2px 2px 0 var(--secondary)' }}
        >
          404
        </div>
        <h1 className="h4 mb-3">페이지를 찾을 수 없습니다</h1>
        <p className="text-muted mb-4">
          <i className="fas fa-map-signs me-2" />
          요청하신 단축 주소가 없거나 만료되었습니다.
        </p>
        <Link href="/" className="btn btn-primary rounded-pill px-4">
          홈으로
        </Link>
      </div>
    </div>
  );
}
