import type { Company, Principle, Stat, TeamMember } from './types';

export const COMPANY: Company = {
  name: 'RECS Research',
  shortName: 'RECS',
  tagline: 'Data, Research & Insights for Sustainable Impact',
  description:
    'RECS Research is a research and consultancy firm headquartered in Lusaka, Zambia. We deliver reliable data, rigorous research and practical advice to donors, NGOs, multilaterals, governments and universities working across East and Southern Africa.',
  email: 'info@RECSr.com',
  careersEmail: 'careers@RECSr.com',
  phone: '[[TODO: Lusaka office phone]]',
  address: '69 Chitimukulu Road, PHI, Lusaka, Zambia',
  founded: '[[TODO: year RECS was founded]]',
  social: {},
};

export const PRINCIPLES: Principle[] = [
  {
    title: 'Evidence-Based',
    description: 'All our research is grounded in rigorous methodologies and data-driven insights.',
  },
  {
    title: 'Locally-Led',
    description: 'We work with local teams who understand the cultural and contextual nuances.',
  },
  {
    title: 'Technology-Enabled',
    description: 'We use modern tools and platforms for efficient, high-quality data collection and analysis.',
  },
  {
    title: 'Client-Focused',
    description: 'We tailor our services to the specific needs and objectives of each client.',
  },
];

// [[TODO: confirm company statistics before launch. Previous placeholder values were
// "70+ Projects Completed", "4 Countries", "500K+ Lives Impacted", "15+ Years of Experience".
// Sections that show STATS are hidden while this list is empty.]]
export const STATS: Stat[] = [];

// [[TODO: add real team members (name, role, short bio, photo). The team section is hidden while empty.]]
export const TEAM: TeamMember[] = [];

// [[TODO: add clients/partners RECS has permission to name. The partners section is hidden while empty.]]
export const PARTNERS: { name: string; logo?: { src: string; alt: string } }[] = [];
