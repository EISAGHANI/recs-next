import Link from 'next/link';
import { COUNTRIES } from '@/content';

export default function CountriesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">Countries</p>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">Where We Work</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">Making a difference across East and Southern Africa.</p>
        </div>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COUNTRIES.map((country) => (
            <li key={country.slug}>
              <Link
                href={`/countries/${country.slug}`}
                className="group block h-full rounded-xl border border-gray-200 bg-gray-50 p-6 text-center transition hover:border-primary-500 hover:shadow-md"
              >
                <span className="mb-4 block text-5xl" aria-hidden="true">
                  {country.flag}
                </span>
                <h3 className="mb-2 text-xl font-bold text-gray-900 group-hover:text-primary-600">{country.name}</h3>
                <p className="text-sm text-gray-600">{country.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
