// The Houseplant's Complaint, One Line
// Writes the plant's single text message to /output/entry.txt.
// One line, no set-up, no stage direction: exactly what appears on the owner's phone.
//
// Chosen line (14 words, 72 characters): a dry, deadpan complaint grounded in
// the plant's own body (brown leaves, dust-dry soil) with the twist saved for
// the last word — the fake plastic plant is the one doing fine, not the living one.
// No plea, no pun, no photosynthesis joke, no "water me".

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My leaves are brown, my soil is dust, and the plastic plant is thriving.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
