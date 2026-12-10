import Image from 'next/image';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { pageMetadata } from '@/lib/seo';
import { COMPANY, PARTNERS, PRINCIPLES, STATS, TEAM } from '@/content';

export const metadata = pageMetadata({
  title: 'About',
  description: COMPANY.description,
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={`About ${COMPANY.shortName}`} title={COMPANY.tagline} summary={COMPANY.description} />

      <Section title="Our approach">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p) => (
            <li key={p.title} className="rounded-xl bg-gray-50 p-6">
              <h3 className="text-lg font-semibold text-gray-900">{p.title}</h3>
              <p className="mt-2 text-gray-600">{p.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      {STATS.length > 0 && (
        <section className="bg-primary-700 py-16 text-white">
          <dl className="container mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 text-center md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="order-2 text-primary-100">{s.label}</dt>
                <dd className="text-4xl font-bold">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {TEAM.length > 0 && (
        <Section title="Our team">
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m) => (
              <li key={m.name}>
                {m.photo && (
                  <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-gray-100">
                    <Image src={m.photo.src} alt={m.photo.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                  </div>
                )}
                <h3 className="text-lg font-semibold text-gray-900">{m.name}</h3>
                <p className="text-primary-700">{m.role}</p>
                <p className="mt-2 text-sm text-gray-600">{m.bio}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {PARTNERS.length > 0 && (
        <Section title="Who we work with" className="bg-gray-50">
          <ul className="flex flex-wrap items-center gap-8">
            {PARTNERS.map((p) => (
              <li key={p.name} className="text-lg font-semibold text-gray-500">
                {p.logo ? <Image src={p.logo.src} alt={p.logo.alt} width={160} height={64} /> : p.name}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <CtaBanner />
    </>
  );
}
