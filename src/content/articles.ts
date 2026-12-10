import type { Article } from './types';

/** An article is published once it has a body and no `[[TODO:` placeholder is left in it. */
export function publishedArticles(articles: Article[]): Article[] {
  return articles.filter((a) => a.body.length > 0 && !a.body.some((p) => p.includes('[[TODO:')));
}

/**
 * Every article, including drafts. Newest first.
 * Drafts (body still has a `[[TODO:` placeholder) stay off the site until their text is written.
 */
export const ALL_ARTICLES: Article[] = [
  {
    slug: 'language-considerations-zambia',
    title: 'Language Considerations for Research Projects in Zambia',
    date: '2025-01-15',
    location: 'Zambia',
    image: {
      src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200&q=80',
      alt: 'Community members in conversation',
    },
    summary: 'How Zambia’s many languages shape survey design, translation and fieldwork.',
    body: ['[[TODO: article text]]'],
  },
  {
    slug: 'ethical-approval-zambia',
    title: 'Obtaining Ethical Approval for Research Projects in Zambia',
    date: '2024-11-15',
    location: 'Zambia',
    image: {
      src: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80',
      alt: 'Documents being reviewed and signed',
    },
    summary: 'A practical guide to the ethical review process for research in Zambia.',
    body: ['[[TODO: article text]]'],
  },
  {
    slug: 'data-collection-rural-zambia',
    title: 'Best Practices for Large-Scale Quantitative Data Collection in Rural Zambia',
    date: '2024-09-15',
    location: 'Zambia',
    image: {
      src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
      alt: 'Research team planning fieldwork',
    },
    summary: 'Lessons on logistics, quality control and community engagement for rural surveys.',
    body: ['[[TODO: article text]]'],
  },
  {
    slug: 'programme-evaluations-zambia',
    title: 'Challenges of Conducting Programme Evaluations in Zambia',
    date: '2024-08-15',
    location: 'Zambia',
    image: {
      src: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=1200&q=80',
      alt: 'Evaluator working on a laptop',
    },
    summary: 'Common obstacles in programme evaluation and how to plan around them.',
    body: ['[[TODO: article text]]'],
  },
];

/** Published articles only: what the site shows. Newest first. */
export const ARTICLES: Article[] = publishedArticles(ALL_ARTICLES);
