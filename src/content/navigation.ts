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
  { label: 'Countries', href: '/countries', children: countryLinks },
  { label: 'Team', href: '/team' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_GROUPS: { title: string; links: NavItem[] }[] = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Team', href: '/team' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  { title: 'Services', links: serviceLinks },
  { title: 'Countries', links: countryLinks },
];
