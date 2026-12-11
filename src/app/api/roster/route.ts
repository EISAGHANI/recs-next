import { NextResponse } from 'next/server';
import { clientIp } from '@/lib/client-ip';
import { EmailNotConfiguredError, sendEmail } from '@/lib/email';
import { createRateLimiter } from '@/lib/rate-limit';
import { validateRoster } from '@/lib/roster';

const allowRequest = createRateLimiter({ limit: 3, windowMs: 10 * 60 * 1000 });

/** Keeps the attachment name safe to put in an email: no paths or control characters. */
const safeFilename = (name: string) =>
  name.split(/[\\/]/).pop()!.replace(/[^\w.\- ]/g, '_').slice(-100) || 'cv';

export async function POST(request: Request) {
  if (!allowRequest(clientIp(request))) {
    return NextResponse.json(
      { error: 'Too many registrations. Please try again later or email us directly.' },
      { status: 429 },
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ errors: { name: 'Invalid request' } }, { status: 400 });
  }

  const fields: Record<string, unknown> = {};
  for (const [key, value] of form.entries()) if (typeof value === 'string') fields[key] = value;
  const cvEntry = form.get('cv');
  // Checked by shape: File classes differ between runtimes, so instanceof is unreliable.
  const cv = cvEntry && typeof cvEntry !== 'string' ? cvEntry : null;

  const result = validateRoster(fields, cv ? { name: cv.name, size: cv.size } : null);
  if (!result.ok) return NextResponse.json({ errors: result.errors }, { status: 400 });

  // Honeypot filled in: pretend success so bots learn nothing, but send nothing.
  if (result.isBot) return NextResponse.json({ message: 'Registration received' }, { status: 200 });

  const a = result.data;
  const text = [
    `Name: ${a.name}`,
    `Phone: ${a.phone}`,
    `Email: ${a.email}`,
    `Location: ${a.location}`,
    `Languages: ${a.languages}`,
    `Role: ${a.role}`,
    `Years of experience: ${a.experience}`,
    '',
    'Summary of profile:',
    a.summary,
    '',
    'CV attached.',
  ].join('\n');

  try {
    await sendEmail({
      subject: `Roster registration: ${a.name} (${a.role})`,
      text,
      replyTo: a.email,
      attachments: [{ filename: safeFilename(cv!.name), content: Buffer.from(await cv!.arrayBuffer()) }],
    });
  } catch (error) {
    const name = error instanceof Error ? error.name : 'UnknownError';
    const detail = error instanceof Error ? error.message : String(error);
    console.error(`Roster delivery failed: ${name}: ${detail}`);
    if (error instanceof EmailNotConfiguredError) {
      return NextResponse.json({ error: 'Registration is not available right now.' }, { status: 503 });
    }
    return NextResponse.json({ error: 'Your registration could not be sent.' }, { status: 502 });
  }

  return NextResponse.json({ message: 'Registration received' }, { status: 200 });
}
