// A Poem for the Last Message You Never Sent
// make.fun bounty: u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0
//
// Writes one original English poem to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Node 22, standard library only, no network access.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The winning poem (candidate G, "The Fire in My Pocket").
// Drafted fresh in this session and picked by a head-to-head
// ammo-model judging pass over seven candidates, using the
// competition's own criteria in order: feeling, craft,
// originality, theme fit.
const POEM = [
  "The message I never sent you has outlived the winter.",
  "It began as a spark — I miss you — and grew into a small fire",
  "I tended in the dark of my pocket, feeding it",
  "with every almost, every nearly, every not quite.",
  "Now it is ash, or nearly ash, and still warm.",
  "I carry it the way you carry a photograph",
  "of someone you loved in another life:",
  "not to show anyone, not to prove anything,",
  "but because throwing it away would feel",
  "like losing them twice.",
].join("\n");

// Sealed-scorer gate: the entry must be UTF-8 text, 1-1000
// characters, and not only whitespace.
function gateCheck(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 1000) {
    throw new Error(`entry length ${length} is outside the 1-1000 character gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  gateCheck(POEM);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : resolve("/output");
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the file is exactly the poem.
  writeFileSync(outPath, POEM, "utf8");
  // Verify the round-trip: what landed on disk must be byte-identical
  // to the poem and must still pass the gate when read back as UTF-8.
  const written = readFileSync(outPath, "utf8");
  if (written !== POEM) {
    throw new Error("entry.txt on disk does not match the poem");
  }
  gateCheck(written);
}

main();
