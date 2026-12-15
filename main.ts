// The Cake Asked Me to Stop
// The program writes its entry text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const entry = "3:07 a.m. You opened me, stared, closed me, then returned with a spoon. The cake would like me to stop enabling you.";

function countChars(text: string): number {
  return [...text].length;
}

function isValid(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 160) return false;
  if (text.trim() !== text) return false;
  if (!text.startsWith("3:07 a.m.")) return false; if (!/spoon/.test(text) || !/enabling/.test(text)) return false;
  return true;
}

function main(): void {
  if (!isValid(entry)) {
    throw new Error(
      `entry must be 1-160 characters, got ${countChars(entry)} chars`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), entry, { encoding: "utf8", mode: 0o644 });
}

main();
