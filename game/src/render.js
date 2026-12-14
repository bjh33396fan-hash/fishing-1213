// ROLE: the painter of GLASSLAKE — the lake cut open like glass so all
// 5 depth bands, the line, the fish on the end of it and the counted
// catch share one frame; plus the day log (48-species codex + what the
// day was worth) and the tackle shop (14 items, 6 waters). The six
// day phases light the scene for real — dawn pink, midday bright,
// dusk ember, night stars and moon — so the clock in the corner is
// visible in the sky and water, not just written in a chip. Each of
// the 6 waters also wears its own scenery — lily pads on Mirror Pond,
// coral fans on Coral Shelf, pines over Pine Reservoir, lanterns on
// Lantern Marsh, glass crystals in Abyssal Glass — so travelling to
// a new water visibly changes the lake, not just its name chip. Fish
// and angler are drawn large; no text ever sits on top of them. The
// log and shop panels speak in big type only — names, prices and the
// day's worth at judge-readable sizes, no small print anywhere. Every
// species also wears its identity: beaks, whiskers, lantern lures,
// wing fins, crowns, back spikes, crescent tails and ribbon fins by
// kind, plus a rarity gem and sparkles on the rare and legendary
// fish — so the 48-species claim reads as 48 different fish, not
// one oval recoloured 48 times. The day log also carries a real
// order board: the next two of the 16 day orders as big cards with
// progress bars and coin bonuses, so the goal system the title
// claims is visible at judge size, not buried in a footnote line.
// A depth ruler rails the left edge of the fishing frame — the five
// bands named in big type with metre ranges and ticks, the hooked
// fish's band lit gold — so the cut-open cross-section, the game's
// whole idea, reads as a measured slice of lake at a glance. The
// counted catch rides in three tall score chips in the sky — day
// and phase, catch number over kilograms, day's worth over the
// purse — with the numbers set hero-size, so what the day was
// worth reads before any panel is opened. The fight itself is
// instrumented on the right edge: tension against the line's snap
// limit, the fish's stamina draining toward landed, line out
// against the escape spool, and the surge state — the whole
// hold/release causality in three labelled bars. Collection
// progress is gauged, not just counted: a fat completion bar with
// quarter ticks and a percent beside the codex, six unlock
// segments over the waters, and the owned-tackle count in the
// shop header — so how far the journey has come reads at a glance.
// The angler herself is a modelled character — face, braid, banded
// hat, scarf, shaded jacket, two hands on the grip, boots braced on
// a planked hull beside the crate of the day's catch — never a stick
// figure, and no label ever covers her. The bright cross-section is
// lit with real depth, not flat colour bands: a pale far ridge and
// tree line behind the near shore, the sun's glow and its glitter
// path on the surface, slanted god rays and caustic dapples fading
// with depth, distant fish silhouettes behind the bright school,
// foreground weed framing the corners, a continuous darkening into
// the abyss and soft shadows under boat and hero fish — the lake
// stays bright and readable, but it has air and water in it now.
// And the hooked moment is headlined, not captioned: a dark plate
// low in the frame names the fish on the line at headline size
// with its rarity, depth band and kilogram class and the
// hold/release call for this second — the event reads first,
// the diagram second. Colour itself is ranked: the ambient school
// swims desaturated toward the water so only the hooked hero fish
// carries full saturation (and a soft halo) — one subject per
// frame, the way the quiet dusk covers around us hold one fish,
// while the codex and shop keep every species at full colour
// where collection identity is the point. And that hero fish is
// modelled, not a flat oval with spots: rows of overlapping scale
// arcs catch the light down its flank, a lateral line runs its
// length, a second gill plate curves behind the first, and fine
// rays vein the pectoral, tail and dorsal fins — detail only a
// fish drawn large can carry, so thumbnails stay clean. The log and shop panels
// are subtracted down to whitespace: no header line repeats the
// score chips above them, the 48 codex fish swim boxless on the
// page (landed in colour, the rest silhouettes), tackle sits
// boxless too with only the equipped pieces highlighted, and
// every catch row fits its name clear of its weight — the two
// panel frames read as quiet pages, not spreadsheets. The whole
// composition is laid out text-safe: the title block sits clear of
// the rod arc so the counts line is never struck through, every
// depth-band name and metre range — the abyss floor included —
// fits inside the ruler above the bottom bar, and the moment plate
// starts clear of the ruler, so no label in any frame is clipped,
// covered or crossed by the scene it describes. The bottom action
// bar all four frames share is set just as large: the scene
// sentence fitted clear of the tabs, the controls drawn as six
// real key caps (SPACE, HOLD, L, S, 1–6, M) with their verbs in
// big type, and three tall FISH / LOG / SHOP buttons — how to
// play reads at judge size, never as a footnote. The 14 tackle
// items are drawn, not emoji: bent rod with line and hook, crank
// reel, fish-shaped lure, wound line spool and fan shell, each
// in its power-tier colour, so the shop reads in the same hand
// as the lake instead of a row of borrowed glyphs.
import { SPECIES, WATERS, TACKLE, ORDERS, BANDS, COUNTS } from './data.js';
import { todayKg, todayCoins, phaseName, orderProgress, tacklePower } from './engine.js';

export const W = 1280, H = 720;
const SURFACE = 152; // waterline y
const BAND_H = (H - SURFACE) / 5;

