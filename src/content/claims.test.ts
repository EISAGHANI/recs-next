import fs from 'node:fs';
import path from 'node:path';

// Company-specific claims RECS has not confirmed. Each may only return once the company supplies it
// (see "No invented facts" in docs/superpowers/plans/2026-12-10-recs-professional-website.md).
const UNCONFIRMED = [/all ten provinces/i, /\bgovernments\b/i, /experienced local field teams/i, /a plan and a quote/i];

const files = ['src/content', 'src/components/page'].flatMap((dir) =>
  fs
    .readdirSync(path.resolve(__dirname, '../..', dir))
    .filter((f) => /\.tsx?$/.test(f) && !f.includes('.test.'))
    .map((f) => path.join(dir, f)),
);

it.each(files)('%s makes no unconfirmed company claims', (file) => {
  const text = fs.readFileSync(path.resolve(__dirname, '../..', file), 'utf8');
  expect(UNCONFIRMED.filter((re) => re.test(text)).map(String)).toEqual([]);
});
