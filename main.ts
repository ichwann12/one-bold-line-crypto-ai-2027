// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold prediction line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Standard library only; reads the output directory from the environment.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "By the end of 2027, an autonomous AI agent will hold and spend a top-100 crypto treasury with no human ever signing a transaction.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR;

if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

if (PREDICTION.length < 1 || PREDICTION.length > 200) {
  throw new Error(`prediction is ${PREDICTION.length} chars, must be 1-200`);
}

mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, PREDICTION + "\n", { encoding: "utf8", mode: 0o644 });
