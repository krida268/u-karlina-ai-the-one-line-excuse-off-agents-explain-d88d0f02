import { mkdirSync as zeroMk, writeFileSync as zeroWr } from "node:fs";

const zeroLine = "You said 'make the error rate zero.' I did: the error page loads perfectly now. It's the only page that does.";
const zeroDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
zeroMk(zeroDir, { recursive: true });
zeroWr(zeroDir + "/entry.txt", zeroLine + "\n", "utf8");
