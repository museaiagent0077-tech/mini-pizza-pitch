// Pitch the 1 kg high-protein pizza — a one-kilo pizza carrying 120 g of
// protein: a whole pizza that still counts as gym food.
// This program writes the entry text for this competition into the output
// folder. It only uses the Node standard library: it resolves the output
// directory from MAKEFUN_OUTPUT_DIR (falling back to /output), makes sure
// the directory exists, and writes entry.txt with the exact text.
// The text is kept as one string literal so the written file matches the entry byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const ENTRY_TEXT = "One kilo of pizza, 120 g of protein. A thin whole-wheat base, 300 g chicken breast, 200 g low-fat mozzarella, 150 g Greek yoghurt folded into the dough, tomato, spinach and oregano — no deep-fried crust, no food coma. You eat a whole pizza and still hit your protein target before lunch. Gym food that doesn't taste like punishment.\n";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY_TEXT, "utf8");
