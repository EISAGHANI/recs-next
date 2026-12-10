import Image from 'next/image';
import type { ImageRef } from '@/components/page/CardGrid';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  summary: string;
  image?: ImageRef;
}

/** Banner at the top of every inner page. Renders the page's only <h1>. */
export default function PageHero({ eyebrow, title, summary, image }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-gray-200 bg-gray-50 pt-16">
      {image && (
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover opacity-10" />
      )}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-10 right-10 hidden grid-cols-2 gap-2 md:grid lg:right-24">
        <span className="h-6 w-6 bg-primary-500" />
        <span className="h-6 w-6" />
        <span className="h-6 w-6 bg-primary-900" />
        <span className="h-6 w-6 bg-secondary-500" />
      </div>
      <div className="relative container mx-auto max-w-6xl px-4 py-20 md:py-28">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-primary-900 md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 md:text-xl">{summary}</p>
      </div>
    </section>
  );
}
