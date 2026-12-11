export const DEFAULT_SUBJECT = 'Website enquiry';

/** Options for the contact form's "Type of work" dropdown. */
export const WORK_TYPES = [
  'Evaluation (baseline, midline, endline)',
  'Impact evaluation',
  'Research study or survey',
  'Fieldwork and data collection',
  'Monitoring, evaluation and learning support',
  'Market research',
  'Other',
] as const;
export type WorkType = (typeof WORK_TYPES)[number];

export interface ContactMessage {
  name?: string;
  email: string;
  phone?: string;
  organisation?: string;
  workType?: WorkType;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactMessage, string>>;

export type ContactValidation =
  | { ok: true; data: ContactMessage; isBot: boolean }
  | { ok: false; errors: ContactErrors };

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  phone: { max: 30 },
  organisation: { max: 150 },
  subject: { min: 3, max: 150 },
  message: { min: 10, max: 5000 },
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9 +()-]+$/;

function text(value: unknown): string | null {
  if (value === undefined || value === null) return '';
  return typeof value === 'string' ? value.trim() : null;
}

function lengthError(label: string, value: string, min: number, max: number): string | undefined {
  if (value.length < min) return `${label} must be at least ${min} characters.`;
  if (value.length > max) return `${label} must be at most ${max} characters.`;
  return undefined;
}

export function validateContact(input: unknown): ContactValidation {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return { ok: false, errors: { message: 'Invalid request' } };
  }
  const raw = input as Record<string, unknown>;
  const errors: ContactErrors = {};

  const name = text(raw.name);
  const email = text(raw.email);
  const phone = text(raw.phone);
  const organisation = text(raw.organisation);
  const workType = text(raw.workType);
  const subject = text(raw.subject);
  const message = text(raw.message);
  const honeypot = text(raw.website);

  const { name: n, email: e, phone: p, subject: s, message: m } = CONTACT_LIMITS;

  // Name and subject are optional so the compact enquiry box can send email + message only.
  if (name === null) errors.name = 'Please enter your name.';
  else if (name !== '') {
    const err = lengthError('Name', name, n.min, n.max);
    if (err) errors.name = err;
  }

  if (email === null || !EMAIL_RE.test(email) || email.length > e.max) {
    errors.email = 'Please enter a valid email address.';
  }

  if (phone === null || (phone !== '' && (phone.length > p.max || !PHONE_RE.test(phone)))) {
    errors.phone = 'Please enter a valid phone number (digits, spaces, + ( ) - only).';
  }

  if (organisation === null || organisation.length > CONTACT_LIMITS.organisation.max) {
    errors.organisation = `Organisation must be at most ${CONTACT_LIMITS.organisation.max} characters.`;
  }

  if (workType === null || (workType !== '' && !(WORK_TYPES as readonly string[]).includes(workType))) {
    errors.workType = 'Please choose a type of work from the list.';
  }

  if (subject === null) errors.subject = 'Please enter a subject.';
  else if (subject !== '') {
    const err = lengthError('Subject', subject, s.min, s.max);
    if (err) errors.subject = err;
  }

  if (message === null) errors.message = 'Please enter a message.';
  else {
    const err = lengthError('Message', message, m.min, m.max);
    if (err) errors.message = err;
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      ...(name ? { name } : {}),
      email: email!,
      ...(phone ? { phone } : {}),
      ...(organisation ? { organisation } : {}),
      ...(workType ? { workType: workType as WorkType } : {}),
      subject: subject || DEFAULT_SUBJECT,
      message: message!,
    },
    isBot: Boolean(honeypot),
  };
}
