import nodemailer from 'nodemailer';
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

/** Hostinger's outgoing mail server. Port 465 uses implicit TLS; 587 uses STARTTLS. */
const DEFAULT_SMTP_HOST = 'smtp.hostinger.com';
const DEFAULT_SMTP_PORT = 465;

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: { user: string; pass: string };
}

export interface MailMessage {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  attachments?: { filename: string; content: Buffer }[];
}

export type Transport = { sendMail: (message: MailMessage) => Promise<unknown> };

type SendOptions = {
  env?: Record<string, string | undefined>;
  createTransport?: (config: SmtpConfig) => Transport;
};

export interface OutgoingEmail {
  subject: string;
  text: string;
  replyTo: string;
  attachments?: { filename: string; content: Buffer }[];
}

/** Reads SMTP settings from the environment. Throws EmailNotConfiguredError if credentials are missing. */
export function smtpConfig(env: Record<string, string | undefined>): SmtpConfig {
  const user = env.SMTP_USER;
  const pass = env.SMTP_PASSWORD;
  if (!user || !pass) throw new EmailNotConfiguredError();
  const port = Number(env.SMTP_PORT) || DEFAULT_SMTP_PORT;
  return {
    host: env.SMTP_HOST || DEFAULT_SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user, pass },
  };
}

const defaultCreateTransport = (config: SmtpConfig): Transport =>
  nodemailer.createTransport({
    ...config,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

/**
 * Sends an email to the company inbox (CONTACT_TO_EMAIL, else COMPANY.email) over SMTP.
 * The sender is CONTACT_FROM_EMAIL, else the SMTP mailbox itself: Hostinger only accepts
 * a From address that belongs to the authenticated mailbox.
 */
export async function sendEmail(email: OutgoingEmail, opts: SendOptions = {}): Promise<void> {
  const env = opts.env ?? process.env;
  const config = smtpConfig(env);
  const transport = (opts.createTransport ?? defaultCreateTransport)(config);

  try {
    await transport.sendMail({
      from: env.CONTACT_FROM_EMAIL || `RECS Website <${config.auth.user}>`,
      to: env.CONTACT_TO_EMAIL || COMPANY.email,
      replyTo: email.replyTo,
      subject: email.subject,
      text: email.text,
      ...(email.attachments?.length ? { attachments: email.attachments } : {}),
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new EmailSendError(`SMTP delivery failed: ${detail}`);
  }
}

export async function sendContactEmail(msg: ContactMessage, opts: SendOptions = {}): Promise<void> {
  const text = [
    `Name: ${msg.name ?? '—'}`,
    `Email: ${msg.email}`,
    `Phone: ${msg.phone ?? '—'}`,
    `Organisation: ${msg.organisation ?? '—'}`,
    `Type of work: ${msg.workType ?? '—'}`,
    `Subject: ${msg.subject}`,
    '',
    msg.message,
  ].join('\n');
  await sendEmail({ subject: `Website enquiry: ${msg.subject}`, text, replyTo: msg.email }, opts);
}
