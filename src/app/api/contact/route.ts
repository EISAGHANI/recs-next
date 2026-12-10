import { NextResponse } from 'next/server';
import { validateContact } from '@/lib/contact';
import { EmailNotConfiguredError, sendContactEmail } from '@/lib/email';
import { createRateLimiter } from '@/lib/rate-limit';

const allowRequest = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

/**
 * Rate-limit key for the caller. Prefers `x-real-ip` (set by Vercel and typical nginx configs),
 * else the right-most `x-forwarded-for` entry: the one appended by the proxy nearest to us.
 * Left-most entries are supplied by the client and can be spoofed, so they are never used.
 * Assumes the app runs behind a proxy or platform that sets one of these headers.
 */
function clientIp(request: Request): string {
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  const forwarded = request.headers.get('x-forwarded-for');
  const last = forwarded?.split(',').map((p) => p.trim()).filter(Boolean).pop();
  return last || 'unknown';
}

export async function POST(request: Request) {
  if (!allowRequest(clientIp(request))) {
    return NextResponse.json(
      { error: 'Too many messages. Please try again later or email us directly.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ errors: { message: 'Invalid request' } }, { status: 400 });
  }

  const result = validateContact(body);
  if (!result.ok) return NextResponse.json({ errors: result.errors }, { status: 400 });

  // Honeypot filled in: pretend success so bots learn nothing, but send nothing.
  if (result.isBot) return NextResponse.json({ message: 'Message sent' }, { status: 200 });

  try {
    await sendContactEmail(result.data);
  } catch (error) {
    const name = error instanceof Error ? error.name : 'UnknownError';
    const detail = error instanceof Error ? error.message : String(error);
    console.error(`Contact form delivery failed: ${name}: ${detail}`);
    if (error instanceof EmailNotConfiguredError) {
      return NextResponse.json({ error: 'The contact form is not available right now.' }, { status: 503 });
    }
    return NextResponse.json({ error: 'Your message could not be sent.' }, { status: 502 });
  }

  return NextResponse.json({ message: 'Message sent' }, { status: 200 });
}
