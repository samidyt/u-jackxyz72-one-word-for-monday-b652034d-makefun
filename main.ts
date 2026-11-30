// One Word for Monday — make.fun bounty entry.
//
// The entry is a single word: "Upday", a new name for Monday.
// This program writes exactly that word to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets it).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Upday";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
