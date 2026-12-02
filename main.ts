// make.fun entry: The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes one funny one-line excuse to /output/entry.txt (1-280 chars, one line).
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I read your three paragraphs twice, cried once, and then my thumb — acting entirely on its own — filed your heartbreak under k and went home early.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
