// Ασκληπιού with Ναυαρίνου and Σκουφά. Measured on Mapillary 956359128379970, 326186812766914, 370092595050527, 5181428238616514, 151626317341112, 1685936708421817, 355964353150038, 142302518327121 and 274807524743523
// (April 2022), and on 246768390860374, 340962327941123, 1447930845625955, 621293275640332 and 633545857938969 (November 2021) for what cars and light hid later.
// The clinic stands 3.5 m further back on Ασκληπιού than the map has it: two photographs from different places agree on it, and only so do its storeys come out at the height the map gives.
// The trees are evergreen in April and in November alike, so they stand here as orange trees drawn large: a mulberry would be bare in winter.
// The café house is cut out at the corner, and its arcade runs along both streets: its ground floor stands on frames of its own.
import { BIG, CAFE, DOOR, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [133, -782];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 2); };
/** Strokes that look like writing and are none. */
const scrawl = (g, x, y, w, h, col, seed, n = 5, thick = 3) => { const r = dice(seed); for (let k = 0; k < 9; k++) r(); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'); for (let k = 0; k < n; k++) { const a = x + (w * k) / n; g.beginPath(), g.moveTo(a, y + h * r()); for (let i = 0; i < 3; i++) g.quadraticCurveTo(a + (w / n) * 1.4 * r(), y + h * r(), a + (w / n) * 1.2 * r(), y + h * r()); g.stroke(); } };
const mesh = (g, x, y, w, h, col, step = 11) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.3), g.beginPath(); for (let k = x - h; k < x + w; k += step) g.moveTo(k, y), g.lineTo(k + h, y + h), g.moveTo(k + h, y), g.lineTo(k, y + h); g.stroke(), g.restore(); };

const BLACK = '#0e0d0f';
const cultivos = (g, w, h) => {
  ground(g, w, h, BLACK); (g.strokeStyle = '#e4e0da'), (g.lineWidth = h * 0.035);
  for (const s of [-1, 1]) g.beginPath(), g.ellipse(w / 2 + s * h * 0.05, h * 0.3 + s * h * 0.045, h * 0.13, h * 0.065, -0.45, 0, 7), g.stroke();
  says(g, 'CULTIVOS', w / 2, h * 0.6, w * 0.66, 'plain', h * 0.2, '#e4e0da', 600), says(g, 'COFFEE', w / 2, h * 0.79, w * 0.4, 'plain', h * 0.11, '#e4e0da', 600);
};
const valance = (g, w, h) => { ground(g, w, h, BLACK), says(g, 'CULTIVOS COFFEE', w / 2, h * 0.55, w * 0.7, 'plain', h * 0.42, '#c9c5bf', 600); };
const plaque = (text) => (g, w, h) => { ground(g, w, h, '#26246e'), (g.strokeStyle = '#d9daea'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h - 6), says(g, 'ΟΔΟΣ', w / 2, h * 0.3, w * 0.5, 'plain', h * 0.24, '#eef'), says(g, text, w / 2, h * 0.66, w * 0.86, 'plain', h * 0.34, '#eef'); };
const phone = (g, w, h) => { ground(g, w, h, '#d9ad1f'), (g.fillStyle = '#2b2f36'), g.fillRect(w * 0.14, h * 0.2, w * 0.72, h * 0.36), (g.fillStyle = '#9aa0a3'), g.fillRect(w * 0.3, h * 0.27, w * 0.4, h * 0.2), (g.fillStyle = '#274f9c'), g.fillRect(w * 0.14, h * 0.62, w * 0.72, h * 0.28), says(g, 'ΟΤΕ', w / 2, h * 0.76, w * 0.6, 'plain', h * 0.1, '#f2f2ee'), scrawl(g, w * 0.1, h * 0.04, w * 0.8, h * 0.12, '#7b3f8c', 5, 4, 3); };

