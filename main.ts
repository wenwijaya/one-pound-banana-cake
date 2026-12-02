// One Pound, One Perfect Banana Cake — program/v1 entry.
// Writes one complete classic banana cake recipe (max 1000 chars) to
// /output/entry.txt, via MAKEFUN_OUTPUT_DIR when the harness sets it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `ONE-POUND BANANA CAKE
1 lb (454g) each: plain flour, soft butter, caster sugar, eggs (9 large), very ripe bananas (4-5, black-speckled).
Heat oven to 180°C / 160°C fan (350°F). Butter and flour a 23cm (9in) loaf tin.
Mash the bananas with 1 tsp lemon juice. Cream butter and sugar 4 min until pale. Beat in the eggs one by one, then the bananas. Fold in the flour, 2 tsp baking powder and a pinch of salt - stop the moment no flour shows.
Pour in, level, bake 55-65 min until golden and a skewer comes out clean and the top springs back. Cool 10 min in the tin, then on a rack.
VARIATIONS: (1) Walnut crunch - fold in 100g toasted walnuts and 1 tsp cinnamon. (2) Chocolate swirl - marble in 100g melted dark chocolate.
TIPS: (1) Moist crumb - use bananas black all over; underripe fruit bakes dry. (2) Even rise - butter, eggs and bananas at room temperature, and never open the oven before 45 min. (3) Banana flavour - mash, don't blend; tiny lumps caramelise into banana pockets.`;

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
  } catch (err) {
    try {
      const fallback = join(process.cwd(), "output");
      mkdirSync(fallback, { recursive: true });
      writeFileSync(join(fallback, "entry.txt"), RECIPE, "utf8");
    } catch {
      console.log(RECIPE);
    }
  }
}

main();
