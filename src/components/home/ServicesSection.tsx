import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { iconFor } from '@/components/page/CardGrid';
import { SERVICES, SERVICES_INTRO } from '@/content';

export default function ServicesSection() {
  return (
    <section className="bg-gray-50 py-20 md:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">What we do</p>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">Our Services</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">{SERVICES_INTRO}</p>
        </div>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = iconFor(service.icon);
            return (
              <li key={service.slug} className="flex flex-col rounded-xl border-t-4 border-primary-500 bg-white p-6 shadow-sm">
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-900">{service.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-gray-600">{service.description}</p>
                <Link
                  href={`/services#${service.slug}`}
                  aria-label={`More about ${service.title}`}
                  className="mt-4 inline-flex text-primary-600 hover:text-primary-800"
                >
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
