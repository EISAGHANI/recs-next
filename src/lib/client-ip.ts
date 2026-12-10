/**
 * Rate-limit key for the caller. Prefers `x-real-ip` (set by Vercel and typical nginx configs),
 * else the right-most `x-forwarded-for` entry: the one appended by the proxy nearest to us.
 * Left-most entries are supplied by the client and can be spoofed, so they are never used.
 * Assumes the app runs behind a proxy or platform that sets one of these headers.
 */
export function clientIp(request: Request): string {
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  const forwarded = request.headers.get('x-forwarded-for');
  const last = forwarded?.split(',').map((p) => p.trim()).filter(Boolean).pop();
  return last || 'unknown';
}
