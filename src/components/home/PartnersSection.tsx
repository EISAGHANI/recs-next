import Image from 'next/image';
import { PARTNERS } from '@/content';

export default function PartnersSection() {
  if (PARTNERS.length === 0) return null;

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">Partners</p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Who we work with</h2>
        </div>
        <ul className="flex flex-wrap items-center justify-center gap-10">
          {PARTNERS.map((p) => (
            <li key={p.name} className="text-xl font-semibold text-gray-500">
              {p.logo ? <Image src={p.logo.src} alt={p.logo.alt} width={160} height={64} /> : p.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
