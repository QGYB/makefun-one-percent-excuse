import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I warned you about my battery at twenty, ten and five percent; at one, I'm dying purely to protect my credibility.";

// Count code points, not bytes or UTF-16 units.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`Entry must be 1 to 200 characters, got ${charCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

console.log(`Wrote /output/entry.txt (${charCount} characters)`);
