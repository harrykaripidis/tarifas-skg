// Αχαρνών with Νικοπόλεως. Measured on Mapillary 508243250751673, 1133936510504440, 643735783708669, 4890652724391261 and 132218162727227 (April 2022), and on 1119868685521364, 3180864992202204,
// 1410636626358294, 324403512940882, 1401559466955674 and 263833315867254 (February 2022). See src/world/portrait.js for what the numbers are.
// The photos lie two to three metres south of the map along Αχαρνών, so what was read off them is moved back by that much;
// and the pavements of the map are wider than the real ones, so trees and railings stand further from the walls than in the photos, to be at the kerb.
import { BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-457, -3710];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const GREEN = 0x1a5c4a, IRON = 0x34322f;

/** Slats of a roller shutter, and over them a tag nobody can read. */
const shutter = (col, dark, fat, line, seed) => (g, w, h) => {
  ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2);
  const r = dice(seed), n = 4; (g.lineJoin = 'round');
  for (const [c, a] of [[line, 1], [fat, 0]]) for (let k = 0; k < n; k++) {
    const x = w * (0.16 + 0.68 * (k / (n - 1))), y = h * (0.5 + 0.05 * (k % 2)), b = w * 0.13, t = h * 0.23;
    (g.fillStyle = c), g.beginPath(), g.ellipse(x, y, b + a * 5, t + a * 5, k * 0.5 - 0.6, 0, 7), g.fill();
  }
  (g.strokeStyle = line), (g.lineWidth = 3); for (let k = 0; k < 9; k++) g.beginPath(), g.arc(w * (0.12 + 0.76 * r()), h * (0.38 + 0.24 * r()), w * 0.05, r() * 6, r() * 6 + 2.6), g.stroke();
};
/** A window of the ground floor with its blind down, which the wall shader would draw far smaller than it is. */
const blind = (g, w, h) => { ground(g, w, h, '#4a4843'), (g.fillStyle = '#8d877b'), g.fillRect(w * 0.07, h * 0.05, w * 0.86, h * 0.88), (g.fillStyle = '#6b665d'); for (let y = h * 0.07; y < h * 0.92; y += 6) g.fillRect(w * 0.07, y, w * 0.86, 2); };
/** The shader sets a window into a whole storey of wall, so its pane reaches from floor to floor. */
const windows = (front, at, wide, gf, fh, n) => Array.from({ length: n }, (_, k) => [front, at - wide / 2, at + wide / 2, gf + fh * k, gf + fh * (k + 1) - 0.02, 0.04, WINDOW, 0, 1, k + 1]);
/** Wares in a heap: buckets, crates, toys. */
const heap = (seed, cols, low) => (g, w, h) => {
  ground(g, w, h, '#2a2624'); const r = dice(seed);
  for (let row = 0; row < 5; row++) for (let x = 0; x < w;) { const a = h * (0.1 + 0.14 * r()), b = h * (0.16 + 0.12 * r()), y = h * (low + (1 - low) * (row / 4.4)); (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.fillRect(x, y - b * 0.2, a, b), (g.fillStyle = 'rgba(0,0,0,.28)'), g.fillRect(x + a * 0.75, y - b * 0.2, a * 0.25, b), (g.fillStyle = 'rgba(255,255,255,.25)'), g.fillRect(x, y - b * 0.2, a, 2), (x += a + 2); }
};

const CRIMSON = 0x980c32, WINE = 0x7a1433;
function helmet(g, w, h) {
  ground(g, w, h, '#121212'), (g.strokeStyle = '#8b8578'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h - 6);
  (g.fillStyle = '#f1efea'), g.beginPath(), g.arc(w / 2, h * 0.13, w * 0.25, Math.PI, 0), g.lineTo(w * 0.79, h * 0.21), g.lineTo(w * 0.21, h * 0.21), g.fill();
  (g.fillStyle = '#121212'), g.fillRect(w * 0.33, h * 0.13, w * 0.34, h * 0.025), g.fillRect(w * 0.46, h * 0.15, w * 0.08, h * 0.06);
  says(g, 'IL TOTO', w / 2, h * 0.25, w * 0.5, 'plain', h * 0.035, '#f1efea');
  g.save(), g.translate(w * 0.5, h * 0.62), g.rotate(-Math.PI / 2), says(g, 'IL TOTO', 0, 0, h * 0.66, 'plain', w * 0.56, '#f1efea', 800), g.restore();
}
const shelves = (g, w, h) => { ground(g, w, h, '#d9d5cc'), (g.strokeStyle = '#2b2a28'), (g.lineWidth = 3); for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) g.strokeRect(w * (0.08 + 0.29 * x + (y % 2) * 0.04), h * (0.06 + 0.18 * y), w * 0.24, h * 0.1); (g.fillStyle = '#1b1b1b'), g.fillRect(0, h * 0.94, w, h * 0.06); };
const off = (text) => (g, w, h) => { ground(g, w, h, '#2a2325'), (g.fillStyle = '#eceae6'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.46, 0, 7), g.fill(), says(g, text, w / 2, h * 0.52, w * 0.8, 'plain', h * 0.34, '#3a3a3a'); };
const irons = (g, w, h) => {
  ground(g, w, h, '#23282a'), (g.strokeStyle = '#d6d6cf'), (g.lineWidth = 3);
  for (let y = 0; y < 6; y++) for (let x = 0; x < 4; x++) g.beginPath(), g.ellipse(w * (0.125 + 0.25 * x), h * (0.09 + 0.165 * y), w * 0.09, h * 0.07, 0, 0, 7), g.stroke();
  (g.fillStyle = '#c9cac4'), g.fillRect(w * 0.47, 0, w * 0.06, h), g.fillRect(0, 0, w * 0.05, h), g.fillRect(w * 0.95, 0, w * 0.05, h), g.fillRect(0, h * 0.94, w, h * 0.06), g.fillRect(0, 0, w, h * 0.02);
};

