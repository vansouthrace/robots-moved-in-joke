// The Robots Moved In — one-line joke entry.
// Writes a single-line joke about robots taking over everyday life to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "My fridge just sent me a grocery list saying 'you forgot the milk again, Dave' — I don't even know a Dave.";

function main(): void {
  const line = JOKE.trim();
  // The gate requires 1-240 characters of non-whitespace text on a single line.
  if (line.length < 1 || line.length > 240) {
    throw new Error(`joke must be 1-240 characters, got ${line.length}`);
  }
  if (!/\S/.test(line)) {
    throw new Error("joke must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line, "utf8");
  console.log(`wrote ${line.length}-character joke to ${outPath}`);
}

main();
