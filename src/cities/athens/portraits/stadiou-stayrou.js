// Σταδίου with Γεωργίου Σταύρου and Αρσάκη. Mapillary 1266950895450593, 1266776255506928, 1170164151964333, 865102615876043, 1416820213317760, 1347335483346909, 1163287112454150, 1561664621503141 (December 2025); 822361032101912, 156243720351145 (August 2022) and 130403946011273 (April 2022) for upper floors that trees and distance hid later.
// The places of the 2025 photos lie some 3 m too near to the south-west houses, so widths here are fitted to the walls of the map and not to the straightened photos.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, ground, plate, says } from './draw.js';

const AT = [-395, -673];
const blind = (...lengths) => Object.fromEntries(lengths.map((l, k) => [k, [[l, 'blind']]]));

const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 2); };
const roller = (g, w, h) => slats(g, 0, 0, w, h, '#77736d', '#55524e');
const olive = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#a39d74'), f.addColorStop(1, '#7f7c5d'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.strokeStyle = '#5d5b4c'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };
function face(g, w, h) {
  roller(g, w, h), (g.strokeStyle = '#4b3a8e'), (g.lineWidth = 7), (g.lineCap = 'round');
  const e = (x, y, a, b, from = 0, to = 7) => { g.beginPath(), g.ellipse(w * x, h * y, w * a, h * b, 0, from, to), g.stroke(); };
  g.beginPath(), g.moveTo(w * 0.14, h * 0.5), g.bezierCurveTo(w * 0.08, h * 0.2, w * 0.3, h * 0.24, w * 0.72, h * 0.27), g.bezierCurveTo(w * 0.86, h * 0.5, w * 0.78, h * 0.94, w * 0.5, h * 0.92), g.bezierCurveTo(w * 0.28, h * 0.88, w * 0.3, h * 0.6, w * 0.14, h * 0.5), g.stroke();
  e(0.32, 0.42, 0.09, 0.07), e(0.32, 0.42, 0.03, 0.025), e(0.6, 0.42, 0.1, 0.07), e(0.6, 0.42, 0.03, 0.025), e(0.44, 0.6, 0.07, 0.05, 0, 4), e(0.52, 0.76, 0.12, 0.05, 0, 3.2), e(0.84, 0.46, 0.08, 0.1, 4, 8);
}
function letters(g, w, h) {
  ground(g, w, h, '#d8d2c6');
  [...'FOKAS'].forEach((c, k) => { const x = w * (0.1 + 0.2 * k); says(g, c, x + 3, h * 0.55 + 3, 60, 'slab', h * 0.74, '#a49d90'), says(g, c, x, h * 0.55, 60, 'slab', h * 0.74, '#6b6257'); });
}
function portal(g, w, h) {
  ground(g, w, h, '#cdc3ae'), (g.fillStyle = '#b3a78f'), g.fillRect(0, h * 0.07, w, 5), g.fillRect(0, h * 0.17, w, 5), g.fillRect(w * 0.1, h * 0.17, 4, h), g.fillRect(w * 0.88, h * 0.17, 4, h);
  const arch = (r) => { g.beginPath(), g.moveTo(w / 2 - r, h), g.lineTo(w / 2 - r, h * 0.5), g.arc(w / 2, h * 0.5, r, Math.PI, 0), g.lineTo(w / 2 + r, h), g.closePath(); };
  arch(w * 0.39), (g.fillStyle = '#ddd4c0'), g.fill(), (g.strokeStyle = '#9d917a'), (g.lineWidth = 3), g.stroke();
  arch(w * 0.31), g.save(), g.clip(), slats(g, 0, 0, w, h, '#5f5b55', '#45423d'), g.restore();
  (g.fillStyle = '#a99d85'), g.fillRect(w * 0.08, h * 0.49, w * 0.13, 9), g.fillRect(w * 0.79, h * 0.49, w * 0.13, 9);
}
/** Iron lattice along the edge of a glass roof. */
const truss = (back, iron, n) => (g, w, h) => { ground(g, w, h, back), (g.strokeStyle = iron), (g.lineWidth = 4), g.strokeRect(-9, 3, w + 18, h - 6), g.beginPath(); for (let k = 0; k < n; k++) { const a = (w * k) / n, b = (w * (k + 1)) / n; g.moveTo(a, 0), g.lineTo(b, h), g.moveTo(b, 0), g.lineTo(a, h), g.moveTo(a, 0), g.lineTo(a, h); } g.stroke(); };
function grille(g, w, h) {
  ground(g, w, h, '#cfbb76'); const r = w * 0.38, y = w * 0.52;
  const arch = (a, foot) => { g.beginPath(), g.moveTo(w / 2 - a, foot), g.lineTo(w / 2 - a, y), g.arc(w / 2, y, a, Math.PI, 0), g.lineTo(w / 2 + a, foot), g.closePath(); };
  arch(w * 0.49, h), (g.fillStyle = '#d9d1bf'), g.fill(), arch(r, h * 0.76), (g.fillStyle = '#23262a'), g.fill(), g.save(), g.clip(), (g.strokeStyle = '#6e6a60'), (g.lineWidth = 2), g.beginPath();
  for (let x = w / 2 - r; x < w; x += 15) g.moveTo(x, 0), g.lineTo(x, h); for (let k = 0; k < h; k += 15) g.moveTo(0, k), g.lineTo(w, k); g.stroke(), g.restore();
  (g.fillStyle = '#c9c0ad'), g.fillRect(w * 0.44, 0, w * 0.12, w * 0.15), (g.strokeStyle = '#aaa18f'), (g.lineWidth = 3), g.beginPath();
  for (let k = 0; k < 4; k++) { const x = w * (0.14 + 0.19 * k); g.moveTo(x, h * 0.79), g.lineTo(x + w * 0.15, h * 0.87), g.moveTo(x + w * 0.15, h * 0.79), g.lineTo(x, h * 0.87); } g.stroke();
  (g.fillStyle = '#8f959c'), g.fillRect(0, h * 0.89, w, h * 0.11);
}

