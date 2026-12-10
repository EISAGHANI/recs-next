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

type SendOptions = { fetchImpl?: typeof fetch; env?: Record<string, string | undefined> };

export interface OutgoingEmail {
  subject: string;
  text: string;
  replyTo: string;
  attachments?: { filename: string; content: Buffer }[];
}

/** Sends an email to the company inbox (CONTACT_TO_EMAIL, else COMPANY.email) through Resend. */
export async function sendEmail(email: OutgoingEmail, opts: SendOptions = {}): Promise<void> {
  const env = opts.env ?? process.env;
  const fetchImpl = opts.fetchImpl ?? fetch;
  const apiKey = env.RESEND_API_KEY;
  const from = env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) throw new EmailNotConfiguredError();

  const res = await fetchImpl(RESEND_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: env.CONTACT_TO_EMAIL || COMPANY.email,
      reply_to: email.replyTo,
      subject: email.subject,
      text: email.text,
      ...(email.attachments?.length
        ? {
            attachments: email.attachments.map((a) => ({
              filename: a.filename,
              content: a.content.toString('base64'),
            })),
          }
        : {}),
    }),
  });

  if (!res.ok) throw new EmailSendError(`Resend responded with status ${res.status}`);
}

export async function sendContactEmail(msg: ContactMessage, opts: SendOptions = {}): Promise<void> {
  const text = [
    `Name: ${msg.name ?? '—'}`,
    `Email: ${msg.email}`,
    `Phone: ${msg.phone ?? '—'}`,
    `Subject: ${msg.subject}`,
    '',
    msg.message,
  ].join('\n');
  await sendEmail({ subject: `Website enquiry: ${msg.subject}`, text, replyTo: msg.email }, opts);
}
