import { generateMetadata, generateStaticParams } from './[slug]/page';

describe('/countries/[slug]', () => {
  it('generateStaticParams returns the 4 country slugs', () => {
    expect(generateStaticParams().map((p) => p.slug)).toEqual(['zambia', 'kenya', 'rwanda', 'zimbabwe']);
  });

  it('generateMetadata uses the country name', async () => {
    const meta = await generateMetadata({ params: Promise.resolve({ slug: 'zambia' }) });
    expect(meta.title).toBe('Zambia');
  });
});
