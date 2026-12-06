// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// The entry is the posts themselves: up to 4 posts of our own on X, all from one
// account, each quoting or replying directly to a different one of make.fun's newest
// posts on x.com/makefunai, with make.fun (a link or written out) and our play code
// in each one's own words. The house reads POSTS.json from this repository and the
// posts' reposts, quotes and likes from X. Score = 2 x reposts + 2 x quotes + likes,
// summed over the posts.
//
// All this program has to do is copy POSTS.json to /output and exit 0 — the starter's
// job, plus a validity check so a malformed list fails loudly here instead of
// silently at the gate. Nothing this program writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Canonical post address, as the entry-link check reads it:
// https://x.com/<handle>/status/<id> (twitter.com passes too).
const POST_URL = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Read and validate the list. A bad list must fail here, with a message naming
// the problem, rather than copy a file the gate then refuses.
const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail('POSTS.json is not valid JSON');
}

if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
  fail('POSTS.json must be an object with a "posts" array');
}
const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts)) fail('POSTS.json "posts" must be an array');
if (posts.length === 0) fail('POSTS.json names no posts');
if (posts.length > 4) {
  fail(`POSTS.json names ${posts.length} posts, at most 4 are allowed`);
}

// Every post: a well-formed address, from one account, named once.
// Dedupe by post id, not by URL string: the same post written as an x.com
// address and again as a twitter.com address is still one post named twice.
let handle: string | null = null;
const seenIds = new Set<string>();
for (let i = 0; i < posts.length; i++) {
  const post = posts[i];
  if (typeof post !== 'string') fail(`posts[${i}] must be a URL string`);
  const m = POST_URL.exec(post);
  if (!m) fail(`posts[${i}] is not a post URL: ${post}`);
  if (seenIds.has(m[3])) fail(`post named twice: ${post}`);
  seenIds.add(m[3]);
  if (handle === null) handle = m[2];
  if (m[2] !== handle) {
    fail(`posts are from two accounts: ${handle} and ${m[2]}`);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
}
