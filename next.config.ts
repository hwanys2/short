import path from 'path';
import { fileURLToPath } from 'url';
import type { NextConfig } from 'next';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: __dirname,
  async rewrites() {
    return [{ source: '/api.php', destination: '/api' }];
  },
  async redirects() {
    const pages = [
      ['index.php', '/'],
      ['login.php', '/login'],
      ['register.php', '/register'],
      ['logout.php', '/logout'],
      ['dashboard.php', '/dashboard'],
      ['contact.php', '/contact'],
      ['blog.php', '/blog'],
      ['faq.php', '/faq'],
      ['guide.php', '/guide'],
      ['terms.php', '/terms'],
      ['privacy.php', '/privacy'],
      ['api-docs.php', '/api-docs'],
      ['sitemap.php', '/sitemap.xml'],
      ['404.php', '/missing'],
    ] as const;
    return pages.map(([src, dest]) => ({
      source: `/${src}`,
      destination: dest,
      permanent: false,
    }));
  },
};

export default nextConfig;
