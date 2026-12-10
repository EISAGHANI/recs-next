import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TEAM_INTRO, teamFor } from '@/content';

export default function TeamSection() {
  const founder = teamFor('leadership')[0];
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">Our team</p>
          <h2 className="mb-6 text-3xl font-bold text-gray-900 md:text-4xl">Senior expertise, strong field skills</h2>
          <p className="text-lg leading-relaxed text-gray-700">{TEAM_INTRO}</p>
          <Link href="/team" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary-700 hover:underline">
            Meet the team <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        {founder && (
          <figure className="rounded-2xl bg-primary-50 p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary-700">{founder.role}</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">{founder.name}</p>
            <p className="mt-4 leading-relaxed text-gray-700">{founder.bio}</p>
          </figure>
        )}
      </div>
    </section>
  );
}
