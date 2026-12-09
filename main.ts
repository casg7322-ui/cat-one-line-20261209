import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Pesto learned to slide his head in beside his sister until her collar tag opens her microchip feeder, so she now eats every meal locked in the bathroom like a witness in protection.";

const length = [...line].length;
if (length < 1 || length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
