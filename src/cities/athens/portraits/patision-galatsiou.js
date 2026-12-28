// Πατησίων with Γαλατσίου and Καυταντζόγλου, measured on panoramas of February and August 2022 (Mapillary 793435168557236, 5467536756645965, 1505604816568708, 628217878850759, 503842594493183, 818818092877013, 829826161765191, 1077557532840762, 689337772487229, 1154139138666945, 768464111116400).
// Of the plates of doctors only the trade is kept, never whose they are.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [53, -4464];
/** A bay with a door to the balcony, in the wall shader. */
const BALCONY = 3;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** All pictures of a corner lie on one sheet: a little smaller than they were drawn, and none may paint over its edge. */
const LESS = 0.9;
const kept = (all) => Object.fromEntries(Object.entries(all).map(([k, [w, h, draw]]) => { const [W, H] = [Math.round(w * LESS), Math.round(h * LESS)]; return [k, [W, H, (g) => { g.save(), g.beginPath(), g.rect(0, 0, W, H), g.clip(), g.scale(W / w, H / h), draw(g, w, h), g.restore(); }]]; }));
const blob = (g, x, y, rx, ry, col, turn = 0) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, rx, ry, turn, 0, 7), g.fill());
/** A roller shutter that somebody has sprayed on. */
const shutter = (seed, col, line, tag) => (g, w, h) => {
  ground(g, w, h, col);
  for (let y = 0; y < h; y += 6) (g.fillStyle = line), g.fillRect(0, y, w, 1.6), (g.fillStyle = 'rgba(255,255,255,.1)'), g.fillRect(0, y + 2, w, 1.4);
  if (!tag) return;
  const r = dice(seed); g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < tag; k++) {
    const x = w * (0.08 + (0.86 * k) / tag), q = (0.8 * w) / tag, y = h * 0.42, t = h * 0.42;
    for (const [col2, wide] of [['#15161a', 11], ['#c9c9c4', 4]]) (g.strokeStyle = col2), (g.lineWidth = wide), g.beginPath(), g.moveTo(x, y + t), g.bezierCurveTo(x - 6, y + t * 0.3, x + q * 0.2, y - 12, x + q * 0.55, y + 8 + 14 * (k % 2)), g.bezierCurveTo(x + q * 1.2, y + t * 0.2, x + q * 0.7, y + t * 0.5, x + q, y + t * 0.95), g.stroke();
  }
  for (let k = 0; k < 9; k++) { let x = w * r(), y = h * (0.2 + 0.75 * r()); (g.strokeStyle = ['#17181b', '#b4552f'][k % 5 ? 0 : 1]), (g.lineWidth = 2), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 4; q++) g.quadraticCurveTo(x + 16 * r(), y + 24 * (r() - 0.5), (x += 9 * r()), (y += 14 * (r() - 0.5))); g.stroke(); }
};

const ledge = (path, y, deep, high, col) => ({ path, col, profile: [[0, y - 0.18], [deep, y - 0.18], [deep, y + high], [deep - 0.1, y + high], [deep - 0.1, y + 0.02], [0, y + 0.02]] });

