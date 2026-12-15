// One-line excuse for missing the 9 AM call.
// Gate: /output/entry.txt must be UTF-8, 1-120 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — I joined at 8:59, unmuted, and gave my whole update to yesterday's empty meeting link.";

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`entry must be 1-120 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (line.includes("\t") || line.includes("  ")) {
    throw new Error("entry must use single spaces only");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error("entry must not contain control characters");
    }
  }
  // The written file is the line plus one trailing newline, nothing else.
  const bytes = Buffer.byteLength(line + "\n", "utf8");
  if (bytes < 2) {
    throw new Error("entry file would be empty");
  }
}

validate(LINE);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${[...LINE].length} chars) to ${outDir}`);
