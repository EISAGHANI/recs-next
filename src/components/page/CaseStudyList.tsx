import type { CaseStudy } from '@/content/types';
import { COUNTRIES, SECTORS } from '@/content';

const sectorName = (slug: string) => SECTORS.find((s) => s.slug === slug)?.title ?? slug;
const countryName = (slug: string) => COUNTRIES.find((c) => c.slug === slug)?.name ?? slug;

export default function CaseStudyList({ items }: { items: CaseStudy[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {items.map((cs) => (
        <li key={cs.slug} id={cs.slug} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">
            {cs.client} · {sectorName(cs.sector)} · {countryName(cs.country)} · {cs.year}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-gray-900">{cs.title}</h3>
          <p className="mt-3 text-gray-700">{cs.summary}</p>
          {cs.outcomes.length > 0 && (
            <ul className="mt-4 list-disc space-y-1 pl-5 text-gray-700">
              {cs.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
