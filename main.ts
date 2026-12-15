// The Cake Asked Me to Stop — the one line a fridge texts its
// owner at 3 a.m.: dry, slightly needy, and keeping receipts on
// the second visit and the return with a spoon.
// Writes the line to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "3:07 a.m. You opened me, stared, closed me, then returned with a spoon. The cake would like me to stop enabling you.";

const CAP = 160;

function isValid(text: string): boolean {
  if ([...text].length < 1 || [...text].length > CAP) return false;
  if (text.trim() !== text || text.includes("\n")) return false;
  // Timestamp first, like a real text; the cake delivers the verdict.
  if (!text.includes("spoon")) return false;
  return text.startsWith("3:07 a.m.") && text.includes("enabling you");
}

function main(): void {
  if (!isValid(line)) {
    throw new Error(`line must be 1-${CAP} characters, got ${[...line].length}`);
  }
  const dir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
