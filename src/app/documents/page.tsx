import CtaBanner from '@/components/page/CtaBanner';
import DocumentList from '@/components/page/DocumentList';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import { DOCUMENT_GROUP_TITLES, DOCUMENTS_INTRO, documentsFor } from '@/content';
import type { DocumentGroup } from '@/content/types';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Credentials & Documents',
  description: DOCUMENTS_INTRO,
  path: '/documents',
});

const GROUPS: DocumentGroup[] = ['registration', 'policies', 'recommendations'];

export default function DocumentsPage() {
  return (
    <>
      <PageHero eyebrow="Credentials" title="Credentials & Documents" summary={DOCUMENTS_INTRO} />
      {GROUPS.map((group, i) => (
        <Section key={group} title={DOCUMENT_GROUP_TITLES[group]} className={i % 2 === 1 ? 'bg-gray-50' : undefined}>
          <DocumentList documents={documentsFor(group)} />
        </Section>
      ))}
      <CtaBanner />
    </>
  );
}
