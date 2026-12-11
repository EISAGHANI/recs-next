import { SITE_URL } from '@/lib/seo';
import sitemap from './sitemap';

describe('sitemap', () => {
  const urls = sitemap().map((e) => e.url);

  it('lists exactly the public pages', () => {
    expect(urls).toEqual(
      ['', '/about', '/services', '/sectors', '/countries', '/countries/pakistan', '/countries/kenya', '/team', '/documents', '/careers', '/contact', '/privacy'].map(
        (p) => `${SITE_URL}${p}`,
      ),
    );
  });
});
