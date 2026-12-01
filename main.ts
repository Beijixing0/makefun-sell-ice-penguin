// Sell Ice to a Penguin in One Line
// make.fun competition: u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
//
// One sales line to a penguin. It never argues the penguin needs ice:
// it reframes the ice as a limited-edition, glacier-chilled, artisanal
// snow cube, then flatters the igloo. The pitch is the product, and
// the penguin is the only customer who already lives on the stuff.

const ENTRY =
  "It's not ice — it's a limited-edition, glacier-chilled, artisanal snow cube, and your igloo deserves better than tap water.";

// The gate for this bounty is 1 to 199 characters of UTF-8 text, not
// only whitespace. Refuse to write an entry that cannot pass it.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-199 gate`);
}

// A one-liner must stay one line: a stray newline would break the
// entry's shape even if the character count still passed.
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
