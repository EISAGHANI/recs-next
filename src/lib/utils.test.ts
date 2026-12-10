import { cn, formatMonthYear, slugify } from '@/lib/utils';

it('slugify', () => expect(slugify('Monitoring & Evaluation')).toBe('monitoring-evaluation'));
it('cn merges tailwind conflicts', () => expect(cn('p-2', 'p-4')).toBe('p-4'));

it('formatMonthYear shows month and year of an ISO date regardless of timezone', () => {
  expect(formatMonthYear('2025-01-01')).toBe('January 2025');
  expect(formatMonthYear('2024-11-30')).toBe('November 2024');
});
