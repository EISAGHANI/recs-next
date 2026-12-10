import type { Service } from './types';

export const SERVICES_INTRO = 'Research, evaluation and data services across the full evidence cycle.';

export const SERVICES: Service[] = [
  {
    slug: 'fieldwork-management',
    title: 'Fieldwork Management',
    icon: 'clipboard-list',
    description:
      'We coordinate end-to-end field operations, from team recruitment and training to supervision, logistics and progress tracking. Clear protocols and close oversight help ensure reliable data, efficient delivery and ethical field practice.',
  },
  {
    slug: 'market-research',
    title: 'Market Research',
    icon: 'store',
    description:
      'We examine markets, consumer behaviour and service demand to help organisations understand their operating environment. Our research provides insights that support informed planning, programme design and strategic decisions.',
  },
  {
    slug: 'social-policy-research',
    title: 'Social & Policy Research',
    icon: 'landmark',
    description:
      'We investigate social conditions, community priorities and policy challenges. By combining quantitative and qualitative evidence, we help public institutions and development partners shape responsive programmes and policies.',
  },
  {
    slug: 'monitoring-evaluation-learning',
    title: 'Monitoring, Evaluation & Learning',
    icon: 'activity',
    description:
      'We assess programme relevance, effectiveness, outcomes and sustainability. Our MEL services support performance tracking, learning and accountability, helping organisations use evidence to improve results.',
  },
  {
    slug: 'research-design-impact-evaluation',
    title: 'Research Design & Impact Evaluation',
    icon: 'flask',
    description:
      'We develop robust study designs suited to each evaluation question, including experimental and quasi-experimental approaches. Our expertise includes baseline and endline studies, comparison groups and impact estimation.',
    methods: [
      'Propensity Score Matching',
      'Difference-in-Differences',
      'Regression Discontinuity Design',
      'Instrumental Variables',
      'Multivariate regression',
      'Treatment effect estimation',
      'Econometric modelling',
    ],
  },
  {
    slug: 'data-collection-analysis',
    title: 'Data Collection & Analysis',
    icon: 'database',
    description:
      'We design and manage high-quality data collection using digital and paper-based tools. Our teams apply sound sampling, data management and advanced statistical analysis to turn information into credible findings.',
  },
  {
    slug: 'quality-assurance-ethics',
    title: 'Quality Assurance & Ethics',
    icon: 'shield-check',
    description:
      'We apply structured quality controls throughout the research cycle, from tool review and enumerator training to field checks, data validation and analysis. Ethical safeguards protect participants and strengthen the credibility of results. Our internal ethics review committee is registered with the Bioethics Committee for Research at the National Institute of Health (NIH), Islamabad, Pakistan.',
  },
  {
    slug: 'digital-surveys-data-solutions',
    title: 'Digital Surveys & Data Solutions',
    icon: 'smartphone',
    description:
      'We use digital platforms and tailored data solutions to support efficient surveys, secure data capture and timely reporting. Our approach helps clients monitor implementation, access reliable information and make evidence-informed decisions.',
  },
];
