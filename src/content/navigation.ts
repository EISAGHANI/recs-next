import { COUNTRIES } from './countries';
import { SECTORS } from './sectors';
import { SERVICES } from './services';
import type { NavItem } from './types';

export const CONTACT_PATH = '/contact';

const serviceLinks: NavItem[] = SERVICES.map((s) => ({ label: s.title, href: `/services#${s.slug}` }));
const sectorLinks: NavItem[] = SECTORS.map((s) => ({ label: s.title, href: `/sectors#${s.slug}` }));
const countryLinks: NavItem[] = COUNTRIES.map((c) => ({ label: c.name, href: `/countries/${c.slug}` }));

export const NAVIGATION: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services', children: serviceLinks },
  { label: 'Sectors', href: '/sectors', children: sectorLinks },
  { label: 'Team', href: '/team' },
  { label: 'Contact', href: '/contact' },
];

/** Top-level items hidden from the desktop bar because the header's "Get in touch" button covers them. */
export const DESKTOP_HIDDEN = new Set(['/', CONTACT_PATH]);

export const FOOTER_GROUPS: { title: string; links: NavItem[] }[] = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Team', href: '/team' },
      { label: 'Where we work', href: '/countries' },
      { label: 'Credentials & Documents', href: '/documents' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  { title: 'Services', links: serviceLinks },
  { title: 'Countries', links: countryLinks },
];

export const PRIVACY_LINK: NavItem = { label: 'Privacy Policy', href: '/privacy' };

/** Small developer credit in the footer's bottom-right corner. */
export const SITE_CREDIT: { name: string; profiles: { network: 'github' | 'linkedin'; href: string }[] } = {
  name: 'Mohammad Eisa',
  profiles: [
    { network: 'github', href: 'https://github.com/EISAGHANI' },
    { network: 'linkedin', href: 'https://www.linkedin.com/in/eisabacha' },
  ],
};
