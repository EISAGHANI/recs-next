import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { COUNTRIES, PARTNERS, SECTORS, SERVICES } from '@/content';

/** "RECS at a glance": a bento summary built only from the site's own content. */
export default function AtAGlanceSection() {
  const methods = SERVICES.flatMap((s) => s.methods ?? []);
  const named = PARTNERS.filter((p) => p.short).map((p) => p.short);

  return (
    <section aria-labelledby="glance-title" className="bg-gray-50 py-14 md:py-28">
      <div className="container mx-auto max-w-6xl px-4">
        <p className="eyebrow">At a glance</p>
        <h2 id="glance-title" className="section-title mb-12 max-w-2xl">
          Rigorous methods, wide sector reach
        </h2>
        <ul className="grid auto-rows-[minmax(10rem,auto)] grid-cols-2 gap-4 md:grid-cols-4">
          <li className="bento-card flex flex-col justify-between bg-primary-900 text-white col-span-2 md:row-span-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary-400">Our methods</p>
              <p className="mt-4 text-2xl font-semibold leading-snug md:text-3xl">
                Quasi-experimental designs and impact evaluation
              </p>
            </div>
            <ul className="mt-8 hidden flex-wrap gap-2 md:flex">
              {methods.map((m) => (
                <li key={m} className="rounded-full border border-white/25 px-3 py-1 text-sm text-primary-100">
                  {m}
                </li>
              ))}
            </ul>
          </li>
          <li>
            <Link href="/services" className="bento-card-link flex h-full flex-col justify-between">
              <span className="flex items-start justify-between">
                <span className="text-4xl font-semibold text-primary-900 md:text-5xl">{SERVICES.length}</span>
                <ArrowUpRight size={20} className="text-gray-400" aria-hidden="true" />
              </span>
              <span className="mt-4 text-sm font-medium text-gray-700 md:text-base">Services across the evidence cycle</span>
            </Link>
          </li>
          <li>
            <Link href="/sectors" className="bento-card-link flex h-full flex-col justify-between">
              <span className="flex items-start justify-between">
                <span className="text-4xl font-semibold text-primary-900 md:text-5xl">{SECTORS.length}</span>
                <ArrowUpRight size={20} className="text-gray-400" aria-hidden="true" />
              </span>
              <span className="mt-4 text-sm font-medium text-gray-700 md:text-base">Sectors of expertise</span>
            </Link>
          </li>
          <li className="bento-card flex flex-col justify-between">
            <span className="text-4xl font-semibold text-primary-900 md:text-5xl">{COUNTRIES.length}</span>
            <span className="mt-4 text-sm font-medium text-gray-700 md:text-base">
              Registered offices: {COUNTRIES.map((c) => c.name).join(' and ')}
            </span>
          </li>
          <li className="bento-card flex flex-col justify-between border-secondary-500 bg-secondary-500/10">
            <span className="text-4xl font-semibold text-primary-900 md:text-5xl">{PARTNERS.length}</span>
            <span className="mt-4 text-sm font-medium text-gray-700 md:text-base">
              Key partners, including {named.join(', ')}
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
