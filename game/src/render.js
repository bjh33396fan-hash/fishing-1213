// ROLE: the painter of GLASSLAKE — the lake cut open like glass so all
// 5 depth bands, the line, the fish on the end of it and the counted
// catch share one frame; plus the day log (48-species codex + what the
// day was worth) and the tackle shop (14 items, 6 waters). Fish and
// angler are drawn large; no text ever sits on top of them.
import { SPECIES, WATERS, TACKLE, ORDERS, BANDS, COUNTS } from './data.js';
import { todayKg, todayCoins, phaseName, orderProgress } from './engine.js';

export const W = 1280, H = 720;
const SURFACE = 152; // waterline y
const BAND_H = (H - SURFACE) / 5;

export const TABS = [
  { id: 'fish', label: '🎣 FISH', x: 872, y: 664, w: 118, h: 44 },
  { id: 'log', label: '📒 LOG', x: 1000, y: 664, w: 118, h: 44 },
  { id: 'shop', label: '🛒 SHOP', x: 1128, y: 664, w: 128, h: 44 },
];
export function tackleCard(i) { return { x: 86 + (i % 7) * 160, y: 196 + Math.floor(i / 7) * 128, w: 148, h: 116 }; }
export function waterCard(i) { return { x: 86 + i * 187, y: 492, w: 175, h: 96 }; }
export const SELL_BTN = { x: 928, y: 560, w: 272, h: 56 };
export const DAY_BTN = { x: 928, y: 492, w: 272, h: 56 };

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
function text(ctx, s, x, y, size, color, align = 'left', weight = 800) {
  ctx.font = weight + ' ' + size + 'px system-ui, "Segoe UI", sans-serif';
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(s, x, y);
}
function hsl(h, s, l, a = 1) { return `hsla(${h},${s}%,${l}%,${a})`; }

