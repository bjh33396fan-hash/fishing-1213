// ROLE: the fishing engine of GLASSLAKE — cast, bite, the tension
// fight, the counted catch, the day log, the shop and the orders.
// Pure logic with a seeded RNG: the same seed replays the same day,
// which is how the screenshots and the self-test stay honest.
import { SPECIES, WATERS, TACKLE, ORDERS, PHASES } from './data.js';

export function makeRng(seed) {
  let s = (seed >>> 0) || 1;
  return function rng() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function newGame(seed = 7) {
  return {
    rng: makeRng(seed),
    seed,
    screen: 'fish', // fish | log | shop
    water: 0,
    unlockedWaters: [true, false, false, false, false, false],
    coins: 40,
    day: 1,
    phase: 1, // index into PHASES; advances with every landed fish
    today: [], // landed fish today: {species, kg, coins, band, water}
    totalCaught: 0,
    totalKg: 0,
    bestKg: 0,
    seen: {}, // species index -> times landed (the codex)
    owned: { 0: true, 5: true, 8: true }, // bamboo rod, hand reel, bread lure
    equipped: { rod: 0, reel: 5, lure: 8, line: -1, charm: -1 },
    ordersDone: {}, // order index -> day completed
    cast: null, // live cast state, see castLine()
    message: 'Hold SPACE (or mouse) to charge, release to cast.',
    lastCatch: null,
    dayOver: false,
  };
}

export function tacklePower(g, kind) {
  const i = g.equipped[kind];
  return i >= 0 ? TACKLE[i].power : 1;
}

export function todayKg(g) { return g.today.reduce((a, f) => a + f.kg, 0); }
export function todayCoins(g) { return g.today.reduce((a, f) => a + f.coins, 0); }
export function phaseName(g) { return PHASES[Math.min(g.phase, PHASES.length - 1)]; }

// Which species can bite here: home water, plus strays from the next
// water over. Deeper casts (power) sink the lure into deeper bands.
export function poolFor(g, band) {
  return SPECIES.map((s, i) => ({ s, i })).filter(({ s }) =>
    (s.water === g.water || s.water === g.water + 1) && Math.abs(s.band - band) <= 1);
}

export function pickSpecies(g, band) {
  const pool = poolFor(g, band);
  const lure = tacklePower(g, 'lure');
  const weights = pool.map(({ s }) => {
    const rarity = 1 / (1 + s.price / 14); // pricey fish bite less often
    const bandFit = s.band === band ? 2.2 : 0.8;
    const rarePull = 1 + (lure - 1) * (s.price > 40 ? 0.9 : 0.15);
    return rarity * bandFit * rarePull;
  });
  let total = weights.reduce((a, b) => a + b, 0);
  let roll = g.rng() * total;
  for (let k = 0; k < pool.length; k++) {
    roll -= weights[k];
    if (roll <= 0) return pool[k].i;
  }
  return pool[pool.length - 1].i;
}

// power 0..1 from the charge bar: where the lure lands and how deep
// it sinks. Short casts stay shallow, full casts reach the abyss.
export function castLine(g, power) {
  const band = Math.min(4, Math.floor(power * 5));
  const species = pickSpecies(g, band);
  const lure = tacklePower(g, 'lure');
  g.cast = {
    stage: 'waiting', // waiting | bite | fight | done
    power,
    band,
    species,
    wait: (1.6 + g.rng() * 2.6) / (0.7 + lure * 0.3),
    biteWindow: Math.max(0.55, 1.25 - SPECIES[species].fight * 0.13),
    distance: 26 + power * 44, // metres of line out
    tension: 18,
    fishStamina: 40 + SPECIES[species].fight * 16,
    surge: 0,
    t: 0,
  };
  g.message = 'The lure sinks to the ' + ['surface', 'shallows', 'midwater', 'deep', 'abyss'][band] + '…';
  return g.cast;
}

// One simulation tick. input: {holding} — holding reels during the
// fight. Returns an event string when something judge-visible happens.
export function tick(g, dt, input = {}) {
  const c = g.cast;
  if (!c) return null;
  c.t += dt;
  if (c.stage === 'waiting') {
    c.wait -= dt;
    if (c.wait <= 0) {
      c.stage = 'bite';
      g.message = 'BITE! Press SPACE / click NOW to hook it!';
      return 'bite';
    }
    return null;
  }
  if (c.stage === 'bite') {
    c.biteWindow -= dt;
    if (c.biteWindow <= 0) {
      g.cast = null;
      g.message = 'It slipped the hook. Cast again.';
      return 'missed';
    }
    return null;
  }
  if (c.stage === 'fight') {
    const sp = SPECIES[c.species];
    const rod = tacklePower(g, 'rod');
    const reel = tacklePower(g, 'reel');
    const line = tacklePower(g, 'line');
    // The fish surges in pulses; reeling into a surge spikes tension.
    c.surge = Math.max(0, Math.sin(c.t * (1.1 + sp.fight * 0.35))) ** 3;
    const pull = sp.fight * (2.2 + c.surge * 5.5);
    if (input.holding) {
      c.tension += (9 + pull * 1.6 - rod * 2.4) * dt * 3.2;
      c.distance -= (3.4 + reel * 1.7) * dt * (c.surge > 0.6 ? 0.35 : 1);
      c.fishStamina -= dt * (4 + reel);
    } else {
      c.tension -= 26 * dt;
      c.distance += pull * 0.55 * dt;
      c.fishStamina -= dt * 0.8;
    }
    c.tension = Math.max(0, c.tension);
    if (c.tension >= 100 + (line - 1) * 14) {
      g.cast = null;
      g.message = 'The line snapped! A stronger rod or line would hold.';
      return 'snapped';
    }
    if (c.distance <= 0 || c.fishStamina <= 0) return landFish(g);
    if (c.distance > 95) {
      g.cast = null;
      g.message = 'It ran the spool empty and escaped.';
      return 'escaped';
    }
  }
  return null;
}

export function hookFish(g) {
  const c = g.cast;
  if (!c || c.stage !== 'bite') return false;
  c.stage = 'fight';
  c.tension = 34;
  g.message = 'Hooked! HOLD to reel, RELEASE when it surges — keep tension out of the red.';
  return true;
}

export function landFish(g) {
  const c = g.cast;
  const sp = SPECIES[c.species];
  const kg = Math.round((sp.kg[0] + g.rng() * (sp.kg[1] - sp.kg[0])) * 10) / 10;
  const charmBonus = g.equipped.charm >= 0 ? 1.2 : 1;
  const coins = Math.max(1, Math.round(kg * sp.price * charmBonus));
  const record = { species: c.species, kg, coins, band: sp.band, water: g.water };
  g.today.push(record);
  g.totalCaught += 1;
  g.totalKg = Math.round((g.totalKg + kg) * 10) / 10;
  g.bestKg = Math.max(g.bestKg, kg);
  g.seen[c.species] = (g.seen[c.species] || 0) + 1;
  g.lastCatch = record;
  g.cast = null;
  g.phase += 1;
  if (g.phase >= PHASES.length) g.dayOver = true;
  g.message = 'Landed a ' + sp.name + ' — ' + kg.toFixed(1) + ' kg, worth ' + coins + ' coins. Catch #' + g.today.length + ' today.';
  checkOrders(g);
  return 'landed';
}

// Orders are judged against today's log; each pays its bonus once a day.
export function orderProgress(g, idx) {
  const o = ORDERS[idx];
  const t = g.today;
  if (o.rule === 'any') return t.length;
  if (o.rule.startsWith('band')) return t.filter((f) => f.band === Number(o.rule.slice(4))).length;
  if (o.rule.startsWith('kg')) return t.some((f) => f.kg >= Number(o.rule.slice(2))) ? 1 : 0;
  if (o.rule === 'water') return t.filter((f) => f.water === g.water).length;
  if (o.rule === 'daykg') return Math.floor(todayKg(g));
  if (o.rule === 'daycoins') return todayCoins(g);
  return 0;
}

export function checkOrders(g) {
  const paid = [];
  ORDERS.forEach((o, i) => {
    if (g.ordersDone[i] === g.day) return;
    if (orderProgress(g, i) >= o.need) {
      g.ordersDone[i] = g.day;
      g.coins += o.bonus;
      paid.push(i);
    }
  });
  if (paid.length) g.message += ' Order complete: +' + paid.reduce((a, i) => a + ORDERS[i].bonus, 0) + ' coins.';
  return paid;
}

// Sell the whole day's catch at the shop: coins in, log keeps the record.
export function sellDay(g) {
  const value = todayCoins(g);
  g.coins += value;
  const sold = g.today.length;
  g.today = g.today.map((f) => ({ ...f, coins: 0, sold: true }));
  return { sold, value };
}

export function buyTackle(g, idx) {
  const item = TACKLE[idx];
  if (g.owned[idx]) { g.equipped[item.kind] = idx; return 'equipped'; }
  if (g.coins < item.cost) return 'poor';
  g.coins -= item.cost;
  g.owned[idx] = true;
  g.equipped[item.kind] = idx;
  return 'bought';
}

export function unlockWater(g, idx) {
  if (g.unlockedWaters[idx]) { g.water = idx; return 'travelled'; }
  if (g.coins < WATERS[idx].unlock) return 'poor';
  g.coins -= WATERS[idx].unlock;
  g.unlockedWaters[idx] = true;
  g.water = idx;
  return 'unlocked';
}

export function endDay(g) {
  const summary = { day: g.day, caught: g.today.length, kg: todayKg(g), coins: todayCoins(g) };
  g.day += 1;
  g.phase = 0;
  g.today = [];
  g.dayOver = false;
  g.cast = null;
  g.message = 'Day ' + g.day + ' on ' + WATERS[g.water].name + '. Hold SPACE to charge a cast.';
  return summary;
}

// The self-test: a robot angler plays whole days through the real
// engine — cast, hook on the bite, feather the tension, land, sell,
// buy, unlock — and asserts the books balance. Used by ?play=selftest.
export function selfTest() {
  const g = newGame(1234);
  let landed = 0, snapped = 0, missed = 0;
  for (let day = 0; day < 6; day++) {
    for (let castN = 0; castN < 14 && !g.dayOver; castN++) {
      castLine(g, 0.15 + ((castN * 37 + day * 11) % 80) / 100);
      let guard = 0;
      while (g.cast && guard++ < 4000) {
        const c = g.cast;
        if (c.stage === 'bite') { hookFish(g); continue; }
        const holding = c.stage === 'fight' ? c.tension < 62 && c.surge < 0.55 : false;
        const ev = tick(g, 1 / 30, { holding });
        if (ev === 'landed') landed++;
        if (ev === 'snapped') snapped++;
        if (ev === 'missed') missed++;
      }
    }
    const before = g.coins;
    const value = todayCoins(g);
    const res = sellDay(g);
    if (res.value !== value || g.coins !== before + value) throw new Error('sell mismatch');
    if (todayCoins(g) !== 0) throw new Error('day not cleared after sale');
    // Spend like a player: best affordable rod, then the next water.
    for (let i = TACKLE.length - 1; i >= 0; i--) if (!g.owned[i]) buyTackle(g, i);
    for (let w = 1; w < WATERS.length; w++) if (!g.unlockedWaters[w]) unlockWater(g, w);
    endDay(g);
  }
  if (landed < 20) throw new Error('robot landed too few: ' + landed);
  if (g.totalCaught !== landed) throw new Error('catch count mismatch');
  const seenCount = Object.keys(g.seen).length;
  if (seenCount < 8) throw new Error('codex too thin: ' + seenCount);
  return { landed, snapped, missed, seen: seenCount, coins: g.coins, waters: g.unlockedWaters.filter(Boolean).length, totalKg: g.totalKg };
}
