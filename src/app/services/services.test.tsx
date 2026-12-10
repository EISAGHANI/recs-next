import { generateMetadata, generateStaticParams } from './[slug]/page';

describe('/services/[slug]', () => {
  it('generateStaticParams returns all six slugs', () => {
    expect(generateStaticParams().map((p) => p.slug)).toEqual([
      'research-consulting',
      'data-collection',
      'data-analysis',
      'monitoring-evaluation',
      'implementation',
      'technical-assistance',
    ]);
  });

  it('generateMetadata uses the service title', async () => {
    const meta = await generateMetadata({ params: Promise.resolve({ slug: 'data-collection' }) });
    expect(meta.title).toBe('Data Collection');
  });
});
