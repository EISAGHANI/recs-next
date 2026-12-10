import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { pageMetadata } from '@/lib/seo';
import { COMPANY, JOBS } from '@/content';
import { formatDate } from '@/lib/utils';
import { openJobs } from './open-jobs';

// Re-check closing dates hourly so expired jobs disappear without a redeploy.
export const revalidate = 3600;

export const metadata = pageMetadata({
  title: 'Careers',
  description: `Work with ${COMPANY.name}: open positions for researchers, enumerators and consultants.`,
  path: '/careers',
});

export default function CareersPage() {
  const jobs = openJobs(JOBS, new Date());

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Work with us"
        summary="We are always looking for curious researchers, skilled enumerators and experienced consultants who want their work to make a difference."
      />
      <Section title="Open positions">
        {jobs.length === 0 ? (
          <div className="rounded-xl bg-gray-50 p-8 text-gray-700">
            <p className="text-lg font-semibold text-gray-900">No open positions right now.</p>
            <p className="mt-2">
              We still like to hear from talented people. Send your CV to{' '}
              <a href={`mailto:${COMPANY.careersEmail}`} className="font-semibold text-primary-700 underline">
                {COMPANY.careersEmail}
              </a>{' '}
              and we&apos;ll be in touch when a suitable role opens.
            </p>
          </div>
        ) : (
          <ul className="space-y-6">
            {jobs.map((job) => (
              <li key={`${job.title}-${job.closes}`} className="rounded-xl border border-gray-200 p-6">
                <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {job.type} · {job.location} · Closes {formatDate(new Date(`${job.closes}T00:00:00`))}
                </p>
                <p className="mt-4 text-gray-700">{job.description}</p>
                <a
                  href={`mailto:${COMPANY.careersEmail}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                  className="mt-4 inline-block rounded-full bg-primary-600 px-6 py-2 font-semibold text-white hover:bg-primary-700"
                >
                  Apply
                </a>
              </li>
            ))}
          </ul>
        )}
      </Section>
      <CtaBanner />
    </>
  );
}
