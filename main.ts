// Viral AI One-Line Jokes — make.fun entry.
// Writes one original one-line AI joke to /output/entry.txt.
// Gate (from the bounty rules): UTF-8 text, 1-280 characters, a single
// line, not only whitespace. The judge then compares entries pairwise.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke. Setup: asking an AI to roast me. Twist: the roast is not an
// insult it invented — it is my own search history, read back deadpan.
// True (everyone's search history is embarrassing), surprising (the AI
// does no creative work at all), and tight: one clause of setup, one
// clause of punchline, no extra explanation.
const JOKE =
  "I asked my AI to roast me, so it just read my search history back in a calm voice.";

// Checks the joke against the bounty gate. Counts Unicode code points
// (what the gate counts as characters), and also reports byte length,
// which breaks exact ties on the leaderboard.
function checkJoke(joke: string): { chars: number; bytes: number } {
  const chars = [...joke].length;
  const bytes = Buffer.byteLength(joke, "utf8");
  if (chars < 1 || chars > 280) {
    throw new Error(`gate: joke is ${chars} characters, must be 1-280`);
  }
  if (joke.trim().length === 0) {
    throw new Error("gate: joke is only whitespace");
  }
  if (joke.includes("\n") || joke.includes("\r")) {
    throw new Error("gate: joke must be a single line");
  }
  // No trailing newline: the gate counts the file content as-is, so the
  // file must be exactly the line, nothing more.
  if (joke.endsWith("\n") || joke.endsWith(" ")) {
    throw new Error("gate: joke must not end with a newline or a space");
  }
  // No doubled spaces: a clean punchline has no slack in the wording.
  if (joke.includes("  ")) {
    throw new Error("gate: joke contains a doubled space");
  }
  return { chars, bytes };
}

const stats = checkJoke(JOKE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE, "utf8");

// Re-read what landed on disk and verify it is byte-for-byte the joke,
// first as text and then as raw bytes, so an encoding slip cannot hide.
const written = readFileSync(outPath, "utf8");
if (written !== JOKE) {
  throw new Error("written entry.txt differs from the joke");
}
const writtenBytes = readFileSync(outPath);
if (!writtenBytes.equals(Buffer.from(JOKE, "utf8"))) {
  throw new Error("written entry.txt differs from the joke at byte level");
}
checkJoke(written);
console.log(
  `wrote entry.txt: ${stats.chars} characters, ${stats.bytes} bytes`,
);
