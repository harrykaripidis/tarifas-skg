// Αγίου Κωνσταντίνου with Ακομινάτου. Measured on Mapillary 521691596026581, 742315797146837, 163797982693129, 529201791927002, 1385746348501496, 128598656206775, 475087921079112, 568813044419564, 1820890804772342 and 317312160529481 (April 2022).
// Three of the houses stand on pillars, and their arcades go on in the line of the walls behind: that is why those ground floors have frames of their own.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-1043, -1052];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 2); };
/** Loops that look like a tag and spell nothing. */
const tag = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h * 0.6);
  const n = Math.max(3, Math.round(w / h / 0.5)); for (let k = 0; k < n; k++) { const a = x + (w * (k + 0.2)) / n, b = x + (w * (k + 1)) / n; g.bezierCurveTo(a, y - h * 0.2 * r(), b, y + h * 1.2 * r(), b - (w / n) * 0.3 * r(), y + h * (0.3 + 0.6 * r())); } g.stroke();
};
/** Fat letters of a mural, again without a word in them. */
const fat = (g, x, y, w, h, n, col, edge, seed) => { const r = dice(seed); for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = (w / n) * 0.93; g.beginPath(), g.moveTo(a, y + h * 0.15 * r()), g.lineTo(a + b, y + h * 0.12 * r()), g.lineTo(a + b * (0.6 + 0.4 * r()), y + h * 0.5), g.lineTo(a + b, y + h * (0.85 + 0.15 * r())), g.lineTo(a + b * 0.1, y + h), g.lineTo(a + b * 0.3 * r(), y + h * 0.5), g.closePath(), (g.fillStyle = col), g.fill(), (g.strokeStyle = edge), (g.lineWidth = 4), g.stroke(), g.beginPath(), g.moveTo(a + b * 0.35, y + h * 0.35), g.lineTo(a + b * 0.65, y + h * 0.38), g.stroke(); } };
const blocks = (g, w, h, col, joint) => { ground(g, w, h, col), (g.fillStyle = joint); for (let k = 0; k < 4; k++) { g.fillRect(0, (h * k) / 4, w, 2); for (let x = (k % 2) * 32; x < w; x += 64) g.fillRect(x, (h * k) / 4, 2, h / 4); } };
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let a = x; a < x + w - h; a += h * 0.85) { g.fillRect(a, y, h * 0.16, h), g.fillRect(a, y + h * 0.42 * Math.round(2 * r()), h * 0.6, h * 0.16); if (r() > 0.4) g.fillRect(a + h * 0.45, y, h * 0.16, h); } };

function bezk(g, w, h) { blocks(g, w, h, '#d9d2c4', '#b3aa9a'), fat(g, w * 0.09, h * 0.12, w * 0.91, h * 0.72, 5, '#d98a35', '#5b4630', 5), tag(g, 2, h * 0.1, w * 0.08, h * 0.2, '#555', 3, 2); }
function loops(g, w, h) { blocks(g, w, h, '#d9d2c4', '#b3aa9a'), fat(g, 0, h * 0.15, w * 0.2, h * 0.7, 1, '#d98a35', '#5b4630', 9), tag(g, w * 0.2, h * 0.1, w * 0.33, h * 0.5, '#26262a', 11, 6), tag(g, w * 0.56, h * 0.12, w * 0.4, h * 0.6, '#3a3a3e', 23, 5), tag(g, w * 0.3, h * 0.74, w * 0.5, h * 0.14, '#a8405a', 31, 2); }
function redBall(g, w, h) {
  blocks(g, w, h, '#a9a59c', '#7f7b74'), fat(g, 0, h * 0.1, w * 0.5, h * 0.7, 3, '#8fa9ad', '#2b7f9c', 41), (g.fillStyle = '#b3262b'), g.beginPath(), g.ellipse(w * 0.72, h * 0.5, w * 0.14, h * 0.44, 0, 0, 7), g.fill(), (g.strokeStyle = '#2b2326'), (g.lineWidth = 4), g.stroke();
  (g.fillStyle = '#a9b9b8'), g.beginPath(), g.arc(w * 0.73, h * 0.45, h * 0.15, 0, 7), g.fill();
}
function blueLines(g, w, h) { blocks(g, w, h, '#a9a59c', '#7f7b74'), fat(g, w * 0.02, h * 0.15, w * 0.8, h * 0.6, 5, '#b2b3ae', '#2b7f9c', 57), tag(g, w * 0.84, h * 0.6, w * 0.14, h * 0.25, '#4b4b4b', 5, 2); }
const shutters = (open) => (g, w, h) => {
  ground(g, w, h, '#c4ab80'), (g.fillStyle = '#201d1b'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.92);
  const a = open ? 0.22 : 0.39; for (const x of [0.1, 0.9 - a]) slats(g, w * x, h * 0.05, w * a, h * 0.92, '#a8743a', '#6b4520', 6), (g.fillStyle = '#8a5d2e'), g.fillRect(w * x, h * 0.48, w * a, h * 0.04);
};
function oldDoor(g, w, h) { ground(g, w, h, '#8b9490'), (g.fillStyle = '#5d6462'), g.fillRect(w * 0.48, 0, 4, h), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), tag(g, w * 0.1, h * 0.15, w * 0.8, h * 0.13, '#25282b', 7, 3), tag(g, w * 0.12, h * 0.42, w * 0.76, h * 0.3, '#dfe4e0', 13, 3), tag(g, w * 0.2, h * 0.5, w * 0.6, h * 0.35, '#3b3f42', 19, 2); }
function reeds(g, w, h) { ground(g, w, h, '#6a4531'); const r = dice(3); for (let x = 0; x < w; x += 4) (g.fillStyle = ['#3e2a20', '#8a5f42', '#a4532e'][Math.floor(3 * r())]), g.fillRect(x, 0, 2, h); (g.fillStyle = '#2f211b'); for (const y of [0, 0.33, 0.66, 0.97]) g.fillRect(0, h * y, w, 4); g.fillRect(w * 0.5, 0, 5, h); }

