// Λιοσίων, the yellow interwar house with the round corners. Measured on Mapillary 492578432459155, 3259791854276035, 760334158370226, 361744626086289 and 171460932131868 (August 2022).
// The map has two flat walls where the pizza shop bulges out and then steps back to the green door: the ring follows the photographs there.
import { DOOR, ground, says } from './draw.js';

const AT = [-879, -1504];
const TOP = 8.8;
const CREAM = 0xdcc78f, YELLOW = 0xe0c05c, WHITE = 0xdcd8cc, DARK = 0x3a3b40, STONE = 0x786a5a, SOUTH = 0xd3c39a, IRON = 0x34322f, RED = 0x8c0f18;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const slate = (g, x, w, h) => { const r = dice(9); (g.fillStyle = '#453d36'), g.fillRect(x, 0, w, h); for (let y = 0; y < h; y += 13) for (let a = 0; a < w; a += 26) (g.fillStyle = ['#6b5e52', '#5a5148', '#776958', '#5f5551'][Math.floor(r() * 4)]), g.fillRect(x + a + 1, y + 1, Math.min(24, w - a - 1), 11); };
const curtains = (g, x, y, w, h) => { (g.fillStyle = '#1b2030'), g.fillRect(x, y, w, h); for (let a = 0; a < w * 0.34; a += 7) (g.fillStyle = a % 14 ? '#3c3a62' : '#2c2b4c'), g.fillRect(x + a, y, 6, h), g.fillRect(x + w - a - 7, y, 6, h); };
const prices = (g, x, y, w, s) => { says(g, 'ΚΟΥΡΕΜΑ 5€', x, y, w, 'plain', s, '#f0f0ee'), says(g, 'ΞΥΡΙΣΜΑ 5€', x, y + s * 1.4, w, 'plain', s, '#f0f0ee'); };
/** The barber's front between piers of slate; the blue folding grille stands open at the corner. */
const barber = (bays, blue) => (g, w, h) => {
  slate(g, 0, w, h);
  for (const [a, z, words] of bays) {
    const x = a * w, b = (z - a) * w; curtains(g, x, h * 0.04, b, h * 0.93);
    (g.fillStyle = '#3f7fae'); for (let k = 0; k < b; k += 12) g.fillRect(x + k, h * 0.04, 7, h * 0.07);
    (g.fillStyle = '#a9adad'), g.fillRect(x, h * 0.04, 4, h * 0.93), g.fillRect(x + b - 4, h * 0.04, 4, h * 0.93), g.fillRect(x + b / 2 - 3, h * 0.11, 6, h * 0.86), g.fillRect(x, h * 0.95, b, 5);
    if (words) prices(g, x + b * 0.5, h * 0.36, b * 0.8, h * 0.075);
    if (blue) for (const s of [x, x + b * 0.82]) { (g.fillStyle = '#2673a8'); for (let k = 0; k < 5; k++) g.fillRect(s + k * b * 0.042, h * 0.04, 4, h * 0.93); for (let k = 0; k < 6; k++) g.fillRect(s, h * (0.06 + 0.17 * k), b * 0.18, 4); }
  }
};
/** The first word is a surname and the third line is in Bengali: both only as strokes. */
const sign = (g, w, h) => {
  ground(g, w, h, '#c9b78f'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#a8583f'), f.addColorStop(0.3, '#c9b48c'), f.addColorStop(1, '#d6c8a4'), (g.fillStyle = f), g.fillRect(4, 4, w - 8, h - 8);
  says(g, 'HAIR CUTTING', w * 0.44, h * 0.2, w * 0.6, 'plain', h * 0.24, '#b3261f', 800), says(g, 'ΚΟΜΩΤΗΡΙΟ', w * 0.43, h * 0.5, w * 0.64, 'slab', h * 0.32, '#4a3a4c');
  (g.fillStyle = '#4d7f5c'), g.fillRect(w * 0.2, h * 0.72, w * 0.44, 3); for (let k = 0; k < 13; k++) g.fillRect(w * (0.21 + 0.034 * k), h * 0.72, 3, h * 0.14), g.fillRect(w * (0.21 + 0.034 * k), h * (0.78 + 0.04 * (k % 2)), w * 0.018, 3);
  (g.fillStyle = '#a4473a'); for (const x of [0.84, 0.93]) g.beginPath(), g.ellipse(w * x, h * 0.6, w * 0.035, h * 0.32, 0.15, 0, 7), g.fill();
};
const bar = (g, w, h) => {
  ground(g, w, h, '#15161a'); (g.fillStyle = '#2a2b30'), g.fillRect(w * 0.05, h * 0.05, w * 0.9, h * 0.36), (g.fillStyle = '#b9b4aa'), g.fillRect(0, h * 0.42, w, h * 0.03), g.fillRect(0, h * 0.96, w, h * 0.04);
  for (const [x, c] of [[0.12, '#9a8f7c'], [0.17, '#c9c4b4'], [0.52, '#6d8a4c'], [0.8, '#a8a08c']]) (g.fillStyle = c), g.fillRect(w * x, h * 0.35, w * 0.03, h * 0.07);
  (g.fillStyle = 'rgba(190,205,215,.08)'), g.fillRect(w * 0.55, 0, w * 0.2, h);
};
const led = (g, w, h) => { ground(g, w, h, '#141214'), says(g, 'PIZZA', w / 2, h * 0.3, w * 0.8, 'plain', h * 0.36, '#ff2a2a', 800), says(g, 'NAPOLETANA', w / 2, h * 0.7, w * 0.9, 'plain', h * 0.32, '#ff2a2a', 800); };
const door = (g, w, h) => {
  ground(g, w, h, '#24382f'); (g.fillStyle = '#c4c8bd'), g.fillRect(w * 0.08, h * 0.03, w * 0.84, h * 0.13), (g.strokeStyle = '#24382f'), (g.lineWidth = 3); for (let k = 0; k < 6; k++) g.beginPath(), g.arc(w * (0.15 + 0.14 * k), h * 0.095, w * 0.06, 0, 7), g.stroke();
  for (let j = 0; j < 4; j++) for (const x of [0.12, 0.56]) (g.fillStyle = '#b9beb3'), g.fillRect(w * x, h * (0.24 + 0.18 * j), w * 0.32, h * 0.08), (g.strokeStyle = '#24382f'), g.beginPath(), g.moveTo(w * x, h * (0.24 + 0.18 * j)), g.lineTo(w * (x + 0.32), h * (0.32 + 0.18 * j)), g.moveTo(w * (x + 0.32), h * (0.24 + 0.18 * j)), g.lineTo(w * x, h * (0.32 + 0.18 * j)), g.stroke();
  (g.fillStyle = '#14231c'), g.fillRect(w * 0.49, h * 0.19, 4, h * 0.81);
};
const shutters = (back, slat) => (g, w, h) => { ground(g, w, h, back); (g.fillStyle = slat); for (let y = 6; y < h - 5; y += 7) g.fillRect(w * 0.07, y, w * 0.39, 3), g.fillRect(w * 0.54, y, w * 0.39, 3); (g.fillStyle = '#161d1a'), g.fillRect(w * 0.49, 0, 3, h); };
const scrawl = (back) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(23); g.lineCap = 'round';
  for (let k = 0; k < 9; k++) { (g.strokeStyle = ['#3b3f58', '#b5483c', '#5d7f95', '#ddd9d0'][k % 4]), (g.lineWidth = 3 + 4 * r()), g.beginPath(); let x = w * (0.05 + 0.8 * r()), y = h * (0.3 + 0.5 * r()); g.moveTo(x, y); for (let j = 0; j < 5; j++) g.quadraticCurveTo(x + 30 * r(), y - h * 0.4 * r(), (x += w * 0.045), y + h * 0.25 * (r() - 0.5)); g.stroke(); }
};
const street = (g, w, h) => { ground(g, w, h, '#23478c'), (g.fillStyle = '#dfe4ee'), g.fillRect(w * 0.18, h * 0.3, w * 0.64, 4), g.fillRect(w * 0.28, h * 0.6, w * 0.44, 3); };

