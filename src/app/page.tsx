import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import SectorsSection from "@/components/home/SectorsSection";
import PublicationsSection from "@/components/home/PublicationsSection";
import ApproachSection from "@/components/home/ApproachSection";
import CountriesSection from "@/components/home/CountriesSection";
import TeamSection from "@/components/home/TeamSection";
import ImpactSection from "@/components/home/ImpactSection";
import PartnersSection from "@/components/home/PartnersSection";
import { COMPANY } from "@/content";
import { pageMetadata } from "@/lib/seo";

const homeTitle = `${COMPANY.name} | ${COMPANY.tagline}`;

export const metadata = {
  ...pageMetadata({ title: homeTitle, description: COMPANY.description, path: "/" }),
  title: { absolute: homeTitle },
};

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <SectorsSection />
      <PublicationsSection />
      <ApproachSection />
      <CountriesSection />
      <TeamSection />
      <ImpactSection />
      <PartnersSection />
    </div>
  );
}
