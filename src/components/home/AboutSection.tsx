import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '@/content';

export default function AboutSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">Who we are</p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-gray-900 md:text-4xl lg:text-5xl">
            Reliable evidence for decisions that matter
          </h2>
          <p className="text-lg leading-relaxed text-gray-600">{COMPANY.description}</p>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-primary-600 px-6 py-3 font-semibold text-primary-600 transition hover:bg-primary-600 hover:text-white"
          >
            More about us <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-gray-200 shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80"
            alt="Research team planning fieldwork"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
