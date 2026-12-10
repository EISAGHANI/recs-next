export type IconName =
  | 'search'
  | 'database'
  | 'bar-chart'
  | 'activity'
  | 'wrench'
  | 'clipboard-check'
  | 'heart-pulse'
  | 'graduation-cap'
  | 'sprout'
  | 'trending-up';

export interface ImageRef {
  src: string;
  alt: string;
}

export interface Service {
  slug: string;
  title: string;
  summary: string;
  icon: IconName;
  body: string[];
  deliverables: string[];
}

export interface Sector {
  slug: string;
  title: string;
  summary: string;
  icon: IconName;
  image: ImageRef;
  body: string[];
  focusAreas: string[];
}

export interface Country {
  slug: string;
  name: string;
  flag: string;
  summary: string;
  image: ImageRef;
  body: string[];
  isHeadquarters: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  photo?: ImageRef;
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  /** Sector slug */
  sector: string;
  /** Country slug */
  country: string;
  year: number | string;
  summary: string;
  outcomes: string[];
}

export interface JobOpening {
  title: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Consultancy';
  /** ISO date (YYYY-MM-DD), last day applications are accepted */
  closes: string;
  description: string;
}

export interface Article {
  slug: string;
  title: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  location: string;
  image: ImageRef;
  summary: string;
  body: string[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Company {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  email: string;
  careersEmail: string;
  phone: string;
  address: string;
  founded: string;
  social: { linkedin?: string; x?: string };
}

export interface Stat {
  label: string;
  value: string;
}

export interface Principle {
  title: string;
  description: string;
}
