import { mkdirSync, writeFileSync } from "node:fs";

// One original line. The bake-off analogy carries all four beats a grandma
// needs: people and their robot helpers build things, enter them in
// contests, everyone can see the scores, and the best bakers get paid.
const LINE =
  "Grandma, imagine a bake-off where people and their robot helpers build clever little gadgets, enter them in contests, and everyone can see the scores — the best bakers take home real money.";

// Guard: the gate wants 1-280 chars, a single line, no trailing newline.
if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate (length ${LINE.length})`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
