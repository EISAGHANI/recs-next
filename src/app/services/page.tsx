import { CheckCircle2 } from 'lucide-react';
import { iconFor } from '@/components/page/CardGrid';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { COMPANY, SERVICES, SERVICES_INTRO } from '@/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Services',
  description: SERVICES_INTRO,
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="What we do" title="Our Services" summary={SERVICES_INTRO} />
      <Section>
        <p className="mb-12 max-w-3xl text-lg leading-relaxed text-gray-700">{COMPANY.researchStrength}</p>
        <div className="grid gap-8 md:grid-cols-2">
          {SERVICES.map((s) => {
            const Icon = iconFor(s.icon);
            return (
              <article key={s.slug} id={s.slug} className="scroll-mt-24 rounded-xl border border-gray-200 p-8">
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h2 className="mb-3 text-2xl font-bold text-gray-900">{s.title}</h2>
                <p className="leading-relaxed text-gray-700">{s.description}</p>
                {s.methods && (
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {s.methods.map((m) => (
                      <li key={m} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-secondary-600" aria-hidden="true" />
                        {m}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
