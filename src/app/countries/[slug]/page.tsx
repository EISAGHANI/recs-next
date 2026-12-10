import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MapPin } from 'lucide-react';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import TeamList from '@/components/page/TeamList';
import { COUNTRIES, TEAM_GROUP_TITLES, getCountryBySlug, teamFor } from '@/content';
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

  return (
    <>
      <PageHero eyebrow={`${country.flag} ${country.office.city} office`} title={country.name} summary={country.summary} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-6 text-lg leading-relaxed text-gray-700 lg:col-span-2">
            {country.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <aside className="h-fit rounded-xl bg-gray-50 p-6">
            <h2 className="mb-3 font-semibold text-gray-900">{country.office.city} office</h2>
            <p className="flex items-start gap-3 text-gray-700">
              <MapPin size={20} className="mt-0.5 shrink-0 text-primary-600" aria-hidden="true" />
              {country.office.address}
            </p>
          </aside>
        </div>
      </Section>
      <Section title={TEAM_GROUP_TITLES[country.team]} className="bg-gray-50">
        <TeamList members={teamFor(country.team)} />
      </Section>
      <CtaBanner />
    </>
  );
}