const WHITE = 0xe9e5da, MARBLE = 0xd8d2c6, YELLOW = 0xe2cd86, TRIM = 0xdcd5c5, IRON = 0x1f2422;
const eight = [3.4, 6.1, 8.6, 12.2, 14.4, 18, 20.6, 23.2], bays = [[1.9, 4.2], [4.6, 6.9], [7.3, 9.5], [16.9, 19.1], [19.5, 21.8], [22.3, 24.7]];
const fokas = {
  name: 'stadiou-stayrou fokas', at: AT, seed: 8881, levels: 4, gf: 6.4, fh: 4.4, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-37, 1.4, 1], [-18.8, -10.9, 1], [-3.9, 11.2, 0], [-21.9, 23.1, 2], [-19.7, 26.3, 0], [-35, 47.6, 2], [-44.6, 44.9, 2], [-38.6, 7.7, 2], [-35.8, 3.6, 2]],
  frames: { Y: { wall: 0 }, S: { wall: 1 } },
  storeys: { ...blind(21.93, 26.67, 21.64, 3.87, 26.25, 10.03, 37.72, 4.98, 2.52), 0: [[2.4, 'blind'], [21.93, 'blind', { tint: YELLOW }]] },
  plain: [['S', 0, null, -0.8, 6.4, 0, MARBLE], ['Y', 0, 2.4, -0.8, 6.4, 0, MARBLE], ['Y', 2.4, null, -0.8, 6.4, 0, YELLOW]],
  panes: [
    ...eight.flatMap((u) => [['S', u - 0.6, u + 0.6, 10.1, 12.6, 0.1, BIG, OFFICE, 1, 1], ['S', u - 0.55, u + 0.55, 14.7, 16.4, 0.1, BIG, OFFICE, 1, 2]]), ...[0, 1, 2, 5, 6, 7].map((k) => ['S', eight[k] - 0.55, eight[k] + 0.55, 7.4, 8.4, 0.1, BIG, OFFICE, 1, 1]),
    ...[4.2, 7.6, 11, 14.6, 18.9].flatMap((u) => [['Y', u - 0.65, u + 0.65, 9, 11.9, 0.1, BIG, OFFICE, 1, 1], ['Y', u - 0.6, u + 0.6, 14.7, 16.7, 0.1, BIG, OFFICE, 1, 2]]), ['Y', 6.6, 7.9, 0, 3.2, 0.12, DOOR],
  ],
  boxes: [
    ...eight.flatMap((u) => [['S', u - 0.9, u + 0.9, 12.75, 13, 0, 0.3, TRIM], ['S', u - 0.75, u + 0.75, 16.5, 16.65, 0, 0.15, TRIM]]),
    ['S', 0, 26.67, 13.9, 14.1, 0, 0.12, TRIM], ['S', 0, 26.67, 17.6, 18, 0, 0.5, TRIM], ['S', -0.2, 26.87, 18, 18.35, 0, 1, WHITE], ['S', 0, 26.67, 19.6, 19.85, -0.5, 0.15, 0x7d4e3d],
    ['S', 1.8, 10.2, 8.95, 9.2, 0, 1.1, WHITE], ['S', 11.2, 15.5, 8.95, 9.2, 0, 1.1, WHITE], ['S', 16.4, 24.8, 8.95, 9.2, 0, 1.1, WHITE],
    ['S', 10.4, 11.4, 19.7, 21, -1.5, -0.3, WHITE], ['S', 15.4, 16.4, 19.7, 21, -1.5, -0.3, WHITE], ['S', 10.3, 11.5, 21, 21.15, -1.6, -0.2, 0x7d4e3d], ['S', 15.3, 16.5, 21, 21.15, -1.6, -0.2, 0x7d4e3d],
    ['S', 0.1, 26.6, 6.12, 6.2, 0, 3.7, 0x9fcdc8], ...Array.from({ length: 14 }, (_, k) => ['S', 0.1 + 2.03 * k, 0.2 + 2.03 * k, 5.95, 6.12, 0, 3.7, 0x46524e]),
    ['Y', 2.4, 21.9, 6.5, 7, 0, 0.3, TRIM], ['Y', 2.4, 21.9, 7, 7.2, 0, 0.5, TRIM], ['Y', 2.4, 21.9, 17.9, 18.3, 0, 0.35, TRIM], ['Y', 2.4, 22.1, 18.3, 18.7, 0, 0.8, TRIM], ['Y', 2.4, 21.9, 13.6, 13.8, 0, 0.15, TRIM], ['Y', 2.4, 21.9, -0.8, 0.6, 0, 0.12, 0x9aa0a6],
    ['Y', 6.2, 8.3, 3.7, 3.95, 0, 0.9, TRIM], ['Y', 20.1, 21.6, -0.8, 6.5, 0, 0.3, TRIM], ['Y', 2.4, 2.9, -0.8, 17.9, 0, 0.12, TRIM], ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['Y', 17.9, 19.6, 1.3 + 0.62 * k, 1.8 + 0.62 * k, 0, 0.12, TRIM]),
    ...[4.2, 7.6, 11, 14.6, 18.9].flatMap((u) => [['Y', u - 1, u + 1, 12, 12.35, 0, 0.3, TRIM], ['Y', u - 0.9, u + 0.9, 8.6, 12, 0, 0.06, TRIM], ['Y', u - 0.8, u + 0.8, 14.4, 16.95, 0, 0.06, TRIM]]),
  ],
  rails: [['S', 1.85, 10.15, 9.2, 0.95, 1.05, 'ornate', 0xe4dfd2], ['S', 11.25, 15.45, 9.2, 0.95, 1.05, 'ornate', 0xe4dfd2], ['S', 16.45, 24.75, 9.2, 0.95, 1.05, 'ornate', 0xe4dfd2], ['S', -1.6, 15.2, -0.1, 0.95, 5, 'bars', IRON]],
  boards: [
    ...bays.flatMap(([a, z], k) => [['S', a, z, 0, 3.2, 0.06, k === 5 ? 'face' : 'roller'], ['S', a, z, 4.25, 5.7, 0.06, 'olive']]), ['S', 1.9, 9.5, 3.3, 4.15, 0.07, 'letters'], ['S', 16.9, 24.7, 3.3, 4.15, 0.07, 'letters'], ['S', 11.2, 15.4, 0, 5.8, 0.1, 'portal'], ['S', 15.7, 16.05, 2.9, 3.15, 0.06, 'number'],
    ...[0, 1, 2, 3].map((k) => ['S', 0.05 + 6.64 * k, 6.67 + 6.64 * k, 6.05, 6.65, 3.75, 'truss']),
    ['Y', 3.1, 4.5, 0.2, 5.8, 0.14, 'grille'], ['Y', 4.7, 6.1, 0.2, 5.8, 0.14, 'grille'], ['Y', 8.7, 11.4, 0.2, 6.1, 0.14, 'grille'], ['Y', 12, 15, 0.2, 6.2, 0.14, 'grille'],
  ],
  pictures: { roller: [180, 230, roller], face: [230, 300, face], olive: [120, 76, olive], letters: [684, 76, letters], portal: [252, 348, portal], number: plate(42, 30, '#2458a6', [['41', 0.55, 'plain', 22, '#f2f4f6']]), truss: [420, 38, truss('#b9d8d2', '#56635f', 14)], grille: [230, 430, grille] },
  street: [['clear', 'S', 3, 5, 4, 'tree'], ['clear', 'S', 12, 5, 5, 'tree'], ['clear', 'S', 22, 5, 5, 'tree'], ['plane', 'S', 2.6, 4.7, 1.1], ['plane', 'S', 8.4, 4.7, 0.75], ['plane', 'S', 14.2, 4.7, 1.15], ['cabinet', 'S', 16.6, 4.7], ...[3.5, 6, 9, 12, 15, 18, 21].map((u) => ['bollard', 'Y', u, 1.8])],
};