const toto = {
  name: 'acharnon-nikopoleos toto', at: AT, seed: 506, levels: 5, gf: 4.5, fh: 3.2, back: 0, first: 1, sun: true, paint: 0xd2c7ae, slab: [0.2, 0xc4bba8], worn: 0.3, flats: { rail: 'bars', iron: IRON, cloth: 0x2d5f86, stripes: false },
  ring: [[-33.4, 4.9, 1], [-32.5, 4.7, 2], [-32.5, 3.9, 1], [-12.1, 4.7, 1], [-11.3, 19, 0], [-23.5, 19.7, 2], [-23.7, 16.6, 2], [-26.4, 16.6, 2], [-26.5, 17.6, 2], [-32.9, 17.7, 2], [-32.9, 16.5, 2], [-33.6, 16.5, 0]],
  frames: { E: { wall: 0 }, N: { wall: 2 }, A: { wall: 3 } },
  storeys: { 2: [[2.4, 'flats'], [3.9, 'blind'], [8.5, 'flats'], [10.6, 'blind'], [14.6, 'flats'], [16.4, 'blind'], [20.46, 'flats']], 3: [[3.7, 'blind'], [11, 'flats'], [14.26, 'blind']] },
  plain: [['A', 0, 7.1, -0.8, 4.5, 0, 0x9c1430], ['A', 7.1, null, -0.8, 4.5, 0, 0xcfcac0], ['N', 0, 4.8, -0.8, 4.5, 0, 0xcfcac0], ['N', 4.8, 7, -0.8, 4.5, 0, 0x6f675c], ['N', 7, null, -0.8, 2, 0, 0xbd8857, 0.4], ['N', 7, null, 2, 4.5, 0, 0xd8bd86, 0.4], ['E', 0, null, -0.8, 4.5, 0, 0xd8bd86]],
  panes: [
    ['A', 0.6, 3.5, 0.25, 3, 0.05, BIG, CLOTHES], ['A', 4.1, 6.8, 0.25, 3, 0.05, BIG, CLOTHES], ['A', 7.5, 9.8, 0, 3.2, 0.05, BIG, CAFE], ['A', 11, 13.2, 0.7, 3.2, 0.05, BIG, CAFE], ['N', 0.6, 2.7, 0.5, 3.2, 0.05, BIG, CAFE],
    ...windows('A', 2.15, 2.4, 4.5, 3.2, 4), ...windows('A', 12.45, 2.4, 4.5, 3.2, 4), ...windows('N', 3.15, 1.4, 4.5, 3.2, 4), ...windows('N', 9.55, 2, 4.5, 3.2, 4), ...windows('N', 15.5, 1.7, 4.5, 3.2, 4),
  ],
  boxes: [
    ['A', 0, 3.72, 4.3, 4.5, 0, 1.1, 0xc4bba8], ['A', 10.98, 14.2, 4.3, 4.5, 0, 1.1, 0xc4bba8], ['A', 0.1, 0.55, -0.8, 3.05, 0, 0.14, 0xb01a38], ['A', 3.55, 4.05, -0.8, 3.05, 0, 0.14, 0xb01a38], ['A', 6.82, 7.08, -0.8, 3.05, 0, 0.14, 0xb01a38],
    ['A', 13.3, 13.95, -0.8, 3.2, 0, 0.12, 0xe4e0d8], ['A', 11, 13.2, -0.8, 0.7, 0, 0.09, 0xd9d6cf], ['N', 0.6, 2.7, -0.8, 0.5, 0, 0.09, 0x23211f],
    ['N', 4.8, 5.1, -0.8, 3.7, 0, 0.12, 0x857b6d], ['N', 6.7, 7, -0.8, 3.7, 0, 0.12, 0x857b6d], ['N', 4.8, 7, 3.4, 3.72, 0, 0.14, 0x857b6d],
    ...[7.4, 9.2, 10.9, 13.6, 15.4, 17.6].map((u) => ['N', u, u + 0.95, 0.7, 1.45, 0, 0.05, 0x7f9db0]),
    ['A', 4, 10.4, 17.3, 18.7, -0.7, -0.6, 0x2d6d9a],
  ],
  rails: [['A', 7.4, 13, -0.1, 0.95, 8.1, 'bars', IRON], ['A', 0.05, 3.7, 4.5, 0.95, 1.05, 'bars', IRON], ['A', 11, 14.15, 4.5, 0.95, 1.05, 'bars', IRON]],
  cloths: [['A', 0.1, 7.05, 4.35, 1.5, 0.6, WINE], ['A', 7.15, 14.2, 4.3, 1.6, 1.1, CRIMSON], ['N', 0.05, 4.75, 4.3, 1.5, 1.1, CRIMSON], ['A', 7.4, 10.8, 14, 1.4, 1.6, 0x2b73a8]],
  boards: [['A', 0.2, 7, 3.05, 3.55, 0.16, 'acharnonLingerie', 0.12], ['A', 1.5, 2, 1.4, 1.9, 0.08, 'acharnonFifty'], ['A', 5, 5.5, 1.4, 1.9, 0.08, 'acharnonTwenty'], ['A', 9.9, 10.9, 0, 2.65, 0.14, 'acharnonToto', 0.35], ['N', 2.95, 4.7, 0.1, 3, 0.07, 'acharnonShelves', 0.15], ['N', 5.15, 6.65, 0.05, 3.35, 0.07, 'acharnonIrons'], ...[7.4, 9.2, 10.9, 13.6, 15.4, 17.6].map((u) => ['N', u, u + 0.95, 2.25, 3.65, 0.05, 'acharnonBlind'])],
  pictures: { acharnonLingerie: plate(680, 50, '#8a1230', [['ΕΣΩΡΟΥΧΑ   ΚΑΛΣΟΝ   ACCESSORIES', 0.54, 'plain', 36, '#e9dfdc']]), acharnonFifty: [56, 56, off('-50%')], acharnonTwenty: [56, 56, off('20%')], acharnonToto: [106, 280, helmet], acharnonShelves: [130, 215, shelves], acharnonIrons: [140, 300, irons], acharnonBlind: [90, 120, blind] },
  glows: [['A', 8.7, 1.3, 3, 2.6, 2, 1.3], ['A', 12, 1.3, 3, 2.4, 1.9, 1.2], ['N', 1.7, 1.2, 3, 2.4, 1.9, 1.2]],
  street: [['clear', 'A', 9.8, 8.5, 2, 'tree'], ['mulberry', 'A', 4.1, 7.6, 1.93], ['mulberry', 'A', 10.1, 7.6, 1.93]],
};

