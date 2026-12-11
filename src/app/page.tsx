import HeroSection from "@/components/home/HeroSection";
import AtAGlanceSection from "@/components/home/AtAGlanceSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import SectorsSection from "@/components/home/SectorsSection";
import ValuesSection from "@/components/home/ValuesSection";
import TeamSection from "@/components/home/TeamSection";
import PartnersSection from "@/components/home/PartnersSection";
import CountriesSection from "@/components/home/CountriesSection";
import { COMPANY } from "@/content";
import { pageMetadata } from "@/lib/seo";

const homeTitle = `${COMPANY.shortName} | ${COMPANY.tagline}`;

export const metadata = {
  ...pageMetadata({ title: homeTitle, description: COMPANY.strapline, path: "/" }),
  title: { absolute: homeTitle },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <AtAGlanceSection />
      <AboutSection />
      <ServicesSection />
      <SectorsSection />
      <div className="hidden md:block">
        <ValuesSection />
      </div>
      <TeamSection />
      <PartnersSection />
      <CountriesSection />
    </>
  );
}
