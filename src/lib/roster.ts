export const ROSTER_ROLES = [
  'Enumerator',
  'Field supervisor',
  'Data analyst',
  'Sector expert',
  'Other',
] as const;

export type RosterRole = (typeof ROSTER_ROLES)[number];

export const ROSTER_LIMITS = {
  text: { min: 2, max: 150 },
  phone: { max: 30 },
  email: { max: 254 },
  experience: { max: 60 },
  summary: { min: 20, max: 2000 },
  cvMaxBytes: 4 * 1024 * 1024, // under Vercel's 4.5 MB request body limit
  cvExtensions: ['pdf', 'doc', 'docx'],
} as const;

export interface RosterApplication {
  name: string;
  phone: string;
  email: string;
  location: string;
  languages: string;
  role: RosterRole;
  experience: number;
  summary: string;
}

export type RosterField = keyof RosterApplication | 'cv';
export type RosterErrors = Partial<Record<RosterField, string>>;

export type RosterValidation =
  | { ok: true; data: RosterApplication; isBot: boolean }
  | { ok: false; errors: RosterErrors };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9 +()-]+$/;

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

export function validateRoster(
  fields: Record<string, unknown>,
  cv: { name: string; size: number } | null,
): RosterValidation {
  const errors: RosterErrors = {};
  const { text, phone: pl, email: el, experience: xl, summary: sl } = ROSTER_LIMITS;

  const name = str(fields.name);
  const phone = str(fields.phone);
  const email = str(fields.email);
  const location = str(fields.location);
  const languages = str(fields.languages);
  const role = str(fields.role);
  const experienceRaw = str(fields.experience);
  const summary = str(fields.summary);

  const textField = (value: string, label: string): string | undefined =>
    value.length < text.min || value.length > text.max
      ? `Please enter your ${label} (${text.min}–${text.max} characters).`
      : undefined;

  const nameErr = textField(name, 'full name');
  if (nameErr) errors.name = nameErr;
  if (!phone || phone.length > pl.max || !PHONE_RE.test(phone)) {
    errors.phone = 'Please enter a valid phone number (digits, spaces, + ( ) - only).';
  }
  if (!EMAIL_RE.test(email) || email.length > el.max) errors.email = 'Please enter a valid email address.';
  const locErr = textField(location, 'district and province or country');
  if (locErr) errors.location = locErr;
  const langErr = textField(languages, 'languages spoken');
  if (langErr) errors.languages = langErr;
  if (!(ROSTER_ROLES as readonly string[]).includes(role)) errors.role = 'Please choose a role.';

  const experience = /^\d{1,2}$/.test(experienceRaw) ? Number(experienceRaw) : NaN;
  if (!Number.isInteger(experience) || experience > xl.max) {
    errors.experience = `Please enter whole years of experience (0–${xl.max}).`;
  }

  if (summary.length < sl.min || summary.length > sl.max) {
    errors.summary = `Please write a short summary of your profile (${sl.min}–${sl.max} characters).`;
  }

  const ext = cv?.name.split('.').pop()?.toLowerCase() ?? '';
  if (!cv || cv.size === 0) errors.cv = 'Please attach your CV.';
  else if (!(ROSTER_LIMITS.cvExtensions as readonly string[]).includes(ext)) {
    errors.cv = 'Your CV must be a PDF, DOC or DOCX file.';
  } else if (cv.size > ROSTER_LIMITS.cvMaxBytes) errors.cv = 'Your CV must be 4 MB or smaller.';

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: { name, phone, email, location, languages, role: role as RosterRole, experience, summary },
    isBot: Boolean(str(fields.website)),
  };
}
