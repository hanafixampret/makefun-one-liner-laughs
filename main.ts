import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I asked my AI assistant for motivation, so it booked me a meeting with myself titled 'Disappointment Review.'";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (!/[.!?]['"]?$/.test(ENTRY)) {
  throw new Error("entry must end with terminal punctuation");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
