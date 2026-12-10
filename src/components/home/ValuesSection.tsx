import { Compass, Gem, Leaf } from 'lucide-react';
import { COMPANY } from '@/content';

export default function ValuesSection() {
  return (
    <section className="bg-gray-50 py-20 md:py-28">
      <ul className="container mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 md:grid-cols-3">
        <li className="bento-card bg-primary-900 text-white md:col-span-2 md:row-span-2 md:p-10">
          <Compass className="mb-6 text-secondary-400" size={32} aria-hidden="true" />
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-secondary-400">Our Vision</h2>
          <p className="text-2xl font-medium leading-snug md:text-3xl">{COMPANY.vision}</p>
        </li>
        <li className="bento-card">
          <Gem className="mb-4 text-primary-500" size={24} aria-hidden="true" />
          <h2 className="mb-3 text-lg font-semibold text-primary-900">Our Values</h2>
          <p className="leading-relaxed text-gray-600">{COMPANY.values}</p>
        </li>
        <li className="bento-card border-secondary-500 bg-secondary-500/10">
          <Leaf className="mb-4 text-secondary-600" size={24} aria-hidden="true" />
          <h2 className="mb-3 text-lg font-semibold text-primary-900">Our Commitment</h2>
          <p className="text-xl font-medium leading-snug text-primary-900">{COMPANY.commitment}</p>
        </li>
      </ul>
    </section>
  );
}