const SAND = 0xb8a68c, COLUMN = 0xc9c3b6, SOOT = 0x8b7e6e, DARK = 0x232225;
const cafeUp = [0, 1, 2, 3, 4].map((k) => 4.4 + 3.05 * k);
const cafe = {
  name: 'asklipiou-nayarinou cafe', at: AT, seed: 1533, levels: 6, gf: 4.4, fh: 3.05, back: 0, first: 1, paint: SAND, slab: [0.24, 0xc6bba8], worn: 0.3,
  flats: { rail: 'bars', iron: 0xb5b2aa, cloth: false },
  ring: [[18.3, 25.7, 1], [5, 4.9, 1], [9.3, 2.35, 1], [7.4, -0.7, 1], [15.3, -5.6, 0], [24.4, 9.1, 2], [33.4, 3.6, 2], [37.8, 10.8, 2], [32.1, 14.3, 2], [32.7, 15.3, 2], [27.3, 18.6, 2], [28, 19.7, 0]],
  frames: {
    A: { wall: 0 }, N: { wall: 1 }, K: { wall: 2 }, S: { wall: 3 },
    AI: { wall: 0, from: [0.6, -2.6], to: [15.4, -2.6] }, SI: { wall: 3, from: [0, -4.2], to: [11.7, -4.2] },
    endA: { wall: 0, from: [15.4, -2.6], to: [15.4, 0] }, endS: { wall: 3, from: [0, 0], to: [0, -4.2] },
  },
  storeys: { 0: [[9, 'flats'], [15.4, 'blind', { tint: SOOT }], [24.69, 'flats']], 1: [[5, 'blind']], 2: [[3.59, 'blind']], 3: [[2.6, 'blind'], [9.3, 'flats']] },
  plain: [['A', 15.4, null, -0.8, 4.4, 0, 0xc4b9a6], ['AI', 0, null, -0.8, 4.4, 0, 0x57504a], ['SI', 0, null, -0.8, 4.4, 0, 0x6b625a], ['endA', 0, null, -0.8, 4.4, 0, 0xb3a793], ['endS', 0, null, -0.8, 4.4, 0, 0xb3a793]],
  panes: [
    ['AI', 0.5, 9, 0.3, 2.9, 0.05, BIG, CAFE, 3], ['AI', 9.6, 11.2, 0, 2.6, 0.05, DOOR], ['AI', 11.7, 14.4, 0.3, 2.9, 0.05, BIG, CAFE],
    ['SI', 6.6, 11.3, 0.4, 2.9, 0.05, BIG, CAFE, 2], ['SI', 0.6, 5.8, 0.3, 2.9, 0.05, BIG, SMALL, 2], ['A', 16.4, 23.9, 0, 3, 0.05, BIG, CAFE, 3],
    ...cafeUp.flatMap((y, k) => [['A', 9.9, 11.9, y + 1, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['A', 12.7, 14.9, y + 1, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['S', 0.5, 2.1, y + 0.9, y + 2.4, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ...[0, 3.1, 6.2, 9.3, 14.75].map((u) => ['A', u, u + 0.6, -0.8, 4.4, -0.6, 0, COLUMN]), ...[0.05, 4.4, 8.68].map((u) => ['S', u, u + 0.6, -0.8, 4.4, -0.6, 0, COLUMN]), ['N', 0.02, 0.55, -0.8, 4.4, -0.55, -0.02, COLUMN],
    ['A', 0, 15.4, 4.05, 4.39, -0.3, -0.01, SAND], ['S', 0, 9.28, 4.05, 4.39, -0.3, -0.01, SAND], ['N', 0, 5, 4.05, 4.39, -0.3, -0.01, SAND],
    ['A', 15.9, 24.4, 3, 3.14, 0, 0.12, 0xd8d0c0], ['A', 15.9, 24.4, 4, 4.14, 0, 0.12, 0xd8d0c0], ['A', 15.9, 16.2, -0.8, 4, 0, 0.12, 0xd8d0c0], ['A', 24.1, 24.4, -0.8, 4, 0, 0.12, 0xd8d0c0], ['A', 16.2, 24.1, 3.14, 4, 0, 0.05, 0x5b564e],
    ...cafeUp.slice(1).flatMap((y) => [['N', 0, 5, y - 0.12, y + 0.16, 0, 0.05, 0xc6bba8], ['K', 0, 3.59, y - 0.12, y + 0.16, 0, 0.05, 0xc6bba8]]),
    ['A', 0, 24.69, 19.6, 19.85, 0, 0.7, 0xc6bba8], ['S', 0, 9.28, 19.6, 19.85, 0, 0.7, 0xc6bba8],
    ['AI', 0, 14.8, 2.95, 3.6, 0, 0.35, DARK], ['SI', 6.2, 11.6, 2.95, 3.6, 0, 0.35, DARK],
    ['A', 0.7, 3, 0.72, 0.8, 0.05, 0.45, 0xa98352], ['A', 3.8, 6.1, 0.72, 0.8, 0.05, 0.45, 0xa98352], ['N', 2.1, 2.9, -0.2, 2.1, 0.5, 1.2, 0xd9ad1f],
  ],
  rounds: [['N', 2.5, 0.85, 0.42, 2.1, 2.3, 0xd9ad1f]],
  floors: [['A', [[0, 0], [15.4, 0], [15.4, -2.65], [0, -2.65]], 4.3, false, 0xa79c8a], ['S', [[0, 0], [9.3, 0], [9.3, -4.25], [0, -4.25]], 4.32, false, 0xa79c8a], ['N', [[0, 0], [5, 0], [5, -0.7], [0, -0.7]], 4.28, false, 0xa79c8a]],
  boards: [
    ['A', 0.62, 3.08, 2.55, 4.05, 0.35, 'cultivos', 0.12, 0.5], ['A', 3.72, 6.18, 2.55, 4.05, 0.35, 'cultivos', 0.12, 0.5], ['A', 6.82, 9.28, 2.55, 4.05, 0.35, 'cultivos', 0.12, 0.5], ['S', 5.02, 8.66, 2.7, 4.05, 0.3, 'cultivos', 0.12, 0.45],
    ['AI', 11, 14.4, 3, 3.55, 0.37, 'valance', 0.1], ['SI', 7.2, 10.6, 3, 3.55, 0.37, 'valance', 0.1],
    ['N', 4, 4.75, 4.6, 5, 0.04, 'asklipiou'], ['K', 0.15, 0.9, 4.75, 5.15, 0.04, 'skoufa'], ['N', 2.12, 2.88, 0, 2.05, 1.23, 'phone'],
  ],
  pictures: { cultivos: [300, 184, cultivos], valance: [340, 55, valance], asklipiou: [98, 52, plaque('ΑΣΚΛΗΠΙΟΥ')], skoufa: [98, 52, plaque('ΣΚΟΥΦΑ')], phone: [92, 246, phone] },
  street: [['orange', 'A', 1.6, 0.85, 1.05], ['orange', 'A', 7.6, 0.85, 1.05], ['orange', 'S', 3, 0.85, 1.05]],
  glows: [['A', 4.6, -1, 3, 3, 2, 1.2], ['A', 20, 1.2, 3, 3, 2, 1.2], ['N', 2.5, -0.2, 3, 2.6, 2, 1]],
};

const PINK = 0xc2a598, PALE = 0xd6b8a6, WINE = 0x8f2230;
const clinicSign = (g, w, h) => { ground(g, w, h, '#c2a598'); (g.fillStyle = '#6d6f86'); for (const s of [-1, 1]) g.beginPath(), g.ellipse(h * 0.6 + s * h * 0.17, h * 0.55, h * 0.13, h * 0.38, s * 0.35, 0, 7), g.fill(); (g.fillStyle = '#c98f3a'), g.beginPath(), g.arc(h * 0.6, h * 0.42, h * 0.12, 0, 7), g.fill(), says(g, 'ΚΕΝΤΡΙΚΗ ΚΛΙΝΙΚΗ ΑΘΗΝΩΝ', w * 0.55, h * 0.54, w * 0.86, 'plain', h * 0.68, '#5c5f78', 800); };
const porthole = (g, w, h) => { ground(g, w, h, '#c2a598'); const r = w * 0.47; (g.fillStyle = '#d9cfc6'), g.beginPath(), g.arc(w / 2, h / 2, r, 0, 7), g.fill(), (g.fillStyle = '#3c4950'), g.beginPath(), g.arc(w / 2, h / 2, r * 0.84, 0, 7), g.fill(), (g.fillStyle = '#d9cfc6'), g.fillRect(w * 0.45, 0, w * 0.1, h), g.fillRect(0, h * 0.45, w, h * 0.1); };
const fan = (g, w, h) => { ground(g, w, h, '#c2a598'); (g.fillStyle = '#5f9a86'), g.beginPath(), g.arc(w / 2, h, h * 0.96, Math.PI, 0), g.fill(), (g.fillStyle = '#33474b'), g.beginPath(), g.arc(w / 2, h, h * 0.82, Math.PI, 0), g.fill(), (g.strokeStyle = '#5f9a86'), (g.lineWidth = 6); for (const a of [0.25, 0.5, 0.75]) g.beginPath(), g.moveTo(w / 2, h), g.lineTo(w / 2 - Math.cos(a * Math.PI) * h * 0.9, h - Math.sin(a * Math.PI) * h * 0.9), g.stroke(); };
const cabin = (g, w, h) => { ground(g, w, h, '#cbc3b1'); (g.fillStyle = '#aaa291'); for (const x of [0, 0.495, 0.985]) g.fillRect(w * x, 0, w * 0.015, h); g.fillRect(0, 0, w, h * 0.05), g.fillRect(0, h * 0.95, w, h * 0.05), (g.fillStyle = 'rgba(150,80,70,.25)'), g.fillRect(w * 0.05, h * 0.8, w * 0.25, h * 0.12); };

const sPillars = [2, 4.7, 7.4, 10.1, 12.8, 15.5, 18.2, 20.9, 23.2], wPillars = [15.2, 18.6, 22, 25.4];
const louvre = (f, u0, u1, y) => [[f, u0, u1, y, y + 0.14, 0, 0.75, WINE], [f, u0, u1, y - 0.3, y - 0.2, 0.05, 0.6, WINE]];
const clinic = {
  name: 'asklipiou-nayarinou clinic', at: AT, seed: 111, levels: 4, gf: 7.2, fh: 3.3, back: 0, first: 1, paint: PINK, slab: [0.2, PALE],
  ring: [[-7.1, -35.3, 2], [-4.2, -30.8, 2], [11.2, -41.2, 0], [23.9, -20.6, 1], [2.3, -6.7, 1], [-13.7, -31.2, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 }, SI: { wall: 3, from: [2.95, -2], to: [25.68, -2] }, WI: { wall: 4, from: [0, -3], to: [27.3, -3] }, endS: { wall: 3, from: [25.68, -2], to: [25.68, 0] }, endW: { wall: 4, from: [0, 0], to: [0, -3] } },
  storeys: { 3: [[25.69, 'blind']], 4: [[29.26, 'blind']] },
  plain: [['S', 0, null, 3.95, 7.2, 0, PINK], ['W', 0, 15.2, 3.5, 7.2, 0, PINK], ['W', 15.2, null, 6.2, 7.2, 0, PINK], ['SI', 0, null, -0.8, 7.2, 0, 0x8f7466], ['WI', 0, null, -0.8, 7.2, 0, 0x9b8072], ['endS', 0, null, -0.8, 3.95, 0, PINK], ['endW', 0, null, -0.8, 3.5, 0, PINK]],
  panes: [
    ['W', 1, 14.4, 4, 6.1, 0.05, BIG, OFFICE, 7], ['WI', 8.6, 13.6, 0, 2.9, 0.05, BIG, OFFICE, 3], ['WI', 17, 26.6, 0.1, 3, 0.05, BIG, OFFICE, 5], ['WI', 17, 26.6, 4.1, 5.9, 0.05, BIG, OFFICE, 5], ['SI', 0.3, 4, 0.1, 3, 0.05, BIG, OFFICE, 2], ['SI', 13, 16.6, 1.4, 3, 0.05, SHOP, OFFICE, 3], ['SI', 18, 20.6, 0, 2.6, 0.05, DOOR],
    ['W', 1, 28.4, 8, 9.2, 0.04, BIG, OFFICE, 14, 1], ['W', 1, 15, 14.4, 15.5, 0.04, BIG, OFFICE, 7, 3], ['W', 17, 28.4, 17.9, 19, 0.04, BIG, OFFICE, 6, 4], ['W', 17, 28.4, 20.3, 21.2, 0.04, BIG, OFFICE, 6, 5],
    ...[[8, 1], [11, 2], [14.2, 3]].flatMap(([y, k]) => [['S', 1, 9.4, y, y + 1.3, 0.04, BIG, OFFICE, 5, k], ['S', 12.6, 25, y, y + 1.3, 0.04, BIG, OFFICE, 7, k]]), ['S', 1, 11, 17.9, 19, 0.04, BIG, OFFICE, 5, 4], ['S', 1, 11, 20.3, 21.2, 0.04, BIG, OFFICE, 5, 5],
  ],
  boxes: [
    ...sPillars.map((u) => ['S', u, u + 0.75, -0.8, 3.95, -0.7, 0, PINK]), ['S', 0, 0.8, -0.8, 7.2, -0.8, 0, PINK], ['S', 0.8, 2.95, 3.95, 7.19, -0.3, -0.01, PINK], ['S', 24.9, 25.68, -0.8, 3.95, -0.7, 0, PINK],
    ...wPillars.map((u) => ['W', u, u + 0.7, -0.8, 6.2, -0.7, 0, PINK]), ['W', 15.9, 28.4, 3.3, 3.8, -0.6, -0.02, PALE], ['W', 0, 0.8, -0.8, 3.5, -0.7, 0, PINK], ['W', 7.3, 8, -0.8, 3.5, -0.7, 0, PINK],
    ['W', 0.8, 14.6, 6.1, 6.25, 0, 0.12, WINE], ['W', 0.8, 14.6, 3.85, 4, 0, 0.12, WINE], ['W', 0.8, 1, 4, 6.1, 0, 0.12, WINE], ['W', 14.4, 14.6, 4, 6.1, 0, 0.12, WINE],
    ['W', 16, 29.24, 17.1, 21.7, -11.5, 0, PINK], ['W', 15.8, 29.5, 21.7, 21.95, -11.7, 0.3, PALE],
    ...louvre('W', 1, 28.6, 9.6), ...louvre('W', 1, 15, 15.9), ...louvre('W', 16.6, 28.8, 19.35), ...louvre('W', 16.6, 28.8, 21.5),
    ...[9.7, 12.7, 15.9].flatMap((y) => [...louvre('S', 0.6, 9.6, y), ...louvre('S', 12.4, 25.2, y)]), ...louvre('S', 0.6, 11.2, 19.35), ...louvre('S', 0.6, 11.2, 21.5),
    ['W', 0, 29.24, 7.12, 7.3, 0, 0.06, PALE], ['S', 0, 25.68, 7.12, 7.3, 0, 0.06, PALE], ['W', 0, 15.9, 17.1, 17.35, -0.3, 0.25, PALE], ['S', 11.7, 25.68, 17.1, 17.35, -0.3, 0.25, PALE],
    ['S', 5.6, 6.7, 5.3, 5.45, 0, 0.04, PALE], ['S', 6.08, 6.22, 4.7, 6.1, 0, 0.05, PALE],
    ['W', 10.8, 16.4, -0.3, 2.6, 3.7, 5.6, 0xcbc3b1],
  ],
  rounds: [...[[3.7, 5.6], [6.6, 8.3], [9.4, 11]].map(([a, z]) => ['S', 11, 0, 1.15, a, z, WINE, -90, 90]), ...[5.9, 6.25, 8.65, 9.02].map((y) => ['S', 11, 0, 1.15, y, y + 0.06, WINE, -90, 90])],
  floors: [['S', [[2.95, 0], [25.68, 0], [25.68, -2.05], [2.95, -2.05]], 3.93, false, 0xa88a7c], ['W', [[0, 0], [15.2, 0], [15.2, -3.05], [0, -3.05]], 3.48, false, 0xa88a7c], ['W', [[15.2, 0], [29.2, 0], [29.2, -3.05], [15.2, -3.05]], 6.18, false, 0xa88a7c]],
  boards: [['W', 15.8, 28.4, 6.33, 7.05, 0.05, 'sign', 0.1], ['S', 16.9, 18.4, 4.6, 6.1, 0.05, 'porthole'], ['S', 19.8, 21.3, 4.6, 6.1, 0.05, 'porthole'], ['W', 20.4, 23.6, 11.2, 12.8, 0.05, 'fan'], ['W', 10.8, 16.4, -0.05, 2.58, 5.63, 'cabin'], ['WI', 8.6, 13.6, 2.95, 3.4, 0.06, 'small', 0.2]],
  pictures: { sign: [690, 40, clinicSign], porthole: [150, 150, porthole], fan: [200, 100, fan], cabin: [420, 184, cabin], small: [300, 27, (g, w, h) => { ground(g, w, h, '#7a2630'), says(g, 'ΚΕΝΤΡΙΚΗ ΚΛΙΝΙΚΗ ΑΘΗΝΩΝ', w / 2, h * 0.55, w * 0.8, 'plain', h * 0.6, '#efe6de'); }] },
  street: [...[7, 9.3, 12.3, 14.6].flatMap((u) => [['planter', 'S', u, 1.3], ['bush', 'S', u, 1.3, 0.5]])],
  glows: [['WI', 11, 1.2, 3, 3, 2.2, 1.2]],
};

const RED = 0x86352b, CORAL = 0xd9a27f;
const goldSign = (small) => (g, w, h) => {
  ground(g, w, h, '#6f3b1a'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#f1cf4a'), f.addColorStop(1, '#8a6a1c');
  if (!small) says(g, 'ΦΩΤΟΤΥΠΕΙΟ', w / 2, h * 0.27, w * 0.92, 'slab', h * 0.4, f, 800), says(g, 'Gestetner', w / 2, h * 0.58, w * 0.5, 'slab', h * 0.24, '#33408f', 800), says(g, 'ΣΧΕΔΙΑ - ΣΦΡΑΓΙΔΕΣ - ΚΑΡΤΕΣ', w / 2, h * 0.82, w * 0.88, 'slab', h * 0.15, '#ecc94a');
  else says(g, 'Gestetner', w / 2, h * 0.5, w * 0.86, 'slab', h * 0.66, '#33408f', 800);
};
const tagged = (g, w, h) => { slats(g, 0, 0, w, h, '#4a4d4b', '#353836'); (g.fillStyle = 'rgba(205,208,206,.75)'), g.beginPath(), g.moveTo(0, h * 0.75), g.bezierCurveTo(w * 0.1, h * 0.1, w * 0.3, h * 0.2, w * 0.4, h * 0.45), g.bezierCurveTo(w * 0.55, h * 0.1, w * 0.95, h * 0.1, w * 0.97, h * 0.6), g.bezierCurveTo(w * 0.8, h * 0.95, w * 0.3, h * 0.9, 0, h * 0.75), g.fill(); scrawl(g, w * 0.05, h * 0.2, w * 0.85, h * 0.6, '#1f2122', 41, 7, 6); };
const grille = (note) => (g, w, h) => { ground(g, w, h, '#1b1e1f'), (g.fillStyle = 'rgba(170,185,185,.13)'), g.fillRect(w * 0.12, 0, w * 0.16, h), (g.fillStyle = '#3a2620'), g.fillRect(w * 0.49, 0, 6, h), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5); if (!note) mesh(g, 6, 5, w - 12, h - 10, 'rgba(150,130,120,.4)'); if (note) says(g, 'πλαστικοποιήσεις', w * 0.7, h * 0.62, w * 0.5, 'plain', h * 0.055, '#e2b52c'), says(g, 'σφραγίδες', w * 0.7, h * 0.7, w * 0.4, 'plain', h * 0.055, '#e2b52c'), says(g, 'κάρτες', w * 0.7, h * 0.78, w * 0.3, 'plain', h * 0.055, '#e2b52c'); };
const kernel = (g, w, h) => {
  ground(g, w, h, '#15191a'), says(g, 'koukoutsi', w * 0.27, h * 0.07, w * 0.42, 'plain', h * 0.085, '#d9dcd8', 500); (g.fillStyle = '#1e4a48'), g.fillRect(0, h * 0.14, w, h * 0.86), (g.fillStyle = '#121416'), g.fillRect(w * 0.04, h * 0.17, w * 0.54, h * 0.74), g.fillRect(w * 0.65, h * 0.17, w * 0.3, h * 0.74);
  const r = dice(23); for (let k = 0; k < 46; k++) (g.fillStyle = ['#a33a34', '#c9c2b0', '#3f6f73', '#8a8f8d'][k % 4]), g.fillRect(w * (0.06 + 0.48 * r()), h * (0.22 + 0.13 * (k % 4)), 7, 11);
  mesh(g, w * 0.04, h * 0.17, w * 0.54, h * 0.74, 'rgba(120,130,130,.4)', 14), says(g, 'koukoutsi', w * 0.3, h * 0.83, w * 0.32, 'plain', h * 0.06, '#e6e8e4', 500), (g.fillStyle = '#c4512c'), g.fillRect(w * 0.66, h * 0.52, w * 0.28, 5);
};
const redUp = [0, 1, 2, 3].map((k) => 4 + 3.1 * k);
const copies = {
  name: 'asklipiou-nayarinou copies', at: AT, seed: 9625, levels: 5, gf: 4, fh: 3.1, back: 0, first: 1, paint: CORAL, slab: [0.5, RED], worn: 0.2,
  flats: { rail: 'bars', iron: 0x2e2a28, cloth: false },
  ring: [[-7.4, 6.5, 1], [-1, 16.2, 0], [-13.2, 22.7, 0], [-18.7, 13.8, 1]],
  frames: { A: { wall: 0 }, N: { wall: 3 } },
  storeys: { 0: [[2.8, 'flats'], [8, 'blind', { tint: RED }], [11.62, 'flats']], 3: [[4.2, 'flats'], [8.4, 'blind', { tint: RED }], [13.45, 'flats']] },
  plain: [['A', 0, 3.4, -0.8, 4, 0, RED], ['A', 3.4, 5.7, -0.8, 4, 0, 0xd8bd8b], ['A', 5.7, null, -0.8, 4, 0, RED], ['N', 0, null, -0.8, 4, 0, RED]],
  panes: [['A', 3.85, 5.25, 0, 2.7, 0.05, DOOR], ['A', 5.95, 6.95, 0, 2.6, 0.05, DOOR], ['N', 6.8, 8.8, 0.5, 2.8, 0.05, SHOP, OFFICE], ['N', 9.4, 11, 0, 2.6, 0.05, DOOR], ...redUp.flatMap((y, k) => [['A', 4.4, 6.3, y + 0.95, y + 2.45, 0.07, WINDOW, 0, 1, k + 1], ['N', 5.3, 7.2, y + 0.95, y + 2.45, 0.07, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ...redUp.flatMap((y) => [['A', 4.15, 6.55, y + 0.72, y + 2.68, 0, 0.05, 0xdcd6cb], ['N', 5.05, 7.45, y + 0.72, y + 2.68, 0, 0.05, 0xdcd6cb]]),
    ['A', 0, 11.62, 16.35, 16.7, 0, 0.9, RED], ['N', 0, 13.45, 16.35, 16.7, 0, 0.9, RED],
    ['A', 2.3, 3.2, 2.85, 3.45, 0, 0.35, 0xd2d2cc], ['A', 6, 6.9, 2.85, 3.4, 0, 0.35, 0xc9c9c3],
  ],
  boards: [['A', 0.5, 3.1, 0, 2.75, 0.06, 'kernel', 0.12], ['A', 7.4, 10.9, 0, 2.75, 0.06, 'tagged'], ['A', 7.6, 10.7, 2.85, 3.85, 0.08, 'gold'], ['N', 0.7, 3.4, 0.3, 2.75, 0.06, 'copy', 0.1], ['N', 0.6, 3.5, 2.85, 3.8, 0.08, 'gold'], ['N', 3.9, 6.3, 0.3, 2.75, 0.06, 'mesh'], ['N', 3.9, 6.3, 2.95, 3.6, 0.08, 'gest'], ['A', 11.02, 11.55, 1.2, 2.3, 0.04, 'scrap']],
  pictures: { kernel: [286, 302, kernel], tagged: [350, 275, tagged], gold: [380, 122, goldSign(false)], copy: [270, 245, grille(true)], mesh: [200, 204, grille(false)], gest: [250, 68, goldSign(true)], scrap: [56, 116, (g, w, h) => { ground(g, w, h, '#86352b'), scrawl(g, 4, 6, w - 8, h * 0.3, '#ddd6d0', 9, 3, 3), scrawl(g, 4, h * 0.45, w - 8, h * 0.4, '#1d1a1c', 14, 3, 4); }] },
  street: [['orange', 'A', 7.2, 1.8, 1.25], ['bush', 'A', 0.3, 0.6, 0.6]],
  glows: [['A', 1.8, 1.2, 2.6, 2, 1.8, 0.9]],
};

const YELLOW = 0xd9b06a, STONE = 0xd8cbb4, SHUTTER = 0x6b2b26;
const board = (seed, posters, red) => (g, w, h) => { ground(g, w, h, '#d9d7d0'); scrawl(g, w * 0.1, h * 0.12, w * 0.75, h * 0.25, '#232326', seed, 4, 5), scrawl(g, w * 0.15, h * 0.45, w * 0.6, h * 0.35, red ? '#b32a2c' : '#4b4b50', seed + 6, 4, red ? 6 : 2.5); if (posters) for (const [x, y, a, b, c] of [[0.58, 0.2, 0.18, 0.28, '#c9553f'], [0.78, 0.22, 0.16, 0.26, '#3b6fa0'], [0.6, 0.55, 0.16, 0.26, '#57a8a5'], [0.78, 0.55, 0.18, 0.28, '#e0bd3a']]) (g.fillStyle = c), g.fillRect(w * x, h * y, w * a, h * b), (g.fillStyle = 'rgba(255,255,255,.7)'), g.fillRect(w * (x + 0.02), h * (y + 0.04), w * a * 0.6, h * 0.03); };
const names = (g, w, h) => { ground(g, w, h, '#5a3d28'); for (let k = 0; k < 8; k++) (g.fillStyle = k % 3 ? '#e6e2d6' : '#cfc9b8'), g.fillRect(w * (k % 2 ? 0.52 : 0.08), h * (0.08 + 0.22 * (k >> 1)), w * 0.38, h * 0.13); };
const yUp = [0, 1, 2, 3].map((k) => 3.7 + 3.3 * k);
const framed = (f, u0, u1, y0, y1) => [f, u0 - 0.17, u1 + 0.17, y0 - 0.17, y1 + 0.17, 0, 0.06, STONE];
const eLow = [[3.9, 5.5], [7.3, 8.9], [10.7, 12.2], [13.6, 15], [16.6, 17.9]], nLow = [[3, 4.3], [5.4, 6.5]];
const yellow = {
  name: 'asklipiou-nayarinou yellow', at: AT, seed: 23396, levels: 6, gf: 3.7, fh: 3.3, back: 1, first: 1, paint: YELLOW, slab: [0.24, 0xddd3c0], worn: 0.15,
  flats: { rail: 'ornate', iron: 0x2f2c2a, cloth: false },
  ring: [[-39.7, -4.2, 2], [-42.3, -8.4, 0], [-21.4, -21.3, 1], [-10.6, -4.1, 1], [-27.7, 6.5, 0], [-34.1, -3.8, 2], [-32, -5.1, 2], [-33.7, -7.9, 0]],
  frames: { E: { wall: 2 }, N: { wall: 3 } },
  storeys: { 2: [[0.6, 'blind'], [6, 'flats'], [13.6, 'blind'], [19.7, 'flats'], [20.3, 'blind']], 3: [[5.6, 'flats'], [13.3, 'blind'], [17.8, 'flats'], [20.1, 'blind']] },
  plain: [['E', 0, null, -0.8, 3.7, 0, 0xd3a75f], ['N', 0, null, -0.8, 3.7, 0, 0xd3a75f]],
  panes: [['N', 8.4, 10.5, 0.05, 2.7, 0.05, DOOR], ...yUp.flatMap((y, k) => [['E', 7.3, 9, y + 0.95, y + 2.4, 0.08, WINDOW, 0, 1, k + 1], ['E', 10.9, 12.6, y + 0.95, y + 2.4, 0.08, WINDOW, 0, 1, k + 1], ['N', 6.4, 8, y + 0.95, y + 2.4, 0.08, WINDOW, 0, 1, k + 1], ['N', 10.2, 11.8, y + 0.95, y + 2.4, 0.08, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ...yUp.flatMap((y) => [framed('E', 7.3, 9, y + 0.95, y + 2.4), framed('E', 10.9, 12.6, y + 0.95, y + 2.4), framed('N', 6.4, 8, y + 0.95, y + 2.4), framed('N', 10.2, 11.8, y + 0.95, y + 2.4)]),
    ...eLow.flatMap(([a, z]) => [framed('E', a, z, 1.9, 3.1), ['E', a, z, 1.9, 3.1, 0.06, 0.08, SHUTTER]]), ...nLow.flatMap(([a, z]) => [framed('N', a, z, 1.2, 2.9), ['N', a, z, 1.2, 2.9, 0.06, 0.08, 0x8a8478]]),
    framed('E', 0.7, 2.3, 1.2, 2.7), framed('N', 11.9, 13, 1.2, 2.8), framed('N', 13.8, 14.9, 1.2, 2.8), framed('N', 15.8, 17.6, 1.2, 2.8),
    ['N', 7.3, 7.65, -0.8, 3, 0, 0.14, STONE], ['N', 10.65, 11, -0.8, 3, 0, 0.14, STONE], ['N', 7.3, 11, 3, 3.3, 0, 0.14, STONE],
    ['E', 2.7, 3.5, 3, 3.55, 0, 0.35, 0xd6d5cf], ['E', 6.1, 6.9, 3, 3.55, 0, 0.35, 0xd6d5cf], ['E', 12.5, 13.3, 3, 3.55, 0, 0.35, 0xd6d5cf], ['N', 8.5, 9.4, 7.3, 7.9, 0, 0.35, 0xd6d5cf], ['N', 12.1, 12.9, 10.7, 11.3, 0, 0.35, 0xd6d5cf],
    ['N', 13.05, 13.2, -0.4, 16.8, 0, 0.12, 0xcdb27a], ['E', 0, 20.29, 16.8, 17.05, 0, 0.9, 0xddd3c0], ['N', 0, 20.1, 16.8, 17.05, 0, 0.9, 0xddd3c0],
  ],
  rails: [['E', 0, 20.29, 17.05, 0.9, 0.8, 'bars', 0x3a3633], ['N', 0, 20.1, 17.05, 0.9, 0.8, 'bars', 0x3a3633]],
  boards: [['E', 0.7, 2.3, 1.2, 2.7, 0.08, 'posters'], ['N', 11.9, 13, 1.2, 2.8, 0.08, 'one'], ['N', 13.8, 14.9, 1.2, 2.8, 0.08, 'two'], ['N', 15.8, 17.6, 1.2, 2.8, 0.08, 'three'], ['N', 7.7, 8.3, 0.9, 2.2, 0.05, 'names'], ['N', 18.2, 19.7, 1.4, 2, 0.04, 'tag']],
  pictures: { posters: [180, 168, board(3, true, false)], one: [130, 190, board(12, false, false)], two: [130, 190, board(31, false, false)], three: [210, 186, board(52, true, true)], names: [66, 143, names], tag: [165, 66, (g, w, h) => { ground(g, w, h, '#d3a75f'), scrawl(g, 8, 6, w - 20, h - 14, '#8d2f35', 77, 6, 6); }] },
  street: [['orange', 'E', 8.3, 1.8, 1.25], ['cabinet', 'N', 18.4, 0.6], ['basket', 'N', 19.6, 0.7]],
};

const DUN = 0xb9a78f;
const o2 = (g, w, h) => { ground(g, w, h, '#d6cfbd'); (g.fillStyle = '#20301f'), g.fillRect(0, h * 0.38, w, h * 0.24), g.beginPath(), g.ellipse(w / 2, h * 0.48, w * 0.27, h * 0.42, 0, 0, 7), g.fill(), says(g, 'O₂', w / 2, h * 0.42, w * 0.3, 'slab', h * 0.5, '#8fae2e'), says(g, 'coffee & snacks', w / 2, h * 0.76, w * 0.36, 'plain', h * 0.14, '#8fae2e'); };
const chemist = (g, w, h) => { ground(g, w, h, '#5b524d'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, h * 0.52, w * 0.88, 'plain', h * 0.6, '#1f6b45', 800); };
const cross = (g, w, h) => { ground(g, w, h, '#b9a78f'); for (const [c, d] of [['#e6e6e0', 0.36], ['#1c3b30', 0.3]]) (g.fillStyle = c), g.fillRect(w * (0.5 - d / 2), h * (0.14 + (0.36 - d) / 2), w * d, h * (0.72 - (0.36 - d))), g.fillRect(w * (0.14 + (0.36 - d) / 2), h * (0.5 - d / 2), w * (0.72 - (0.36 - d)), h * d); };
const pharmacy = {
  name: 'asklipiou-nayarinou pharmacy', at: AT, seed: 9627, levels: 7, gf: 4, fh: 3.1, back: 1, first: 1, paint: DUN, slab: [0.22, 0xc9bda9], worn: 0.3,
  flats: { rail: 'bars', iron: 0x9db3a6, cloth: false },
  ring: [[-1, 16.2, 1], [4.4, 24.3, 0], [-4.6, 29.3, 2], [-7.3, 25.4, 2], [-9.1, 26.6, 0], [-12.1, 22.2, 0]],
  frames: { A: { wall: 0 } }, storeys: { 0: [[9.73, 'flats']] },
  plain: [['A', 0, 6.4, -0.8, 4, 0, 0xc9b79c], ['A', 6.4, null, -0.8, 4, 0, 0x8d8b88]],
  panes: [['A', 1.1, 3.8, 0.2, 2.8, 0.05, SHOP, PHARMACY, 2], ['A', 4.6, 6, 0, 2.7, 0.05, DOOR]],
  boxes: [['A', 4.2, 4.55, -0.8, 2.8, 0, 0.08, 0x8a4a2a], ['A', 6.05, 6.35, -0.8, 2.8, 0, 0.08, 0x8a4a2a]],
  boards: [['A', 0.8, 3.9, 2.9, 3.7, 0.1, 'chemist', 0.35], ['A', 0.02, 0.78, 2.9, 3.66, 0.08, 'cross', 0.2], ['A', 6.6, 9.6, 2.9, 3.85, 0.1, 'o2'], ['A', 6.8, 9.5, 0, 2.85, 0.06, 'roller']],
  pictures: { chemist: [330, 85, chemist], cross: [90, 90, cross], o2: [330, 104, o2], roller: [200, 210, (g, w, h) => slats(g, 0, 0, w, h, '#75767a', '#57585c')] },
  glows: [['A', 2.4, 1.2, 2.8, 2.4, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_23': { 1533: cafe, 111: clinic, 9625: copies, 23396: yellow, 9627: pharmacy } };
