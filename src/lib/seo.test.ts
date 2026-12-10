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
      siteName: 'RECS',
      type: 'website',
    });
  });

  it('organizationJsonLd describes RECS with both offices and phones', () => {
    const ld = organizationJsonLd();
    expect(ld['@type']).toBe('Organization');
    expect(ld.name).toBe('Research Evaluation and Consultancy Services');
    expect(ld.alternateName).toBe('RECS');
    expect(ld.url).toBe(SITE_URL);
    expect(ld.email).toBe('info@recs.network');
    expect(ld.telephone).toEqual(['+92 345 5002237', '+92 305 5502674']);
    expect(ld.address).toEqual([
      expect.objectContaining({ addressLocality: 'Islamabad', addressCountry: 'PK' }),
      expect.objectContaining({ addressLocality: 'Nairobi', addressCountry: 'KE' }),
    ]);
  });

  describe('resolveSiteUrl', () => {
    it('uses NEXT_PUBLIC_SITE_URL without trailing slash', () => {
      expect(resolveSiteUrl({ NODE_ENV: 'production', NEXT_PUBLIC_SITE_URL: 'https://recs.network/' })).toBe('https://recs.network');
    });

    it('falls back to the Vercel production domain', () => {
      expect(resolveSiteUrl({ NODE_ENV: 'production', VERCEL_PROJECT_PRODUCTION_URL: 'recs.network' })).toBe('https://recs.network');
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
      expect(() => resolveSiteUrl({ NODE_ENV: 'production', NEXT_PUBLIC_SITE_URL: 'recs.network' })).toThrow(/NEXT_PUBLIC_SITE_URL/);
    });
  });
});
