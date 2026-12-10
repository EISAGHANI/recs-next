import type { MetadataRoute } from 'next';
import { ARTICLES, COUNTRIES, SECTORS, SERVICES } from '@/content';
import { SITE_URL } from '@/lib/seo';

const STATIC_PATHS = ['', '/about', '/services', '/sectors', '/countries', '/our-work', '/blog', '/careers', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC_PATHS,
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...SECTORS.map((s) => `/sectors/${s.slug}`),
    ...COUNTRIES.map((c) => `/countries/${c.slug}`),
    ...ARTICLES.map((a) => `/blog/${a.slug}`),
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
