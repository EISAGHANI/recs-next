import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PartnersSection from '@/components/home/PartnersSection';
import ValuesSection from '@/components/home/ValuesSection';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { COMPANY, DOCUMENTS_INTRO } from '@/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About',
  description: COMPANY.about[0],
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={`About ${COMPANY.shortName}`} title={COMPANY.tagline} summary={COMPANY.strapline} />
      <Section title="About RECS">
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-gray-700">
          {COMPANY.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>{COMPANY.clients}</p>
        </div>
      </Section>
      <Section title="Research & Evaluation" className="bg-gray-50">
        <p className="max-w-3xl text-lg leading-relaxed text-gray-700">{COMPANY.researchStrength}</p>
      </Section>
      <Section title="Credentials & Documents">
        <p className="max-w-3xl text-lg leading-relaxed text-gray-700">{DOCUMENTS_INTRO}</p>
        <Link
          href="/documents"
          className="mt-8 inline-flex items-center gap-2 border-b border-primary-900 pb-0.5 font-semibold text-primary-900 hover:border-secondary-500"
        >
          View and download documents <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </Section>
      <ValuesSection />
      <PartnersSection />
      <CtaBanner />
    </>
  );
}
