import { slugify } from '@/lib/utils';
import {
  ARTICLES,
  ALL_ARTICLES,
  CASE_STUDIES,
  COUNTRIES,
  SECTORS,
  SERVICES,
  getArticleBySlug,
  getCountryBySlug,
  getSectorBySlug,
  getServiceBySlug,
} from '@/content';
import type { Article, ImageRef } from '@/content/types';
import { publishedArticles } from '@/content/articles';

const collections: Record<string, { slug: string }[]> = {
  services: SERVICES,
  sectors: SECTORS,
  countries: COUNTRIES,
  articles: ALL_ARTICLES,
  caseStudies: CASE_STUDIES,
};

describe('content', () => {
  it.each(Object.entries(collections))('slugs are unique within %s', (_name, items) => {
    const slugs = items.map((i) => i.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(Object.entries(collections))('slugs are url-safe in %s', (_name, items) => {
    for (const { slug } of items) expect(slug).toBe(slugify(slug));
  });

  it('every entry has non-empty title/summary and alt text', () => {
    const entries = [
      ...SERVICES.map((s) => ({ title: s.title, summary: s.summary, image: undefined as ImageRef | undefined })),
      ...SECTORS.map((s) => ({ title: s.title, summary: s.summary, image: s.image })),
      ...COUNTRIES.map((c) => ({ title: c.name, summary: c.summary, image: c.image })),
      ...ARTICLES.map((a) => ({ title: a.title, summary: a.summary, image: a.image })),
    ];
    for (const e of entries) {
      expect(e.title.trim()).not.toBe('');
      expect(e.summary.trim()).not.toBe('');
      if (e.image) expect(e.image.alt.trim()).not.toBe('');
    }
  });

  it('has the fixed slugs', () => {
    expect(SERVICES.map((s) => s.slug)).toEqual([
      'research-consulting',
      'data-collection',
      'data-analysis',
      'monitoring-evaluation',
      'implementation',
      'technical-assistance',
    ]);
    expect(SECTORS.map((s) => s.slug)).toEqual(['health', 'education', 'agriculture', 'development']);
    expect(COUNTRIES.map((c) => c.slug)).toEqual(['zambia', 'kenya', 'rwanda', 'zimbabwe']);
  });

  it('exactly one headquarters', () => {
    expect(COUNTRIES.filter((c) => c.isHeadquarters).map((c) => c.slug)).toEqual(['zambia']);
  });

  it('lookups', () => {
    expect(getServiceBySlug('data-collection')?.title).toBe('Data Collection');
    expect(getServiceBySlug('nope')).toBeUndefined();
    expect(getSectorBySlug('health')?.title).toBe('Health');
    expect(getCountryBySlug('kenya')?.name).toBe('Kenya');
    for (const a of ARTICLES) expect(getArticleBySlug(a.slug)).toBe(a);
    expect(getArticleBySlug('nope')).toBeUndefined();
  });

  it('publishedArticles excludes drafts whose body still has a placeholder', () => {
    const base = { title: 'T', date: '2025-01-01', location: 'Zambia', image: { src: '/x.jpg', alt: 'x' }, summary: 'S' };
    const drafts: Article[] = [
      { ...base, slug: 'ready', body: ['Real text.'] },
      { ...base, slug: 'draft', body: ['Intro.', '[[TODO: article text]]'] },
      { ...base, slug: 'empty', body: [] },
    ];
    expect(publishedArticles(drafts).map((a) => a.slug)).toEqual(['ready']);
  });

  it('no published content renders a placeholder', () => {
    expect(JSON.stringify(ARTICLES)).not.toContain('[[TODO:');
  });

  it('all articles (including drafts) are sorted newest first', () => {
    const times = ALL_ARTICLES.map((a) => Date.parse(a.date));
    for (const t of times) expect(Number.isNaN(t)).toBe(false);
    expect([...times].sort((a, b) => b - a)).toEqual(times);
  });
});
