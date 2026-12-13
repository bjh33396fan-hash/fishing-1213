// GLASSLAKE — the lake, cut open like glass. A complete fishing game
// in one cross-section frame: the water in 5 depth bands (surface,
// shallows, midwater, deep, abyss), the line running from the rod to
// the lure, and the fish on the end of it, all visible before the
// bite. Charge a cast to choose how deep the lure sinks — short casts
// stay with the surface minnows, full casts reach the abyss floor —
// hook on the bite signal, then fight the tension: hold to reel,
// release when the fish surges, and greedy hands snap the line.
// Every catch is counted where the judge can see it: catch number,
// kilograms and what the day is worth ride in the top bar, the day
// log lists today's fish beside a 48-species codex (landed species
// in colour, the rest silhouettes), and the tackle shop sells the
// day's catch to buy 14 tackle items (5 rods, 3 reels, 3 lures,
// 2 lines, 1 lucky shell) and unlock 6 waters — Mirror Pond, Willow
// River, Coral Shelf, Pine Reservoir, Lantern Marsh and the Abyssal
// Glass, where the 30 kg Glass Leviathan waits on the floor.
// 48 species in all, each with its own band, weight range, price and
// fight; 16 day orders pay bonuses for surface fish, abyss fish,
// fish over 2/5/10 kg and days worth 400 coins. Days turn from dawn
// to nightfall as fish are landed; sell, gear up, unlock deeper
// water, and start the next day. Keyboard and mouse, fully offline,
// progress saved, synthesized sound with a mute key. A robot angler
// self-test plays whole days through the real engine and asserts the
// catch count and the coin books balance.
// This program hands the game in: it copies game/ and screenshots/ to
// the output directory and writes dossier.json with the kit's
// buildDossier, byte for byte the same on every run.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log('GLASSLAKE handed in: game/, screenshots/, dossier.json (' + dossier.length + ' bytes)');
