import { SITE_URL, organizationJsonLd, pageMetadata, resolveSiteUrl } from '@/lib/seo';

describe('seo', () => {
  it('SITE_URL has no trailing slash', () => {
    expect(SITE_URL.endsWith('/')).toBe(false);
  });

  it('pageMetadata sets canonical and absolute og url', () => {
    const meta = pageMetadata({ title: 'Services', description: 'What we do', path: '/services' });
    expect(meta.title).toBe('Services');
    expect(meta.description).toBe('What we do');
    expect(meta.alternates?.canonical).toBe('/services');
    expect(meta.openGraph).toMatchObject({
      title: 'Services',
      description: 'What we do',
      url: `${SITE_URL}/services`,
      siteName: 'RECS Research',
      type: 'website',
    });
  });

  it('organizationJsonLd lists all four countries', () => {
    const ld = organizationJsonLd();
    expect(ld['@type']).toBe('Organization');
    expect(ld.url).toBe(SITE_URL);
    expect(ld.areaServed).toEqual(['Zambia', 'Kenya', 'Rwanda', 'Zimbabwe']);
    expect(ld.address).toMatchObject({ addressLocality: 'Lusaka', addressCountry: 'ZM' });
  });

  describe('resolveSiteUrl', () => {
    it('uses NEXT_PUBLIC_SITE_URL without trailing slash', () => {
      expect(resolveSiteUrl({ NODE_ENV: 'production', NEXT_PUBLIC_SITE_URL: 'https://recsr.com/' })).toBe('https://recsr.com');
    });

    it('falls back to the Vercel production domain', () => {
      expect(resolveSiteUrl({ NODE_ENV: 'production', VERCEL_PROJECT_PRODUCTION_URL: 'recsr.com' })).toBe('https://recsr.com');
    });

    it('uses localhost outside production', () => {
      expect(resolveSiteUrl({ NODE_ENV: 'development' })).toBe('http://localhost:3000');
      expect(resolveSiteUrl({ NODE_ENV: 'test' })).toBe('http://localhost:3000');
    });

    it('refuses to build production with no site URL', () => {
      expect(() => resolveSiteUrl({ NODE_ENV: 'production' })).toThrow(/NEXT_PUBLIC_SITE_URL/);
      expect(() => resolveSiteUrl({ NODE_ENV: 'production', NEXT_PUBLIC_SITE_URL: '  ' })).toThrow(/NEXT_PUBLIC_SITE_URL/);
    });

    it('rejects a value that is not an absolute http(s) URL', () => {
      expect(() => resolveSiteUrl({ NODE_ENV: 'production', NEXT_PUBLIC_SITE_URL: 'recsr.com' })).toThrow(/NEXT_PUBLIC_SITE_URL/);
    });
  });
});
