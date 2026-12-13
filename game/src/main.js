// ROLE: boot, input and screens of GLASSLAKE — charge-and-release
// casting, hook-on-the-bite, hold-to-reel tension fights, the day log
// and tackle shop, 6 waters, saved progress, deterministic screenshot
// staging (real engine states, fixed seed) and the robot self-test.
import { SPECIES, WATERS, TACKLE, COUNTS } from './data.js';
import {
  newGame, castLine, tick, hookFish, sellDay, buyTackle, unlockWater,
  endDay, selfTest, todayCoins,
} from './engine.js';
import { drawGame, TABS, tackleCard, waterCard, SELL_BTN, DAY_BTN, W, H } from './render.js';
import { playEvent, setMuted, isMuted } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = W; canvas.height = H;
const params = new URLSearchParams(location.search);

function save(g) {
  try {
    localStorage.setItem('glasslake-progress', JSON.stringify({
      coins: g.coins, day: g.day, water: g.water, unlockedWaters: g.unlockedWaters,
      seen: g.seen, owned: g.owned, equipped: g.equipped,
      totalCaught: g.totalCaught, totalKg: g.totalKg, bestKg: g.bestKg,
    }));
  } catch (e) { /* private mode: play on without saving */ }
}
function load(g) {
  try {
    const raw = localStorage.getItem('glasslake-progress');
    if (!raw) return;
    const p = JSON.parse(raw);
    Object.assign(g, {
      coins: p.coins ?? g.coins, day: p.day ?? 1, water: p.water ?? 0,
      unlockedWaters: p.unlockedWaters ?? g.unlockedWaters, seen: p.seen ?? {},
      owned: p.owned ?? g.owned, equipped: p.equipped ?? g.equipped,
      totalCaught: p.totalCaught ?? 0, totalKg: p.totalKg ?? 0, bestKg: p.bestKg ?? 0,
    });
  } catch (e) { /* fresh lake */ }
}

// --- screenshot staging: honest engine states at a fixed seed ---------
function stagedCatch(g, speciesIdx, kg) {
  const sp = SPECIES[speciesIdx];
  const coins = Math.max(1, Math.round(kg * sp.price));
  g.today.push({ species: speciesIdx, kg, coins, band: sp.band, water: g.water });
  g.seen[speciesIdx] = (g.seen[speciesIdx] || 0) + 1;
  g.totalCaught += 1;
}
function stageShot(n) {
  const g = newGame(42);
  if (n === 1) {
    // Cover: Coral Shelf, a Crown Napoleon breaches on the line.
    g.water = 2; g.unlockedWaters = [true, true, true, false, false, false];
    g.coins = 486; g.day = 3; g.phase = 3;
    [16, 17, 18, 20, 21, 16, 17, 19, 20, 18, 21, 16, 22, 17, 20, 18, 21]
      .forEach((s, i) => stagedCatch(g, s, [0.3, 1.6, 0.4, 0.9, 2.2, 0.2, 1.1, 3.4, 0.7, 0.3, 1.8, 0.4, 1.9, 1.4, 0.8, 0.4, 2.6][i]));
    g.cast = { stage: 'fight', leap: true, power: 0.62, band: 2, species: 23, distance: 16, tension: 71, surge: 0.4, t: 3, fishStamina: 60 };
    g.message = 'Hooked! A Crown Napoleon breaches — HOLD to reel, ease off when it surges!';
  } else if (n === 2) {
    // The tension fight, deep: an Old Mirrorback surging in midwater.
    g.coins = 210; g.day = 2; g.phase = 4;
    [0, 1, 2, 6, 3].forEach((s, i) => stagedCatch(g, s, [0.4, 1.1, 2.3, 1.7, 1.9][i]));
    g.cast = { stage: 'fight', power: 0.55, band: 2, species: 7, distance: 33, tension: 84, surge: 0.85, t: 5, fishStamina: 44 };
    g.message = 'An Old Mirrorback surges — RELEASE to bleed tension, then reel again!';
  } else if (n === 3) {
    // The day log: codex filling in, today's catch, what the day is worth.
    g.water = 1; g.unlockedWaters = [true, true, false, false, false, false];
    g.coins = 342; g.day = 4; g.phase = 5; g.screen = 'log'; g.dayOver = true;
    for (let i = 0; i < 30; i++) if (i % 5 !== 4) g.seen[i] = 1 + (i % 3);
    [9, 12, 11, 14, 10, 13].forEach((s, i) => stagedCatch(g, s, [3.8, 1.4, 1.2, 5.6, 2.1, 1.8][i]));
    g.ordersDone = { 0: 4, 1: 4, 8: 4 };
    g.message = 'Nightfall on Willow River. Sell the catch, then end the day.';
  } else {
    // The shop: tackle to buy, waters to unlock, the day to sell.
    g.water = 2; g.unlockedWaters = [true, true, true, false, false, false];
    g.coins = 864; g.day = 3; g.phase = 2; g.screen = 'shop';
    g.owned = { 0: true, 1: true, 5: true, 6: true, 8: true, 9: true, 11: true };
    g.equipped = { rod: 1, reel: 6, lure: 9, line: 11, charm: -1 };
    [16, 17, 20, 21].forEach((s, i) => stagedCatch(g, s, [0.3, 1.8, 0.9, 2.4][i]));
    g.message = 'Sell the day, upgrade the rod, unlock Pine Reservoir.';
  }
  return g;
}

