import { EmailNotConfiguredError, EmailSendError, sendContactEmail } from '@/lib/email';
import type { ContactMessage } from '@/lib/contact';

const msg: ContactMessage = {
  name: 'Jane Banda',
  email: 'jane@example.org',
  subject: 'Baseline survey',
  message: 'We need a baseline survey.',
};
const env = { RESEND_API_KEY: 'test-key', CONTACT_FROM_EMAIL: 'Website <web@recsr.com>' };

describe('sendContactEmail', () => {
  it('posts to Resend with reply_to and text body', async () => {
    const fetchImpl = vi.fn(async () => new Response('{}', { status: 200 }));
    await sendContactEmail(msg, { fetchImpl, env });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.resend.com/emails');
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer test-key');
    const body = JSON.parse(init.body as string);
    expect(body.reply_to).toBe(msg.email);
    expect(body.to).toBe('info@RECSr.com');
    expect(body.from).toBe(env.CONTACT_FROM_EMAIL);
    expect(body.subject).toBe('Website enquiry: Baseline survey');
    expect(body.text).toContain('Jane Banda');
    expect(body.text).toContain('We need a baseline survey.');
    expect(body.html).toBeUndefined();
  });

  it('uses CONTACT_TO_EMAIL when set', async () => {
    const fetchImpl = vi.fn(async () => new Response('{}', { status: 200 }));
    await sendContactEmail(msg, { fetchImpl, env: { ...env, CONTACT_TO_EMAIL: 'team@recsr.com' } });
    const [, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(JSON.parse(init.body as string).to).toBe('team@recsr.com');
  });

  it('throws EmailNotConfiguredError without key', async () => {
    const fetchImpl = vi.fn();
    await expect(
      sendContactEmail(msg, { fetchImpl, env: { CONTACT_FROM_EMAIL: 'x@y.z' } }),
    ).rejects.toBeInstanceOf(EmailNotConfiguredError);
    await expect(
      sendContactEmail(msg, { fetchImpl, env: { RESEND_API_KEY: 'k' } }),
    ).rejects.toBeInstanceOf(EmailNotConfiguredError);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('throws EmailSendError on 500', async () => {
    const fetchImpl = vi.fn(async () => new Response('boom', { status: 500 }));
    await expect(sendContactEmail(msg, { fetchImpl, env })).rejects.toBeInstanceOf(EmailSendError);
  });
});
