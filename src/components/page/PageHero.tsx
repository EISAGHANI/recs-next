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
    <section className="relative overflow-hidden bg-gray-900 pt-16 text-white">
      {image && (
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover opacity-30" />
      )}
      <div className="relative container mx-auto max-w-6xl px-4 py-20 md:py-28">
        {eyebrow && (
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-300">{eyebrow}</p>
        )}
        <h1 className="max-w-3xl text-4xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-gray-200 md:text-xl">{summary}</p>
      </div>
    </section>
  );
}