if (params.get('play') === 'selftest') {
  try {
    const r = selfTest();
    document.title = 'selftest ok landed=' + r.landed + ' seen=' + r.seen +
      ' waters=' + r.waters + ' coins=' + r.coins + ' kg=' + r.totalKg +
      ' species=' + COUNTS.species + ' tackle=' + COUNTS.tackle + ' orders=' + COUNTS.orders;
  } catch (e) {
    document.title = 'selftest FAIL ' + e.message;
  }
}

const shotN = Number(params.get('shot') || 0);
const g = shotN ? stageShot(shotN) : newGame(7);
if (!shotN) load(g);

const ui = { time: shotN ? 2.3 : 0, charge: null, catchCard: false };
let holding = false;
let chargeDir = 1;
let catchCardUntil = 0;
let reelClickAt = 0;

function press() {
  if (g.screen !== 'fish') return;
  if (g.cast && g.cast.stage === 'bite') {
    if (hookFish(g)) playEvent('hook');
    holding = true;
    return;
  }
  if (g.cast) { holding = true; return; }
  if (g.dayOver) { g.screen = 'log'; return; }
  ui.charge = 0; chargeDir = 1; holding = true;
}
function release() {
  holding = false;
  if (ui.charge != null && g.screen === 'fish' && !g.cast) {
    castLine(g, Math.max(0.04, ui.charge));
    playEvent('cast');
    setTimeout(() => playEvent('splash'), 260);
  }
  ui.charge = null;
}

function canvasPos(ev) {
  const r = canvas.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * (W / r.width), y: (ev.clientY - r.top) * (H / r.height) };
}
function inRect(p, r) { return p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h; }

canvas.addEventListener('pointerdown', (ev) => {
  const p = canvasPos(ev);
  for (const t of TABS) if (inRect(p, t)) { g.screen = t.id; playEvent('click'); return; }
  if (g.screen === 'shop') {
    for (let i = 0; i < TACKLE.length; i++) {
      if (inRect(p, tackleCard(i))) {
        const res = buyTackle(g, i);
        g.message = res === 'bought' ? 'Bought and equipped the ' + TACKLE[i].name + '.'
          : res === 'equipped' ? 'Equipped the ' + TACKLE[i].name + '.'
          : 'Not enough coins for the ' + TACKLE[i].name + ' — sell a day of fish first.';
        if (res !== 'poor') playEvent('coin');
        save(g); return;
      }
    }
    for (let i = 0; i < WATERS.length; i++) {
      if (inRect(p, waterCard(i))) {
        const res = unlockWater(g, i);
        g.message = res === 'poor' ? WATERS[i].name + ' costs ' + WATERS[i].unlock + ' coins to unlock.'
          : 'Welcome to ' + WATERS[i].name + '. New species swim these bands.';
        if (res !== 'poor') { playEvent('splash'); g.screen = 'fish'; }
        save(g); return;
      }
    }
    return;
  }
  if (g.screen === 'log') {
    if (inRect(p, SELL_BTN) && todayCoins(g) > 0) {
      const res = sellDay(g);
      g.message = 'Sold ' + res.sold + ' fish for ' + res.value + ' coins. Purse: ' + g.coins + '.';
      playEvent('coin'); save(g);
    } else if (inRect(p, DAY_BTN) && g.dayOver) {
      const s = endDay(g);
      g.message = 'Day ' + s.day + ' closed: ' + s.caught + ' fish, ' + s.kg.toFixed(1) + ' kg. ' + g.message;
      g.screen = 'fish'; playEvent('click'); save(g);
    }
    return;
  }
  press();
});
window.addEventListener('pointerup', release);
window.addEventListener('keydown', (ev) => {
  if (ev.repeat) return;
  const k = ev.key.toLowerCase();
  if (k === ' ' || k === 'enter') { ev.preventDefault(); press(); }
  else if (k === 'l') g.screen = 'log';
  else if (k === 's') g.screen = 'shop';
  else if (k === 'f') g.screen = 'fish';
  else if (k === 'm') { setMuted(!isMuted()); g.message = isMuted() ? 'Sound off.' : 'Sound on.'; }
  else if (k >= '1' && k <= '6') {
    const i = Number(k) - 1;
    if (g.unlockedWaters[i]) { g.water = i; g.screen = 'fish'; g.message = 'Welcome to ' + WATERS[i].name + '.'; }
    else g.message = WATERS[i].name + ' is locked — unlock it in the shop for ' + WATERS[i].unlock + ' coins.';
  }
});
window.addEventListener('keyup', (ev) => {
  if (ev.key === ' ' || ev.key === 'Enter') release();
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shotN) {
    ui.time += dt;
    if (ui.charge != null) {
      ui.charge += chargeDir * dt * 0.85;
      if (ui.charge >= 1) { ui.charge = 1; chargeDir = -1; }
      if (ui.charge <= 0) { ui.charge = 0; chargeDir = 1; }
    }
    const ev = tick(g, dt, { holding });
    if (ev === 'bite') playEvent('bite');
    else if (ev === 'landed') {
      playEvent('landed');
      ui.catchCard = true; catchCardUntil = ui.time + 2.4;
      save(g);
    } else if (ev === 'snapped') playEvent('snapped');
    else if (ev === 'missed' || ev === 'escaped') playEvent('missed');
    if (g.cast && g.cast.stage === 'fight' && holding && ui.time - reelClickAt > 0.14) {
      reelClickAt = ui.time; playEvent('reel');
    }
    if (ui.catchCard && ui.time > catchCardUntil) ui.catchCard = false;
  }
  drawGame(ctx, g, ui);
  if (shotN) document.title = 'shot ready';
  requestAnimationFrame(frame);
}
if (shotN) { drawGame(ctx, g, ui); document.title = 'shot ready'; }
requestAnimationFrame(frame);
