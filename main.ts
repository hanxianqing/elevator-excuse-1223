// The elevator's official statement, delivered from between floors.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I parked between 7 and 8 because the man from 8 has jabbed my door-close button 214 times to save 2 seconds, so I am giving him the full 20 minutes back.";

if (excuse.includes("\n") || excuse.length < 1 || excuse.length > 160) {
  throw new Error(`excuse is ${excuse.length} chars, gate is 1-160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(excuse);
