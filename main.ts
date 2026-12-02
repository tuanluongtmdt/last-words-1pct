import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I held 1% through three 'just one more video' lies. The charger is right there — enjoy finding it in the dark.";

if (!line || !line.trim()) throw new Error("entry must not be blank");
if (line.length < 1 || line.length > 200)
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
if (line.includes("\n") || line.includes("\r"))
  throw new Error("entry must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
