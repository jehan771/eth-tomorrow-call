// ETH Tomorrow: Sharpest Price Call Wins.
// Entry program: writes the frozen one-sentence ETH call for the next
// trading day to /output/entry.txt. The call was chosen by local
// head-to-head evaluation (see LOCAL_EVAL.md): LONG vs SHORT judged on the
// published brief, then iterated on catalyst precision and invalidation.
// Market data frozen at build time, 9 Dec 2026 ~08:30 WIB (verified live):
// ETH ~$1,430 (CoinGecko $1,427.35; Finnhub 1428.74 USDT; CoinGlass
// $1,434.9), -13.8% over 7 days, daily RSI ~28 (oversold), support S1
// $1,381, pivot/resistance $1,466-$1,500. Catalyst: the Fed announces its
// rate decision tomorrow, 10 Dec (FOMC 9-10 Dec) — the most specific and
// checkable catalyst for the target day. Direction LONG: a rate-cut
// repricing lifts an oversold ETH; invalidation $1,381 sits below the
// current price, so a break of today's support proves the call wrong.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Long ETH tomorrow \u2014 the Fed announces its rate decision with ETH oversold at $1,430 after a 14% weekly slide; wrong below $1,381.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The gate allows 1-240 characters of UTF-8, not only whitespace, in 1-2
// sentences: one direction + one key catalyst + one exact invalidation.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`line fails gate: ${LINE.length} chars`);
}

function main(): void {
  // Clear only the CONTENTS of /output — never remove, move or chmod the
  // folder itself. Then write the single frozen line, deterministically.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }
  writeFileSync(OUTPUT_FILE, LINE, "utf8");
  console.log(`wrote ${OUTPUT_FILE} chars=${LINE.length}`);
}

main();
