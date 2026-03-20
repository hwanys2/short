import Script from 'next/script';
import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { HomeShortenForm } from '@/components/HomeShortenForm';
import { getCurrentUser } from '@/lib/auth';
import { getUrlStats } from '@/lib/urls';
import { baseUrl } from '@/lib/constants';

export const dynamic = 'force-dynamic';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const sp = await searchParams;
  const user = await getCurrentUser();
  const stats = await getUrlStats().catch(() => ({
    total: 0,
    today: 0,
    total_created: 0,
    total_deleted: 0,
  }));

  const baseDisplay = user?.username ? `${baseUrl().replace(/^https?:\/\//, '')}/${user.username}` : '숏.한국';

  return (
    <div className="container">
      <SiteHeader username={user?.username ?? null} />

      <main>
        {sp.message && (
          <div className="alert alert-info mb-3" role="alert">
            {decodeURIComponent(sp.message)}
          </div>
        )}

        <HomeShortenForm username={user?.username ?? null} baseDisplay={baseDisplay} />

        <div className="mt-5 mb-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="ad-container">
                <Script
                  async
                  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8902099051011521"
                  crossOrigin="anonymous"
                  strategy="afterInteractive"
                />
                <ins
                  className="adsbygoogle"
                  style={{ display: 'block' }}
                  data-ad-client="ca-pub-8902099051011521"
                  data-ad-slot="5801358149"
                  data-ad-format="auto"
                  data-full-width-responsive="true"
                />
                <Script id="adsense-push" strategy="afterInteractive">
                  {`(adsbygoogle = window.adsbygoogle || []).push({});`}
                </Script>
              </div>
            </div>
          </div>
        </div>

        <div className="stats-row row text-center g-3 mb-5">
          <div className="col-6 col-md-3">
            <div className="stat-item">
              <span className="stat-number d-block">{stats.total.toLocaleString()}</span>
              <div className="stat-label">활성 URL</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="stat-item">
              <span className="stat-number d-block">{stats.today.toLocaleString()}</span>
              <div className="stat-label">오늘 생성</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="stat-item">
              <span className="stat-number d-block">{stats.total_created.toLocaleString()}</span>
              <div className="stat-label">누적 생성</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="stat-item">
              <span className="stat-number d-block">{stats.total_deleted.toLocaleString()}</span>
              <div className="stat-label">누적 삭제</div>
            </div>
          </div>
        </div>

        <footer className="text-center text-muted small pb-5">
          <Link href="/guide" className="me-2">
            이용안내
          </Link>
          <Link href="/faq" className="me-2">
            FAQ
          </Link>
          <Link href="/api-docs" className="me-2">
            API
          </Link>
          <Link href="/terms" className="me-2">
            이용약관
          </Link>
          <Link href="/privacy">개인정보</Link>
        </footer>
      </main>

      <Script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
