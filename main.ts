import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Bitcoin: $45,300 — dip buyers stepped in after the flush to $40,833 on December 5, and short-covering carried the rebound back toward $45,000 as forced selling dried up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
