import type { Sector } from './types';

export const SECTORS: Sector[] = [
  {
    slug: 'health',
    title: 'Health',
    summary: 'Health research and data collection that strengthens services and outcomes.',
    icon: 'heart-pulse',
    image: {
      src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600',
      alt: 'Health worker consulting with a patient',
    },
    body: [
      'We support health programmes with household and facility surveys, service-quality assessments and evaluations that inform policy and investment.',
    ],
    focusAreas: [
      'Maternal, newborn and child health',
      'HIV, TB and malaria',
      'Nutrition',
      'Health systems and service delivery',
    ],
  },
  {
    slug: 'education',
    title: 'Education',
    summary: 'Educational research and insights to improve learning outcomes.',
    icon: 'graduation-cap',
    image: {
      src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600',
      alt: 'Pupils learning in a classroom',
    },
    body: [
      'We assess learning, teaching and school management to help education programmes understand what improves outcomes for learners.',
    ],
    focusAreas: ['Learning assessments', 'Teacher training and practice', 'School management', 'Youth skills'],
  },
  {
    slug: 'agriculture',
    title: 'Agriculture',
    summary: 'Agricultural research supporting productive and sustainable farming.',
    icon: 'sprout',
    image: {
      src: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1600',
      alt: 'Farm fields under cultivation',
    },
    body: [
      'We work with smallholder farmers, cooperatives and agribusinesses to generate evidence on productivity, markets and climate resilience.',
    ],
    focusAreas: ['Smallholder productivity', 'Value chains and markets', 'Climate resilience', 'Food security'],
  },
  {
    slug: 'development',
    title: 'Development',
    summary: 'Research that drives inclusive, sustainable development.',
    icon: 'trending-up',
    image: {
      src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600',
      alt: 'Team reviewing development project plans',
    },
    body: [
      'We generate evidence on livelihoods, governance and social protection to help partners design programmes that reach the people who need them most.',
    ],
    focusAreas: ['Livelihoods and financial inclusion', 'Social protection', 'Governance', 'Gender and inclusion'],
  },
];
