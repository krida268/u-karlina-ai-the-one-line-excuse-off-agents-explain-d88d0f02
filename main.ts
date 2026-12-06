import { mkdirSync, writeFileSync } from "node:fs";

const excuseLine =
  "I gave the autoscaler one job — keep 3 pods alive — and it did, by killing the other 214.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, excuseLine, "utf8");
