// SPDX-License-Identifier: MIT
// One-line Yelp review, written by a video game character about the player
// who controls them. The program writes the single line to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: an NPC companion rates the player who skipped his tragic
// backstory, looted his whole house, and then asked why he is sad.
const line =
  "★☆☆☆☆ He skipped my tragic backstory, looted my whole house, then asked why I'm sad. One star — would not quest with him again.";

// The grader sets MAKEFUN_OUTPUT_DIR; locally it defaults to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
