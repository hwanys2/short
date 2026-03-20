/** Single-segment paths that are app pages, not guest short codes */
export const RESERVED_SEGMENTS = new Set([
  'api',
  'login',
  'register',
  'logout',
  'dashboard',
  'contact',
  'blog',
  'faq',
  'guide',
  'terms',
  'privacy',
  'api-docs',
  'missing',
  '_next',
  'favicon.ico',
]);

export function baseUrl(): string {
  const u = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');
  return u || 'https://xn--bj0bj1g.xn--3e0b707e';
}