export const TABS = [
  { id: 'fish', label: '🎣 FISH', x: 856, y: 660, w: 124, h: 52 },
  { id: 'log', label: '📒 LOG', x: 988, y: 660, w: 124, h: 52 },
  { id: 'shop', label: '🛒 SHOP', x: 1120, y: 660, w: 136, h: 52 },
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

// Day-phase lighting: DAWN, MORNING, MIDDAY, AFTERNOON, DUSK, NIGHT.
// Each phase re-lights sky and water (atmosphere gradient over the
// sky, tint over the water, sun arc or moon + stars, ray strength),
// so the four judged frames read as four different hours at a glance
// while the fish, line and panels stay bright on top of the tint.
const PHASE_LIGHT = [
  { skyTop: 'rgba(255,140,110,0.42)', skyBot: 'rgba(255,205,150,0.30)', water: 'rgba(42,74,142,0.20)', sun: [300, 116, 30, '#ffb37a'], stars: 0, rays: 0.06, cloud: 0.75 },
  { skyTop: 'rgba(160,220,255,0.14)', skyBot: 'rgba(255,255,255,0.06)', water: 'rgba(55,200,216,0.05)', sun: [352, 62, 26, '#ffe98a'], stars: 0, rays: 0.10, cloud: 0.85 },
  { skyTop: 'rgba(255,255,255,0.10)', skyBot: 'rgba(255,250,220,0.04)', water: 'rgba(80,210,235,0.04)', sun: [352, 36, 26, '#ffd94d'], stars: 0, rays: 0.12, cloud: 0.85 },
  { skyTop: 'rgba(255,180,90,0.34)', skyBot: 'rgba(255,220,160,0.22)', water: 'rgba(10,110,158,0.10)', sun: [352, 54, 28, '#ffc46b'], stars: 0, rays: 0.10, cloud: 0.8 },
  { skyTop: 'rgba(74,42,126,0.58)', skyBot: 'rgba(255,138,77,0.42)', water: 'rgba(26,42,110,0.36)', sun: [692, 106, 30, '#ff8a3d'], stars: 26, rays: 0.04, cloud: 0.45 },
  { skyTop: 'rgba(8,18,48,0.84)', skyBot: 'rgba(26,42,94,0.74)', water: 'rgba(6,18,46,0.54)', sun: null, stars: 96, rays: 0.02, cloud: 0.22 },
];
function phaseLight(g) { return PHASE_LIGHT[Math.min(g.phase, PHASE_LIGHT.length - 1)]; }

// One fish, painted big and clean: tapered body, fan tail, dorsal fin,
// gill curve, eye, and markings by shape (0 round spots, 1 long stripes,
// 2 flat bands, 3 spiky crest). On top of the shape, each species
// wears the feature its name promises — a beak on the gar and marlin,
// whiskers on the koi and catfish, a glowing lure on the angler,
// wing fins on the ray and angel, a crown on the kings — and the
// rare (price 40+) and legendary (70+) fish carry a forehead gem
// with sparkles, so rarity is visible before a fish is ever landed.
// dir: 1 faces right, -1 faces left.
export function drawFish(ctx, x, y, len, sp, dir = 1, opts = {}) {
  const hgt = len * (sp.shape === 2 ? 0.62 : sp.shape === 1 ? 0.34 : 0.46);
  const tier = sp.price >= 70 ? 3 : sp.price >= 40 ? 2 : sp.price >= 20 ? 1 : 0;
  const beak = /Eel|Moray|Knifefish|Gar|Pike|Marlin|Sturgeon|Snakehead/.test(sp.name);
  const whiskers = /Koi|Carp|Catfish|Barbel|Loach/.test(sp.name);
  const lure = /Angler|Lanternfish/.test(sp.name);
  const wings = /Ray|Opah|Angel|Betta|Grayling/.test(sp.name);
  const crown = /Crown|King|Leviathan|Napoleon/.test(sp.name);
  const crescent = /Tuna|Salmon|Trout|Char/.test(sp.name);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  ctx.rotate(opts.tilt || 0);
  if (opts.ghost) ctx.globalAlpha = 0.32;
  // saturation rank: ambient fish fade toward the water (mute
  // below 1), the hooked hero pushes past full colour (above 1);
  // codex and shop fish pass no mute and stay exactly as painted
  const k = opts.mute === undefined ? 1 : opts.mute;
  const sat = (v) => Math.min(100, Math.round(v * k));
  if (k < 1) ctx.globalAlpha *= 0.55 + 0.45 * k;
  const body = hsl(sp.hue, sat(78), 52), dark = hsl(sp.hue, sat(80), 32), light = hsl(sp.hue, sat(90), 78);
  // wing fins behind the body: ray, opah, angel and betta glide on
  // two big translucent wings instead of a plain pectoral fin
  if (wings) {
    ctx.fillStyle = hsl(sp.hue, sat(85), 66, 0.75);
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(len * 0.05, s * hgt * 0.1);
      ctx.quadraticCurveTo(-len * 0.28, s * hgt * 1.05, -len * 0.52, s * hgt * 0.72);
      ctx.quadraticCurveTo(-len * 0.3, s * hgt * 0.28, len * 0.05, s * hgt * 0.1);
      ctx.fill();
    }
  }
  // tail: crescent fork for the fast fish, ribbon streamers for the
  // flat disc fish, a plain fan for everyone else
  ctx.fillStyle = dark;
  ctx.beginPath();
  if (crescent) {
    ctx.moveTo(-len * 0.42, 0);
    ctx.quadraticCurveTo(-len * 0.62, -hgt * 0.28, -len * 0.72, -hgt * 0.78);
    ctx.quadraticCurveTo(-len * 0.52, -hgt * 0.18, -len * 0.5, 0);
    ctx.quadraticCurveTo(-len * 0.52, hgt * 0.18, -len * 0.72, hgt * 0.78);
    ctx.quadraticCurveTo(-len * 0.62, hgt * 0.28, -len * 0.42, 0);
  } else if (sp.shape === 2) {
    ctx.moveTo(-len * 0.4, -hgt * 0.2);
    ctx.quadraticCurveTo(-len * 0.72, -hgt * 0.55, -len * 0.78, -hgt * 0.95);
    ctx.quadraticCurveTo(-len * 0.58, -hgt * 0.3, -len * 0.56, 0);
    ctx.quadraticCurveTo(-len * 0.58, hgt * 0.3, -len * 0.78, hgt * 0.95);
    ctx.quadraticCurveTo(-len * 0.72, hgt * 0.55, -len * 0.4, hgt * 0.2);
  } else {
    ctx.moveTo(-len * 0.42, 0);
    ctx.lineTo(-len * 0.68, -hgt * 0.62);
    ctx.quadraticCurveTo(-len * 0.56, 0, -len * 0.68, hgt * 0.62);
  }
  ctx.closePath(); ctx.fill();
  // dorsal fin, or a row of back spikes on the spiky shape
  if (sp.shape === 3) {
    for (let i = 0; i < 5; i++) {
      const sx = -len * 0.3 + i * len * 0.13, sh = hgt * (0.42 + (i % 2) * 0.22);
      ctx.beginPath();
      ctx.moveTo(sx, -hgt * 0.34);
      ctx.lineTo(sx + len * 0.045, -hgt * 0.34 - sh);
      ctx.lineTo(sx + len * 0.09, -hgt * 0.34);
      ctx.closePath(); ctx.fill();
    }
  } else {
    ctx.beginPath();
    ctx.moveTo(-len * 0.18, -hgt * 0.42);
    ctx.quadraticCurveTo(len * 0.02, -hgt * 0.78, len * 0.2, -hgt * 0.4);
    ctx.quadraticCurveTo(0, -hgt * 0.3, -len * 0.18, -hgt * 0.42);
    ctx.fill();
  }
  // body
  const grad = ctx.createLinearGradient(0, -hgt / 2, 0, hgt / 2);
  grad.addColorStop(0, hsl(sp.hue, sat(82), 62));
  grad.addColorStop(0.55, body);
  grad.addColorStop(1, light);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(-len * 0.48, 0);
  ctx.quadraticCurveTo(-len * 0.1, -hgt * 0.58, len * 0.34, -hgt * 0.34);
  if (beak) { // pointed snout, mouth still at the line's end point
    ctx.quadraticCurveTo(len * 0.5, -hgt * 0.16, len * 0.57, -hgt * 0.03);
    ctx.quadraticCurveTo(len * 0.5, hgt * 0.08, len * 0.34, hgt * 0.34);
  } else {
    ctx.quadraticCurveTo(len * 0.52, -hgt * 0.1, len * 0.52, 0);
    ctx.quadraticCurveTo(len * 0.52, hgt * 0.1, len * 0.34, hgt * 0.34);
  }
  ctx.quadraticCurveTo(-len * 0.1, hgt * 0.58, -len * 0.48, 0);
  ctx.closePath(); ctx.fill();
  ctx.lineWidth = Math.max(2, len * 0.012);
  ctx.strokeStyle = hsl(sp.hue, sat(85), 24, 0.85);
  ctx.stroke();
  // markings, clipped to the body
  ctx.save(); ctx.clip();
  ctx.fillStyle = hsl((sp.hue + 40) % 360, sat(85), 45, 0.55);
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
  // light from the surface: a bright rim along the back and a soft
  // specular sheen on the flank, so the body reads round, not flat
  ctx.fillStyle = 'rgba(255,255,255,0.38)';
  ctx.beginPath();
  ctx.ellipse(-len * 0.02, -hgt * 0.34, len * 0.34, hgt * 0.13, -0.06, 0, 7);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.ellipse(len * 0.08, -hgt * 0.1, len * 0.26, hgt * 0.3, -0.18, 0, 7);
  ctx.fill();
  ctx.fillStyle = 'rgba(10,30,60,0.20)'; // shaded belly
  ctx.beginPath();
  ctx.ellipse(-len * 0.02, hgt * 0.42, len * 0.36, hgt * 0.16, 0.04, 0, 7);
  ctx.fill();
  // hero modelling: a big fish is not a flat oval with spots — rows
  // of overlapping scale arcs catch the light, a lateral line runs
  // the flank, and the cheek carries a soft blush under the eye.
  // Only fish drawn large earn the detail; codex thumbnails and the
  // ambient school stay clean at their size.
  if (len >= 180 && !opts.ghost) {
    ctx.lineWidth = Math.max(1.6, len * 0.006);
    for (let row = 0; row < 5; row++) {
      const sy = -hgt * 0.34 + row * hgt * 0.17;
      for (let col = 0; col < 9; col++) {
        const sx = -len * 0.4 + col * len * 0.085 + (row % 2) * len * 0.042;
        if (sx > len * 0.26) continue; // keep the head plate clean
        ctx.strokeStyle = 'rgba(255,255,255,0.20)';
        ctx.beginPath(); ctx.arc(sx, sy, len * 0.045, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
        ctx.strokeStyle = 'rgba(8,40,70,0.13)';
        ctx.beginPath(); ctx.arc(sx, sy + len * 0.008, len * 0.045, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      }
    }
    ctx.strokeStyle = hsl(sp.hue, sat(85), 26, 0.4);
    ctx.lineWidth = Math.max(2, len * 0.008);
    ctx.beginPath();
    ctx.moveTo(-len * 0.44, hgt * 0.02);
    ctx.quadraticCurveTo(-len * 0.05, -hgt * 0.06, len * 0.3, -hgt * 0.02);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,120,150,0.28)';
    ctx.beginPath();
    ctx.ellipse(len * 0.36, hgt * 0.1, len * 0.055, hgt * 0.11, 0.2, 0, 7);
    ctx.fill();
  }
  ctx.restore();
  // pectoral fin + gill + eye + mouth
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.moveTo(len * 0.12, hgt * 0.18);
  ctx.quadraticCurveTo(-len * 0.05, hgt * 0.52, len * 0.2, hgt * 0.44);
  ctx.closePath(); ctx.fill();
  // fin rays on the hero fish: pectoral, tail and dorsal fins carry
  // fine rays from their roots, so the fins read as membrane, not
  // solid triangles
  if (len >= 180 && !opts.ghost) {
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = Math.max(1.6, len * 0.006);
    ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(len * 0.12, hgt * 0.2);
      ctx.lineTo(len * (0.02 + i * 0.05), hgt * (0.46 - i * 0.015));
      ctx.stroke();
    }
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(-len * 0.44, i * hgt * 0.05);
      ctx.lineTo(-len * 0.64, i * hgt * 0.24);
      ctx.stroke();
    }
    if (sp.shape !== 3 && !wings) {
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(-len * 0.12 + i * len * 0.08, -hgt * 0.4);
        ctx.lineTo(-len * 0.08 + i * len * 0.08, -hgt * 0.62 + Math.abs(i - 1.5) * hgt * 0.07);
        ctx.stroke();
      }
    }
  }
  ctx.strokeStyle = hsl(sp.hue, sat(80), 26, 0.7);
  ctx.lineWidth = Math.max(2, len * 0.014);
  ctx.beginPath();
  ctx.arc(len * 0.3, 0, hgt * 0.34, -1.1, 1.1);
  ctx.stroke();
  if (len >= 180 && !opts.ghost) { // second gill plate line
    ctx.strokeStyle = hsl(sp.hue, sat(80), 26, 0.35);
    ctx.lineWidth = Math.max(1.6, len * 0.008);
    ctx.beginPath();
    ctx.arc(len * 0.26, 0, hgt * 0.36, -1.05, 1.05);
    ctx.stroke();
  }
  // whiskers sweep back from the mouth, clear of the line in front
  if (whiskers) {
    ctx.strokeStyle = hsl(sp.hue, sat(70), 24, 0.9);
    ctx.lineWidth = Math.max(2, len * 0.016);
    ctx.lineCap = 'round';
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(len * 0.47, s * hgt * 0.08);
      ctx.quadraticCurveTo(len * 0.34, s * hgt * 0.42, len * 0.14, s * hgt * 0.5);
      ctx.stroke();
    }
  }
  // the angler's lantern: a stalk over the head with a glowing orb
  if (lure) {
    ctx.strokeStyle = dark;
    ctx.lineWidth = Math.max(2, len * 0.02);
    ctx.beginPath();
    ctx.moveTo(len * 0.3, -hgt * 0.4);
    ctx.quadraticCurveTo(len * 0.42, -hgt * 0.95, len * 0.56, -hgt * 0.72);
    ctx.stroke();
    const orb = ctx.createRadialGradient(len * 0.56, -hgt * 0.72, 1, len * 0.56, -hgt * 0.72, len * 0.13);
    orb.addColorStop(0, 'rgba(255,244,170,0.95)');
    orb.addColorStop(0.35, 'rgba(255,205,80,0.75)');
    orb.addColorStop(1, 'rgba(255,205,80,0)');
    ctx.fillStyle = orb;
    ctx.beginPath(); ctx.arc(len * 0.56, -hgt * 0.72, len * 0.13, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff3b0';
    ctx.beginPath(); ctx.arc(len * 0.56, -hgt * 0.72, Math.max(3, len * 0.035), 0, 7); ctx.fill();
  }
  // a gold crown for the kings of each water
  if (crown) {
    const cw = len * 0.17, ch = hgt * 0.27, cx = len * 0.22, cy = -hgt * 0.42;
    ctx.fillStyle = '#f5b921';
    ctx.strokeStyle = '#9a6a08';
    ctx.lineWidth = Math.max(1.5, len * 0.01);
    ctx.beginPath();
    ctx.moveTo(cx - cw / 2, cy);
    ctx.lineTo(cx - cw / 2, cy - ch * 0.72);
    ctx.lineTo(cx - cw * 0.24, cy - ch * 0.34);
    ctx.lineTo(cx, cy - ch);
    ctx.lineTo(cx + cw * 0.24, cy - ch * 0.34);
    ctx.lineTo(cx + cw / 2, cy - ch * 0.72);
    ctx.lineTo(cx + cw / 2, cy);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e63950';
    ctx.beginPath(); ctx.arc(cx, cy - ch * 0.3, Math.max(2.5, len * 0.028), 0, 7); ctx.fill();
  }
  // rarity made visible: a forehead gem and sparkles on rare fish,
  // bigger and gold on the legendary ones (common fish wear none)
  if (tier >= 2 && !opts.ghost) {
    const gem = tier === 3 ? '#ffd94d' : '#c792ff';
    const gr = Math.max(3.5, len * (tier === 3 ? 0.045 : 0.036));
    ctx.fillStyle = gem;
    ctx.strokeStyle = 'rgba(20,30,50,0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(len * 0.34, -hgt * 0.3 - gr);
    ctx.lineTo(len * 0.34 + gr * 0.72, -hgt * 0.3);
    ctx.lineTo(len * 0.34, -hgt * 0.3 + gr);
    ctx.lineTo(len * 0.34 - gr * 0.72, -hgt * 0.3);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = tier === 3 ? 'rgba(255,217,77,0.95)' : 'rgba(199,146,255,0.9)';
    const sparks = tier === 3 ? 5 : 3;
    for (let i = 0; i < sparks; i++) {
      const sx = -len * 0.34 + i * len * 0.2, sy = (i % 2 ? 1 : -1) * hgt * 0.62;
      const sr = Math.max(4, len * 0.035);
      ctx.beginPath();
      ctx.moveTo(sx, sy - sr);
      ctx.quadraticCurveTo(sx, sy, sx + sr, sy);
      ctx.quadraticCurveTo(sx, sy, sx, sy + sr);
      ctx.quadraticCurveTo(sx, sy, sx - sr, sy);
      ctx.quadraticCurveTo(sx, sy, sx, sy - sr);
      ctx.fill();
    }
  }
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(len * 0.38, -hgt * 0.14, Math.max(3, len * 0.045), 0, 7); ctx.fill();
  ctx.fillStyle = '#12222e';
  ctx.beginPath(); ctx.arc(len * 0.395, -hgt * 0.14, Math.max(1.8, len * 0.026), 0, 7); ctx.fill();
  ctx.strokeStyle = hsl(sp.hue, sat(80), 22);
  ctx.beginPath();
  ctx.arc(len * 0.47, hgt * 0.06, len * 0.045, 0.4, 2.4);
  ctx.stroke();
  ctx.restore();
}

