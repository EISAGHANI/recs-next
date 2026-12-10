import { render, screen, within } from '@testing-library/react';
import AboutSection from '@/components/home/AboutSection';
import CountriesSection from '@/components/home/CountriesSection';
import HeroSection from '@/components/home/HeroSection';
import PartnersSection from '@/components/home/PartnersSection';
import SectorsSection from '@/components/home/SectorsSection';
import ServicesSection from '@/components/home/ServicesSection';
import TeamSection from '@/components/home/TeamSection';
import ValuesSection from '@/components/home/ValuesSection';
import { COMPANY, PARTNERS, SECTORS, SERVICES } from '@/content';

describe('home sections', () => {
  it('hero shows the brief headline as the only h1, with the strapline and calls to action', () => {
    render(<HeroSection />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Turning Evidence into Action');
    expect(screen.getByText(COMPANY.strapline)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /our services/i })).toHaveAttribute('href', '/services');
    expect(screen.getByRole('link', { name: /talk to us/i })).toHaveAttribute('href', '/contact');
  });

  it('intro shows the three intro paragraphs and links to /about', () => {
    render(<AboutSection />);
    for (const p of COMPANY.intro) expect(screen.getByText(p)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /about recs/i })).toHaveAttribute('href', '/about');
  });

  it('services section shows all eight services with their descriptions', () => {
    render(<ServicesSection />);
    expect(screen.getByRole('heading', { name: 'Our Services' })).toBeInTheDocument();
    for (const s of SERVICES) {
      const card = screen.getByRole('heading', { name: s.title }).closest('li')!;
      expect(within(card).getByText(s.description)).toBeInTheDocument();
      expect(within(card).getByRole('link')).toHaveAttribute('href', `/services#${s.slug}`);
    }
  });

  it('sectors section shows all eight sectors', () => {
    render(<SectorsSection />);
    expect(screen.getByRole('heading', { name: 'Our Sector Expertise' })).toBeInTheDocument();
    for (const s of SECTORS) {
      expect(screen.getByRole('heading', { name: s.title })).toBeInTheDocument();
      expect(screen.getByText(s.description)).toBeInTheDocument();
    }
  });

  it('values section shows vision, values and commitment', () => {
    render(<ValuesSection />);
    expect(screen.getByText(COMPANY.vision)).toBeInTheDocument();
    expect(screen.getByText(COMPANY.values)).toBeInTheDocument();
    expect(screen.getByText(COMPANY.commitment)).toBeInTheDocument();
  });

  it('partners section lists all ten partners', () => {
    render(<PartnersSection />);
    expect(screen.getByRole('heading', { name: 'Organisations we work with' })).toBeInTheDocument();
    for (const p of PARTNERS) expect(screen.getByText(p.name)).toBeInTheDocument();
  });

  it('team section introduces the founder and links to the team page', () => {
    render(<TeamSection />);
    expect(screen.getByText('Imtiaz Ayub')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /meet the team/i })).toHaveAttribute('href', '/team');
  });

  it('countries section links both offices', () => {
    render(<CountriesSection />);
    expect(screen.getByRole('link', { name: /pakistan/i })).toHaveAttribute('href', '/countries/pakistan');
    expect(screen.getByRole('link', { name: /kenya/i })).toHaveAttribute('href', '/countries/kenya');
    expect(screen.getByText(/Islamabad/)).toBeInTheDocument();
    expect(screen.getByText(/Nairobi/)).toBeInTheDocument();
  });
});
