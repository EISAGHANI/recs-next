import { COMPANY } from './company';

export const PRIVACY_UPDATED = '11 December 2026';

export const PRIVACY_INTRO =
  'How RECS collects, uses and protects the personal information you share with us through this website.';

export interface PrivacySection {
  title: string;
  paragraphs?: string[];
  items?: string[];
  /** Paragraphs shown after the list. */
  after?: string[];
}

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    title: 'Who we are',
    paragraphs: [
      `This website is operated by ${COMPANY.name} (${COMPANY.shortName}). In Pakistan we are Research Evaluation & Consultancy Services (Private) Limited, incorporated with the Securities and Exchange Commission of Pakistan (SECP). In Kenya we are Robust Evidence Consulting Services Limited, registered with the Registrar of Companies, Kenya.`,
      `${COMPANY.shortName} is responsible for the personal information described in this policy. You can reach us about privacy at ${COMPANY.email}.`,
    ],
  },
  {
    title: 'What we collect',
    paragraphs: ['We only collect what you choose to send us through the forms on this website:'],
    items: [
      'Enquiry and contact forms: your email address and message, and, if you provide them, your name, phone number, organisation, the type of work you are interested in and a subject line.',
      'Careers roster form: your full name, phone number, email address, location, languages spoken, the role you are interested in, years of experience, a summary of your profile and your CV (PDF or Word document).',
      'Technical data: when you submit a form, our server briefly uses your IP address to limit repeated submissions. Our hosting provider also keeps standard server logs (such as IP address, browser type and pages requested) for security and reliability.',
    ],
  },
  {
    title: 'How we use it',
    items: [
      'To reply to your enquiry and discuss possible work with you.',
      'To consider you for current and future research, evaluation and fieldwork assignments if you join our careers roster, and to contact you when a suitable study comes up.',
      'To keep the website secure and protect the forms from spam and abuse.',
    ],
    after: [
      'We rely on your consent when you choose to submit a form, and on our legitimate interest in responding to enquiries, building a roster of qualified professionals and keeping the website secure. We do not sell your personal information, and we do not use it for advertising.',
    ],
  },
  {
    title: 'How your information is delivered and stored',
    paragraphs: [
      `This website does not keep form submissions in a database. When you submit a form, the website sends its contents, including any CV you attach, by email to the ${COMPANY.shortName} mailbox using Hostinger's email service (SMTP). Your information is then held in our Hostinger mailbox.`,
      'The website is hosted by Vercel Inc., which runs the servers that process form submissions and keeps short-lived server logs. Vercel and Hostinger may process data on servers outside Pakistan and Kenya. Both act as our service providers and only process data to provide their services to us.',
    ],
  },
  {
    title: 'How long we keep it',
    items: [
      'Enquiries are kept for as long as needed to respond and to follow up on any resulting work, and then deleted.',
      'Careers roster details and CVs are kept while you remain on our roster, so that we can contact you about future assignments. You can ask us to remove you at any time.',
      'IP addresses used to limit form submissions are held in server memory only for about ten minutes. Server logs are kept by Vercel for a limited period under its own retention policy.',
    ],
  },
  {
    title: 'Who we share it with',
    paragraphs: [
      `Your information is seen by ${COMPANY.shortName} staff who need it to handle your enquiry or application, and by the service providers named above. If you are on our careers roster, we may share your CV with a client as part of a proposal or assignment you have agreed to be considered for. We may also disclose information where the law requires it.`,
    ],
  },
  {
    title: 'Cookies',
    paragraphs: [
      'This website does not use tracking, analytics or advertising cookies, and it does not set cookies of its own. That is why you do not see a cookie banner.',
    ],
  },
  {
    title: 'Your rights',
    paragraphs: [
      "Depending on where you live, including under Kenya's Data Protection Act, 2019 and, for people in the European Union or United Kingdom, the GDPR, you have the right to:",
    ],
    items: [
      'ask for a copy of the personal information we hold about you;',
      'ask us to correct information that is wrong or incomplete;',
      'ask us to delete your information, or to remove you from our careers roster;',
      'object to, or ask us to restrict, how we use your information;',
      'withdraw your consent at any time, without affecting anything we did before you withdrew it;',
      "complain to a data protection authority, such as Kenya's Office of the Data Protection Commissioner or the authority where you live.",
    ],
  },
  {
    title: 'Security',
    paragraphs: [
      'Form submissions travel over an encrypted (HTTPS) connection, and emails are sent to our mailbox over an encrypted connection. Access to our mailbox is limited to authorised staff.',
    ],
  },
  {
    title: 'Contact us and changes to this policy',
    paragraphs: [
      `To exercise any of your rights or ask a question about this policy, email ${COMPANY.email}. We aim to reply ${COMPANY.replyTime}.`,
      'We may update this policy from time to time. The date at the top shows when it last changed.',
    ],
  },
];
