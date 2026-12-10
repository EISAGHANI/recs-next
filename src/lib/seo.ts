import type { Metadata } from 'next';
import { COMPANY } from '@/content';

type SiteEnv = {
  NODE_ENV?: string;
  NEXT_PUBLIC_SITE_URL?: string;
  VERCEL_PROJECT_PRODUCTION_URL?: string;
};

/**
 * Public base URL used for canonical links, Open Graph, the sitemap and robots.txt.
 * A production build without one would tell search engines the site lives on localhost,
 * so that case fails loudly instead.
 */
export function resolveSiteUrl(env: SiteEnv): string {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    if (!/^https?:\/\/[^/\s]+/.test(explicit)) {
      throw new Error(`NEXT_PUBLIC_SITE_URL must be an absolute http(s) URL, got "${explicit}"`);
    }
    return explicit.replace(/\/+$/, '');
  }
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/+$/, '')}`;
  if (env.NODE_ENV === 'production') {
    throw new Error('NEXT_PUBLIC_SITE_URL is not set. Set it to the public site URL (e.g. https://recs.network) before building.');
  }
  return 'http://localhost:3000';
}

export const SITE_URL = resolveSiteUrl({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
});

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      siteName: COMPANY.shortName,
      type: 'website',
    },
  };
}

const COUNTRY_CODES: Record<string, string> = { Pakistan: 'PK', Kenya: 'KE' };

export function organizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.name,
    alternateName: COMPANY.shortName,
    url: SITE_URL,
    logo: `${SITE_URL}/recs-logo.png`,
    email: COMPANY.email,
    telephone: COMPANY.phones,
    description: COMPANY.strapline,
    address: COMPANY.offices.map((o) => ({
      '@type': 'PostalAddress',
      streetAddress: o.address,
      addressLocality: o.city,
      addressCountry: COUNTRY_CODES[o.country] ?? o.country,
    })),
  };
}
