import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { CAREERS_INTRO, COMPANY } from '@/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Careers',
  description: CAREERS_INTRO,
  path: '/careers',
});

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Join our field and consultant roster." summary={CAREERS_INTRO} />
      <Section>
        <p className="text-lg text-gray-700">
          Send your CV to{' '}
          <a href={`mailto:${COMPANY.email}`} className="font-semibold text-primary-700 underline">
            {COMPANY.email}
          </a>
          .
        </p>
      </Section>
    </>
  );
}
