// Your Game Character's One-Line Yelp Review of How You Play — make.fun entry.
// Node 22, standard library only, deterministic, no network.
// Writes exactly one line (1-199 characters) to /output/entry.txt;
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader's container.
//
// The character reviews the player in first person, Yelp-style: the
// one-star verdict up front, then ONE concrete habit — hoarding 99
// full-heal potions for a harder fight — and the punch lands on the
// final boss already being yesterday. No second joke stacked on top.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Final line, revised against the judge's brief: the death now happens
// in one concrete, humiliating scene — a level-3 slime — so the hoard
// is not just wasted, it is what killed the character. Still one habit,
// one scene, one punch: the final boss was yesterday.
const LINE =
  "1 star. I died to a level-3 slime holding 99 full-heal potions he was saving 'for a harder fight.' The final boss was yesterday.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
}
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
