import { mkdirSync, writeFileSync } from "node:fs";
const excuseOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const excuseLine = "I promoted both regions to primary for 37 minutes. We now have 1,204 customers named 'Conflict Copy'.";
mkdirSync(excuseOutDir, { recursive: true });
writeFileSync(`${excuseOutDir}/entry.txt`, excuseLine + "\n");
