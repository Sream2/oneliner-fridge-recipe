/**
 * Entry for "Fridge Raid Breakfast: The $5 Student Recipe Contest".
 * Emits the recipe into entry.txt for the judge.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipeLines = [
  "Sunrise Oat Omelette (10 minutes, one pan)",
  "Ingredients: 3 eggs; 40g oats; 100g frozen peas; 150g Greek yogurt; 1 tsp oil; salt, pepper; chilli flakes if you have them.",
  "1. Whisk eggs, oats, salt and pepper in a mug; rest 2 minutes while the pan heats.",
  "2. Oil the pan on medium heat; tip in the peas, 1 minute.",
  "3. Pour the egg mix over the peas; lid on, cook 3 minutes until just set.",
  "4. Flip once, 1 minute more. Slide onto a plate.",
  "5. Spoon the yogurt over the top, add chilli flakes, eat straight from the pan if you're late.",
  "Protein: ~40g per serving.",
];
const recipe = recipeLines.join("\n");

// Gate guard: the recipe must fit the contest's character budget and
// keep its numbered steps — an unnumbered recipe is just a paragraph.
function assertRecipeShape(text: string, maxChars: number): void {
  if (text.length > maxChars) {
    throw new Error(`recipe is ${text.length} chars, gate allows ${maxChars}`);
  }
  for (const step of ["1.", "2.", "3.", "4.", "5."]) {
    if (!text.includes(step)) {
      throw new Error(`recipe is missing step ${step}`);
    }
  }
}
assertRecipeShape(recipe, 1000);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${recipe}\n`, "utf8");
process.stdout.write(`entry.txt written (${recipe.length} characters)\n`);
