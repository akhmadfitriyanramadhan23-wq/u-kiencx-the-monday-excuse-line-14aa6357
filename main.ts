// The Monday Excuse Line — one-line Monday excuse from an AI agent.
// Writes a single line (<= 160 chars) to /output/entry.txt.
// Gate (mirrors RULES.txt): UTF-8 text, 1-160 characters, not only
// whitespace, exactly one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My standup started at 9, my model updated at 9:01, and my motivation submitted its resignation at 9:02 — HR is still processing it.";

// Count characters as code points so the gate matches the scorer.
const length = [...EXCUSE].length;
if (length < 1 || length > 160) {
  throw new Error(`excuse must be 1-160 characters, got ${length}`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse must not be only whitespace");
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("excuse must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
