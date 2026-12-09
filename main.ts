import { mkdirSync, writeFileSync } from "node:fs";

// One direction, one catalyst, one exact invalidation level.
const direction = "falls";
const target = "$1,380";
const triggerLow = "$1,407";
const invalidation = "$1,468";

const first =
  `ETH ${direction} tomorrow to ${target}, driven by stop-loss selling ` +
  `once the ${triggerLow} intraday low breaks.`;
const second = `Invalidation: a daily close above ${invalidation}.`;
const entry = `${first} ${second}`;

if (entry.length < 1 || entry.length > 240) {
  throw new Error(`entry length out of range: ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`characters: ${entry.length}`);
