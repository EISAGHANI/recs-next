// @vitest-environment node
import { EmailNotConfiguredError } from '@/lib/email';

const sendEmail = vi.fn();

vi.mock('@/lib/email', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/email')>();
  return { ...actual, sendEmail: (...args: unknown[]) => sendEmail(...args) };
});

const fields: Record<string, string> = {
  name: 'Amina Khan',
  phone: '+92 300 1234567',
  email: 'amina@example.org',
  location: 'Swat, Khyber Pakhtunkhwa',
  languages: 'Urdu, Pashto, English',
  role: 'Enumerator',
  experience: '4',
  summary: 'Enumerator with four years of household survey work in Swat.',
};

function request(overrides: Record<string, string> = {}, cv: File | null = new File(['%PDF-1.4'], 'amina-cv.pdf'), ip = '10.0.0.1') {
  const form = new FormData();
  for (const [k, v] of Object.entries({ ...fields, ...overrides })) form.set(k, v);
  if (cv) form.set('cv', cv);
  return new Request('http://localhost/api/roster', { method: 'POST', headers: { 'x-real-ip': ip }, body: form });
}

async function loadRoute() {
  vi.resetModules();
  return import('./route');
}

describe('POST /api/roster', () => {
  beforeEach(() => {
    sendEmail.mockReset();
    sendEmail.mockResolvedValue(undefined);
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('emails the registration with the CV attached', async () => {
    const { POST } = await loadRoute();
    const res = await POST(request());
    expect(res.status).toBe(200);
    expect(sendEmail).toHaveBeenCalledTimes(1);
    const [email] = sendEmail.mock.calls[0];
    expect(email.subject).toBe('Roster registration: Amina Khan (Enumerator)');
    expect(email.replyTo).toBe('amina@example.org');
    expect(email.text).toContain('Swat, Khyber Pakhtunkhwa');
    expect(email.text).toContain('Urdu, Pashto, English');
    expect(email.text).toContain('Summary of profile:\nEnumerator with four years of household survey work in Swat.');
    expect(email.attachments[0].filename).toBe('amina-cv.pdf');
    expect(email.attachments[0].content.toString()).toBe('%PDF-1.4');
  });

  it('returns 400 with field errors and sends nothing', async () => {
    const { POST } = await loadRoute();
    const res = await POST(request({ email: 'nope' }, null));
    expect(res.status).toBe(400);
    const { errors } = await res.json();
    expect(errors.email).toBeDefined();
    expect(errors.cv).toBeDefined();
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it('returns 400 for a body that is not multipart form data', async () => {
    const { POST } = await loadRoute();
    const res = await POST(new Request('http://localhost/api/roster', { method: 'POST', body: '{}', headers: { 'content-type': 'application/json' } }));
    expect(res.status).toBe(400);
  });

  it('pretends success for bots', async () => {
    const { POST } = await loadRoute();
    const res = await POST(request({ website: 'spam' }));
    expect(res.status).toBe(200);
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it('returns 503 when email is not configured', async () => {
    sendEmail.mockRejectedValue(new EmailNotConfiguredError());
    const { POST } = await loadRoute();
    expect((await POST(request())).status).toBe(503);
  });

  it('returns 502 when the provider fails', async () => {
    sendEmail.mockRejectedValue(new Error('boom'));
    const { POST } = await loadRoute();
    expect((await POST(request())).status).toBe(502);
  });

  it('rate-limits after 3 registrations per IP', async () => {
    const { POST } = await loadRoute();
    for (let i = 0; i < 3; i++) expect((await POST(request({}, undefined, '10.0.0.9'))).status).toBe(200);
    expect((await POST(request({}, undefined, '10.0.0.9'))).status).toBe(429);
    expect((await POST(request({}, undefined, '10.0.0.10'))).status).toBe(200);
  });
});