const CREAM = 0xcfc8b8, PLUM = '#4a1f4e';
const reto = plate(240, 78, PLUM, [['Μαγαζί Reto', 0.54, 'brush', 44, '#efe6ee']]);
const oxi = (g, w, h) => { ground(g, w, h, '#cfc8b8'), says(g, 'ΟΧΙ', w * 0.45, h * 0.3, w * 0.8, 'plain', h * 0.42, '#33343c'), says(g, 'ΡΕΤΟ', w * 0.42, h * 0.72, w * 0.7, 'plain', h * 0.28, '#a8323a'); };
function fruit(g, w, h) {
  ground(g, w, h, '#23221f'), (g.fillStyle = '#2f5f93'), g.fillRect(0, 0, w * 0.07, h), g.fillRect(w * 0.93, 0, w * 0.07, h), g.fillRect(0, h * 0.09, w, h * 0.03), (g.fillStyle = '#d8d6cd'), g.fillRect(0, 0, w, h * 0.09); const r = dice(9);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['#7a4a2c', '#c7bb94', '#5c7a4c', '#a53a2c'][k % 4]), g.fillRect(w * (0.12 + 0.72 * r()), h * (0.2 + 0.08 * (k % 5)), 9, 12);
  for (let row = 0; row < 3; row++) for (let x = 0; x < 4; x++) { (g.fillStyle = '#8a6a42'), g.fillRect(w * (0.05 + 0.23 * x), h * (0.66 + 0.11 * row), w * 0.21, h * 0.09), (g.fillStyle = ['#e8861c', '#d2402c', '#6f9a3a', '#e8b82c'][(x + row) % 4]); for (let k = 0; k < 5; k++) g.beginPath(), g.arc(w * (0.075 + 0.23 * x + 0.04 * k), h * (0.665 + 0.11 * row), w * 0.027, 0, 7), g.fill(); }
}
const service = (g, w, h) => {
  shutter('#5c5b57', '#403f3c', '#4b4a47', '#dedcd6', 23)(g, w, h), (g.fillStyle = '#dcdad3'), g.fillRect(0, 0, w, h * 0.27); (g.fillStyle = '#8b8a86'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.06, h * (0.04 + 0.035 * k), w * 0.27, 3);
  says(g, 'SANYO', w * 0.68, h * 0.06, w * 0.4, 'plain', h * 0.075, '#4b4d52', 800), says(g, 'SERVICE COM', w * 0.66, h * 0.135, w * 0.56, 'plain', h * 0.07, '#a03038', 800), says(g, 'SONY · NOKIA · iPhone · LG · SAMSUNG', w * 0.5, h * 0.22, w * 0.92, 'plain', h * 0.045, '#3c3e42');
};
const leaves = (g, w, h) => { ground(g, w, h, '#2c4028'); const r = dice(31); for (let k = 0; k < 420; k++) (g.fillStyle = ['#3d5a36', '#22331f', '#4d6b3f', '#34502f'][k % 4]), g.fillRect(w * r(), h * r(), 7, 5); };
const block = {
  name: 'acharnon-nikopoleos reto', at: AT, seed: 17598, levels: 5, gf: 4.1, fh: 3.3, back: 1, first: 1, sun: true, paint: 0xc3b8a4, slab: [0.2, 0xbdb5a6], worn: 0.3, flats: { rail: 'bars', iron: 0xa3a097, cloth: GREEN, stripes: false },
  ring: [[-30.5, -22.1, 2], [-34, -22.1, 2], [-34.1, -25.2, 2], [-35.3, -25.3, 2], [-35.6, -29.5, 2], [-34.3, -29.7, 2], [-34.4, -34.2, 0], [-15, -35, 1], [-14, -23, 2], [-14.5, -23, 1], [-14.1, -19.1, 2], [-13.7, -19.1, 1], [-12.4, -4.6, 1], [-30.6, -4.7, 0]],
  frames: { P: { wall: 7 }, p: { wall: 8 }, S: { wall: 9 }, s: { wall: 10 }, A: { wall: 11 }, N: { wall: 12 } },
  storeys: { 7: [[8.2, 'flats'], [12.08, 'blind']], 9: [[3.89, 'blind']], 11: [[14.59, 'flats']], 12: [[0.5, 'blind'], [9.4, 'flats'], [18.2, 'flats']] },
  plain: [['P', 0, null, -0.8, 4.1, 0, 0xb5ab99, 0.3], ['p', 0, null, -0.8, 4.1, 0, 0xb5ab99], ['S', 0, null, -0.8, 4.1, 0, 0xc9c4b9], ['s', 0, null, -0.8, 4.1, 0, 0xc9c4b9], ['A', 0, 10.1, -0.8, 4.1, 0, CREAM], ['A', 10.1, null, -0.8, 4.1, 0, 0xbab4a8], ['N', 0, null, -0.8, 4.1, 0, CREAM, 0.2]],
  panes: [
    ['A', 0.45, 4.9, 0.3, 3, 0.05, BIG, MARKET, 2], ['A', 5, 6, 0, 3, 0.05, DOOR], ['A', 6.2, 9.8, 0.3, 3, 0.05, BIG, MARKET, 2], ['N', 12.2, 17.8, 0.3, 3, 0.05, BIG, MARKET, 2], ['N', 6.6, 9.8, 0.3, 3, 0.05, BIG, SMALL], ['P', 1, 4, 0, 3, 0.05, BIG, CAFE],
    ...windows('P', 10.15, 2.4, 4.1, 3.3, 3), ...windows('S', 1.95, 2.4, 4.1, 3.3, 3),
  ],
  boxes: [
    ['A', 0, 0.42, -0.8, 3.05, 0, 0.1, 0x9c2f35], ['A', 9.85, 10.1, -0.8, 3.05, 0, 0.1, 0x9c2f35], ['A', 4.88, 5.02, -0.3, 3.05, 0, 0.12, 0xe2e2dd], ['A', 5.98, 6.18, -0.3, 3.05, 0, 0.12, 0xe2e2dd], ['N', 17.82, 18.2, -0.8, 3.05, 0, 0.1, 0x9c2f35], ['N', 11.7, 12.15, -0.8, 3.05, 0, 0.1, 0x9c2f35],
    ['A', 12, 12.6, -0.8, 3.7, 0, 0.1, 0xcdc8bd], ['A', 13.9, 14.5, -0.8, 3.7, 0, 0.1, 0xcdc8bd], ['S', 0, 3.89, 3.85, 4.1, 0, 0.9, 0xcfcbc0],
    ...[0.3, 1, 1.7, 2.4, 3.1].map((u) => ['S', u, u + 0.55, 4.1, 4.35, 0.5, 0.8, 0x8f3b2c]), ['S', 0.1, 3.8, 4.35, 5.05, 0.45, 0.78, 0x34502f],
    ['P', 0.6, 6.2, 2.42, 2.55, 1.4, 4.2, 0xdcdad4], ['P', 1.4, 5.4, 2.55, 2.75, 2, 3.6, 0xdcdad4], ['P', 0.7, 0.78, -0.4, 2.45, 4.05, 4.13, 0xd0d0cc], ['P', 6, 6.08, -0.4, 2.45, 4.05, 4.13, 0xd0d0cc], ['P', 0.6, 6.2, -0.4, 1.5, 4.2, 4.3, 0x34502f],
  ],
  cloths: [['A', 0.3, 7, 7.2, 1.7, 1.2, GREEN], ['A', 7.4, 14.2, 7.2, 1.8, 1.5, 0x1b6650], ['A', 0.3, 7, 10.5, 1.7, 1.5, 0x1c5444], ['A', 7.4, 14.2, 13.8, 1.7, 1.5, GREEN], ['P', 0.2, 3.9, 7.2, 1.7, 1.4, GREEN], ['P', 4.1, 8, 7.2, 1.7, 1.4, 0x1b6650], ['P', 4.1, 8, 10.5, 1.7, 1.5, GREEN], ['P', 4.1, 8, 13.8, 1.7, 1.5, 0x1c5444], ['N', 9.7, 17.9, 10.5, 1.6, 1.3, GREEN], ['N', 9.7, 17.9, 7.2, 1.6, 1, 0x1c5444]],
  rails: [['A', 1.5, 9.6, -0.1, 0.95, 8.1, 'bars', IRON]],
  boards: [
    ['A', 4.5, 6.6, 3.15, 3.82, 0.1, 'acharnonReto', 0.3], ['N', 14.2, 16.6, 3.15, 3.85, 0.1, 'acharnonReto', 0.3], ['A', 0.2, 1.15, 3.2, 3.95, 0.05, 'acharnonOxi'], ['A', 9, 9.95, 3.2, 3.95, 0.05, 'acharnonOxi'], ['N', 10.4, 11.35, 3.2, 3.95, 0.05, 'acharnonOxi'],
    ['A', 0.5, 4.85, 0.1, 0.95, 0.12, 'acharnonToys'], ['A', 6.25, 9.8, 0.1, 0.95, 0.12, 'acharnonToys'], ['N', 12.2, 17.8, 0.1, 0.9, 0.12, 'acharnonToys'], ['A', 10.15, 11.9, 0, 3.2, 0.07, 'acharnonFruit', 0.15], ['A', 12.65, 13.85, 0.05, 3, 0.07, 'acharnonLattice'], ['S', 0.15, 3.7, 0, 3.7, 0.07, 'acharnonService'],
    ['P', 1, 4.1, 3.2, 3.8, 0.1, 'acharnonEverly', 0.12], ['P', 4.35, 11.4, 3.15, 3.9, 0.14, 'acharnonChemist', 0.15], ['P', 4.45, 7.6, 0, 3.1, 0.06, 'acharnonTag'], ['P', 8.2, 11.3, 0, 3.1, 0.06, 'acharnonTag'], ['P', 0.6, 6.2, -0.1, 1.5, 4.33, 'acharnonLeaves'],
  ],
  pictures: {
    acharnonReto: reto, acharnonOxi: [100, 80, oxi], acharnonToys: [420, 82, heap(5, ['#a83a34', '#c9b48a', '#3f6f8c', '#d8d2c4', '#7a5a3c', '#5c8a5a', '#c77aa0'], 0.1)], acharnonFruit: [165, 300, fruit], acharnonLattice: [110, 270, irons], acharnonService: [290, 302, service], acharnonLeaves: [350, 100, leaves],
    acharnonEverly: plate(248, 48, '#cfcac0', [['JOHNEVERLY', 0.54, 'slab', 36, '#8e2b2c']]), acharnonChemist: plate(660, 70, '#123f33', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 56, '#3fc06a']]), acharnonTag: [250, 246, shutter('#2c4038', '#1b2b25', '#7fa3a6', '#2c2a4c', 7)],
  },
  glows: [['A', 3, 1.2, 3, 2.6, 1.8, 0.9], ['A', 8, 1.2, 3, 2.6, 1.8, 0.9], ['N', 15, 1.2, 3, 2.6, 1.8, 0.9]],
  street: [['mulberry', 'A', 4.8, 7.6, 1.93], ['mulberry', 'A', 10.7, 7.6, 2.01], ['mulberry', 'P', 5.3, 7.6, 1.75], ['mulberry', 'P', 11, 7.6, 1.75]],
};

