import Image from 'next/image';
import Link from 'next/link';
import {
  Activity,
  Apple,
  ArrowRight,
  BarChart3,
  ClipboardList,
  CloudRain,
  Database,
  Droplet,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Landmark,
  Scale,
  ShieldCheck,
  Smartphone,
  Store,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from '@/content/types';

export interface ImageRef {
  src: string;
  alt: string;
}

const ICONS: Record<IconName, LucideIcon> = {
  'clipboard-list': ClipboardList,
  store: Store,
  landmark: Landmark,
  activity: Activity,
  flask: FlaskConical,
  database: Database,
  'shield-check': ShieldCheck,
  smartphone: Smartphone,
  'graduation-cap': GraduationCap,
  'heart-pulse': HeartPulse,
  apple: Apple,
  droplet: Droplet,
  'bar-chart': BarChart3,
  scale: Scale,
  users: Users,
  'cloud-rain': CloudRain,
};

export function iconFor(name: IconName): LucideIcon {
  return ICONS[name];
}

export interface CardGridItem {
  href: string;
  title: string;
  summary: string;
  icon?: IconName;
  image?: ImageRef;
  meta?: string;
}

export default function CardGrid({ items }: { items: CardGridItem[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon ? iconFor(item.icon) : null;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-colors hover:border-primary-300 hover:bg-primary-50/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
            >
              {item.image && (
                <div className="relative aspect-[16/9] bg-gray-100">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6 md:p-8">
                {Icon && (
                  <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                )}
                {item.meta && <p className="mb-2 text-sm text-gray-500">{item.meta}</p>}
                <h3 className="mb-2 text-xl font-semibold text-primary-900">{item.title}</h3>
                <p className="flex-1 text-gray-600">{item.summary}</p>
                <span className="mt-4 inline-flex items-center text-sm font-semibold text-primary-900">
                  Learn more <ArrowRight size={16} className="ml-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
