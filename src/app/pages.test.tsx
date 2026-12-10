import { render, screen, within } from '@testing-library/react';
import AboutPage from './about/page';
import ContactPage from './contact/page';
import SectorsPage from './sectors/page';
import ServicesPage from './services/page';
import TeamPage from './team/page';
import { ASSOCIATE_NETWORK, CAREERS_INTRO, COMPANY, PARTNERS, SECTORS, SERVICES, TEAM } from '@/content';

describe('pages', () => {
  it('/services lists every service with an anchor and the impact evaluation methods', () => {
    const { container } = render(<ServicesPage />);
    for (const s of SERVICES) {
      const section = container.querySelector(`#${s.slug}`);
      expect(section).not.toBeNull();
      expect(within(section as HTMLElement).getByRole('heading', { name: s.title })).toBeInTheDocument();
    }
    expect(screen.getByText('Regression Discontinuity Design')).toBeInTheDocument();
  });

  it('/sectors lists every sector with an anchor', () => {
    const { container } = render(<SectorsPage />);
    for (const s of SECTORS) expect(container.querySelector(`#${s.slug}`)).not.toBeNull();
  });

  it('/team shows every member grouped, and the associate network', () => {
    render(<TeamPage />);
    for (const title of ['Leadership', 'Pakistan: Core Team', 'Kenya Team']) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    }
    for (const m of TEAM) expect(screen.getByRole('heading', { name: m.name })).toBeInTheDocument();
    expect(screen.getByText(ASSOCIATE_NETWORK)).toBeInTheDocument();
  });

  it('/about shows the about text, vision, values, commitment and partners', () => {
    render(<AboutPage />);
    for (const p of COMPANY.about) expect(screen.getByText(p)).toBeInTheDocument();
    expect(screen.getByText(COMPANY.researchStrength)).toBeInTheDocument();
    expect(screen.getByText(COMPANY.vision)).toBeInTheDocument();
    expect(screen.getByText(COMPANY.commitment)).toBeInTheDocument();
    for (const p of PARTNERS) expect(screen.getByText(p.name)).toBeInTheDocument();
  });

  it('/contact shows both offices, phones and emails', () => {
    const { container } = render(<ContactPage />);
    for (const o of COMPANY.offices) expect(container.textContent).toContain(o.address);
    expect(screen.getByRole('link', { name: '+92 345 5002237' })).toHaveAttribute('href', 'tel:+923455002237');
    expect(screen.getByRole('link', { name: '+92 305 5502674' })).toHaveAttribute('href', 'tel:+923055502674');
    for (const e of COMPANY.emails) {
      expect(screen.getAllByRole('link', { name: e })[0]).toHaveAttribute('href', `mailto:${e}`);
    }
  });
});

describe('/careers', () => {
  it('shows the roster heading, intro and form', async () => {
    const { default: CareersPage } = await import('@/app/careers/page');
    render(<CareersPage />);
    expect(screen.getByRole('heading', { level: 1, name: /join our field and consultant roster/i })).toBeInTheDocument();
    expect(screen.getByText(CAREERS_INTRO)).toBeInTheDocument();
    expect(screen.getByLabelText(/upload your cv/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
  });
});
