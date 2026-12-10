import type { Metadata } from 'next';
import { COMPANY, COUNTRIES } from '@/content';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      siteName: COMPANY.name,
      type: 'website',
    },
  };
}

export function organizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.name,
    url: SITE_URL,
    email: COMPANY.email,
    description: COMPANY.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '69 Chitimukulu Road, PHI',
      addressLocality: 'Lusaka',
      addressCountry: 'ZM',
    },
    areaServed: COUNTRIES.map((c) => c.name),
  };
}
