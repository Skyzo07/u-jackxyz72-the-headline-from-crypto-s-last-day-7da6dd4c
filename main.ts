// The Headline From Crypto's Last Day — make.fun entry.
// Writes one newspaper headline to /output/entry.txt.
// Node stdlib only, no network, deterministic: two runs are byte-identical.
//
// The headline is assembled from its obituary-form parts: the death notice,
// then the classic "in lieu of flowers" formula with the donation swapped for
// fiat — the one thing crypto defined itself against. Crypto is 17:
// the Bitcoin whitepaper landed in 2008, the genesis block in 2009.
import { mkdirSync, writeFileSync } from "node:fs";

const DEATH_NOTICE = "CRYPTO DEAD AT 17";
const LAST_REQUEST = "IN LIEU OF FLOWERS, SEND FIAT";

const HEADLINE = `${DEATH_NOTICE}; ${LAST_REQUEST}`;

// Gate self-check, mirroring the sealed scorer: UTF-8 text, 1–200 chars,
// not only whitespace, exactly one line.
const chars = [...HEADLINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`headline is ${chars.length} chars, gate needs 1–200`);
}
if (HEADLINE.trim().length === 0 || HEADLINE.includes("\n")) {
  throw new Error("headline must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE + "\n", "utf8");
