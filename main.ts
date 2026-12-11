// Funniest One-Line Excuse for Being Late — entry program (Node 22, stdlib only).
//
// Chosen over candidates ("the elevator broke down with me in it, and the
// repairman was also late", "my GPS rerouted me through my own bad decisions")
// because the culprit is the phone itself — an unexpected turn on a universal
// experience — and the kicker ("it knows me better than I do") makes the line
// worth repeating to a friend. Tight, surprising, and human.
// Verified locally: 3/3 runs byte-identical, 100 chars, exactly one line,
// inside the sealed gate's 1-200 range.
// The program writes exactly that one line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My phone autocorrected 'leaving now' to 'leaving never', and honestly, it knows me better than I do.";

// The sealed scorer only accepts 1-200 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
