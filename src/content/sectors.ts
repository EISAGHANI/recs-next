import type { Sector } from './types';

export const SECTORS_INTRO = 'Deep sector knowledge, applied in Pakistan, Africa and beyond.';

export const SECTORS: Sector[] = [
  {
    slug: 'education',
    title: 'Education',
    icon: 'graduation-cap',
    description:
      "We study what helps children learn: foundational literacy and numeracy, girls' schooling, teacher quality, school safety and inclusive education.",
  },
  {
    slug: 'health',
    title: 'Health',
    icon: 'heart-pulse',
    description:
      'We assess maternal, newborn and child health, primary care, immunisation, mental health and health information systems.',
  },
  {
    slug: 'nutrition-food-security',
    title: 'Nutrition and Food Security',
    icon: 'apple',
    description:
      'We evaluate food security, community nutrition, food fortification, workforce nutrition and nutrition-sensitive social protection.',
  },
  {
    slug: 'wash',
    title: 'Water, Sanitation and Hygiene',
    icon: 'droplet',
    description:
      'We look at safe water, sanitation and hygiene in homes, schools and health facilities, and at how well these services last.',
  },
  {
    slug: 'livelihoods-economic-growth',
    title: 'Livelihoods and Economic Growth',
    icon: 'bar-chart',
    description:
      'We measure what works for jobs and incomes: skills training, youth employment, enterprise support, market systems and financial inclusion.',
  },
  {
    slug: 'governance-rule-of-law-gender',
    title: 'Governance, Rule of Law and Gender',
    icon: 'scale',
    description:
      "We review justice, accountability and public service delivery, and track gender equality and women's empowerment across all our work.",
  },
  {
    slug: 'refugees-migration-protection',
    title: 'Refugees, Migration and Protection',
    icon: 'users',
    description:
      'We research the needs of refugees, displaced people and host communities, protection risks and social cohesion.',
  },
  {
    slug: 'climate-disaster-resilience',
    title: 'Climate and Disaster Resilience',
    icon: 'cloud-rain',
    description:
      'We assess disaster preparedness, early warning, climate adaptation and community-level risk, so programmes can protect people before a crisis hits.',
  },
];
