import type { Metadata } from 'next';
import CardGrid from '@/components/page/CardGrid';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { ARTICLES } from '@/content';
import { formatMonthYear } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Insights',
  description: 'Practical lessons from research, data collection and evaluation in Africa.',
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Insights and publications"
        summary="Practical lessons from our research, data collection and evaluation work."
      />
      <Section>
        <CardGrid
          items={ARTICLES.map((a) => ({
            href: `/blog/${a.slug}`,
            title: a.title,
            summary: a.summary,
            image: a.image,
            meta: `${formatMonthYear(a.date)} · ${a.location}`,
          }))}
        />
      </Section>
      <CtaBanner />
    </>
  );
}