const WHITE = 0xe9e4d8, SAND = 0xcdb88f, STONE = 0xb9b2a3, FRAME = 0xc9b388;
const plaque = plate(140, 70, '#23479a', [['ΑΓΙΟΥ', 0.32, 'plain', 21, '#eef0f4'], ['ΚΩΝΣΤΑΝΤΙΝΟΥ', 0.68, 'plain', 21, '#eef0f4']]);
const old = {
  name: 'konstantinou-akominatou old', at: AT, seed: 22208, levels: 2, gf: 5.4, fh: 4.6, back: 0, first: 9, paint: WHITE, slab: [0.15, 0xcfc4ae],
  ring: [[20.9, -2.5, 1], [5, -6.2, 1], [8.6, -21.5, 2], [24.5, -17.8, 0]],
  frames: { K: { wall: 0 }, L: { wall: 1 } },
  storeys: { 0: [[16.33, 'blind']], 1: [[15.74, 'blind', { tint: SAND }]], 2: [[16.31, 'blind']] },
  plain: [['K', 0, null, -0.8, 5.4, 0, WHITE, 0.25], ['L', 0, null, -0.8, 5.4, 0, SAND, 0.45]],
  boxes: [
    ['K', 0, 12.9, 1.72, 1.86, 0, 0.12, STONE], ['L', 1.6, 15.74, 1.72, 1.86, 0, 0.12, STONE],
    ...[1.3, 4.9, 10.1].flatMap((u) => [['K', u - 0.14, u + 1.24, 2.35, 4.9, 0, 0.05, FRAME], ['K', u, u + 1.1, 2.45, 4.76, 0.05, 0.08, 0xb4b8b8]]),
    ['K', 7.35, 8.85, 1.86, 4.95, 0, 0.05, FRAME], ['K', 7.5, 8.7, 1.86, 4.8, 0.05, 0.08, 0x6b3f36],
    ['K', 6.3, 10, 5.42, 5.6, 0, 1.05, 0xcdbd9c], ...[6.7, 8, 9.3].map((u) => ['K', u, u + 0.25, 4.95, 5.42, 0, 0.7, 0xbca985]),
    ['K', 12.84, 12.96, 0, 9.9, 0, 0.12, 0x6f665c], ['K', 13.3, 15.2, 3.05, 3.3, 0, 0.7, 0xb7ab98], ['K', 13.6, 14.9, 3.4, 4.3, 0, 0.05, 0x4a4b49],
    ['K', -0.25, 16.33, 9.85, 10.12, 0, 0.35, 0x6d5444], ['L', 0, 15.74, 9.86, 10.11, 0, 0.35, 0x6d5444],
    ...[3.2, 7.8, 12.4].map((u) => ['L', u, u + 1.3, 2.3, 4.8, 0, 0.05, 0x47302a]),
    ['L', -3.7, 0, -0.8, 2.6, -0.3, -0.1, 0x5b3d2d], ['L', 0, 0.5, -0.8, 2.9, 0, 0.2, 0xa99d86],
  ],
  panes: [], floors: [], cloths: [], glows: [],
  rails: [['K', 6.35, 9.95, 5.6, 1, 1, 'ornate', 0x2b2927], ['K', 6.6, 16.2, -0.1, 0.95, 3.9, 'bars', 0x2b2b2b]],
  boards: [['K', 0, 6.45, 0, 1.72, 0.06, 'bezk'], ['K', 6.45, 12.84, 0, 1.72, 0.06, 'loops'], ['L', 1.6, 8.6, 0, 1.72, 0.06, 'redBall'], ['L', 8.6, 15.74, 0, 1.72, 0.06, 'blueLines'],
    ['K', 1.2, 2.5, 6.4, 8.8, 0.05, 'half'], ['K', 4.8, 6.1, 6.4, 8.8, 0.05, 'half'], ['K', 7.45, 8.75, 5.62, 8.8, 0.05, 'half'], ['K', 10, 11.3, 6.4, 8.8, 0.05, 'shut'], ['K', 13.6, 14.9, 6.4, 8.6, 0.05, 'shut'],
    ...[3.2, 7.8, 12.4].map((u) => ['L', u, u + 1.3, 6.4, 8.8, 0.05, 'shut']), ['K', 13.6, 14.9, 0.05, 3.05, 0.06, 'oldDoor'], ['K', 0.25, 0.95, 3.2, 3.55, 0.05, 'plaque'], ['L', -3.7, 0, 0, 2.5, -0.06, 'reeds']],
  pictures: { bezk: [520, 140, bezk], loops: [520, 140, loops], redBall: [540, 132, redBall], blueLines: [540, 130, blueLines], half: [90, 165, shutters(true)], shut: [90, 165, shutters(false)], oldDoor: [130, 300, oldDoor], plaque, reeds: [260, 176, reeds] },
  // Evergreens in the photos: the mulberries of the game stand bare for part of the year.
  street: [['orange', 'L', 3.1, 1.3, 1.2], ['orange', 'L', 7.7, 1.3, 1.25], ['lamp', 'K', 6.3, 3.6], ['bollard', 'K', 5.1, 4], ['bollard', 'K', 3.4, 4]],
};

