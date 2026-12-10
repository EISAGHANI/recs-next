import { cn, slugify } from '@/lib/utils';

it('slugify', () => expect(slugify('Monitoring & Evaluation')).toBe('monitoring-evaluation'));
it('cn merges tailwind conflicts', () => expect(cn('p-2', 'p-4')).toBe('p-4'));
