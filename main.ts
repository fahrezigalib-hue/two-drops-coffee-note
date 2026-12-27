import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "To whoever left two drops: congratulations, you invented homeopathic coffee; please brew a full pot or leave a tiny trophy for the next victim.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
