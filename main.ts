// Gold or Bitcoin: one line, one year out.
// Entry program: writes the single-line pick to /output/entry.txt.
//
// Pick: Bitcoin. The mechanism is supply elasticity. Gold's supply
// answers price — a higher price pulls more mine output, more
// recycling, more above-ground selling. Bitcoin's supply never
// answers price: 21 million coins, issuance on a fixed schedule.
// Over one year, steady institutional buying (ETFs, pension
// allocations) chasing a fixed-supply asset has nowhere to go
// except into price. Volatility is conceded up front; the claim
// is about where a year of that flow ends up.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin: volatile, but a year of ETF and pension buying chases 21 million fixed coins; gold's supply answers price, Bitcoin's never will.";

function main(): void {
  // Gate: 1-140 characters, single line, not only whitespace.
  if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
    throw new Error(`entry line out of gate: ${LINE.length} chars`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
