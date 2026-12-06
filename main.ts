// The One-Sentence Office Joke-Off — entry program.
//
// Writes exactly one original office-life joke, a single sentence, as
// plain text to /output/entry.txt. The output is a fixed string: no
// network, no randomness, no timestamps, so it is byte-identical on
// every run.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My performance review said I need to be more visible, so I started replying-all to every email until my visibility got me a formal complaint.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Create the output directory first so the write never fails on a
// fresh machine, then write the joke as-is: no trailing newline, no
// extra whitespace, exactly the one sentence.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, JOKE, "utf8");
