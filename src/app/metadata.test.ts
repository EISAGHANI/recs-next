import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/seo';
import * as about from './about/page';
import * as careers from './careers/page';
import * as contact from './contact/page';
import * as countries from './countries/page';
import * as country from './countries/[slug]/page';
import * as home from './page';
import * as sectors from './sectors/page';
import * as services from './services/page';
import * as team from './team/page';

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

const cases: [string, () => Promise<Metadata> | Metadata][] = [
  ['/', () => home.metadata],
  ['/about', () => about.metadata],
  ['/services', () => services.metadata],
  ['/sectors', () => sectors.metadata],
  ['/countries', () => countries.metadata],
  ['/team', () => team.metadata],
  ['/careers', () => careers.metadata],
  ['/contact', () => contact.metadata],
  ['/countries/pakistan', () => country.generateMetadata(params('pakistan'))],
  ['/countries/kenya', () => country.generateMetadata(params('kenya'))],
];

describe('page metadata', () => {
  it.each(cases)('%s has title, description, canonical and og url', async (path, get) => {
    const meta = await get();
    expect(meta.title).toBeTruthy();
    expect(meta.description).toBeTruthy();
    expect(meta.alternates?.canonical).toBe(path);
    expect(meta.openGraph?.url).toBe(`${SITE_URL}${path}`);
  });
});
