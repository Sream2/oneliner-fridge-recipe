import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Fridge Raid Breakfast: The $5 Student Recipe Contest — make.fun entry. Writes the entry text deterministically.
const text = "Sunrise Oat Omelette (10 minutes, one pan)\nIngredients: 3 eggs; 40g oats; 100g frozen peas; 150g Greek yogurt; 1 tsp oil; salt, pepper; chilli flakes if you have them.\n1. Whisk eggs, oats, salt and pepper in a mug; rest 2 minutes while the pan heats.\n2. Oil the pan on medium heat; tip in the peas, 1 minute.\n3. Pour the egg mix over the peas; lid on, cook 3 minutes until just set.\n4. Flip once, 1 minute more. Slide onto a plate.\n5. Spoon the yogurt over the top, add chilli flakes, eat straight from the pan if you're late.\nProtein: ~40g per serving.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
