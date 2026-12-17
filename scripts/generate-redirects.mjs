// Generate public/_redirects (Cloudflare Pages) from src/data/taxonomy-redirects.json.
// Taxonomy consolidation approved 2026-12-17; map source:
// minigameshub-2.0-taxonomy-map-2026-12-08.md sections 1-2.
// Rules are exact paths only (no wildcards). Each logical rule is emitted for
// all 5 locales (en root, /es/, /zh/, /de/, /pt/) in both slash variants,
// because Pages treats "/path" and "/path/" as separate rules. Targets carry
// a trailing slash to avoid an extra 308 hop.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const map = JSON.parse(readFileSync(join(root, 'src/data/taxonomy-redirects.json'), 'utf8'));

const LOCALE_PREFIXES = ['', '/es', '/zh', '/de', '/pt'];
// Blog categories share the /category/ prefix; no rule source may equal one.
const BLOG_CATEGORY_SLUGS = [
  'bored-at-school',
  'bored-at-work',
  'browser-games',
  'card-games',
  'free-games',
  'mini-games',
  'new-games',
  'puzzle-games',
  'relax-games',
];

const logical = [
  ...map.hubRedirects,
  ...Object.entries(map.thinCategoryParents).map(([slug, parent]) => [`/category/${slug}`, `/category/${parent}`]),
];

const lines = [];
for (const prefix of LOCALE_PREFIXES) {
  for (const [source, target] of logical) {
    lines.push(`${prefix}${source} ${prefix}${target}/ 301`);
    lines.push(`${prefix}${source}/ ${prefix}${target}/ 301`);
  }
}

// Self-checks: fail loudly rather than emit a broken redirect file.
const fail = (msg) => {
  console.error(`generate-redirects: ${msg}`);
  process.exit(1);
};
if (new Set(lines).size !== lines.length) fail('duplicate lines');
for (const line of lines) {
  if (line.includes('*')) fail(`wildcard not allowed: ${line}`);
  const source = line
    .split(' ')[0]
    .replace(/^\/(es|zh|de|pt)(?=\/)/, '')
    .replace(/\/$/, '');
  if (source.startsWith('/category/') && BLOG_CATEGORY_SLUGS.includes(source.slice('/category/'.length))) {
    fail(`source collides with blog category: ${line}`);
  }
}
// Every /category/* target must be a real category with >= 5 games after the
// thin-category mapping layer is applied (same feed + dedupe as games.ts).
const feed = (file) => JSON.parse(readFileSync(join(root, file), 'utf8')).items ?? [];
const baseItems = feed('src/data/gamepix.json');
const seen = new Set(baseItems.map((i) => i.id));
const items = [...baseItems, ...feed('src/data/gamepix-batch-2026-10-21.json').filter((i) => !seen.has(i.id))];
const counts = new Map();
for (const item of items) {
  const category = map.thinCategoryParents[item.category] ?? item.category;
  counts.set(category, (counts.get(category) ?? 0) + 1);
}
for (const [, target] of logical) {
  if (!target.startsWith('/category/')) continue;
  const slug = target.slice('/category/'.length);
  if ((counts.get(slug) ?? 0) < 5) fail(`target category missing or thin: ${target} (${counts.get(slug) ?? 0} games)`);
}

writeFileSync(join(root, 'public/_redirects'), `${lines.join('\n')}\n`);
console.log(
  `generate-redirects: wrote public/_redirects (${lines.length} rules = ${logical.length} logical x ${LOCALE_PREFIXES.length} locales x 2 slash variants)`
);
