import type { JobOpening } from '@/content/types';

function localIsoDate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Jobs still accepting applications on `now` (closing day inclusive), soonest closing first. */
export function openJobs(jobs: JobOpening[], now: Date): JobOpening[] {
  const today = localIsoDate(now);
  return jobs.filter((j) => j.closes >= today).sort((a, b) => a.closes.localeCompare(b.closes));
}
