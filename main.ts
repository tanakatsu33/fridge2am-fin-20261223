import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 2 AM fridge, in its own voice.
// Setup: the inventory report it gave at midnight.
const INVENTORY_REPORT = "My inventory said 'plenty' at midnight:";
// Punchline: what it was actually counting.
const CONFESSION = "I was counting ice cubes as emergency snacks.";

const ENTRY = `${INVENTORY_REPORT} ${CONFESSION}`;
const PAYLOAD = ENTRY + "\n";

// Spec guards (kit RULES + judge brief).
if (ENTRY.trim().length === 0) throw new Error("entry is empty or whitespace-only");
if (/[\r\n]/.test(ENTRY)) throw new Error("entry must be a single line");
if ([...PAYLOAD].length > 100) throw new Error("entry file exceeds 100 characters");
const wordCount = ENTRY.trim().split(/\s+/).length;
if (wordCount > 15) throw new Error(`entry has ${wordCount} words; max is 15`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PAYLOAD, "utf8");
