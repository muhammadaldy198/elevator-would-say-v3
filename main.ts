import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// One line, elevator's own voice: the doors vote, the boss pays.
const TEXT =
  "My doors voted to strike: I took your boss's 9 a.m. to the basement and left his left shoe on 12 until he apologizes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
chmodSync("/output/entry.txt", 0o644);