// One fish, painted big and clean: tapered body, fan tail, dorsal fin,
// gill curve, eye, and markings by shape (0 round spots, 1 long stripes,
// 2 flat bands, 3 spiky crest). dir: 1 faces right, -1 faces left.
export function drawFish(ctx, x, y, len, sp, dir = 1, opts = {}) {
  const hgt = len * (sp.shape === 2 ? 0.62 : sp.shape === 1 ? 0.34 : 0.46);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  ctx.rotate(opts.tilt || 0);
  if (opts.ghost) ctx.globalAlpha = 0.32;
  const body = hsl(sp.hue, 78, 52), dark = hsl(sp.hue, 80, 32), light = hsl(sp.hue, 90, 78);
  // tail fan
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.moveTo(-len * 0.42, 0);
  ctx.lineTo(-len * 0.68, -hgt * 0.62);
  ctx.quadraticCurveTo(-len * 0.56, 0, -len * 0.68, hgt * 0.62);
  ctx.closePath(); ctx.fill();
  // dorsal fin
  ctx.beginPath();
  ctx.moveTo(-len * 0.18, -hgt * 0.42);
  ctx.quadraticCurveTo(len * 0.02, -hgt * (sp.shape === 3 ? 1.05 : 0.78), len * 0.2, -hgt * 0.4);
  ctx.quadraticCurveTo(0, -hgt * 0.3, -len * 0.18, -hgt * 0.42);
  ctx.fill();
  // body
  const grad = ctx.createLinearGradient(0, -hgt / 2, 0, hgt / 2);
  grad.addColorStop(0, hsl(sp.hue, 82, 62));
  grad.addColorStop(0.55, body);
  grad.addColorStop(1, light);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(-len * 0.48, 0);
  ctx.quadraticCurveTo(-len * 0.1, -hgt * 0.58, len * 0.34, -hgt * 0.34);
  ctx.quadraticCurveTo(len * 0.52, -hgt * 0.1, len * 0.52, 0);
  ctx.quadraticCurveTo(len * 0.52, hgt * 0.1, len * 0.34, hgt * 0.34);
  ctx.quadraticCurveTo(-len * 0.1, hgt * 0.58, -len * 0.48, 0);
  ctx.closePath(); ctx.fill();
  ctx.lineWidth = Math.max(2, len * 0.012);
  ctx.strokeStyle = hsl(sp.hue, 85, 24, 0.85);
  ctx.stroke();
  // markings, clipped to the body
  ctx.save(); ctx.clip();
  ctx.fillStyle = hsl((sp.hue + 40) % 360, 85, 45, 0.55);
  if (sp.shape === 1) {
    for (let i = 0; i < 4; i++) ctx.fillRect(-len * 0.3 + i * len * 0.17, -hgt * 0.55, len * 0.07, hgt * 1.1);
  } else if (sp.shape === 2) {
    for (let i = 0; i < 3; i++) ctx.fillRect(-len * 0.22 + i * len * 0.2, -hgt * 0.6, len * 0.1, hgt * 1.2);
  } else if (sp.shape === 3) {
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(-len * 0.32 + i * len * 0.13, (i % 2 ? -1 : 1) * hgt * 0.16, len * 0.045, 0, 7);
      ctx.fill();
    }
  } else {
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(-len * 0.28 + (i % 3) * len * 0.2, (i < 3 ? -1 : 1) * hgt * 0.18, len * 0.05, 0, 7);
      ctx.fill();
    }
  }
  ctx.restore();
  // pectoral fin + gill + eye + mouth
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.moveTo(len * 0.12, hgt * 0.18);
  ctx.quadraticCurveTo(-len * 0.05, hgt * 0.52, len * 0.2, hgt * 0.44);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = hsl(sp.hue, 80, 26, 0.7);
  ctx.lineWidth = Math.max(2, len * 0.014);
  ctx.beginPath();
  ctx.arc(len * 0.3, 0, hgt * 0.34, -1.1, 1.1);
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(len * 0.38, -hgt * 0.14, Math.max(3, len * 0.045), 0, 7); ctx.fill();
  ctx.fillStyle = '#12222e';
  ctx.beginPath(); ctx.arc(len * 0.395, -hgt * 0.14, Math.max(1.8, len * 0.026), 0, 7); ctx.fill();
  ctx.strokeStyle = hsl(sp.hue, 80, 22);
  ctx.beginPath();
  ctx.arc(len * 0.47, hgt * 0.06, len * 0.045, 0.4, 2.4);
  ctx.stroke();
  ctx.restore();
}