const SLATE = 0x8790a3, PALE = '#cfd2d6', NAVY = '#262b52';
/** A line that stands for the owner's name and number, which are left out. */
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let k = 0; k < w; ) { const a = h * (0.35 + 0.4 * r()); if (r() > 0.14) g.fillRect(x + k, y - h * 0.3, a * 0.35, h * 0.6), g.fillRect(x + k, y - h * 0.3 + h * 0.5 * r(), a, h * 0.13); k += a + 3; } };
const rites = (g, w, h) => { ground(g, w, h, PALE), says(g, 'ΓΡΑΦΕΙΟ   ΤΕΛΕΤΩΝ', w * 0.5, h * 0.3, w * 0.92, 'slab', h * 0.42, NAVY), scrawl(g, w * 0.12, h * 0.76, w * 0.42, h * 0.26, NAVY, 3), scrawl(g, w * 0.64, h * 0.76, w * 0.24, h * 0.26, NAVY, 8); };
const ritesSide = (g, w, h) => { ground(g, w, h, PALE), says(g, 'ΤΕΛΕΤΑΙ', w * 0.5, h * 0.33, w * 0.9, 'slab', h * 0.4, NAVY), scrawl(g, w * 0.08, h * 0.76, w * 0.82, h * 0.26, NAVY, 3); };
const store = (g, w, h) => { ground(g, w, h, '#8d8a87'), says(g, 'ΑΠΟΘΗΚΗ', w * 0.33, h * 0.56, w * 0.5, 'plain', h * 0.72, '#96292f', 800), (g.fillStyle = '#7d7b78'), g.fillRect(w * 0.7, 0, 3, h); for (const [t, y] of [['ΑΠΟΡΡΥΠΑΝΤΙΚΑ', 0.2], ['ΠΑΝΕΣ', 0.52], ['ΚΑΛΛΥΝΤΙΚΑ', 0.83]]) says(g, '· ' + t, w * 0.85, h * y, w * 0.27, 'plain', h * 0.25, '#2b2a2c'); };
const office = {
  name: 'acharnon-nikopoleos teletai', at: AT, seed: 16725, levels: 5, gf: 4.3, fh: 3.15, back: 1, first: 1, sun: true, paint: 0xaea292, slab: [0.2, 0xb8b0a3], worn: 0.45, flats: { rail: 'bars', iron: 0xc4c1b8, cloth: 0x2a6e5a, stripes: false },
  ring: [[29.9, -2.5, 1], [13.8, -2.7, 1], [12.8, -16.8, 0], [29.2, -17, 2], [29, -12.8, 2], [30.3, -12.8, 0]],
  frames: { N: { wall: 0 }, A: { wall: 1 } },
  storeys: { 0: [[3.9, 'blind'], [7.9, 'flats', { rail: 'bars', iron: IRON }], [12.1, 'blind'], [15.9, 'flats', { rail: 'bars', iron: IRON }], [16.08, 'blind']], 1: [[1.4, 'blind'], [12.9, 'flats'], [14.12, 'blind']] },
  plain: [['A', 0, 7.1, -0.8, 4.3, 0, 0x8a8783, 0.3], ['A', 7.1, null, -0.8, 4.3, 0, SLATE], ['N', 0, 3.85, -0.8, 4.3, 0, SLATE], ['N', 3.85, null, -0.8, 4.3, 0, 0x9d9082, 0.4]],
  panes: [
    ['A', 0.5, 4, 0, 2.7, 0.05, BIG, MARKET], ['A', 5.1, 6.9, 0.3, 2.7, 0.05, SHOP, MARKET], ['A', 7.6, 9, 0.4, 2.35, 0.05, SHOP, OFFICE], ['A', 9.5, 10.5, 0, 2.35, 0.05, DOOR], ['A', 11, 13.6, 0.7, 2.35, 0.05, BIG, OFFICE], ['N', 1, 3.4, 0.5, 2.35, 0.05, BIG, OFFICE],
    ...windows('N', 2.3, 2.4, 4.3, 3.15, 3), ...windows('N', 10, 2.4, 4.3, 3.15, 3),
  ],
  boxes: [
    ['A', 0, 14.12, 4.1, 4.3, 0, 0.45, 0xaaa9a8], ['N', 0, 3.9, 4.1, 4.3, 0, 0.45, 0xaaa9a8], ['A', 7.1, 7.5, -0.8, 2.4, 0, 0.1, 0x7b849a], ['A', 9.05, 9.45, -0.8, 2.4, 0, 0.1, 0x7b849a], ['A', 10.55, 10.95, -0.8, 2.4, 0, 0.1, 0x7b849a], ['A', 13.65, 14.12, -0.8, 2.4, 0, 0.1, 0x7b849a], ['A', 11, 13.6, -0.8, 0.7, 0, 0.08, 0xc9ccd0],
    ['N', 5.15, 6.85, 1.7, 3.65, 0, 0.06, 0xb9c4cb], ['N', 13.05, 14.75, 1.7, 3.65, 0, 0.06, 0xb9c4cb], ['N', 11.5, 12.45, 1.8, 3.8, 0, 0.06, 0xb9c4cb],
    ['N', 8.3, 8.75, -0.8, 3.9, 0, 0.16, 0xb4bec4], ['N', 8.75, 11.45, 3.3, 3.9, 0, 0.16, 0xb4bec4], ['N', 11.05, 11.45, -0.8, 3.3, 0, 0.16, 0xb4bec4], ['N', 8.1, 11.6, -0.8, 0.12, 0, 0.7, 0xa9adad],
    ['N', 4.4, 5.3, 0.1, 0.55, 0, 0.04, 0x55534e], ['N', 13.2, 14.3, 0.1, 0.55, 0, 0.04, 0x55534e], ['N', 3, 3.8, 3.3, 3.95, 0.02, 0.4, 0xd2d2cd],
  ],
  cloths: [['A', 0.1, 7, 3.95, 1.4, 0.5, 0xc4c3bb], ['A', 7.2, 14, 4.08, 1.2, 0.5, 0xcdccc6], ['A', 1.6, 12.8, 10.5, 1.5, 0.4, 0x24614f], ['A', 1.6, 12.8, 13.65, 1.5, 0.4, 0x2a6e5a], ['N', 4, 7.8, 10.5, 1.8, 0.8, 0x2f6a5a], ['N', 12.2, 15.8, 10.5, 1.8, 0.7, 0x2a6e5a], ['N', 4, 7.8, 13.65, 1.9, 0.5, 0xa9aca6]],
  rails: [['A', 7.6, 12.8, -0.1, 0.95, 8.6, 'bars', IRON]],
  boards: [['A', 7.25, 13.95, 2.42, 3.5, 0.14, 'acharnonRites', 0.12], ['N', 0.3, 2.95, 2.45, 3.6, 0.14, 'acharnonRitesSide', 0.12], ['A', 0.2, 7, 2.75, 3.45, 0.08, 'acharnonStore'], ['A', 0.3, 7, -0.05, 1.3, 0.75, 'acharnonBuckets'], ['N', 8.78, 11.03, 0.12, 3.3, 0.07, 'acharnonGates'], ['N', 5.35, 6.65, 1.9, 3.45, 0.09, 'acharnonBlind'], ['N', 13.25, 14.55, 1.9, 3.45, 0.09, 'acharnonBlind'], ['N', 11.65, 12.3, 2, 3.6, 0.09, 'acharnonBlind']],
  pictures: { acharnonRites: [640, 104, rites], acharnonRitesSide: [292, 126, ritesSide], acharnonStore: [646, 66, store], acharnonBuckets: [560, 112, heap(11, ['#c23a34', '#2f6fae', '#2f9a5a', '#d8b43c', '#7a3f8c', '#d9d9d4', '#36322f', '#c9628c'], 0.02)], acharnonGates: [200, 280, irons], acharnonBlind: [90, 120, blind] },
  glows: [['A', 10.5, 1.2, 3, 2.6, 1.7, 0.8], ['A', 3, 1.2, 3, 2.6, 1.8, 0.9]],
  street: [['mulberry', 'A', 3.7, 7.6, 1.66]],
};

