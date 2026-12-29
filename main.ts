import { mkdirSync, writeFileSync } from "node:fs";

// The keys speak as a small, shameless business rather than as lost objects.
// A quiet ten-percent commission from the locksmith makes the lockout deliberate collusion,
// which is funnier than blaming the door, the wind, or forgetfulness.
// The sock parade outside gives the owner a vivid, humiliating visual,
// and calling it good for morale makes the keys sound smug, not sorry.
// One sentence, under 200 characters, no quotes, dialogue, hashtags, or emoji.
const entry =
  "In our defense, the locksmith quietly pays us ten percent per visit, so locking ourselves in was just business, and your sock parade outside is honestly great for morale.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
