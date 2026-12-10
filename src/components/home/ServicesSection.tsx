import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { iconFor } from '@/components/page/CardGrid';
import { SERVICES } from '@/content';

export default function ServicesSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">What we do</p>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">Our Services</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            High-quality research, data and advisory services across East and Southern Africa.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = iconFor(service.icon);
            return (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-xl bg-gray-50 p-8 transition hover:bg-white hover:shadow-md"
                >
                  <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100">
                    <Icon className="h-6 w-6 text-primary-600" aria-hidden="true" />
                  </span>
                  <h3 className="mb-3 text-xl font-bold text-gray-900 group-hover:text-primary-700">{service.title}</h3>
                  <p className="leading-relaxed text-gray-600">{service.summary}</p>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-12 text-center">
          <Link href="/services" className="inline-flex items-center gap-2 font-semibold text-primary-600 hover:text-primary-700">
            View all services <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
