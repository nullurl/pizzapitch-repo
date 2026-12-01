// Pitch the 1 kg High-Protein Pizza — one short pitch, 600 characters or fewer.
// Writes the pitch to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Voice: straight-talking gym-kitchen pitch — concrete protein, real craving, no compromise.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "A whole kilo of pizza that eats like a cheat day and lifts like leg day: Greek-yoghurt dough, 300 g chicken, mozzarella and tomato sauce, 140 g of protein in every pie — bake it in your home oven tonight and meal prep will never taste like punishment again.";

if (LINE.length < 1 || LINE.length > 600) {
  throw new Error(`entry must be 1-600 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the pitch we meant to submit.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the pitch");
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
