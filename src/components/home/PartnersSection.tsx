import { PARTNERS } from '@/content';

export default function PartnersSection({ title = 'Organisations we work with' }: { title?: string }) {
  return (
    <section className="bg-white py-14 md:py-28">
      <div className="container mx-auto max-w-6xl px-4">
        <p className="eyebrow">Our key partners</p>
        <h2 className="section-title mb-12">{title}</h2>
        <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-gray-200 md:grid-cols-3 lg:grid-cols-5">
          {PARTNERS.map((p) => {
            const mark = p.wordmark ?? { text: p.short ?? p.name, color: '#1f4b70', sub: p.short ? p.name : undefined };
            const nameShown = mark.text === p.name || mark.sub === p.name;
            return (
              <li
                key={p.name}
                className="-mb-px -mr-px flex min-h-28 flex-col items-center justify-center border-b border-r border-gray-200 px-3 py-5 text-center"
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
