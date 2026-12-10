import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import CaseStudyList from '@/components/page/CaseStudyList';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { CASE_STUDIES, SECTORS, getSectorBySlug } from '@/content';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SECTORS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const sector = getSectorBySlug((await params).slug);
  if (!sector) return {};
  return pageMetadata({ title: sector.title, description: sector.summary, path: `/sectors/${sector.slug}` });
}

export default async function SectorPage({ params }: Props) {
  const sector = getSectorBySlug((await params).slug);
  if (!sector) notFound();

  const caseStudies = CASE_STUDIES.filter((cs) => cs.sector === sector.slug);

  return (
    <>
      <PageHero eyebrow="Sectors" title={sector.title} summary={sector.summary} image={sector.image} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6 text-lg leading-relaxed text-gray-700">
            {sector.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div>
            <h2 className="mb-4 text-2xl font-bold text-gray-900">Focus areas</h2>
            <ul className="space-y-3">
              {sector.focusAreas.map((f) => (
                <li key={f} className="flex items-start gap-3 text-gray-700">
                  <CheckCircle2 className="mt-1 shrink-0 text-primary-600" size={20} aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      {caseStudies.length > 0 && (
        <Section title={`Our work in ${sector.title.toLowerCase()}`} className="bg-gray-50">
          <CaseStudyList items={caseStudies} />
        </Section>
      )}
      <CtaBanner />
    </>
  );
}
