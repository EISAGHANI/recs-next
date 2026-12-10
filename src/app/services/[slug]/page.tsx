import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { SERVICES, getServiceBySlug } from '@/content';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServiceBySlug((await params).slug);
  if (!service) return {};
  return pageMetadata({ title: service.title, description: service.summary, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const service = getServiceBySlug((await params).slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero eyebrow="Services" title={service.title} summary={service.summary} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-6 text-lg leading-relaxed text-gray-700 lg:col-span-2">
            {service.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h2 className="pt-6 text-2xl font-bold text-gray-900">What you get</h2>
            <ul className="space-y-3">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 shrink-0 text-primary-600" size={20} aria-hidden="true" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="rounded-xl bg-gray-50 p-6">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Other services</h2>
            <ul className="space-y-2">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-primary-700 hover:underline">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
