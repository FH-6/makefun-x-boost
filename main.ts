// This entry quotes make.fun's newest posts on X. The house reads POSTS.json
// from the repo and counts from X; nothing the program writes is scored.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (error) {
  console.error('Failed to copy POSTS.json:', error);
  process.exit(1);
}
