import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '@/content';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-gray-200 bg-white pt-16">
      {/* Square motif echoing the RECS logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-32 hidden grid-cols-3 gap-2 md:grid lg:right-24"
      >
        <span className="h-8 w-8 bg-primary-100" />
        <span className="h-8 w-8 bg-primary-500" />
        <span className="h-8 w-8" />
        <span className="h-8 w-8" />
        <span className="h-8 w-8 bg-secondary-500" />
        <span className="h-8 w-8 bg-primary-900" />
      </div>
      <div className="relative container mx-auto max-w-6xl px-4 py-24 md:py-36">
        <p className="eyebrow">{COMPANY.name}</p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-primary-900 md:text-7xl">
          {COMPANY.tagline}
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-gray-600 md:text-xl">{COMPANY.strapline}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/services" className="btn-primary">
            Our services <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="btn-secondary">
            Talk to us
          </Link>
        </div>
      </div>
    </section>
  );
}
