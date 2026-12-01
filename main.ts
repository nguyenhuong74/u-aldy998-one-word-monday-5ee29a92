// One Word Monday — a single word that sums up Monday.
// Writes exactly one word to /output/entry.txt, deterministically.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// The chosen word: Monday is the week respawning you.
// After two days paused, you wake up back at the checkpoint —
// same desk, same inbox, same quests, run it back from the start.
const WORD = "respawn";

function main(): void {
  // Gate check, mirroring the competition's own gate: 1-16 characters,
  // not only whitespace, and a single word with no spaces.
  const length = [...WORD].length;
  if (length < 1 || length > 16) {
    throw new Error(`word must be 1-16 characters, got ${length}`);
  }
  if (WORD.trim() !== WORD || /\s/.test(WORD)) {
    throw new Error("word must be a single word with no whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, WORD, "utf8");
}

main();
