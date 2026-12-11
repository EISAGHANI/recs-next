import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { iconFor } from '@/components/page/CardGrid';
import { COMPANY, SECTORS, SECTORS_INTRO } from '@/content';
import type { Sector } from '@/content/types';

function SectorItem({ sector }: { sector: Sector }) {
  const Icon = iconFor(sector.icon);
  return (
    <li className="flex items-center gap-5 sm:items-start">
      <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-primary-900/60 bg-primary-50 text-primary-900">
        <Icon size={22} aria-hidden="true" />
      </span>
      <div>
        <h3 className="text-lg font-semibold text-gray-900">{sector.title}</h3>
        <p className="mt-1 hidden leading-relaxed text-gray-600 sm:block">{sector.description}</p>
      </div>
    </li>
  );
}

export default function SectorsSection() {
  const half = Math.ceil(SECTORS.length / 2);
  const left = SECTORS.slice(0, half);
  const right = SECTORS.slice(half);
  return (
    <section className="border-t border-gray-200 bg-white py-14 md:py-28">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Where we add value</p>
            <h2 className="section-title">Our Sector Expertise</h2>
          </div>
          <p className="max-w-md text-lg text-gray-600">{SECTORS_INTRO}</p>
        </div>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_minmax(0,20rem)_1fr] lg:gap-12">
          <ul className="space-y-10">
            {left.map((s) => (
              <SectorItem key={s.slug} sector={s} />
            ))}
          </ul>
          {/* Centre panel: a field photo can replace this graphic later. */}
          <div
            aria-hidden="true"
            className="relative hidden aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-primary-900 via-primary-800 to-primary-600 p-8 text-white lg:flex lg:flex-col lg:justify-between"
          >
            <div className="grid w-max grid-cols-3 gap-2">
              <span className="h-5 w-5 bg-white/25" />
              <span className="h-5 w-5 bg-primary-300/70" />
              <span className="h-5 w-5" />
              <span className="h-5 w-5" />
              <span className="h-8 w-8 bg-secondary-500" />
              <span className="h-5 w-5 bg-white/40" />
            </div>
            <p className="text-2xl font-bold leading-snug">{COMPANY.commitment}</p>
          </div>
          <ul className="space-y-10">
            {right.map((s) => (
              <SectorItem key={s.slug} sector={s} />
            ))}
          </ul>
        </div>
        <Link
          href="/sectors"
          className="mt-10 inline-flex items-center gap-2 border-b border-primary-900 pb-0.5 font-semibold text-primary-900 hover:border-secondary-500"
        >
          Explore our sectors <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
