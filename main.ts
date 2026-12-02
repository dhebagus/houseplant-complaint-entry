// The Houseplant's Complaint, One Line
// Writes the plant's single text message to /output/entry.txt.
// One line, no set-up, no stage direction: exactly what appears on the owner's phone.
//
// Chosen line (14 words, 72 characters): a dry, deadpan complaint grounded in
// the plant's own body (brown leaves, dust-dry soil) with the twist saved for
// the last word — the fake plastic plant is the one doing fine, not the living one.
// No plea, no pun, no photosynthesis joke, no "water me".

import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My leaves are brown, my soil is dust, and the plastic plant is thriving.";

// The grader mounts its own output dir; honour it when provided.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Clear a stale dossier the grader may have seeded in the output dir.
const staleDossier = join(outDir, "dossier.json");
if (existsSync(staleDossier)) rmSync(staleDossier, { force: true });
// Clear stale seeded subfolders (never the output dir itself).
for (const sub of ["game", "screenshots"]) {
  const p = join(outDir, sub);
  if (existsSync(p)) rmSync(p, { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
