import type { Metadata } from 'next';
import CardGrid from '@/components/page/CardGrid';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { SERVICES } from '@/content';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Research, data collection, analysis, monitoring & evaluation, implementation and technical assistance.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Our Services"
        summary="From study design to field data collection, analysis and practical advice, we support every step of evidence-based development work."
      />
      <Section>
        <CardGrid
          items={SERVICES.map((s) => ({
            href: `/services/${s.slug}`,
            title: s.title,
            summary: s.summary,
            icon: s.icon,
          }))}
        />
      </Section>
      <CtaBanner />
    </>
  );
}
