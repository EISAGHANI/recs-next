import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { iconFor } from '@/components/page/CardGrid';
import { SECTORS } from '@/content';

export default function SectorsSection() {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">Sectors</p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-gray-900 md:text-4xl lg:text-5xl">Our Sectors</h2>
          <p className="text-lg leading-relaxed text-gray-600">
            Our work is structured into four key sectors: health, education, agriculture and development. Our data
            collection service spans many more.
          </p>
          <Link
            href="/sectors"
            className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-primary-600 px-6 py-3 font-semibold text-primary-600 transition hover:bg-primary-600 hover:text-white"
          >
            Explore our sectors <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {SECTORS.map((sector) => {
            const Icon = iconFor(sector.icon);
            return (
              <li key={sector.slug}>
                <Link
                  href={`/sectors/${sector.slug}`}
                  className="flex h-full flex-col rounded-xl bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <Icon className="mb-4 text-primary-600" size={28} aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-gray-900">{sector.title}</h3>
                  <p className="mt-2 text-gray-600">{sector.summary}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
