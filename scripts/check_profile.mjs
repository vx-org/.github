import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const RAW_PREFIX = 'https://raw.githubusercontent.com/vx-org/.github/main/';
const STALE_PATTERNS = [
  /https?:\/\/loonghao\.github\.io\/vx/i,
  /https?:\/\/github\.com\/loonghao\/(?:vx|rez-next)(?:\/|$|[\s)"'])/i,
];

const files = [
  'README.md',
  'profile/README.md',
  'profile/README_zh.md',
];

const errors = [];

for (const rel of files) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing required file: ${rel}`);
    continue;
  }
  const text = fs.readFileSync(full, 'utf8');

  for (const pat of STALE_PATTERNS) {
    if (pat.test(text)) {
      errors.push(`${rel}: contains stale personal namespace URL matching ${pat}`);
    }
  }

  // Verify local links and raw self-repo links
  const links = [
    ...[...text.matchAll(/\]\(([^)\s]+)\)/g)].map(m => m[1]),
    ...[...text.matchAll(/(?:src|href|srcset)="([^"]+)"/g)].map(m => m[1]),
  ];
  for (const link of links) {
    let target = null;
    if (link.startsWith(RAW_PREFIX)) {
      target = path.join(ROOT, decodeURIComponent(link.slice(RAW_PREFIX.length)));
    } else if (!/^[a-z]+:/i.test(link) && !link.startsWith('#')) {
      target = path.resolve(path.dirname(full), decodeURIComponent(link.split('#')[0]));
    }
    if (target && !fs.existsSync(target)) {
      errors.push(`${rel}: missing local target for ${link}`);
    }
  }

  // Verify <img> alt text
  for (const m of text.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt="[^"]+"/i.test(m[0])) {
      errors.push(`${rel}: <img> missing non-empty alt attribute: ${m[0]}`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('vx-org profile contract check passed (EN + ZH, links, assets, no stale URLs).');
