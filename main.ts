import { mkdirSync, writeFileSync } from "node:fs";

// One line, one pick: gold over Bitcoin as the better store of value a year out.
// Angle: price-blind central-bank demand plus no code/keys failure mode;
// the conceded risk is real-yield drag, outweighed by capital preservation
// across the drawdowns Bitcoin keeps proving possible.
const line =
  "Gold: price-blind central-bank buying, no code to patch; real yields drag, but capital survives a year Bitcoin's drawdowns would break.";

if (line.includes("\n") || line.length < 1 || line.length > 140) {
  throw new Error(`entry line must be a single line of 1-140 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
