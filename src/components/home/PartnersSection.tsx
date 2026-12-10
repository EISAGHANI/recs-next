import { PARTNERS } from '@/content';

export default function PartnersSection({ title = 'Organisations we work with' }: { title?: string }) {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">Our key partners</p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">{title}</h2>
        </div>
        <ul className="grid grid-cols-2 border-l border-t border-gray-200 md:grid-cols-3 lg:grid-cols-5">
          {PARTNERS.map((p) => {
            const mark = p.wordmark ?? { text: p.short ?? p.name, color: '#1f4b70', sub: p.short ? p.name : undefined };
            const nameShown = mark.text === p.name || mark.sub === p.name;
            return (
              <li
                key={p.name}
                className="flex min-h-28 flex-col items-center justify-center border-b border-r border-gray-200 bg-[#f7f9fc] px-3 py-5 text-center"
              >
                {!nameShown && <span className="sr-only">{p.name}</span>}
                <span aria-hidden={!nameShown || undefined} className="flex flex-col items-center">
                  <span
                    className="text-sm font-bold uppercase leading-tight tracking-wide md:text-base"
                    style={{ color: mark.color }}
                  >
                    {mark.text}
                  </span>
                  {mark.sub && <span className="mt-1 text-[11px] leading-tight text-gray-500">{mark.sub}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
