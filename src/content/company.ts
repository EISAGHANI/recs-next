import type { Company, Partner } from './types';

export const COMPANY: Company = {
  name: 'Research Evaluation and Consultancy Services',
  shortName: 'RECS',
  tagline: 'Turning Evidence into Action',
  strapline:
    'Improving lives and strengthening institutions through research, evaluation, consultancy and data science.',
  intro: [
    'At Research Evaluation and Consultancy Services (RECS), we combine rigorous research, independent evaluation and technical expertise to generate credible evidence and inform better decisions.',
    'We help organisations understand what works, identify what needs to change, and translate research findings into effective policies, programmes and interventions. Through robust analytical methods, innovative data solutions and context-specific technical assistance, we support our clients and partners in addressing complex development challenges.',
    'Our work focuses on inclusive, equitable and sustainable development.',
  ],
  about: [
    'Research Evaluation and Consultancy Services (RECS) is an independent research and consultancy firm providing evidence-driven solutions to complex development and institutional challenges. RECS is registered in Pakistan and Kenya.',
    'We bring together multidisciplinary expertise in research, evaluation, monitoring, data science and technical assistance to generate credible, timely and actionable evidence. Our team comprises experienced researchers, economists, evaluation specialists, field supervisors, enumerators, data analysts and project managers capable of designing and delivering complex assignments across diverse sectors and geographical contexts.',
    'RECS applies rigorous research methodologies, robust quality assurance systems and internationally recognised ethical standards throughout the research and evaluation process. Our particular strengths include quasi-experimental research designs, impact evaluation, advanced statistical and econometric analysis, mixed-methods research, programme performance assessment and evidence synthesis.',
  ],
  researchStrength:
    "RECS brings together experienced research and evaluation professionals with particular strength in rigorous research designs, including quasi-experimental methods, impact evaluation and advanced statistical analysis (Propensity Score Matching, Difference-in-Differences, Regression Discontinuity Design, Instrumental Variables, multivariate regression, treatment effect estimation, and econometric modelling). We generate credible evidence, assess programme effectiveness and identify what works to inform better policies, strengthen interventions and improve people's lives.",
  vision:
    'To be a trusted and recognised leader in research, evaluation and consultancy, advancing sustainable and inclusive development through innovative approaches, rigorous evidence and transformative solutions across countries and regions.',
  values:
    'Our work is grounded in integrity, independence, transparency, accountability and professionalism. We champion inclusivity, respect diversity, uphold ethical standards and embrace innovation to ensure that our research, evaluations and consultancy services deliver credible evidence and meaningful impact.',
  commitment: 'Development that respects people and nature.',
  clients:
    'We work with government institutions, bilateral and multilateral development agencies, international and national NGOs, research institutions and private-sector organisations.',
  email: 'info@recs.network',
  emails: ['info@recs.network', 'imtiaz@recs.network'],
  phones: ['+92 345 5002237', '+92 305 5502674'],
  offices: [
    { country: 'Pakistan', city: 'Islamabad', address: '641 Block A, Top City-1, Islamabad, Pakistan' },
    {
      country: 'Kenya',
      city: 'Nairobi',
      address: 'Ojijo Plaza, Ojijo Road, Westlands, Nairobi, Kenya. P.O. Box 54, 00618',
    },
  ],
};

export const PARTNERS: Partner[] = [
  { name: 'Global Alliance for Improved Nutrition', short: 'GAIN' },
  { name: 'Global Affairs Canada', short: 'GAC' },
  { name: 'Foreign, Commonwealth & Development Office', short: 'FCDO' },
  { name: 'Palladium' },
  { name: 'Save the Children' },
  { name: 'Islamic Relief Worldwide' },
  { name: 'Norwegian Church Aid' },
  { name: 'NIRAS International' },
  { name: 'Plan International' },
  { name: 'Relief International' },
];

export const CAREERS_INTRO =
  'We are always looking for skilled enumerators, field supervisors, data analysts and sector experts. Register your details and we will contact you when a suitable study comes up.';
