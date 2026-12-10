import { generateMetadata, generateStaticParams } from './[slug]/page';

describe('/sectors/[slug]', () => {
  it('generateStaticParams returns the 4 sector slugs', () => {
    expect(generateStaticParams().map((p) => p.slug)).toEqual(['health', 'education', 'agriculture', 'development']);
  });

  it('generateMetadata uses the sector title', async () => {
    const meta = await generateMetadata({ params: Promise.resolve({ slug: 'health' }) });
    expect(meta.title).toBe('Health');
  });
});
