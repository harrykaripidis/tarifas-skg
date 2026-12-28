// Αχαρνών: the Hotel Xenophon and the EKO station under its block of flats. Measured on Mapillary 1497993490613533, 203080615480488, 811062303648172 and 129332219876437 (August 2022).
// The photographs lie about 3.8 m further along the avenue than the map: all u here are brought back to the walls of the map.
import { BIG, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [-541, -4395];
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.3, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const scrawl = (g, x, y, w, size, col) => { (g.fillStyle = col); for (let a = x, k = 0; a < x + w; k++) { const b = size * (0.5 + 0.35 * ((k * 7) % 4)); g.fillRect(a, y, Math.min(b, x + w - a), size * 0.55), (a += b + size * 0.3); } };

/** Show windows: the upper half behind a pale green blind, wares below. */
function blinds(g, w, h) {
  ground(g, w, h, '#3b4143'), shade(g, 6, 6, w - 12, h - 12, '#232b2d', '#14181a');
  for (let k = 0; k < 26; k++) (g.fillStyle = ['#8f9694', '#56666c', '#7a4a42', '#3b4f62', '#6b7472', '#a9adaa', '#454c4e'][(k * 5) % 7]), g.fillRect(w * (0.05 + 0.034 * k), h * (0.6 + 0.12 * (k % 3) + 0.02 * ((k * 3) % 4)), w * (0.016 + 0.006 * (k % 3)), h * (0.1 - 0.02 * ((k * 3) % 4)));
  shade(g, 6, 6, w - 12, h * 0.52, '#c3d8cb', '#a9c4b7'), (g.fillStyle = '#5d6664'), g.fillRect(w / 2 - 3, 0, 6, h);
}
function entrance(g, w, h) {
  ground(g, w, h, '#17191b'), shade(g, w * 0.28, h * 0.1, w * 0.44, h * 0.9, '#33393b', '#0e1011');
  for (const x of [0.03, 0.75]) { (g.fillStyle = '#2a2c2f'), g.fillRect(w * x, h * 0.08, w * 0.22, h * 0.9), (g.fillStyle = '#b13a35'), g.fillRect(w * (x + 0.03), h * 0.13, w * 0.16, h * 0.12); for (let k = 0; k < 4; k++) (g.fillStyle = k % 2 ? '#d5d6d4' : '#7f888c'), g.fillRect(w * (x + 0.03), h * (0.3 + 0.16 * k), w * 0.16, h * 0.12); }
  (g.fillStyle = '#dfe0de'); for (const x of [0.4, 0.52]) g.fillRect(w * x, h * 0.52, w * 0.08, h * 0.2); (g.fillStyle = '#8a8f91'), g.fillRect(w * 0.495, h * 0.1, 4, h * 0.9), g.fillRect(0, 0, w, 6);
}
function posters(g, w, h) {
  ground(g, w, h, '#cfdadb'); const b = w / 4;
  shade(g, b, h * 0.32, b * 2, h * 0.68, '#a9c6d6', '#4f7f9f');
  for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#e8eff0' : '#3d6f98'), g.beginPath(), g.moveTo(b * 1.05, h * (0.42 + 0.06 * k)), g.lineTo(b * 1.95, h * (0.56 + 0.03 * k)), g.lineTo(b * 1.95, h * (0.575 + 0.03 * k)), g.lineTo(b * 1.05, h * (0.455 + 0.06 * k)), g.fill();
  for (let k = 0; k < 4; k++) shade(g, b * (2.12 + 0.2 * k), h * 0.42, b * 0.16, h * 0.5, '#dfeaf0', '#2f649a');
  says(g, 'Κλιματισμός  Ψύξη', b * 0.52, h * 0.08, b * 0.9, 'plain', h * 0.06, '#4a5154'), says(g, 'Εξαερισμός  Ηλιακή ενέργεια  Θέρμανση', b * 2, h * 0.08, b * 1.85, 'plain', h * 0.06, '#4a5154');
  scrawl(g, b * 1.2, h * 0.17, b * 1.5, h * 0.07, '#f4f8f8');
  (g.fillStyle = '#d9531f'), g.fillRect(b * 0.12, h * 0.17, b * 0.72, h * 0.15), says(g, 'ACRTOOLS', b * 0.48, h * 0.245, b * 0.66, 'plain', h * 0.09, '#fff');
  (g.fillStyle = '#eef2ee'), g.fillRect(b * 0.05, h * 0.42, b * 0.9, h * 0.58), (g.fillStyle = '#57ad3f'), g.beginPath(), g.ellipse(b * 0.35, h * 0.72, b * 0.12, h * 0.17, 0.3, 0, 7), g.fill();
  for (let k = 0; k < 5; k++) g.beginPath(), g.arc(b * (0.24 + 0.075 * k), h * (0.5 + 0.012 * k * k), h * 0.026, 0, 7), g.fill();
  says(g, 'save the planet', b * 0.7, h * 0.6, b * 0.42, 'plain', h * 0.045, '#57ad3f');
  (g.fillStyle = '#e9eded'), g.fillRect(b * 3, 0, b, h), (g.fillStyle = '#3aa0c9'), g.fillRect(b * 3.42, h * 0.22, b * 0.5, h * 0.09), (g.fillStyle = '#d7352b'), g.beginPath(), g.moveTo(b * 3.4, h * 0.2), g.lineTo(b * 3.68, h * 0.03), g.lineTo(b * 3.96, h * 0.2), g.fill(), (g.fillStyle = '#e2a22e'), g.fillRect(b * 3.42, h * 0.31, b * 0.5, h * 0.06);
  (g.fillStyle = '#2f3436'), g.beginPath(), g.ellipse(b * 3.62, h * 0.86, b * 0.2, h * 0.16, -0.4, 0, 7), g.fill();
  (g.fillStyle = '#59615f'); for (let k = 0; k <= 4; k++) g.fillRect(k * b - 2, 0, 4, h); g.fillRect(0, 0, w, 4);
}
function garage(g, w, h) {
  ground(g, w, h, '#1b1c1e'), shade(g, 0, h * 0.2, w, h * 0.8, '#26282a', '#0f1011');
  (g.fillStyle = '#55534f'), g.fillRect(w * 0.16, h * 0.45, w * 0.3, h * 0.5), (g.fillStyle = '#7b7568'), g.fillRect(w * 0.27, h * 0.52, w * 0.12, h * 0.43), (g.fillStyle = '#08090a'), g.fillRect(w * 0.55, h * 0.48, w * 0.34, h * 0.52);
  ground(g, w, h * 0.17, '#85888a'), (g.fillStyle = '#5d6062'); for (let y = 4; y < h * 0.17; y += 7) g.fillRect(0, y, w, 2);
}
function louvres(g, w, h) { ground(g, w, h, '#8b9092'); for (let k = 0; k < 5; k++) (g.fillStyle = '#25282a'), g.beginPath(), g.arc(w / 2, h * (0.1 + 0.2 * k), w * 0.36, 0, 7), g.fill(); }
/** One white tile for each letter, as they hang on the mast. */
function mast(g, w, h) {
  const word = 'HOTEL XENOPHON', n = word.length + 1, b = h / n; ground(g, w, h, '#8d9498');
  [...word].forEach((c, k) => { if (c !== ' ') (g.fillStyle = '#eef1f2'), g.fillRect(2, k * b + 2, w - 4, b - 4), says(g, c, w / 2, (k + 0.54) * b, w * 0.8, 'plain', b * 0.78, '#2467ae', 800); });
  (g.fillStyle = '#eef1f2'), g.fillRect(2, h - b + 2, w - 4, b - 4), says(g, '★★★', w / 2, h - b * 0.46, w * 0.85, 'plain', b * 0.34, '#2467ae');
}
const swiss = (g, w, h) => { ground(g, w, h, '#c8202c'), (g.fillStyle = '#fff'), g.fillRect(w * 0.44, h * 0.2, w * 0.12, h * 0.6), g.fillRect(w * 0.3, h * 0.41, w * 0.4, h * 0.18); };
const europe = (g, w, h) => { ground(g, w, h, '#27408f'), (g.fillStyle = '#f0c92f'); for (let k = 0; k < 12; k++) g.beginPath(), g.arc(w / 2 + Math.cos(k * 0.5236) * h * 0.3, h / 2 + Math.sin(k * 0.5236) * h * 0.3, 2, 0, 7), g.fill(); };
const greek = (g, w, h) => { ground(g, w, h, '#f2f4f6'), (g.fillStyle = '#1f5aa8'); for (let k = 0; k < 9; k += 2) g.fillRect(0, (k * h) / 9, w, h / 9); g.fillRect(0, 0, h * 0.55, h * 0.555), (g.fillStyle = '#f2f4f6'), g.fillRect(h * 0.22, 0, h * 0.11, h * 0.555), g.fillRect(0, h * 0.22, h * 0.55, h * 0.11); };

const WHITE = 0xdedcd8, GLASS = 0xd3ddd9, GREY = 0xb3b4bc;
const HF = 3.05, HG = 4.6, floor = (k) => HG + HF * (k - 1), up = [1, 2, 3, 4, 5, 6], walls = [2.8, 8.6, 14.4, 20.2, 26];
const bays = [[0.3, 2.6], [3.2, 8.2], [9, 14], [14.8, 19.8], [20.6, 25.6], [26.4, 31.2]];
const hotel = {
  name: 'acharnon-h5 xenophon', at: AT, seed: 28710, levels: 7, gf: HG, fh: HF, back: 0, first: 1, paint: WHITE, slab: [0.3, WHITE],
  ring: [[-5.6, -31.9, 1], [-2.6, -35, 1], [27.6, -33.9, 1], [29.6, -31.2, 1], [23.6, 7.8, 0], [14.3, 5.9, 2], [15.2, -1.8, 2], [7.6, -4, 2], [7.4, 3.5, 0], [-3.6, 1.4, 1]],
  flats: { rail: 'wall', cloth: false },
  // The mast with the name stands square to the avenue, so that it is read from far up and down the road.
  frames: { C: { wall: 0 }, R: { wall: 1 }, R2: { wall: 2 }, B: { wall: 3 }, H: { wall: 9 }, S: { wall: 9, from: [0.1, 2.5], to: [0.1, 1.5] }, N: { wall: 9, from: [-0.15, 1.5], to: [-0.15, 2.5] } },
  storeys: { 0: [[4.36, 'blind', { tint: GREY }]], 9: [[31.9, 'blind', { tint: GREY }], [33.36, 'blind']] },
  plain: ['C', 'R', 'R2', 'B', 'H'].map((f) => [f, 0, null, -0.8, HG, 0, WHITE]),
  panes: [
    ['H', 0.5, 15.8, HG + 0.75, HG + 2.45, 0.04, BIG, OFFICE, 8, 1], ['H', 16.2, 31.4, HG + 0.75, HG + 2.45, 0.04, BIG, OFFICE, 8, 1], ['C', 0.5, 3.9, HG + 0.75, HG + 2.45, 0.04, BIG, OFFICE, 2, 1],
    ...[2, 3, 4, 5, 6].flatMap((k) => [...bays.map(([a, z], n) => ['H', a, z, floor(k) + 0.1, floor(k) + 2.25, 0.04, BIG, OFFICE, n ? 2 : 1, k]), ['C', 0.8, 3.6, floor(k) + 0.1, floor(k) + 2.25, 0.04, BIG, OFFICE, 1, k]]),
  ],
  boxes: [
    ...[...up, 7].flatMap((k) => [['H', -0.54, 31.8, floor(k) - 0.42, floor(k), 0, 1.3, WHITE], ['C', 0, 4.9, floor(k) - 0.41, floor(k) - 0.01, 0, 1.29, WHITE], ['H', 31.74, 31.8, floor(k), floor(k) + 0.9, 0, 1.28, GLASS]]),
    ...[2, 3, 4, 5, 6].flatMap((k) => walls.map((u) => ['H', u, u + 0.1, floor(k), floor(k) + HF - 0.42, 0, 1.15, 0xe8e7e4])),
    ['H', -0.13, 0.08, 7.4, 22.9, 1.3, 2.5, 0x8d9498],
    ...[2.5, 7, 11.5, 16, 20.5, 25, 29.5].map((u) => ['H', u, u + 0.05, HG, HG + 2.7, 1.5, 1.55, 0xe4e4e2]),
  ],
  rails: [...[...up, 7].flatMap((k) => [['H', -0.5, 31.8, floor(k), 0.9, 1.26, 'glass', GLASS], ['C', 0, 4.86, floor(k), 0.9, 1.26, 'glass', GLASS]]), ['H', 0.5, 7, -0.1, 0.95, 4.6, 'bars', 0x4d3a35]],
  boards: [
    ['H', 1, 4.9, 0.1, 3.5, 0.05, 'blinds', 0.15], ['H', 10.7, 14.9, 0.1, 3.5, 0.05, 'blinds', 0.15], ['H', 5.4, 10.2, 2.75, 3.65, 0.06, 'soldatos'], ['H', 6.5, 10.3, 0, 2.45, 0.05, 'entrance', 0.15], ['H', 15, 23, 0.1, 3.5, 0.05, 'posters', 0.1],
    ['H', 24, 25.1, 0.6, 4, 0.08, 'louvres'], ['H', 25.3, 31.4, 0, 3.8, 0.05, 'garage'],
    ['S', 0, 1, 7.4, 22.9, 0.03, 'mast', 0.4], ['N', 0, 1, 7.4, 22.9, 0.03, 'mast', 0.4],
    ...[[2.5, 'greek'], [7, 'swiss'], [11.5, 'europe'], [16, 'swiss'], [20.5, 'europe'], [25, 'swiss'], [29.5, 'greek']].map(([u, f]) => ['H', u + 0.06, u + 1.1, HG + 1.95, HG + 2.65, 1.53, f]),
  ],
  pictures: {
    blinds: [312, 272, blinds], entrance: [342, 220, entrance], posters: [700, 298, posters], louvres: [60, 180, louvres], garage: [305, 190, garage], mast: [60, 930, mast],
    soldatos: [560, 105, (g, w, h) => { ground(g, w, h, '#e6e4e0'), g.save(), g.scale(1.45, 1), says(g, 'ΣΟΛΔΑΤΟΣ', w / 2.9, h * 0.42, (w * 0.97) / 1.45, 'slab', h * 0.86, '#55585b', 800), g.restore(), scrawl(g, w * 0.03, h * 0.86, w * 0.94, h * 0.09, '#85888a'); }],
    swiss: [66, 44, swiss], europe: [66, 44, europe], greek: [66, 44, greek],
  },
  // The strip in the middle of the avenue is bare here in the photographs.
  street: [...[4.3, 13.8, 23.3, 32.8].map((u) => ['clear', 'H', u, 6, 2, 'tree']), ...[0, 5, 10, 15, 20, 25, 30].map((u) => ['clear', 'H', u, 13.2, 3.4, 'tree'])],
  glows: [['H', 8.4, 1.3, 3.2, 2.6, 2, 1], ['H', 13, 1.3, 2.8, 2.4, 1.9, 1]],
};

const CREAM = 0xdccfb8, RED = 0xb01a2e, STEEL = 0x7d828c, GREEN = 0x1f8a68, DEEP = -7;
/** The white of the fascia ends in a wave, and from there on it is red. */
function fascia(g, w, h) {
  ground(g, w, h, '#d6d2cb'), (g.fillStyle = '#b01a2e'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.9), g.lineTo(w * 0.8, h * 0.86), g.bezierCurveTo(w * 0.9, h * 0.82, w * 0.88, 0, w, 0), g.lineTo(w, h), g.fill();
  says(g, 'EKO', w * 0.17, h * 0.46, w * 0.2, 'plain', h * 0.62, '#23407c', 800);
}
function offers(g, w, h) {
  ground(g, w, h, '#dcdad5'); for (const [x, a, b] of [[0.25, '#26282a', '#b8202e'], [0.5, '#4a4c50', '#7b7e82'], [0.74, '#c22333', '#c22333']]) (g.fillStyle = '#efeeeb'), g.fillRect(w * x - 38, h * 0.12, 76, h * 0.78), scrawl(g, w * x - 32, h * 0.2, 60, 8, '#6b6e72'), (g.fillStyle = a), g.fillRect(w * x - 38, h * 0.52, 76, h * 0.38), (g.fillStyle = b), g.beginPath(), g.moveTo(w * x - 38, h * 0.62), g.lineTo(w * x + 38, h * 0.42), g.lineTo(w * x + 38, h * 0.62), g.fill();
}
function pump(g, w, h) {
  ground(g, w, h, '#e4e4e1'), (g.fillStyle = '#1d1f22'), g.fillRect(w * 0.2, h * 0.2, w * 0.6, h * 0.42), (g.fillStyle = '#9fb0a8'), g.fillRect(w * 0.28, h * 0.25, w * 0.44, h * 0.1), (g.fillStyle = '#b01a2e'), g.fillRect(0, h * 0.08, w, h * 0.05);
  (g.strokeStyle = '#141517'), (g.lineWidth = 5); for (const x of [0.1, 0.9]) g.beginPath(), g.moveTo(w * x, h * 0.25), g.quadraticCurveTo(w * (x < 0.5 ? 0.24 : 0.76), h * 0.95, w * x, h * 0.6), g.stroke();
}
function shop(g, w, h) {
  ground(g, w, h, '#1f2123'), shade(g, 8, 8, w - 16, h - 12, '#3a3d3f', '#17191a'); for (let k = 0; k < 40; k++) (g.fillStyle = ['#b23a33', '#d3d2cb', '#4c6c8d', '#c69a35', '#5b6163'][(k * 3) % 5]), g.fillRect(w * (0.06 + 0.046 * (k % 20)), h * (k < 20 ? 0.42 : 0.62), w * 0.03, h * 0.12);
  (g.fillStyle = '#6f7476'); for (const x of [0, 0.33, 0.66, 0.985]) g.fillRect(w * x, 0, 7, h);
}
function totem(g, w, h) {
  ground(g, w, h, '#e6e6e3'), shade(g, 0, 0, w, h * 0.4, '#c52338', '#9d1427'), says(g, 'EKO', w / 2, h * 0.47, w * 0.8, 'plain', w * 0.36, '#23407c', 800);
  [['parking', 0.56], ['car wash', 0.645]].forEach(([t, y]) => { (g.fillStyle = '#2b2d30'), g.fillRect(w * 0.08, h * (y - 0.033), w * 0.84, h * 0.066), says(g, t, w / 2, h * y, w * 0.7, 'plain', w * 0.14, '#e9e9e6'); });
  for (const y of [0.74, 0.83]) scrawl(g, w * 0.08, h * (y - 0.015), w * 0.34, w * 0.09, '#b01a2e'), (g.fillStyle = '#1a1416'), g.fillRect(w * 0.48, h * (y - 0.033), w * 0.44, h * 0.066), says(g, y < 0.8 ? '1.938' : '1.999', w * 0.7, h * y, w * 0.4, 'plain', w * 0.17, '#f3dfe0');
}
const EG = 5.3, EF = 3;
const eko = {
  name: 'acharnon-h5 eko', at: AT, seed: 1322, levels: 6, gf: EG, fh: EF, back: 1, first: 1, paint: CREAM, slab: [0.24, 0xcfc4b2],
  ring: [[3.8, 2.8, 2], [4, 7.5, 2], [9.2, 7.3, 2], [9.2, 8.5, 2], [14.6, 8.9, 2], [14.3, 11.7, 2], [18.2, 12, 2], [18.6, 6.8, 0], [22.8, 7.7, 1], [20.5, 27.4, 1], [-2.3, 26.1, 1], [-3.6, 1.4, 0]],
  flats: { rail: 'bars', iron: 0x35322f, cloth: false },
  // The forecourt runs through under the flats to the side street: the ground floor has its walls only seven metres further in.
  frames: { B: { wall: 8 }, P: { wall: 9 }, M: { wall: 10 }, A: { wall: 10, from: [0, DEEP], to: [24.74, DEEP] }, end: { wall: 10, from: [0, 0], to: [0, DEEP] }, S: { wall: 10, from: [10.2, 5.4], to: [10.2, 4] }, N: { wall: 10, from: [9.9, 4], to: [9.9, 5.4] } },
  storeys: { 10: [[3.5, 'blind'], [11.4, 'flats'], [19.2, 'flats'], [24.74, 'blind']] },
  plain: [['A', 0, null, -0.8, EG, 0, 0x6a6a6b], ['end', 0, null, -0.8, EG, 0, 0x8b8c8e], ['P', 7, null, -0.8, EG, 0, 0xb9b2a4], ['B', 0, null, -0.8, EG, 0, 0xb9b2a4]],
  panes: [1, 2, 3, 4].flatMap((k) => [['M', 0.8, 3.2, EG + EF * (k - 1), EG + EF * (k - 1) + 2.98, 0.04, WINDOW, 0, 1, k], ['M', 20, 22.4, EG + EF * (k - 1), EG + EF * (k - 1) + 2.98, 0.04, WINDOW, 0, 1, k]]),
  boxes: [
    ...[[0, 1.3], [8.7, 9.4], [16.1, 16.8], [24.1, 24.72]].map(([a, z]) => ['M', a, z, -0.8, EG - 0.02, -0.7, -0.02, STEEL]), ['M', 20, 20.6, -0.8, EG - 0.03, -5, -4.4, 0x5d6066],
    ['M', 0, 10, 4, 5.05, 0, 1.1, 0xd6d2cb], ['M', 10, 25.8, 4, 5.05, 0, 1.1, RED], ['P', 0, 9, 4.01, 5.04, 0, 1.09, RED], ['M', 0, 25.9, 5.05, 5.3, 0, 1.25, 0xd9d5cd],
    ['M', 9.4, 16.1, 2.75, 3.99, -0.3, -0.05, 0xdcdad5],
    ...[11, 13.8].map((u) => ['M', u, u + 1, -0.1, 2.05, -0.1, 0.45, 0xe4e4e1]), ['M', 10.6, 15.4, -0.1, 0.12, -0.4, 0.75, 0xb5b2aa],
    ['M', 9.92, 10.18, 3.1, 8.2, 4, 5.4, 0xd9d9d6], ['M', 9.95, 10.15, -0.2, 3.1, 4.5, 4.9, 0x9a9da0],
  ],
  floors: [['M', [[0, 0], [24.74, 0], [24.74, DEEP], [0, DEEP]], EG - 0.02, false, 0x8d8c89]],
  rails: [['M', 11, 17.5, -0.1, 0.95, 4.7, 'bars', 0x2f2c2a]],
  cloths: [2, 3, 4].flatMap((k) => [['M', 3.6, 11.3, EG + EF * k - 0.17, 1.8, k === 4 ? 0.7 : 1.3, GREEN], ['M', 11.6, 19.1, EG + EF * k - 0.17, 1.8, k === 4 ? 0.4 : 1.1, k === 4 ? 0x2c5548 : 0x1c7a5e]]),
  boards: [
    ['M', 0, 10, 4, 5.05, 1.12, 'fascia', 0.35], ['M', 9.4, 16.1, 2.75, 3.99, -0.03, 'offers', 0.1], ['M', 11, 12, 0.12, 2.05, 0.47, 'pump', 0.1], ['M', 13.8, 14.8, 0.12, 2.05, 0.47, 'pump', 0.1],
    ['A', 9.4, 16.1, 0, 2.7, 0.05, 'shop', 0.25], ['A', 2.2, 8, 0, 3.4, 0.05, 'dark'], ['A', 17.4, 23.4, 0, 2.9, 0.05, 'dark'], ['A', 18.4, 22.4, 3, 3.7, 0.06, 'wash', 0.2],
    ['S', 0, 1.4, 3.1, 8.2, 0.03, 'totem', 0.5], ['N', 0, 1.4, 3.1, 8.2, 0.03, 'totem', 0.5],
  ],
  pictures: { fascia: [700, 74, fascia], offers: [560, 104, offers], pump: [110, 212, pump], shop: [480, 194, shop], totem: [140, 510, totem], dark: [120, 70, (g, w, h) => shade(g, 0, 0, w, h, '#2c2d2f', '#121314')], wash: plate(300, 52, '#1d1f21', [['car wash', 0.54, 'plain', 32, '#c9cbca']]) },
  street: [['clear', 'M', -0.5, 5.8, 2, 'tree'], ...[1, 6, 11, 16, 21].map((u) => ['clear', 'M', u, 13.2, 3.4, 'tree'])],
  glows: [['M', 12.7, 1, 4, 3.4, 2.4, 1.6], ['M', 5, 0.6, 3.4, 3, 2.2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_9': { 28710: hotel, 1322: eko } };
