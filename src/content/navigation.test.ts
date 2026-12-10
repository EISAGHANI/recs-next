import fs from 'node:fs';
import path from 'node:path';
import { ARTICLES, COUNTRIES, FOOTER_GROUPS, NAVIGATION, SECTORS, SERVICES } from '@/content';
import type { NavItem } from '@/content/types';

const root = path.resolve(__dirname, '../..');
const app = path.join(root, 'src/app');

const dynamic: Record<string, string[]> = {
  services: SERVICES.map((s) => s.slug),
  sectors: SECTORS.map((s) => s.slug),
  countries: COUNTRIES.map((c) => c.slug),
  blog: ARTICLES.map((a) => a.slug),
};

function routeExists(href: string): boolean {
  if (href === '/') return fs.existsSync(path.join(app, 'page.tsx'));
  if (fs.existsSync(path.join(app, href, 'page.tsx'))) return true;
  const m = href.match(/^\/(services|sectors|countries|blog)\/([^/]+)$/);
  return Boolean(m && dynamic[m[1]].includes(m[2]) && fs.existsSync(path.join(app, m[1], '[slug]', 'page.tsx')));
}

const flatten = (items: NavItem[]): NavItem[] => items.flatMap((i) => [i, ...flatten(i.children ?? [])]);

describe('navigation', () => {
  it('every NAVIGATION and FOOTER_GROUPS href resolves to a route', () => {
    const links = [...flatten(NAVIGATION), ...FOOTER_GROUPS.flatMap((g) => flatten(g.links))];
    const broken = links.filter((l) => !routeExists(l.href)).map((l) => l.href);
    expect(broken).toEqual([]);
  });

  it('no hard-coded hrefs remain in Header/Navigation/Footer', () => {
    for (const file of ['Header.tsx', 'Navigation.tsx', 'Footer.tsx']) {
      const src = fs.readFileSync(path.join(root, 'src/components/layout', file), 'utf8');
      const hardCoded = src.match(/href(="|: ')\/[a-z]/g) ?? [];
      expect({ file, hardCoded }).toEqual({ file, hardCoded: [] });
    }
  });
});
