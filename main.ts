import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Dearest team, please forgive me: at 3:04 a.m. I deleted the entire production database — wholly my fault. I'm dreadfully sorry; I'll make tea, stay all night, and help restore every last row.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`${line.length} characters`);
