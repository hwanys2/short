import Link from 'next/link';
import Script from 'next/script';

export function StaticShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="container py-5">
      <nav className="mb-4">
        <Link href="/" className="text-decoration-none">
          ← 숏.한국 홈
        </Link>
      </nav>
      <article className="mx-auto" style={{ maxWidth: 720 }}>
        <h1 className="h2 mb-4">{title}</h1>
        {children}
      </article>
      <Script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
