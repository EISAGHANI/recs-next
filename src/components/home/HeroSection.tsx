import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '@/content';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-600 pt-16 text-white">
      {/* Decorative squares echoing the RECS logo */}
      <div aria-hidden="true" className="pointer-events-none absolute right-8 top-28 hidden grid-cols-3 gap-3 opacity-80 md:grid">
        <span className="h-6 w-6 bg-white/20" />
        <span className="h-6 w-6 bg-primary-300/60" />
        <span className="h-6 w-6" />
        <span className="h-6 w-6" />
        <span className="h-10 w-10 bg-secondary-500" />
        <span className="h-6 w-6 bg-white/30" />
      </div>
      <div className="relative container mx-auto max-w-6xl px-4 py-24 md:py-36">
        <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-secondary-400">{COMPANY.name}</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">{COMPANY.tagline}</h1>
        <p className="mt-6 max-w-2xl text-lg text-primary-100 md:text-xl">{COMPANY.strapline}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full bg-secondary-500 px-7 py-3 font-semibold text-primary-900 transition hover:bg-secondary-400"
          >
            Our services <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border-2 border-white/70 px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-primary-900"
          >
            Talk to us
          </Link>
        </div>
      </div>
    </section>
  );
}
