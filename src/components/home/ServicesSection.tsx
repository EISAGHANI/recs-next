import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { iconFor } from '@/components/page/CardGrid';
import { SERVICES, SERVICES_INTRO } from '@/content';
import { cn } from '@/lib/utils';

/** Bento layout: the first service is a wide feature tile; the rest fill a three-column grid. */
function spanFor(i: number) {
  return i === 0 ? 'sm:col-span-2' : '';
}

export default function ServicesSection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 className="section-title">Our Services</h2>
          </div>
          <p className="max-w-md text-lg text-gray-600">{SERVICES_INTRO}</p>
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = iconFor(service.icon);
            const featured = i === 0;
            return (
              <li
                key={service.slug}
                className={cn(
                  'bento-card group relative flex flex-col transition-colors hover:border-primary-300',
                  featured && 'bg-gray-50',
                  spanFor(i),
                )}
              >
                <span
                  className={cn(
                    'mb-6 inline-flex items-center justify-center rounded-xl text-primary-700',
                    featured ? 'h-14 w-14 bg-secondary-500/20' : 'h-11 w-11 bg-primary-50',
                  )}
                >
                  <Icon size={featured ? 28 : 22} aria-hidden="true" />
                </span>
                <h3 className={cn('font-semibold text-primary-900', featured ? 'text-2xl md:text-3xl' : 'text-xl')}>
                  {service.title}
                </h3>
                <p className={cn('mt-3 flex-1 leading-relaxed text-gray-600', featured ? 'max-w-xl text-lg' : '')}>
                  {service.description}
                </p>
                <Link
                  href={`/services#${service.slug}`}
                  aria-label={`More about ${service.title}`}
                  className="mt-6 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-primary-700 transition-colors after:absolute after:inset-0 group-hover:border-primary-900 group-hover:bg-primary-900 group-hover:text-white"
                >
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
