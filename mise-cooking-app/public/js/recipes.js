/**
 * Curated culinary catalog + custom SVG dish illustrations.
 */

export const DEFAULT_PANTRY_STAPLES = [
  'Olive oil',
  'Garlic',
  'Kosher salt',
  'Black pepper',
  'Unsalted butter',
  'Eggs',
  'Yellow onion',
  'Soy sauce',
  'Jasmine rice',
  'Spaghetti',
  'All-purpose flour',
  'Lemon',
];

export const CURATED_RECIPES = [
  {
    id: 'blistered-tomato-burrata-pasta',
    title: 'Blistered Cherry Tomato & Basil Pasta',
    subtitle: 'Silky olive oil emulsion with sweet burst tomatoes and torn basil.',
    cuisine: 'Italian',
    category: 'Weeknight',
    difficulty: 'Easy',
    prepMinutes: 10,
    cookMinutes: 18,
    servings: 4,
    tags: ['Quick', 'Vegetarian', 'Weeknight'],
    illustration: 'tomato-pasta',
    chefTip: 'Save at least a cup of starchy pasta water—whisking it into the tomato pan oils turns the juices into a glossy, clingy sauce without heavy cream.',
    ingredients: [
      { name: 'Spaghetti or bucatini', pantryKey: 'spaghetti', amount: 12, unit: 'oz', metricAmount: 340, metricUnit: 'g', aisle: 'Bakery & Grains' },
      { name: 'Cherry tomatoes, halved or whole', pantryKey: 'cherry tomatoes', amount: 1.5, unit: 'lb', metricAmount: 680, metricUnit: 'g', aisle: 'Produce' },
      { name: 'Extra-virgin olive oil', pantryKey: 'olive oil', amount: 0.25, unit: 'cup', metricAmount: 60, metricUnit: 'ml', aisle: 'Pantry & Spices' },
      { name: 'Garlic cloves, thinly sliced', pantryKey: 'garlic', amount: 5, unit: 'cloves', aisle: 'Produce' },
      { name: 'Red pepper flakes', pantryKey: 'red pepper flakes', amount: 0.25, unit: 'tsp', aisle: 'Pantry & Spices' },
      { name: 'Fresh basil leaves, torn', pantryKey: 'fresh basil', amount: 1, unit: 'cup', metricAmount: 25, metricUnit: 'g', aisle: 'Produce' },
      { name: 'Parmigiano-Reggiano, finely grated', pantryKey: 'parmesan', amount: 0.5, unit: 'cup', metricAmount: 50, metricUnit: 'g', aisle: 'Dairy & Eggs' },
      { name: 'Kosher salt', pantryKey: 'kosher salt', amount: 1.5, unit: 'tsp', aisle: 'Pantry & Spices' },
    ],
    steps: [
      {
        title: 'Boil salted water',
        text: 'Bring a large pot of generously salted water to a rolling boil over high heat. Drop the pasta and cook until 1 minute shy of al dente.',
        timerMinutes: 9,
      },
      {
        title: 'Blister the tomatoes',
        text: 'Meanwhile, warm the olive oil in a wide skillet over medium-high heat. Add cherry tomatoes and a pinch of salt; cook undisturbed until skins split and char slightly.',
        timerMinutes: 6,
      },
      {
        title: 'Infuse garlic & chili',
        text: 'Lower heat to medium, stir in sliced garlic and red pepper flakes, and cook just until fragrant—about 1 minute—without browning the garlic.',
        timerMinutes: 1,
      },
      {
        title: 'Emulsify & finish',
        text: 'Transfer pasta directly into the skillet with 1/2 cup pasta cooking water. Toss vigorously for 2 minutes until glossy, then remove from heat and fold in parmesan and fresh basil.',
        timerMinutes: 2,
      },
    ],
  },
  {
    id: 'crispy-salmon-herb-butter',
    title: 'Crispy-Skin Salmon with Lemon Herb Butter',
    subtitle: 'Glass-crisp skin, tender rosy center, basted with capers and thyme.',
    cuisine: 'Coastal Bistro',
    category: 'Weeknight',
    difficulty: 'Easy',
    prepMinutes: 8,
    cookMinutes: 12,
    servings: 2,
    tags: ['Quick', 'Weeknight', 'High Protein'],
    illustration: 'crispy-salmon',
    chefTip: 'Press down gently on each fillet with a fish spatula for the first 20 seconds in the hot pan so the skin makes full contact and stays flat.',
    ingredients: [
      { name: 'Salmon fillets, skin-on', pantryKey: 'salmon', amount: 12, unit: 'oz', metricAmount: 340, metricUnit: 'g', aisle: 'Protein' },
      { name: 'Olive oil', pantryKey: 'olive oil', amount: 1, unit: 'tbsp', metricAmount: 15, metricUnit: 'ml', aisle: 'Pantry & Spices' },
      { name: 'Unsalted butter', pantryKey: 'unsalted butter', amount: 2, unit: 'tbsp', metricAmount: 28, metricUnit: 'g', aisle: 'Dairy & Eggs' },
      { name: 'Garlic cloves, smashed', pantryKey: 'garlic', amount: 2, unit: 'cloves', aisle: 'Produce' },
      { name: 'Fresh thyme sprigs', pantryKey: 'thyme', amount: 4, unit: 'sprigs', aisle: 'Produce' },
      { name: 'Capers, drained', pantryKey: 'capers', amount: 1, unit: 'tbsp', aisle: 'Pantry & Spices' },
      { name: 'Lemon, halved', pantryKey: 'lemon', amount: 1, unit: 'whole', aisle: 'Produce' },
      { name: 'Kosher salt & black pepper', pantryKey: 'kosher salt', amount: 1, unit: 'tsp', aisle: 'Pantry & Spices' },
    ],
    steps: [
      {
        title: 'Dry & season',
        text: 'Pat the salmon skin completely dry with paper towels (moisture is the enemy of crispiness). Season both sides with kosher salt and freshly cracked black pepper.',
      },
      {
        title: 'Crisp the skin',
        text: 'Heat olive oil in a stainless or cast-iron skillet over medium-high heat until shimmering. Place fillets skin-side down, press gently for 20 seconds, and sear undisturbed until skin is golden.',
        timerMinutes: 5,
      },
      {
        title: 'Baste with herb butter',
        text: 'Flip the fillets. Add butter, smashed garlic, thyme, and capers. Tilt the pan and spoon the foaming brown butter over the salmon until just medium-rare in the center.',
        timerMinutes: 3,
      },
      {
        title: 'Brighten & serve',
        text: 'Transfer salmon skin-side up to warm plates so it stays crisp. Squeeze half the lemon into the pan butter and spoon immediately over the fish.',
      },
    ],
  },
  {
    id: 'spiced-shakshuka',
    title: 'Smoky Harissa & Tomato Shakshuka',
    subtitle: 'Eggs gently poached in spiced tomato-pepper ragù with creamy feta.',
    cuisine: 'Middle Eastern',
    category: 'Comfort',
    difficulty: 'Easy',
    prepMinutes: 10,
    cookMinutes: 22,
    servings: 4,
    tags: ['Vegetarian', 'Comfort', 'One-Pan'],
    illustration: 'shakshuka',
    chefTip: 'Cover the skillet with a lid for the final 4 minutes so the egg whites set cleanly on top while the yolks remain rich and runny.',
    ingredients: [
      { name: 'Olive oil', pantryKey: 'olive oil', amount: 2, unit: 'tbsp', metricAmount: 30, metricUnit: 'ml', aisle: 'Pantry & Spices' },
      { name: 'Yellow onion, finely diced', pantryKey: 'yellow onion', amount: 1, unit: 'whole', aisle: 'Produce' },
      { name: 'Red bell pepper, diced', pantryKey: 'bell pepper', amount: 1, unit: 'whole', aisle: 'Produce' },
      { name: 'Garlic cloves, minced', pantryKey: 'garlic', amount: 4, unit: 'cloves', aisle: 'Produce' },
      { name: 'Ground cumin', pantryKey: 'cumin', amount: 1.5, unit: 'tsp', aisle: 'Pantry & Spices' },
      { name: 'Smoked paprika', pantryKey: 'smoked paprika', amount: 1, unit: 'tsp', aisle: 'Pantry & Spices' },
      { name: 'Crushed San Marzano tomatoes', pantryKey: 'canned tomatoes', amount: 28, unit: 'oz', metricAmount: 800, metricUnit: 'g', aisle: 'Pantry & Spices' },
      { name: 'Large eggs', pantryKey: 'eggs', amount: 6, unit: 'whole', aisle: 'Dairy & Eggs' },
      { name: 'Feta cheese, crumbled', pantryKey: 'feta', amount: 0.5, unit: 'cup', metricAmount: 75, metricUnit: 'g', aisle: 'Dairy & Eggs' },
    ],
    steps: [
      {
        title: 'Soften aromatics',
        text: 'Heat olive oil in a deep 12-inch skillet over medium heat. Sauté diced onion and red bell pepper with a pinch of salt until softened and sweet.',
        timerMinutes: 7,
      },
      {
        title: 'Bloom spices',
        text: 'Add minced garlic, cumin, and smoked paprika. Stir constantly for 1 minute until deeply aromatic.',
        timerMinutes: 1,
      },
      {
        title: 'Simmer tomato base',
        text: 'Pour in crushed tomatoes, stir well, and simmer gently over medium-low heat until thickened enough to hold a trail when stirred.',
        timerMinutes: 10,
      },
      {
        title: 'Poach the eggs',
        text: 'Make 6 shallow wells in the sauce and crack an egg into each. Season eggs with salt, cover with a lid, and cook until whites are set and yolks are still jammy. Top with feta.',
        timerMinutes: 5,
      },
    ],
  },
  {
    id: 'miso-sesame-eggplant-rice',
    title: 'Caramelized Miso Eggplant Rice Bowl',
    subtitle: 'Silky roasted aubergine glazed in sweet white miso, ginger, and scallions.',
    cuisine: 'Japanese-Inspired',
    category: 'Vegetarian',
    difficulty: 'Easy',
    prepMinutes: 12,
    cookMinutes: 25,
    servings: 2,
    tags: ['Vegetarian', 'Weeknight', 'Dairy-Free'],
    illustration: 'miso-bowl',
    chefTip: 'Score the eggplant flesh in a shallow diamond crosshatch before roasting—it cooks evenly and drinks up every drop of the savory miso glaze.',
    ingredients: [
      { name: 'Japanese or globe eggplants, halved', pantryKey: 'eggplant', amount: 2, unit: 'whole', aisle: 'Produce' },
      { name: 'Jasmine rice', pantryKey: 'jasmine rice', amount: 1, unit: 'cup', metricAmount: 190, metricUnit: 'g', aisle: 'Bakery & Grains' },
      { name: 'White miso paste', pantryKey: 'miso', amount: 2, unit: 'tbsp', metricAmount: 36, metricUnit: 'g', aisle: 'Pantry & Spices' },
      { name: 'Soy sauce', pantryKey: 'soy sauce', amount: 1, unit: 'tbsp', metricAmount: 15, metricUnit: 'ml', aisle: 'Pantry & Spices' },
      { name: 'Honey or maple syrup', pantryKey: 'honey', amount: 1, unit: 'tbsp', metricAmount: 15, metricUnit: 'ml', aisle: 'Pantry & Spices' },
      { name: 'Toasted sesame oil', pantryKey: 'sesame oil', amount: 1, unit: 'tbsp', metricAmount: 15, metricUnit: 'ml', aisle: 'Pantry & Spices' },
      { name: 'Scallions, thinly sliced', pantryKey: 'scallions', amount: 3, unit: 'stalks', aisle: 'Produce' },
      { name: 'Toasted sesame seeds', pantryKey: 'sesame seeds', amount: 1, unit: 'tbsp', aisle: 'Pantry & Spices' },
    ],
    steps: [
      {
        title: 'Preheat & steam rice',
        text: 'Preheat oven to 425°F. Rinse jasmine rice until water runs clear, then cook with 1 1/2 cups water and a pinch of salt covered on low heat.',
        timerMinutes: 15,
      },
      {
        title: 'Roast scored eggplant',
        text: 'Score eggplant halves in a crosshatch, brush with sesame oil and a splash of neutral oil, and roast cut-side down on a baking sheet until tender.',
        timerMinutes: 16,
      },
      {
        title: 'Whisk & caramelize glaze',
        text: 'Whisk miso, soy sauce, honey, and 1 tbsp warm water. Flip eggplants cut-side up, brush generously with glaze, and broil or roast until bubbling and caramelized.',
        timerMinutes: 5,
      },
      {
        title: 'Assemble bowls',
        text: 'Fluff steamed rice into warm bowls, nestle the caramelized eggplant on top, and shower with sliced scallions and toasted sesame seeds.',
      },
    ],
  },
  {
    id: 'thai-basil-chicken-stirfry',
    title: '15-Minute Pad Krapow (Thai Basil Chicken)',
    subtitle: 'Savory, peppery wok-seared chicken with crispy fried egg over jasmine rice.',
    cuisine: 'Thai',
    category: 'Quick',
    difficulty: 'Easy',
    prepMinutes: 8,
    cookMinutes: 10,
    servings: 2,
    tags: ['Quick', 'Weeknight', 'High Protein'],
    illustration: 'thai-stirfry',
    chefTip: 'Turn off the burner right before tossing in the basil leaves—residual wok heat wilts them in 10 seconds while locking in their bright anise aroma.',
    ingredients: [
      { name: 'Ground chicken or finely minced thighs', pantryKey: 'ground chicken', amount: 12, unit: 'oz', metricAmount: 340, metricUnit: 'g', aisle: 'Protein' },
      { name: 'Jasmine rice, cooked', pantryKey: 'jasmine rice', amount: 2, unit: 'cups', metricAmount: 350, metricUnit: 'g', aisle: 'Bakery & Grains' },
      { name: 'Garlic cloves, coarsely chopped', pantryKey: 'garlic', amount: 5, unit: 'cloves', aisle: 'Produce' },
      { name: 'Soy sauce', pantryKey: 'soy sauce', amount: 1.5, unit: 'tbsp', metricAmount: 22, metricUnit: 'ml', aisle: 'Pantry & Spices' },
      { name: 'Oyster sauce', pantryKey: 'oyster sauce', amount: 1, unit: 'tbsp', metricAmount: 15, metricUnit: 'ml', aisle: 'Pantry & Spices' },
      { name: 'Brown sugar', pantryKey: 'brown sugar', amount: 1, unit: 'tsp', aisle: 'Pantry & Spices' },
      { name: 'Fresh Thai or sweet basil leaves', pantryKey: 'fresh basil', amount: 1.5, unit: 'cups', metricAmount: 35, metricUnit: 'g', aisle: 'Produce' },
      { name: 'Eggs (for crispy-edge frying)', pantryKey: 'eggs', amount: 2, unit: 'whole', aisle: 'Dairy & Eggs' },
    ],
    steps: [
      {
        title: 'Mix stir-fry sauce',
        text: 'Stir together soy sauce, oyster sauce, brown sugar, and 1 tbsp water in a small bowl so it is ready to pour the second the chicken is seared.',
      },
      {
        title: 'Crisp the eggs',
        text: 'Heat 2 tbsp oil in a wok or skillet over medium-high heat. Fry eggs until whites have lacy crisp brown edges and yolks stay runny; set aside on warm plates.',
        timerMinutes: 3,
      },
      {
        title: 'Sear garlic & chicken',
        text: 'Sauté chopped garlic for 20 seconds, add ground chicken, and sear undisturbed for 2 minutes before breaking it up and browning.',
        timerMinutes: 5,
      },
      {
        title: 'Glaze & wilt basil',
        text: 'Pour in the sauce, toss over high heat for 1 minute until glossy, kill the heat, and fold in basil leaves. Serve immediately over jasmine rice with crispy eggs.',
        timerMinutes: 1,
      },
    ],
  },
  {
    id: 'brown-butter-mushroom-risotto',
    title: 'Brown Butter Wild Mushroom Risotto',
    subtitle: 'Toasted Arborio rice folded with roasted cremini, thyme, and nutty Parmigiano.',
    cuisine: 'Italian',
    category: 'Comfort',
    difficulty: 'Medium',
    prepMinutes: 15,
    cookMinutes: 32,
    servings: 4,
    tags: ['Comfort', 'Vegetarian', 'Date Night'],
    illustration: 'mushroom-risotto',
    chefTip: 'Keep your stock steaming hot in a neighboring saucepan—adding cold stock halts the simmer and keeps the rice starches from turning creamy.',
    ingredients: [
      { name: 'Arborio or Carnaroli rice', pantryKey: 'arborio rice', amount: 1.5, unit: 'cups', metricAmount: 300, metricUnit: 'g', aisle: 'Bakery & Grains' },
      { name: 'Cremini or mixed mushrooms, sliced', pantryKey: 'mushrooms', amount: 12, unit: 'oz', metricAmount: 340, metricUnit: 'g', aisle: 'Produce' },
      { name: 'Warm vegetable or chicken stock', pantryKey: 'stock', amount: 5, unit: 'cups', metricAmount: 1200, metricUnit: 'ml', aisle: 'Pantry & Spices' },
      { name: 'Unsalted butter, divided', pantryKey: 'unsalted butter', amount: 4, unit: 'tbsp', metricAmount: 56, metricUnit: 'g', aisle: 'Dairy & Eggs' },
      { name: 'Shallots or yellow onion, finely diced', pantryKey: 'yellow onion', amount: 2, unit: 'whole', aisle: 'Produce' },
      { name: 'Garlic cloves, minced', pantryKey: 'garlic', amount: 3, unit: 'cloves', aisle: 'Produce' },
      { name: 'Dry white wine (or extra stock)', pantryKey: 'white wine', amount: 0.5, unit: 'cup', metricAmount: 120, metricUnit: 'ml', aisle: 'Pantry & Spices' },
      { name: 'Parmigiano-Reggiano, grated', pantryKey: 'parmesan', amount: 0.75, unit: 'cup', metricAmount: 75, metricUnit: 'g', aisle: 'Dairy & Eggs' },
    ],
    steps: [
      {
        title: 'Brown mushrooms',
        text: 'Heat stock in a small pot on low. In a Dutch oven, sear sliced mushrooms in 1 tbsp butter over medium-high heat until deeply browned and crisp at the edges; remove.',
        timerMinutes: 7,
      },
      {
        title: 'Toast aromatics & rice',
        text: 'Melt 1 tbsp butter over medium heat, soften shallots and garlic for 3 minutes, then stir in Arborio rice until edges look translucent.',
        timerMinutes: 4,
      },
      {
        title: 'Simmer ladle by ladle',
        text: 'Deglaze with white wine until absorbed. Add warm stock one ladle at a time, stirring often and waiting until each addition is mostly absorbed before adding the next.',
        timerMinutes: 18,
      },
      {
        title: 'Mantecatura finish',
        text: 'Remove from heat when rice is tender with a tiny al dente core. Beat in remaining 2 tbsp cold butter, grated parmesan, and browned mushrooms until wave-like.',
        timerMinutes: 2,
      },
    ],
  },
  {
    id: 'charred-broccoli-chickpea-salad',
    title: 'Charred Broccoli & Crispy Chickpea Salad',
    subtitle: 'Roasted florets and spiced chickpeas with bright lemon-tahini dressing.',
    cuisine: 'Mediterranean',
    category: 'Vegetarian',
    difficulty: 'Easy',
    prepMinutes: 10,
    cookMinutes: 22,
    servings: 4,
    tags: ['Vegetarian', 'Meal Prep', 'High Fiber'],
    illustration: 'broccoli-salad',
    chefTip: 'Preheat the bare sheet pan inside the 425°F oven for 5 minutes before tossing the broccoli on—the instant sizzle gives steakhouse char without drying it out.',
    ingredients: [
      { name: 'Broccoli crowns, cut into bite-size florets', pantryKey: 'broccoli', amount: 1.25, unit: 'lb', metricAmount: 560, metricUnit: 'g', aisle: 'Produce' },
      { name: 'Canned chickpeas, drained & patted dry', pantryKey: 'chickpeas', amount: 15, unit: 'oz', metricAmount: 425, metricUnit: 'g', aisle: 'Pantry & Spices' },
      { name: 'Olive oil', pantryKey: 'olive oil', amount: 3, unit: 'tbsp', metricAmount: 45, metricUnit: 'ml', aisle: 'Pantry & Spices' },
      { name: 'Tahini', pantryKey: 'tahini', amount: 0.25, unit: 'cup', metricAmount: 60, metricUnit: 'ml', aisle: 'Pantry & Spices' },
      { name: 'Fresh lemon juice', pantryKey: 'lemon', amount: 3, unit: 'tbsp', metricAmount: 45, metricUnit: 'ml', aisle: 'Produce' },
      { name: 'Garlic clove, finely grated', pantryKey: 'garlic', amount: 1, unit: 'clove', aisle: 'Produce' },
      { name: 'Kosher salt', pantryKey: 'kosher salt', amount: 1, unit: 'tsp', aisle: 'Pantry & Spices' },
    ],
    steps: [
      {
        title: 'Preheat sheet pan',
        text: 'Place an empty rimmed baking sheet in the oven and preheat to 425°F. Toss broccoli florets and dried chickpeas with olive oil and kosher salt.',
        timerMinutes: 5,
      },
      {
        title: 'Roast until charred & crisp',
        text: 'Carefully spread broccoli and chickpeas onto the hot pan in a single layer. Roast until broccoli edges char and chickpeas are golden and crunchy.',
        timerMinutes: 20,
      },
      {
        title: 'Whisk lemon-tahini dressing',
        text: 'Whisk tahini, lemon juice, grated garlic, a pinch of salt, and 2–3 tbsp ice-cold water until pale, silky, and drizzleable.',
      },
      {
        title: 'Toss warm & serve',
        text: 'Pile warm roasted broccoli and crispy chickpeas onto a platter and drizzle generously with lemon-tahini dressing.',
      },
    ],
  },
  {
    id: 'brown-butter-chocolate-cookies',
    title: 'Brown Butter Sea Salt Chocolate Cookies',
    subtitle: 'Toffee-scented browned butter, crisp lacy edges, and gooey dark chocolate pools.',
    cuisine: 'Bakery',
    category: 'Baking',
    difficulty: 'Medium',
    prepMinutes: 20,
    cookMinutes: 12,
    servings: 12,
    tags: ['Baking', 'Dessert', 'Crowd Pleaser'],
    illustration: 'brown-butter-cookies',
    chefTip: 'Bang the baking sheet gently on the counter right as it comes out of the oven to deflate the centers into gorgeous bakery ripples.',
    ingredients: [
      { name: 'Unsalted butter', pantryKey: 'unsalted butter', amount: 0.5, unit: 'cup', metricAmount: 113, metricUnit: 'g', aisle: 'Dairy & Eggs' },
      { name: 'Dark brown sugar, packed', pantryKey: 'brown sugar', amount: 0.75, unit: 'cup', metricAmount: 150, metricUnit: 'g', aisle: 'Pantry & Spices' },
      { name: 'Granulated sugar', pantryKey: 'granulated sugar', amount: 0.25, unit: 'cup', metricAmount: 50, metricUnit: 'g', aisle: 'Pantry & Spices' },
      { name: 'Large egg, room temp', pantryKey: 'eggs', amount: 1, unit: 'whole', aisle: 'Dairy & Eggs' },
      { name: 'Vanilla extract', pantryKey: 'vanilla extract', amount: 1.5, unit: 'tsp', aisle: 'Pantry & Spices' },
      { name: 'All-purpose flour', pantryKey: 'all-purpose flour', amount: 1.25, unit: 'cups', metricAmount: 160, metricUnit: 'g', aisle: 'Bakery & Grains' },
      { name: 'Baking soda', pantryKey: 'baking soda', amount: 0.5, unit: 'tsp', aisle: 'Pantry & Spices' },
      { name: 'Bittersweet chocolate, chopped', pantryKey: 'chocolate', amount: 6, unit: 'oz', metricAmount: 170, metricUnit: 'g', aisle: 'Pantry & Spices' },
      { name: 'Flaky sea salt', pantryKey: 'kosher salt', amount: 0.5, unit: 'tsp', aisle: 'Pantry & Spices' },
    ],
    steps: [
      {
        title: 'Brown the butter',
        text: 'Melt butter in a light-colored saucepan over medium heat, swirling frequently until it foams, crackles, and smells like toasted hazelnuts with amber flecks. Cool for 10 minutes.',
        timerMinutes: 5,
      },
      {
        title: 'Whip sugars & egg',
        text: 'Whisk cooled brown butter with brown and granulated sugars until smooth. Add egg and vanilla and whisk vigorously for 1 full minute until glossy and thick.',
        timerMinutes: 1,
      },
      {
        title: 'Fold dry ingredients',
        text: 'Fold in flour, baking soda, and 1/2 tsp salt until almost combined, then fold in chopped chocolate chunks. Chill dough 20 minutes if time permits.',
        timerMinutes: 20,
      },
      {
        title: 'Bake & finish with flaky salt',
        text: 'Preheat oven to 350°F. Scoop onto parchment-lined sheet and bake until edges are golden brown and centers still look soft. Sprinkle immediately with flaky sea salt.',
        timerMinutes: 11,
      },
    ],
  },
];