/** Bowed storey over a straight shop front: a slice of a wide drum, with its windows on the same curve. */
const bow = (f, u, half, out, at) => {
  const R = (half * half + out * out) / (2 * out), o = out - R, turn = (Math.asin(half / R) * 180) / Math.PI, deg = (m) => (m / R) * 57.3;
  return [[f, u, o, R, 4.2, TOP, CREAM, -turn, turn],
    [f, u, o, R + 0.1, 5.05, 5.2, WHITE, deg(at[0] - 0.55), deg(at.at(-1) + 0.55)],
    ...at.flatMap((m) => [[f, u, o, R + 0.03, 5.2, 7.25, WHITE, deg(m - 0.4), deg(m + 0.4)], [f, u, o, R + 0.06, 5.25, 7.3, 0x2b3531, deg(m - 0.29), deg(m + 0.29)]])];
};
// The lit sign stands out due east from the corner, since it is read from both ends of Λιοσίων.
// The railing of the balcony goes round, rails are straight: four chords of the slab's own circle.
const ARC = [-56, -28, 0, 28, 56].map((a) => [1.965 + 2.2 * Math.sin((a * Math.PI) / 180), -1.1 + 2.2 * Math.cos((a * Math.PI) / 180)]);
const framed = (f, a, z, y0, y1) => ['', ...[[a - 0.16, a, y0, y1 + 0.16], [z, z + 0.16, y0, y1 + 0.16], [a, z, y1, y1 + 0.16], [a - 0.25, z + 0.25, y0 - 0.13, y0]].map(([p, q, b, t]) => [f, p, q, b, t, 0, 0.1, WHITE])].slice(1);

