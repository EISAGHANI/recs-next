import { PARTNERS } from '@/content';

export default function PartnersSection({ title = 'Organisations we work with' }: { title?: string }) {
  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">Our key partners</p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">{title}</h2>
        </div>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {PARTNERS.map((p) => (
            <li
              key={p.name}
              className="flex min-h-24 flex-col items-center justify-center rounded-xl bg-white p-4 text-center shadow-sm ring-1 ring-gray-100"
            >
              {p.short && <span className="text-lg font-bold tracking-wide text-primary-800">{p.short}</span>}
              <span className={p.short ? 'mt-1 text-xs text-gray-500' : 'font-semibold text-primary-800'}>{p.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
