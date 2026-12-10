import { iconFor } from '@/components/page/CardGrid';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { SECTORS, SECTORS_INTRO } from '@/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Sector Expertise',
  description: SECTORS_INTRO,
  path: '/sectors',
});

export default function SectorsPage() {
  return (
    <>
      <PageHero eyebrow="Where we add value" title="Our Sector Expertise" summary={SECTORS_INTRO} />
      <Section>
        <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
          {SECTORS.map((s) => {
            const Icon = iconFor(s.icon);
            return (
              <article key={s.slug} id={s.slug} className="flex scroll-mt-24 gap-5">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-primary-200 text-primary-700">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{s.title}</h2>
                  <p className="mt-2 leading-relaxed text-gray-700">{s.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
