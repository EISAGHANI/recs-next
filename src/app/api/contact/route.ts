import { NextResponse } from 'next/server';
import { validateContact } from '@/lib/contact';
import { EmailNotConfiguredError, sendContactEmail } from '@/lib/email';
import { createRateLimiter } from '@/lib/rate-limit';

const allowRequest = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded?.split(',')[0]?.trim() || 'unknown';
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
