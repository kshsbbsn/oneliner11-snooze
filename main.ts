// SPDX-License-Identifier: MIT
import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "Alarm, final counteroffer: five silent minutes now, I stop hiding you under laundry, and tomorrow I rise like a person who has never breached a contract.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", entry + "\n", "utf8");
}

console.log(entry);
