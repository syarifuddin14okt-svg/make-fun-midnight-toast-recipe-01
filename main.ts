// midnight-toast-recipe-01 — make.fun entry for
// "The Midnight Toast Recipe Contest"
// (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226).
//
// Writes one short toast recipe to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network, no model call,
// no randomness: the same recipe on every run.
//
// The recipe: one thick slice of sourdough, four ordinary pantry
// ingredients — butter, honey, chilli flakes, flaky sea salt — and
// a few quick steps. The twist is hot honey: sweet honey over
// buttered toast, woken up by chilli heat and a pinch of salt,
// so it lands sweet, salty and just hot enough for midnight.
// An explicit ingredient line makes the one-slice / four-ingredient
// shape unmistakable, and every step carries a quantity.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Midnight Hot-Honey Toast\n" +
  "One thick slice of sourdough. Butter, honey, chilli flakes, flaky sea salt — that's all.\n" +
  "Toast the bread until the edges crackle and the middle stays soft. Butter it while it's still singing-hot, a thick knob, so it melts deep into the crumb. Drizzle a spoonful of honey over the top until it pools amber in the hollows, then scatter a good pinch of chilli flakes and a pinch of flaky sea salt. The heat blooms, the honey turns sticky and gold, the salt makes the sweet sing. Eat it standing in the kitchen, warm, sweet, salty, just hot enough to wake you up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = RECIPE.trim();
  if (text.length < 1 || text.length > 600) {
    throw new Error(
      `entry recipe is ${text.length} characters, outside the 1-600 gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry recipe is blank");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
