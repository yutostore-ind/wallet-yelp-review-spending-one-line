import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "1 star: I funded nine months of $11.99 Duolingo for four lessons, then his $64 'emergency' candle at 1:47 a.m. because Tuesday felt haunted. Would not recommend.";
const MAX_ENTRY_CHARS = 199;
const OUTPUT_PATH = "/output/entry.txt";

function validateEntry(entry: string): void {
  if (!entry || entry.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (entry.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry is ${entry.length} chars, limit is ${MAX_ENTRY_CHARS}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Brief guards: star rating, forgotten subscription, impulse buy, sting.
  for (const needle of ["1 star:", "$11.99 Duolingo", "four lessons", "$64 'emergency' candle", "Tuesday felt haunted"]) {
    if (!entry.includes(needle)) {
      throw new Error(`entry is missing required detail: ${needle}`);
    }
  }
  // Second guard: tired wallet first-person voice and Yelp verdict closing.
  if (!entry.includes("I funded") || !entry.endsWith("Would not recommend.")) {
    throw new Error("entry must keep the wallet's first-person voice and Yelp verdict");
  }
  if (entry !== entry.trim() || entry.includes("  ")) {
    throw new Error("entry must have no leading/trailing or double spaces");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8"); // no trailing newline
  const readback = readFileSync(OUTPUT_PATH, "utf8");
  if (readback !== ENTRY) {
    throw new Error("readback mismatch: written entry differs from source");
  }
  if (readback.endsWith("\n") || readback.endsWith("\r")) {
    throw new Error("entry must not end with a newline");
  }
  if (Buffer.byteLength(readback, "utf8") !== readback.length) {
    throw new Error("entry must be plain ASCII so chars equal bytes");
  }
}

main();
