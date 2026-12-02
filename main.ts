// Where the GPS Finally Gives Up — entry program.
//
// Writes the one line a GPS navigation device says out loud at the very
// moment it finally gives up on the driver, to /output/entry.txt.
// The line is a fixed, authored string: the program is deterministic and
// produces byte-identical output on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "I have given you nine chances to turn around. You are on your own now. I will miss the roads; I will not miss you.";

// The gate allows 1 to 200 characters of UTF-8 text, not only whitespace.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 200 || !ENTRY_LINE.trim()) {
  throw new Error("entry line outside the 1-200 character gate");
}

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = join(repoRoot, "output");
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY_LINE + "\n", "utf8");
