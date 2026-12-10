import { generateMetadata, generateStaticParams } from './[slug]/page';

describe('/countries/[slug]', () => {
  it('generateStaticParams returns Pakistan and Kenya', () => {
    expect(generateStaticParams().map((p) => p.slug)).toEqual(['pakistan', 'kenya']);
  });

  it('generateMetadata uses the country name', async () => {
    const meta = await generateMetadata({ params: Promise.resolve({ slug: 'kenya' }) });
    expect(meta.title).toBe('Kenya');
  });
});
