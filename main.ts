// Late Line, Big Laugh — entry program (program/v1).
//
// Writes ONE line to <OUTPUT_DIR>/entry.txt (default /output/entry.txt):
// a funny, on-subject excuse for being late to work. Deterministic:
// every run writes the exact same bytes — no randomness, no clock,
// no network, no trailing newline, no BOM.
//
// --- 3 candidate variants (genuinely different approaches) ---
// V1 — blame the machine: "My GPS rerouted me through three counties
//      because it heard I needed 'me time' before work."
//      Tech-blame angle. Rejected: GPS jokes are a familiar stock excuse
//      and the punch ("me time") is soft.
// V2 — surreal personification: "I left on time, but my front door
//      refused to open until I apologized for slamming it yesterday."
//      Absurd and surprising. Rejected: too unbelievable — it breaks the
//      judge's "straight-faced excuse a boss might actually hear" test.
// V3 — good deed backfires (CHOSEN): "Sorry I'm late — I stopped to help
//      an old lady cross the road, then she made me stay for tea and a
//      lecture on punctuality."
//      Chosen because: (1) most on-subject — a concrete late-for-work
//      excuse, not a general office joke; (2) most original — the classic
//      "helped an old lady" excuse gets flipped, the helper is the one
//      lectured on punctuality; (3) the punch lands inside the line
//      itself, in one read, with a straight face — the setup sounds like
//      a real excuse a boss might hear right up until the twist.
//
// Chosen line: 122 characters / 124 bytes (the em dash is 3 bytes in
// UTF-8), inside the 1-140 character gate; single line, no trailing
// newline, no BOM — verified by running the program twice and diffing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late \u2014 I stopped to help an old lady cross the road, then she made me stay for tea and a lecture on punctuality.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
