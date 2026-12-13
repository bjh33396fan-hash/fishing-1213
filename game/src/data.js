// ROLE: the data tables of GLASSLAKE — 48 fish species in 5 depth bands
// across 6 waters, 14 tackle items in the shop and 16 day orders in the
// log. Every count in the title, the screenshots and the README is
// recounted from these tables (COUNTS below), never typed twice.

// band: 0 surface, 1 shallows, 2 midwater, 3 deep, 4 abyss floor.
// water: home water index (a species also strays into the next water).
// kg: [min, max] landed weight. price: coins per kg. fight: 1 gentle .. 5 fierce.
// hue: body colour family for the painter. shape: 0 round, 1 long, 2 flat, 3 spiky.
// The painter reads each name for its feature (beak, whiskers, lantern
// lure, wing fins, crown, crescent tail) and the price for rarity:
// under 20 common, 20+ uncommon, 40+ rare, 70+ legendary — rare and
// legendary fish wear a forehead gem and sparkles in every frame.
export const SPECIES = [
  // Mirror Pond (water 0) — bright, friendly, surface-leaning
  { name: 'Sun Minnow',     band: 0, water: 0, kg: [0.1, 0.6],  price: 6,  fight: 1, hue: 45,  shape: 0 },
  { name: 'Pond Perch',     band: 1, water: 0, kg: [0.3, 1.4],  price: 9,  fight: 1, hue: 95,  shape: 0 },
  { name: 'Reed Carp',      band: 1, water: 0, kg: [0.8, 3.2],  price: 8,  fight: 2, hue: 35,  shape: 0 },
  { name: 'Lily Koi',       band: 0, water: 0, kg: [0.6, 2.4],  price: 26, fight: 2, hue: 18,  shape: 1 },
  { name: 'Mud Catfish',    band: 3, water: 0, kg: [1.2, 5.0],  price: 11, fight: 3, hue: 260, shape: 1 },
  { name: 'Glass Eel',      band: 2, water: 0, kg: [0.4, 1.8],  price: 30, fight: 2, hue: 190, shape: 1 },
  { name: 'Dawn Trout',     band: 1, water: 0, kg: [0.5, 2.2],  price: 18, fight: 3, hue: 330, shape: 1 },
  { name: 'Old Mirrorback', band: 2, water: 0, kg: [3.0, 8.0],  price: 34, fight: 4, hue: 210, shape: 0 },
  // Willow River (water 1) — current fish, long bodies
  { name: 'Current Dace',   band: 0, water: 1, kg: [0.1, 0.5],  price: 7,  fight: 1, hue: 160, shape: 1 },
  { name: 'Willow Pike',    band: 1, water: 1, kg: [1.0, 4.6],  price: 16, fight: 4, hue: 130, shape: 1 },
  { name: 'Sand Barbel',    band: 3, water: 1, kg: [0.7, 2.8],  price: 12, fight: 2, hue: 40,  shape: 1 },
  { name: 'Silver Chub',    band: 1, water: 1, kg: [0.4, 1.6],  price: 10, fight: 2, hue: 200, shape: 0 },
  { name: 'Rapids Salmon',  band: 2, water: 1, kg: [1.4, 6.0],  price: 28, fight: 5, hue: 8,   shape: 1 },
  { name: 'Stone Loach',    band: 4, water: 1, kg: [0.2, 0.9],  price: 14, fight: 1, hue: 55,  shape: 1 },
  { name: 'Heron Bream',    band: 2, water: 1, kg: [0.6, 2.6],  price: 13, fight: 2, hue: 75,  shape: 2 },
  { name: 'Flood Sturgeon', band: 3, water: 1, kg: [4.0, 11.0], price: 40, fight: 5, hue: 230, shape: 3 },
  // Coral Shelf (water 2) — reef colour, flat bodies
  { name: 'Coral Damsel',   band: 0, water: 2, kg: [0.1, 0.4],  price: 22, fight: 1, hue: 205, shape: 2 },
  { name: 'Parrot Wrasse',  band: 1, water: 2, kg: [0.5, 2.0],  price: 24, fight: 2, hue: 150, shape: 0 },
  { name: 'Ember Anthias',  band: 1, water: 2, kg: [0.1, 0.5],  price: 26, fight: 1, hue: 25,  shape: 2 },
  { name: 'Shelf Grouper',  band: 3, water: 2, kg: [2.0, 7.5],  price: 30, fight: 4, hue: 280, shape: 0 },
  { name: 'Banner Angel',   band: 2, water: 2, kg: [0.3, 1.1],  price: 32, fight: 2, hue: 50,  shape: 2 },
  { name: 'Reef Trigger',   band: 2, water: 2, kg: [0.8, 3.0],  price: 27, fight: 3, hue: 175, shape: 3 },
  { name: 'Tide Moray',     band: 4, water: 2, kg: [1.0, 4.2],  price: 25, fight: 4, hue: 120, shape: 1 },
  { name: 'Crown Napoleon', band: 2, water: 2, kg: [5.0, 14.0], price: 55, fight: 5, hue: 185, shape: 0 },
  // Pine Reservoir (water 3) — cold, deep, heavy
  { name: 'Pine Smelt',     band: 0, water: 3, kg: [0.1, 0.4],  price: 8,  fight: 1, hue: 190, shape: 1 },
  { name: 'Reservoir Bass', band: 1, water: 3, kg: [0.7, 3.4],  price: 17, fight: 3, hue: 100, shape: 0 },
  { name: 'Cold Char',      band: 2, water: 3, kg: [0.6, 2.9],  price: 23, fight: 3, hue: 350, shape: 1 },
  { name: 'Dam Walleye',    band: 3, water: 3, kg: [1.1, 4.8],  price: 21, fight: 3, hue: 65,  shape: 1 },
  { name: 'Granite Burbot', band: 4, water: 3, kg: [1.5, 6.5],  price: 19, fight: 3, hue: 270, shape: 1 },
  { name: 'Mist Grayling',  band: 1, water: 3, kg: [0.4, 1.7],  price: 29, fight: 2, hue: 300, shape: 2 },
  { name: 'Deep Whitefish', band: 3, water: 3, kg: [0.9, 3.8],  price: 20, fight: 2, hue: 215, shape: 0 },
  { name: 'Reservoir King', band: 4, water: 3, kg: [6.0, 16.0], price: 62, fight: 5, hue: 240, shape: 3 },
  // Lantern Marsh (water 4) — dusk colours, strange shapes
  { name: 'Lantern Guppy',  band: 0, water: 4, kg: [0.1, 0.3],  price: 28, fight: 1, hue: 40,  shape: 2 },
  { name: 'Marsh Betta',    band: 1, water: 4, kg: [0.2, 0.8],  price: 36, fight: 2, hue: 315, shape: 2 },
  { name: 'Bog Snakehead',  band: 2, water: 4, kg: [1.3, 5.6],  price: 24, fight: 5, hue: 90,  shape: 1 },
  { name: 'Peat Arowana',   band: 0, water: 4, kg: [1.8, 7.0],  price: 58, fight: 4, hue: 20,  shape: 1 },
  { name: 'Firefly Rasbora',band: 1, water: 4, kg: [0.1, 0.4],  price: 33, fight: 1, hue: 55,  shape: 0 },
  { name: 'Silt Gar',       band: 2, water: 4, kg: [2.2, 8.5],  price: 31, fight: 5, hue: 140, shape: 1 },
  { name: 'Dusk Knifefish', band: 3, water: 4, kg: [0.8, 3.1],  price: 38, fight: 3, hue: 265, shape: 2 },
  { name: 'Marsh Lanternfish', band: 4, water: 4, kg: [0.5, 2.0], price: 66, fight: 3, hue: 195, shape: 3 },
  // Abyssal Glass (water 5) — the deep glass sea, trophy fish
  { name: 'Glass Sardine',  band: 0, water: 5, kg: [0.1, 0.5],  price: 18, fight: 1, hue: 200, shape: 1 },
  { name: 'Prism Tuna',     band: 1, water: 5, kg: [3.0, 12.0], price: 48, fight: 5, hue: 220, shape: 1 },
  { name: 'Moon Opah',      band: 2, water: 5, kg: [4.0, 15.0], price: 70, fight: 4, hue: 340, shape: 2 },
  { name: 'Abyss Angler',   band: 4, water: 5, kg: [1.0, 4.5],  price: 80, fight: 3, hue: 250, shape: 3 },
  { name: 'Crystal Marlin', band: 1, water: 5, kg: [6.0, 22.0], price: 85, fight: 5, hue: 195, shape: 1 },
  { name: 'Void Ray',       band: 3, water: 5, kg: [5.0, 18.0], price: 76, fight: 4, hue: 275, shape: 2 },
  { name: 'Starlight Koi',  band: 2, water: 5, kg: [1.2, 4.0],  price: 95, fight: 3, hue: 45,  shape: 1 },
  { name: 'The Glass Leviathan', band: 4, water: 5, kg: [12.0, 30.0], price: 120, fight: 5, hue: 185, shape: 3 },
];

