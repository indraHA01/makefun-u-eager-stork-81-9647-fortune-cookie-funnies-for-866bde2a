// Fortune Cookie Funnies for Engineers — entry writer.
// Writes one fortune-cookie line to /output/entry.txt (or $OUTPUT_PATH).
// The entry: a classic fortune opening, an engineer's twist, punchline last.

export const FORTUNE =
  "You will meet your soulmate during the incident review. They caused the incident.";

export function validateEntry(text: string): void {
  if (typeof text !== "string" || text.length < 1 || text.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

validateEntry(FORTUNE);
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, FORTUNE, "utf8"); // no trailing newline: file is exactly the entry
console.log(`Wrote ${FORTUNE.length} characters to ${outputPath}`);
