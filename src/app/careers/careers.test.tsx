import { openJobs } from './open-jobs';
import type { JobOpening } from '@/content/types';

const job = (title: string, closes: string): JobOpening => ({
  title,
  location: 'Lusaka',
  type: 'Contract',
  closes,
  description: 'Field work.',
});

describe('openJobs', () => {
  const now = new Date('2026-12-10T15:00:00');

  it('hides jobs whose closes date is before now', () => {
    expect(openJobs([job('Old', '2026-12-09'), job('New', '2027-01-31')], now).map((j) => j.title)).toEqual(['New']);
  });

  it('keeps a job closing today', () => {
    expect(openJobs([job('Today', '2026-12-10')], now)).toHaveLength(1);
  });

  it('sorts by soonest closing date', () => {
    const jobs = [job('Later', '2027-03-01'), job('Sooner', '2027-01-01')];
    expect(openJobs(jobs, now).map((j) => j.title)).toEqual(['Sooner', 'Later']);
  });
});
