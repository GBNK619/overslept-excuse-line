// overslept-excuse-line
// Writes the one-line entry to entry.txt. The output directory comes
// from MAKEFUN_OUTPUT_DIR when set; otherwise the file lands next to
// this module, so `node main.ts` works from any working directory.

import { writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "My bed filed a custody claim at 6 a.m. and the court of my spine ruled in its favour until nine.";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (fromEnv) {
    return resolve(fromEnv);
  }
  return dirname(fileURLToPath(import.meta.url));
}

function main(): void {
  if (ENTRY.length !== 96) {
    throw new Error(`Entry must be 96 characters, got ${ENTRY.length}.`);
  }
  const destination = join(outputDirectory(), "entry.txt");
  // Exact text, UTF-8, no trailing newline.
  writeFileSync(destination, ENTRY, { encoding: "utf8" });
}

main();
