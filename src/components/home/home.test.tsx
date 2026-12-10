import { render, screen } from '@testing-library/react';
import ApproachSection from '@/components/home/ApproachSection';
import CountriesSection from '@/components/home/CountriesSection';
import ServicesSection from '@/components/home/ServicesSection';
import AboutSection from '@/components/home/AboutSection';
import HeroSection from '@/components/home/HeroSection';
import ImpactSection from '@/components/home/ImpactSection';
import PartnersSection from '@/components/home/PartnersSection';
import PublicationsSection from '@/components/home/PublicationsSection';
import SectorsSection from '@/components/home/SectorsSection';
import TeamSection from '@/components/home/TeamSection';
import { ARTICLES, COUNTRIES, PARTNERS, PRINCIPLES, SERVICES, STATS, TEAM } from '@/content';

describe('home sections', () => {
  it('hero has exactly one h1 and links to /about', () => {
    render(<HeroSection />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    for (const link of screen.getAllByRole('link', { name: /about us/i })) {
      expect(link).toHaveAttribute('href', '/about');
    }
  });

  it('about section has no video embed and links to /about', () => {
    const { container } = render(<AboutSection />);
    expect(container.querySelector('iframe')).toBeNull();
    expect(screen.queryByRole('button', { name: /play video/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /more about us/i })).toHaveAttribute('href', '/about');
  });

  it('sectors section links every sector and no missing PDF', () => {
    render(<SectorsSection />);
    for (const href of ['/sectors/health', '/sectors/education', '/sectors/agriculture', '/sectors/development']) {
      expect(screen.getAllByRole('link').some((l) => l.getAttribute('href') === href)).toBe(true);
    }
    expect(screen.queryByText(/company profile/i)).not.toBeInTheDocument();
  });

  it('publications show at most the 3 latest articles linking to /blog/<slug>', () => {
    const { container } = render(<PublicationsSection />);
    if (ARTICLES.length === 0) {
      expect(container).toBeEmptyDOMElement();
      return;
    }
    for (const a of ARTICLES.slice(0, 3)) {
      expect(screen.getByRole('link', { name: new RegExp(a.title) })).toHaveAttribute('href', `/blog/${a.slug}`);
    }
    for (const a of ARTICLES.slice(3)) expect(screen.queryByText(a.title)).not.toBeInTheDocument();
  });

  it.each([
    ['TeamSection', TeamSection, TEAM],
    ['PartnersSection', PartnersSection, PARTNERS],
    ['ImpactSection', ImpactSection, STATS],
  ] as const)('%s renders nothing while its content list is empty', (_name, Section, list) => {
    expect(list).toHaveLength(0);
    const { container } = render(<Section />);
    expect(container).toBeEmptyDOMElement();
  });

  it('services section links every service page', () => {
    render(<ServicesSection />);
    for (const s of SERVICES) {
      expect(screen.getByRole('link', { name: new RegExp(s.title) })).toHaveAttribute('href', `/services/${s.slug}`);
    }
  });

  it('countries section links every country without invented project counts', () => {
    render(<CountriesSection />);
    for (const c of COUNTRIES) {
      expect(screen.getByRole('link', { name: new RegExp(c.name) })).toHaveAttribute('href', `/countries/${c.slug}`);
    }
    expect(screen.queryByText(/active projects/i)).not.toBeInTheDocument();
  });

  it('approach section shows every principle', () => {
    render(<ApproachSection />);
    for (const p of PRINCIPLES) expect(screen.getByText(p.title)).toBeInTheDocument();
  });
});
