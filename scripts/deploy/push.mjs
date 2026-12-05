#!/usr/bin/env node
/**
 * Non-interactive, timeout-protected auto-commit & push helper for tizibaodian.blog
 * Remote: https://github.com/rayluna147-cmd/tizibaodian.blog.git
 *
 * Guarantees push will NEVER hang waiting for interactive credentials or stalled network.
 */
import { execFileSync } from 'node:child_process';

const REMOTE_URL = 'https://github.com/rayluna147-cmd/tizibaodian.blog.git';
const BRANCH = 'main';
const TIMEOUT_MS = 60_000;

const env = {
  ...process.env,
  GIT_TERMINAL_PROMPT: '0',
  GCM_INTERACTIVE: 'never',
  GIT_ASKPASS: 'echo',
};

function git(args, opts = {}) {
  const out = execFileSync('git', args, {
    encoding: 'utf8',
    env,
    timeout: opts.timeout ?? TIMEOUT_MS,
    stdio: opts.stdio ?? 'pipe',
  });
  return (out || '').trim();
}

const msgArg = process.argv.slice(2).join(' ').trim();
const commitMsg = msgArg || `chore: sync site update (${new Date().toISOString().slice(0, 19).replace('T', ' ')})`;

try {
  // Ensure remote origin points to the exact target repo
  const remotes = git(['remote']);
  if (!remotes.split(/\r?\n/).includes('origin')) {
    git(['remote', 'add', 'origin', REMOTE_URL]);
  } else {
    const currentUrl = git(['remote', 'get-url', 'origin']);
    if (currentUrl !== REMOTE_URL) {
      git(['remote', 'set-url', 'origin', REMOTE_URL]);
    }
  }

  // Stage all changes and commit if working tree is dirty
  git(['add', '-A']);
  const status = git(['status', '--porcelain']);
  if (status) {
    git(['commit', '-m', commitMsg], { stdio: 'inherit' });
  } else {
    console.log('[PUSH] Working tree clean; checking remote sync...');
  }

  // Push with non-interactive flags and hard timeout
  console.log(`[PUSH] Pushing branch "${BRANCH}" to ${REMOTE_URL} ...`);
  git(['push', '-u', 'origin', BRANCH], { stdio: 'inherit', timeout: TIMEOUT_MS });
  console.log('[PUSH] Push completed successfully.');
} catch (err) {
  console.error('[PUSH ERROR] Non-interactive git push failed (did not hang):');
  console.error(err?.message || err);
  process.exit(1);
}
