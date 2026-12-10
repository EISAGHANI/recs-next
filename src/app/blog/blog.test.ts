import { ARTICLES } from '@/content';
import { generateMetadata, generateStaticParams } from './[slug]/page';

describe('/blog/[slug]', () => {
  it('generateStaticParams returns every article slug', () => {
    expect(generateStaticParams().map((p) => p.slug)).toEqual(ARTICLES.map((a) => a.slug));
  });

  it('generateMetadata uses the article title', async () => {
    const meta = await generateMetadata({ params: Promise.resolve({ slug: ARTICLES[0].slug }) });
    expect(meta.title).toBe(ARTICLES[0].title);
  });
});