// ---- Οπτικά Γιαννακόπουλος: salmon plaster, an arcade along Πατησίων with canvas hung between its pillars
const SALMON = 0xcdb09a, SILL = 0xc9beb0, MARBLE = 0xd9d6ce, YO = [0, 1, 2, 3].map((k) => 4.9 + 3.1 * k), PORCH = -3.7;
function optician(g, w, h) {
  ground(g, w, h, '#ddd6bd'); (g.fillStyle = 'rgba(120,110,80,.22)'); for (let x = 18; x < w; x += 24) g.fillRect(x, 0, 1.5, h); (g.fillStyle = '#8f8a78'), g.fillRect(w * 0.49, 0, 3, h);
  // letters of tin that stand off the board and throw a shadow
  for (const [t, x, y, wide, s] of [['ΟΠΤΙΚΑ', 0.27, 0.22, 0.42, 0.38], ['ΦΑΚΟΙ  ΕΠΑΦΗΣ', 0.52, 0.54, 0.6, 0.28], ['Κ. ΓΙΑΝΝΑΚΟΠΟΥΛΟΣ', 0.68, 0.84, 0.6, 0.23]]) says(g, t, w * x + 4, h * y + 4, w * wide, 'fat', h * s, 'rgba(90,85,65,.5)'), says(g, t, w * x, h * y, w * wide, 'fat', h * s, '#25443a');
}
function frames(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2a2a28'), f.addColorStop(1, '#3f3d38'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(13); for (const x of [0.08, 0.36, 0.66]) { (g.fillStyle = '#7d5a30'), g.fillRect(w * x, h * 0.2, w * 0.13, h * 0.62); for (let y = 0.24; y < 0.8; y += 0.1) for (let q = 0; q < 3; q++) { (g.fillStyle = ['#dcdad2', '#c9a45a', '#8f9aa0', '#eceae4'][Math.floor(4 * r())]), g.fillRect(w * (x - 0.03 + q * 0.075), h * y, w * 0.055, h * 0.055); (g.strokeStyle = '#1c1c1e'), (g.lineWidth = 1.6), g.beginPath(), g.arc(w * (x - 0.015 + q * 0.075), h * (y + 0.03), 3, 0, 7), g.stroke(), g.beginPath(), g.arc(w * (x + 0.007 + q * 0.075), h * (y + 0.03), 3, 0, 7), g.stroke(); } }
  (g.fillStyle = '#d6d2c6'), g.fillRect(0, h * 0.88, w, h * 0.12), (g.fillStyle = 'rgba(210,225,220,.12)'), g.beginPath(), g.moveTo(w * 0.55, 0), g.lineTo(w * 0.8, 0), g.lineTo(w * 0.5, h), g.lineTo(w * 0.25, h), g.fill();
}
const canvas = (back, lines, extra) => (g, w, h) => { ground(g, w, h, back); extra?.(g, w, h); for (const [t, y, face, s, col] of lines) says(g, t, w / 2, h * y, w * 0.88, face, h * s, col); (g.fillStyle = 'rgba(40,38,34,.18)'), g.fillRect(0, h * 0.93, w, h * 0.07), g.fillRect(0, 0, w, 2); };
const optika = {
  name: 'patision-galatsiou optika', at: AT, seed: 17697, levels: 5, gf: 4.9, fh: 3.1, back: 0, first: 9, sun: true, paint: SALMON,
  ring: [[17.4, -45.5, 2], [17.4, -43.6, 2], [20, -43.7, 2], [20, -45.5, 0], [24.7, -45.6, 2], [24.6, -41.6, 2], [28.3, -41.6, 2], [28.2, -45.8, 0], [35, -46.3, 2], [41.7, -46.4, 2], [41.7, -43.6, 2], [43, -43.7, 2], [42.7, -34.6, 2], [44, -34.8, 2], [43.9, -30.3, 2], [42.5, -30.4, 2], [42.6, -27.6, 2], [44, -27.5, 2], [43.9, -22.5, 2], [42.7, -22.3, 2], [42.8, -16.7, 1], [9.1, -17.3, 1], [9.8, -45.3, 0]],
  frames: { S: { wall: 20 }, W: { wall: 21 }, K: { wall: 21, from: [0, PORCH], to: [28.01, PORCH] }, far: { wall: 21, from: [0, 0], to: [0, PORCH] } },
  storeys: { 20: [[33.71, 'blind']], 21: [[28.01, 'blind']] },
  plain: [['S', 3.7, 12.6, -0.8, 4.9, 0, 0xd2cbb6], ['S', 12.6, 20.2, -0.8, 4.9, 0, MARBLE], ['S', 20.2, null, -0.8, 4.9, 0, 0xbdb8b0], ['S', 0, 3.7, 4.25, 4.9, 0, 0x8f8a84], ['W', 0, null, 4.25, 4.9, 0, 0x8f8a84], ['K', 0, 13.3, -0.8, 4.9, 0, 0x4a4b50], ['K', 13.3, null, -0.8, 4.9, 0, 0x7d766c], ['far', 0, null, -0.8, 4.9, 0, 0x5a5a60]],
  panes: [['S', 14.6, 18, 0.15, 3.1, 0.06, DOOR], ['S', 20.6, 24.4, 0.1, 2.7, 0.05, BIG, SMALL], ['K', 17.6, 20.6, 0.1, 2.8, 0.05, BIG, CAFE], ['K', 21.3, 24.4, 0.1, 2.8, 0.05, BIG, SMALL], ['K', 25, 27.8, 0.1, 2.8, 0.05, BIG, OFFICE],
    ...YO.flatMap((y, k) => [['S', 0.6, 5.6, y, y + 2.95, 0.03, BALCONY, 0, 2, k + 1], ['S', 7.1, 9.7, y, y + 2.95, 0.03, 1, 0, 1, k + 1], ['S', 10.8, 28.8, y, y + 2.95, 0.03, BALCONY, 0, 6, k + 1], ['S', 29.8, 32.4, y, y + 2.95, 0.03, 1, 0, 1, k + 1], ['W', 1.8, 5.9, y, y + 2.95, 0.03, BALCONY, 0, 1, k + 1], ['W', 6.1, 8.5, y, y + 2.95, 0.03, 1, 0, 1, k + 1], ['W', 9.2, 20.8, y, y + 2.95, 0.03, BALCONY, 0, 4, k + 1], ['W', 21.4, 24, y, y + 2.95, 0.03, 1, 0, 1, k + 1], ['W', 24.6, 27.4, y, y + 2.95, 0.03, BALCONY, 0, 1, k + 1]])],
  boxes: [
    // round the shop, and the marble of the entrance with its joints
    ['S', 3.7, 4.05, -0.8, 4.4, 0, 0.14, 0xd9d3c2], ['S', 7.9, 8.2, -0.8, 3, 0, 0.14, 0xd9d3c2], ['S', 12.3, 12.6, -0.8, 4.4, 0, 0.14, 0xd9d3c2], ['S', 3.7, 12.6, -0.8, 0.3, 0, 0.1, 0xb9b3a2], ['S', 3.75, 12.5, 2.95, 4.7, 0, 0.22, 0xd2cbb4],
    ...[0.6, 1.2, 1.8, 2.4, 3].flatMap((y) => [['S', 12.6, 14.4, y, y + 0.04, 0, 0.02, 0x9a968e], ['S', 18.2, 20.2, y, y + 0.04, 0, 0.02, 0x9a968e]]), ['S', 14.2, 18.4, 3.2, 3.5, 0, 0.5, 0xe0dcd2], ['S', 12.9, 13.9, 3.4, 4.1, 0.05, 0.5, 0xdedcd6], ['S', 18.7, 19.3, 1.4, 1.7, 0.02, 0.05, 0x8a6a2c], ['S', 18.7, 19.3, 1.8, 2.1, 0.02, 0.05, 0x6a2c28],
    ['S', 24.7, 25.1, -0.8, 4, 0, 0.1, MARBLE], ['S', 28.9, 29.3, -0.8, 4, 0, 0.1, MARBLE],
    // the pillars of the arcade
    ...[0, 13.25, 17.05, 20.8, 24.5, 27.55].map((u) => ['W', u, u + 0.42, -0.8, 4.27, -0.42, 0, 0xc9c8c4]), ['S', 0, 3.7, 4, 4.27, -0.3, 0.02, 0x8f8a84],
    ...[[9.9, 0], [16.4, 1], [24.8, 0], [17, 3], [28.6, 2]].map(([u, k]) => ['S', u, u + 0.7, YO[k] + 1.9, YO[k] + 2.45, 0.03, 0.4, 0xdcdad4]), ...[[9.6, 1], [15.4, 2], [20.2, 0]].map(([u, k]) => ['W', u, u + 0.7, YO[k] + 1.9, YO[k] + 2.45, 0.03, 0.4, 0xdcdad4]),
  ],
  sweeps: [
    // the first floor has one balcony from end to end; above it they are apart
    ledge([['W', 1.4], ['W'], ['S', 33.4]], YO[0], 1.25, 0.05, SILL), ...YO.slice(1).flatMap((y) => [ledge([['W', 24.3], ['W'], ['S', 6.2]], y, 1.25, 0.05, SILL), ledge([['S', 10.4], ['S', 29.2]], y, 1.25, 0.05, SILL), ledge([['W', 1.6], ['W', 5.9]], y, 1.1, 0.05, SILL), ledge([['W', 8.9], ['W', 21]], y, 1.25, 0.05, SILL)]),
    { path: [['W', 0.3], ['W'], ['S', 33.5]], col: SILL, profile: [[0, 17], [0.7, 17.1], [0.85, 17.35], [0.95, 17.55], [0, 17.7]] },
  ],
  rails: [['W', 1.4, 29.2, 4.95, 1, 1.18, 'bars', 0xb9b4aa], ['S', -1.18, 33.4, 4.95, 1, 1.18, 'bars', 0xb9b4aa], ...YO.slice(1).flatMap((y) => [['W', 24.3, 29.2, y + 0.05, 1, 1.18, 'bars', 0xb9b4aa], ['S', -1.18, 6.2, y + 0.05, 1, 1.18, 'bars', 0xb9b4aa], ['S', 10.4, 29.2, y + 0.05, 1, 1.18, 'bars', 0xb9b4aa], ['W', 1.6, 5.9, y + 0.05, 1, 1.03, 'bars', 0xb9b4aa], ['W', 8.9, 21, y + 0.05, 1, 1.18, 'bars', 0xb9b4aa]])],
  floors: [['W', [[0, 0], [28.01, 0], [28.01, PORCH], [0, PORCH]], 4.25, false, 0xa39d95]],
  cloths: [['S', 3.6, 8, 3, 1.2, 0.4, 0xcfc4b0, 0.2], ['S', 20.4, 25.4, 4.5, 1.9, 1.6, 0xc9c4bc], ['S', 0.1, 6, YO[3] + 2.8, 1.2, 1.35, 0x1f8a68], ['W', 24.5, 27.9, YO[3] + 2.8, 1.2, 1.35, 0x1f8a68], ['S', 7.5, 9.3, YO[3] + 2.8, 0.7, 0.5, 0x1f8a68], ['S', 10.6, 18, YO[2] + 2.8, 1, 0.6, 0x2a6a50], ['W', 9.2, 17, YO[3] + 2.8, 1.2, 0.7, 0x23705a], ['W', 9.4, 20.6, YO[1] + 2.8, 1.3, 0.8, 0x2a7a60], ['W', 1.8, 5.8, YO[1] + 2.8, 1.2, 0.9, 0x2a7a60], ['S', 19, 28.6, YO[3] + 2.8, 1, 0.45, 0xcfc8b8]],
  hedges: [['S', 13.4, 14.2, 3, 0.8], ['S', 18.6, 27.5, 3.2, 1.5]],
  boards: [['S', 3.78, 12.48, 2.98, 4.68, 0.24, 'optician', 0.15], ['S', 4.1, 7.85, 0.35, 2.85, 0.06, 'frames', 0.45], ['S', 8.25, 10.2, 0.35, 2.85, 0.06, 'frames', 0.45], ['S', 10.25, 12.25, 0.35, 2.9, 0.06, 'mint', 0.2], ['S', 20.5, 24.6, 2.75, 3.5, 0.07, 'barber'], ['S', 25.2, 28.8, 0, 2.9, 0.05, 'shut'], ['S', 29.4, 33.3, 0, 2.9, 0.05, 'shut'],
    ['W', 13.7, 17.05, 2.75, 4.15, -0.1, 'select', 0.15], ['W', 17.5, 20.8, 2.75, 4.15, -0.1, 'aardvark', 0.15], ['W', 21.25, 24.5, 2.75, 4.15, -0.1, 'anna', 0.15], ['W', 24.95, 27.55, 2.75, 4.15, -0.1, 'glasses', 0.15], ['K', 13.6, 17, 0, 2.9, 0.05, 'shut'],
    ['S', 0, 5.6, YO[2] + 0.98, YO[2] + 2.1, 1.22, 'skin'], ['W', 24.8, 28.9, YO[2] + 0.98, YO[2] + 2.1, 1.22, 'skin'], ['S', 5.4, 7.3, 4.98, 5.9, 1.22, 'teeth']],
  pictures: kept({ optician: [680, 140, optician], frames: [260, 180, frames], mint: [40, 50, (g, w, h) => (ground(g, w, h, '#a9bfb0'), (g.fillStyle = '#c3d3c6'), g.fillRect(0, 0, w * 0.5, h))], shut: [200, 170, shutter(21, '#6f7072', '#4d4e50', 0)],
    barber: plate(300, 60, '#cbbfb4', [['ΚΟΥΡΕΙΟ', 0.34, 'plain', 30, '#8c2020'], ['ΑΝΔΡΙΚΟ - ΠΑΙΔΙΚΟ', 0.76, 'plain', 18, '#8c2020']]),
    select: [260, 110, canvas('#cfccc0', [['ΕΠΙΛΕΚΤΟΝ', 0.42, 'plain', 0.2, '#a5564a']], (g, w, h) => { (g.fillStyle = '#1f6a94'), g.beginPath(), g.moveTo(w * 0.42, 0), g.lineTo(w * 0.58, 0), g.lineTo(w * 0.5, h * 0.72), g.fill(); (g.fillStyle = '#8fa6ae'), g.fillRect(0, h * 0.4, w * 0.4, 2), g.fillRect(w * 0.6, h * 0.4, w * 0.4, 2); })],
    aardvark: [260, 110, canvas('#31596c', [['aardvark', 0.42, 'slab', 0.42, '#e6e4da'], ['ΠΑΤΗΣΙΩΝ 312', 0.76, 'plain', 0.12, '#cfd6d4']])], anna: [260, 110, canvas('#cfc8b6', [['Άννα', 0.34, 'didot', 0.42, '#23221f'], ['ΚΟΣΜΗΜΑΤΑ', 0.72, 'didot', 0.24, '#23221f']])], glasses: [220, 115, canvas('#cfc9b9', [['ΟΠΤΙΚΑ', 0.28, 'plain', 0.24, '#44527a'], ['Κ. ΓΙΑΝΝΑΚΟΠΟΥΛΟΣ', 0.64, 'plain', 0.2, '#44527a']])],
    skin: plate(330, 72, '#1c5a48', [['ΔΕΡΜΑΤΟΛΟΓΙΚΟ', 0.2, 'plain', 21, '#dfe8e2'], ['ΙΑΤΡΕΙΟ', 0.5, 'plain', 21, '#dfe8e2'], ['ΕΦΑΡΜΟΓΕΣ LASER', 0.8, 'plain', 21, '#dfe8e2']]), teeth: plate(150, 74, '#e6e5e0', [['ΧΕΙΡΟΥΡΓΟΣ', 0.22, 'plain', 15, '#33343a'], ['ΟΔΟΝΤΙΑΤΡΟΣ', 0.48, 'plain', 15, '#33343a'], ['ΠΑΙΔΟΔΟΝΤΙΑ', 0.76, 'plain', 12, '#5a5c64']]) }),
  glows: [['S', 6, 1.3, 3, 2.4, 2.1, 1.6], ['S', 9.4, 1.3, 2.6, 2.4, 2.1, 1.6], ['K', 19, 1.4, 3, 2.6, 2, 1.3], ['K', 26, 1.4, 3, 2.4, 2.1, 1.6]],
};

