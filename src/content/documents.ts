import type { CompanyDocument, DocumentGroup } from './types';

export const DOCUMENTS_INTRO =
  'Download our registration certificates, corporate policies and letters of recommendation from clients. Every document is a PDF.';

export const DOCUMENT_GROUP_TITLES: Record<DocumentGroup, string> = {
  registration: 'Company Registration',
  policies: 'Policies',
  recommendations: 'Client Recommendations',
};

export const DOCUMENTS: CompanyDocument[] = [
  {
    group: 'registration',
    title: 'Certificate of Incorporation, Pakistan',
    description:
      'Issued by the Securities and Exchange Commission of Pakistan for Research Evaluation & Consultancy Services (Private) Limited, January 2021.',
    href: '/documents/recs-pakistan-certificate-of-incorporation.pdf',
  },
  {
    group: 'registration',
    title: 'Certificate of Incorporation, Kenya',
    description:
      'Issued by the Registrar of Companies, Kenya, for Robust Evidence Consulting Services Limited (No. PVT-EY1BO58K), September 2026.',
    href: '/documents/recs-kenya-certificate-of-incorporation.pdf',
  },
  {
    group: 'policies',
    title: 'Corporate Environmental Policy',
    description: 'How RECS limits the environmental footprint of its offices, travel and field activities. Version 1.0, effective February 2021.',
    href: '/documents/recs-corporate-environmental-policy.pdf',
  },
  {
    group: 'recommendations',
    title: 'GAIN: Social Protection Programme Research Partner',
    description:
      'Completion and recommendation letter for a baseline study, two rounds of process monitoring and an endline evaluation.',
    href: '/documents/gain-recommendation-social-protection-research-partner.pdf',
  },
  {
    group: 'recommendations',
    title: 'GAIN: Workforce Nutrition Gap Assessment',
    description: 'Completion and recommendation letter for the Workforce Nutrition Gap Assessment.',
    href: '/documents/gain-recommendation-workforce-nutrition-gap-assessment.pdf',
  },
  {
    group: 'recommendations',
    title: 'GAIN: Fruit Bars Endline Evaluation',
    description: 'Completion and recommendation letter for the endline evaluation of the Fruit Bars initiative.',
    href: '/documents/gain-recommendation-fruit-bars-endline-evaluation.pdf',
  },
];

export const documentsFor = (group: DocumentGroup) => DOCUMENTS.filter((d) => d.group === group);
