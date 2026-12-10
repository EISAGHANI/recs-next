import { SITE_URL, organizationJsonLd, pageMetadata } from '@/lib/seo';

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
});