/**
 * Generates warm, hand-crafted editorial SVG plate illustrations with soft shadows,
 * ceramic stoneware rims, and organic culinary details.
 */
export function renderDishIllustration(key = 'default', className = 'dish-svg') {
  const palettes = {
    'tomato-pasta': { cloth: '#F5E9DC', wash: '#ECD8C5', plate: '#FBF7F0', rim: '#DFD1BE', accent: '#B8422B', herb: '#426146' },
    'crispy-salmon': { cloth: '#E8EFEA', wash: '#D5E2DA', plate: '#FCF9F3', rim: '#D3DDD6', accent: '#D16A4C', herb: '#385745' },
    'shakshuka': { cloth: '#F4E8D8', wash: '#E8D5BC', plate: '#2A2421', rim: '#3D3531', accent: '#BD422A', herb: '#E19E36' },
    'miso-bowl': { cloth: '#ECE6DC', wash: '#DFD6C7', plate: '#39423B', rim: '#4E5A50', accent: '#8F5033', herb: '#719164' },
    'thai-stirfry': { cloth: '#F3E7DF', wash: '#E6D2C5', plate: '#FBF8F2', rim: '#DFD0C1', accent: '#A6462B', herb: '#416F43' },
    'mushroom-risotto': { cloth: '#EFE9E0', wash: '#E1D7C8', plate: '#FBF8F1', rim: '#D9CEC0', accent: '#7E5D43', herb: '#52684B' },
    'broccoli-salad': { cloth: '#E8EFE5', wash: '#D4E1D0', plate: '#FCF9F3', rim: '#CFDACA', accent: '#426B41', herb: '#C9833C' },
    'brown-butter-cookies': { cloth: '#F2E6DA', wash: '#E5D3C0', plate: '#EFE2D3', rim: '#D4C0AA', accent: '#9D6232', herb: '#38241C' },
  };
  const p = palettes[key] || palettes['tomato-pasta'];
  const uid = `${key}-${Math.random().toString(36).slice(2, 6)}`;

  const detailsByDish = {
    'tomato-pasta': `
      <g stroke="#E3B363" stroke-width="5" fill="none" stroke-linecap="round">
        <path d="M95 114 C112 76, 170 72, 184 108 C196 142, 132 156, 114 128"/>
        <path d="M106 94 C138 66, 194 94, 166 134 C140 162, 92 132, 120 94"/>
        <path d="M122 86 C158 80, 184 114, 148 142"/>
        <path d="M104 122 C124 146, 168 140, 172 114" stroke="#D5A04E" stroke-width="3.5"/>
      </g>
      <g>
        <ellipse cx="115" cy="96" rx="11" ry="9.5" transform="rotate(-15 115 96)" fill="${p.accent}"/>
        <path d="M111 91 Q114 89 117 91" stroke="#E8846F" stroke-width="2" fill="none" stroke-linecap="round"/>
        <ellipse cx="163" cy="100" rx="11.5" ry="10" transform="rotate(20 163 100)" fill="${p.accent}"/>
        <path d="M159 95 Q163 93 166 95" stroke="#E8846F" stroke-width="2" fill="none" stroke-linecap="round"/>
        <ellipse cx="141" cy="132" rx="10" ry="8.5" fill="${p.accent}"/>
        <path d="M134 90 Q146 73 157 88 Q144 98 134 90Z" fill="${p.herb}"/>
        <path d="M118 124 Q101 129 106 141 Q122 138 118 124Z" fill="${p.herb}"/>
      </g>
    `,
    'crispy-salmon': `
      <path d="M88 120 Q138 100 186 88 L195 116 Q146 130 98 146 Z" fill="#E38466"/>
      <path d="M88 120 Q138 100 186 88 L190 98 Q142 110 92 130 Z" fill="#BC623E"/>
      <path d="M112 113 L117 124 M138 104 L143 115 M164 96 L169 107" stroke="#8C4226" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="106" cy="87" r="16" fill="#EFC346"/>
      <circle cx="106" cy="87" r="12" fill="#FFF7D8"/>
      <path d="M106 75 L106 99 M94 87 L118 87 M98 79 L114 95 M114 79 L98 95" stroke="#EFC346" stroke-width="1.6"/>
      <circle cx="176" cy="136" r="3.8" fill="${p.herb}"/>
      <circle cx="161" cy="142" r="3.3" fill="${p.herb}"/>
      <path d="M130 142 Q145 128 160 136" stroke="${p.herb}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    `,
    'shakshuka': `
      <circle cx="140" cy="112" r="52" fill="${p.accent}"/>
      <circle cx="118" cy="100" r="14.5" fill="#FDF9F2"/>
      <circle cx="119" cy="101" r="7" fill="${p.herb}"/>
      <circle cx="158" cy="96" r="15.5" fill="#FDF9F2"/>
      <circle cx="157" cy="97" r="7.5" fill="${p.herb}"/>
      <circle cx="138" cy="131" r="14.5" fill="#FDF9F2"/>
      <circle cx="139" cy="132" r="7" fill="${p.herb}"/>
      <rect x="190" y="106" width="22" height="12" rx="5" fill="#2A2421"/>
      <rect x="68" y="106" width="22" height="12" rx="5" fill="#2A2421"/>
      <circle cx="108" cy="127" r="3.2" fill="#FFFDF9" opacity="0.9"/>
      <circle cx="168" cy="124" r="3.2" fill="#FFFDF9" opacity="0.9"/>
      <circle cx="140" cy="88" r="2.5" fill="#FFFDF9" opacity="0.85"/>
    `,
    'miso-bowl': `
      <circle cx="140" cy="115" r="45" fill="#FAF6EE"/>
      <ellipse cx="122" cy="105" rx="22" ry="12" transform="rotate(-18 122 105)" fill="${p.accent}"/>
      <ellipse cx="158" cy="118" rx="22" ry="12" transform="rotate(14 158 118)" fill="#733D24"/>
      <path d="M110 108 L134 99 M116 97 L128 113" stroke="#D5A06C" stroke-width="1.6"/>
      <circle cx="125" cy="132" r="4" fill="${p.herb}"/>
      <circle cx="135" cy="136" r="4" fill="${p.herb}"/>
      <circle cx="160" cy="92" r="2.2" fill="#E4C185"/>
      <circle cx="168" cy="98" r="2.2" fill="#E4C185"/>
    `,
    'thai-stirfry': `
      <path d="M96 122 Q118 82 146 112 Q120 144 96 122Z" fill="#FAF5EC" stroke="#E4D9CB" stroke-width="2"/>
      <circle cx="155" cy="104" r="16" fill="#FFFDF9" stroke="#D19C5F" stroke-width="2"/>
      <circle cx="155" cy="104" r="8" fill="#E39B2D"/>
      <circle cx="128" cy="128" r="5" fill="${p.accent}"/>
      <circle cx="140" cy="133" r="5" fill="${p.accent}"/>
      <circle cx="152" cy="127" r="4.5" fill="${p.accent}"/>
      <path d="M122 92 Q132 76 142 88 Q134 98 122 92Z" fill="${p.herb}"/>
      <path d="M168 126 Q182 120 180 134 Q168 136 168 126Z" fill="${p.herb}"/>
    `,
    'mushroom-risotto': `
      <circle cx="140" cy="112" r="46" fill="#F0E1C4"/>
      <circle cx="140" cy="112" r="38" fill="#ECDCAF"/>
      <path d="M114 102 C114 89, 133 89, 133 102 Z" fill="${p.accent}"/>
      <rect x="121" y="102" width="5" height="9" rx="2" fill="#C4AC92"/>
      <path d="M148 118 C148 105, 166 105, 166 118 Z" fill="${p.accent}"/>
      <rect x="155" y="118" width="5" height="9" rx="2" fill="#C4AC92"/>
      <path d="M124 128 Q138 118 146 130" stroke="${p.herb}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    `,
    'broccoli-salad': `
      <circle cx="120" cy="102" r="14" fill="${p.accent}"/>
      <circle cx="110" cy="96" r="10" fill="#578255"/>
      <circle cx="158" cy="106" r="15" fill="${p.accent}"/>
      <circle cx="166" cy="98" r="10" fill="#578255"/>
      <circle cx="136" cy="128" r="14" fill="${p.accent}"/>
      <circle cx="138" cy="94" r="6" fill="${p.herb}"/>
      <circle cx="112" cy="128" r="6" fill="${p.herb}"/>
      <circle cx="164" cy="132" r="5.5" fill="${p.herb}"/>
      <path d="M98 112 Q140 120 180 108" stroke="#FAF2DC" stroke-width="3.8" fill="none" stroke-linecap="round"/>
    `,
    'brown-butter-cookies': `
      <circle cx="122" cy="104" r="24" fill="#C2844B"/>
      <circle cx="158" cy="122" r="24" fill="#B2743D"/>
      <circle cx="114" cy="98" r="4" fill="${p.herb}"/>
      <circle cx="130" cy="108" r="4.5" fill="${p.herb}"/>
      <circle cx="118" cy="116" r="3.5" fill="${p.herb}"/>
      <circle cx="152" cy="116" r="4.5" fill="${p.herb}"/>
      <circle cx="166" cy="128" r="4" fill="${p.herb}"/>
      <circle cx="150" cy="132" r="3.5" fill="${p.herb}"/>
      <rect x="158" y="112" width="3" height="3" fill="#FFFDF9"/>
      <rect x="122" y="96" width="3" height="3" fill="#FFFDF9"/>
    `,
  };

  return `
    <svg viewBox="0 0 280 210" class="${className}" role="img" aria-hidden="true">
      <defs>
        <radialGradient id="wash-${uid}" cx="50%" cy="48%" r="60%">
          <stop offset="0%" stop-color="${p.wash}"/>
          <stop offset="100%" stop-color="${p.cloth}"/>
        </radialGradient>
        <filter id="shadow-${uid}" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#221D1A" flood-opacity="0.12"/>
        </filter>
      </defs>
      <rect width="280" height="210" fill="url(#wash-${uid})"/>
      <path d="M0 174 Q70 166 145 174 T280 170 L280 210 L0 210 Z" fill="${p.cloth}" opacity="0.55"/>
      <circle cx="140" cy="110" r="69" fill="${p.plate}" stroke="${p.rim}" stroke-width="2.5" filter="url(#shadow-${uid})"/>
      <circle cx="140" cy="110" r="57" fill="none" stroke="${p.rim}" stroke-width="1" stroke-dasharray="2 4"/>
      ${detailsByDish[key] || detailsByDish['tomato-pasta']}
    </svg>
  `;
}