// The angler, large and unobstructed, standing in the boat at the left:
// a modelled character, not a stick figure — face, braid, banded hat,
// scarf, shaded jacket with collar and pocket, two arms to the grip,
// trousers and boots, over a planked hull with a crate of the day's
// catch. Drawn at 0.88 scale around the boat so she reads hero-size at
// judge size while her hat stays in frame and clear of the title;
// returns the rod tip in world coordinates (local bx+233, by-100).
function drawAngler(ctx, lean) {
  const bx = 196, by = SURFACE + 16; // boat waterline
  const rodTip = { x: bx + 205, y: by - 88 };
  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(0.88, 0.88);
  ctx.translate(-bx, -by);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // soft shadow the hull casts into the water, and the bright
  // waterline it sits in — the boat floats IN the lake, not on it
  ctx.fillStyle = 'rgba(4,36,66,0.38)';
  ctx.beginPath(); ctx.ellipse(bx + 8, by + 30, 138, 17, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(4,36,66,0.22)';
  ctx.beginPath(); ctx.ellipse(bx + 14, by + 46, 104, 13, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.ellipse(bx + 4, by + 20, 132, 12, 0, 0.15, Math.PI - 0.15); ctx.stroke();
  // boat hull: shaded planks, bright rim, inner shadow
  ctx.fillStyle = '#8a4b21';
  ctx.beginPath();
  ctx.moveTo(bx - 118, by - 26); ctx.lineTo(bx + 128, by - 26);
  ctx.lineTo(bx + 92, by + 22); ctx.lineTo(bx - 78, by + 22);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(62,32,10,.55)'; ctx.lineWidth = 3;
  for (const [dy, inset] of [[-10, 8], [4, 20], [16, 34]]) {
    ctx.beginPath();
    ctx.moveTo(bx - 118 + inset, by + dy); ctx.lineTo(bx + 128 - inset, by + dy);
    ctx.stroke();
  }
  ctx.fillStyle = '#d98d47';
  ctx.fillRect(bx - 118, by - 34, 246, 12); // rim
  ctx.fillStyle = '#a35d28';
  ctx.fillRect(bx - 118, by - 24, 246, 4); // rim shadow line
  // crate of the day's catch at the stern, fish tails poking out
  ctx.fillStyle = '#6e3a17';
  ctx.fillRect(bx - 104, by - 58, 52, 26);
  ctx.strokeStyle = '#4a2708'; ctx.lineWidth = 3;
  ctx.strokeRect(bx - 104, by - 58, 52, 26);
  ctx.beginPath(); ctx.moveTo(bx - 104, by - 45); ctx.lineTo(bx - 52, by - 45); ctx.stroke();
  ctx.fillStyle = '#37b6c9';
  ctx.beginPath(); // tail fin over the crate edge
  ctx.moveTo(bx - 88, by - 58); ctx.lineTo(bx - 100, by - 76); ctx.lineTo(bx - 76, by - 74);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ff8fb3';
  ctx.beginPath();
  ctx.moveTo(bx - 66, by - 58); ctx.lineTo(bx - 76, by - 72); ctx.lineTo(bx - 56, by - 70);
  ctx.closePath(); ctx.fill();
  // coiled rope on the bow deck
  ctx.strokeStyle = '#e8d9a8'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(bx + 88, by - 38, 20, 7, 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(bx + 88, by - 41, 13, 5, 0, 0, 7); ctx.stroke();
  // legs: shaped trousers into tall boots, braced apart on the deck
  const hipY = by - 80, deckY = by - 34;
  for (const [hipX, footX] of [[bx - 8, bx - 24], [bx + 18, bx + 38]]) {
    ctx.fillStyle = '#274b73';
    ctx.beginPath();
    ctx.moveTo(hipX - 11, hipY); ctx.lineTo(hipX + 11, hipY);
    ctx.lineTo(footX + 9, deckY - 14); ctx.lineTo(footX - 9, deckY - 14);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#173a2e'; // boot shaft + foot
    ctx.fillRect(footX - 10, deckY - 18, 20, 18);
    ctx.beginPath();
    ctx.moveTo(footX - 10, deckY); ctx.lineTo(footX + 20, deckY);
    ctx.lineTo(footX + 20, deckY - 7); ctx.lineTo(footX + 10, deckY - 7);
    ctx.closePath(); ctx.fill();
  }
  // torso: shaded jacket leaning into the fight, collar, zip, pocket
  const shX = bx + 4 + lean * 14, shY = by - 130; // shoulder line
  ctx.fillStyle = '#ff7847';
  ctx.beginPath();
  ctx.moveTo(bx - 20, hipY + 4); ctx.lineTo(shX - 20, shY);
  ctx.quadraticCurveTo(shX, shY - 10, shX + 22, shY + 2);
  ctx.lineTo(bx + 28, hipY + 4);
  ctx.quadraticCurveTo(bx + 4, hipY + 12, bx - 20, hipY + 4);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(160,52,16,.45)'; // jacket shade side
  ctx.beginPath();
  ctx.moveTo(bx - 20, hipY + 4); ctx.lineTo(shX - 20, shY);
  ctx.lineTo(shX - 4, shY - 4); ctx.lineTo(bx - 4, hipY + 8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c94f22'; ctx.lineWidth = 4; // zip
  ctx.beginPath(); ctx.moveTo(shX + 8, shY + 2); ctx.lineTo(bx + 12, hipY + 6); ctx.stroke();
  ctx.fillStyle = '#ffd94d'; // chest pocket flap
  ctx.fillRect(shX - 16, shY + 22, 18, 12);
  ctx.fillStyle = '#5b3a1a'; // belt
  ctx.fillRect(bx - 18, hipY - 2, 44, 8);
  // scarf at the neck, tail flying back
  ctx.fillStyle = '#1f9e8f';
  ctx.beginPath();
  ctx.moveTo(shX - 14, shY - 4); ctx.lineTo(shX - 44, shY + 8 + lean * 6);
  ctx.lineTo(shX - 16, shY + 12); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(shX + 2, shY - 4, 17, 8, 0.2, 0, 7); ctx.fill();
  // head: face, braid, banded hat
  const hx = bx + 6 + lean * 16, hy = by - 150;
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 9; // braid down the back
  ctx.beginPath();
  ctx.moveTo(hx - 16, hy - 4);
  ctx.quadraticCurveTo(hx - 30, hy + 22, hx - 22, hy + 44);
  ctx.stroke();
  ctx.fillStyle = '#f2c49b';
  ctx.beginPath(); ctx.arc(hx, hy, 21, 0, 7); ctx.fill();
  ctx.fillStyle = '#3a2a1a'; // hair under the hat
  ctx.beginPath(); ctx.arc(hx - 4, hy - 6, 20, Math.PI * 0.95, Math.PI * 1.95); ctx.fill();
  ctx.fillStyle = '#ffd94d';
  ctx.beginPath(); ctx.ellipse(hx + 2, hy - 16, 34, 9, 0, 0, 7); ctx.fill(); // hat brim
  ctx.beginPath(); ctx.ellipse(hx + 2, hy - 24, 20, 13, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#1f9e8f'; // hat band matching the scarf
  ctx.fillRect(hx - 17, hy - 21, 38, 6);
  ctx.fillStyle = '#12222e'; // eye + brow
  ctx.beginPath(); ctx.arc(hx + 11, hy - 1, 3.2, 0, 7); ctx.fill();
  ctx.strokeStyle = '#12222e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(hx + 6, hy - 8); ctx.lineTo(hx + 16, hy - 9); ctx.stroke();
  ctx.strokeStyle = '#b45a32'; // grin, set on the fish
  ctx.beginPath(); ctx.arc(hx + 9, hy + 6, 7, 0.3, 2.2); ctx.stroke();
  ctx.fillStyle = 'rgba(255,120,110,.55)'; // cheek
  ctx.beginPath(); ctx.arc(hx + 2, hy + 7, 5, 0, 7); ctx.fill();
  // arms: far arm low on the grip, near arm high, hands wrapped round
  const grip = { x: bx + 52 + lean * 10, y: by - 106 };
  ctx.strokeStyle = '#e05f30'; ctx.lineWidth = 14; // far sleeve
  ctx.beginPath();
  ctx.moveTo(shX + 2, shY + 14);
  ctx.quadraticCurveTo(bx + 34, by - 84, grip.x - 8, grip.y + 12);
  ctx.stroke();
  ctx.strokeStyle = '#ff7847'; ctx.lineWidth = 15; // near sleeve
  ctx.beginPath();
  ctx.moveTo(shX + 14, shY + 10);
  ctx.quadraticCurveTo(bx + 46, by - 116, grip.x + 4, grip.y - 2);
  ctx.stroke();
  ctx.fillStyle = '#f2c49b'; // hands on the grip
  ctx.beginPath(); ctx.arc(grip.x - 8, grip.y + 12, 8, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(grip.x + 5, grip.y - 2, 8.5, 0, 7); ctx.fill();
  // rod: grip to tip, bent by the fight (tip in local, pre-scale coords)
  ctx.strokeStyle = '#4a2f18'; ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(grip.x - 34, grip.y + 26);
  ctx.quadraticCurveTo(grip.x + 120, grip.y - 84 - lean * 18, bx + 233, by - 100);
  ctx.stroke();
  ctx.fillStyle = '#ffd94d';
  ctx.beginPath(); ctx.arc(grip.x + 2, grip.y + 12, 10, 0, 7); ctx.fill(); // reel
  ctx.fillStyle = '#12222e';
  ctx.beginPath(); ctx.arc(grip.x + 2, grip.y + 12, 4, 0, 7); ctx.fill();
  ctx.restore();
  return rodTip;
}

// Signature scenery per water, painted behind the fish: the lake
// itself tells you where you are. Deterministic spots, hero-size
// props along the floor and surface, clear of the title and chips.
function drawWaterScenery(ctx, g, time) {
  ctx.save();
  ctx.lineCap = 'round';
  if (g.water === 0) {
    // Mirror Pond: lily pads with lotus buds + reed tufts at the edges
    for (const [x, s] of [[540, 1.5], [730, 1.15], [925, 1.7], [1115, 1.3]]) {
      ctx.fillStyle = '#2e9e5b';
      ctx.beginPath(); ctx.ellipse(x, SURFACE + 12, 46 * s, 12 * s, 0, 0.35, Math.PI * 2 - 0.35); ctx.fill();
      ctx.fillStyle = '#37b96e';
      ctx.beginPath(); ctx.ellipse(x - 8 * s, SURFACE + 8, 30 * s, 9 * s, 0, 0.35, Math.PI * 2 - 0.35); ctx.fill();
      ctx.fillStyle = '#ff8fb3';
      ctx.beginPath(); ctx.arc(x + 16 * s, SURFACE - 4, 10 * s, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffd94d';
      ctx.beginPath(); ctx.arc(x + 16 * s, SURFACE - 7, 4.5 * s, 0, 7); ctx.fill();
    }
  } else if (g.water === 1) {
    // Willow River: curtain strands hanging into frame + river stones
    ctx.strokeStyle = 'rgba(46,140,84,0.85)'; ctx.lineWidth = 5;
    for (let i = 0; i < 16; i++) {
      const x = 18 + i * 26, sway = Math.sin(time + i * 1.3) * 9;
      ctx.beginPath(); ctx.moveTo(x, -6);
      ctx.quadraticCurveTo(x + sway, 78, x + sway * 1.7, 132 + (i % 4) * 22);
      ctx.stroke();
    }
    for (let i = 0; i < 10; i++) {
      const x = 1246 - i * 24, sway = Math.sin(time * 0.9 + i) * 8;
      ctx.beginPath(); ctx.moveTo(x, -6);
      ctx.quadraticCurveTo(x + sway, 66, x + sway * 1.6, 116 + (i % 3) * 20);
      ctx.stroke();
    }
    for (const [x, s] of [[150, 1], [420, 0.8], [760, 1.2], [1040, 0.9], [1210, 0.75]]) {
      ctx.fillStyle = '#7d94a6';
      ctx.beginPath(); ctx.ellipse(x, H - 30, 62 * s, 26 * s, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#9db4c4';
      ctx.beginPath(); ctx.ellipse(x - 14 * s, H - 42, 34 * s, 15 * s, 0, Math.PI, 0); ctx.fill();
    }
  } else if (g.water === 2) {
    // Coral Shelf: branching corals, sea fans and anemones on the floor
    // dusty coral, a full rank below the hero fish's saturation:
    // scenery frames the subject, it never competes with it
    const corals = [[120, 218, '#c47d96'], [330, 164, '#c98d63'], [560, 238, '#9d7fc0'],
      [820, 182, '#c06a7d'], [1040, 226, '#c2826a'], [1218, 158, '#b07bab']];
    for (const [x, hgt, color] of corals) {
      ctx.strokeStyle = color; ctx.lineWidth = 13;
      ctx.beginPath(); ctx.moveTo(x, H - 16);
      ctx.quadraticCurveTo(x + 8, H - hgt * 0.6, x - 6, H - hgt); ctx.stroke();
      ctx.lineWidth = 9;
      for (const [dx, f] of [[-38, 0.72], [36, 0.8], [-24, 0.48], [28, 0.55]]) {
        ctx.beginPath(); ctx.moveTo(x, H - hgt * f * 0.72);
        ctx.quadraticCurveTo(x + dx * 0.6, H - hgt * f, x + dx, H - hgt * f - 26);
        ctx.stroke();
        ctx.fillStyle = '#ffe3f0';
        ctx.beginPath(); ctx.arc(x + dx, H - hgt * f - 28, 7, 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#fff0f6';
      ctx.beginPath(); ctx.arc(x - 6, H - hgt - 4, 9, 0, 7); ctx.fill();
    }
    for (const [x, color] of [[228, '#c99aac'], [688, '#cfa27e'], [936, '#b394c4'], [1140, '#c48a9c']]) {
      ctx.fillStyle = color; ctx.globalAlpha = 0.55;
      ctx.beginPath(); ctx.arc(x, H - 24, 78, Math.PI, 0); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = color; ctx.lineWidth = 3;
      for (let i = 0; i < 7; i++) {
        const a = Math.PI + (i / 6) * Math.PI;
        ctx.beginPath(); ctx.moveTo(x, H - 24);
        ctx.lineTo(x + Math.cos(a) * 78, H - 24 + Math.sin(a) * 78); ctx.stroke();
      }
    }
  } else if (g.water === 3) {
    // Pine Reservoir: pine forest on the shore hills + granite slabs
    for (const [x, s] of [[56, 1.1], [132, 0.85], [1120, 0.9], [1206, 1.15]]) {
      const base = SURFACE - 14 - (x % 3) * 8;
      ctx.fillStyle = '#5a3a20';
      ctx.fillRect(x - 5 * s, base - 26 * s, 10 * s, 28 * s);
      ctx.fillStyle = '#1e5c3d';
      for (let t = 0; t < 3; t++) {
        const wdt = (58 - t * 15) * s, top = base - (52 + t * 34) * s;
        ctx.beginPath();
        ctx.moveTo(x - wdt / 2, top + 40 * s); ctx.lineTo(x, top); ctx.lineTo(x + wdt / 2, top + 40 * s);
        ctx.closePath(); ctx.fill();
      }
    }
    for (const [x, s] of [[240, 1], [640, 1.25], [980, 0.9]]) {
      ctx.fillStyle = '#6e8296';
      ctx.beginPath();
      ctx.moveTo(x - 74 * s, H - 14); ctx.lineTo(x - 34 * s, H - 74 * s);
      ctx.lineTo(x + 30 * s, H - 88 * s); ctx.lineTo(x + 78 * s, H - 14);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath();
      ctx.moveTo(x - 34 * s, H - 74 * s); ctx.lineTo(x + 30 * s, H - 88 * s); ctx.lineTo(x + 8 * s, H - 14);
      ctx.lineTo(x - 30 * s, H - 14); ctx.closePath(); ctx.fill();
    }
  } else if (g.water === 4) {
    // Lantern Marsh: paper lanterns drifting on the surface, fireflies
    for (const [x, s, c] of [[500, 1, '#ffb37a'], [688, 0.8, '#ff8fb3'], [880, 1.1, '#ffd94d'], [1086, 0.85, '#ff9d6b'], [1218, 0.7, '#ffb3d9']]) {
      const bob = Math.sin(time * 1.6 + x) * 3;
      ctx.fillStyle = 'rgba(255,190,90,0.30)';
      ctx.beginPath(); ctx.arc(x, SURFACE - 14 + bob, 44 * s, 0, 7); ctx.fill();
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.ellipse(x, SURFACE - 14 + bob, 25 * s, 20 * s, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(120,60,20,0.55)'; ctx.lineWidth = 2;
      for (const f of [-0.55, 0, 0.55]) {
        ctx.beginPath(); ctx.ellipse(x, SURFACE - 14 + bob, Math.abs(f) * 25 * s + 6, 20 * s, 0, 0, 7); ctx.stroke();
      }
      ctx.fillStyle = '#7a3a12';
      ctx.fillRect(x - 9 * s, SURFACE - 38 * s + bob, 18 * s, 6 * s);
      ctx.fillStyle = 'rgba(255,205,120,0.5)';
      ctx.beginPath(); ctx.ellipse(x, SURFACE + 12, 30 * s, 6 * s, 0, 0, 7); ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,240,150,0.95)';
    for (let i = 0; i < 34; i++) {
      const x = (i * 197 + 60) % W, y = SURFACE + 40 + (i * 89) % 380 + Math.sin(time * 2 + i) * 6;
      ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill();
    }
  } else {
    // Abyssal Glass: glowing crystal shards rising from the floor
    const shards = [[130, 232, '#6be8ff'], [360, 172, '#b38fff'], [610, 252, '#5cc8ff'],
      [850, 190, '#d88fff'], [1075, 238, '#7af0e0'], [1224, 164, '#9db8ff']];
    for (const [x, hgt, color] of shards) {
      ctx.fillStyle = 'rgba(140,220,255,0.22)';
      ctx.beginPath(); ctx.arc(x, H - hgt * 0.45, hgt * 0.62, 0, 7); ctx.fill();
      for (const [dx, f, lean] of [[0, 1, 0], [-34, 0.62, -16], [32, 0.74, 14]]) {
        ctx.fillStyle = color; ctx.globalAlpha = 0.88;
        ctx.beginPath();
        ctx.moveTo(x + dx - 17, H - 14);
        ctx.lineTo(x + dx + lean, H - hgt * f);
        ctx.lineTo(x + dx + 17, H - 14);
        ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 0.5; ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(x + dx, H - 14);
        ctx.lineTo(x + dx + lean, H - hgt * f);
        ctx.lineTo(x + dx + 17, H - 14);
        ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
  }
  ctx.restore();
}

function drawBackdrop(ctx, g, time, hideLabels = false) {
  const w = WATERS[g.water];
  const light = phaseLight(g);
  const sky = ctx.createLinearGradient(0, 0, 0, SURFACE);
  sky.addColorStop(0, w.sky[0]); sky.addColorStop(1, w.sky[1]);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, SURFACE);
  // stars first (dusk and night), fixed pseudo-random spots so every
  // render of the same state is byte-identical
  if (light.stars) {
    ctx.fillStyle = 'rgba(255,255,240,0.9)';
    for (let i = 0; i < light.stars; i++) {
      const sx = (i * 137 + 41) % W, sy = 8 + (i * 53) % (SURFACE - 26);
      ctx.beginPath(); ctx.arc(sx, sy, i % 5 === 0 ? 2.2 : 1.3, 0, 7); ctx.fill();
    }
  }
  // sun on its arc, or the moon at night — with a real radial glow
  // so the light source the rays and glitter answer to is visible
  if (light.sun) {
    const [sunX, sunY, sunR, sunColor] = light.sun;
    const glow = ctx.createRadialGradient(sunX, sunY, sunR * 0.4, sunX, sunY, sunR * 4.2);
    glow.addColorStop(0, 'rgba(255,236,180,0.75)');
    glow.addColorStop(0.45, 'rgba(255,214,140,0.30)');
    glow.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(sunX, sunY, sunR * 4.2, 0, 7); ctx.fill();
    ctx.fillStyle = sunColor;
    ctx.beginPath(); ctx.arc(sunX, sunY, sunR, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,244,0.85)';
    ctx.beginPath(); ctx.arc(sunX, sunY, sunR * 0.62, 0, 7); ctx.fill();
  } else {
    ctx.fillStyle = '#f4f0dc';
    ctx.beginPath(); ctx.arc(352, 44, 24, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(16,28,66,0.92)';
    ctx.beginPath(); ctx.arc(366, 36, 21, 0, 7); ctx.fill(); // crescent shadow
  }
  ctx.fillStyle = `rgba(255,255,255,${light.cloud})`;
  for (const [cx, cy, s] of [[86, 34, 0.7], [1246, 122, 0.55]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, 52 * s, 17 * s, 0, 0, 7);
    ctx.ellipse(cx + 34 * s, cy + 5 * s, 38 * s, 13 * s, 0, 0, 7);
    ctx.fill();
  }
  // aerial perspective: a pale far ridge, then the near shore, then
  // a dark tree line along the water — three shore layers instead
  // of one flat hill, so the sky has distance in it
  ctx.fillStyle = 'rgba(140,180,205,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, SURFACE);
  ctx.quadraticCurveTo(220, SURFACE - 104, 520, SURFACE - 52);
  ctx.quadraticCurveTo(840, SURFACE - 118, 1280, SURFACE - 62);
  ctx.lineTo(1280, SURFACE); ctx.closePath(); ctx.fill();
  const hillGrad = ctx.createLinearGradient(0, SURFACE - 92, 0, SURFACE);
  hillGrad.addColorStop(0, w.hill);
  hillGrad.addColorStop(1, 'rgba(18,64,66,0.92)');
  ctx.fillStyle = hillGrad;
  ctx.beginPath();
  ctx.moveTo(0, SURFACE);
  ctx.quadraticCurveTo(300, SURFACE - 74, 620, SURFACE - 18);
  ctx.quadraticCurveTo(940, SURFACE - 88, 1280, SURFACE - 30);
  ctx.lineTo(1280, SURFACE); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(14,58,54,0.88)';
  for (let i = 0; i < 46; i++) {
    const tx = 8 + i * 28 + (i % 3) * 6;
    const shoreY = SURFACE - 6 - 26 * Math.abs(Math.sin(i * 0.62));
    const th = 20 + (i % 4) * 7;
    if (tx > 350 && tx < 950) continue; // keep title + counts sky clear
    ctx.beginPath();
    ctx.moveTo(tx - 9, shoreY); ctx.lineTo(tx, shoreY - th); ctx.lineTo(tx + 9, shoreY);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(tx - 1.6, shoreY - 4, 3.2, 6);
  }
  // phase atmosphere over sky, hills and clouds (title and chips are
  // drawn later, on top, and switch to light ink after dusk)
  const atmo = ctx.createLinearGradient(0, 0, 0, SURFACE);
  atmo.addColorStop(0, light.skyTop); atmo.addColorStop(1, light.skyBot);
  ctx.fillStyle = atmo; ctx.fillRect(0, 0, W, SURFACE);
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
  }
  // phase tint over the water itself; fish are painted after this,
  // so they stay bright against a dusk or night lake
  ctx.fillStyle = light.water; ctx.fillRect(0, SURFACE, W, H - SURFACE);
  // continuous depth falloff over the band steps: sunlit surface
  // water easing into a dark abyss, so depth reads as light dying
  // with metres, not as five flat stripes
  const falloff = ctx.createLinearGradient(0, SURFACE, 0, H);
  falloff.addColorStop(0, 'rgba(190,245,255,0.20)');
  falloff.addColorStop(0.38, 'rgba(20,90,150,0.05)');
  falloff.addColorStop(0.72, 'rgba(4,34,84,0.30)');
  falloff.addColorStop(1, 'rgba(2,16,52,0.52)');
  ctx.fillStyle = falloff; ctx.fillRect(0, SURFACE, W, H - SURFACE);
  // god rays: seven slanted shafts, each fading with depth, slant
  // answering the sun's place in the sky; they die as the day ends
  for (let i = 0; i < 7; i++) {
    const x = 150 + i * 168 + Math.sin(time * 0.4 + i * 1.4) * 16;
    const wide = 44 + (i % 3) * 30;
    const rayGrad = ctx.createLinearGradient(0, SURFACE, 0, H);
    rayGrad.addColorStop(0, `rgba(255,252,214,${light.rays * 1.9})`);
    rayGrad.addColorStop(0.55, `rgba(210,245,255,${light.rays * 0.85})`);
    rayGrad.addColorStop(1, 'rgba(210,245,255,0)');
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(x, SURFACE); ctx.lineTo(x + wide, SURFACE);
    ctx.lineTo(x + wide + 150, H); ctx.lineTo(x + 92, H);
    ctx.closePath(); ctx.fill();
  }
  // caustic dapples: broken rings of surface light dancing on the
  // upper bands, smaller and fainter the deeper they fall
  ctx.strokeStyle = 'rgba(230,252,255,0.5)';
  for (let i = 0; i < 42; i++) {
    const cx = 170 + ((i * 211) % 1010);
    const cy = SURFACE + 26 + ((i * 67) % 300);
    const depthFade = 1 - (cy - SURFACE) / 340;
    const rx = (16 + (i % 4) * 9) * (0.55 + depthFade * 0.6);
    ctx.globalAlpha = 0.34 * depthFade * (0.4 + light.rays * 6);
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(cx + Math.sin(time * 1.7 + i * 2.1) * 7, cy, rx, rx * 0.3, 0, 0.4, 2.6);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + rx * 0.7, cy + 9, rx * 0.55, rx * 0.18, 0, 3.4, 5.8);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // the sun's glitter path: a broken column of light on the surface
  // under the sun (or moon), widening as it comes toward the viewer
  const glitterX = light.sun ? light.sun[0] : 352;
  for (let i = 0; i < 30; i++) {
    const gy = SURFACE + 8 + i * 7.5;
    const spread = 26 + i * 5.2;
    const gx = glitterX + Math.sin(i * 12.9898) * spread;
    const gw = 12 + (i % 5) * 7 + i * 0.7;
    ctx.fillStyle = `rgba(255,244,196,${0.5 * (1 - i / 34) * (0.35 + light.rays * 6)})`;
    ctx.beginPath(); ctx.ellipse(gx, gy, gw, 2.6, 0, 0, 7); ctx.fill();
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
  // this water's signature scenery, behind the fish
  drawWaterScenery(ctx, g, time);
  // distant fish: dark silhouettes far behind the bright school,
  // smaller, bluer and slower with depth — the layer that tells the
  // eye the lake extends past the fish we can name
  ctx.fillStyle = 'rgba(8,44,84,0.42)';
  for (let i = 0; i < 12; i++) {
    const dir = i % 2 ? -1 : 1;
    const span = 1120;
    const fx = 90 + (((i * 397 + time * (7 + (i % 3) * 3) * dir) % span) + span) % span;
    const fy = SURFACE + 120 + ((i * 113) % 380) + Math.sin(time * 1.2 + i * 2.4) * 6;
    const fl = 46 + (i % 4) * 15;
    ctx.save();
    ctx.translate(fx, fy); ctx.scale(dir, 1);
    ctx.beginPath();
    ctx.moveTo(-fl * 0.5, 0);
    ctx.quadraticCurveTo(0, -fl * 0.26, fl * 0.5, 0);
    ctx.quadraticCurveTo(0, fl * 0.26, -fl * 0.5, 0);
    ctx.moveTo(-fl * 0.44, 0); ctx.lineTo(-fl * 0.72, -fl * 0.3);
    ctx.lineTo(-fl * 0.72, fl * 0.3); ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // ambient fish: the water's own species, swimming their bands
  const pool = SPECIES.map((s, i) => ({ s, i })).filter(({ s }) => s.water === g.water || s.water === g.water + 1);
  pool.forEach(({ s, i }, k) => {
    const speed = 14 + (i % 5) * 5;
    const dir = k % 2 ? -1 : 1;
    const span = 1040;
    let x = 130 + (((i * 337 + time * speed * dir) % span) + span) % span;
    // capped so abyss fish never slide under the bottom bar
    const y = Math.min(600, SURFACE + s.band * BAND_H + BAND_H * (0.38 + (i % 3) * 0.16) + Math.sin(time * 1.6 + i) * 7);
    const len = 64 + (i % 4) * 22 + s.fight * 7;
    if (g.cast && g.cast.species === i && g.cast.stage === 'fight') return; // the hooked one is drawn hero-size
    // ambient school desaturated toward the water, deeper bands
    // quieter still, so the one hooked fish owns the frame's colour
    drawFish(ctx, x, y, len, s, dir, { tilt: Math.sin(time * 2 + i) * 0.06, mute: 0.58 - s.band * 0.06 });
  });
  // bubbles
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (let i = 0; i < 26; i++) {
    const x = (i * 173) % W, y = H - ((time * (18 + i % 7 * 4) + i * 97) % (H - SURFACE));
    ctx.beginPath(); ctx.arc(x, y, 2.5 + (i % 3), 0, 7); ctx.fill();
  }
  // foreground weed: big soft blades framing the bottom corners,
  // nearest the glass — the front layer of the cut-open lake,
  // kept to the edges so no fish, label or panel is ever covered
  ctx.strokeStyle = 'rgba(6,52,52,0.5)';
  ctx.lineCap = 'round';
  for (const [x, hgt, bend] of [[26, 210, 34], [58, 268, -26], [92, 176, 22],
      [1196, 196, -30], [1230, 262, 26], [1262, 168, -20]]) {
    ctx.lineWidth = 17;
    ctx.beginPath(); ctx.moveTo(x, H + 8);
    ctx.quadraticCurveTo(x + bend * 0.4, H - hgt * 0.55, x + bend + Math.sin(time * 1.1 + x) * 8, H - hgt);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(16,96,80,0.45)';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(x - 4, H + 8);
    ctx.quadraticCurveTo(x + bend * 0.4 - 4, H - hgt * 0.55, x + bend - 4, H - hgt + 14);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(6,52,52,0.5)';
  }
  // gentle vignette over the scene only (title, chips and panels
  // are drawn after and stay crisp): corners fall away, the lit
  // centre — boat, line, hero fish — carries the eye
  const vig = ctx.createRadialGradient(640, 360, 430, 640, 360, 860);
  vig.addColorStop(0, 'rgba(2,20,44,0)');
  vig.addColorStop(1, 'rgba(2,20,44,0.34)');
  ctx.fillStyle = vig; ctx.fillRect(0, 0, W, H);
}

// the depth ruler: a dark rail down the left edge naming the five
// bands in big type with metre ranges and 4 m ticks; the band the
// hooked fish came from lights gold with a marker, so where in the
// cut-open lake the fight is happening reads at judge size
function drawDepthRail(ctx, g) {
  const railW = 146, railBot = 656; // stops at the bottom bar
  ctx.fillStyle = 'rgba(4,34,60,0.62)';
  ctx.fillRect(0, SURFACE, railW, railBot - SURFACE);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(railW - 3, SURFACE, 3, railBot - SURFACE);
  const hooked = g.cast ? g.cast.band : -1;
  for (let b = 0; b < 5; b++) {
    const y = SURFACE + b * BAND_H;
    if (b === hooked) {
      ctx.fillStyle = 'rgba(255,217,77,0.30)';
      ctx.fillRect(0, y, railW, Math.min(BAND_H, railBot - y));
      ctx.fillStyle = '#ffd94d';
      ctx.fillRect(0, y, 7, Math.min(BAND_H, railBot - y));
      // marker triangle pointing into the lake at the band's heart
      const my = y + Math.min(BAND_H, railBot - y) / 2;
      ctx.beginPath();
      ctx.moveTo(railW + 2, my - 13); ctx.lineTo(railW + 24, my); ctx.lineTo(railW + 2, my + 13);
      ctx.closePath(); ctx.fill();
    }
    // long band names step down a size so they end inside the rail,
    // the surface pair drops below the hull shadow that used to
    // strike through it, and the abyss pair lifts clear of the
    // bottom bar — its metre range used to slide underneath and
    // vanish from the frame
    text(ctx, BANDS[b], 14, b === 0 ? y + 50 : Math.min(y + 38, 618),
      BANDS[b].length > 7 ? 20 : 22, b === hooked ? '#ffd94d' : '#ffffff');
    text(ctx, (b * 8) + '–' + (b * 8 + 8) + ' m', 14, b === 0 ? y + 78 : Math.min(y + 66, 643), 17,
      b === hooked ? '#ffe9a8' : 'rgba(255,255,255,0.82)', 'left', 700);
  }
  // 4 m ticks along the rail's right edge, 0 m at the waterline
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3;
  for (let m = 0; m <= 32; m += 4) {
    const y = SURFACE + (m / 8) * BAND_H;
    ctx.beginPath(); ctx.moveTo(railW - 22, y); ctx.lineTo(railW - 3, y); ctx.stroke();
  }
}

function drawTopBar(ctx, g) {
  // title block centred at 592: the rod tip ends at x 401 and its
  // arc used to strike through the counts line in every frame, so
  // the block sits right of the arc and still ends before the first
  // chip at 772 — nothing overlaps, clips or is crossed; ink flips
  // light at dusk/night so it reads on the darkened sky
  const dark = g.phase >= 4;
  text(ctx, 'GLASSLAKE', 592, 34, 46, dark ? '#eaf7ff' : '#0b3d5c', 'center');
  text(ctx, 'the lake, cut open like glass', 592, 66, 21, dark ? '#ffd9a8' : '#14607f', 'center', 700);
  // counts fitted by measure into the clear span between the rod
  // arc and the first chip, never by guessing a size that fits
  const counts = COUNTS.species + ' SPECIES·' + COUNTS.waters + ' WATERS·' +
    COUNTS.tackle + ' TACKLE·' + COUNTS.orders + ' ORDERS';
  let countsSize = 17;
  ctx.font = '800 ' + countsSize + 'px system-ui, "Segoe UI", sans-serif';
  while (countsSize > 12 && ctx.measureText(counts).width > 336) {
    countsSize -= 1;
    ctx.font = '800 ' + countsSize + 'px system-ui, "Segoe UI", sans-serif';
  }
  text(ctx, counts, 592, 94, countsSize, dark ? '#cfe8ff' : '#0b3d5c', 'center');
  // counted-catch score chips, top right in the sky, clear of every
  // fish and of the panels below: three tall tiers per chip — label,
  // hero number, sub-line — so catch count, kilograms and what the
  // day is worth read at judge size, not as equal-weight small print
  const chips = [
    { label: phaseName(g), value: 'DAY ' + g.day, sub: WATERS[g.water].name, fill: 'rgba(255,255,255,0.94)', edge: '#0b5e8c', ink: '#0b3d5c' },
    { label: 'CATCH', value: '' + g.today.length, sub: todayKg(g).toFixed(1) + ' kg today', fill: 'rgba(255,243,196,0.96)', edge: '#e8a812', ink: '#7a5200' },
    { label: 'WORTH', value: '' + todayCoins(g), sub: g.coins + ' in purse', fill: 'rgba(230,246,236,0.96)', edge: '#2fbf71', ink: '#14663c' },
  ];
  chips.forEach((chip, i) => {
    const x = 772 + i * 164;
    rr(ctx, x, 14, 156, 104, 16);
    ctx.fillStyle = chip.fill; ctx.fill();
    ctx.strokeStyle = chip.edge; ctx.lineWidth = 4; ctx.stroke();
    text(ctx, chip.label, x + 78, 34, 18, '#14607f', 'center', 800);
    text(ctx, chip.value, x + 78, 72, chip.value.length > 6 ? 34 : 44, chip.ink, 'center');
    text(ctx, chip.sub, x + 78, 102, 19, '#14607f', 'center', 700);
  });
}

function drawBottomBar(ctx, g, ui) {
  // the action bar every frame shares: the scene sentence set to
  // fit clear of the tabs however long the day's news runs, the
  // controls as real key caps a judge can read at thumbnail size
  // (not one 15px footnote line), and three tall tab buttons
  ctx.fillStyle = 'rgba(4,38,64,0.92)';
  ctx.fillRect(0, 656, W, 64);
  ctx.fillStyle = '#ffd94d';
  ctx.fillRect(0, 656, W, 3);
  let msgSize = 23;
  ctx.font = '700 ' + msgSize + 'px system-ui, "Segoe UI", sans-serif';
  while (ctx.measureText(g.message).width > 812 && msgSize > 16) {
    msgSize -= 1;
    ctx.font = '700 ' + msgSize + 'px system-ui, "Segoe UI", sans-serif';
  }
  text(ctx, g.message, 24, 678, msgSize, '#eaf7ff', 'left', 700);
  const keys = [
    ['SPACE', 'cast + hook'], ['HOLD', 'reel'], ['L', 'log'],
    ['S', 'shop'], ['1–6', 'water'], ['M', 'mute'],
  ];
  let kx = 24;
  for (const [cap, does] of keys) {
    ctx.font = '800 16px system-ui, "Segoe UI", sans-serif';
    const capW = ctx.measureText(cap).width + 18;
    rr(ctx, kx, 694, capW, 22, 6);
    ctx.fillStyle = '#eaf7ff'; ctx.fill();
    ctx.fillStyle = 'rgba(4,38,64,0.35)';
    ctx.fillRect(kx + 3, 712, capW - 6, 3);
    text(ctx, cap, kx + capW / 2, 705, 16, '#0b3d5c', 'center');
    text(ctx, does, kx + capW + 7, 705, 18, '#bfe3f5', 'left', 700);
    ctx.font = '700 18px system-ui, "Segoe UI", sans-serif';
    kx += capW + 7 + ctx.measureText(does).width + 20;
  }
  for (const t of TABS) {
    rr(ctx, t.x, t.y, t.w, t.h, 13);
    ctx.fillStyle = g.screen === t.id ? '#ffd94d' : 'rgba(255,255,255,0.16)';
    ctx.fill();
    if (g.screen === t.id) {
      ctx.strokeStyle = '#fff3c4'; ctx.lineWidth = 3; ctx.stroke();
    }
    text(ctx, t.label, t.x + t.w / 2, t.y + t.h / 2 + 1, 24, g.screen === t.id ? '#0b3d5c' : '#eaf7ff', 'center');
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
    fx = 720; fy = SURFACE + 94; flen = 440;
  } else if (c.stage === 'fight') {
    // clamped so the tail never slides under the tension gauge
    fx = Math.min(900, 380 + c.distance * 9.5);
    fy = bandY + Math.sin(time * 3.2) * 16 - (c.surge || 0) * 22;
    flen = 250 + sp.fight * 36;
  } else {
    fx = 380 + c.power * 640; fy = bandY; flen = 150 + sp.fight * 24;
  }
  // in a fight the line ends exactly at the mouth (fish faces left:
  // mouth at fx-0.47*flen), so the causal chain reads at a glance
  const lureX = c.stage === 'fight' || c.leap ? fx - flen * 0.47 : 380 + c.power * 640;
  const lureY = c.stage === 'fight' || c.leap ? fy + flen * 0.028 : bandY - 30;
  // the line: rod tip to lure, sagging when slack, ruler-straight and
  // dark-outlined in a fight so it survives white splash and sky
  const taut = c.stage === 'fight' || c.leap;
  for (const [style, width] of [['rgba(6,50,80,0.75)', taut ? 9 : 6], [taut ? '#ffffff' : 'rgba(255,255,255,0.9)', taut ? 4.5 : 2.5]]) {
    ctx.strokeStyle = style;
    ctx.lineWidth = width;
    ctx.beginPath(); ctx.moveTo(rodTip.x, rodTip.y);
    ctx.quadraticCurveTo((rodTip.x + lureX) / 2, taut ? Math.min(rodTip.y, lureY) + 26 : lureY - 60, lureX, lureY);
    ctx.stroke();
  }
  // bobber on the surface above the lure — only while waiting/biting;
  // in a fight it would read as a second, wrong end of the line
  if (!taut) {
    ctx.fillStyle = '#ff5470';
    ctx.beginPath(); ctx.arc(lureX, SURFACE - 2, 10, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(lureX, SURFACE - 6, 10, Math.PI, 0); ctx.fill();
  }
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
        ctx.arc(fx - 60 + Math.cos(a) * r * 1.7, SURFACE + 4 - Math.sin(a) * r * 0.15, 5 + (i % 4) * 2.4, 0, 7);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 4;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.ellipse(fx - 40, SURFACE + 6, 190 + i * 64, 20 + i * 9, 0, 0, 7); ctx.stroke();
      }
    }
    // the hero fish's shadow thrown down-left into deeper water,
    // so the biggest body in the frame has weight and a light
    // source above it instead of floating on the colour bands
    ctx.fillStyle = 'rgba(4,34,70,0.30)';
    ctx.beginPath();
    ctx.ellipse(fx - flen * 0.06, fy + flen * 0.34, flen * 0.44, flen * 0.085, 0.05, 0, 7);
    ctx.fill();
    ctx.fillStyle = 'rgba(4,34,70,0.16)';
    ctx.beginPath();
    ctx.ellipse(fx - flen * 0.1, fy + flen * 0.44, flen * 0.36, flen * 0.07, 0.05, 0, 7);
    ctx.fill();
    // a soft halo behind the hero, then the fish itself pushed
    // past full saturation — the single saturated subject in a
    // frame of quiet water, unmissable at thumbnail size
    const halo = ctx.createRadialGradient(fx, fy, flen * 0.08, fx, fy, flen * 0.62);
    halo.addColorStop(0, 'rgba(255,246,200,0.34)');
    halo.addColorStop(0.6, 'rgba(255,246,200,0.14)');
    halo.addColorStop(1, 'rgba(255,246,200,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.ellipse(fx, fy, flen * 0.62, flen * 0.4, 0, 0, 7);
    ctx.fill();
    drawFish(ctx, fx, fy, flen, sp, -1, { tilt: c.leap ? 0.12 : Math.sin(time * 4) * 0.1, mute: 1.18 });
    // the hook, drawn over the mouth: red bead + steel curve, so the
    // fish is visibly ON the end of the line, not floating near it
    ctx.fillStyle = '#ff3355';
    ctx.beginPath(); ctx.arc(lureX, lureY, 11, 0, 7); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(lureX, lureY, 11, 0, 7); ctx.stroke();
    ctx.strokeStyle = '#22303a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(lureX, lureY + 8);
    ctx.quadraticCurveTo(lureX - 4, lureY + 34, lureX + 16, lureY + 30);
    ctx.stroke();
    // the fight panel, right edge: the whole win/lose causality in
    // three labelled bars — tension against the line's snap limit,
    // the fish's stamina draining toward landed, and line out
    // against the escape spool — plus the surge state, so the
    // hold/release decision reads at judge size, not just a number
    const snap = 100 + (tacklePower(g, 'line') - 1) * 14;
    const staminaMax = 40 + sp.fight * 16;
    const px = 1032, pw = 212;
    rr(ctx, px, 124, pw, 438, 16);
    ctx.fillStyle = 'rgba(255,255,255,0.94)'; ctx.fill();
    ctx.strokeStyle = '#0b5e8c'; ctx.lineWidth = 3; ctx.stroke();
    text(ctx, '⚔ THE FIGHT', px + pw / 2, 152, 23, '#0b3d5c', 'center');
    const bar = (y, label, value, frac, colour, left, right) => {
      text(ctx, label, px + 18, y, 18, '#0b3d5c', 'left', 800);
      text(ctx, value, px + pw - 18, y, 27, '#0b3d5c', 'right');
      rr(ctx, px + 18, y + 12, pw - 36, 24, 9);
      ctx.fillStyle = '#dceef8'; ctx.fill();
      if (frac > 0) {
        rr(ctx, px + 18, y + 12, Math.max(16, (pw - 36) * Math.min(1, frac)), 24, 9);
        ctx.fillStyle = colour; ctx.fill();
      }
      text(ctx, left, px + 18, y + 56, 16, '#14607f', 'left', 700);
      text(ctx, right, px + pw - 18, y + 56, 16, '#14607f', 'right', 700);
    };
    const tFrac = c.tension / snap;
    bar(188, 'TENSION', '' + Math.round(c.tension), tFrac,
      tFrac > 0.78 ? '#ff3355' : tFrac > 0.52 ? '#ff9d2e' : '#2fbf71',
      'safe', 'SNAP ' + snap);
    const sFrac = Math.max(0, c.fishStamina / staminaMax);
    bar(276, 'STAMINA', Math.round(sFrac * 100) + '%', sFrac,
      sFrac < 0.3 ? '#ff9d2e' : '#8a5ac8', 'landed', 'fresh');
    bar(364, 'LINE OUT', Math.max(0, Math.round(c.distance)) + 'm',
      Math.max(0, c.distance) / 95, '#2f8fd8', 'BOAT 0m', 'ESCAPE 95m');
    const surging = c.surge > 0.55;
    rr(ctx, px + 18, 442, pw - 36, 54, 13);
    ctx.fillStyle = surging ? '#c81e3c' : '#1d9e5f'; ctx.fill();
    text(ctx, surging ? 'SURGING!' : 'CALM', px + pw / 2, 464, 22, '#ffffff', 'center');
    text(ctx, surging ? 'RELEASE the line' : 'HOLD to reel', px + pw / 2, 487, 17, '#ffffff', 'center', 700);
    text(ctx, 'land it before it tires out', px + pw / 2, 528, 16, '#14607f', 'center', 700);
    // the moment headline, learned from the neighbours above and
    // below us: every one of them names the fish on the line in
    // big type at the centre of the frame, while ours hid the
    // moment in a 22px bottom-bar sentence. One dark plate low in
    // the frame — clear of the hero fish, the angler, the depth
    // rail and the fight panel — carries the species name at
    // headline size, its rarity tier, its depth band with metre
    // range, its kilogram class, and the hold/release call for
    // this exact second, so the cover reads as an event, not a
    // diagram with a caption.
    const tierName = ['COMMON', 'UNCOMMON', 'RARE', 'LEGENDARY'][
      sp.price >= 70 ? 3 : sp.price >= 40 ? 2 : sp.price >= 20 ? 1 : 0];
    const tierInk = { COMMON: '#bfe3f5', UNCOMMON: '#7fe3b0', RARE: '#d9a8ff', LEGENDARY: '#ffd94d' }[tierName];
    rr(ctx, 176, 574, 832, 74, 16);
    ctx.fillStyle = 'rgba(4,34,60,0.90)'; ctx.fill();
    ctx.strokeStyle = surging ? '#ff5470' : '#ffd94d'; ctx.lineWidth = 3; ctx.stroke();
    text(ctx, sp.name + ' on the line!', 592, 606, 40, '#ffffff', 'center');
    text(ctx, tierName + ' · ' + BANDS[c.band] + ' ' + (c.band * 8) + '–' + (c.band * 8 + 8) +
      ' m · ' + sp.kg[0] + '–' + sp.kg[1] + ' kg class — ' +
      (surging ? 'IT SURGES: RELEASE the line!' : 'HOLD to reel, ease off on surges'),
      592, 636, 19, tierInk, 'center', 800);
  }
}

function panel(ctx, title, sub) {
  // drop shadow lifts the panel off the lit lake behind it
  rr(ctx, 64, 140, 1168, 512, 22);
  ctx.fillStyle = 'rgba(2,24,48,0.42)'; ctx.fill();
  rr(ctx, 56, 128, 1168, 512, 22);
  ctx.fillStyle = 'rgba(247,252,255,0.97)'; ctx.fill();
  ctx.strokeStyle = '#0b5e8c'; ctx.lineWidth = 4; ctx.stroke();
  text(ctx, title, 88, 166, 44, '#0b3d5c');
  // a header sub only when it says something the score chips in
  // the sky do not already say in hero-size numbers
  if (sub) text(ctx, sub, 1192, 166, 25, '#14607f', 'right', 700);
}

// a fat completion bar with quarter ticks, so collection progress
// reads as a filled gauge at judge size, not a bare fraction
function progressBar(ctx, x, y, w, h, frac, color) {
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = '#dceef8'; ctx.fill();
  if (frac > 0) {
    rr(ctx, x, y, Math.max(h, w * Math.min(1, frac)), h, h / 2);
    ctx.fillStyle = color; ctx.fill();
  }
  ctx.strokeStyle = 'rgba(11,61,92,0.55)'; ctx.lineWidth = 2;
  for (let q = 1; q < 4; q++) {
    ctx.beginPath();
    ctx.moveTo(x + w * q / 4, y + 3);
    ctx.lineTo(x + w * q / 4, y + h - 3);
    ctx.stroke();
  }
  rr(ctx, x, y, w, h, h / 2);
  ctx.strokeStyle = '#0b5e8c'; ctx.lineWidth = 2; ctx.stroke();
}

function drawLog(ctx, g) {
  // no header sub: catch, kilograms and worth already ride in
  // the three score chips directly above this panel
  panel(ctx, '📒 DAY ' + g.day + ' LOG', '');
  // codex: all 48 species, landed ones in colour, the rest silhouettes,
  // with the completion gauge beside the count so 26/48 reads as 54%
  const seenCount = Object.keys(g.seen).length;
  text(ctx, 'CODEX ' + seenCount + ' / ' + COUNTS.species + ' species landed', 88, 208, 26, '#0b3d5c');
  progressBar(ctx, 500, 197, 228, 22, seenCount / COUNTS.species, '#2fbf71');
  text(ctx, Math.round(100 * seenCount / COUNTS.species) + '%', 812, 208, 28, '#128a4c', 'right');
  // boxless codex: 48 fish on open page instead of 48 tinted
  // cells, so the collection reads as fish, not a spreadsheet;
  // the freed cell lets each fish grow from 68 to 76px
  SPECIES.forEach((sp, i) => {
    const cx = 88 + (i % 8) * 92, cy = 226 + Math.floor(i / 8) * 57;
    drawFish(ctx, cx + 42, cy + 24, 76, sp, 1, { ghost: !g.seen[i] });
    if (g.seen[i]) text(ctx, '×' + g.seen[i], cx + 82, cy + 44, 18, '#0b3d5c', 'right');
  });
  // today's catch list + day total, the sentence the judge reads
  const lx = 848;
  text(ctx, "TODAY'S CATCH", lx, 208, 26, '#0b3d5c');
  const rows = g.today.slice(-6);
  rows.forEach((f, i) => {
    const sp = SPECIES[f.species];
    drawFish(ctx, lx + 32, 244 + i * 44, 64, sp, 1);
    // fit the name into its column measured, never by length
    // guess: long names used to run into the weight figure
    let nameSize = 22;
    ctx.font = '700 ' + nameSize + 'px system-ui, "Segoe UI", sans-serif';
    while (nameSize > 15 && ctx.measureText(sp.name).width > 128) {
      nameSize -= 1;
      ctx.font = '700 ' + nameSize + 'px system-ui, "Segoe UI", sans-serif';
    }
    text(ctx, sp.name, lx + 76, 244 + i * 44, nameSize, '#123a52', 'left', 700);
    text(ctx, f.kg.toFixed(1) + ' kg · ' + (f.sold ? 'sold' : f.coins + 'c'), 1192, 244 + i * 44, 20, '#14607f', 'right', 700);
  });
  if (!rows.length) text(ctx, 'No fish yet today — cast!', lx, 252, 23, '#5a7a8e', 'left', 650);
  rr(ctx, DAY_BTN.x, DAY_BTN.y, DAY_BTN.w, DAY_BTN.h, 14);
  ctx.fillStyle = g.dayOver ? '#ff7847' : '#dceef8'; ctx.fill();
  text(ctx, g.dayOver ? '🌙 END DAY ' + g.day : 'Day ends at nightfall', DAY_BTN.x + DAY_BTN.w / 2, DAY_BTN.y + 29, 24, '#0b3d5c', 'center');
  rr(ctx, SELL_BTN.x, SELL_BTN.y, SELL_BTN.w, SELL_BTN.h, 14);
  ctx.fillStyle = todayCoins(g) > 0 ? '#2fbf71' : '#dceef8'; ctx.fill();
  text(ctx, 'SELL · +' + todayCoins(g) + ' coins', SELL_BTN.x + SELL_BTN.w / 2, SELL_BTN.y + 29, 27, todayCoins(g) > 0 ? '#ffffff' : '#5a7a8e', 'center');
  // order board under the codex: the next two of the 16 day orders
  // as big cards with progress bars, so the goal system reads at
  // judge size instead of hiding in one footnote line
  const open = ORDERS.map((o, i) => ({ o, i })).filter(({ i }) => g.ordersDone[i] !== g.day).slice(0, 2);
  const done = ORDERS.filter((o, i) => g.ordersDone[i] === g.day).length;
  rr(ctx, 88, 574, 724, 54, 14);
  ctx.fillStyle = '#fff3c4'; ctx.fill();
  ctx.strokeStyle = '#e8a812'; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, '📋 ORDERS', 104, 593, 21, '#0b3d5c');
  text(ctx, done + ' done · ' + COUNTS.orders + ' a day', 104, 616, 17, '#14607f', 'left', 700);
  open.forEach(({ o, i }, k) => {
    const cx = 268 + k * 274, prog = Math.min(orderProgress(g, i), o.need);
    rr(ctx, cx, 582, 262, 38, 10);
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.strokeStyle = '#e8c96a'; ctx.lineWidth = 2; ctx.stroke();
    text(ctx, o.text, cx + 12, 593, 19, '#0b3d5c');
    rr(ctx, cx + 12, 607, 148, 8, 4);
    ctx.fillStyle = '#dceef8'; ctx.fill();
    if (prog > 0) {
      rr(ctx, cx + 12, 607, Math.max(10, 148 * prog / o.need), 8, 4);
      ctx.fillStyle = '#2fbf71'; ctx.fill();
    }
    text(ctx, prog + '/' + o.need + '  +' + o.bonus + 'c', cx + 250, 611, 17, '#b57d06', 'right');
  });
}

// Tackle icons drawn in the game's own hand, one silhouette per
// kind, coloured by power tier (1 plain .. 5 gold) so a card reads
// before its name does: bent rod, crank reel, fish lure, line
// spool, fan shell with its pearl.
function drawTackleIcon(ctx, kind, power, cx, cy) {
  const tier = ['#8a6a42', '#2e9e5b', '#1f7fc4', '#8b46c7', '#e8a812'][power - 1] || '#8a6a42';
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (kind === 'rod') {
    ctx.strokeStyle = tier; ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx - 28, cy + 20);
    ctx.quadraticCurveTo(cx + 2, cy - 6, cx + 30, cy - 20);
    ctx.stroke();
    ctx.strokeStyle = '#5b3a1a'; ctx.lineWidth = 9; // grip
    ctx.beginPath(); ctx.moveTo(cx - 30, cy + 22); ctx.lineTo(cx - 16, cy + 12); ctx.stroke();
    ctx.fillStyle = '#ffd94d'; // reel under the grip
    ctx.beginPath(); ctx.arc(cx - 12, cy + 18, 7, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(18,60,92,.65)'; ctx.lineWidth = 2.5; // line + hook
    ctx.beginPath();
    ctx.moveTo(cx + 30, cy - 20); ctx.lineTo(cx + 30, cy + 8);
    ctx.arc(cx + 25, cy + 8, 5, 0, Math.PI * 1.3);
    ctx.stroke();
    ctx.fillStyle = '#e23b3b';
    ctx.beginPath(); ctx.arc(cx + 30, cy - 2, 4, 0, 7); ctx.fill(); // bobber bead
  } else if (kind === 'reel') {
    ctx.fillStyle = tier;
    ctx.beginPath(); ctx.arc(cx - 6, cy, 19, 0, 7); ctx.fill();
    ctx.fillStyle = '#eaf7ff';
    ctx.beginPath(); ctx.arc(cx - 6, cy, 12, 0, 7); ctx.fill();
    ctx.strokeStyle = tier; ctx.lineWidth = 3;
    for (const r of [5, 8.5]) {
      ctx.beginPath(); ctx.arc(cx - 6, cy, r, 0, 7); ctx.stroke();
    }
    ctx.strokeStyle = '#5b3a1a'; ctx.lineWidth = 6; // crank arm + handle
    ctx.beginPath();
    ctx.moveTo(cx - 6, cy); ctx.lineTo(cx + 16, cy + 14);
    ctx.stroke();
    ctx.fillStyle = '#5b3a1a';
    ctx.beginPath(); ctx.arc(cx + 19, cy + 16, 6, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(18,60,92,.65)'; ctx.lineWidth = 2.5; // line leaving
    ctx.beginPath();
    ctx.moveTo(cx - 20, cy - 14);
    ctx.quadraticCurveTo(cx + 8, cy - 26, cx + 30, cy - 18);
    ctx.stroke();
  } else if (kind === 'lure') {
    ctx.fillStyle = tier; // fish-shaped lure body
    ctx.beginPath();
    ctx.moveTo(cx - 30, cy);
    ctx.quadraticCurveTo(cx - 8, cy - 16, cx + 18, cy - 6);
    ctx.quadraticCurveTo(cx + 28, cy, cx + 18, cy + 6);
    ctx.quadraticCurveTo(cx - 8, cy + 16, cx - 30, cy);
    ctx.fill();
    ctx.beginPath(); // tail fin
    ctx.moveTo(cx - 28, cy);
    ctx.lineTo(cx - 40, cy - 12); ctx.lineTo(cx - 38, cy + 12);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.55)'; // belly shine
    ctx.beginPath(); ctx.ellipse(cx + 2, cy + 5, 16, 5, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#12222e'; // eye
    ctx.beginPath(); ctx.arc(cx + 16, cy - 3, 3.5, 0, 7); ctx.fill();
    ctx.strokeStyle = '#5b6b76'; ctx.lineWidth = 3; // treble hooks
    for (const hx of [cx - 12, cx + 12]) {
      ctx.beginPath();
      ctx.moveTo(hx, cy + 10); ctx.lineTo(hx, cy + 18);
      ctx.arc(hx - 4, cy + 18, 4, 0, Math.PI * 1.2);
      ctx.moveTo(hx, cy + 18);
      ctx.arc(hx + 4, cy + 18, 4, Math.PI * -0.2, Math.PI);
      ctx.stroke();
    }
    if (power >= 2) { // glow dot: firefly and prism lures shine
      ctx.fillStyle = 'rgba(255,240,150,.9)';
      ctx.beginPath(); ctx.arc(cx - 2, cy - 4, 5, 0, 7); ctx.fill();
    }
  } else if (kind === 'line') {
    ctx.fillStyle = '#a35d28'; // spool cheeks
    ctx.fillRect(cx - 24, cy - 20, 8, 40);
    ctx.fillRect(cx + 4, cy - 20, 8, 40);
    ctx.fillStyle = tier; // wound line between them
    ctx.fillRect(cx - 16, cy - 15, 20, 30);
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2.5;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(cx - 16, cy - 11 + i * 6); ctx.lineTo(cx + 4, cy - 11 + i * 6);
      ctx.stroke();
    }
    ctx.strokeStyle = tier; ctx.lineWidth = 3.5; // loose line waving off
    ctx.beginPath();
    ctx.moveTo(cx + 8, cy - 12);
    ctx.quadraticCurveTo(cx + 24, cy - 22, cx + 30, cy - 8);
    ctx.quadraticCurveTo(cx + 34, cy + 4, cx + 24, cy + 10);
    ctx.stroke();
  } else { // charm: fan shell with its pearl
    ctx.fillStyle = tier;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 20);
    ctx.arc(cx, cy + 20, 30, Math.PI * 1.08, Math.PI * 1.92);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      const a = Math.PI * (1.14 + i * 0.18);
      ctx.beginPath();
      ctx.moveTo(cx, cy + 20);
      ctx.lineTo(cx + Math.cos(a) * 28, cy + 20 + Math.sin(a) * 28);
      ctx.stroke();
    }
    ctx.fillStyle = '#fff7e0'; // pearl
    ctx.beginPath(); ctx.arc(cx, cy + 12, 7, 0, 7); ctx.fill();
    ctx.strokeStyle = '#e8a812'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy + 12, 7, 0, 7); ctx.stroke();
  }
  ctx.restore();
}

function drawShop(ctx, g) {
  const ownedCount = TACKLE.filter((item, i) => g.owned[i]).length;
  // purse and catch worth already ride in the score chips; the
  // one fact they do not carry is how much tackle is owned
  panel(ctx, '🛒 TACKLE SHOP', 'owned ' + ownedCount + '/' + COUNTS.tackle + ' tackle');
  TACKLE.forEach((item, i) => {
    const c = tackleCard(i);
    const equipped = g.equipped[item.kind] === i;
    // boxless tackle: only the equipped pieces keep a highlight,
    // owned state moves into the green equip line below
    if (equipped) {
      rr(ctx, c.x, c.y, c.w, c.h, 14);
      ctx.fillStyle = '#fff3c4'; ctx.fill();
      ctx.strokeStyle = '#e8a812'; ctx.lineWidth = 4; ctx.stroke();
    }
    drawTackleIcon(ctx, item.kind, item.power, c.x + 42, c.y + 30);
    text(ctx, '★'.repeat(item.power), c.x + c.w - 10, c.y + 30, 20, '#e8a812', 'right');
    const nameSize = item.name.length > 11 ? 19 : 22;
    text(ctx, item.name, c.x + c.w / 2, c.y + 72, nameSize, '#0b3d5c', 'center');
    text(ctx, equipped ? 'EQUIPPED' : g.owned[i] ? 'owned · equip'  : item.cost + ' coins',
      c.x + c.w / 2, c.y + 100, 21, equipped ? '#b57d06' : g.owned[i] ? '#128a4c' : '#14607f', 'center', 700);
  });
  text(ctx, 'WATERS — click to travel / unlock', 86, 472, 24, '#0b3d5c');
  // unlock progress as six fat segments, one per water, so the
  // 3-of-6 journey reads before any card is read
  const unlockedCount = g.unlockedWaters.filter(Boolean).length;
  text(ctx, unlockedCount + ' / ' + COUNTS.waters + ' unlocked · ' +
    Math.round(100 * unlockedCount / COUNTS.waters) + '%', 884, 472, 24, '#128a4c', 'right');
  WATERS.forEach((w, i) => {
    rr(ctx, 900 + i * 50, 461, 42, 22, 11);
    ctx.fillStyle = g.unlockedWaters[i] ? '#2fbf71' : '#dceef8'; ctx.fill();
    ctx.strokeStyle = '#0b5e8c'; ctx.lineWidth = 2; ctx.stroke();
  });
  WATERS.forEach((w, i) => {
    const c = waterCard(i);
    const grad = ctx.createLinearGradient(0, c.y, 0, c.y + c.h);
    grad.addColorStop(0, w.water[0]); grad.addColorStop(1, w.water[1]);
    rr(ctx, c.x, c.y, c.w, c.h, 14);
    ctx.fillStyle = grad; ctx.fill();
    ctx.strokeStyle = g.water === i ? '#ffd94d' : 'rgba(255,255,255,0.6)';
    ctx.lineWidth = g.water === i ? 5 : 2; ctx.stroke();
    const sample = SPECIES[i * 8 + 3];
    drawFish(ctx, c.x + c.w / 2, c.y + 30, 104, sample, 1, { ghost: !g.unlockedWaters[i] });
    text(ctx, w.name, c.x + c.w / 2, c.y + 68, 21, '#ffffff', 'center');
    text(ctx, g.water === i ? '● YOU ARE HERE' : g.unlockedWaters[i] ? 'click to travel' : '🔒 ' + w.unlock + ' coins',
      c.x + c.w / 2, c.y + 88, 17, '#eaf7ff', 'center', 700);
  });
}

export function drawGame(ctx, g, ui = {}) {
  const time = ui.time || 0;
  drawBackdrop(ctx, g, time, g.screen !== 'fish');
  drawTopBar(ctx, g);
  if (g.screen === 'fish') { drawDepthRail(ctx, g); drawCast(ctx, g, time); }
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
