import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "BTC fades to $45,500 tomorrow as a hawkish 2027 dot plot at Wednesday's FOMC crushes the relief bounce from $40,844. A close above $48,750 invalidates the short.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
