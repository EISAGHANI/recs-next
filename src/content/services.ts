import type { Service } from './types';

export const SERVICES: Service[] = [
  {
    slug: 'research-consulting',
    title: 'Research & Consulting',
    summary: 'Evidence-based research and strategic advice for development programmes and policy.',
    icon: 'search',
    body: [
      'We design and run studies that answer the questions your programme or policy depends on: baseline and endline surveys, feasibility studies, market assessments, formative research and policy analysis.',
      'Our consultants combine quantitative and qualitative methods and translate findings into clear, practical recommendations for decision-makers.',
    ],
    deliverables: [
      'Study design, sampling strategy and research protocols',
      'Ethical approval support',
      'Analytical reports and policy briefs',
      'Presentation of findings to stakeholders',
    ],
  },
  {
    slug: 'data-collection',
    title: 'Data Collection',
    summary: 'Large-scale quantitative and qualitative field data collection across multiple sectors.',
    icon: 'database',
    body: [
      'Our field teams collect household, facility, school and farm data in urban and remote rural settings, using electronic data capture and local-language instruments.',
      'Built-in quality controls — back-checks, real-time monitoring dashboards and supervisor review — keep data accurate and on schedule.',
    ],
    deliverables: [
      'Survey programming (CAPI) and translation',
      'Enumerator recruitment and training',
      'Surveys, interviews and focus group discussions',
      'Clean, documented datasets',
    ],
  },
  {
    slug: 'data-analysis',
    title: 'Data Analysis',
    summary: 'Statistical analysis and insight generation from complex datasets.',
    icon: 'bar-chart',
    body: [
      'We turn raw data into insight: from descriptive statistics and dashboards to econometric and impact analysis.',
      'Every analysis comes with transparent, reproducible code and documentation so your team can build on it.',
    ],
    deliverables: [
      'Data cleaning and weighting',
      'Statistical and econometric analysis',
      'Qualitative coding and thematic analysis',
      'Dashboards and data visualisation',
    ],
  },
  {
    slug: 'monitoring-evaluation',
    title: 'Monitoring & Evaluation',
    summary: 'Impact assessment and programme evaluation for informed decision-making.',
    icon: 'activity',
    body: [
      'We help programmes understand what is working, for whom and why — through performance and impact evaluations, mid-term reviews and third-party monitoring.',
      'We also build M&E systems and indicators so organisations can track their own results.',
    ],
    deliverables: [
      'Evaluation design and theory of change review',
      'Baseline, midline and endline evaluations',
      'Third-party monitoring and verification',
      'M&E frameworks, indicators and tools',
    ],
  },
  {
    slug: 'implementation',
    title: 'Implementation',
    summary: 'Practical delivery support that turns plans and evidence into results on the ground.',
    icon: 'wrench',
    body: [
      'We support partners to deliver projects in the field, from community engagement and logistics to training and day-to-day coordination.',
      'Our local presence lets us move quickly and work respectfully with communities and authorities.',
    ],
    deliverables: [
      'Project coordination and field logistics',
      'Community mobilisation and stakeholder engagement',
      'Training delivery',
      'Progress reporting',
    ],
  },
  {
    slug: 'technical-assistance',
    title: 'Technical Assistance',
    summary: 'Specialist advice and capacity building for governments, NGOs and development partners.',
    icon: 'clipboard-check',
    body: [
      'We provide technical experts who work alongside your team to strengthen systems, processes and skills.',
      'Assignments range from short advisory inputs to embedded, longer-term support.',
    ],
    deliverables: [
      'Capacity assessments',
      'Training and mentoring',
      'Tools, guidelines and standard operating procedures',
      'Advisory support to programme teams',
    ],
  },
];
