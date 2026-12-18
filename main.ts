// Boost X entry for make.fun (boost-x-daily-20261217-2000), Node 22, standard library only.
// The entry itself is four quote posts on X from @TrialMemeKing, each quoting a different
// @makefunai post and carrying make.fun plus its own play code. This program only copies
// POSTS.json from the repository root to the output directory and exits 0; the house reads
// POSTS.json from the repository and the posts' counts from X. Nothing written here is scored.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

process.umask(0o022);

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
  console.log('POSTS.json copied to ' + OUTPUT_DIR);
} catch (err) {
  console.error('POSTS.json could not be copied from ' + BOT_DIR + ': ' + err.message);
  process.exit(1);
}