// ---- Admiral: pale yellow flats with orange stripes behind their balconies, over a black sports shop
const LEMON = 0xe3dcbc, ORANGE = 0xc9683a, NIGHT = 0x2c2b2e, YD = [0, 1, 2, 3, 4].map((k) => 5 + 2.75 * k), BACK = -5.6;
function crest(g, x, y, s, col, word) { (g.strokeStyle = g.fillStyle = col), (g.lineWidth = s * 0.09); g.beginPath(), g.arc(x, y - s * 0.36, s * 0.12, 0, 7), g.stroke(); for (const q of [0, 1, 2]) g.beginPath(), g.moveTo(x - s * (0.42 - q * 0.03), y - s * (0.16 - q * 0.13)), g.lineTo(x + s * (0.42 - q * 0.03), y - s * (0.16 - q * 0.13)), g.stroke(); g.fillRect(x - s * 0.36, y + s * 0.2, s * 0.72, s * 0.24), says(g, 'Admiral', x, y + s * 0.33, s * 0.66, 'plain', s * 0.18, word); }
const kappa = (g, x, y, w, h) => { (g.fillStyle = '#b81f30'), g.fillRect(x, y, w, h), (g.strokeStyle = '#d9b0b0'), (g.lineWidth = 2), g.strokeRect(x + 1, y + 1, w - 2, h - 2), says(g, 'Kappa', x + w / 2, y + h * 0.66, w * 0.8, 'round', h * 0.4, '#f0e8e4'), (g.fillStyle = '#f0e8e4'); for (const s of [-1, 1]) g.beginPath(), g.moveTo(x + w / 2, y + h * 0.38), g.lineTo(x + w / 2 + s * w * 0.1, y + h * 0.18), g.lineTo(x + w / 2 + s * w * 0.13, y + h * 0.4), g.fill(); };
function admiral(g, w, h) {
  ground(g, w, h, '#2c2b2e'); crest(g, w * 0.27, h * 0.34, h * 0.5, '#cfcdca', '#2c2b2e'), says(g, 'Admiral', w * 0.56, h * 0.36, w * 0.44, 'plain', h * 0.56, '#d6d4d1'), says(g, 'OUTLET', w * 0.51, h * 0.79, w * 0.5, 'plain', h * 0.38, '#d6d4d1');
  kappa(g, w * 0.03, h * 0.53, w * 0.13, h * 0.34), kappa(g, w * 0.83, h * 0.13, w * 0.13, h * 0.34); for (const [x, y] of [[0.03, 0.12], [0.83, 0.53]]) (g.fillStyle = '#8a8784'), g.fillRect(w * x, h * y, w * 0.13, h * 0.34), (g.fillStyle = '#4a4846'), g.fillRect(w * x + 3, h * y + 3, w * 0.13 - 6, h * 0.34 - 6), blob(g, w * (x + 0.065), h * (y + 0.13), 9, 9, '#a8a5a0'), (g.fillStyle = '#a8a5a0'), g.fillRect(w * (x + 0.025), h * (y + 0.25), w * 0.08, 3);
}
function panels(g, w, h) { ground(g, w, h, '#23253f'), (g.fillStyle = '#b81f30'), g.fillRect(0, h * 0.52, w, h * 0.48); crest(g, w / 2, h * 0.13, h * 0.17, '#e2e0dd', '#23253f'), says(g, 'Admiral', w / 2, h * 0.31, w * 0.7, 'plain', h * 0.13, '#e2e0dd'), says(g, 'OUTLET', w / 2, h * 0.43, w * 0.6, 'plain', h * 0.08, '#e2e0dd'), kappa(g, w * 0.08, h * 0.57, w * 0.84, h * 0.22), says(g, 'OUTLET', w / 2, h * 0.88, w * 0.6, 'plain', h * 0.08, '#e2e0dd'); }
function summer(g, w, h) { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#e0962c'), f.addColorStop(1, '#c4452a'), (g.fillStyle = f), g.fillRect(0, 0, w, h); says(g, 'Admiral', w * 0.42, h * 0.16, w * 0.5, 'plain', h * 0.13, '#5a2414'), says(g, 'SUMMER', w * 0.24, h * 0.62, w * 0.36, 'plain', h * 0.09, '#fbf3dc'); for (const [x, y, s] of [[0.27, 0.36, 1], [0.72, 0.42, 1.25]]) { const X = w * x, Y = h * y, k = h * 0.12 * s; (g.fillStyle = '#ece8dc'), g.fillRect(X - k * 0.6, Y - k * 0.7, k * 1.2, k * 1.7), g.beginPath(), g.moveTo(X - k * 0.6, Y - k * 0.7), g.lineTo(X - k * 1.3, Y + k * 0.1), g.lineTo(X - k * 0.9, Y + k * 0.45), g.lineTo(X + k * 0.9, Y + k * 0.45), g.lineTo(X + k * 1.3, Y + k * 0.1), g.lineTo(X + k * 0.6, Y - k * 0.7), g.fill(); } blob(g, w * 0.42, h * 0.82, w * 0.15, h * 0.07, '#f0ece0', 0.2), says(g, '10€', w * 0.8, h * 0.82, w * 0.26, 'fat', h * 0.18, '#3a8a86'), says(g, '5€', w * 0.46, h * 0.44, w * 0.14, 'fat', h * 0.13, '#3a8a86'); }
const sport = {
  name: 'patision-galatsiou admiral', at: AT, seed: 12960, levels: 6, gf: 5, fh: 2.75, back: 0, first: 1, sun: true, paint: LEMON, slab: [0.25, 0xd0ccc2],
  ring: [[7.2, 26, 1], [7.6, 15.3, 1], [34.9, 15.4, 2], [34, 33.4, 2], [25.3, 32.8, 2], [25.4, 26.5, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, K: { wall: 0, from: [0, BACK], to: [9.2, BACK] }, end: { wall: 0, from: [9.2, BACK], to: [9.2, 0] } },
  storeys: { 0: [[10.71, 'blind']], 1: [[7, 'flats', { deep: 1.1 }], [27.3, 'blind']] },
  plain: [['N', 0, 7.6, -0.8, 5, 0, 0x8d9093], ['N', 7.6, 13, -0.8, 5, 0, 0xc9c2a8], ['N', 13, 21.7, -0.8, 5, 0, NIGHT], ['N', 21.7, null, 4.4, 5, 0, 0xb9b4aa], ['W', 0, 9.2, 4.4, 5, 0, 0xb9b4aa], ['W', 9.2, null, -0.8, 5, 0, 0xc6c1b6], ['K', 0, null, -0.8, 5, 0, NIGHT], ['end', 0, null, -0.8, 5, 0, 0x37363c]],
  panes: [['N', 0.8, 3.3, 0.1, 3, 0.05, BIG, SMALL], ['N', 4.3, 6.9, 0.1, 3, 0.05, BIG, SMALL], ['N', 9, 11.6, 0.6, 3.2, 0.05, DOOR], ['N', 15.8, 18.4, 0.15, 2.95, 0.05, BIG, CLOTHES], ['K', 3.1, 8.4, 0.1, 2.8, 0.05, BIG, CLOTHES, 2],
    ...YD.flatMap((y, k) => [['N', 7.2, 9.4, y, y + 2.65, 0.03, 1, 0, 1, k + 1], ['N', 9.9, 21.3, y, y + 2.65, 0.03, BALCONY, 0, 4, k + 1], ['W', 0.6, 6.2, y, y + 2.65, 0.03, BALCONY, 0, 2, k + 1], ...(k % 2 ? [['W', 7.4, 9.6, y, y + 2.65, 0.03, 1, 0, 1, k + 1]] : [])])],
  boxes: [
    ['N', 26.7, 27.3, -0.8, 4.42, -0.6, 0, 0xc9c6be], ['N', 21.4, 21.8, -0.8, 4.42, -0.2, 0.05, 0x55545a], ['W', 0, 0.6, -0.8, 4.42, -0.6, 0, 0xc9c6be], ['N', 13, 21.7, 3.05, 4.8, 0, 0.18, NIGHT], ['K', 0.6, 8.9, 2.95, 4.35, 0, 0.12, NIGHT],
    ['N', 0.3, 7.2, 3.4, 4.6, 0, 0.12, 0x9a9da0], ...YD.map((y) => ['N', 9.7, 21.5, y + 2.42, y + 2.72, 0, 0.07, ORANGE]), ...YD.map((y) => ['W', 0.4, 6.4, y + 2.42, y + 2.72, 0, 0.07, ORANGE]),
    // the way up to the flats
    ['N', 8.2, 12.8, -0.8, 0.5, 0, 1.5, 0xb4aea2],
    ...[[10.2, 1], [15.8, 2], [18.6, 3], [12.8, 0], [15.2, 4]].map(([u, k]) => ['N', u, u + 0.7, YD[k] + 1.85, YD[k] + 2.38, 0.08, 0.42, 0xdedcd6]),
    ['N', 21.6, 27.3, 18.75, 19.5, -0.2, 0.02, LEMON], ['W', 0, 10.71, 18.75, 19.5, -0.2, 0.02, LEMON],
  ],
  sweeps: [ledge([['N', 9.6], ['N', 21.6]], YD[1], 1.3, 0.2, 0xd6d3cb), ledge([['N', 7.2], ['N'], ['W', 10.4]], YD[0], 1.3, 0.2, 0xd6d3cb), ...YD.slice(2).map((y) => ledge([['N', 9.6], ['N', 21.6]], y, 1.3, 0.2, 0xd6d3cb)), ...YD.slice(1).map((y) => ledge([['W', 0.2], ['W', 6.5]], y, 1.3, 0.2, 0xd6d3cb)), ledge([['N', 9.6], ['N', 21.6]], 18.75, 1.3, 0.3, 0xd6d3cb), ledge([['W', 0.2], ['W', 6.5]], 18.75, 1.3, 0.3, 0xd6d3cb)],
  rails: [['N', 7.2, 28.55, 5.2, 0.85, 1.24, 'bars', 0xd6d4cc], ['W', -1.24, 10.4, 5.2, 0.85, 1.24, 'bars', 0xd6d4cc], ...YD.slice(1).flatMap((y) => [['N', 9.6, 21.6, y + 0.2, 0.85, 1.24, 'bars', 0xd6d4cc], ['W', 0.2, 6.5, y + 0.2, 0.85, 1.24, 'bars', 0xd6d4cc]]), ['N', 8.2, 12.8, 0.5, 0.9, 1.45, 'bars', 0x8f9294]],
  floors: [['W', [[0, 0], [9.2, 0], [9.2, BACK], [0, BACK]], 4.4, false, 0xaaa69e]],
  cloths: [['W', 0.3, 6.4, YD[3] + 2.6, 0.12, 1.75, 0x1f8f6c, 1.15], ['W', 0.3, 6.4, YD[2] + 2.6, 0.12, 1.75, 0x1f8f6c, 1.15], ['W', 0.3, 6.4, YD[0] + 2.6, 0.12, 1.75, 0x1f8f6c, 1.15], ['W', 6.8, 10.4, YD[0] + 2.3, 1.2, 0.9, 0x1c8a68], ['N', 0.4, 6.8, 4.75, 1.4, 0.9, 0xc9c6bc]],
  hedges: [['N', 14.5, 21, 3.2, 0.75]],
  boards: [['N', 13.05, 21.65, 3.07, 4.78, 0.2, 'admiral', 0.4], ['K', 0.65, 8.85, 2.97, 4.33, 0.14, 'admiral', 0.4], ['N', 13.15, 15.4, 0.1, 3, 0.06, 'panels', 0.25], ['N', 18.7, 21.35, 0.4, 3, 0.06, 'summer', 0.25], ['K', 0.9, 2.9, 0.1, 2.85, 0.06, 'bazaar', 0.3], ['N', 0.9, 3.6, 3.65, 4.35, 0.14, 'lottery', 0.3], ['end', 0.6, 5, 0.6, 4, 0.05, 'dark']],
  pictures: kept({ admiral: [680, 135, admiral], panels: [170, 220, panels], summer: [240, 230, summer], bazaar: [130, 185, (g, w, h) => { ground(g, w, h, '#b81f30'); ['BA', 'ZA', 'AR'].forEach((t, k) => says(g, t, w * 0.42, h * (0.2 + 0.2 * k), w * 0.66, 'plain', h * 0.21, '#efe6e2')), says(g, 'Admiral', w / 2, h * 0.87, w * 0.7, 'plain', h * 0.09, '#efe6e2'); }], lottery: [240, 62, (g, w, h) => { ground(g, w, h, '#2fa3c4'); blob(g, w * 0.2, h * 0.5, 9, 9, '#1c3f7a'); for (const [x, y] of [[-14, -14], [14, -14], [-14, 14], [14, 14]]) blob(g, w * 0.2 + x, h * 0.5 + y, 9, 7, '#1c3f7a', Math.sign(x * y) * 0.7); says(g, 'οπαπ', w * 0.64, h * 0.5, w * 0.5, 'round', h * 0.56, '#e9f2f4'); }],
    dark: [200, 150, (g, w, h) => { ground(g, w, h, '#37363c'); says(g, 'OUTLET', w * 0.5, h * 0.4, w * 0.7, 'plain', h * 0.2, '#6a686e'); const r = dice(8); (g.strokeStyle = '#8f98a8'), (g.lineWidth = 2.5); for (let k = 0; k < 5; k++) { const x = w * (0.1 + k * 0.17); g.beginPath(), g.moveTo(x, h * 0.75), g.quadraticCurveTo(x + 10, h * (0.55 + 0.2 * r()), x + 20, h * 0.78), g.quadraticCurveTo(x + 4, h * 0.92, x + 26, h * 0.7), g.stroke(); } }] }),
  glows: [['N', 17.1, 1.4, 3, 2.4, 2.3, 2.1], ['K', 5.6, 1.6, 3.6, 2.4, 2.3, 2.1], ['N', 5, 1.3, 2.6, 1.6, 2, 2.2]],
};

// ---- Attica Bank: raw concrete with white parapets, offices with signs over a deep arcade
const RAW = 0x9c8f82, PALE = 0xd2d0c9, NAVY = 0x232a5c, YB = [0, 1, 2, 3].map((k) => 7.1 + 2.9 * k), HALL = -4.1;
const swirl = (g, x, y, r) => { ['#c93a34', '#e08a2c', '#d9c23a', '#5aa04a', '#3a9aa0', '#3a5aa0', '#7a4a94', '#c43a70'].forEach((c, k) => { g.save(), g.translate(x, y), g.rotate((k * Math.PI) / 4), (g.fillStyle = c), g.beginPath(), g.moveTo(r * 0.28, 0), g.quadraticCurveTo(r * 0.8, -r * 0.1, r, r * 0.55), g.quadraticCurveTo(r * 0.6, r * 0.2, r * 0.24, r * 0.24), g.fill(), g.restore(); }); };
function play(g, w, h) { ground(g, w, h, '#c3d3cb'); (g.fillStyle = '#d6dfd9'), g.fillRect(0, 0, w, h * 0.42), (g.fillStyle = '#8f9a96'), g.fillRect(0, h * 0.42, w, 3); swirl(g, w * 0.17, h * 0.2, h * 0.14), swirl(g, w * 0.83, h * 0.2, h * 0.14), says(g, 'play', w * 0.5, h * 0.2, w * 0.4, 'round', h * 0.24, '#3a5a8a'), swirl(g, w * 0.44, h * 0.73, h * 0.24), swirl(g, w * 0.86, h * 0.73, h * 0.23); (g.fillStyle = '#3f4a4c'), g.fillRect(w * 0.03, h * 0.47, w * 0.22, h * 0.5), (g.fillStyle = '#a88ac0'), g.fillRect(w * 0.06, h * 0.55, w * 0.16, h * 0.2), says(g, 'ΤΖΟΚΕΡ', w * 0.14, h * 0.65, w * 0.14, 'plain', h * 0.06, '#fff'), (g.fillStyle = '#3f4a4c'), g.fillRect(w * 0.6, h * 0.47, w * 0.1, h * 0.53); }
function arches(g, w, h) { ground(g, w, h, '#d6cfc2'); for (const [x, a] of [[0.08, 0.34], [0.72, 0.2]]) { const X = w * x, W = w * a, r = h * 0.2; (g.fillStyle = '#55606a'), g.beginPath(), g.moveTo(X, h * 0.38), g.quadraticCurveTo(X + W / 2, h * 0.38 - r * 1.3, X + W, h * 0.38), g.fill(), (g.fillStyle = '#1d1c1e'), g.fillRect(X, h * 0.38, W, h * 0.1), says(g, 'celestino', X + W / 2, h * 0.43, W * 0.8, 'thin', h * 0.06, '#c9c4bc'), (g.fillStyle = '#c9b48a'), g.fillRect(X, h * 0.48, W, h * 0.5), (g.fillStyle = '#4a3f38'); for (let q = X + 8; q < X + W - 12; q += 15) g.fillRect(q, h * 0.6, 11, h * 0.24); (g.fillStyle = '#e8e2d4'), g.fillRect(X, h * 0.94, W, h * 0.04), (g.strokeStyle = '#2a2826'), (g.lineWidth = 3), g.strokeRect(X, h * 0.48, W, h * 0.5); } (g.fillStyle = '#4f4840'), g.fillRect(w * 0.49, h * 0.48, w * 0.15, h * 0.52), says(g, 'celestino', w * 0.565, h * 0.41, w * 0.18, 'thin', h * 0.07, '#6a6258'); }
function atticaBand(g, w, h) { ground(g, w, h, '#232a5c'); (g.fillStyle = '#e6e8ee'), g.fillRect(w * 0.3, h * 0.12, h * 0.62, h * 0.76), (g.fillStyle = '#232a5c'), g.beginPath(), g.moveTo(w * 0.3 + h * 0.1, h * 0.88), g.lineTo(w * 0.3 + h * 0.5, h * 0.2), g.lineTo(w * 0.3 + h * 0.5, h * 0.88), g.fill(), says(g, 'attica bank', w * 0.3 + h * 2.9, h * 0.52, h * 4, 'plain', h * 0.66, '#e6e8ee', 500); }
const glassy = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4f6660'), f.addColorStop(1, '#2f3f3c'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(200,215,205,.14)'), g.fillRect(0, 0, w, h * 0.35), (g.fillStyle = '#23292a'), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4); };
const branch = (g, w, h) => { ground(g, w, h, '#59605f'); (g.fillStyle = '#343c3e'); for (const x of [0.03, 0.36, 0.69]) g.fillRect(w * x, h * 0.04, w * 0.28, h * 0.92); for (const [x, c] of [[0.09, '#4f9a94'], [0.75, '#b9c9cc']]) (g.fillStyle = '#e4e6e4'), g.fillRect(w * x, h * 0.2, w * 0.16, h * 0.36), (g.fillStyle = c), g.fillRect(w * x + 3, h * 0.22, w * 0.16 - 6, h * 0.18), (g.fillStyle = '#c9843a'), g.fillRect(w * x + 3, h * 0.47, w * 0.1, 4); (g.fillStyle = '#d9c930'), g.fillRect(w * 0.46, h * 0.3, w * 0.08, h * 0.09), (g.fillStyle = '#3a4a9a'), g.fillRect(w * 0.03, h * 0.7, w * 0.28, h * 0.07), g.fillRect(w * 0.69, h * 0.7, w * 0.28, h * 0.07); };
const offices = (g, w, h) => { ground(g, w, h, '#c9c7c0'); for (let k = 0; k < 4; k++) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#7d8a8c'), f.addColorStop(1, '#a9aca6'), (g.fillStyle = f), g.fillRect(4 + (k * w) / 4, 5, w / 4 - 7, h - 10), (g.fillStyle = 'rgba(225,225,215,.55)'), g.fillRect(4 + (k * w) / 4, 5, (w / 4 - 7) * [0.3, 1, 0.5, 0.2][k], h - 10); } };
const POSTS = [0.2, 6.6, 12.9, 19.2, 25.7];
const attica = {
  name: 'patision-galatsiou attica', at: AT, seed: 24218, levels: 5, gf: 7.1, fh: 2.9, back: 1, first: 9, sun: true, paint: RAW,
  ring: [[-29.9, -0.9, 1], [-23.7, 0.7, 1], [-13.9, 1, 1], [-14, 6.3, 1], [-9.8, 6.7, 1], [-10.2, 33.3, 1], [-15.1, 33.2, 1], [-15.1, 36.7, 1], [-17.5, 36.6, 2], [-17.4, 37.8, 1], [-31.6, 37.4, 2], [-31.4, 36.8, 0], [-31, 23.8, 2], [-24, 24.1, 2], [-24, 25.5, 2], [-21.2, 25.5, 2], [-21.2, 16.3, 2], [-22.6, 16.3, 2], [-22.6, 13.1, 2], [-21.1, 13.3, 2], [-20.9, 10, 2], [-23.3, 10.1, 2], [-23.2, 11.2, 2], [-29.3, 11.2, 2], [-29.3, 10.2, 2], [-30.2, 10.2, 0]],
  frames: { M: { wall: 0 }, N: { wall: 1 }, V: { wall: 2 }, U: { wall: 3 }, E: { wall: 4 }, K: { wall: 4, from: [0, HALL], to: [26.6, HALL] }, end: { wall: 4, from: [0, 0], to: [0, HALL] } },
  storeys: { 0: [[6.4, 'blind']], 1: [[9.8, 'blind']], 2: [[5.3, 'blind']], 3: [[4.22, 'blind']], 4: [[26.6, 'blind']] },
  plain: [['E', 0, null, 4.2, 7.1, 0, RAW], ['U', 0, null, 4.2, 7.1, 0, RAW], ['V', 0, null, -0.8, 7.1, 0, PALE], ['N', 0, null, -0.8, 7.1, 0, PALE], ['M', 0, null, -0.8, 7.1, 0, 0xb9b06a], ['K', 0, 19.2, -0.8, 4.4, 0, 0x5a5a4c], ['K', 19.2, null, -0.8, 4.4, 0, PALE], ['end', 0, null, -0.8, 4.4, 0, 0x8f8478]],
  panes: [['K', 16, 18.6, 0, 2.6, 0.05, DOOR], ['M', 0.8, 5.4, 0, 2.7, 0.05, BIG, SMALL],
    ...YB.slice(0, 3).flatMap((y, k) => [['E', 0.8, 25.8, y, y + 2.75, 0.03, BALCONY, 0, 8, k + 1], ['V', 0.5, 4.8, y, y + 2.75, 0.03, BALCONY, 0, 1, k + 1], ['N', 0.6, 9.4, y, y + 2.75, 0.03, BALCONY, 0, 3, k + 1], ['M', 0.6, 5.8, y, y + 2.75, 0.03, BALCONY, 0, 2, k + 1]])],
  boxes: [
    ...POSTS.map((u) => ['E', u, u + 0.7, -0.8, 4.22, -0.7, 0.02, 0xa1968a]), ...POSTS.map((u) => ['E', u, u + 0.7, 4.22, 7, 0, 0.12, 0xa69b8f]), ['U', 3.6, 4.22, -0.8, 4.4, -0.3, 0.05, 0xa1968a], ['E', 0, 26.6, 4.2, 5.5, 0, 0.08, 0x96897c],
    ...[1.3, 2.6].flatMap((u) => [['U', u, u + 0.05, 5, 15.8, 0, 0.02, 0x7d7268]]), ...YB.slice(1).map((y) => ['U', 0, 4.22, y, y + 0.06, 0, 0.02, 0x7d7268]),
    // the bank: a blue band all round, and pillars of the white wall
    ['K', 19.3, 26.6, 2.85, 3.4, 0, 0.16, NAVY], ['V', 0, 5.4, 2.85, 3.4, 0, 0.16, NAVY], ['N', -0.16, 9.8, 2.85, 3.4, 0, 0.16, NAVY],
    ['E', 6, 6.6, 5.5, 6.1, 0.08, 0.45, 0xd6d4cd], ['E', 18.5, 19.1, 5.6, 6.2, 0.08, 0.45, 0xd6d4cd],
  ],
  sweeps: [
    ...YB.flatMap((y) => [ledge([['E', -0.4], ['E', 26.5]], y, 1.45, 0.5, 0xcfccc4), ledge([['V', 0.1], ['V'], ['N', 9.7]], y, 1.35, 0.5, 0xc6bfae), ledge([['M', 0.1], ['M', 6.2]], y, 1.3, 0.5, 0xc6bfae)]),
    { path: [['V', 0.1], ['V'], ['N', 9.7]], col: 0xa1968a, profile: [[0, 4.75], [1.1, 4.8], [1.15, 5.7], [0, 5.75]] },
  ],
  rails: YB.flatMap((y) => [['E', -0.4, 26.5, y + 0.5, 0.5, 1.4, 'plain', 0x43475a], ['V', 0.1, 6.65, y + 0.5, 0.5, 1.3, 'plain', 0x4a4d58], ['N', -1.3, 9.7, y + 0.5, 0.5, 1.3, 'plain', 0x4a4d58], ['M', 0.1, 6.2, y + 0.5, 0.45, 1.25, 'plain', 0x4a4d58]]),
  floors: [['E', [[0, 0], [26.6, 0], [26.6, HALL], [0, HALL]], 4.2, false, 0x8f867c]],
  cloths: [['E', 6, 19.4, YB[1] + 2.7, 1.45, 1.2, 0xcfcbbd], ['E', 2, 19.4, YB[2] + 2.7, 1.45, 1.1, 0xcfcbbd]],
  boards: [['K', 2, 9.7, 0.05, 4.1, 0.06, 'play', 0.35], ['K', 9.9, 15.7, 0, 4.1, 0.06, 'arches', 0.3], ['K', 19.8, 22.6, 0.15, 2.75, 0.06, 'branch', 0.35], ['K', 23.4, 26.3, 0.15, 2.75, 0.06, 'branch', 0.35], ['V', 0.8, 4.7, 0.15, 2.75, 0.06, 'branch', 0.35], ['N', 0.9, 4.4, 0.4, 2.7, 0.06, 'glassy', 0.1], ['N', 5.3, 9, 0.4, 2.7, 0.06, 'glassy', 0.1],
    ['K', 20, 22.6, 3.5, 4.15, 0.05, 'glassy'], ['K', 23.4, 26.3, 3.5, 4.15, 0.05, 'glassy'], ['V', 0.8, 4.7, 3.5, 4.7, 0.05, 'glassy'], ['N', 0.9, 4.4, 3.5, 4.7, 0.05, 'glassy'], ['N', 5.3, 9, 3.5, 4.7, 0.05, 'glassy'], ['K', 19.3, 26.6, 2.87, 3.38, 0.18, 'band', 0.5], ['V', 0, 5.2, 2.87, 3.38, 0.18, 'bandShort', 0.5], ['N', 0, 7.3, 2.87, 3.38, 0.18, 'band', 0.5],
    ...POSTS.slice(0, 4).map((u) => ['E', u + 0.9, u + 6, 5.65, 6.95, 0.06, 'offices', 0.1]), ['E', 1.5, 5.4, 4.5, 5.45, 0.14, 'lessons'], ['E', 9.9, 12.5, 4.75, 5.4, 0.14, 'eyes'], ['E', 13.2, 18.8, 4.45, 5.45, 0.16, 'costs'], ['E', 20.6, 24.8, 4.75, 5.4, 0.14, 'ballet'], ['U', 0.3, 3.9, 4.9, 5.5, 0.06, 'rhythm'], ['V', 0.3, 6.1, 4.95, 5.5, 1.18, 'gym'], ['N', -0.9, 6, 4.95, 5.5, 1.18, 'dance'], ['N', -1.1, 0.9, 5.75, 7.5, 1.5, 'school'], ['V', 4.4, 6.4, 5.75, 7.5, 1.5, 'school'],
    ['M', 0.4, 5.8, 3, 4.5, 0.08, 'parking', 0.2]],
  pictures: kept({ play: [460, 240, play], arches: [360, 250, arches], branch: [250, 230, branch], glassy: [120, 80, glassy], band: [560, 40, atticaBand], bandShort: [400, 40, atticaBand], offices: [220, 60, offices],
    lessons: [230, 58, (g, w, h) => { ground(g, w, h, '#d6d4cd'); blob(g, 24, h * 0.5, 15, 15, '#e3c23a'), says(g, '2L', w * 0.3, h * 0.52, 60, 'fat', h * 0.72, '#b8342c'), says(g, 'HAPPY TO LEARN', w * 0.7, h * 0.32, w * 0.5, 'plain', 13, '#b8605a'), says(g, 'ΚΕΝΤΡΟ ΞΕΝΩΝ ΓΛΩΣΣΩΝ', w * 0.7, h * 0.66, w * 0.5, 'plain', 11, '#6a5a5a'); }],
    eyes: plate(170, 44, '#d9d8d3', [['ΟΦΘΑΛΜΟΛΟΓΙΚΟ', 0.32, 'plain', 16, '#2b3350'], ['ΙΑΤΡΕΙΟ', 0.72, 'plain', 16, '#2b3350']]), costs: [380, 70, (g, w, h) => { ground(g, w, h, '#3b3c36'); (g.strokeStyle = '#8f8f5a'), (g.lineWidth = 3), g.strokeRect(3, 3, w - 6, h - 6); says(g, 'ΚΟΙΝΟΧΡΗΣΤΑ ΠΟΛΥΚΑΤΟΙΚΙΩΝ', w * 0.56, h * 0.3, w * 0.8, 'tight', 28, '#d3cd6a'), says(g, 'απολυμάνσεις · αποφράξεις', w * 0.54, h * 0.6, w * 0.6, 'plain', 15, '#c9c7b4'), says(g, 'συντηρήσεις καυστήρος - λέβητος', w * 0.54, h * 0.82, w * 0.66, 'plain', 14, '#c9c7b4'), says(g, 'ΔΠ', w * 0.08, h * 0.5, 40, 'tight', 30, '#d3cd6a'); }],
    ballet: plate(280, 44, '#d9dad6', [['ΣΧΟΛΗ ΜΠΑΛΛΕΤΟΥ', 0.54, 'didot', 27, '#1f7a68']]), rhythm: plate(220, 38, '#cfd0ca', [['ΡΥΘΜΙΚΗ', 0.54, 'didot', 26, '#1f7a68']]), gym: plate(340, 36, '#d9dad6', [['ΓΥΜΝΑΣΤΙΚΗ  για κυρίες', 0.54, 'didot', 26, '#1f7a68']]), dance: plate(400, 36, '#d9dad6', [['ΜΠΑΛΛΕΤΟ - ΡΥΘΜΙΚΗ - ΓΥΜΝΑΣΤΙΚΗ', 0.54, 'didot', 24, '#1f7a68']]),
    school: [130, 114, (g, w, h) => { ground(g, w, h, '#1c7f68'); blob(g, w / 2, h / 2, 42, 42, '#d9e0da'), (g.strokeStyle = '#1c7f68'), (g.lineWidth = 4), (g.lineCap = 'round'); const l = (...p) => (g.beginPath(), p.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](w / 2 + x, h / 2 + y)), g.stroke()); l([-26, 6], [0, -4], [22, -22]), l([0, -4], [4, 26]), l([0, -4], [-14, -24]), l([2, 12], [24, 16]); says(g, 'ΣΧΟΛΗ ΚΛΑΣΙΚΟΥ ΧΟΡΟΥ', w / 2, 8, w * 0.92, 'plain', 10, '#e6eee8'); }],
    parking: [260, 74, (g, w, h) => { ground(g, w, h, '#bdbb70'); (g.fillStyle = '#26282a'), g.fillRect(w * 0.76, 6, 54, h - 12), says(g, 'P', w * 0.76 + 27, h * 0.54, 50, 'plain', 52, '#e9e8d8'), says(g, 'parking', w * 0.38, h * 0.3, w * 0.6, 'comic', 28, '#3a5a34'), says(g, 'ΑΝΟΙΚΤΑ 24 ΩΡΕΣ', w * 0.38, h * 0.7, w * 0.6, 'plain', 17, '#a83a2c'); }] }),
  glows: [['K', 6, 1.6, 3.4, 2, 2.3, 2.2], ['K', 12, 1.6, 3, 2.5, 2.1, 1.5], ['K', 23, 1.6, 3.4, 2, 2.2, 2.4], ['V', 2.7, 1.4, 3, 2, 2.2, 2.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_8': { 17697: optika }, '18_9': { 12960: sport, 24218: attica } };
