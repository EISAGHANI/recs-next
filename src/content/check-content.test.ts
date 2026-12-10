import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const script = path.resolve(__dirname, '../../scripts/check-content.mjs');

function run(files: Record<string, string>) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'content-'));
  for (const [name, text] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), text);
  return spawnSync(process.execPath, [script, dir], { encoding: 'utf8' });
}

describe('check-content script', () => {
  it('fails and lists file:line for TODO markers and stock images', () => {
    const r = run({
      'a.ts': "export const a = 1;\nexport const phone = '[[TODO: phone]]';\n",
      'b.ts': "const img = 'https://images.unsplash.com/photo-1';\n",
    });
    expect(r.status).toBe(1);
    expect(r.stdout).toMatch(/a\.ts:2: .*\[\[TODO: phone]]/);
    expect(r.stdout).toMatch(/b\.ts:1: .*images\.unsplash\.com/);
  });

  it('passes when content is ready', () => {
    const r = run({ 'a.ts': "export const phone = '+260 211 000000';\n" });
    expect(r.status).toBe(0);
    expect(r.stdout).toContain('Content ready for launch');
  });
});
