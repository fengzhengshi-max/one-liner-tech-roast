// make.fun entry program: tech-roast
// Writes the competition entry text to /output/entry.txt.
// Node 22, no dependencies, no network, deterministic output.
// Revised: entry text is written byte-for-byte with no trailing newline,
// so the output file length equals the entry length exactly.
import { mkdirSync, writeFileSync } from "node:fs";

const entry: string = "AI will happily write you a ten-page report in seconds, then confidently cite three books that do not exist.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
