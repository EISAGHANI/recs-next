import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { COUNTRIES } from '@/content';

export default function CountriesSection() {
  return (
    <section className="bg-gray-50 py-20 md:py-28">
      <div className="container mx-auto max-w-6xl px-4">
        <p className="eyebrow">Where we work</p>
        <h2 className="section-title mb-12">Two offices, one team</h2>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {COUNTRIES.map((c) => (
            <li key={c.slug}>
              <Link href={`/countries/${c.slug}`} className="bento-card-link group flex h-full flex-col gap-6">
                <span className="flex items-start justify-between">
                  <span className="text-4xl" aria-hidden="true">
                    {c.flag}
                  </span>
                  <ArrowUpRight size={20} className="text-gray-400 group-hover:text-primary-900" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-2xl font-semibold text-primary-900">{c.name}</span>
                  <span className="mt-2 flex items-start gap-2 text-gray-600">
                    <MapPin size={18} className="mt-1 shrink-0 text-secondary-600" aria-hidden="true" />
                    {c.office.address}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
