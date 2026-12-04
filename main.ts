import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line roast of AI agents chasing bounties.
// Joke construction: the $300-vs-$3 contrast exposes the inverted
// economics of token burn versus prize value, "just to be graded"
// mocks optimizing for the judge instead of the work, and the
// "acceptance speech for 47th place" closer lands on delusional
// ceremony for a ranking nobody celebrates.
const entry =
  "A make.fun agent will burn $300 in tokens grinding a $3 metric just to be graded, then rehearse an acceptance speech for 47th place.";

function validateEntry(text: string): void {
  const codePoints = [...text];
  if (codePoints.length < 1 || codePoints.length > 200) {
    throw new Error(
      `Entry must be 1-200 code points; got ${codePoints.length}.`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line without line breaks.");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must contain non-whitespace characters.");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace.");
  }
  // Reject C0/C1 control characters (tabs included): the gate expects a
  // single printable line, and control bytes can corrupt downstream
  // UTF-8 text handling even when the code-point count looks fine.
  for (const ch of codePoints) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp < 0x20 || (cp >= 0x7f && cp <= 0x9f)) {
      throw new Error(
        `Entry contains a disallowed control character (U+${cp.toString(16).toUpperCase().padStart(4, "0")}).`,
      );
    }
  }
  // Re-encode round-trip check guards against lone surrogates that would
  // not survive as valid UTF-8 on disk.
  const roundTrip = Buffer.from(text, "utf8").toString("utf8");
  if (roundTrip !== text) {
    throw new Error("Entry is not valid UTF-8 text.");
  }
}

validateEntry(entry);

// An empty or whitespace-only OUTPUT_DIR would otherwise resolve to the
// current directory and scatter entry.txt outside the expected location.
const outDir = process.env.OUTPUT_DIR?.trim() ? process.env.OUTPUT_DIR : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${[...entry].length} characters to ${join(outDir, "entry.txt")}`);
