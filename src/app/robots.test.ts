import { SITE_URL } from '@/lib/seo';
import robots from './robots';

it('robots allows all and points at the sitemap', () => {
  const r = robots();
  expect(r.rules).toMatchObject({ userAgent: '*', allow: '/' });
  expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
});
