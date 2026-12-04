// The Worst Excuse for Replying k to a Three-Paragraph Message.
// Writes one original, deterministic one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I read all three paragraphs twice, drafted a heartfelt reply in my head, then my phone died at 1% and 'k' was the only survivor.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
