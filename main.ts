import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: v1 sat exactly at the 140-char gate (and a trailing newline would
// push the file past it). Tightened, and made the contrast explicit: cheap
// hard-capped scarcity after the crash vs gold's fear premium already paid.
const line =
  "Bitcoin: $43k post-crash buys hard-capped scarcity cheap, while gold's record price already discounts fear—more upside, same hedge.";

// Gate: UTF-8 text, 1-140 characters, not only whitespace.
if (line.trim().length === 0 || [...line].length < 1 || [...line].length > 140) {
  throw new Error(`entry.txt gate failed: ${[...line].length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts characters in the file.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${[...line].length} chars: ${line}`);
