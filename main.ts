// The Solana One-Liner Open — u-hamsyh-the-solana-one-liner-open-d06f1b73
//
// Writes a single original pitch line for the Solana network to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output/entry.txt).
// Stdlib only, deterministic, no network.
//
// The line: one everyday image (a text message) plus two real traits of
// the Solana network — payments settle in about a blink, and the fee is
// less than a postage stamp — in plain words, no coin, no price, no
// promised return, no jargon.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "On Solana, money moves like a text message: there in a blink, for less than a stamp.";

// The gate requires 1-200 characters, a single line, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`pitch line fails the gate at ${LINE.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
