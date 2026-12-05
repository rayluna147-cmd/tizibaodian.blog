#!/usr/bin/env node
/**
 * Content quality validator for Markdown collections
 */
import fs from 'node:fs';
import path from 'node:path';

const contentRoot = path.resolve(process.cwd(), 'src/content');
const collections = ['articles', 'knowledge', 'guides', 'reviews'];

let totalFiles = 0;
let totalChars = 0;
let errors = 0;
const seenSeoTitles = new Set();

for (const col of collections) {
  const dir = path.join(contentRoot, col);
  if (!fs.existsSync(dir)) continue;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));

  for (const file of files) {
    totalFiles++;
    const full = path.join(dir, file);
    const text = fs.readFileSync(full, 'utf8');

    const titleMatch = text.match(/^seoTitle:\s*"(.+?)"/m);
    const descMatch = text.match(/^description:\s*"(.+?)"/m);
    const directMatch = text.match(/^directAnswer:\s*"(.+?)"/m);
    const updatedMatch = text.match(/^updatedAt:\s*"(\d{4}-\d{2}-\d{2})"/m);

    if (!titleMatch) {
      console.error(`[CONTENT ERROR] ${col}/${file} missing seoTitle`);
      errors++;
    } else {
      if (seenSeoTitles.has(titleMatch[1])) {
        console.error(`[CONTENT ERROR] Duplicate seoTitle in ${col}/${file}: ${titleMatch[1]}`);
        errors++;
      }
      seenSeoTitles.add(titleMatch[1]);
    }
    if (!descMatch) {
      console.error(`[CONTENT ERROR] ${col}/${file} missing description`);
      errors++;
    }
    if (!directMatch) {
      console.error(`[CONTENT ERROR] ${col}/${file} missing directAnswer`);
      errors++;
    }
    if (!updatedMatch) {
      console.error(`[CONTENT ERROR] ${col}/${file} missing updatedAt`);
      errors++;
    }

    const body = text.replace(/^---[\s\S]*?---/, '').trim();
    const cjkCount = (body.match(/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/g) || []).length;
    totalChars += body.length;
    const isWeeklyDispatch = /^code:\s*"WK-/m.test(text);
    const minChars = isWeeklyDispatch ? 1800 : file.endsWith('-review.md') ? 4500 : 8000;
    if (body.length < minChars) {
      console.error(`[CONTENT ERROR] ${col}/${file} body too short (${body.length} chars, cjk=${cjkCount}, min=${minChars})`);
      errors++;
    }
  }
}

console.log(`[CONTENT] Audited ${totalFiles} markdown articles (${totalChars.toLocaleString()} total body chars).`);
if (errors > 0) {
  console.error(`[CONTENT] Failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('[CONTENT] All content checks passed.');
