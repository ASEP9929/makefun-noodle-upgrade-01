// One Pack, One Seriously Upgraded Bowl
// Writes a single upgraded instant-noodle recipe to /output/entry.txt.
// Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "MISO BUTTER NOODLES",
  "",
  "One pack chicken instant noodles. Broth boost: 1 tbsp miso, 1 tsp soy sauce,",
  "1 tsp sesame oil, juice of half a lime. Protein: 100 g chicken thigh, sliced",
  "thin. Vegetables: 60 g cabbage, 50 g bean sprouts. Egg: 1 large egg.",
  "Toppings: 1 tbsp chilli crisp, 1 tbsp sesame seeds, 2 spring onions.",
  "",
  "1. Boil 500 ml water on high heat. Add noodles, cook 2 minutes; add cabbage",
  "for the last 30 seconds. Drain well.",
  "2. Whisk the boost with 2 tbsp noodle water in a bowl.",
  "3. Brown 15 g butter on medium heat, 1 minute. Fry chicken on medium-high,",
  "3 minutes; fry the egg on medium, 2 minutes.",
  "4. Toss noodles 20 seconds, top with chicken, egg, sprouts and toppings.",
  "Eat at once.",
  "",
  "Variations: (1) Peanut-lime: swap miso for 1 tbsp peanut butter, whole lime",
  "juiced. (2) Smoky tomato: add 2 tbsp tomato paste, pinch of smoked paprika.",
  "",
  "Tips: (1) Rich: brown the butter first. (2) Balanced: lime last, acid stays",
  "bright. (3) Not soggy: drain hard, toss fast, eat at once.",
  "",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
