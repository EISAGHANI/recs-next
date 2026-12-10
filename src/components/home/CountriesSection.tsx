import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { COUNTRIES } from '@/content';

export default function CountriesSection() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">Where we work</p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Two offices, one team</h2>
        </div>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {COUNTRIES.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/countries/${c.slug}`}
                className="group flex h-full gap-5 rounded-xl bg-white p-8 shadow-sm ring-1 ring-gray-100 transition hover:shadow-md"
              >
                <span className="text-5xl" aria-hidden="true">
                  {c.flag}
                </span>
                <span>
                  <span className="block text-2xl font-bold text-gray-900 group-hover:text-primary-700">{c.name}</span>
                  <span className="mt-2 flex items-start gap-2 text-gray-600">
                    <MapPin size={18} className="mt-1 shrink-0 text-primary-600" aria-hidden="true" />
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
