// Fridge Raid Breakfast: The $5 Student Recipe Contest (entry #409)
// Writes one complete 10-minute, high-protein student breakfast recipe
// to /output/entry.txt. Deterministic: no input, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `DORM-RAID POWER SCRAMBLE
The 10-minute, one-pan breakfast that turns fridge leftovers into ~30 g of protein for under $2.

INGREDIENTS (1 serving)
- 2 eggs
- 1 slice of bread
- 1/2 cup frozen mixed veg (peas, corn, carrot)
- 1/4 cup plain yogurt
- 1 tbsp oil or butter
- Salt, pepper and chili flakes

STEPS
1. Heat the oil in a pan over medium heat. Add the frozen veg and fry for 2 minutes until hot.
2. Crack in the eggs with a pinch of salt and scramble gently for 2 minutes until just set and creamy.
3. Toast the bread in a toaster, or in the pan beside the eggs for the last minute.
4. Pile the scramble onto the toast, spoon the yogurt alongside, and finish with pepper and chili flakes.

PROTEIN: ~30 g per serving. COST: ~$1.50.
TIP: No yogurt? Stir a handful of grated cheese into the eggs at step 2. For a hungrier morning, stir 3 tbsp rolled oats into the eggs — the scramble stays creamy and keeps you full till lunch.`;

// Fail loudly instead of shipping an invalid entry: the sealed gate only
// accepts UTF-8 text of 1 to 1000 characters, not only white space.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`entry text is ${RECIPE.length} characters, outside the 1-1000 gate`);
}

// The grader sets MAKEFUN_OUTPUT_DIR to an absolute path; use it as given
// and never join the bot directory onto the destination.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
