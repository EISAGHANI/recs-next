import { ARTICLES } from '@/content';
import { generateMetadata, generateStaticParams } from './[slug]/page';

describe('/blog/[slug]', () => {
  it('generateStaticParams returns every article slug', () => {
    expect(generateStaticParams().map((p) => p.slug)).toEqual(ARTICLES.map((a) => a.slug));
  });

  it('generateMetadata uses each article title', async () => {
    for (const a of ARTICLES) {
      const meta = await generateMetadata({ params: Promise.resolve({ slug: a.slug }) });
      expect(meta.title).toBe(a.title);
    }
  });
});
