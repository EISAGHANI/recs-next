import { iconFor } from '@/components/page/CardGrid';
import { SECTORS, SECTORS_INTRO } from '@/content';

export default function SectorsSection() {
  return (
    <section className="border-t border-gray-200 bg-white py-20 md:py-28">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Where we add value</p>
            <h2 className="section-title">Our Sector Expertise</h2>
          </div>
          <p className="max-w-md text-lg text-gray-600">{SECTORS_INTRO}</p>
        </div>
        <ul className="grid grid-cols-1 border-t border-gray-200 md:grid-cols-2">
          {SECTORS.map((sector, i) => {
            const Icon = iconFor(sector.icon);
            return (
              <li
                key={sector.slug}
                className="flex gap-5 border-b border-gray-200 py-8 md:odd:pr-10 md:even:border-l md:even:pl-10"
              >
                <span className="w-8 shrink-0 pt-1 text-sm font-medium tabular-nums text-gray-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="flex items-center gap-3 text-lg font-semibold text-primary-900">
                    <Icon size={20} className="text-primary-500" aria-hidden="true" />
                    {sector.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-gray-600">{sector.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
