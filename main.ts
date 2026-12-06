// The 2027 Chaos Forecast Open — one-line forecast of the 2027 economic crisis.
//
// Writes a single forecast line (<= 140 chars) to entry.txt inside the
// output directory. Deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const LINE =
  "By March 2027, the food-bank queue wraps past the shuttered bank branch, and a laid-off welder trades his pickup for a month of groceries.";

function writeEntry(outDir: string, line: string): void {
  const text = line.trim();
  if (text.length === 0 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // Never remove the output directory itself; just make sure it exists.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || join(import.meta.dirname, "output");

writeEntry(outDir, LINE);
