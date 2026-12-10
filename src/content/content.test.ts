import { slugify } from '@/lib/utils';
import {
  COMPANY,
  COUNTRIES,
  PARTNERS,
  SECTORS,
  SERVICES,
  TEAM,
  getCountryBySlug,
  teamFor,
} from '@/content';

describe('company (from RECS website brief)', () => {
  it('uses the real company identity and contacts', () => {
    expect(COMPANY.name).toBe('Research Evaluation and Consultancy Services');
    expect(COMPANY.shortName).toBe('RECS');
    expect(COMPANY.tagline).toBe('Turning Evidence into Action');
    expect(COMPANY.email).toBe('info@recs.network');
    expect(COMPANY.emails).toEqual(['info@recs.network', 'imtiaz@recs.network']);
    expect(COMPANY.phones).toEqual(['+92 345 5002237', '+92 305 5502674']);
  });

  it('has the Islamabad and Nairobi offices', () => {
    expect(COMPANY.offices).toEqual([
      { country: 'Pakistan', city: 'Islamabad', address: '641 Block A, Top City-1, Islamabad, Pakistan' },
      { country: 'Kenya', city: 'Nairobi', address: 'Ojijo Plaza, Ojijo Road, Westlands, Nairobi, Kenya. P.O. Box 54, 00618' },
    ]);
  });

  it('carries vision, values and commitment', () => {
    expect(COMPANY.vision).toMatch(/^To be a trusted and recognised leader in research, evaluation and consultancy/);
    expect(COMPANY.values).toMatch(/integrity, independence, transparency/);
    expect(COMPANY.commitment).toBe('Development that respects people and nature.');
  });

  it('contains nothing from the unrelated Zambian company', () => {
    const all = JSON.stringify({ COMPANY, SERVICES, SECTORS, COUNTRIES, TEAM, PARTNERS });
    expect(all).not.toMatch(/Zambia|Lusaka|RECSr|Rwanda|Chitimukulu|unsplash/i);
  });
});

describe('services', () => {
  it('lists the eight services in the brief, in order', () => {
    expect(SERVICES.map((s) => s.title)).toEqual([
      'Fieldwork Management',
      'Market Research',
      'Social & Policy Research',
      'Monitoring, Evaluation & Learning',
      'Research Design & Impact Evaluation',
      'Data Collection & Analysis',
      'Quality Assurance & Ethics',
      'Digital Surveys & Data Solutions',
    ]);
  });

  it('keeps the NIH ethics registration on Quality Assurance & Ethics', () => {
    const qa = SERVICES.find((s) => s.slug === 'quality-assurance-ethics');
    expect(qa?.description).toContain('National Institute of Health (NIH), Islamabad, Pakistan');
  });

  it('lists the impact evaluation methods', () => {
    const rd = SERVICES.find((s) => s.slug === 'research-design-impact-evaluation');
    expect(rd?.methods).toEqual([
      'Propensity Score Matching',
      'Difference-in-Differences',
      'Regression Discontinuity Design',
      'Instrumental Variables',
      'Multivariate regression',
      'Treatment effect estimation',
      'Econometric modelling',
    ]);
  });
});

describe('sectors', () => {
  it('lists the eight sectors of expertise', () => {
    expect(SECTORS.map((s) => s.title)).toEqual([
      'Education',
      'Health',
      'Nutrition and Food Security',
      'Water, Sanitation and Hygiene',
      'Livelihoods and Economic Growth',
      'Governance, Rule of Law and Gender',
      'Refugees, Migration and Protection',
      'Climate and Disaster Resilience',
    ]);
  });
});

describe('countries and team', () => {
  it('has Pakistan and Kenya, each with its office', () => {
    expect(COUNTRIES.map((c) => c.slug)).toEqual(['pakistan', 'kenya']);
    expect(getCountryBySlug('kenya')?.office.city).toBe('Nairobi');
    expect(getCountryBySlug('pakistan')?.office.city).toBe('Islamabad');
  });

  it('has the founder plus 11 Pakistan and 5 Kenya team members', () => {
    expect(teamFor('leadership').map((m) => m.name)).toEqual(['Imtiaz Ayub']);
    expect(teamFor('leadership')[0].role).toBe('Founder and CEO');
    expect(teamFor('pakistan')).toHaveLength(11);
    expect(teamFor('kenya')).toHaveLength(5);
    expect(TEAM.every((m) => m.bio.length > 100)).toBe(true);
  });

  it('lists the ten key partners', () => {
    expect(PARTNERS).toHaveLength(10);
    expect(PARTNERS.map((p) => p.short ?? p.name)).toContain('FCDO');
  });
});

describe('slugs', () => {
  it.each([
    ['services', SERVICES],
    ['sectors', SECTORS],
    ['countries', COUNTRIES],
  ] as const)('%s slugs are unique and url-safe', (_n, items) => {
    const slugs = items.map((i) => i.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toBe(slugify(s));
  });
});
