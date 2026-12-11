import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { PRIVACY_INTRO, PRIVACY_SECTIONS, PRIVACY_UPDATED } from '@/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description: PRIVACY_INTRO,
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" summary={PRIVACY_INTRO} />
      <Section>
        <div className="max-w-3xl text-gray-700">
          <p className="text-sm text-gray-500">Last updated: {PRIVACY_UPDATED}</p>
          {PRIVACY_SECTIONS.map((s) => (
            <section key={s.title} className="mt-10">
              <h2 className="text-2xl font-semibold text-primary-900">{s.title}</h2>
              {[s.paragraphs, s.items, s.after].map((block, i) =>
                !block ? null : i === 1 ? (
                  <ul key="items" className="mt-4 list-disc space-y-2 pl-6 leading-relaxed">
                    {block.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  block.map((p) => (
                    <p key={p} className="mt-4 leading-relaxed">
                      {p}
                    </p>
                  ))
                ),
              )}
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