// Six waters, each a palette for the glass cross-section plus the coin
// price of unlocking it. sky/water are [top, bottom] gradient stops.
export const WATERS = [
  { name: 'Mirror Pond',    unlock: 0,    sky: ['#bfe8ff', '#eaf9ff'], water: ['#37c8d8', '#0b5e8c'], hill: '#7ecb8f', sun: '#ffd94d' },
  { name: 'Willow River',   unlock: 120,  sky: ['#a8e0c8', '#eafff2'], water: ['#2fbfae', '#075e63'], hill: '#4da96b', sun: '#ffe98a' },
  { name: 'Coral Shelf',    unlock: 350,  sky: ['#ffd9a8', '#fff3e0'], water: ['#2fc4e8', '#0a4d9e'], hill: '#ff9d7a', sun: '#ffab4d' },
  { name: 'Pine Reservoir', unlock: 700,  sky: ['#b8d4f0', '#eef6ff'], water: ['#3a9fd8', '#0a3d75'], hill: '#2e6b4f', sun: '#fff3b0' },
  { name: 'Lantern Marsh',  unlock: 1200, sky: ['#5a4a9e', '#c86b98'], water: ['#2a7fa8', '#123a6e'], hill: '#3a5a4a', sun: '#ffb37a' },
  { name: 'Abyssal Glass',  unlock: 2000, sky: ['#2a3a8e', '#7a5ac8'], water: ['#1a8fc8', '#061e4e'], hill: '#2a2a6e', sun: '#e8e0ff' },
];

