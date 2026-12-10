import { EmailNotConfiguredError, EmailSendError } from '@/lib/email';

const sendContactEmail = vi.fn();

vi.mock('@/lib/email', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/email')>();
  return { ...actual, sendContactEmail: (...args: unknown[]) => sendContactEmail(...args) };
});

const valid = {
  name: 'Jane Banda',
  email: 'jane@example.org',
  subject: 'Baseline survey',
  message: 'We need a baseline survey in Eastern Province.',
};

function request(body: unknown, ip = '10.0.0.1', extraHeaders: Record<string, string> = {}) {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    // The proxy in front of the app appends the real client address as the last entry.
    headers: { 'content-type': 'application/json', 'x-forwarded-for': `203.0.113.99, ${ip}`, ...extraHeaders },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

async function loadRoute() {
  vi.resetModules();
  return import('./route');
}

describe('POST /api/contact', () => {
  beforeEach(() => {
    sendContactEmail.mockReset();
    sendContactEmail.mockResolvedValue(undefined);
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('returns 400 with field errors', async () => {
    const { POST } = await loadRoute();
    const res = await POST(request({ ...valid, email: 'nope' }) as never);
    expect(res.status).toBe(400);
    expect((await res.json()).errors.email).toBeDefined();
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it('returns 400 on malformed JSON', async () => {
    const { POST } = await loadRoute();
    const res = await POST(request('{not json') as never);
    expect(res.status).toBe(400);
    expect((await res.json()).errors).toBeDefined();
  });

  it('returns 200 and does not send for bots', async () => {
    const { POST } = await loadRoute();
    const res = await POST(request({ ...valid, website: 'spam' }) as never);
    expect(res.status).toBe(200);
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it('returns 503 when email is not configured', async () => {
    sendContactEmail.mockRejectedValue(new EmailNotConfiguredError());
    const { POST } = await loadRoute();
    const res = await POST(request(valid) as never);
    expect(res.status).toBe(503);
    expect((await res.json()).error).toBeDefined();
  });

  it('returns 502 when provider fails', async () => {
    sendContactEmail.mockRejectedValue(new EmailSendError('500'));
    const { POST } = await loadRoute();
    const res = await POST(request(valid) as never);
    expect(res.status).toBe(502);
  });

  it('returns 429 on 6th request from same IP', async () => {
    const { POST } = await loadRoute();
    for (let i = 0; i < 5; i++) expect((await POST(request(valid, '9.9.9.9') as never)).status).toBe(200);
    expect((await POST(request(valid, '9.9.9.9') as never)).status).toBe(429);
    expect((await POST(request(valid, '8.8.8.8') as never)).status).toBe(200);
  });

  it('ignores spoofed leading x-forwarded-for entries when rate limiting', async () => {
    const { POST } = await loadRoute();
    for (let i = 0; i < 5; i++) {
      const spoofed = request(valid, '7.7.7.7', { 'x-forwarded-for': `10.0.0.${i}, 7.7.7.7` });
      expect((await POST(spoofed as never)).status).toBe(200);
    }
    const sixth = request(valid, '7.7.7.7', { 'x-forwarded-for': '10.9.9.9, 7.7.7.7' });
    expect((await POST(sixth as never)).status).toBe(429);
  });

  it('prefers x-real-ip set by the platform', async () => {
    const { POST } = await loadRoute();
    for (let i = 0; i < 5; i++) {
      const r = request(valid, `1.1.1.${i}`, { 'x-real-ip': '6.6.6.6' });
      expect((await POST(r as never)).status).toBe(200);
    }
    expect((await POST(request(valid, '1.1.1.9', { 'x-real-ip': '6.6.6.6' }) as never)).status).toBe(429);
  });

  it('returns 200 on success', async () => {
    const { POST } = await loadRoute();
    const res = await POST(request(valid) as never);
    expect(res.status).toBe(200);
    expect(sendContactEmail).toHaveBeenCalledWith(expect.objectContaining({ email: 'jane@example.org' }));
  });

  it('never logs the message body', async () => {
    sendContactEmail.mockRejectedValue(new EmailSendError('500'));
    const { POST } = await loadRoute();
    await POST(request(valid) as never);
    const logged = JSON.stringify((console.error as unknown as { mock: { calls: unknown[] } }).mock.calls);
    expect(logged).not.toContain('Eastern Province');
  });
});
