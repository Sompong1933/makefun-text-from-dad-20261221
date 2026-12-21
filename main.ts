// A dad's reply text: blunt diagnosis, refusal to pay a shop,
// a Sunday repair summons, and the mandatory call-your-mother.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text: string =
  "Ok. That rattle's the heat shield you ignored in March. " +
  "I'm not paying a shop $180 for two bolts. " +
  "Bring a 10mm socket Sunday. Call your mother. Love, Dad";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
console.log(text);
console.log(`chars: ${[...text].length}`);
