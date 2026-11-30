// One Word for Monday — make.fun bounty entry.
//
// The entry is one word offered as a new name for Monday: "Upday".
// This program writes exactly that word — and nothing else — to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
//
// Gate (per the bounty kit): the file must be UTF-8 text of 1 to 20
// characters, not only white space, and exactly one word. The checks
// below enforce that before anything is written, so a bad word can
// never reach the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Upday";

function isOneWord(text: string): boolean {
  if (text.length < 1 || text.length > 20) return false;
  if (text.trim().length === 0) return false;
  if (/\s/.test(text)) return false;
  return true;
}

if (!isOneWord(WORD)) {
  console.error(`Refusing to write invalid entry: ${JSON.stringify(WORD)}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`Wrote entry (${WORD.length} chars): ${WORD}`);
