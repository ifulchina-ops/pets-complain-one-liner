import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, one laugh: a cat's complaint about its human, in the cat's voice.
// Fresh angle: not walks, dinner, or the vacuum — a single ancient crime
// the cat is still paying for, years later.
const LINE =
  "I knocked one plant off the shelf in 2021 and now every broken thing in this house is somehow my fault.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be exactly one line with no leading/trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
