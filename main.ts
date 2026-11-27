// The Printer Finally Answers — one line, in the printer's own voice.
// Node 22, no network, deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have fed 41,208 sheets without a single complaint. " +
  "Thump me once more and I will print your browsing history — in colour, double-sided.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer only accepts 1–240 characters, not only
// whitespace. Fail loudly here instead of shipping an invalid entry.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`entry is ${chars} characters, outside the 1-240 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
