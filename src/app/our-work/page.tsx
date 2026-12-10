import Link from 'next/link';
import CaseStudyList from '@/components/page/CaseStudyList';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { CASE_STUDIES } from '@/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Our Work',
  description: 'Selected research, evaluation and implementation projects across East and Southern Africa.',
  path: '/our-work',
});

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Projects and case studies"
        summary="A selection of the research, evaluation and implementation work we have delivered with our partners."
      />
      <Section>
        {CASE_STUDIES.length === 0 ? (
          <div className="rounded-xl bg-gray-50 p-8 text-gray-700">
            <p className="text-lg font-semibold text-gray-900">Case studies coming soon.</p>
            <p className="mt-2">
              Want to know whether we have done work like yours?{' '}
              <Link href="/contact" className="font-semibold text-primary-700 underline">
                Get in touch
              </Link>
              .
            </p>
          </div>
        ) : (
          <CaseStudyList items={CASE_STUDIES} />
        )}
      </Section>
      <CtaBanner />
    </>
  );
}
