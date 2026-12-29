// Νίκης between Δημοσθένους and Κάρολου Ντηλ, measured on panoramas of Saturday 8 August 2026 (mapillary 1020268547498205, 1338353608378958, 2290957364984281, 1355055426838008, 2612794365836992).
import { BIG, DOOR, OFFICE, entrance, ground, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// ---- the white house of the thirties with its round balconies, over a café that has been shut for years
const G1 = 5.2, F1 = 3.55, SNOW = 0xf2f3f4, SKY = 0xdde6ee, TOP = G1 + 5 * F1, A = 5.6, Z = 17.7, R = 1.9, IRON = 0x33302e;
const gate = entrance('S', 6.3, 8.4, 3.4, { wood: 0x2e2c2b, glass: 0.1, jamb: null, light: 0.8 });
/** A band of a balcony whose ends are round. */
const band = (y0, y1, col, o0 = 0, n = o0 ? 2 : 3) => ({ boxes: [['S', A, Z, y0, y1, o0, R, col]], rounds: [['S', A, 0, R, y0, y1, col, -90, 0, undefined, n], ['S', Z, 0, R, y0, y1, col, 0, 90, undefined, n]] });
const bands = up(4, (k) => { const y = G1 + F1 * (k + 1); return [band(y - 0.25, y + 0.5, SNOW), band(y + 0.5, y + 0.82, k === 2 ? 0x2f83cf : IRON, 1.7), band(y + 0.82, y + 1.02, k === 2 ? 0x3a8fdc : SNOW, 1.6)]; });
const tag = (g, x, y, s, col, wide = 5) => { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(x, y + s * 0.6); for (let k = 1; k < 9; k++) g.bezierCurveTo(x + s * (k * 0.3 - 0.4 * Math.sin(k * 2.1 + y)), y + s * (0.5 - 0.7 * Math.cos(k * 2.7 + x)), x + s * (k * 0.3 + 0.3 * Math.cos(k * 1.7 + y)), y + s * (0.5 + 0.6 * Math.sin(k * 3.3 + x)), x + s * k * 0.3, y + s * (0.5 + 0.4 * Math.sin(k * 4.1 + y))); g.stroke(); };
const pepsi = (g, x, y, r, dark) => { for (const [col, a, z] of dark ? [['#4d4a45', 0, 7]] : [['#c8313a', Math.PI, 2 * Math.PI], ['#2a5db0', 0, Math.PI]]) (g.fillStyle = col), g.beginPath(), g.arc(x, y, r, a, z), g.fill(); (g.strokeStyle = dark ? '#d9d3c4' : '#f4f4f4'), (g.lineWidth = r * 0.45), g.beginPath(), g.moveTo(x - r, y + r * 0.25), g.quadraticCurveTo(x, y + r * 0.5, x + r, y - r * 0.35), g.stroke(); };
const round = {
  name: 'nikis-dimosthenous-ntil-n round', at: [73, 117], seed: 4897, levels: 6, gf: G1, fh: F1, back: 0, first: 9, paint: SKY, worn: 0.15,
  ring: [[9.7, 7.5, 1], [-8.6, -6.6, 1], [4.1, -22.3, 0], [22.3, -7.6, 2]], frames: { S: { wall: 0 }, W: { wall: 1 } }, storeys: { 0: [[23.13, 'blind']], 1: [[20.27, 'blind']] },
  plain: [['S', 0, null, -0.8, G1, 0, 0xa9b4bd, 0.4], ['W', 0, null, -0.8, G1, 0, 0xcfcbc0]],
  panes: [
    ...gate.panes, ['S', 1.5, 21.6, G1 + 0.4, G1 + 2.9, 0.05, BIG, OFFICE, 9, 1],
    ...up(4, (k) => { const y = G1 + F1 * (k + 1); return [['S', A - 0.6, Z + 0.6, y + 0.1, y + 2.4, 0.05, BIG, OFFICE, 7, k + 2], ['S', 2.5, 3.5, y + 0.8, y + 2.4, 0.05, BIG, OFFICE, 2, k + 2], ['S', 19.7, 20.7, y + 0.8, y + 2.4, 0.05, BIG, OFFICE, 2, k + 2]]; }),
    ...up(5, (k) => [3, 9, 15].map((u) => ['W', u, u + 1.8, G1 + F1 * k + 0.7, G1 + F1 * k + 2.4, 0.05, BIG, OFFICE, 2, k + 1])),
  ],
  rounds: bands.flatMap((b) => b.rounds),
  boxes: [
    ...gate.boxes, ...bands.flatMap((b) => b.boxes),
    // over the round balconies the roof stands forward, at both ends a pillar rises beyond it
    ['S', 4.2, 19.2, TOP - 0.1, TOP + 0.35, 0, 1.5, SNOW], ...[[1.9, 2.3], [20.95, 21.4]].map(([a, z]) => ['S', a, z, G1, TOP + 1.3, 0, 0.35, SNOW]), ['S', 0, 4.2, TOP - 0.1, TOP + 0.9, -0.5, 0.25, SNOW], ['S', 19.2, 23.13, TOP - 0.1, TOP + 0.9, -0.5, 0.25, SNOW],
    // the terrace of the café upstairs
    ['S', 0, 23.13, 4.55, 5.35, 0, 2.3, 0xe2dccd], ['S', 0, 23.13, 8.2, 8.45, 1.9, 2.35, 0x1f1e1e], ...[0.1, 7.7, 15.3].map((u) => ['S', u, u + 0.15, 5.35, 8.2, 2.1, 2.25, 0x2b2826]),
    ['S', 15.4, 23.1, 6.75, 8.45, 2.36, 2.42, 0x181716],
    ...[[0, 0.7], [5, 6.2], [8.5, 9.6], [20.9, 23.13]].map(([a, z]) => ['S', a, z, -0.4, 4.55, 0, 0.3, 0xd8d2c4]), ['S', 13.4, 14.8, -0.3, 1.2, 0, 0.14, 0xa49a8c], ['S', 0, 22.9, -0.5, 0.08, 0, 0.75, 0xcfc8ba],
  ],
  rails: [['S', 0, 23.13, 5.35, 0.95, 2.2, 'bars', 0x54453f]],
  cloths: [['S', 0.4, 5.7, 4.5, 0.9, 0.3, 0xd9d3c4], ['S', 9.2, 15.6, 4.5, 0.9, 0.3, 0xd9d3c4], ['S', 15.7, 22.8, 4.5, 0.9, 0.3, 0xd9d3c4]],
  boards: [
    ['S', 15.7, 22.9, 6.85, 8.35, 2.45, 'advert', 0.25], ['S', 13.6, 14.8, 3.98, 4.19, 0.94, 'small'], ['S', 21.2, 22.4, 3.98, 4.19, 0.94, 'small'], ['S', 14.9, 17, 3.2, 3.68, 0.05, 'tanker'],
    ['S', 0.8, 4.9, 0.1, 3, 0.05, 'shut'], ['S', 9.75, 13.3, 0.1, 3, 0.05, 'dark'], ['S', 14.9, 16.9, 0.1, 3, 0.05, 'half'], ['S', 16.9, 20.8, 0.1, 3, 0.05, 'dark'], ['S', 21, 22.6, 0.1, 2, 0.33, 'ink'],
  ],
  pictures: {
    advert: [430, 90, (g, w, h) => { ground(g, w, h, '#181716'), says(g, 'FOR THE', 105, 28, 150, 'fat', 30, '#f1f0ee'), says(g, 'LOVE OF IT', 105, 60, 170, 'fat', 30, '#f1f0ee'), (g.fillStyle = '#2c2a29'), g.fillRect(214, 0, 3, h), pepsi(g, 282, 44, 21), says(g, 'pepsi', 355, 44, 105, 'round', 40, '#f1f0ee'); }],
    small: [120, 21, (g, w, h) => { ground(g, w, h, '#d9d3c4'), pepsi(g, 14, 11, 9, true), says(g, 'pepsi', 68, 11, 80, 'round', 18, '#4d4a45'); }],
    tanker: [210, 48, (g, w, h) => { ground(g, w, h, '#a3aeb7'), says(g, 'TANKER', w / 2, h * 0.52, w * 0.94, 'plain', 46, '#1d1e1f'); }],
    shut: [260, 180, (g, w, h) => { ground(g, w, h, '#54504c'), (g.fillStyle = '#45413e'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 3); tag(g, 20, 60, 85, '#c8772e', 9), tag(g, 60, 128, 38, '#bdb8b0', 4); }],
    half: [130, 180, (g, w, h) => { ground(g, w, h, '#4b4c4e'), (g.fillStyle = '#3c3d3f'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 3); (g.fillStyle = '#b9b4b2'), g.beginPath(), g.roundRect(6, 58, 118, 62, 22), g.fill(), tag(g, 14, 68, 42, '#c9474c', 5), tag(g, 18, 134, 34, '#b8577f', 4); }],
    dark: [230, 180, (g, w, h) => { ground(g, w, h, '#2f3336'); for (let k = 0; k < 3; k++) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#39423e'), f.addColorStop(1, '#4c565a'), (g.fillStyle = f), g.fillRect(6 + k * 75, 6, 68, h - 42); } (g.fillStyle = '#d8d8d2'), g.fillRect(94, 68, 38, 26), tag(g, 14, 146, 24, '#dcdcd8', 4), tag(g, 128, 142, 26, '#c7cbd0', 4), tag(g, 158, 96, 24, '#3f62b8', 4); }],
    ink: [100, 115, (g, w, h) => { ground(g, w, h, '#dedbd4'), tag(g, 10, 14, 33, '#26262a', 4), tag(g, 8, 48, 34, '#26262a', 5), tag(g, 14, 84, 28, '#26262a', 5); }],
  },
  street: [['privet', 'S', 1.6, 4.4, 0.75], ['privet', 'S', 11.4, 4.4, 0.8], ['privet', 'S', 18.6, 4.4, 0.75]],
  glows: [['S', 7.3, 1.2, 2, 1.3, 1.1, 0.8]],
};

// ---- the cream block of flats at the corner, on pillars behind a white railing
const CREAM = 0xe6dcc2, G2 = 3.6, F2 = 3.3, H2 = G2 + 6 * F2, IVORY = 0xe9e4d6;
const lattice = entrance('S', 4.7, 6.7, 2.95, { wood: 0x6b6a66, glass: 0.08, jamb: null, light: 0.5, bars: false });
const cream = {
  name: 'nikis-dimosthenous-ntil-n cream', at: [92, 131], seed: 4896, levels: 7, gf: G2, fh: F2, back: 0, first: 1, paint: CREAM, slab: [0.3, CREAM], flats: { rail: 'bars', iron: IVORY, cloth: 0xdcd6c8 },
  ring: [[23.1, -8.6, 1], [10.2, 7.9, 1], [-9.3, -6.5, 0], [-3.7, -13.1, 2], [-2.7, -12.4, 2], [-1.6, -13.9, 2], [-0.6, -13.3, 2], [3.6, -18.8, 2], [6.4, -17, 2], [3.8, -13, 2], [6.6, -10.8, 2], [10.5, -15.6, 2], [13.1, -14.2, 2], [14.6, -15.2, 0]], frames: { S: { wall: 1 }, E: { wall: 0 } },
  storeys: { 1: [[0.4, 'blind'], [5.6, 'flats', { deep: 1.4 }], [9.5, 'blind'], [23.4, 'flats', { deep: 1.5 }], [24.2, 'blind']], 0: [[1.2, 'blind'], [6, 'flats'], [13, 'blind'], [19, 'flats'], [20.97, 'blind']] },
  plain: [['S', 0, null, -0.8, G2, 0, 0xc9c0ae], ['E', 0, null, -0.8, G2, 0, 0xd2c9b6]],
  panes: [
    ...lattice.panes, ['S', 1.7, 3.3, 1.1, 2.35, 0.05, BIG, OFFICE, 2], ['S', 13.8, 15.8, 1.1, 2.35, 0.05, BIG, OFFICE, 2], ['S', 18.7, 20.2, 1.1, 2.35, 0.05, BIG, OFFICE, 2], ...up(6, (k) => [['S', 6.7, 8.5, G2 + F2 * k + 0.9, G2 + F2 * k + 2.35, 0.05, BIG, OFFICE, 2, k + 1], ['E', 8.4, 10, G2 + F2 * k + 0.9, G2 + F2 * k + 2.35, 0.05, BIG, OFFICE, 2, k + 1]]),
    ['E', 3, 7.5, 0.9, 2.5, 0.05, BIG, OFFICE, 3], ['E', 13, 18.5, 0.9, 2.5, 0.05, BIG, OFFICE, 4], ['E', 9.5, 10.6, 0, 2.4, 0.05, DOOR],
  ],
  boxes: [
    ...lattice.boxes, ...[[0, 0.5], [4, 4.6], [6.8, 7.8], [12.1, 12.65], [17.2, 17.8], [22.4, 24.2]].map(([a, z]) => ['S', a, z, -0.4, 3.1, 0, 0.9, 0xe0d8c6]), ['S', 0, 24.2, 3.1, 3.45, 0, 0.95, 0xe0d8c6], ['S', 0, 24.2, 2.75, 3.1, 0, 0.1, 0xb9b1a0],
    ...[[9.3, 11.3], [13.7, 15.9], [18.6, 20.3], [1.6, 3.4]].map(([a, z]) => ['S', a, z, 0.98, 1.08, 0, 0.16, 0xe9e6dd]),
    ['S', 0, 24.2, H2 - 0.2, H2 + 0.15, 0, 1.5, CREAM], ['S', 23.45, 24.2, G2, H2, 0, 0.35, CREAM], ['E', 0, 0.8, G2, H2, 0, 0.35, CREAM], ...[1, 2, 4].map((k) => ['S', 6.6, 8.6, G2 + F2 * k + 1.4, G2 + F2 * k + 2.4, 0.06, 0.1, 0x9c6b4a]),
  ],
  rails: [...[[0.5, 4], [7.8, 12.1], [12.65, 17.2], [17.8, 22.4]].map(([a, z]) => ['S', a, z, 0, 0.85, 0.75, 'bars', 0xe8e5dc]), ['S', 9.6, 23.4, H2 + 0.15, 0.85, 1.4, 'bars', IVORY]],
  boards: [['S', 9.4, 11.2, 1.1, 2.35, 0.06, 'barber', 0.4]],
  pictures: { barber: [180, 125, (g, w, h) => { ground(g, w, h, '#e6e4dc'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#7d745c'), f.addColorStop(1, '#2c2f2d'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 12), says(g, 'BARBER SHOP', w / 2, 32, 146, 'thin', 23, '#e3d6a8'), (g.fillStyle = '#e3d6a8'), g.fillRect(40, 54, 26, 2), g.fillRect(114, 54, 26, 2); }] },
  street: [['privet', 'S', 2.6, 4.6, 0.75], ['privet', 'S', 16.6, 4.6, 0.65]],
  glows: [['S', 10.3, 1.6, 2.4, 1.6, 1.4, 1]],
};
export const PORTRAITS = { '21_27': { 4897: round, 4896: cream } };
