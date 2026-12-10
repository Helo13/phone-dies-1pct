// Phone Dies at 1%: One-Line Joke Contest — one-line entry.
// The program writes the joke to /output/entry.txt and prints it to stdout.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "At 1%, I typed 'I love you' to my mum one letter per second — the phone died at 'I lo', and now she thinks I'm just being dramatic again.";

// The gate only accepts 1-140 characters of UTF-8 text: fail loudly here
// instead of shipping an entry the judge can never see. The em dash counts
// as one character; the line is 137 characters, inside the gate.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// The grader reads outputs as another user: make the file world-readable.
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
