import type { MetadataRoute } from 'next';
import { COUNTRIES } from '@/content';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/about',
    '/services',
    '/sectors',
    '/countries',
    ...COUNTRIES.map((c) => `/countries/${c.slug}`),
    '/team',
    '/documents',
    '/careers',
    '/contact',
    '/privacy',
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
