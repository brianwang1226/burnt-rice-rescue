// Save the Burnt Rice: A Three-Step Kitchen Rescue — entry for make.fun
// Writes exactly three short steps to entry.txt. Gate: 1-280 characters.
// Shell: stop the cooking, lift only the pale layer, let steam clear the smell.
// Each step guards texture: no stirring, no scraping, no extra water.
// The damp towel pulls the burnt smell out without wetting the grains.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "1. Off the heat; lid on, rest 5 minutes. " +
  "2. Spoon only the pale top rice into a warm bowl, stopping above the crust. " +
  "3. Cover with a damp towel 5 minutes; fluff once.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
