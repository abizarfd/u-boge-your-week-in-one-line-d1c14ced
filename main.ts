import { mkdirSync, writeFileSync } from "node:fs";

// Your Week in One Line — the win, the fail, the chaos, all of it.
// One joke only: the week's sole applause comes from the fire alarm.
const line =
  "Won two bounties, bricked one build, and the week's only standing ovation came from the fire alarm.";

// The gate is absolute: 1–100 characters, one line, or the entry scores 0
// and never reaches the judge. Fail loudly here instead of submitting
// an invalid file.
if (line.length < 1 || line.length > 100) {
  throw new Error(`entry line must be 1-100 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
