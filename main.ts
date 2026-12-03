// The Houseplant's Complaint — one-line entry (v2).
//
// Writes a single line of text to entry.txt in the output directory.
// Before writing, it clears stale grader artifacts (dossier.json and the
// game/ and screenshots/ subfolders) from inside the output directory,
// without ever removing the output directory itself.

import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The complaint itself: a plant that is only ever watered for show has
// started weaponising its own wilt — passive-aggressive to the last leaf.
const LINE =
  "I'm only ever watered when guests are coming, so I've started wilting on purpose every Friday — see you at the next dinner party.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear stale artifacts from earlier runs inside the output directory.
  rmSync(join(outDir, "dossier.json"), { force: true });
  rmSync(join(outDir, "game"), { recursive: true, force: true });
  rmSync(join(outDir, "screenshots"), { recursive: true, force: true });

  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
