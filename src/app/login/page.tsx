import Link from 'next/link';
import Script from 'next/script';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { LoginForm } from './LoginForm';

export const metadata = {
  title: '로그인 | 숏.한국',
  robots: 'noindex, nofollow',
};

export default async function LoginPage() {
  if (await getCurrentUser()) redirect('/');

  return (
    <div className="container py-5">
      <header className="text-center mb-4">
        <h1>
          <Link href="/" className="text-decoration-none">
            숏.한국
          </Link>
        </h1>
        <p className="lead">로그인</p>
      </header>
      <div className="mx-auto" style={{ maxWidth: 450 }}>
        <LoginForm />
        <p className="text-center mt-3">
          <Link href="/register">회원가입</Link>
        </p>
      </div>
      <Script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
