import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import RosterForm from '@/components/ui/RosterForm';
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
        <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-md ring-1 ring-gray-100">
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Register your details</h2>
          <p className="mb-6 text-gray-600">
            All fields are required. Your details go to {COMPANY.email} and are used only to contact you about RECS
            studies.
          </p>
          <RosterForm />
        </div>
      </Section>
    </>
  );
}
