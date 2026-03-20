import Link from 'next/link';
import Script from 'next/script';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { RegisterForm } from './RegisterForm';

export const metadata = {
  title: '회원가입 | 숏.한국',
  robots: 'noindex, nofollow',
};

export default async function RegisterPage() {
  if (await getCurrentUser()) redirect('/');

  return (
    <div className="container py-5">
      <header className="text-center mb-4">
        <h1>
          <Link href="/" className="text-decoration-none">
            숏.한국
          </Link>
        </h1>
        <p className="lead">회원가입</p>
      </header>
      <div className="mx-auto" style={{ maxWidth: 450 }}>
        <RegisterForm />
        <p className="text-center mt-3">
          <Link href="/login">로그인</Link>
        </p>
      </div>
      <Script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
