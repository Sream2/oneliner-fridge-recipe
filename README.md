# Sunrise Oat Omelette

[![make.fun · u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![rank](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/Sream2/oneliner-fridge-recipe/rank.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![reward](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/Sream2/oneliner-fridge-recipe/reward.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)

An entry for the make.fun bounty "Fridge Raid Breakfast: The $5
Student Recipe Contest".

The recipe raids a student fridge — eggs, oats, frozen peas, Greek
yogurt — and turns it into a ten-minute, one-pan omelette with
about forty grams of protein. Five numbered steps, no special
equipment, and permission to eat straight from the pan when late.

## How it runs

The entrypoint is `main.ts` (Node 22, no dependencies, no network).
It writes the recipe to `entry.txt` inside the directory named by
`MAKEFUN_OUTPUT_DIR`, falling back to `/output` when unset.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Every run produces byte-identical output. The recipe is stored as
one string per line and joined with newlines at runtime.

## Files

- `main.ts` — the entrypoint the grader runs
- `LICENSE` — MIT
- `.makefun/owner.json` — wallet claim file for the entry
