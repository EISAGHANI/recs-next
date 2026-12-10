import { COMPANY } from './company';
import type { Country } from './types';

const office = (country: string) => COMPANY.offices.find((o) => o.country === country)!;

export const COUNTRIES: Country[] = [
  {
    slug: 'pakistan',
    name: 'Pakistan',
    flag: '🇵🇰',
    summary: 'Our Islamabad office and core team of evaluation, sector and field specialists.',
    body: [
      'RECS is registered in Pakistan, where our Islamabad office leads research, evaluation and consultancy assignments. Our core team brings senior experience in evaluation, gender, governance, education, nutrition, livelihoods, climate resilience and field research.',
      'Our internal ethics review committee is registered with the Bioethics Committee for Research at the National Institute of Health (NIH), Islamabad, Pakistan.',
    ],
    office: office('Pakistan'),
    team: 'pakistan',
  },
  {
    slug: 'kenya',
    name: 'Kenya',
    flag: '🇰🇪',
    summary: 'Our Nairobi office and East Africa team.',
    body: [
      'RECS is registered in Kenya, where our Nairobi office supports research and evaluation across East Africa. Our Kenya team brings experience in public health, labour market research, youth employment, gender and justice, and research communications.',
    ],
    office: office('Kenya'),
    team: 'kenya',
  },
];
