#!/usr/bin/env node
/**
 * Build output SEO & integrity audit on ./dist
 */
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
if (!fs.existsSync(distDir)) {
  console.error('[BUILD AUDIT] dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const htmlFiles = walkHtml(distDir);
let errors = 0;
const titles = new Map();

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  const titleMatch = html.match(/<title>(.*?)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const h1Matches = html.match(/<h1[\s>]/gi) || [];

  if (!titleMatch) {
    console.error(`[SEO ERROR] ${rel} missing <title>`);
    errors++;
  } else {
    const t = titleMatch[1];
    if (titles.has(t)) {
      console.error(`[SEO ERROR] Duplicate <title> between ${titles.get(t)} and ${rel}: ${t}`);
      errors++;
    }
    titles.set(t, rel);
  }

  if (!descMatch) {
    console.error(`[SEO ERROR] ${rel} missing meta description`);
    errors++;
  }

  if (!canonicalMatch || !canonicalMatch[1].startsWith('https://tizibaodian.blog/')) {
    console.error(`[SEO ERROR] ${rel} invalid or missing canonical link`);
    errors++;
  }

  if (h1Matches.length !== 1) {
    console.error(`[SEO ERROR] ${rel} expected exactly 1 <h1>, found ${h1Matches.length}`);
    errors++;
  }
}

// Check required infrastructure files
const requiredFiles = [
  'sitemap-index.xml',
  'sitemap-0.xml',
  'robots.txt',
  'rss.xml',
  '404.html',
  '_redirects',
  '_headers',
  'tizibaodian-indexnow-2026-8f4a9c2e1b7d.txt',
  'pagefind/pagefind.js',
];

for (const req of requiredFiles) {
  if (!fs.existsSync(path.join(distDir, req))) {
    console.error(`[BUILD ERROR] Missing required output file: dist/${req}`);
    errors++;
  }
}

// Ensure no draft brand pages leaked into sitemap
const sitemap0 = fs.readFileSync(path.join(distDir, 'sitemap-0.xml'), 'utf8');
if (/brand-0[1-6]/.test(sitemap0)) {
  console.error('[SEO ERROR] Draft brand slots leaked into sitemap-0.xml!');
  errors++;
}

// Check every internal <a href="/..."> link across all generated HTML pages
let totalInternalLinks = 0;
let brokenLinks = 0;
for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  for (const raw of hrefs) {
    if (!raw.startsWith('/') || raw.startsWith('//')) continue;
    const clean = raw.split('#')[0].split('?')[0];
    if (!clean) continue;
    totalInternalLinks++;
    const candidates = [
      path.join(distDir, clean),
      path.join(distDir, clean, 'index.html'),
      path.join(distDir, clean.replace(/\/$/, '') + '.html'),
    ];
    if (!candidates.some((c) => fs.existsSync(c) && fs.statSync(c).isFile())) {
      console.error(`[LINK ERROR] Broken internal link in ${rel} -> ${raw}`);
      brokenLinks++;
      errors++;
    }
  }
}

console.log(`[BUILD AUDIT] Verified ${htmlFiles.length} generated HTML pages, ${totalInternalLinks} internal links (${brokenLinks} broken), + ${requiredFiles.length} SEO/search artifacts.`);
if (errors > 0) {
  console.error(`[BUILD AUDIT] Failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('[BUILD AUDIT] All SEO & build integrity checks passed.');
