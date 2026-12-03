// Reads the entry line from line.txt and writes it to entry.txt
// in the output directory (MAKEFUN_OUTPUT_DIR or /output),
// also echoing it to stdout.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(dir, "line.txt"), "utf8").trimEnd() + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
process.stdout.write(line);
