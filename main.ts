// Rapid BTC Call Sprint — one-liner entry for make.fun.
// Writes a single committed BTC price call to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR when the harness sets it, else /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Final call, picked after drafting 5 variants and critiquing each against
// the judge criteria (see BUILD-NOTES.md in the work directory). It commits
// to one direction only: BTC breaks the printed intraday low ($41.5K) by
// Sunday, because the $3.8B liquidation cascade has not finished flushing
// forced sellers into thin weekend books. Reference price at build time:
// BTC ~$44,700 on 2026-12-05 ~04:30 UTC, after a ~15% one-day crash.
const call =
  "BTC loses $41.5K by Sunday: $3.8B liquidated, forced sellers aren't done, and thin weekend books can't absorb the next flush.";

// Gate guard: the entry must be one line of 1-160 UTF-8 characters.
// Normalize away any stray newline, then refuse to write anything invalid.
const entry = call.replace(/[\r\n]+/g, " ").trim();
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry length ${entry.length} is outside the 1-160 gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
