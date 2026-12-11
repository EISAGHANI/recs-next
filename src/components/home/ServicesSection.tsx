import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Database,
  Settings,
  ShieldCheck,
  Smartphone,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { SERVICES, SERVICES_INTRO } from '@/content';

/** Colour and icon for each service tile, following the RECS website brief. */
const TILE: Record<string, { color: string; tint: string; Icon: LucideIcon }> = {
  'fieldwork-management': { color: '#0e7c86', tint: '#e0f2f3', Icon: Settings },
  'market-research': { color: '#3a4aa8', tint: '#e7e9f6', Icon: BarChart3 },
  'social-policy-research': { color: '#8e3b8a', tint: '#f4e6f3', Icon: Users },
  'monitoring-evaluation-learning': { color: '#2e7d32', tint: '#e5f1e6', Icon: TrendingUp },
  'research-design-impact-evaluation': { color: '#d35400', tint: '#fcebdf', Icon: Target },
  'data-collection-analysis': { color: '#c0392b', tint: '#f9e3e1', Icon: Database },
  'quality-assurance-ethics': { color: '#1f4e79', tint: '#e2e9f2', Icon: ShieldCheck },
  'digital-surveys-data-solutions': { color: '#a67c00', tint: '#faf1dc', Icon: Smartphone },
};
const FALLBACK = { color: '#245a88', tint: '#eff6fc', Icon: BarChart3 };

export default function ServicesSection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 className="section-title">Our Services</h2>
          </div>
          <p className="max-w-md text-lg text-gray-600">{SERVICES_INTRO}</p>
        </div>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const { color, tint, Icon } = TILE[service.slug] ?? FALLBACK;
            return (
              <li key={service.slug} className="flex flex-col overflow-hidden rounded-2xl">
                <div className="flex min-h-32 flex-col justify-between p-5 text-white" style={{ backgroundColor: color }}>
                  <Icon size={30} strokeWidth={2.25} aria-hidden="true" />
                  <h3 className="mt-4 text-base font-bold uppercase leading-snug tracking-wide">{service.title}</h3>
                </div>
                <div className="mt-1 flex flex-1 flex-col p-5" style={{ backgroundColor: tint }}>
                  <p className="flex-1 text-sm leading-relaxed text-gray-700">{service.description}</p>
                  <Link
                    href={`/services#${service.slug}`}
                    aria-label={`More about ${service.title}`}
                    className="mt-4 self-end transition-transform hover:translate-x-1"
                    style={{ color }}
                  >
                    <ArrowRight size={20} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
