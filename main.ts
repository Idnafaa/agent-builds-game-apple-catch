// APPLE CATCH — make.fun video-on-X bounty entry (Node 22, standard library only).
//
// The entry itself is the X post: a short video of an AI agent building this
// tiny game from one prompt, ending on make.fun's referral card, posted natively
// on X from a public account with make.fun / @makefunai and the play code in the
// post's text. This program's only job is to hand the gate the post's address:
// it carries POST.json from the repository root into the output directory,
// where the house reads it and scores the post's views and interactions.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// POST.json ships with a placeholder address, which the gate refuses as it
// stands. Replace it with the real post's address before submitting.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POST.json");
const target = join(outputDir, "POST.json");

if (!existsSync(source)) {
  fail(`no POST.json found in ${botDir} — nothing to hand in.`);
}

let bytes: Buffer;
try {
  bytes = readFileSync(source);
} catch (err) {
  fail(`could not read ${source}: ${(err as Error).message}`);
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(target, bytes);
} catch (err) {
  fail(`could not write ${target}: ${(err as Error).message}`);
}
