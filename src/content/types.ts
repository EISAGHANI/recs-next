export type IconName =
  | 'clipboard-list'
  | 'store'
  | 'landmark'
  | 'activity'
  | 'flask'
  | 'database'
  | 'shield-check'
  | 'smartphone'
  | 'graduation-cap'
  | 'heart-pulse'
  | 'apple'
  | 'droplet'
  | 'bar-chart'
  | 'scale'
  | 'users'
  | 'cloud-rain';

export interface Service {
  slug: string;
  title: string;
  icon: IconName;
  description: string;
  /** Optional named methods, shown as a list. */
  methods?: string[];
}

export interface Sector {
  slug: string;
  title: string;
  icon: IconName;
  description: string;
}

export interface Office {
  country: string;
  city: string;
  address: string;
}

export type TeamGroup = 'leadership' | 'pakistan' | 'kenya';

export interface Country {
  slug: string;
  name: string;
  flag: string;
  summary: string;
  body: string[];
  office: Office;
  team: TeamGroup;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  /** Degrees and qualifications, shown at the foot of the member's card. */
  education?: string;
  group: TeamGroup;
}

export interface Partner {
  name: string;
  /** Common abbreviation, e.g. "FCDO". */
  short?: string;
  /** How the partner's name is shown as a wordmark: the large text, its brand colour and a small line under it. */
  wordmark?: { text: string; color: string; sub?: string };
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Company {
  name: string;
  /** How quickly the team answers enquiries, shown beside the forms. */
  replyTime: string;
  shortName: string;
  tagline: string;
  strapline: string;
  intro: string[];
  about: string[];
  researchStrength: string;
  vision: string;
  values: string;
  commitment: string;
  clients: string;
  /** Main enquiry inbox. */
  email: string;
  emails: string[];
  phones: string[];
  offices: Office[];
}

export type DocumentGroup = 'registration' | 'policies' | 'recommendations';

export interface CompanyDocument {
  group: DocumentGroup;
  title: string;
  description: string;
  /** Path under /public. */
  href: string;
}