const PINK = 0xd6c3b4, PIER = 0xc8beae, SLATE = 0x4a4e54, floor7 = [0, 1, 2, 3, 4, 5, 6].map((k) => 5.3 + 3 * k);
function sprayed(g, w, h) {
  slats(g, 0, 0, w, h, '#6d6a66', '#4f4d4a', 8); (g.lineCap = 'round');
  (g.fillStyle = '#d8b52c'), g.beginPath(), g.ellipse(w * 0.72, h * 0.68, w * 0.25, h * 0.24, 0, 0, 7), g.fill(), (g.strokeStyle = '#7a1f22'), (g.lineWidth = 5); for (let k = 0; k < 6; k++) g.beginPath(), g.arc(w * (0.54 + 0.07 * k), h * (0.62 + 0.05 * (k % 3)), h * 0.11, k, k + 4), g.stroke();
  (g.strokeStyle = '#17181a'), (g.lineWidth = 6); for (let k = 0; k < 8; k++) g.beginPath(), g.arc(w * (0.05 + 0.055 * k), h * (0.68 + 0.09 * (k % 2)), h * 0.09, k * 1.3, k * 1.3 + 3.8), g.stroke();
}
const strokes = (g, x, y, n, s, col) => { g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x + k * s * 0.8, y, s * 0.16, s), g.fillRect(x + k * s * 0.8, y + (k % 3) * s * 0.4, s * 0.55, s * 0.16); };
const clothes = (g, w, h) => { ground(g, w, h, '#cfc3a4'), (g.fillStyle = '#2c2a28'); for (const x of [0.2, 0.44, 0.68]) g.fillRect(w * x, h * 0.13, w * 0.13, h * 0.08); strokes(g, w * 0.2, h * 0.31, 9, 20, '#3a2f26'); };
const brown = (g, w, h) => { ground(g, w, h, '#5a3a22'), (g.fillStyle = '#3b2616'), g.fillRect(0, h * 0.7, w, h * 0.3), strokes(g, w * 0.12, h * 0.28, 9, 26, '#2a1a10'); };
const block = {
  name: 'stadiou-stayrou arcade', at: AT, seed: 8887, levels: 8, gf: 5.3, fh: 3, back: 0, first: 1, sun: true, paint: PINK, slab: [0.2, PIER],
  ring: [[-3.9, 11.2, 1], [6.8, 26.9, 2], [-3.7, 33.1, 2], [-5.7, 29.9, 2], [-6.8, 30.5, 2], [-8, 32.2, 2], [-5.1, 34.2, 2], [-8.9, 37, 2], [-10.7, 39.6, 2], [-12.1, 38.6, 2], [-14.4, 41.9, 2], [-16.5, 40.4, 2], [-17.4, 41.6, 1], [-13.3, 44.6, 2], [-18, 51.2, 2], [-20.6, 49.3, 2], [-22.7, 52.3, 2], [-25.3, 50.5, 2], [-23.2, 47.5, 2], [-25.9, 45.6, 2], [-27.8, 48.3, 2], [-30.5, 46.4, 2], [-28.3, 43.3, 2], [-30.7, 41.6, 0], [-28.8, 39, 2], [-27.9, 39.7, 2], [-27.1, 38.7, 2], [-28.1, 38, 0], [-26, 35.1, 2], [-21.2, 38.5, 2], [-18.2, 34.2, 2], [-23, 30.8, 0], [-18.2, 24.2, 2], [-13.8, 27.3, 2], [-11.4, 23.9, 2], [-14.9, 18.5, 0]],
  frames: { H: { wall: 0 }, A: { wall: 0, from: [0, -4.6], to: [19, -4.6] }, left: { wall: 0, from: [0, 0], to: [0, -4.6] }, right: { wall: 0, from: [19, -4.6], to: [19, 0] } },
  storeys: { 0: [[19, 'blind']], 1: [[12.2, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.3, 0, 0x9b958a], ['left', 0, null, -0.8, 5.3, 0, 0xc9c6bf], ['right', 0, null, -0.8, 5.3, 0, 0x8d877c]],
  panes: [
    ...floor7.flatMap((y, k) => [[0.95, 3.35, 3], [3.75, 6.15, 3], [7.1, 11.5, 6], [12.5, 14.9, 3], [15.3, 17.9, 3]].map(([a, z, n]) => ['H', a, z, y + 0.95, y + 2.55, 0.05, BIG, OFFICE, n, k + 1])),
    ['A', 8, 10.6, 0, 3.6, 0.05, DOOR], ['A', 10.9, 14, 0.1, 2.9, 0.05, SHOP, CLOTHES, 2], ['A', 14.4, 18.8, 0.3, 2.9, 0.05, SHOP, CLOTHES, 3],
  ],
  boxes: [
    ...[0, 6.3, 11.65, 18.35].map((u) => ['H', u, u + 0.65, 5.3, 26.2, 0, 0.28, PIER]), ['H', -0.1, 19.1, 26.1, 26.45, 0, 1, 0xa39a8d], ['H', 0, 19, 4.6, 5.5, -0.5, 0.32, PIER],
    ...[0, 3.3, 6.6, 11.7, 15, 18.35].map((u) => ['H', u, u + 0.6, -0.8, 4.6, -0.75, 0, SLATE]),
    ...[[1, 0], [4.4, 0], [8.2, 1], [16.6, 1], [1.1, 2], [4.2, 2], [13, 2], [9, 3], [1.4, 4], [13.3, 4], [16.4, 4], [4.3, 5], [8.6, 5], [13.4, 5], [1.2, 6], [5.2, 6], [7.4, 6], [16.2, 0]].map(([u, k]) => ['H', u, u + 0.8, 5.55 + 3 * k, 6.15 + 3 * k, 0.05, 0.42, 0xd9d8d2]),
  ],
  floors: [['H', [[0, 0], [19, 0], [19, -4.65], [0, -4.65]], 5.28, false, 0x7e786f]],
  boards: [['A', 1.9, 7.7, 0, 3.8, 0.06, 'sprayed'], ['A', 10.9, 14, 2.95, 5.2, 0.07, 'clothes'], ['A', 14.4, 18.8, 2.95, 5.2, 0.07, 'brown']],
  pictures: { sprayed: [406, 266, sprayed], clothes: [279, 202, clothes], brown: [352, 180, brown] },
  glows: [['A', 12.4, 1.2, 2.6, 2.4, 1.9, 1.2]],
  street: [['clear', 'H', 5, 5, 4.5, 'tree'], ['clear', 'H', 14, 5, 4.5, 'tree'], ['basket', 'H', 17.2, 4.6]],
};

/** One bay of the great front: `near` false draws the windows of a storey as one pane, for the far end of the street. */
const lengths = { T: 82.45, R: 41.48, B: 28.47, E: 9.09, c1: 2.77, c2: 2.44, e1: 2.73, e2: 2.92 };
// The long straight walls have corners in between: whatever hangs on a wall has to be within 20 m of a corner of the ring.
const CREAM = 0xe0d3a8, RED = 0xa9462f, FRAME = 0xd8cdb2, LEAF = 0x5a4334;
const nine = [4.2, 6.9, 11.3, 15.7, 20.2, 24.6, 29.1, 33.5, 36.2], five = [2.4, 6.5, 10.5, 14.5, 18.6];
const fence = (g, w, h) => { ground(g, w, h, '#5a4334'), (g.fillStyle = '#2e2520'), g.fillRect(w * 0.47, 0, w * 0.06, h); for (let y = 5; y < h; y += 9) g.fillRect(w * 0.06, y, w * 0.38, 3), g.fillRect(w * 0.56, y, w * 0.38, 3); };
const front = (F, l, us, panels) => ({
  boxes: [
    [F, 0, l, 5.35, 5.5, 0, 0.12, FRAME], [F, 0, l, 5.5, 5.72, 0, 0.25, FRAME], [F, 0, l, 7.95, 8.6, 0, 0.1, 0xe6dfcc], [F, 0, l, 8.6, 8.8, 0, 0.45, FRAME], [F, 0, l, 8.8, 9.05, -0.3, 0.6, 0xa66a48], [F, 0, l, -0.8, 0.45, 0, 0.06, 0xc3bba6],
    ...us.map((u) => [F, u - 0.7, u + 0.7, 5.9, 7.85, 0, 0.05, FRAME]), ...panels.map(([a, z]) => [F, a, z, 6.05, 7.7, 0, 0.04, RED]),
  ],
  boards: us.flatMap((u) => [[F, u - 0.5, u + 0.5, 6, 7.75, 0.08, 'shutter'], ...(u === 20.2 ? [] : [[F, u - 0.65, u + 0.65, 1.7, 3.9, 0.06, 'shutter']])]),
});
const stadiou = front('P', 40.12, nine, [[0.7, 3.2], [7.9, 10.3], [12.3, 14.7], [16.7, 19.2], [21.2, 23.6], [25.6, 28.1], [30.1, 32.5], [37.2, 39.5]]), arsaki = front('Q', 20.94, five, [[0.3, 1.5], [3.4, 5.5], [7.5, 9.5], [11.5, 13.5], [15.5, 17.6], [19.5, 20.7]]);
const printers = {
  name: 'stadiou-stayrou printers', at: AT, seed: 23551, levels: 2, gf: 5.6, fh: 3.3, back: 0, first: 1, sun: true, paint: 0xe8e0ca, slab: [0.15, FRAME],
  ring: [[-0.1, -54.6, 2], [-10.4, -47.8, 2], [-7.9, -43.9, 2], [-3.9, -46.5, 2], [3.3, -35.5, 2], [-0.7, -32.9, 2], [1.7, -29.2, 2], [12.2, -36, 1], [17.2, -28.5, 1], [-0.4, -17.1, 1], [-11.4, -33.85, 1], [-22.4, -50.6, 2], [-5, -62, 2]],
  frames: { G: { wall: 7 }, Q: { wall: 8 }, P: { wall: 10, from: [0, 0], to: [40.12, 0] } },
  storeys: blind(12.34, 4.7, 4.75, 13.14, 4.77, 4.44, 12.5, 8.96, 20.94, 20.06, 20.06, 20.81, 8.86),
  plain: [['P', 0, null, -0.8, 5.6, 0, CREAM, 0.25], ['Q', 0, null, -0.8, 5.6, 0, 0xd6c9a4, 0.3], ['G', 0, null, -0.8, 5.6, 0, CREAM]],
  boxes: [...stadiou.boxes, ...arsaki.boxes, ['P', 19.2, 19.5, -0.4, 3.6, 0, 0.15, 0xb9a68c], ['P', 20.9, 21.2, -0.4, 3.6, 0, 0.15, 0xb9a68c], ['P', 18.9, 21.5, 3.6, 3.85, 0, 0.45, 0xb9a68c], ['P', 19.6, 20.8, 4.1, 4.6, 0, 0.05, LEAF],
    ['G', 0.1, 0.8, -0.8, 3.7, 0, 0.18, 0xd9d6cf], ['G', 8.1, 8.8, -0.8, 3.7, 0, 0.18, 0xd9d6cf], ['G', 0, 8.9, 3.7, 4.2, 0, 0.25, 0xe2dccb], ['G', 0, 8.9, 8.7, 8.95, -0.3, 0.3, 0xa66a48], ['G', 3.6, 4.8, 0, 2.3, 0, 0.05, 0x5d6b62]],
  panes: [['P', 19.55, 20.85, 0, 3.5, 0.05, DOOR]],
  boards: [...stadiou.boards, ...arsaki.boards, ['G', 0, 8.9, 4.22, 6.2, 0.28, 'temple']],
  pictures: { shutter: [110, 190, fence], temple: [534, 119, (g, w, h) => { ground(g, w, h, '#e8e0ca'), (g.fillStyle = '#e4d6a6'), (g.strokeStyle = '#c4bba4'), (g.lineWidth = 9), g.beginPath(), g.moveTo(6, h - 6), g.lineTo(w / 2, 8), g.lineTo(w - 6, h - 6), g.closePath(), g.fill(), g.stroke(); }] },
  street: [['clear', 'P', 12, 3, 4, 'tree'], ['plane', 'P', 12, 3, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_24': { 8881: fokas, 8887: block, 23551: printers } };
