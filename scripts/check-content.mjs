#!/usr/bin/env node
// Launch gate: lists placeholder content that must be replaced before going live.
// Usage: node scripts/check-content.mjs [dir ...]   (defaults to src/content, src/components, src/app)
import fs from 'node:fs';
import path from 'node:path';

const PATTERNS = ['[[TODO:', 'images.unsplash.com'];
const dirs = process.argv.length > 2 ? process.argv.slice(2) : ['src/content', 'src/components', 'src/app'];

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(ts|tsx|js|jsx|mjs|md|json)$/.test(entry.name) && !/\.test\.[tj]sx?$/.test(entry.name)) yield full;
  }
}

const problems = [];
for (const dir of dirs) {
  if (!fs.existsSync(dir)) continue;
  for (const file of walk(dir)) {
    fs.readFileSync(file, 'utf8')
      .split('\n')
      .forEach((line, i) => {
        if (PATTERNS.some((p) => line.includes(p))) problems.push(`${file}:${i + 1}: ${line.trim()}`);
      });
  }
}

if (problems.length > 0) {
  console.log(`${problems.length} placeholder(s) must be replaced before launch:\n`);
  console.log(problems.join('\n'));
  process.exit(1);
}
console.log('Content ready for launch');
