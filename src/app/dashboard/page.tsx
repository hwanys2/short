import Link from 'next/link';
import { redirect } from 'next/navigation';
import Script from 'next/script';
import { getCurrentUser } from '@/lib/auth';
import { getUserUrls, getUserUrlsCount } from '@/lib/urls';
import { baseUrl } from '@/lib/constants';
import { dashboardDeleteUrlAction } from './actions';
import { DashboardCreateForm } from './DashboardCreateForm';
import { DashboardDeleteAccount } from './DashboardDeleteAccount';

export const dynamic = 'force-dynamic';

const PER_PAGE = 10;

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  const sp = await searchParams;
  const page = Math.max(1, parseInt(sp.page ?? '1', 10) || 1);
  const total = await getUserUrlsCount(user.userId);
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const offset = (safePage - 1) * PER_PAGE;
  const userUrls = await getUserUrls(user.userId, PER_PAGE, offset);

  const prefix = `${baseUrl()}/${user.username}/`;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">대시보드</h1>
        <Link href="/" className="btn btn-outline-secondary btn-sm">
          홈
        </Link>
      </div>

      <DashboardCreateForm />

      <div className="card dashboard-card mb-4">
        <div className="card-header">내 단축 URL</div>
        <div className="card-body p-0">
          {userUrls.length === 0 ? (
            <p className="text-center text-muted py-5 mb-0">등록된 URL이 없습니다.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0 url-table">
                <thead>
                  <tr>
                    <th>코드</th>
                    <th>원본</th>
                    <th>조회</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {userUrls.map((row) => (
                    <tr key={row.code}>
                      <td>
                        <a href={`${prefix}${row.code}`} target="_blank" rel="noreferrer">
                          {row.code}
                        </a>
                      </td>
                      <td className="url-info" title={row.original_url}>
                        {row.original_url}
                      </td>
                      <td>{row.visits ?? 0}</td>
                      <td>
                        <form action={dashboardDeleteUrlAction}>
                          <input type="hidden" name="code" value={row.code} />
                          <button type="submit" className="btn btn-sm btn-outline-danger">
                            삭제
                          </button>
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {totalPages > 1 && (
        <nav className="mb-5">
          <ul className="pagination justify-content-center">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <li key={p} className={`page-item ${p === safePage ? 'active' : ''}`}>
                <Link className="page-link" href={`/dashboard?page=${p}`}>
                  {p}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <DashboardDeleteAccount />

      <Script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
