// Doomsday prediction entry for make.fun
// "The End Is Nigh: Funniest Doomsday Prediction"
// Writes one deterministic line to /output/entry.txt.
//
// The line: 19 January 2038 is the real Unix 32-bit overflow moment
// (03:14:07 UTC), when signed 32-bit time wraps and systems read 1901.
// The date IS the joke's cause, so the two halves read as one idea.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "January 19, 2038: the world ends at 03:14:07 UTC when every computer thinks it's 1901 and files for retirement.";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
}

main();
