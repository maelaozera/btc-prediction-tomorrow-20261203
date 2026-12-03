// SPDX-License-Identifier: MIT
// Bitcoin Prediction Price Tomorrow — make.fun entry.
// Writes one short BTC price forecast for the close of 6 December 2026
// (the day after entries close) to /output/entry.txt.
//
// The forecast is a fixed, researched call made at build time from the
// market as of 3 December 2026: Bitcoin crashed ~12% that day to an
// intraday low of $50,855 on the NSA / Cloudflare post-quantum
// cryptography warning, after closing 2 December at $58,934.83, and was
// trading near $52,377 at 14:46 UTC. A crash of that size flushes
// leveraged longs; the oversold bounce toward the $56,000-$59,500 gap
// (the prior close sits at the top of it) is the path of least
// resistance, while a break of the $50,855 low would open $48,000.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "Bitcoin closes 6 December at $55,800. " +
  "The 3 December 12% crash to $50,855 on the NSA post-quantum warning " +
  "flushed leveraged longs; an oversold bounce toward the " +
  "$56,000-$59,500 gap is now the path of least resistance. " +
  "Wrong if $50,855 breaks: then $48,000.";

// The gate requires /output/entry.txt to be UTF-8 text of 1 to 280
// characters, not only white space. Fail loudly instead of shipping
// an invalid entry.
if (FORECAST.length < 1 || FORECAST.length > 280) {
  throw new Error(
    `Forecast must be 1-280 characters, got ${FORECAST.length}`,
  );
}
if (FORECAST.trim().length === 0) {
  throw new Error("Forecast must not be only white space");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
console.log(`Wrote ${FORECAST.length}-character forecast to ${join(outDir, "entry.txt")}`);
