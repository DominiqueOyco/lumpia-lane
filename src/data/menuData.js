/**
 * Menu data derived from menu.csv.
 * Grouped by food name. Each entry has:
 *   - meats: string[]
 *   - sizes: string[]
 *   - priceMap: { [meat]: { [size]: number } }
 *   - imageMap: { [meat]: string }
 *   - defaultMeat, defaultSize
 */

const RAW = [
  { food: 'Egg Rolls', size: 'Small',  meat: 'Chicken',    price: 0.75, image: 'chicken-egg-rolls.png' },
  { food: 'Egg Rolls', size: 'Medium', meat: 'Chicken',    price: 1.50, image: 'chicken-egg-rolls.png' },
  { food: 'Egg Rolls', size: 'Large',  meat: 'Chicken',    price: 3.00, image: 'chicken-egg-rolls.png' },
  { food: 'Egg Rolls', size: 'Small',  meat: 'Pork',       price: 0.75, image: 'pork-egg-rolls.png' },
  { food: 'Egg Rolls', size: 'Medium', meat: 'Pork',       price: 1.50, image: 'pork-egg-rolls.png' },
  { food: 'Egg Rolls', size: 'Large',  meat: 'Pork',       price: 3.00, image: 'pork-egg-rolls.png' },
  { food: 'Egg Rolls', size: 'Small',  meat: 'Beef',       price: 1.50, image: 'beef-egg-rolls.png' },
  { food: 'Egg Rolls', size: 'Medium', meat: 'Beef',       price: 2.50, image: 'beef-egg-rolls.png' },
  { food: 'Egg Rolls', size: 'Large',  meat: 'Beef',       price: 5.00, image: 'beef-egg-rolls.png' },
  { food: 'Egg Rolls', size: 'Small',  meat: 'Vegetarian', price: 0.50, image: 'vegetarian-egg-rolls.png' },
  { food: 'Egg Rolls', size: 'Medium', meat: 'Vegetarian', price: 1.00, image: 'vegetarian-egg-rolls.png' },
  { food: 'Egg Rolls', size: 'Large',  meat: 'Vegetarian', price: 2.50, image: 'vegetarian-egg-rolls.png' },
];

function buildMenuData(rows) {
  const map = new Map();

  for (const row of rows) {
    if (!map.has(row.food)) {
      map.set(row.food, {
        food: row.food,
        meats: [],
        sizes: [],
        priceMap: {},
        imageMap: {},
      });
    }
    const entry = map.get(row.food);

    if (!entry.meats.includes(row.meat)) entry.meats.push(row.meat);
    if (!entry.sizes.includes(row.size)) entry.sizes.push(row.size);

    if (!entry.priceMap[row.meat]) entry.priceMap[row.meat] = {};
    entry.priceMap[row.meat][row.size] = row.price;

    if (!entry.imageMap[row.meat]) entry.imageMap[row.meat] = row.image;
  }

  return Array.from(map.values()).map(entry => ({
    ...entry,
    defaultMeat: entry.meats[0],
    defaultSize: entry.sizes[0],
  }));
}

export const MENU_ITEMS = buildMenuData(RAW);
