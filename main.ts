// Boost entry for make.fun bounty boost-x-daily-20261129-2300 (Node 22, standard
// library only). The entry itself is four quote posts on X, each answering a
// different one of @makefunai's newest posts — the Suika watermelon game, the
// best-game winners, the Fastlane video tool, and the TikTok-ads bounty — and
// this program only hands in their addresses. It copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0, which is all the program
// has to do. Nothing it writes is scored: the house reads POSTS.json from the
// repository and the posts' reposts, quotes and likes from X.
//
// The POSTS.json shipped here holds placeholder addresses, so the house refuses
// it as it stands, before grading. Replace each placeholder with the real address
// of the post (Share, then Copy link) after posting on X, then submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
