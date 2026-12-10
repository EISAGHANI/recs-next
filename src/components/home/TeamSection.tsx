import Image from 'next/image';
import Link from 'next/link';
import { TEAM } from '@/content';

export default function TeamSection() {
  if (TEAM.length === 0) return null;

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">Our team</p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Meet our leadership</h2>
        </div>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.slice(0, 4).map((m) => (
            <li key={m.name} className="text-center">
              {m.photo && (
                <div className="relative mx-auto mb-4 aspect-square w-48 overflow-hidden rounded-full bg-gray-200">
                  <Image src={m.photo.src} alt={m.photo.alt} fill sizes="192px" className="object-cover" />
                </div>
              )}
              <h3 className="text-lg font-semibold text-gray-900">{m.name}</h3>
              <p className="text-primary-700">{m.role}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link href="/about" className="font-semibold text-primary-700 hover:underline">
            Meet the whole team
          </Link>
        </div>
      </div>
    </section>
  );
}
