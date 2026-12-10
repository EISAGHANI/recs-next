import CountriesSection from '@/components/home/CountriesSection';
import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import { SECTORS_INTRO } from '@/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Countries',
  description: 'RECS is registered in Pakistan and Kenya, with offices in Islamabad and Nairobi.',
  path: '/countries',
});

export default function CountriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Where we work"
        title="Countries"
        summary={`RECS is registered in Pakistan and Kenya, with offices in Islamabad and Nairobi. ${SECTORS_INTRO}`}
      />
      <CountriesSection />
      <CtaBanner />
    </>
  );
}
