import CardGrid from '@/components/page/CardGrid';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { SECTORS } from '@/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Sectors',
  description: 'Research and consultancy in health, education, agriculture and development.',
  path: '/sectors',
});

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Where we specialise"
        title="Sectors"
        summary="Deep sector knowledge lets us ask the right questions and turn data into decisions."
      />
      <Section>
        <CardGrid
          items={SECTORS.map((s) => ({
            href: `/sectors/${s.slug}`,
            title: s.title,
            summary: s.summary,
            image: s.image,
          }))}
        />
      </Section>
      <CtaBanner />
    </>
  );
}
