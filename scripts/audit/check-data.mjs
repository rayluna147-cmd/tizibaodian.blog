#!/usr/bin/env node
/**
 * Data integrity validator for Brand Database & Keyword Research CSV
 */
import fs from 'node:fs';
import path from 'node:path';

let errors = 0;

// 1. Validate Brand Records
const recordsDir = path.resolve(process.cwd(), 'src/data/brands/records');
const brandFiles = fs.readdirSync(recordsDir).filter((f) => f.endsWith('.json'));
const requiredKeys = [
  'brandId',
  'brandName',
  'slug',
  'status',
  'description',
  'brandPosition',
  'plans',
  'routes',
  'protocols',
  'verificationStatus',
  'lastUpdated',
];

const seenSlugs = new Set();
let publishedCount = 0;
let draftCount = 0;

for (const file of brandFiles) {
  const fullPath = path.join(recordsDir, file);
  const raw = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  for (const key of requiredKeys) {
    if (!(key in raw)) {
      console.error(`[DATA ERROR] ${file} missing required key: ${key}`);
      errors++;
    }
  }
  if (seenSlugs.has(raw.slug)) {
    console.error(`[DATA ERROR] Duplicate brand slug: ${raw.slug}`);
    errors++;
  }
  seenSlugs.add(raw.slug);

  if (raw.status === 'published') publishedCount++;
  if (raw.status === 'draft') {
    draftCount++;
    if (raw.affiliateUrl) {
      console.error(`[DATA ERROR] Draft brand ${raw.brandId} should not contain affiliateUrl`);
      errors++;
    }
  }
}

console.log(`[DATA] Validated ${brandFiles.length} brand records (${publishedCount} published, ${draftCount} draft).`);

// 2. Validate Keyword Research CSV
const kwPath = path.resolve(process.cwd(), 'docs/seo/keyword-research.csv');
if (!fs.existsSync(kwPath)) {
  console.error('[DATA ERROR] Missing docs/seo/keyword-research.csv');
  errors++;
} else {
  const lines = fs.readFileSync(kwPath, 'utf8').trim().split(/\r?\n/);
  const header = lines[0];
  const expectedCols = [
    'keyword',
    'keyword_group',
    'search_intent',
    'target_url',
    'supporting_keywords',
    'supporting_urls',
    'priority',
    'competition',
    'serp_observation',
    'source',
    'verified_search_volume',
    'research_date',
    'content_status',
  ];
  if (header !== expectedCols.join(',')) {
    console.error('[DATA ERROR] Keyword CSV header mismatch:', header);
    errors++;
  }
  const count = lines.length - 1;
  console.log(`[DATA] Keyword research CSV contains ${count} rows.`);
  if (count < 100) {
    console.error(`[DATA ERROR] Expected at least 100 keywords, got ${count}`);
    errors++;
  }
}

if (errors > 0) {
  console.error(`[DATA] Failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('[DATA] All data checks passed.');
