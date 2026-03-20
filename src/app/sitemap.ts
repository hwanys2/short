import type { MetadataRoute } from 'next';
import { baseUrl } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = baseUrl();
  const paths = ['/', '/guide', '/faq', '/terms', '/privacy', '/contact', '/blog', '/api-docs'];
  return paths.map((path) => ({
    url: path === '/' ? base : `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path === '/' ? 1 : 0.6,
  }));
}
