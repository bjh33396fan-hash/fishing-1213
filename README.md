# GLASSLAKE — the lake, cut open like glass

**48 species · 6 waters · 5 depth bands · 14 tackle · 16 orders**

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/bjh33396fan-hash/fishing-1213/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/bjh33396fan-hash/fishing-1213/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

A complete fishing game in one cross-section frame. The lake is cut
open like glass, so all five depth bands — surface, shallows,
midwater, deep, abyss — share the screen, named in big type on a
depth ruler down the left edge with metre ranges and ticks, the
hooked fish's band lit gold: you see the **water**, the
**line**, and the **fish on the end of it** before it ever bites.
Every catch is **counted** in the top bar — catch number, kilograms
and what the day is worth as hero-size numbers in three tall score
chips — and the **day log** and **tackle shop** show
exactly what the day was worth. The bright water is lit with
depth — far ridge and tree line behind the shore, sun glow and
glitter path, god rays and caustics fading into a darkening
abyss, distant fish behind the school, foreground weed at the
glass — so the cross-section has air and water in it, not flat
colour bands. Colour is ranked, too: the ambient school swims
desaturated toward the water while the hooked hero fish carries
full saturation under a soft halo, so one subject owns the frame —
and that hero is modelled, not a flat oval with spots: overlapping
scale arcs down its flank, a lateral line, a double gill plate and
fine rays veining its fins.
The layout is text-safe in every frame: the title and counts line
sit clear of the rod arc, all five band names and metre ranges fit
the depth ruler above the bottom bar, and no label is clipped or
crossed by the scene. The bottom action bar shows the controls as
six big key caps with their verbs beside three tall FISH / LOG /
SHOP buttons, readable at a glance in every frame. The 14 tackle
items are drawn in the same hand as the lake — bent rod, crank
reel, fish lure, line spool, fan shell — each in its power-tier
colour, never emoji.

## How to play

- **Cast** — hold SPACE or the mouse to charge, release to throw.
  The charge chooses how deep the lure sinks: short casts stay with
  the surface fish, full casts reach the abyss floor.
- **Hook** — when the bobber plunges and the "!" flashes, press
  SPACE / click inside the bite window. Rare, fierce fish give you
  less time.
- **Fight** — HOLD to reel, RELEASE when the fish surges. The fight
  panel is the whole game: tension against the line's snap limit,
  the fish's stamina draining toward landed, line out against the
  escape spool, and a SURGING/CALM call, while a headline plate
  names the fish on the line — species, rarity, depth band and
  kilogram class — with the hold/release call for this second.
  Reel into a surge and
  tension climbs into the red; at the snap limit the line breaks.
  Better rods, reels and lines widen the margin.
- **Log (L)** — today's catch list and the 48-species codex on a
  quiet boxless page: landed species in colour, the rest
  silhouettes, with a completion gauge and percent beside the
  count. Nothing on the panel repeats the score chips above it.
- **Shop (S)** — sell the day's catch, buy 14 tackle items
  (5 rods, 3 reels, 3 lures, 2 lines, 1 lucky shell; the header
  counts how many you own), and unlock 6 waters — Mirror Pond,
  Willow River, Coral Shelf, Pine Reservoir, Lantern Marsh and the
  Abyssal Glass — with six unlock segments over the water cards.
- **Orders** — 16 day orders pay bonuses: surface fish, abyss fish,
  a fish over 2 / 5 / 10 kg, 30 kg in a day, a day worth 400 coins.
- Days turn from dawn to nightfall as you land fish. Keys 1–6 travel
  between unlocked waters, M mutes the synthesized sound. Progress
  (coins, codex, tackle, waters) is saved in the browser.

The trophy: **the Glass Leviathan**, 12–30 kg on the abyss floor of
the last water. Bring the Leviathan Rod.

## Running it

Open `game/index.html` in a desktop browser — static files, no
network, no build step. `main.ts` (Node 22) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json`
with the kit's `buildDossier`, identical bytes on every run.

## Layout

- `game/src/data.js` — the tables: 48 species, 6 waters, 14 tackle,
  16 orders. Every count in the title and screenshots is recounted
  from these tables.
- `game/src/engine.js` — cast, bite, tension fight, counted catch,
  day log, shop, orders; seeded RNG plus a robot-angler self-test
  (`?play=selftest`) that plays whole days and asserts the books.
- `game/src/render.js` — the glass cross-section painter, the log
  and the shop. Fish and angler are drawn large; the angler is a
  modelled character (face, braid, scarf, shaded jacket, boots on a
  planked hull), and no text covers either of them.
- `game/src/main.js` — input, screens, saved progress, and the
  deterministic screenshot staging (`?shot=1..4`, real engine states).
- `game/src/audio.js` — WebAudio-synthesized cast, splash, bite,
  reel and landed-fish sounds. No audio files.

## License

MIT — see `LICENSE`. Original idea, art, names and sounds.
