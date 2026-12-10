import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MapPin } from 'lucide-react';
import CaseStudyList from '@/components/page/CaseStudyList';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { CASE_STUDIES, COMPANY, COUNTRIES, getCountryBySlug } from '@/content';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const country = getCountryBySlug((await params).slug);
  if (!country) return {};
  return pageMetadata({ title: country.name, description: country.summary, path: `/countries/${country.slug}` });
}

export default async function CountryPage({ params }: Props) {
  const country = getCountryBySlug((await params).slug);
  if (!country) notFound();

  const caseStudies = CASE_STUDIES.filter((cs) => cs.country === country.slug);

  return (
    <>
      <PageHero
        eyebrow={`${country.flag} ${country.isHeadquarters ? 'Headquarters' : 'Country'}`}
        title={country.name}
        summary={country.summary}
        image={country.image}
      />
      <Section>
        <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-gray-700">
          {country.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {country.isHeadquarters && (
            <p className="flex items-start gap-3 rounded-xl bg-gray-50 p-5 text-base">
              <MapPin className="mt-0.5 shrink-0 text-primary-600" size={20} aria-hidden="true" />
              <span>
                <strong className="block text-gray-900">Head office</strong>
                {COMPANY.address}
              </span>
            </p>
          )}
        </div>
      </Section>
      {caseStudies.length > 0 && (
        <Section title={`Our work in ${country.name}`} className="bg-gray-50">
          <CaseStudyList items={caseStudies} />
        </Section>
      )}
      <CtaBanner />
    </>
  );
}
