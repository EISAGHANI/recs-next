import { PARTNERS } from '@/content';

export default function PartnersSection({ title = 'Organisations we work with' }: { title?: string }) {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto max-w-6xl px-4">
        <p className="eyebrow">Our key partners</p>
        <h2 className="section-title mb-12">{title}</h2>
        <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-gray-200 md:grid-cols-5">
          {PARTNERS.map((p) => (
            <li
              key={p.name}
              className="-mb-px -mr-px flex min-h-28 flex-col items-center justify-center border-b border-r border-gray-200 p-5 text-center"
            >
              {p.short && <span className="text-lg font-semibold tracking-wide text-primary-900">{p.short}</span>}
              <span className={p.short ? 'mt-1 text-xs text-gray-500' : 'text-sm font-semibold text-primary-900'}>
                {p.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
