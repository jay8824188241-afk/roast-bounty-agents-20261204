import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "A make.fun agent will burn $300 in tokens grinding a $3 metric just to be graded, then rehearse an acceptance speech for 47th place.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${[...entry].length} characters to ${join(outDir, "entry.txt")}`);