export const BANDS = ['SURFACE', 'SHALLOWS', 'MIDWATER', 'DEEP', 'ABYSS'];

// 14 tackle items. kind: rod (tension cap), reel (reel speed),
// lure (bite rate + rare pull), line (snap margin), charm (price bonus).
export const TACKLE = [
  { name: 'Bamboo Rod',     kind: 'rod',   cost: 0,    power: 1, blurb: 'the pond classic' },
  { name: 'Willow Rod',     kind: 'rod',   cost: 90,   power: 2, blurb: 'bends, never breaks' },
  { name: 'Carbon Rod',     kind: 'rod',   cost: 260,  power: 3, blurb: 'feather-light, iron' },
  { name: 'Glass Rod',      kind: 'rod',   cost: 640,  power: 4, blurb: 'see the strike' },
  { name: 'Leviathan Rod',  kind: 'rod',   cost: 1500, power: 5, blurb: 'for the Leviathan' },
  { name: 'Hand Reel',      kind: 'reel',  cost: 0,    power: 1, blurb: 'slow and honest' },
  { name: 'Swift Reel',     kind: 'reel',  cost: 140,  power: 2, blurb: 'winds eager' },
  { name: 'Turbo Reel',     kind: 'reel',  cost: 420,  power: 3, blurb: 'fish arrives fast' },
  { name: 'Bread Lure',     kind: 'lure',  cost: 0,    power: 1, blurb: 'pond fish approve' },
  { name: 'Firefly Lure',   kind: 'lure',  cost: 110,  power: 2, blurb: 'glows deep' },
  { name: 'Prism Lure',     kind: 'lure',  cost: 380,  power: 3, blurb: 'rare fish stare' },
  { name: 'Silk Line',      kind: 'line',  cost: 160,  power: 2, blurb: 'forgives one hard run' },
  { name: 'Steel Line',     kind: 'line',  cost: 520,  power: 3, blurb: 'teeth bounce off' },
  { name: 'Lucky Shell',    kind: 'charm', cost: 300,  power: 2, blurb: 'buyers pay 20% more' },
];

// 16 day orders: land `need` fish matching the rule before the day ends
// for the coin bonus. rule: any | band | water | kg (single fish at least).
export const ORDERS = [
  { text: 'Land 3 fish today',        rule: 'any',   need: 3,  bonus: 30 },
  { text: 'Land 6 fish today',        rule: 'any',   need: 6,  bonus: 70 },
  { text: 'Land 10 fish today',       rule: 'any',   need: 10, bonus: 140 },
  { text: '2 surface fish',           rule: 'band0', need: 2,  bonus: 40 },
  { text: '2 shallow fish',           rule: 'band1', need: 2,  bonus: 45 },
  { text: '2 midwater fish',          rule: 'band2', need: 2,  bonus: 60 },
  { text: '2 deep fish',              rule: 'band3', need: 2,  bonus: 85 },
  { text: '1 abyss fish',             rule: 'band4', need: 1,  bonus: 90 },
  { text: 'A fish over 2 kg',         rule: 'kg2',   need: 1,  bonus: 55 },
  { text: 'A fish over 5 kg',         rule: 'kg5',   need: 1,  bonus: 120 },
  { text: 'A fish over 10 kg',        rule: 'kg10',  need: 1,  bonus: 260 },
  { text: '3 fish from this water',   rule: 'water', need: 3,  bonus: 65 },
  { text: '5 fish from this water',   rule: 'water', need: 5,  bonus: 120 },
  { text: 'Catch 15 kg in a day',     rule: 'daykg', need: 15, bonus: 150 },
  { text: 'Catch 30 kg in a day',     rule: 'daykg', need: 30, bonus: 320 },
  { text: 'A day worth 400 coins',    rule: 'daycoins', need: 400, bonus: 200 },
];

export const PHASES = ['DAWN', 'MORNING', 'MIDDAY', 'AFTERNOON', 'DUSK', 'NIGHT'];

export const COUNTS = {
  species: SPECIES.length,
  waters: WATERS.length,
  bands: BANDS.length,
  tackle: TACKLE.length,
  orders: ORDERS.length,
};
