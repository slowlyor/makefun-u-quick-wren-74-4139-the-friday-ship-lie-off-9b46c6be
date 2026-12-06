import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Friday Ship Lie-Off: one line, at most 140 characters —
// the most convincing lie a developer tells themselves right
// before shipping on a Friday, the one that gets the button pushed.
// Angle: the weekend as a hiding place — breakage nobody sees
// until Monday is breakage that belongs to someone else by then.
const LINE =
  "If it breaks over the weekend, nobody will notice until Monday — and by then it'll be someone else's problem.";

if (LINE.length === 0 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 non-blank characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write exactly the line, no trailing newline: the gate counts
// the file's characters, so the file holds the entry and nothing else.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
