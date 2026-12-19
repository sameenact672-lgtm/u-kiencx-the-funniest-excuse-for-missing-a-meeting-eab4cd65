import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I rehearsed my part in the shower so convincingly that my brain checked me in as present.";

// Self-check against the kit rules before writing: one sentence,
// at most 20 words, 1-150 characters.
const words = line.split(/\s+/).filter(Boolean);
if (
  line.length < 1 ||
  line.length > 150 ||
  words.length > 20 ||
  !line.endsWith(".") ||
  line.includes("\n")
) {
  console.error("entry line fails the kit rules");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
