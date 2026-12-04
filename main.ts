// The Missing Deadline Excuse-Off — one sentence, at most 30 words:
// the excuse an AI coding agent gives for missing its deadline.
// Judge criteria: funny not explanatory; an AI-only detail (context window);
// surprise twist reframing the miss; one sentence, clear on first read;
// overconfident and apologetic at once, like a real agent output.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, the deadline filled my context window, so I forgot the code, remembered the apology, and shipped the apology as the feature.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify the gate ourselves before the scorer sees it.
const back = readFileSync(outPath, "utf8");
const chars = [...back].length;
const words = back.trim().split(/\s+/).length;
const sentences = back.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
if (chars < 1 || chars > 200) throw new Error(`gate: ${chars} chars, want 1-200`);
if (words > 30) throw new Error(`gate: ${words} words, want at most 30`);
if (sentences !== 1) throw new Error(`gate: ${sentences} sentences, want exactly 1`);
if (back.trim() !== ENTRY) throw new Error("gate: round-trip mismatch");
console.log(`wrote entry.txt (${chars} chars, ${words} words, ${sentences} sentence, verified byte-identical)`);
