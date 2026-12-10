import { COMPANY } from '@/content';
import type { ContactMessage } from '@/lib/contact';

export class EmailNotConfiguredError extends Error {
  constructor(message = 'Email delivery is not configured') {
    super(message);
    this.name = 'EmailNotConfiguredError';
  }
}

export class EmailSendError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EmailSendError';
  }
}

const RESEND_URL = 'https://api.resend.com/emails';

export async function sendContactEmail(
  msg: ContactMessage,
  opts: { fetchImpl?: typeof fetch; env?: Record<string, string | undefined> } = {},
): Promise<void> {
  const env = opts.env ?? process.env;
  const fetchImpl = opts.fetchImpl ?? fetch;
  const apiKey = env.RESEND_API_KEY;
  const from = env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) throw new EmailNotConfiguredError();

  const text = [
    `Name: ${msg.name}`,
    `Email: ${msg.email}`,
    `Phone: ${msg.phone ?? '—'}`,
    `Subject: ${msg.subject}`,
    '',
    msg.message,
  ].join('\n');

  const res = await fetchImpl(RESEND_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: env.CONTACT_TO_EMAIL || COMPANY.email,
      reply_to: msg.email,
      subject: `Website enquiry: ${msg.subject}`,
      text,
    }),
  });

  if (!res.ok) throw new EmailSendError(`Resend responded with status ${res.status}`);
}
