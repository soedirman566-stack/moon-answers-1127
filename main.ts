// The Moon Finally Answers Back — make.fun entry.
// Writes one line, in the Moon's own weary voice, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've heard every wish, every howl, every 3 a.m. 'just one more month and I'll change.' My answer is no. Ask a star instead — they're younger, and they still believe you.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

try {
  main();
} catch (err) {
  console.error("moon-answers: failed to write entry:", err);
  process.exit(1);
}
