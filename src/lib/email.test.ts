import {
  EmailNotConfiguredError,
  EmailSendError,
  sendContactEmail,
  sendEmail,
  smtpConfig,
  type MailMessage,
  type SmtpConfig,
} from '@/lib/email';
import type { ContactMessage } from '@/lib/contact';

const msg: ContactMessage = {
  name: 'Jane Banda',
  email: 'jane@example.org',
  subject: 'Baseline survey',
  message: 'We need a baseline survey.',
};
const env = { SMTP_USER: 'website@recs.network', SMTP_PASSWORD: 'secret' };

function fakeTransport(sendMail = vi.fn(async (_m: MailMessage) => ({}))) {
  const configs: SmtpConfig[] = [];
  const createTransport = (config: SmtpConfig) => {
    configs.push(config);
    return { sendMail };
  };
  const sent = () => sendMail.mock.calls.map((c) => c[0]);
  return { createTransport, sendMail, configs, sent };
}

describe('smtpConfig', () => {
  it('defaults to Hostinger on port 465 with TLS', () => {
    expect(smtpConfig(env)).toEqual({
      host: 'smtp.hostinger.com',
      port: 465,
      secure: true,
      auth: { user: 'website@recs.network', pass: 'secret' },
    });
  });

  it('uses STARTTLS on a custom port and host', () => {
    const c = smtpConfig({ ...env, SMTP_HOST: 'mail.example.org', SMTP_PORT: '587' });
    expect(c).toMatchObject({ host: 'mail.example.org', port: 587, secure: false });
  });

  it('throws EmailNotConfiguredError without credentials', () => {
    expect(() => smtpConfig({ SMTP_USER: 'a@b.c' })).toThrow(EmailNotConfiguredError);
    expect(() => smtpConfig({ SMTP_PASSWORD: 'x' })).toThrow(EmailNotConfiguredError);
  });
});

describe('sendContactEmail', () => {
  it('sends a plain-text enquiry with replyTo to the company inbox', async () => {
    const t = fakeTransport();
    await sendContactEmail(msg, { env, createTransport: t.createTransport });
    expect(t.sendMail).toHaveBeenCalledTimes(1);
    const mail = t.sent()[0];
    expect(mail.replyTo).toBe(msg.email);
    expect(mail.to).toBe('info@recs.network');
    expect(mail.from).toBe('RECS Website <website@recs.network>');
    expect(mail.subject).toBe('Website enquiry: Baseline survey');
    expect(mail.text).toContain('Jane Banda');
    expect(mail.text).toContain('We need a baseline survey.');
    expect(mail).not.toHaveProperty('html');
    expect(t.configs[0].auth.user).toBe('website@recs.network');
  });

  it('uses CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL when set', async () => {
    const t = fakeTransport();
    await sendContactEmail(msg, {
      env: { ...env, CONTACT_FROM_EMAIL: 'Web <website@recs.network>', CONTACT_TO_EMAIL: 'team@recs.network' },
      createTransport: t.createTransport,
    });
    expect(t.sent()[0]).toMatchObject({ from: 'Web <website@recs.network>', to: 'team@recs.network' });
  });

  it('throws EmailNotConfiguredError without credentials and sends nothing', async () => {
    const t = fakeTransport();
    await expect(
      sendContactEmail(msg, { env: { SMTP_USER: 'a@b.c' }, createTransport: t.createTransport }),
    ).rejects.toBeInstanceOf(EmailNotConfiguredError);
    expect(t.sendMail).not.toHaveBeenCalled();
  });

  it('handles a quick enquiry without a name', async () => {
    const t = fakeTransport();
    await sendContactEmail(
      { email: 'a@b.org', subject: 'Website enquiry', message: 'Hello there, RECS.' },
      { env, createTransport: t.createTransport },
    );
    expect(t.sent()[0].text).toContain('Name: —');
  });

  it('passes attachments through sendEmail', async () => {
    const t = fakeTransport();
    const content = Buffer.from('PDF');
    await sendEmail(
      { subject: 'Roster', text: 'body', replyTo: 'a@b.org', attachments: [{ filename: 'cv.pdf', content }] },
      { env, createTransport: t.createTransport },
    );
    expect(t.sent()[0].attachments).toEqual([{ filename: 'cv.pdf', content }]);
  });

  it('wraps SMTP failures in EmailSendError', async () => {
    const t = fakeTransport(vi.fn(async () => { throw new Error('535 Authentication failed'); }));
    await expect(sendContactEmail(msg, { env, createTransport: t.createTransport })).rejects.toBeInstanceOf(
      EmailSendError,
    );
  });
});
