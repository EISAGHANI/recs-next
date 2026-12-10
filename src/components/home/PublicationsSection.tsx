import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ARTICLES } from '@/content';
import { formatMonthYear } from '@/lib/utils';

export default function PublicationsSection() {
  const latest = ARTICLES.slice(0, 3);
  if (latest.length === 0) return null;

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">Insights</p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Latest publications</h2>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-2 font-semibold text-primary-700 hover:underline">
            All insights <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid gap-8 md:grid-cols-3">
          {latest.map((a) => (
            <li key={a.slug}>
              <Link href={`/blog/${a.slug}`} className="group block">
                <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-xl bg-gray-100">
                  <Image
                    src={a.image.src}
                    alt={a.image.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition group-hover:scale-105"
                  />
                </div>
                <p className="text-sm text-gray-500">
                  {formatMonthYear(a.date)} · {a.location}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-gray-900 group-hover:text-primary-700">{a.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