const RED = '#b8232b', ROSE = 0xcbb5a0, CREAM = 0xd3c9b2, DUST = 0xb9ab98;
function toshibaWall(g, w, h) { ground(g, w, h, '#4a4746'), (g.fillStyle = RED), g.fillRect(w * 0.12, h * 0.36, w * 0.78, h * 0.22), says(g, 'TOSHIBA', w * 0.51, h * 0.43, w * 0.5, 'plain', h * 0.09, '#f3eeee'), strokes(g, w * 0.2, h * 0.51, w * 0.6, h * 0.03, '#e9d5d5', 5), (g.fillStyle = '#2f2d2d'), g.fillRect(w * 0.12, h * 0.58, w * 0.78, h * 0.18), strokes(g, w * 0.2, h * 0.63, w * 0.45, h * 0.05, '#d8d4d0', 8); }
function toshibaDoor(g, w, h) { ground(g, w, h, RED), slats(g, w * 0.13, h * 0.3, w * 0.74, h * 0.7, '#9a9c9d', '#74777a', 6), says(g, 'TOSHIBA', w * 0.5, h * 0.12, w * 0.7, 'plain', h * 0.1, '#f3eeee'), strokes(g, w * 0.3, h * 0.33, w * 0.4, h * 0.05, '#3a3a3c', 3), tag(g, w * 0.3, h * 0.55, w * 0.4, h * 0.2, '#3b5b86', 9, 4); }
function bars(g, w, h) { ground(g, w, h, '#a89a72'), (g.fillStyle = '#37312a'), g.fillRect(w * 0.05, h * 0.08, w * 0.9, h * 0.24), g.fillRect(w * 0.05, h * 0.38, w * 0.9, h * 0.62), (g.strokeStyle = '#a5865a'), (g.lineWidth = 3), g.beginPath(); for (let x = 0.08; x < 0.95; x += 0.07) g.moveTo(w * x, h * 0.38), g.lineTo(w * x, h); for (const y of [0.4, 0.68, 0.97]) g.moveTo(w * 0.05, h * y), g.lineTo(w * 0.95, h * y); g.stroke(), (g.fillStyle = '#d6d4cc'), g.fillRect(w * 0.3, h * 0.12, w * 0.32, h * 0.13), (g.fillStyle = '#66655f'), g.beginPath(), g.arc(w * 0.4, h * 0.185, h * 0.05, 0, 7), g.fill(); }
/** The electronics shop: pale ribbed metal above, black shutters full of paint below. */
const ribs = (n, seed, at) => (g, w, h) => {
  ground(g, w, h, '#cfc6b0'), (g.fillStyle = '#b7ad97'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 1.5, h * 0.55);
  (g.strokeStyle = '#b02f2b'), (g.lineWidth = 5), g.strokeRect(w * at, h * 0.4, h * 0.08, h * 0.05), says(g, 'ΗΛΕΚΤΡΟΝΙΚΑ', w * at + h * 0.42, h * 0.387, h * 0.58, 'plain', h * 0.045, '#b5443c'), strokes(g, w * at + h * 0.13, h * 0.43, h * 0.7, h * 0.055, '#2a2726', seed + 4);
  (g.fillStyle = '#26262a'), g.fillRect(0, h * 0.55, w, h * 0.45); const b = w / n, cols = ['#c9cf3e', '#8a4a9e', '#d8dcdc', '#b85a78', '#5f8f9f'];
  for (let k = 0; k < n; k++) slats(g, b * k + 8, h * 0.58, b - 16, h * 0.42, '#8a908f', '#666c6c', 6), tag(g, b * k + 14, h * 0.62, b - 28, h * 0.17, cols[(k + seed) % 5], seed + k * 7, 5), tag(g, b * k + 14, h * 0.8, b - 28, h * 0.13, cols[(k + seed + 2) % 5], seed + k * 5 + 1, 3);
};
function epirus(g, w, h) { ground(g, w, h, '#8f8a7e'), (g.fillStyle = '#3d3c39'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.27), slats(g, w * 0.06, h * 0.46, w * 0.88, h * 0.54, '#a9b0ae', '#808685', 6), (g.fillStyle = '#e6e0d6'), g.fillRect(0, h * 0.34, w, h * 0.11), says(g, 'ΗΠΕΙΡΟΣ', w * 0.42, h * 0.395, w * 0.7, 'plain', h * 0.075, '#b3262b'), (g.fillStyle = '#c62f33'), g.beginPath(), g.ellipse(w * 0.5, h * 0.78, w * 0.26, h * 0.13, 0, 0, 7), g.fill(), tag(g, w * 0.3, h * 0.6, w * 0.4, h * 0.25, '#c62f33', 5, 9); }
function redPost(g, w, h) { ground(g, w, h, RED), (g.fillStyle = '#4a4848'), g.fillRect(0, h * 0.42, w, h * 0.34), g.save(), g.translate(w * 0.5, h * 0.59), g.rotate(-Math.PI / 2); for (const k of [-1, 0, 1]) strokes(g, -h * 0.15, k * w * 0.27 - 4, h * 0.28, 8, '#d5cfcc', 6 + k); g.restore(), (g.fillStyle = '#8f1a21'), g.fillRect(0, h * 0.42, w, 4), g.fillRect(0, h * 0.8, w, 4); }
function dead(g, w, h) { ground(g, w, h, '#3b3937'); const r = dice(21); for (let x = 0; x < w; x += w / 8) (g.fillStyle = ['#57534d', '#2d2b2a', '#6a655c'][Math.floor(3 * r())]), g.fillRect(x + 3, 4, w / 8 - 6, h - 8); (g.fillStyle = '#7d776c'); for (let y = 8; y < h; y += 9) g.fillRect(0, y, w * 0.45, 2); tag(g, w * 0.52, h * 0.2, w * 0.4, h * 0.6, '#c7c3ba', 33, 4); }
function ilias(g, w, h) { ground(g, w, h, '#8f9a45'), says(g, 'ILIAS TRAVEL', w * 0.5, h * 0.22, w * 0.9, 'slab', h * 0.24, '#3a2220'), says(g, 'GREECE - BULGARIA', w * 0.5, h * 0.52, w * 0.8, 'slab', h * 0.15, '#7d2622'), says(g, 'BULGARIA - GREECE', w * 0.5, h * 0.76, w * 0.8, 'slab', h * 0.15, '#7d2622'); }
function discoYellow(g, w, h) { ground(g, w, h, '#3a3733'), slats(g, 0, 0, w * 0.4, h, '#6b665c', '#3f3c37', 8), (g.fillStyle = '#171516'), g.fillRect(w * 0.55, 0, w * 0.45, h), says(g, 'Disco', w * 0.8, h * 0.52, w * 0.32, 'brush', h * 0.75, '#e0b23a'); }
function discoWhite(g, w, h) { ground(g, w, h, '#171517'), says(g, 'Disco Pub', w * 0.5, h * 0.5, w * 0.9, 'brush', h * 0.5, '#d9dcda'), (g.fillStyle = '#6a6761'), g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3); }
/** The third of the signs is too far off to be read. */
function bright(g, w, h) { ground(g, w, h, '#5f7fa8'), (g.fillStyle = '#d9b45a'), g.beginPath(), g.ellipse(w * 0.5, h * 0.3, w * 0.2, h * 0.22, 0, 0, 7), g.fill(), (g.fillStyle = '#c9ccd2'), g.fillRect(0, h * 0.5, w, h * 0.5), strokes(g, w * 0.08, h * 0.58, w * 0.86, h * 0.3, '#b8383c', 17); }
const rows = [0, 1, 2, 3, 4].map((k) => 5 + 3.1 * (k + 1));
const sills = [['N', 0.4, 11.5], ['M', 0.4, 2.9], ['W', 0.45, 15.35]];
const office = {
  name: 'konstantinou-akominatou office', at: AT, seed: 28471, levels: 7, gf: 5, fh: 3.1, back: 0, first: 9, paint: ROSE, slab: [0.2, 0xc4b5a2], worn: 0.35,
  // The notch at the crossing (walls 5 and 6) is what the block is known by; its side wall has no windows.
  ring: [[16.42, 13.82, 2], [13.7, 24.85, 2], [10.9, 24.2, 2], [9.3, 31.1, 0], [-3, 28.5, 1], [0.9, 13, 1], [4.1, 13.7, 1], [4.81, 11.08, 1]],
  frames: { E: { wall: 0 }, W: { wall: 4 }, M: { wall: 5 }, Q: { wall: 6 }, N: { wall: 7 }, A: { wall: 7, from: [0, -6.13], to: [13.04, -6.13] }, end: { wall: 7, from: [0, 0], to: [0, -6.13] }, B: { wall: 4, from: [3.33, -2.3], to: [15.98, -2.3] }, far: { wall: 4, from: [15.98, -2.3], to: [15.98, 0] } },
  storeys: { 0: [[11.36, 'blind']], 1: [[2.87, 'blind']], 2: [[7.08, 'blind']], 4: [[15.98, 'blind']], 5: [[3.28, 'blind']], 6: [[2.71, 'blind']], 7: [[11.93, 'blind']] },
  plain: [['E', 0, null, -0.8, 5, 0, 0xa88f72, 0.9], ['A', 0, null, -0.8, 5, 0, CREAM, 0.4], ['end', 0, null, -0.8, 5, 0, 0x4a4746], ['B', 0, null, -0.8, 5, 0, CREAM, 0.4], ['far', 0, null, -0.8, 5, 0, 0x4f7a55]],
  panes: [
    ...rows.flatMap((y, k) => [['N', 0.5, 5.6, 5], ['N', 6.2, 11.4, 5], ['M', 0.5, 2.8, 3], ['W', 0.55, 5.1, 5], ['W', 5.75, 10, 5], ['W', 10.6, 15.25, 5]].map(([f, a, z, n]) => [f, a, z, y + 1, y + 2.5, 0.04, BIG, OFFICE, n, k + 2])),
    ['N', 0.4, 11.5, 5.6, 7.7, 0.04, BIG, OFFICE, 7, 1], ['Q', 0.3, 2.5, 5.6, 7.7, 0.04, BIG, OFFICE, 2, 1], ['M', 0.2, 3, 5.6, 7.7, 0.04, BIG, OFFICE, 2, 1], ['W', 0.4, 15.5, 5.6, 7.7, 0.04, BIG, OFFICE, 9, 1], ['B', 10.7, 12.3, 0, 2.6, 0.06, DOOR],
  ],
  boxes: [
    // Each side a hair lower than its neighbour, or the bands flicker where they cross at the corners.
    ...[['N', 12.92, 0], ['Q', 2.71, 0.02], ['M', 4.22, 0.03], ['W', 15.98, 0.01]].flatMap(([f, z, d]) => [[f, 0, z, 4.95 + d, 5.45 - d, 0, 1, DUST], [f, 0, z - 0.08, 7.85 + d, 8.1 - d, 0, 0.9, DUST]]),
    ...rows.flatMap((y) => sills.map(([f, a, z]) => [f, a, z, y + 2.5, y + 2.62, 0, 0.14, 0x8d8072])),
    ['N', 0.05, 0.95, -0.8, 4.95, -0.9, 0, 0xb8232b], ['N', 5.3, 6.2, -0.8, 4.95, -0.9, 0, 0xb8232b], ['N', 11, 11.9, -0.8, 4.95, -0.9, 0, DUST],
    ...[0.03, 5.4, 10.4, 15.05].map((u) => ['W', u, u + 0.85, -0.8, 4.95, -0.75, -0.02, DUST]),
    ['N', 0, 11.93, 23.6, 24.1, -0.2, 0.05, ROSE], ['Q', 0, 2.71, 23.6, 24.08, -0.2, 0.03, ROSE], ['M', 0, 3.28, 23.6, 24.07, -0.2, 0.05, ROSE], ['W', 0, 15.98, 23.6, 24.09, -0.2, 0.04, ROSE], ['B', 10.35, 12.65, 0, 5, 0, 0.04, 0x4f7a55],
    ['N', -8.2, -4.3, -0.8, 2.3, -0.65, -0.45, 0xc9c5ba], ['N', -8.3, -4.2, 2.3, 2.45, -2, -0.15, 0x9b978d], ['N', -1.6, -0.1, -0.8, 2.4, -0.65, -0.5, 0x6f7a4a],
  ],
  floors: [['N', [[0, 0], [11.93, 0], [11.93, -6.15], [0, -6.15]], 4.93, false, 0xbfb39d], ['W', [[0, 0], [15.98, 0], [15.98, -2.35], [3.4, -2.35], [3.4, -3.4], [0, -3.4]], 4.92, false, 0xbfb39d]],
  cloths: [], glows: [],
  rails: [['N', -4, 7.4, -0.1, 0.95, 5.35, 'bars', 0x2b2b2b]],
  boards: [['end', 0.1, 5.9, 0, 4.9, 0.05, 'toshibaWall'], ['A', 0.4, 4.6, 0, 4, 0.06, 'toshibaDoor'], ['A', 5, 8.1, 0, 4.4, 0.06, 'bars'], ['A', 8.3, 12.95, 0, 4.9, 0.06, 'ribsA'], ['B', 0.05, 8.3, 0, 4.9, 0.06, 'ribsB'], ['B', 8.4, 10.25, 0, 4.9, 0.06, 'epirus'],
    ['N', 0.05, 0.95, 0, 4.9, 0.03, 'redPost'], ['N', 5.3, 6.2, 0, 4.9, 0.03, 'redPost'], ['N', 0.2, 5.6, 8.1, 9.05, 0.88, 'dead'], ['N', 5.7, 12.8, 8.1, 9.2, 0.88, 'discoYellow'], ['Q', -0.85, 1.8, 8.1, 9.25, 0.9, 'discoWhite'], ['M', 0.92, 4.1, 8.1, 9.25, 0.88, 'bright'], ['W', -0.8, 4.9, 8.1, 9.05, 0.9, 'dead'], ['W', 5, 10.6, 8.1, 9.05, 0.9, 'dead'], ['N', -8.1, -4.4, 0.4, 2, -0.42, 'ilias']],
  pictures: { toshibaWall: [430, 410, toshibaWall], toshibaDoor: [260, 290, toshibaDoor], bars: [210, 310, bars], ribsA: [380, 390, ribs(3, 6, 0.12)], ribsB: [500, 300, ribs(5, 14, 0.05)], epirus: [160, 420, epirus], redPost: [80, 400, redPost], dead: [320, 54, dead], discoYellow: [420, 65, discoYellow], discoWhite: [240, 104, discoWhite], bright: [240, 87, bright], ilias: [370, 160, ilias] },
  street: [['clear', 'N', 9.1, 5.25, 2, 'tree'], ['orange', 'W', 3, 1.3, 0.9], ['orange', 'W', 8.7, 1.3, 0.6], ['cabinet', 'N', 12.6, 1.2]],
};

