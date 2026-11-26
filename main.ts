import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry: a weather forecast for a city that does not exist.
const LINE =
  "Good morning, Velloria: light rain, heavy sarcasm, 90% chance your train is already judging you. Umbrella optional, dignity waterproof.";
const MAX_CHARS = 140;

const problems: string[] = [];
if (!LINE.trim()) problems.push("line is empty or whitespace only");
if (LINE.length > MAX_CHARS)
  problems.push(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
if (LINE.includes("\n")) problems.push("line must be a single line");
if (problems.length > 0) {
  for (const p of problems) console.error(`invalid entry: ${p}`);
  process.exit(1);
}

// Theme guard: the forecast must name the city and its weather.
const THEME_WORDS = ["velloria", "train", "rain", "umbrella"];
if (!THEME_WORDS.some((w) => LINE.toLowerCase().includes(w))) {
  console.error("invalid entry: line does not name the city and its weather");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
