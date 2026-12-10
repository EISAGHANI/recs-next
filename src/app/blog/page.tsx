import CardGrid from '@/components/page/CardGrid';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { ARTICLES } from '@/content';
import { pageMetadata } from '@/lib/seo';
import { formatMonthYear } from '@/lib/utils';

export const metadata = pageMetadata({
  title: 'Insights',
  description: 'Practical lessons from research, data collection and evaluation in Africa.',
  path: '/blog',
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Insights and publications"
        summary="Practical lessons from our research, data collection and evaluation work."
      />
      <Section>
        {ARTICLES.length === 0 ? (
          <div className="rounded-xl bg-gray-50 p-8 text-gray-700">
            <p className="text-lg font-semibold text-gray-900">New articles are on their way.</p>
            <p className="mt-2">Check back soon for practical lessons from our research and fieldwork.</p>
          </div>
        ) : (
          <CardGrid
            items={ARTICLES.map((a) => ({
              href: `/blog/${a.slug}`,
              title: a.title,
              summary: a.summary,
              image: a.image,
              meta: `${formatMonthYear(a.date)} · ${a.location}`,
            }))}
          />
        )}
      </Section>
      <CtaBanner />
    </>
  );
}