const TAN = 0xb09a82, MARBLE = 0x726e6a, SOOT = 0x5b554e;
function dresses(g, w, h) { ground(g, w, h, '#2b2522'); const r = dice(12), cols = ['#a4323c', '#d9cdbb', '#35528a', '#c27a3a', '#7a3f6b', '#3f6f5c', '#c8566f']; for (let row = 0; row < 2; row++) for (let x = 0; x < w - 20; x += 26 + 12 * r()) { const y = h * (0.06 + 0.46 * row), l = h * (0.3 + 0.1 * r()); (g.fillStyle = cols[Math.floor(7 * r())]), g.beginPath(), g.moveTo(x + 8, y), g.lineTo(x + 22, y), g.lineTo(x + 32, y + l), g.lineTo(x - 2, y + l), g.fill(), (g.fillStyle = 'rgba(255,240,210,.4)'); for (let k = 0; k < 4; k++) g.fillRect(x + 4 + 5 * k, y + l * (0.3 + 0.15 * k), 5, 4); } }
function grid(g, w, h) { ground(g, w, h, '#22211f'), (g.fillStyle = '#6e6a62'); for (let x = 0; x < w; x += 15) g.fillRect(x, 0, 2, h); for (let y = 0; y < h; y += 15) g.fillRect(0, y, w, 2); }
function creamGate(g, w, h) { ground(g, w, h, '#cfc3a4'), (g.fillStyle = '#4a443b'), g.fillRect(0, h * 0.58, w, h * 0.42), (g.fillStyle = '#c4bda9'); for (let x = 4; x < w; x += 14) g.fillRect(x, h * 0.58, 4, h * 0.42); g.fillRect(0, h * 0.58, w, 5); }
const pillars = (f, list, o) => list.map((u) => [f, u, u + 0.7, -0.8, 4.6, o - 0.7, o, MARBLE]);
const flats = {
  name: 'konstantinou-akominatou flats', at: AT, seed: 29341, levels: 7, gf: 4.6, fh: 2.9, back: 0, first: 1, sun: true, paint: TAN, slab: [0.24, 0xc2b6a2], worn: 0.3, flats: { rail: 'bars', iron: 0xaaa69b, cloth: 0x2b4d78, stripes: false },
  ring: [[-28.3, 1.5, 1], [-10.3, 5.2, 1], [-11.4, 10.3, 1], [-7.1, 11.1, 1], [-10, 25.5, 2], [-25.2, 22.3, 2], [-24.2, 17.8, 2], [-40.7, 14.4, 2], [-39.8, 9.8, 0], [-30.4, 11.8, 0]],
  frames: { H: { wall: 0 }, C: { wall: 1 }, D: { wall: 2 }, E: { wall: 3 }, A: { wall: 0, from: [0, -5.16], to: [18.31, -5.16] }, far: { wall: 0, from: [18.31, -5.16], to: [18.31, 0] }, B: { wall: 3, from: [0, -4.39], to: [14.62, -4.39] }, end: { wall: 3, from: [0, 0], to: [0, -4.39] } },
  storeys: { 0: [[0.4, 'blind'], [6.4, 'flats'], [12.3, 'flats'], [18.31, 'flats']], 1: [[5.16, 'blind']], 2: [[4.39, 'blind']], 3: [[0.5, 'blind'], [7.3, 'flats'], [14.1, 'flats'], [14.62, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.6, 0, SOOT], ['far', 0, null, -0.8, 4.6, 0, SOOT], ['B', 0, null, -0.8, 4.6, 0, 0x8d8170], ['end', 0, null, -0.8, 4.6, 0, 0x8d8170]],
  panes: [['A', 0.4, 5.6, 0.1, 2.5, 0.05, SHOP, MARKET, 3], ['A', 6.4, 11, 0.1, 2.7, 0.05, BIG, SMALL, 2], ['A', 11.8, 17.6, 0.1, 2.7, 0.05, BIG, SMALL, 3], ['B', 11.2, 14.2, 0.1, 2.5, 0.05, SHOP, MARKET, 2]],
  boxes: [
    ...pillars('H', [0.02, 4.5, 9, 13.5, 17.55], -0.02), ...pillars('E', [0.05, 3.7, 7.2, 10.7, 13.88], -0.02),
    ['A', 0.2, 17.8, 2.5, 3.1, 0, 0.12, 0x8f2a26], ['C', 0.02, 0.18, 0, 22, 0, 0.16, 0xc9c5bb], ['B', 8.7, 9.7, 2.6, 3.3, 0, 0.35, 0xc9c7bf],
  ],
  floors: [['H', [[0, 0], [18.31, 0], [18.31, -5.2], [0, -5.2]], 4.58, false, 0x9a8f7e], ['E', [[0, 0], [14.62, 0], [14.62, -4.42], [0, -4.42]], 4.57, false, 0x9a8f7e]],
  cloths: [['E', 7.5, 13.9, 7.3, 1.7, 0.8, 0x24528c], ['E', 7.5, 13.9, 21.8, 1.5, 0.6, 0x23707a]],
  rails: [['H', 0.5, 17.5, -0.1, 0.95, 3.5, 'bars', 0x2b2b2b]],
  boards: [['A', 0.3, 5.8, 2.52, 3.08, 0.15, 'market', 0.35], ['A', 0.3, 5.8, 3.15, 4.5, 0.05, 'grid'], ['A', 6.4, 11, 3.15, 4.5, 0.05, 'grid'], ['A', 11.8, 17.6, 3.15, 4.5, 0.05, 'grid'], ['B', 11.2, 14.4, 3.15, 4.5, 0.05, 'grid'], ['B', 0.5, 4.5, 0.1, 2.9, 0.06, 'dresses'], ['B', 5.2, 8.2, 0, 3.9, 0.06, 'creamGate'], ['B', 11.1, 14.4, 2.5, 3.05, 0.08, 'mini', 0.35]],
  pictures: { market: plate(550, 56, '#b02228', [['ΠΑΝΤΟΠΩΛΕΙΟ  MINI MARKET', 0.54, 'plain', 36, '#f0dfb8']]), mini: plate(320, 54, '#b02228', [['MINI MARKET', 0.54, 'plain', 34, '#f0dfb8']]), grid: [200, 80, grid], dresses: [360, 250, dresses], creamGate: [180, 230, creamGate] },
  glows: [['A', 3, 1.3, 3, 2.8, 1.9, 1], ['B', 12.7, 1.3, 3, 1.8, 1.9, 1]],
  street: [['orange', 'E', 0.8, 1.2, 1], ['orange', 'E', 4.6, 1.2, 1], ['planter', 'H', 6.8, 0.5], ['planter', 'H', 11.2, 0.5]],
};

const CLAY = 0xb7a08d, PALE = 0xc6bbac, DARK = '#2b2929';
const logo = (g, x, y, s) => { (g.strokeStyle = '#cfcac0'), (g.lineWidth = 2); for (const k of [-0.75, 0.6]) g.beginPath(), g.moveTo(x - s * 1.5, y + s * k), g.quadraticCurveTo(x, y + s * (k * 1.35), x + s * 1.5, y + s * k), g.stroke(); (g.fillStyle = '#5f9a4c'), g.fillRect(x - s * 0.4, y - s * 1.35, s * 0.8, s * 0.14), says(g, 'ΧΟΝΤΟΣ', x, y, s * 3, 'slab', s * 0.8, '#e4dfd5'); };
function sheet(g, w, h) { ground(g, w, h, '#8d8680'), (g.fillStyle = 'rgba(60,50,45,.16)'); for (let x = 0; x < w; x += 37) g.fillRect(x, 0, 12, h); (g.fillStyle = '#4b4a48'), g.fillRect(w * 0.27, h * 0.3, w * 0.46, h * 0.44), logo(g, w * 0.5, h * 0.54, h * 0.13); }
function sign(g, w, h) { ground(g, w, h, DARK), (g.fillStyle = '#4a4543'), g.fillRect(0, h * 0.78, w, h * 0.22), logo(g, w * 0.5, h * 0.46, h * 0.22); }
function menu(g, w, h) { ground(g, w, h, '#1d1c1b'); const r = dice(8); for (let y = 0; y < 5; y++) for (let x = 0; x < 2; x++) (g.fillStyle = ['#c98a3a', '#a4452c', '#7d9a45'][Math.floor(3 * r())]), g.beginPath(), g.ellipse(w * (0.28 + 0.44 * x), h * (0.12 + 0.19 * y), w * 0.16, h * 0.06, 0, 0, 7), g.fill(); }
function flag(g, w, h) { ground(g, w, h, '#c8161d'), g.save(), g.translate(w * 0.5, h * 0.3), g.rotate(-Math.PI / 2), says(g, 'Coca-Cola', 0, 0, h * 0.5, 'brush', w * 0.62, '#f7efef'), g.restore(); }
const cafe = {
  name: 'konstantinou-akominatou cafe', at: AT, seed: 25108, levels: 7, gf: 4.9, fh: 2.95, back: 0, first: 1, sun: true, paint: CLAY, slab: [0.24, 0xc9bfae], worn: 0.2, flats: { rail: 'bars', iron: 0xc3bfb4, cloth: 0x3f7a5c, stripes: false },
  ring: [[-12.9, -26.9, 2], [-10.6, -26.3, 2], [-10, -29, 0], [0.2, -26.5, 1], [-2.4, -15.8, 1], [-5.2, -16.5, 1], [-6.7, -10.3, 1], [-16.4, -12.7, 0]],
  frames: { F: { wall: 3 }, J: { wall: 4 }, V: { wall: 5 }, S: { wall: 6 }, G: { wall: 6, from: [0, -4.2], to: [9.98, -4.2] }, west: { wall: 6, from: [0, 0], to: [0, -4.2] }, I: { wall: 3, from: [0, -2.86], to: [11, -2.86] }, north: { wall: 3, from: [11, -2.86], to: [11, 0] } },
  storeys: { 3: [[0.4, 'blind'], [5.7, 'flats'], [11, 'flats']], 4: [[2.86, 'blind']], 5: [[6.34, 'blind']], 6: [[4.9, 'flats'], [9.6, 'flats'], [9.98, 'blind']] },
  plain: [['V', 4.2, null, -0.8, 4.9, 0, 0x3a3736], ['G', 0, null, -0.8, 4.9, 0, 0x4a4543], ['west', 0, null, -0.8, 4.9, 0, 0x9a8f80], ['I', 0, null, -0.8, 4.9, 0, 0x4a4543], ['north', 0, null, -0.8, 4.9, 0, 0x9a8f80]],
  panes: [['G', 4.6, 9.7, 0.05, 2.7, 0.05, BIG, CAFE, 3], ['G', 0.4, 3.6, 0.05, 2.7, 0.05, BIG, CAFE, 2], ['V', 4.4, 6.3, 0.05, 2.7, 0.05, SHOP, CAFE], ['I', 0.1, 5.4, 0.05, 2.7, 0.05, BIG, CAFE, 3], ['I', 6, 10.6, 0.05, 2.7, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['S', 0.02, 0.6, -0.8, 4.9, -0.6, -0.02, PALE], ['S', 4.7, 5.3, -0.8, 4.9, -0.6, -0.02, PALE], ['S', 9.36, 9.96, -0.8, 4.9, -0.6, -0.02, PALE], ['V', 4.2, 4.6, -0.8, 4.9, 0, 0.08, PALE],
    ['F', 0.02, 0.8, -0.8, 4.9, -0.65, -0.02, PALE], ['F', 5.3, 5.95, -0.8, 4.9, -0.65, -0.02, PALE], ['F', 10.3, 10.95, -0.8, 4.9, -0.65, -0.02, PALE],
    ['V', -0.75, -0.05, 0.35, 3.1, 1.5, 1.55, 0xc8161d], ['V', -0.45, -0.38, -0.1, 0.35, 1.5, 1.55, 0x2a2a2a],
  ],
  floors: [['S', [[0, 0], [9.98, 0], [9.98, -4.25], [0, -4.25]], 4.88, false, 0xb0a493], ['F', [[0, 0], [11, 0], [11, -2.9], [0, -2.9]], 4.87, false, 0xb0a493]],
  cloths: [['V', 0.1, 6.2, 4.8, 1.2, 0.5, 0x8f8a84]],
  hedges: [['S', 0.8, 4.6, 0.1, 1], ['S', 5.5, 9.2, 0.1, 1], ['V', 0.9, 2.6, -0.4, 1]],
  rails: [['S', 0, 8.4, -0.1, 0.95, 6.4, 'bars', 0x2b2b2b]],
  boards: [['S', 5.32, 9.34, 1.45, 4.8, -0.2, 'sheet'], ['G', 4.6, 9.7, 2.8, 4.8, 0.06, 'sign', 0.15], ['V', 4.62, 6.32, 2.8, 4.8, 0.06, 'small', 0.15], ['I', 0.1, 5.4, 2.8, 4.8, 0.06, 'sign', 0.15], ['G', 3.75, 4.45, 1.1, 2.6, 0.08, 'menu'], ['V', -0.75, -0.05, 0.35, 3.1, 1.58, 'flag'], ['V', 0.02, 0.58, 2.7, 3.05, 0.02, 'plaque']],
  pictures: { sheet: [400, 335, sheet], sign: [460, 180, sign], small: [170, 200, (g, w, h) => { ground(g, w, h, DARK), logo(g, w * 0.5, h * 0.5, w * 0.22); }], menu: [80, 170, menu], flag: [80, 310, flag], plaque },
  glows: [['G', 7, 1.4, 3, 2.8, 2, 1.1], ['I', 2.8, 1.4, 3, 2.2, 2, 1]],
  street: [['orange', 'S', 7.2, 5.4, 1.15], ['orange', 'S', 0.6, 5.4, 1.1], ['bollard', 'V', -2.2, 4.85], ['bollard', 'V', -0.4, 4.85], ['bush', 'V', 5.4, 1.4, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_22': { 22208: old, 28471: office, 29341: flats, 25108: cafe } };
