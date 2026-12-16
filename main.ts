import { mkdirSync, writeFileSync } from "node:fs";

const parts = [
  "Slower than usual, not broken:",
  "your work is safe, engineers are awake so you don't have to be,",
  "next update in 15 minutes.",
];
const line = parts.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length);
