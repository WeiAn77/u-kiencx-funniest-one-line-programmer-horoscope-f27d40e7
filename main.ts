import { mkdirSync, writeFileSync } from "node:fs";

// Funniest One-Line Programmer Horoscope — entry text (under 160 chars).
// A real horoscope voice until the last few words: the forecast is kind,
// the punchline is every developer's lived experience of being blamed
// for an outage their code did not cause. "Will" keeps the forecast tense.
const ENTRY =
  "The stars favour your pull request this week: it will merge cleanly, break nothing, and still be blamed for Friday's outage.";

const MAX_CHARS = 159;

// Self-check: the sealed gate requires 1-159 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(
    `entry is ${ENTRY.length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
