import type { Metadata } from 'next';
import CardGrid from '@/components/page/CardGrid';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { COUNTRIES } from '@/content';

export const metadata: Metadata = {
  title: 'Countries',
  description: 'Research and consultancy across Zambia, Kenya, Rwanda and Zimbabwe.',
};

export default function CountriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Where we work"
        title="Countries"
        summary="Headquartered in Lusaka, we work with local teams across East and Southern Africa."
      />
      <Section>
        <CardGrid
          items={COUNTRIES.map((c) => ({
            href: `/countries/${c.slug}`,
            title: `${c.flag} ${c.name}`,
            summary: c.summary,
            image: c.image,
          }))}
        />
      </Section>
      <CtaBanner />
    </>
  );
}
