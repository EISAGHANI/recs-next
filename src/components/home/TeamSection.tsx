import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TEAM_INTRO, teamFor } from '@/content';

export default function TeamSection() {
  const founder = teamFor('leadership')[0];
  return (
    <section className="bg-white py-14 md:py-28">
      <div className="container mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-4 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Our team</p>
          <h2 className="section-title mb-6">Senior expertise, strong field skills</h2>
          <p className="text-lg leading-relaxed text-gray-600">{TEAM_INTRO}</p>
          <Link
            href="/team"
            className="mt-8 inline-flex items-center gap-2 border-b border-primary-900 pb-0.5 font-semibold text-primary-900 hover:border-secondary-500"
          >
            Meet the team <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {founder && (
          <figure className="bento-card bg-gray-50 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-700">{founder.role}</p>
            <p className="mt-2 text-2xl font-semibold text-primary-900">{founder.name}</p>
            <p className="mt-4 leading-relaxed text-gray-600">{founder.bio}</p>
            {founder.education && (
              <p className="mt-6 border-t border-gray-200 pt-5 text-sm leading-relaxed text-gray-600">
                <span className="font-semibold text-primary-900">Education:</span> {founder.education}
              </p>
            )}
          </figure>
        )}
      </div>
    </section>
  );
}
