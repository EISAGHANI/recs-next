import { ARTICLES } from '@/content';
import { SITE_URL } from '@/lib/seo';
import sitemap from './sitemap';

describe('sitemap', () => {
  const urls = sitemap().map((e) => e.url);

  it('includes every static route and detail page', () => {
    for (const path of ['', '/about', '/services', '/sectors', '/countries', '/our-work', '/blog', '/careers', '/contact']) {
      expect(urls).toContain(`${SITE_URL}${path}`);
    }
    expect(urls).toContain(`${SITE_URL}/services/data-collection`);
    expect(urls).toContain(`${SITE_URL}/countries/zimbabwe`);
    expect(urls).toContain(`${SITE_URL}/sectors/health`);
    for (const a of ARTICLES) expect(urls).toContain(`${SITE_URL}/blog/${a.slug}`);
  });

  it('has no duplicate URLs', () => {
    expect(new Set(urls).size).toBe(urls.length);
  });
});
