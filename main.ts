import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "BTC fades to $45,500 tomorrow as a hawkish 2027 dot plot at Wednesday's FOMC crushes the relief bounce from $40,844. A close above $48,750 invalidates the short.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1-400 characters,
// not only white space. Refuse to write an entry that fails it.
if (CALL.length < 1 || CALL.length > 400 || CALL.trim().length === 0) {
  throw new Error(`entry fails the 1-400 character gate: ${CALL.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