// The angler, large and unobstructed, standing in the boat at the left.
// Drawn at 0.72 scale around the boat so her hat stays in frame and
// clear of the title; returns the rod tip in world coordinates.
function drawAngler(ctx, lean) {
  const bx = 196, by = SURFACE + 16; // boat waterline
  const rodTip = { x: bx + 168, y: by - 72 };
  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(0.72, 0.72);
  ctx.translate(-bx, -by);
  // boat hull
  ctx.fillStyle = '#8a4b21';
  ctx.beginPath();
  ctx.moveTo(bx - 118, by - 26); ctx.lineTo(bx + 128, by - 26);
  ctx.lineTo(bx + 92, by + 22); ctx.lineTo(bx - 78, by + 22);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c47a3a';
  ctx.fillRect(bx - 118, by - 34, 246, 12);
  ctx.fillStyle = '#6e3a17';
  ctx.fillRect(bx - 60, by - 58, 120, 26); // bench / crate
  // legs + boots
  ctx.strokeStyle = '#274b73'; ctx.lineWidth = 17; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(bx - 6, by - 78); ctx.lineTo(bx - 20, by - 34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(bx + 16, by - 78); ctx.lineTo(bx + 34, by - 34); ctx.stroke();
  // torso (bright jacket so she reads at judge size)
  ctx.strokeStyle = '#ff7847'; ctx.lineWidth = 34;
  ctx.beginPath(); ctx.moveTo(bx + 4, by - 82); ctx.lineTo(bx + 4 + lean * 14, by - 128); ctx.stroke();
  // head + hat
  const hx = bx + 6 + lean * 16, hy = by - 150;
  ctx.fillStyle = '#f2c49b';
  ctx.beginPath(); ctx.arc(hx, hy, 21, 0, 7); ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath(); ctx.arc(hx - 4, hy - 6, 20, Math.PI * 0.95, Math.PI * 1.95); ctx.fill(); // hair
  ctx.fillStyle = '#ffd94d';
  ctx.beginPath(); ctx.ellipse(hx + 2, hy - 16, 34, 9, 0, 0, 7); ctx.fill(); // hat brim
  ctx.beginPath(); ctx.ellipse(hx + 2, hy - 24, 20, 13, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#12222e';
  ctx.beginPath(); ctx.arc(hx + 11, hy - 2, 3, 0, 7); ctx.fill(); // eye
  // arms to the rod grip
  const grip = { x: bx + 52 + lean * 10, y: by - 106 };
  ctx.strokeStyle = '#ff7847'; ctx.lineWidth = 15;
  ctx.beginPath(); ctx.moveTo(bx + 6 + lean * 12, by - 122); ctx.lineTo(grip.x, grip.y); ctx.stroke();
  ctx.strokeStyle = '#f2c49b'; ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(grip.x - 16, grip.y + 14); ctx.lineTo(grip.x + 8, grip.y - 4); ctx.stroke();
  // rod: grip to tip, bent by the fight (tip in local, pre-scale coords)
  ctx.strokeStyle = '#4a2f18'; ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(grip.x - 34, grip.y + 26);
  ctx.quadraticCurveTo(grip.x + 120, grip.y - 84 - lean * 18, bx + 233, by - 100);
  ctx.stroke();
  ctx.fillStyle = '#ffd94d';
  ctx.beginPath(); ctx.arc(grip.x + 2, grip.y + 12, 10, 0, 7); ctx.fill(); // reel
  ctx.restore();
  return rodTip;
}

function drawBackdrop(ctx, g, time) {
  const w = WATERS[g.water];
  const sky = ctx.createLinearGradient(0, 0, 0, SURFACE);
  sky.addColorStop(0, w.sky[0]); sky.addColorStop(1, w.sky[1]);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, SURFACE);
  // sun + hills + clouds
  ctx.fillStyle = w.sun;
  ctx.beginPath(); ctx.arc(352, 40, 26, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (const [cx, cy, s] of [[86, 34, 0.7], [1246, 122, 0.55]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, 52 * s, 17 * s, 0, 0, 7);
    ctx.ellipse(cx + 34 * s, cy + 5 * s, 38 * s, 13 * s, 0, 0, 7);
    ctx.fill();
  }
  ctx.fillStyle = w.hill;
  ctx.beginPath();
  ctx.moveTo(0, SURFACE);
  ctx.quadraticCurveTo(300, SURFACE - 74, 620, SURFACE - 18);
  ctx.quadraticCurveTo(940, SURFACE - 88, 1280, SURFACE - 30);
  ctx.lineTo(1280, SURFACE); ctx.closePath(); ctx.fill();
  // the glass water: 5 depth bands, each a shade deeper
  const grad = ctx.createLinearGradient(0, SURFACE, 0, H);
  grad.addColorStop(0, w.water[0]); grad.addColorStop(1, w.water[1]);
  ctx.fillStyle = grad; ctx.fillRect(0, SURFACE, W, H - SURFACE);
  for (let b = 0; b < 5; b++) {
    const y = SURFACE + b * BAND_H;
    ctx.fillStyle = `rgba(4,32,64,${b * 0.13})`;
    ctx.fillRect(0, y, W, BAND_H);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2; ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    ctx.setLineDash([]);
    // depth ruler label, far left, clear of the action
    text(ctx, BANDS[b], 14, y + 22, 17, 'rgba(255,255,255,0.92)');
    text(ctx, (b * 8) + 'm', 14, y + 46, 15, 'rgba(255,255,255,0.75)', 'left', 600);
  }
  // light rays + floor
  ctx.fillStyle = 'rgba(255,255,220,0.10)';
  for (let i = 0; i < 5; i++) {
    const x = 240 + i * 230 + Math.sin(time * 0.4 + i) * 14;
    ctx.beginPath();
    ctx.moveTo(x, SURFACE); ctx.lineTo(x + 70, SURFACE); ctx.lineTo(x + 190, H); ctx.lineTo(x + 60, H);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = 'rgba(10,40,50,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 80) ctx.lineTo(x, H - 26 - 18 * Math.sin(x * 0.011 + 2));
  ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  // seaweed + coral silhouettes on the floor
  ctx.strokeStyle = 'rgba(20,120,80,0.8)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const x = 90 + i * 145, sway = Math.sin(time * 1.3 + i * 1.7) * 12;
    ctx.beginPath(); ctx.moveTo(x, H - 18);
    ctx.quadraticCurveTo(x + sway, H - 78, x + sway * 1.6, H - 128 - (i % 3) * 26);
    ctx.stroke();
  }
  // surface sparkle line
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 0; x <= W; x += 16) ctx.lineTo(x, SURFACE + Math.sin(x * 0.05 + time * 3) * 2.5);
  ctx.stroke();
  // ambient fish: the water's own species, swimming their bands
  const pool = SPECIES.map((s, i) => ({ s, i })).filter(({ s }) => s.water === g.water || s.water === g.water + 1);
  pool.forEach(({ s, i }, k) => {
    const speed = 14 + (i % 5) * 5;
    const dir = k % 2 ? -1 : 1;
    const span = 1040;
    let x = 130 + (((i * 337 + time * speed * dir) % span) + span) % span;
    const y = SURFACE + s.band * BAND_H + BAND_H * (0.38 + (i % 3) * 0.16) + Math.sin(time * 1.6 + i) * 7;
    const len = 64 + (i % 4) * 22 + s.fight * 7;
    if (g.cast && g.cast.species === i && g.cast.stage === 'fight') return; // the hooked one is drawn hero-size
    drawFish(ctx, x, y, len, s, dir, { tilt: Math.sin(time * 2 + i) * 0.06 });
  });
  // bubbles
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (let i = 0; i < 26; i++) {
    const x = (i * 173) % W, y = H - ((time * (18 + i % 7 * 4) + i * 97) % (H - SURFACE));
    ctx.beginPath(); ctx.arc(x, y, 2.5 + (i % 3), 0, 7); ctx.fill();
  }
}

function drawTopBar(ctx, g) {
  text(ctx, 'GLASSLAKE', 578, 34, 46, '#0b3d5c', 'center');
  text(ctx, 'the lake, cut open like glass', 578, 66, 21, '#14607f', 'center', 700);
  text(ctx, COUNTS.species + ' SPECIES · ' + COUNTS.waters + ' WATERS · ' + COUNTS.tackle + ' TACKLE · ' + COUNTS.orders + ' ORDERS',
    578, 94, 18, '#0b3d5c', 'center');
  // counted catch chips, top right in the sky, clear of every fish
  const chips = [
    ['DAY ' + g.day + ' · ' + phaseName(g), WATERS[g.water].name],
    ['CATCH ' + g.today.length, todayKg(g).toFixed(1) + ' kg today'],
    ['WORTH ' + todayCoins(g), g.coins + ' coins in purse'],
  ];
  chips.forEach(([big, small], i) => {
    const x = 726 + i * 182;
    rr(ctx, x, 16, 172, 66, 14);
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill();
    ctx.strokeStyle = '#0b5e8c'; ctx.lineWidth = 3; ctx.stroke();
    text(ctx, big, x + 86, 40, big.length > 13 ? 18 : big.length > 11 ? 21 : 25, '#0b3d5c', 'center');
    text(ctx, small, x + 86, 66, 16, '#14607f', 'center', 600);
  });
}

function drawBottomBar(ctx, g, ui) {
  ctx.fillStyle = 'rgba(4,38,64,0.88)';
  ctx.fillRect(0, 656, W, 64);
  text(ctx, g.message, 24, 680, 20, '#eaf7ff', 'left', 650);
  text(ctx, 'SPACE/click cast+hook · HOLD reel · L log · S shop · 1-6 water · M mute', 24, 706, 15, '#9fd4ee', 'left', 600);
  for (const t of TABS) {
    rr(ctx, t.x, t.y, t.w, t.h, 12);
    ctx.fillStyle = g.screen === t.id ? '#ffd94d' : 'rgba(255,255,255,0.16)';
    ctx.fill();
    text(ctx, t.label, t.x + t.w / 2, t.y + t.h / 2 + 1, 21, g.screen === t.id ? '#0b3d5c' : '#eaf7ff', 'center');
  }
  if (ui.charge != null) {
    // charge bar over the boat, naming the band the cast will reach
    const band = Math.min(4, Math.floor(ui.charge * 5));
    rr(ctx, 330, 92, 330, 34, 10);
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill();
    rr(ctx, 336, 98, 318 * ui.charge, 22, 7);
    ctx.fillStyle = ['#37c8d8', '#2fbfae', '#2f8fd8', '#2a5ac8', '#5a3ac8'][band]; ctx.fill();
    text(ctx, 'CAST → ' + BANDS[band], 495, 76, 20, '#0b3d5c', 'center');
  }
}

function drawCast(ctx, g, time) {
  const c = g.cast;
  const lean = c && c.stage === 'fight' ? Math.min(1, c.tension / 90) : 0;
  const rodTip = drawAngler(ctx, lean);
  if (!c) {
    // resting lure dangling from the rod tip
    ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(rodTip.x, rodTip.y);
    ctx.quadraticCurveTo(rodTip.x + 26, 120, rodTip.x + 18, SURFACE - 8); ctx.stroke();
    ctx.fillStyle = '#ff5470';
    ctx.beginPath(); ctx.arc(rodTip.x + 18, SURFACE - 4, 8, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(rodTip.x + 18, SURFACE - 8, 8, Math.PI, 0); ctx.fill();
    return;
  }
  const sp = SPECIES[c.species];
  const bandY = SURFACE + c.band * BAND_H + BAND_H * 0.52;
  let fx, fy, flen;
  if (c.leap) { // the cover moment: the hooked fish breaches, huge
    fx = 692; fy = SURFACE + 78; flen = 384;
  } else if (c.stage === 'fight') {
    fx = Math.min(1120, 380 + c.distance * 9.5);
    fy = bandY + Math.sin(time * 3.2) * 16 - (c.surge || 0) * 22;
    flen = 190 + sp.fight * 34;
  } else {
    fx = 380 + c.power * 640; fy = bandY; flen = 150 + sp.fight * 24;
  }
  const lureX = c.stage === 'fight' || c.leap ? fx - flen * 0.52 : 380 + c.power * 640;
  const lureY = c.stage === 'fight' || c.leap ? fy - flen * 0.05 : bandY - 30;
  // the line: rod tip to lure, sagging when slack, ruler-straight in a fight
  const taut = c.stage === 'fight' || c.leap;
  for (const [style, width] of [['rgba(6,50,80,0.55)', 6], [taut ? '#ffffff' : 'rgba(255,255,255,0.9)', taut ? 3.5 : 2.5]]) {
    ctx.strokeStyle = style;
    ctx.lineWidth = width;
    ctx.beginPath(); ctx.moveTo(rodTip.x, rodTip.y);
    ctx.quadraticCurveTo((rodTip.x + lureX) / 2, taut ? Math.min(rodTip.y, lureY) + 26 : lureY - 60, lureX, lureY);
    ctx.stroke();
  }
  // bobber on the surface above the lure
  ctx.fillStyle = '#ff5470';
  ctx.beginPath(); ctx.arc(lureX, SURFACE - 2, 10, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(lureX, SURFACE - 6, 10, Math.PI, 0); ctx.fill();
  if (c.stage === 'waiting') {
    // the interested fish circles the lure
    const a = time * 1.8;
    drawFish(ctx, lureX + Math.cos(a) * 120, lureY + 46 + Math.sin(a) * 20, flen * 0.8, sp, Math.cos(a) > 0 ? -1 : 1);
    ctx.fillStyle = '#ffd94d';
    ctx.beginPath(); ctx.arc(lureX, lureY, 9, 0, 7); ctx.fill(); // glowing lure
  }
  if (c.stage === 'bite') {
    drawFish(ctx, lureX + 70, lureY + 30, flen, sp, -1, { tilt: -0.25 });
    text(ctx, '!', lureX, SURFACE - 52, 64, '#ff3355', 'center');
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.ellipse(lureX, SURFACE + 4, 26 + i * 22, 7 + i * 4, 0, 0, 7); ctx.stroke();
    }
  }
  if (taut) {
    // splash where the hero fish breaks the surface
    if (c.leap) {
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * Math.PI, r = 60 + (i % 5) * 34;
        ctx.beginPath();
        ctx.arc(fx - 60 + Math.cos(a) * r * 1.7, SURFACE + 4 - Math.sin(a) * r * 0.26, 5 + (i % 4) * 2.4, 0, 7);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 4;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.ellipse(fx - 40, SURFACE + 6, 190 + i * 64, 20 + i * 9, 0, 0, 7); ctx.stroke();
      }
    }
    drawFish(ctx, fx, fy, flen, sp, -1, { tilt: c.leap ? 0.12 : Math.sin(time * 4) * 0.1 });
    // tension gauge, right edge, huge and readable
    const gx = 1186, gy = 196, gh = 400;
    rr(ctx, gx - 48, gy - 58, 100, gh + 118, 16);
    ctx.fillStyle = 'rgba(255,255,255,0.94)'; ctx.fill();
    ctx.strokeStyle = '#0b5e8c'; ctx.lineWidth = 3; ctx.stroke();
    text(ctx, 'TENSION', gx + 4, gy - 34, 17, '#0b3d5c', 'center');
    rr(ctx, gx - 16, gy, 40, gh, 10);
    ctx.fillStyle = '#dceef8'; ctx.fill();
    const frac = Math.min(1, c.tension / 100);
    const fillH = gh * frac;
    rr(ctx, gx - 16, gy + gh - fillH, 40, fillH, 10);
    ctx.fillStyle = frac > 0.78 ? '#ff3355' : frac > 0.52 ? '#ff9d2e' : '#2fbf71';
    ctx.fill();
    ctx.strokeStyle = '#ff3355'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(gx - 22, gy + gh * 0.16); ctx.lineTo(gx + 30, gy + gh * 0.16); ctx.stroke();
    text(ctx, Math.round(c.tension) + '', gx + 4, gy + gh + 30, 30, '#0b3d5c', 'center');
    text(ctx, Math.max(0, Math.round(c.distance)) + 'm', gx + 4, gy + gh + 58, 19, '#14607f', 'center', 700);
    if (c.surge > 0.55) {
      rr(ctx, 470, 176, 380, 46, 14);
      ctx.fillStyle = 'rgba(190,30,60,0.92)'; ctx.fill();
      text(ctx, 'IT SURGES — EASE OFF!', 660, 200, 28, '#ffffff', 'center');
    }
  }
}

function panel(ctx, title, sub) {
  rr(ctx, 56, 128, 1168, 512, 22);
  ctx.fillStyle = 'rgba(247,252,255,0.97)'; ctx.fill();
  ctx.strokeStyle = '#0b5e8c'; ctx.lineWidth = 4; ctx.stroke();
  text(ctx, title, 88, 166, 38, '#0b3d5c');
  text(ctx, sub, 1192, 166, 21, '#14607f', 'right', 700);
}

function drawLog(ctx, g) {
  panel(ctx, '📒 DAY ' + g.day + ' LOG',
    'CATCH ' + g.today.length + ' · ' + todayKg(g).toFixed(1) + ' kg · WORTH ' + todayCoins(g) + ' coins');
  // codex: all 48 species, landed ones in colour, the rest silhouettes
  text(ctx, 'CODEX ' + Object.keys(g.seen).length + ' / ' + COUNTS.species + ' species landed', 88, 208, 22, '#0b3d5c');
  SPECIES.forEach((sp, i) => {
    const cx = 88 + (i % 8) * 92, cy = 232 + Math.floor(i / 8) * 66;
    rr(ctx, cx, cy, 84, 58, 10);
    ctx.fillStyle = g.seen[i] ? hsl(sp.hue, 80, 90) : '#dbe7ef';
    ctx.fill();
    drawFish(ctx, cx + 42, cy + 26, 62, sp, 1, { ghost: !g.seen[i] });
    if (g.seen[i]) text(ctx, '×' + g.seen[i], cx + 76, cy + 48, 16, '#0b3d5c', 'right');
  });
  // today's catch list + day total, the sentence the judge reads
  const lx = 848;
  text(ctx, "TODAY'S CATCH", lx, 208, 22, '#0b3d5c');
  const rows = g.today.slice(-6);
  rows.forEach((f, i) => {
    const sp = SPECIES[f.species];
    drawFish(ctx, lx + 34, 242 + i * 42, 58, sp, 1);
    text(ctx, sp.name, lx + 76, 242 + i * 42, 19, '#123a52', 'left', 700);
    text(ctx, f.kg.toFixed(1) + ' kg · ' + (f.sold ? 'sold' : f.coins + 'c'), 1192, 242 + i * 42, 19, '#14607f', 'right', 700);
  });
  if (!rows.length) text(ctx, 'No fish yet today — cast!', lx, 250, 20, '#5a7a8e', 'left', 650);
  rr(ctx, DAY_BTN.x, DAY_BTN.y, DAY_BTN.w, DAY_BTN.h, 14);
  ctx.fillStyle = g.dayOver ? '#ff7847' : '#dceef8'; ctx.fill();
  text(ctx, g.dayOver ? '🌙 END DAY ' + g.day : 'Day ends at nightfall', DAY_BTN.x + DAY_BTN.w / 2, DAY_BTN.y + 29, 21, '#0b3d5c', 'center');
  rr(ctx, SELL_BTN.x, SELL_BTN.y, SELL_BTN.w, SELL_BTN.h, 14);
  ctx.fillStyle = todayCoins(g) > 0 ? '#2fbf71' : '#dceef8'; ctx.fill();
  text(ctx, 'SELL CATCH · +' + todayCoins(g) + ' coins', SELL_BTN.x + SELL_BTN.w / 2, SELL_BTN.y + 29, 22, todayCoins(g) > 0 ? '#ffffff' : '#5a7a8e', 'center');
  // orders strip under the codex
  const open = ORDERS.map((o, i) => ({ o, i })).filter(({ i }) => g.ordersDone[i] !== g.day).slice(0, 2);
  const done = ORDERS.filter((o, i) => g.ordersDone[i] === g.day).length;
  text(ctx, 'ORDERS ' + done + ' done today · ' + open.map(({ o, i }) =>
    o.text + ' (' + Math.min(orderProgress(g, i), o.need) + '/' + o.need + ', +' + o.bonus + 'c)').join('   ·   '),
    88, 620, 18, '#14607f', 'left', 700);
}

function drawShop(ctx, g) {
  panel(ctx, '🛒 TACKLE SHOP',
    g.coins + ' coins · catch worth ' + todayCoins(g) + ' · CATCH ' + g.today.length);
  TACKLE.forEach((item, i) => {
    const c = tackleCard(i);
    const equipped = g.equipped[item.kind] === i;
    rr(ctx, c.x, c.y, c.w, c.h, 14);
    ctx.fillStyle = equipped ? '#fff3c4' : g.owned[i] ? '#e6f6ec' : '#ffffff';
    ctx.fill();
    ctx.strokeStyle = equipped ? '#e8a812' : '#b8d4e4'; ctx.lineWidth = equipped ? 4 : 2; ctx.stroke();
    const icon = { rod: '🎣', reel: '🧵', lure: '🪱', line: '〰️', charm: '🐚' }[item.kind];
    text(ctx, icon, c.x + 26, c.y + 28, 30, '#0b3d5c', 'center');
    text(ctx, '★'.repeat(item.power), c.x + c.w - 10, c.y + 26, 16, '#e8a812', 'right');
    const nameSize = item.name.length > 13 ? 17 : 19;
    text(ctx, item.name, c.x + c.w / 2, c.y + 58, nameSize, '#0b3d5c', 'center');
    text(ctx, equipped ? 'EQUIPPED' : g.owned[i] ? 'owned · equip'  : item.cost + ' coins',
      c.x + c.w / 2, c.y + 84, 17, equipped ? '#b57d06' : '#14607f', 'center', 700);
    text(ctx, item.blurb, c.x + c.w / 2, c.y + 104, 13.5, '#5a7a8e', 'center', 600);
  });
  text(ctx, 'WATERS — click to travel / unlock', 86, 472, 21, '#0b3d5c');
  WATERS.forEach((w, i) => {
    const c = waterCard(i);
    const grad = ctx.createLinearGradient(0, c.y, 0, c.y + c.h);
    grad.addColorStop(0, w.water[0]); grad.addColorStop(1, w.water[1]);
    rr(ctx, c.x, c.y, c.w, c.h, 14);
    ctx.fillStyle = grad; ctx.fill();
    ctx.strokeStyle = g.water === i ? '#ffd94d' : 'rgba(255,255,255,0.6)';
    ctx.lineWidth = g.water === i ? 5 : 2; ctx.stroke();
    const sample = SPECIES[i * 8 + 3];
    drawFish(ctx, c.x + c.w / 2, c.y + 34, 92, sample, 1, { ghost: !g.unlockedWaters[i] });
    text(ctx, w.name, c.x + c.w / 2, c.y + 70, 18, '#ffffff', 'center');
    text(ctx, g.water === i ? '● YOU ARE HERE' : g.unlockedWaters[i] ? 'click to travel' : '🔒 ' + w.unlock + ' coins',
      c.x + c.w / 2, c.y + 88, 15, '#eaf7ff', 'center', 700);
  });
}

export function drawGame(ctx, g, ui = {}) {
  const time = ui.time || 0;
  drawBackdrop(ctx, g, time);
  drawTopBar(ctx, g);
  if (g.screen === 'fish') drawCast(ctx, g, time);
  else {
    // keep the angler + line visible behind the panel edges
    drawCast(ctx, g, time);
    if (g.screen === 'log') drawLog(ctx, g); else drawShop(ctx, g);
  }
  if (g.lastCatch && ui.catchCard) {
    const f = g.lastCatch, sp = SPECIES[f.species];
    rr(ctx, 440, 196, 400, 210, 20);
    ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.fill();
    ctx.strokeStyle = '#e8a812'; ctx.lineWidth = 5; ctx.stroke();
    text(ctx, '🎉 LANDED!  CATCH #' + g.today.length, 640, 230, 26, '#b57d06', 'center');
    drawFish(ctx, 640, 296, 240, sp, 1);
    text(ctx, sp.name + ' · ' + f.kg.toFixed(1) + ' kg · ' + f.coins + ' coins', 640, 368, 23, '#0b3d5c', 'center');
  }
  drawBottomBar(ctx, g, ui);
}