const house = {
  name: 'liosion-h11 yellow', at: AT, seed: 25009, levels: 2, gf: 4.2, fh: 4.6, back: 0, first: 9, paint: CREAM, slab: [0.2, 0xcfc3a2],
  ring: [[-12.6, -3.7, 1], [-2.1, 0.45, 1], [-1.9, -0.35, 1], [-0.9, -0.85, 1], [2, 0.4, 1], [4.7, 3.6, 1], [6.6, 8.2, 1], [3.9, 11.05, 1], [-13.4, 12.6, 0]],
  frames: { W: { wall: 0 }, R: { wall: 1 }, C: { wall: 2 }, Q: { wall: 3 }, P: { wall: 4 }, L: { wall: 5 }, K: { wall: 6 }, S: { wall: 7 },
    ...Object.fromEntries([0, 1, 2, 3].map((k) => [`b${k}`, { wall: 6, from: ARC[k], to: ARC[k + 1] }])),
    ledA: { wall: 4, from: [3.94, 0.05], to: [3.1, 1.04] }, ledB: { wall: 4, from: [3.22, 1.14], to: [4.06, 0.15] } },
  storeys: Object.fromEntries([11.29, 0.82, 1.12, 3.16, 4.19, 4.98, 3.93, 17.37].map((l, k) => [k, [[l, 'blind']]])),
  worn: { S: 0.55, K: 0.4, L: 0.3, W: 0.2 },
  plain: [['W', 0, 2.6, -0.8, 4.2, 0, WHITE], ['W', 2.6, null, -0.8, 1.1, 0, WHITE], ['W', 2.6, null, 1.1, 4.2, 0, YELLOW], ...['R', 'C', 'Q', 'P'].map((f) => [f, 0, null, -0.8, 4.2, 0, DARK]), ['L', 0, null, -0.8, 4.2, 0, STONE], ['K', 0, null, -0.8, 4.2, 0, STONE], ['S', 0, null, -0.8, 4.2, 0, SOUTH, 0.65]],
  panes: [['S', 9, 10, 0, 2.7, 0.04, DOOR] ],
  boxes: [
    ...framed('W', 4.2, 5.6, 1.35, 3.2), ...framed('W', 7.6, 9, 1.35, 3.2), ...framed('W', 0.85, 2.05, 5.2, 7.2), ...framed('W', 4.2, 5.4, 5.2, 7.2),
    ['W', 7.15, 10.3, 4.2, TOP, 0, 0.4, CREAM], ...framed('W', 7.8, 9.1, 5.2, 7.2).map(([f, a, z, b, t, , , c]) => [f, a, z, b, t, 0.4, 0.5, c]),
    ...[1.5, 1.9, 2.3, 2.7, 3.1, 3.5].flatMap((y) => [[2.62, 4], [5.8, 7.4], [9.2, 11.25]].map(([a, z]) => ['W', a, z, y, y + 0.035, 0, 0.015, 0xb8963f])),
    ['W', 0.45, 2.6, 3.65, 3.95, 0, 0.3, WHITE], ['W', 0.45, 0.8, -0.8, 3.65, 0, 0.16, WHITE], ['W', 2.25, 2.6, -0.8, 3.65, 0, 0.16, WHITE], ['W', 0.5, 2.55, -0.8, 0.14, 0, 0.55, 0xc9c5b8], ['W', 2.6, 7.15, 4, 4.18, 0, 0.14, WHITE],
    ['W', 0.05, 0.8, 4.3, 4.95, 0.05, 0.4, 0xd4d3cc],
    ['P', 0, 4.19, -0.8, 0.22, 0, 0.05, 0x2c2d31], ['Q', 0, 3.16, -0.8, 0.22, 0, 0.05, 0x2c2d31], ['ledA', 0, 1.3, 3.3, 4.1, -0.14, 0.02, 0x1c1b1e],
    ['L', 0.12, 4.86, 3.05, 4, 0, 0.22, 0x5c4a3c], ['K', 0.1, 3.83, 3.05, 3.95, 0, 0.22, 0x5c4a3c],
    ['K', 1.2, 1.36, 4.2, 7.36, 0, 0.08, WHITE], ['K', 2.56, 2.72, 4.2, 7.36, 0, 0.08, WHITE], ['K', 1.36, 2.56, 7.2, 7.36, 0, 0.08, WHITE], ['K', 0.2, 0.8, 5.7, 6.15, 0, 0.4, 0x8d8a80],
    ['S', 0, 17.3, 4, 4.2, 0, 0.16, 0xc9bb96], ['S', 16.85, 17.35, -0.8, 4, 0, 0.1, 0xcabd9b], ['S', 0, 16.85, -0.8, 0.7, 0, 0.05, 0xbfb291], ['S', 8.1, 10.8, 4.2, 4.45, 0, 0.45, 0xb9ad8f],
    ...[[5.6, 6.8], [8.5, 9.7], [14, 15.2]].map(([a, z]) => ['S', a - 0.15, z + 0.15, 5.07, 5.2, 0, 0.12, 0xc9bb96]), ['S', 4.3, 5, 3, 3.5, 0.02, 0.4, 0xc6c4bb], ['S', 14.4, 15.1, 3.2, 3.7, 0.02, 0.4, 0xc6c4bb],
  ],
  rounds: [
    ...bow('L', 2.49, 2.4, 0.5, [-1.35, -0.45, 0.45, 1.35]), ...bow('Q', 1.58, 1.5, 0.36, [-0.9, -0.3, 0.3, 0.9]),
    ['K', 1.965, -1.1, 2.25, 3.98, 4.2, 0xb8a88a, -60, 60], ['K', 1.965, -1.1, 2.3, 7.85, 8.15, 0xb9ab8c, -60, 60],
    ['L', 4.4, 2.1, 0.19, -0.3, 1.15, 0x77563a],
  ],
  rails: [...[0, 1, 2, 3].map((k) => [`b${k}`, 0, null, 4.2, 0.95, 0, 'ornate', IRON]), ...['S', 'K', 'L', 'P', 'Q'].map((f) => [f, 0.05, null, TOP, 0.75, -0.12, 'bars', 0x6c6a66]), ['K', 0.3, 3.7, -0.1, 0.85, 1.5, 'bars', 0x4d6f86]],
  cloths: [['P', 0.35, 3.65, 3.05, 0.95, 0.65, RED, 0.22], ['Q', 0.4, 2.75, 3.05, 0.95, 0.65, RED, 0.22]],
  boards: [
    ...[[2.1, 3.3, 1.2, 3.2], [6.4, 7.6, 1.2, 3.2], [12.6, 13.8, 1.7, 3.3], [5.6, 6.8, 5.2, 7.2], [8.5, 9.7, 5.2, 7.2], [14, 15.2, 5.2, 7.2]].map((p) => ['S', ...p, 0.04, 'liosion-h11 brown']), ['K', 1.36, 2.56, 4.2, 7.2, 0.04, 'liosion-h11 shutters'],
    ['W', 0.82, 2.23, 0.14, 3.6, 0.05, 'liosion-h11 door'], ...[[4.2, 5.6, 1.35, 3.2, 0.05], [7.6, 9, 1.35, 3.2, 0.05], [0.85, 2.05, 5.2, 7.2, 0.05], [4.2, 5.4, 5.2, 7.2, 0.05], [7.8, 9.1, 5.2, 7.2, 0.45]].map((p) => ['W', ...p, 'liosion-h11 shutters']), ['W', 3.05, 3.65, 3.3, 3.65, 0.05, 'liosion-h11 street'],
    ['P', 0.7, 3.3, 0.35, 2.75, 0.06, 'liosion-h11 bar', 0.12], ['Q', 0.6, 2.55, 0.35, 2.75, 0.06, 'liosion-h11 bar', 0.12], ['ledA', 0.02, 1.28, 3.32, 4.08, 0.04, 'liosion-h11 led', 0.9], ['ledB', 0.02, 1.28, 3.32, 4.08, 0.04, 'liosion-h11 led', 0.9],
    ['L', 0.03, 4.95, 0, 3.02, 0.05, 'liosion-h11 long', 0.15], ['K', 0.03, 3.9, 0, 3.02, 0.05, 'liosion-h11 corner', 0.15], ['L', 0.17, 4.81, 3.1, 3.95, 0.25, 'liosion-h11 sign', 0.15], ['K', 0.15, 3.78, 3.1, 3.9, 0.25, 'liosion-h11 sign', 0.15],
    ['S', 10.3, 12.4, 0.75, 2.3, 0.04, 'liosion-h11 scrawl'], ['S', 12.5, 13.9, 0.75, 1.65, 0.05, 'liosion-h11 panel'], ['S', 15.4, 16.7, 0, 2.9, 0.06, 'liosion-h11 panel'],
  ],
  pictures: {
    'liosion-h11 door': [150, 360, door], 'liosion-h11 shutters': [110, 180, shutters('#2d3a35', '#48564f')], 'liosion-h11 brown': [110, 180, shutters('#3a2420', '#5a3a32')], 'liosion-h11 street': [70, 42, street], 'liosion-h11 bar': [260, 240, bar], 'liosion-h11 led': [160, 96, led],
    'liosion-h11 long': [600, 336, barber([[0.09, 0.4, true], [0.55, 0.91, false]], false)], 'liosion-h11 corner': [330, 342, barber([[0.12, 0.88, true]], true)], 'liosion-h11 sign': [560, 94, sign],
    'liosion-h11 scrawl': [210, 155, scrawl('#c8b993')], 'liosion-h11 panel': [140, 160, scrawl('#8f5a50')],
  },
  glows: [['P', 2, 1.2, 2.6, 2.2, 1.6, 1.1], ['L', 2.8, 1.3, 3, 2.4, 1.8, 1]],
  street: [['bollard', 'K', 0.4, 2.3], ['bollard', 'L', 0.6, 2.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_21': { 25009: house } };
