import { iconFor } from '@/components/page/CardGrid';
import { SECTORS, SECTORS_INTRO } from '@/content';

export default function SectorsSection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">Where we add value</p>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">Our Sector Expertise</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">{SECTORS_INTRO}</p>
        </div>
        <ul className="grid grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-2">
          {SECTORS.map((sector) => {
            const Icon = iconFor(sector.icon);
            return (
              <li key={sector.slug} className="flex gap-5">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-primary-200 text-primary-700">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{sector.title}</h3>
                  <p className="mt-1 leading-relaxed text-gray-600">{sector.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
