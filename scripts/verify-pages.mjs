import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

// Check the actual artifact before uploading it. In particular, root-relative
// links can work locally while escaping a GitHub project site's repository.
const root = path.resolve(process.argv[2] || 'dist');
const base = `/${(process.env.PAGES_BASE_PATH || '').replace(/^\/+|\/+$/g, '')}`;
const prefix = base === '/' ? '/' : `${base}/`;
const origin = process.env.PUBLIC_SITE_URL || 'https://pages.invalid';
const errors = [];
let references = 0;

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) => {
        const file = path.join(directory, entry.name);
        return entry.isDirectory() ? walk(file) : [file];
      }),
    )
  ).flat();
}

const files = await walk(root);
const available = new Set(files);
function check(reference, source, sourceUrl) {
  if (!reference || reference.startsWith('#')) return;
  const url = new URL(reference.replaceAll('&amp;', '&'), sourceUrl);
  if (url.origin !== new URL(origin).origin) return;
  references++;
  if (!url.pathname.startsWith(prefix)) {
    errors.push(`${source}: escapes deployment base: ${reference}`);
    return;
  }
  const relative = decodeURIComponent(url.pathname.slice(prefix.length));
  const target = path.resolve(root, relative);
  if (
    !available.has(target) &&
    !available.has(path.join(target, 'index.html'))
  ) {
    errors.push(`${source}: missing file: ${reference}`);
  }
}

for (const file of files.filter((file) => /\.(html|css)$/.test(file))) {
  const relative = path.relative(root, file).replaceAll(path.sep, '/');
  const sourceUrl = new URL(
    `${prefix}${relative.replace(/index\.html$/, '')}`,
    origin,
  );
  const contents = await fs.readFile(file, 'utf8');
  if (file.endsWith('.css')) {
    for (const match of contents.matchAll(/url\(["']?([^\s"')]+)["']?\)/g)) {
      check(match[1], relative, sourceUrl);
    }
    continue;
  }
  for (const match of contents.matchAll(/<[a-z][^>]*>/gi)) {
    const tag = match[0];
    // Canonical URLs describe documents rather than downloadable resources.
    if (/\brel=["']canonical["']/.test(tag)) continue;
    for (const attribute of tag.matchAll(
      /\b(?:href|src|poster)=["']([^"']+)["']/g,
    )) {
      check(attribute[1], relative, sourceUrl);
    }
    const srcset = tag.match(/\bsrcset=["']([^"']+)["']/);
    if (srcset) {
      for (const candidate of srcset[1].split(',')) {
        check(candidate.trim().split(/\s+/)[0], relative, sourceUrl);
      }
    }
  }
}

assert.equal(errors.length, 0, errors.join('\n'));
console.log(
  `Pages artifact verified: ${files.filter((file) => file.endsWith('.html')).length} pages, ${references} local references, base ${prefix}`,
);
