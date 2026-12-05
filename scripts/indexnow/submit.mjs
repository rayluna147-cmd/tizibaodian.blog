#!/usr/bin/env node
/**
 * Bing / IndexNow URL Submission Script for https://tizibaodian.blog
 * Usage:
 *   node scripts/indexnow/submit.mjs https://tizibaodian.blog/airport/recommend/
 *   node scripts/indexnow/submit.mjs --from-sitemap
 *   node scripts/indexnow/submit.mjs --dry-run --from-sitemap
 *
 * Note: HTTP 200 / 202 indicates submission accepted by IndexNow endpoint,
 * NOT that crawling or indexing is already complete.
 */

import fs from 'node:fs';
import path from 'node:path';

const HOST = 'tizibaodian.blog';
const KEY = 'tizibaodian-indexnow-2026-8f4a9c2e1b7d';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const fromSitemap = args.includes('--from-sitemap');

let urlList = args.filter((a) => a.startsWith('http://') || a.startsWith('https://'));

if (fromSitemap) {
  const sitemapPath = path.resolve(process.cwd(), 'dist/sitemap-0.xml');
  if (!fs.existsSync(sitemapPath)) {
    console.error(`[IndexNow] Missing ${sitemapPath}. Run "npm run build" first.`);
    process.exit(1);
  }
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  urlList = [...new Set([...urlList, ...matches])];
}

if (urlList.length === 0) {
  console.log('Usage: node scripts/indexnow/submit.mjs [--dry-run] [--from-sitemap | <url1> <url2> ...]');
  process.exit(0);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`[IndexNow] Prepared ${urlList.length} URL(s) for ${HOST}`);
if (dryRun) {
  console.log('[IndexNow] Dry run mode — payload preview:');
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`[IndexNow] Endpoint HTTP status: ${res.status} ${res.statusText}`);
if (res.ok) {
  console.log('[IndexNow] Submission accepted by IndexNow API (NOTE: accepted != crawled or indexed yet).');
} else {
  const text = await res.text();
  console.error('[IndexNow] Submission failed:', text);
  process.exit(1);
}
