import { createRateLimiter } from '@/lib/rate-limit';

describe('createRateLimiter', () => {
  it('allows 5 then blocks the 6th within window', () => {
    const allow = createRateLimiter({ limit: 5, windowMs: 600_000 });
    for (let i = 0; i < 5; i++) expect(allow('1.2.3.4', 1000 + i)).toBe(true);
    expect(allow('1.2.3.4', 2000)).toBe(false);
    expect(allow('5.6.7.8', 2000)).toBe(true);
  });

  it('allows again after windowMs', () => {
    const allow = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(allow('ip', 0)).toBe(true);
    expect(allow('ip', 999)).toBe(false);
    expect(allow('ip', 1000)).toBe(true);
  });
});