const LILAC = '#b9b6c6';
const napoli = (g, w, h) => {
  ground(g, w, h, '#d9d6cf'); const m = h * 0.7;
  for (const x of [0.1, 0.83]) (g.fillStyle = '#2c7a4c'), g.fillRect(w * x, m * 0.1, w * 0.025, m * 0.46), (g.fillStyle = '#b3202c'), g.fillRect(w * (x + 0.055), m * 0.1, w * 0.025, m * 0.46);
  says(g, 'NAPOLI  MODA', w * 0.5, m * 0.36, w * 0.56, 'plain', m * 0.56, '#b3202c', 800), says(g, 'OUTLET', w * 0.52, m * 0.81, w * 0.3, 'plain', m * 0.3, '#b3202c');
  (g.fillStyle = LILAC), g.fillRect(0, m, w, h - m), says(g, 'ΕΠΩΝΥΜΑ ΡΟΥΧΑ', w * 0.24, h * 0.86, w * 0.42, 'plain', h * 0.2, '#a8242e'), says(g, 'ΑΝΔΡΙΚΑ - ΓΥΝΑΙΚΕΙΑ', w * 0.76, h * 0.86, w * 0.44, 'plain', h * 0.2, '#a8242e');
};
const prices = (g, w, h) => { ground(g, w, h, '#a8222c'); const r = dice(3); for (let k = 0; k < 11; k++) (g.fillStyle = 'rgba(240,225,222,.75)'), g.fillRect(w * 0.18, h * (0.04 + 0.087 * k), w * (0.4 + 0.24 * r()), 3), says(g, ['3,90€', '4,90€', '4,90€', '9,90€'][k % 4], w * 0.5, h * (0.075 + 0.087 * k), w * 0.8, 'plain', h * 0.04, '#f4ecea', 800); };
const inside = (g, w, h) => { ground(g, w, h, '#d9d6cf'), (g.fillStyle = '#2c7a4c'), g.fillRect(w * 0.42, 0, w * 0.13, h), (g.fillStyle = '#e8e6e0'), g.fillRect(w * 0.55, 0, w * 0.13, h), (g.fillStyle = '#b3202c'), g.fillRect(w * 0.68, 0, w * 0.13, h), says(g, 'ΕΠΩΝΥΜΑ ΡΟΥΧΑ', w * 0.21, h * 0.54, w * 0.38, 'plain', h * 0.42, '#a8242e'); };
const moda = {
  name: 'acharnon-nikopoleos napoli', at: AT, seed: 16858, levels: 6, gf: 4.95, fh: 3.15, back: 1, first: 1, sun: true, paint: 0xc4bcad, slab: [0.2, 0xbfb8aa], worn: 0.3, flats: { rail: 'bars', iron: 0xaeaca4, cloth: 0x1f6b52, stripes: false },
  ring: [[36.9, 5.3, 0], [37, 14.3, 2], [34.4, 14.2, 2], [34.3, 15.5, 0], [15.8, 14.8, 2], [15.8, 14.1, 2], [14.4, 14.1, 1], [13.9, 4.9, 1]],
  frames: { A: { wall: 6 }, N: { wall: 7 } },
  storeys: { 6: [[9.24, 'flats']], 7: [[1.5, 'blind'], [8.5, 'flats'], [16.4, 'blind'], [23.04, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.95, 0, 0xcfccc4], ['N', 0, 14.3, -0.8, 4.95, 0, 0xb5ac9d, 0.3], ['N', 14.3, null, -0.8, 4.95, 0, 0xcfccc4]],
  panes: [
    ['A', 0.6, 4.1, 0.35, 2.85, 0.05, BIG, CLOTHES, 2], ['A', 4.75, 5.8, 0, 2.85, 0.05, SHOP, CLOTHES], ['A', 5.9, 8.4, 0.35, 2.85, 0.05, BIG, CLOTHES], ['N', 15, 18.4, 0.35, 2.85, 0.05, BIG, CLOTHES, 2], ['N', 19.1, 22.4, 0.35, 2.85, 0.05, BIG, CLOTHES, 2],
    ['N', 6.6, 8.2, 0, 2.7, 0.05, DOOR],
    ...windows('N', 10.6, 2.4, 4.95, 3.15, 4), ...windows('N', 14.3, 2.4, 4.95, 3.15, 4),
  ],
  cloths: [
    ...[11.1, 14.25, 17.4].flatMap((y, k) => [['A', 0.1, 4.6, y, 1.8, 1.5, [0x1f6b52, 0x1a614a, 0x237058][k]], ['A', 4.7, 9.1, y, 1.8, 1.45, [0x1c644e, 0x206b54, 0x1c644e][k]], ['N', 16.7, 22.9, y, 1.7, 1.4, [0x1f6b52, 0x1a614a, 0x237058][k]]]), ['A', 5.6, 9.1, 7.95, 1.5, 0.6, 0x1f6b52],
  ],
  rails: [['A', 1.5, 9, -0.1, 0.95, 8.6, 'bars', IRON]],
  boards: [
    ['N', 3, 4.3, 1.7, 3.2, 0.05, 'acharnonBlind'], ['N', 11.6, 12.9, 1.7, 3.2, 0.05, 'acharnonBlind'], ['A', 0.02, 8.9, 3.2, 4.72, 0.1, 'acharnonNapoli', 0.25], ['N', 14.3, 23, 3.2, 4.72, 0.1, 'acharnonNapoli', 0.25], ['A', 0.04, 0.55, 0.1, 3.18, 0.12, 'acharnonPrices'], ['A', 4.15, 4.7, 0.1, 3.18, 0.12, 'acharnonPrices'], ['A', 8.42, 8.9, 0.1, 3.18, 0.12, 'acharnonPrices'], ['N', 14.35, 14.95, 0.1, 3.18, 0.12, 'acharnonPrices'], ['N', 18.45, 19.05, 0.1, 3.18, 0.12, 'acharnonPrices'], ['N', 22.45, 23, 0.1, 3.18, 0.12, 'acharnonPrices'],
    ['A', 0.6, 4.1, 2.85, 3.18, 0.08, 'acharnonFlag', 0.15], ['A', 4.75, 8.4, 2.85, 3.18, 0.08, 'acharnonFlag', 0.15], ['N', 15, 18.4, 2.85, 3.18, 0.08, 'acharnonFlag', 0.15], ['N', 19.1, 22.4, 2.85, 3.18, 0.08, 'acharnonFlag', 0.15],
  ],
  pictures: { acharnonNapoli: [690, 120, napoli], acharnonPrices: [54, 300, prices], acharnonFlag: [340, 34, inside], acharnonBlind: [90, 120, blind] },
  glows: [['A', 2.4, 1.2, 3, 2.8, 2, 1.1], ['A', 6.8, 1.2, 3, 2.8, 2, 1.1], ['N', 18.8, 1.2, 3, 3.6, 2, 1]],
  street: [['clear', 'A', 12.2, 8.7, 2, 'tree'], ['mulberry', 'A', 3.3, 7.6, 1.49]],
};

const TILE = 0x4d587c;
const photo = (g, w, h) => { ground(g, w, h, '#a8332a'), (g.fillStyle = '#cfc9bd'), g.beginPath(), g.moveTo(w * 0.5, h), g.lineTo(w * 0.62, 0), g.lineTo(w, 0), g.lineTo(w, h), g.fill(), (g.fillStyle = '#d99a2c'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.5, h * 0.62), g.lineTo(w * 0.47, h), g.fill(), says(g, 'Kodak', w * 0.25, h * 0.3, w * 0.4, 'plain', h * 0.32, '#e8c24a', 800), says(g, 'EXPRESS', w * 0.25, h * 0.6, w * 0.42, 'plain', h * 0.24, '#e6ddd0', 800), (g.fillStyle = '#25252a'), g.fillRect(w * 0.66, h * 0.16, w * 0.1, h * 0.6), scrawl(g, w * 0.8, h * 0.3, w * 0.16, h * 0.18, '#a8332a', 4), scrawl(g, w * 0.8, h * 0.66, w * 0.16, h * 0.14, '#3a3a3e', 6); };
function indiko(g, w, h) {
  ground(g, w, h, '#2b2a30'); const r = dice(13), Y = (y) => h * (1 - y / 4.7);
  (g.fillStyle = '#2f8fae'), g.fillRect(0, Y(4.7), w, h * 0.12), says(g, 'ΙΝΔΙΚΟ ΜΑΓΑΖΙ', w * 0.5, Y(4.42), w * 0.5, 'plain', h * 0.065, '#a8302f', 800), (g.fillStyle = '#d6dadb'), g.fillRect(w * 0.04, Y(4.55), w * 0.16, h * 0.06), g.fillRect(w * 0.8, Y(4.55), w * 0.16, h * 0.06);
  (g.fillStyle = '#c9c4b8'), g.fillRect(0, Y(4.14), w, h * 0.06); (g.fillStyle = '#2aa3b8'), g.fillRect(0, Y(3.8), w * 0.64, h * 0.23), (g.fillStyle = '#dfe6e6'), g.fillRect(w * 0.32, Y(3.7), w * 0.3, h * 0.17), (g.fillStyle = '#74206e'), g.fillRect(w * 0.66, Y(3.8), w * 0.34, h * 0.31), says(g, 'Fax', w * 0.83, Y(3.45), w * 0.26, 'plain', h * 0.07, '#efe6ee', 800), scrawl(g, w * 0.7, Y(2.95), w * 0.26, h * 0.04, '#e6d6e6', 9), scrawl(g, w * 0.05, Y(3.45), w * 0.22, h * 0.05, '#e6f0f0', 12);
  (g.fillStyle = '#efe9ee'), g.fillRect(0, Y(2.72), w * 0.68, h * 0.08), says(g, 'ΚΟΣΜΗΜΑΤΑ · ΜΠΙΖΟΥ · ΡΟΛΟΓΙΑ', w * 0.34, Y(2.53), w * 0.64, 'plain', h * 0.045, '#8c2468', 800);
  for (let row = 0; row < 7; row++) for (let x = w * 0.02; x < w * 0.64; x += 13) (g.fillStyle = ['#c9c6cf', '#8c5a8c', '#3f7f9c', '#b8485c', '#d8c890', '#4a4a55'][Math.floor(r() * 6)]), g.fillRect(x, Y(2.2 - 0.3 * row), 10, h * (0.03 + 0.02 * r()));
  (g.fillStyle = '#d5d6d3'), g.fillRect(w * 0.66, Y(2.72), 6, h), g.fillRect(w * 0.97, Y(2.3), 6, h), g.fillRect(0, Y(0.15), w * 0.66, h * 0.03); for (let k = 0; k < 26; k++) (g.fillStyle = ['#7a5a6c', '#b8a07a', '#4a6f7c'][k % 3]), g.fillRect(w * (0.71 + 0.22 * r()), Y(0.5 + 1.7 * r()), 9, 12);
}
const grille = (g, w, h) => { ground(g, w, h, '#22262a'); (g.fillStyle = '#39444c'), g.fillRect(w * 0.05, h * 0.1, w * 0.55, h * 0.75), (g.strokeStyle = 'rgba(150,155,160,.35)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), (g.fillStyle = '#6a6c6c'), g.fillRect(w * 0.6, 0, 5, h), g.fillRect(0, 0, w, 4), g.fillRect(0, h * 0.95, w, h * 0.05); };
const tiles = [0, 1, 2, 3, 4, 5].map((k) => 0.1 + 0.85 * k);
const indian = {
  name: 'acharnon-nikopoleos indiko', at: AT, seed: 16724, levels: 6, gf: 5, fh: 3.1, back: 1, first: 1, sun: true, paint: 0xbcb3a3, slab: [0.24, 0xc6c1b6], worn: 0.25, flats: { rail: 'bars', iron: 0xcfcdc6, cloth: 0x4a5c7a, stripes: false },
  ring: [[12.8, -16.8, 1], [11.5, -29.9, 1], [31, -26.8, 0], [30.8, -19.6, 2], [26.7, -19.8, 2], [26.7, -19, 2], [24.2, -19.2, 2], [24.4, -20.5, 2], [21.2, -20.8, 2], [21.2, -16.9, 0]],
  frames: { A: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[13.14, 'flats']] },
  plain: [['A', 0, 5.3, -0.8, 5, 0, TILE], ['A', 5.3, null, -0.8, 5, 0, 0xa39c90], ['N', 0, null, -0.8, 5, 0, 0xb3aa9b, 0.3]],
  panes: [['A', 10.8, 11.8, 0.1, 2.9, 0.05, DOOR], ['A', 11.9, 12.8, 0.1, 2.9, 0.05, SHOP, OFFICE]],
  boxes: [
    ...tiles.flatMap((y) => [['A', 0, 0.62, y, y + 0.03, 0, 0.03, 0xc9ccd2], ['A', 4.42, 5.28, y, y + 0.03, 0, 0.03, 0xc9ccd2]]), ['A', 9.62, 10.25, 0.1, 2.35, 0, 0.12, 0x2aa3b8], ['A', 10.5, 13.1, 3.1, 3.35, 0, 0.7, 0xb9b3a7], ['A', 10.5, 10.75, -0.8, 3.1, 0, 0.12, 0xc4c0b6], ['A', 12.85, 13.12, -0.8, 3.1, 0, 0.12, 0xc4c0b6],
  ],
  cloths: [['A', 5.4, 9.5, 4.02, 0.9, 0.2, 0xc4bfb2], ['A', 5.6, 9, 7.9, 1.4, 0.6, 0x3a4a78]],
  boards: [['A', 0.65, 4.4, 3.85, 4.72, 0.12, 'acharnonKodak', 0.1], ['A', 0.65, 4.4, 0, 3.85, 0.06, 'acharnonGrille'], ['A', 5.35, 9.5, 0, 4.65, 0.07, 'acharnonIndiko', 0.25]],
  pictures: { acharnonKodak: [375, 87, photo], acharnonGrille: [200, 205, grille], acharnonIndiko: [370, 414, indiko] },
  glows: [['A', 7.4, 1.2, 3, 2.6, 1.9, 1.1]],
  street: [['clear', 'A', 2.1, 9.1, 2, 'tree'], ['mulberry', 'A', 3.1, 7.6, 1.84], ['mulberry', 'A', 10.9, 7.6, 1.84]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_12': { 506: toto, 17598: block, 16725: office, 16858: moda, 16724: indian } };
